var Zc="170";var hf=0,ql=1,uf=2;var Kh=1,$c=2,Kn=3,xi=0,qe=1,oe=2,mi=0,_s=1,$r=2,Yl=3,Zl=4,ff=5,ki=100,df=101,pf=102,mf=103,gf=104,xf=200,_f=201,yf=202,vf=203,Ia=204,Pa=205,Mf=206,bf=207,wf=208,Sf=209,Ef=210,Tf=211,Af=212,Rf=213,Cf=214,La=0,Da=1,Ua=2,bs=3,Na=4,Fa=5,Oa=6,za=7,Qh=0,If=1,Pf=2,gi=0,Lf=1,Df=2,Uf=3,Jc=4,Nf=5,Ff=6,Of=7;var jh=300,ws=301,Ss=302,ka=303,Ba=304,vo=306,Wi=1e3,Vi=1001,Ha=1002,mn=1003,zf=1004;var yr=1005;var zn=1006,jo=1007;var Gi=1008;var ei=1009,tu=1010,eu=1011,lr=1012,Kc=1013,Xi=1014,kn=1015,dr=1016,Qc=1017,jc=1018,Es=1020,nu=35902,iu=1021,su=1022,Cn=1023,ru=1024,ou=1025,ys=1026,Ts=1027,tl=1028,el=1029,au=1030,nl=1031;var il=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Va=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,$a=37808,Ja=37809,Ka=37810,Qa=37811,ja=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,cc=37821,Zr=36492,lc=36494,hc=36495,cu=36283,uc=36284,fc=36285,dc=36286;var Jr=2300,pc=2301,ta=2302,$l=2400,Jl=2401,Kl=2402;var kf=3200,Bf=3201;var lu=0,Hf=1,pi="",Ae="srgb",Us="srgb-linear",Mo="linear",de="srgb";var ns=7680;var Ql=519,Vf=512,Gf=513,Wf=514,hu=515,Xf=516,qf=517,Yf=518,Zf=519,jl=35044;var th="300 es",jn=2e3,Kr=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ea=Math.PI/180,mc=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function $f(i,t){return(i%t+t)%t}function na(i,t,e){return(1-e)*i+e*t}function js(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],p=n[8],_=s[0],g=s[3],d=s[6],y=s[1],E=s[4],x=s[7],M=s[2],v=s[5],w=s[8];return r[0]=o*_+a*y+c*M,r[3]=o*g+a*E+c*v,r[6]=o*d+a*x+c*w,r[1]=l*_+h*y+f*M,r[4]=l*g+h*E+f*v,r[7]=l*d+h*x+f*w,r[2]=u*_+m*y+p*M,r[5]=u*g+m*E+p*v,r[8]=u*d+m*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,p=e*f+n*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ia.makeScale(t,e)),this}rotate(t){return this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ia=new Kt;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=Qr("canvas");return i.style.display="block",i}var eh={};function or(i){i in eh||(eh[i]=!0,console.warn(i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Mo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Us]:{primaries:nh,whitePoint:sh,transfer:Mo,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:nh,whitePoint:sh,transfer:de,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}});var is,gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=Qr("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},td=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sa(s[o].image)):r.push(sa(s[o]))}else r=sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ed=0,an=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=zn,o=Gi,a=Cn,c=ei,l=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=pr(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=jh;an.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],p=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,x=(m+1)/2,M=(d+1)/2,v=(h+u)/4,w=(f+_)/4,A=(p+g)/4;return E>x&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=w/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=p,t[e+3]=_;return}if(f!==_||c!==u||l!==m||h!==p){let g=1-a,d=c*u+l*m+h*p+f*_,y=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let M=Math.sqrt(E),v=Math.atan2(M,d*y);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M}let x=a*y;if(c=c*g+u*x,l=l*g+m*x,h=h*g+p*x,f=f*g+_*x,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*m-l*u,t[e+1]=c*p+h*u+l*f-a*m,t[e+2]=l*p+h*m+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f-u*m*p;break;case"YXZ":this._x=u*h*f+l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f+u*m*p;break;case"ZXY":this._x=u*h*f-l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f-u*m*p;break;case"ZYX":this._x=u*h*f-l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f+u*m*p;break;case"YZX":this._x=u*h*f+l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f-u*m*p;break;case"XZY":this._x=u*h*f-l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f+u*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ra=new X,ah=new cn,ni=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),Mr.subVectors(this.max,tr),ss.subVectors(t.a,tr),rs.subVectors(t.b,tr),os.subVectors(t.c,tr),ci.subVectors(rs,ss),li.subVectors(os,rs),Li.subVectors(ss,os);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Li.z,Li.y,ci.z,0,-ci.x,li.z,0,-li.x,Li.z,0,-Li.x,-ci.y,ci.x,0,-li.y,li.x,0,-Li.y,Li.x,0];return!oa(e,ss,rs,os,Mr)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,ss,rs,os,Mr))?!1:(br.crossVectors(ci,li),e=[br.x,br.y,br.z],oa(e,ss,rs,os,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new X,new X,new X,new X,new X,new X,new X,new X],Tn=new X,vr=new ni,ss=new X,rs=new X,os=new X,ci=new X,li=new X,Li=new X,tr=new X,Mr=new X,br=new X,Di=new X;function oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Di.fromArray(i,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var nd=new ni,er=new X,aa=new X,yi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(aa)),this.expandByPoint(er.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new X,ca=new X,wr=new X,hi=new X,la=new X,Sr=new X,ha=new X,eo=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ca.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(ca);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wr),a=hi.dot(this.direction),c=-hi.dot(wr),l=hi.lengthSq(),h=Math.abs(1-o*o),f,u,m,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ca).addScaledVector(wr,u),m}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){la.subVectors(e,t),Sr.subVectors(n,t),ha.crossVectors(la,Sr);let o=this.direction.dot(ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);let c=a*this.direction.dot(Sr.crossVectors(hi,Sr));if(c<0)return null;let l=a*this.direction.dot(la.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(ha);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,p,_,g)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,p,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=p,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+p*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,p=l*h,_=l*f;e[0]=u+_*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,p=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=p*l-m,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=p*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,m=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=m*f-p,e[2]=p*f-m,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(n,dn),ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(n,dn)),ui.normalize(),Er.crossVectors(dn,ui),s[0]=ui.x,s[4]=Er.x,s[8]=dn.x,s[1]=ui.y,s[5]=Er.y,s[9]=dn.y,s[2]=ui.z,s[6]=Er.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],p=n[2],_=n[6],g=n[10],d=n[14],y=n[3],E=n[7],x=n[11],M=n[15],v=s[0],w=s[4],A=s[8],S=s[12],b=s[1],R=s[5],U=s[9],T=s[13],C=s[2],L=s[6],I=s[10],z=s[14],N=s[3],B=s[7],G=s[11],J=s[15];return r[0]=o*v+a*b+c*C+l*N,r[4]=o*w+a*R+c*L+l*B,r[8]=o*A+a*U+c*I+l*G,r[12]=o*S+a*T+c*z+l*J,r[1]=h*v+f*b+u*C+m*N,r[5]=h*w+f*R+u*L+m*B,r[9]=h*A+f*U+u*I+m*G,r[13]=h*S+f*T+u*z+m*J,r[2]=p*v+_*b+g*C+d*N,r[6]=p*w+_*R+g*L+d*B,r[10]=p*A+_*U+g*I+d*G,r[14]=p*S+_*T+g*z+d*J,r[3]=y*v+E*b+x*C+M*N,r[7]=y*w+E*R+x*L+M*B,r[11]=y*A+E*U+x*I+M*G,r[15]=y*S+E*T+x*z+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],p=t[3],_=t[7],g=t[11],d=t[15];return p*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*m-n*c*m)+_*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+g*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],p=t[12],_=t[13],g=t[14],d=t[15],y=f*g*l-_*u*l+_*c*m-a*g*m-f*c*d+a*u*d,E=p*u*l-h*g*l-p*c*m+o*g*m+h*c*d-o*u*d,x=h*_*l-p*f*l+p*a*m-o*_*m-h*a*d+o*f*d,M=p*f*c-h*_*c-p*a*u+o*_*u+h*a*g-o*f*g,v=e*y+n*E+s*x+r*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=y*w,t[1]=(_*u*r-f*g*r-_*s*m+n*g*m+f*s*d-n*u*d)*w,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*d+n*c*d)*w,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*m-n*c*m)*w,t[4]=E*w,t[5]=(h*g*r-p*u*r+p*s*m-e*g*m-h*s*d+e*u*d)*w,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*d-e*c*d)*w,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*w,t[8]=x*w,t[9]=(p*f*r-h*_*r-p*n*m+e*_*m+h*n*d-e*f*d)*w,t[10]=(o*_*r-p*a*r+p*n*l-e*_*l-o*n*d+e*a*d)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*w,t[12]=M*w,t[13]=(h*_*s-p*f*s+p*n*u-e*_*u-h*n*g+e*f*g)*w,t[14]=(p*a*s-o*_*s-p*n*c+e*_*c+o*n*g-e*a*g)*w,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,p=r*f,_=o*h,g=o*f,d=a*f,y=c*l,E=c*h,x=c*f,M=n.x,v=n.y,w=n.z;return s[0]=(1-(_+d))*M,s[1]=(m+x)*M,s[2]=(p-E)*M,s[3]=0,s[4]=(m-x)*v,s[5]=(1-(u+d))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(p+E)*w,s[9]=(g-y)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let l=1/r,h=1/o,f=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,p;if(a===jn)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Kr)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,m=(n+s)*h,p,_;if(a===jn)p=(o+r)*f,_=-2*f;else if(a===Kr)p=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new X,An=new le,id=new X(0,0,0),sd=new X(1,1,1),ui=new X,Er=new X,dn=new X,ch=new le,lh=new cn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rd=0,hh=new X,cs=new cn,Zn=new le,Tr=new X,nr=new X,od=new X,ad=new cn,uh=new X(1,0,0),fh=new X(0,1,0),dh=new X(0,0,1),ph={type:"added"},cd={type:"removed"},ls={type:"childadded",child:null},ua={type:"childremoved",child:null},Ye=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Bn,n=new cn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(nr,Tr,this.up):Zn.lookAt(Tr,nr,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Zn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),ua.child=t,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new X(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new X,$n=new X,fa=new X,Jn=new X,hs=new X,us=new X,mh=new X,da=new X,pa=new X,ma=new X,ga=new Se,xa=new Se,_a=new Se,Bi=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),$n.subVectors(n,e),fa.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot($n),c=Rn.dot(fa),l=$n.dot($n),h=$n.dot(fa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ga.setScalar(0),xa.setScalar(0),_a.setScalar(0),ga.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),_a.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(_a,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),da.subVectors(t,n);let c=hs.dot(da),l=us.dot(da);if(c<=0&&l<=0)return e.copy(n);pa.subVectors(t,s);let h=hs.dot(pa),f=us.dot(pa);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(hs,o);ma.subVectors(t,r);let m=hs.dot(ma),p=us.dot(ma);if(p>=0&&m<=p)return e.copy(r);let _=m*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(us,a);let g=h*p-m*f;if(g<=0&&f-h>=0&&m-p>=0)return mh.subVectors(r,s),a=(f-h)/(f-h+(m-p)),e.copy(s).addScaledVector(mh,a);let d=1/(g+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=$f(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ya(o,r,t+1/3),this.g=ya(o,r,t),this.b=ya(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return re.fromWorkingColorSpace(Xe.copy(this),t),Math.round(je(Xe.r*255,0,255))*65536+Math.round(je(Xe.g*255,0,255))*256+Math.round(je(Xe.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ae){re.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ar);let n=na(fi.h,Ar.h,e),s=na(fi.s,Ar.s,e),r=na(fi.l,Ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Bt;Bt.NAMES=fu;var ld=0,ii=class extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=pr(),this.name="",this.blending=_s,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Pa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Re=class extends ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new X,Rr=new jt,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=js(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=js(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=js(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=js(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}};var io=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=0,vn=new le,va=new Ye,fs=new X,pn=new ni,ir=new ni,ze=new X,ie=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?so:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return va.lookAt(t),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(pn.min,ir.min),pn.expandByPoint(ze),ze.addVectors(pn.max,ir.max),pn.expandByPoint(ze)):(pn.expandByPoint(ir.min),pn.expandByPoint(ir.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),ze.add(fs)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new X,c[A]=new X;let l=new X,h=new X,f=new X,u=new jt,m=new jt,p=new jt,_=new X,g=new X;function d(A,S,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),h.sub(l),f.sub(l),m.sub(u),p.sub(u);let R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(_),a[S].add(_),a[b].add(_),c[A].add(g),c[S].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let b=y[A],R=b.start,U=b.count;for(let T=R,C=R+U;T<C;T+=3)d(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let E=new X,x=new X,M=new X,v=new X;function w(A){M.fromBufferAttribute(s,A),v.copy(M);let S=a[A];E.copy(S),E.sub(M.multiplyScalar(M.dot(S))).normalize(),x.crossVectors(v,S);let R=x.dot(c[A])<0?-1:1;o.setXYZW(A,E.x,E.y,E.z,R)}for(let A=0,S=y.length;A<S;++A){let b=y[A],R=b.start,U=b.count;for(let T=R,C=R+U;T<C;T+=3)w(t.getX(T+0)),w(t.getX(T+1)),w(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,f=new X;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let d=0;d<h;d++)u[p++]=l[m++]}return new se(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new le,Ui=new eo,Cr=new yi,xh=new X,Ir=new X,Pr=new X,Lr=new X,Ma=new X,Dr=new X,_h=new X,Ur=new X,ne=class extends Ye{constructor(t=new ie,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Ma.fromBufferAttribute(f,t),o?Dr.addScaledVector(Ma,h):Dr.addScaledVector(Ma.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(Cr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Cr,xh)===null||Ui.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],d=o[g.materialIndex],y=Math.max(g.start,m.start),E=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,M=E;x<M;x+=3){let v=a.getX(x),w=a.getX(x+1),A=a.getX(x+2);s=Nr(this,d,t,n,l,h,f,v,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=p,d=_;g<d;g+=3){let y=a.getX(g),E=a.getX(g+1),x=a.getX(g+2);s=Nr(this,o,t,n,l,h,f,y,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],d=o[g.materialIndex],y=Math.max(g.start,m.start),E=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,M=E;x<M;x+=3){let v=x,w=x+1,A=x+2;s=Nr(this,d,t,n,l,h,f,v,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=p,d=_;g<d;g+=3){let y=g,E=g+1,x=g+2;s=Nr(this,o,t,n,l,h,f,y,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ud(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Ur.copy(a),Ur.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ur);return l<e.near||l>e.far?null:{distance:l,point:Ur.clone(),object:i}}function Nr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ir),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Lr);let h=ud(i,t,e,n,Ir,Pr,Lr,_h);if(h){let f=new X;Bi.getBarycoord(_h,Ir,Pr,Lr,f),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,c,l,f,new jt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,c,l,f,new jt)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,c,l,f,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new X,materialIndex:0};Bi.getNormal(Ir,Pr,Lr,u.normal),h.face=u,h.barycoord=f}return h}var Pn=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function p(_,g,d,y,E,x,M,v,w,A,S){let b=x/w,R=M/A,U=x/2,T=M/2,C=v/2,L=w+1,I=A+1,z=0,N=0,B=new X;for(let G=0;G<I;G++){let J=G*R-T;for(let ft=0;ft<L;ft++){let pt=ft*b-U;B[_]=pt*y,B[g]=J*E,B[d]=C,l.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[d]=v>0?1:-1,h.push(B.x,B.y,B.z),f.push(ft/w),f.push(1-G/A),z+=1}}for(let G=0;G<A;G++)for(let J=0;J<w;J++){let ft=u+J+L*G,pt=u+J+L*(G+1),Q=u+(J+1)+L*(G+1),ot=u+(J+1)+L*G;c.push(ft,pt,ot),c.push(pt,Q,ot),N+=6}a.addGroup(m,N,S),m+=N,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var dd={clone:As,merge:Qe},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ro=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new X,yh=new jt,vh=new jt,Pe=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,yh,vh),e.subVectors(vh,yh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,ps=1,yc=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new Pe(ds,ps,t,e);r.layers=this.layers,this.add(r);let o=new Pe(ds,ps,t,e);o.layers=this.layers,this.add(o);let a=new Pe(ds,ps,t,e);a.layers=this.layers,this.add(a);let c=new Pe(ds,ps,t,e);c.layers=this.layers,this.add(c);let l=new Pe(ds,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oo=class extends an{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vc=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:mi});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=zn),new yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ba=new X,gd=new X,xd=new Kt,Qn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ba.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xd.getNormalMatrix(t),s=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new yi,Fr=new X,hr=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],p=s[9],_=s[10],g=s[11],d=s[12],y=s[13],E=s[14],x=s[15];if(n[0].setComponents(c-r,u-l,g-m,x-d).normalize(),n[1].setComponents(c+r,u+l,g+m,x+d).normalize(),n[2].setComponents(c+o,u+h,g+p,x+y).normalize(),n[3].setComponents(c-o,u-h,g-p,x-y).normalize(),n[4].setComponents(c-a,u-f,g-_,x-E).normalize(),e===jn)n[5].setComponents(c+a,u+f,g+_,x+E).normalize();else if(e===Kr)n[5].setComponents(a,f,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _d(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,p)=>m.start-p.start);let u=0;for(let m=1;m<f.length;m++){let p=f[u],_=f[m];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let m=0,p=f.length;m<p;m++){let _=f[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var He=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],p=[],_=[],g=[];for(let d=0;d<h;d++){let y=d*u-o;for(let E=0;E<l;E++){let x=E*f-r;p.push(x,-y,0),_.push(0,0,1),g.push(E/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let E=y+l*d,x=y+l*(d+1),M=y+1+l*(d+1),v=y+1+l*d;m.push(E,x,v),m.push(x,M,v)}this.setIndex(m),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:yd,alphahash_pars_fragment:vd,alphamap_fragment:Md,alphamap_pars_fragment:bd,alphatest_fragment:wd,alphatest_pars_fragment:Sd,aomap_fragment:Ed,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:zd,color_pars_fragment:kd,color_pars_vertex:Bd,color_vertex:Hd,common:Vd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:$d,colorspace_pars_fragment:Jd,envmap_fragment:Kd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:jd,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:hp,lights_toon_fragment:fp,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:xp,lights_fragment_begin:_p,lights_fragment_maps:yp,lights_fragment_end:vp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Sp,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Bp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:$p,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:c0,specularmap_pars_fragment:l0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:_0,background_frag:y0,backgroundCube_vert:v0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:w0,depth_vert:S0,depth_frag:E0,distanceRGBA_vert:T0,distanceRGBA_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:z0,meshnormal_frag:k0,meshphong_vert:B0,meshphong_frag:H0,meshphysical_vert:V0,meshphysical_frag:G0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:Z0,shadow_frag:$0,sprite_vert:J0,sprite_frag:K0},Rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},On={basic:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Qe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Qe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Qe([Rt.points,Rt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Qe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Qe([Rt.common,Rt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Qe([Rt.sprite,Rt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Qe([Rt.common,Rt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Qe([Rt.lights,Rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};On.physical={uniforms:Qe([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Or={r:0,b:0,g:0},Fi=new Bn,Q0=new le;function j0(i,t,e,n,s,r,o){let a=new Bt(0),c=r===!0?0:1,l,h,f=null,u=0,m=null;function p(y){let E=y.isScene===!0?y.background:null;return E&&E.isTexture&&(E=(y.backgroundBlurriness>0?e:t).get(E)),E}function _(y){let E=!1,x=p(y);x===null?d(a,c):x&&x.isColor&&(d(x,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,E){let x=p(E);x&&(x.isCubeTexture||x.mapping===vo)?(h===void 0&&(h=new ne(new Pn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:As(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,v,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(E.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(Fi)),h.material.toneMapped=re.getTransfer(x.colorSpace)!==de,(f!==x||u!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ne(new He(2,2),new ln({name:"BackgroundMaterial",uniforms:As(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,E){y.getRGB(Or,du(i)),n.buffers.color.setClear(Or.r,Or.g,Or.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),c=E,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:_,addToRenderList:g}}function tm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,R,U,T,C){let L=!1,I=f(T,U,R);r!==I&&(r=I,l(r.object)),L=m(b,T,U,C),L&&p(b,T,U,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(b,R,U,T),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,R,U){let T=U.wireframe===!0,C=n[b.id];C===void 0&&(C={},n[b.id]=C);let L=C[R.id];L===void 0&&(L={},C[R.id]=L);let I=L[T];return I===void 0&&(I=u(c()),L[T]=I),I}function u(b){let R=[],U=[],T=[];for(let C=0;C<e;C++)R[C]=0,U[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:T,object:b,attributes:{},index:null}}function m(b,R,U,T){let C=r.attributes,L=R.attributes,I=0,z=U.getAttributes();for(let N in z)if(z[N].location>=0){let G=C[N],J=L[N];if(J===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),G===void 0||G.attribute!==J||J&&G.data!==J.data)return!0;I++}return r.attributesNum!==I||r.index!==T}function p(b,R,U,T){let C={},L=R.attributes,I=0,z=U.getAttributes();for(let N in z)if(z[N].location>=0){let G=L[N];G===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(G=b.instanceColor));let J={};J.attribute=G,G&&G.data&&(J.data=G.data),C[N]=J,I++}r.attributes=C,r.attributesNum=I,r.index=T}function _(){let b=r.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function g(b){d(b,0)}function d(b,R){let U=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;U[b]=1,T[b]===0&&(i.enableVertexAttribArray(b),T[b]=1),C[b]!==R&&(i.vertexAttribDivisor(b,R),C[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let U=0,T=R.length;U<T;U++)R[U]!==b[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function E(b,R,U,T,C,L,I){I===!0?i.vertexAttribIPointer(b,R,U,C,L):i.vertexAttribPointer(b,R,U,T,C,L)}function x(b,R,U,T){_();let C=T.attributes,L=U.getAttributes(),I=R.defaultAttributeValues;for(let z in L){let N=L[z];if(N.location>=0){let B=C[z];if(B===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),B!==void 0){let G=B.normalized,J=B.itemSize,ft=t.get(B);if(ft===void 0)continue;let pt=ft.buffer,Q=ft.type,ot=ft.bytesPerElement,gt=Q===i.INT||Q===i.UNSIGNED_INT||B.gpuType===Kc;if(B.isInterleavedBufferAttribute){let xt=B.data,wt=xt.stride,Mt=B.offset;if(xt.isInstancedInterleavedBuffer){for(let $=0;$<N.locationSize;$++)d(N.location+$,xt.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let $=0;$<N.locationSize;$++)g(N.location+$);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let $=0;$<N.locationSize;$++)E(N.location+$,J/N.locationSize,Q,G,wt*ot,(Mt+J/N.locationSize*$)*ot,gt)}else{if(B.isInstancedBufferAttribute){for(let xt=0;xt<N.locationSize;xt++)d(N.location+xt,B.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let xt=0;xt<N.locationSize;xt++)g(N.location+xt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let xt=0;xt<N.locationSize;xt++)E(N.location+xt,J/N.locationSize,Q,G,J*ot,J/N.locationSize*xt*ot,gt)}}else if(I!==void 0){let G=I[z];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(N.location,G);break;case 3:i.vertexAttrib3fv(N.location,G);break;case 4:i.vertexAttrib4fv(N.location,G);break;default:i.vertexAttrib1fv(N.location,G)}}}}y()}function M(){A();for(let b in n){let R=n[b];for(let U in R){let T=R[U];for(let C in T)h(T[C].object),delete T[C];delete R[U]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let U in R){let T=R[U];for(let C in T)h(T[C].object),delete T[C];delete R[U]}delete n[b.id]}function w(b){for(let R in n){let U=n[R];if(U[b.id]===void 0)continue;let T=U[b.id];for(let C in T)h(T[C].object),delete T[C];delete U[b.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function em(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let p=0;p<f;p++)m+=h[p];e.update(m,n,1)}function c(l,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_]*u[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ei&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==kn&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:M,maxSamples:v}}function im(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,E=y*4,x=d.clippingState||null;c.value=x,x=h(p,u,E,m);for(let M=0;M!==E;++M)x[M]=e[M];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let d=m+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let E=0,x=m;E!==_;++E,x+=4)o.copy(f[E]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function sm(i){let t=new WeakMap;function e(o,a){return a===ka?o.mapping=ws:a===Ba&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ka||a===Ba)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new vc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ao=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,Mh=[.125,.215,.35,.446,.526,.582],Hi=20,wa=new ao,bh=new Bt,Sa=null,Ea=0,Ta=0,Aa=!1,zi=(1+Math.sqrt(5))/2,ms=1/zi,wh=[new X(-zi,ms,0),new X(zi,ms,0),new X(-ms,0,zi),new X(ms,0,zi),new X(0,zi,-ms),new X(0,zi,ms),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Rs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,Ea,Ta),this._renderer.xr.enabled=Aa,t.scissorTest=!1,zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:dr,format:Cn,colorSpace:Us,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(r)),this._blurMaterial=om(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s){let a=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(bh),h.toneMapping=gi,h.autoClear=!1;let m=new Re({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),p=new ne(new Pn,m),_=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,_=!0):(m.color.copy(bh),_=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let E=this._cubeSize;zr(s,y*E,d>2?E:0,E,E),h.setRenderTarget(s),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ws||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(s-r-1)%wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ne(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Hi-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);let d=[],y=0;for(let w=0;w<Hi;++w){let A=w/_,S=Math.exp(-A*A/2);d.push(S),w===0?y+=S:w<g&&(y+=2*S)}for(let w=0;w<d.length;w++)d[w]=d[w]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:E}=this;u.dTheta.value=p,u.mipInt.value=E-n;let x=this._sizeLods[s],M=3*x*(s>E-xs?s-E+xs:0),v=4*(this._cubeSize-x);zr(e,M,v,3*x,2*x),c.setRenderTarget(e),c.render(f,wa)}};function rm(i){let t=[],e=[],n=[],s=i,r=i-xs+1+Mh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xs?c=Mh[o-i+xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,p=6,_=3,g=2,d=1,y=new Float32Array(_*p*m),E=new Float32Array(g*p*m),x=new Float32Array(d*p*m);for(let v=0;v<m;v++){let w=v%3*2/3-1,A=v>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(S,_*p*v),E.set(u,g*p*v);let b=[v,v,v,v,v,v];x.set(b,d*p*v)}let M=new ie;M.setAttribute("position",new se(y,_)),M.setAttribute("uv",new se(E,g)),M.setAttribute("faceIndex",new se(x,d)),t.push(M),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){let n=new In(i,t,e);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function om(i,t,e){let n=new Float32Array(Hi),s=new X(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Eh(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Th(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ka||c===Ba,h=c===ws||c===Ss;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Rs(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Rs(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lm(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let _=u.morphAttributes[p];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let p in m){let _=m[p];for(let g=0,d=_.length;g<d;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,p=f.attributes.position,_=0;if(m!==null){let y=m.array;_=m.version;for(let E=0,x=y.length;E<x;E+=3){let M=y[E+0],v=y[E+1],w=y[E+2];u.push(M,v,v,w,w,M)}}else if(p!==void 0){let y=p.array;_=p.version;for(let E=0,x=y.length/3-1;E<x;E+=3){let M=E+0,v=E+1,w=E+2;u.push(M,v,v,w,w,M)}}else return;let g=new(uu(u)?so:io)(u,1);g.version=_;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function hm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function l(u,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,u*o,p),e.update(m,n,p))}function h(u,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,p);let g=0;for(let d=0;d<p;d++)g+=m[d];e.update(g,n,1)}function f(u,m,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)l(u[d]/o,m[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,_,0,p);let d=0;for(let y=0;y<p;y++)d+=m[y]*_[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function um(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;m===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let x=a.attributes.position.count*E,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let v=new Float32Array(x*M*4*f),w=new to(v,x,M,f);w.type=kn,w.needsUpdate=!0;let A=E*4;for(let b=0;b<f;b++){let R=g[b],U=d[b],T=y[b],C=x*M*4*b;for(let L=0;L<R.count;L++){let I=L*A;m===!0&&(s.fromBufferAttribute(R,L),v[C+I+0]=s.x,v[C+I+1]=s.y,v[C+I+2]=s.z,v[C+I+3]=0),p===!0&&(s.fromBufferAttribute(U,L),v[C+I+4]=s.x,v[C+I+5]=s.y,v[C+I+6]=s.z,v[C+I+7]=0),_===!0&&(s.fromBufferAttribute(T,L),v[C+I+8]=s.x,v[C+I+9]=s.y,v[C+I+10]=s.z,v[C+I+11]=T.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new jt(x,M)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let p=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var co=class extends an{constructor(t,e,n,s,r,o,a,c,l,h=ys){if(h!==ys&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ys&&(n=Xi),n===void 0&&h===Ts&&(n=Es),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mu=new an,Ah=new co(1,1),gu=new to,xu=new _c,_u=new oo,Rh=[],Ch=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Ue(e,n)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Ue(e,n)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Ue(e,n)}}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=hu,r=Ah):r=mu,e.setTexture2D(t||r,s)}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return _m;case 35675:return ym;case 35676:return vm;case 5124:case 35670:return Mm;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Sm;case 5125:return Em;case 36294:return Tm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Um(i,t){i.uniform1fv(this.addr,t)}function Nm(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Om(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function zm(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function km(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bm(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hm(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Gm(i,t){i.uniform3iv(this.addr,t)}function Wm(i,t){i.uniform4iv(this.addr,t)}function Xm(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function Ym(i,t){i.uniform3uiv(this.addr,t)}function Zm(i,t){i.uniform4uiv(this.addr,t)}function $m(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mu,r[o])}function Jm(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xu,r[o])}function Km(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_u,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gu,r[o])}function jm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return zm;case 35675:return km;case 35676:return Bm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}var Mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jm(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function Dh(i,t){i.seq.push(t),i.map[t.id]=t}function tg(i,t,e){let n=i.name,s=n.length;for(Ra.lastIndex=0;;){let r=Ra.exec(n),o=Ra.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dh(e,l===void 0?new Mc(a,i,t):new bc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new wc(a),Dh(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eg=37297,ng=0;function ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nh=new Kt;function sg(i){re._getMatrix(Nh,re.workingColorSpace,i);let t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ig(i.getShaderSource(t),o)}else return s}function rg(i,t){let e=sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function og(i,t){let e;switch(t){case Lf:e="Linear";break;case Df:e="Reinhard";break;case Uf:e="Cineon";break;case Jc:e="ACESFilmic";break;case Ff:e="AgX";break;case Of:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new X;function ag(){re.getLuminanceCoefficients(kr);let i=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function lg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function Oh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(ug,dg)}var fg=new Map;function dg(i,t){let e=Qt[t];if(e===void 0){let n=fg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(pg,mg)}function mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function xg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Ss:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:t="ENVMAP_MODE_REFRACTION";break}return t}function yg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qh:t="ENVMAP_BLENDING_MULTIPLY";break;case If:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function vg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=gg(e),l=xg(e),h=_g(e),f=yg(e),u=vg(e),m=cg(e),p=lg(r),_=s.createProgram(),g,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),d.length>0&&(d+=`
`)):(g=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),d=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==gi?og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=Sc(o),o=Oh(o,e),o=zh(o,e),a=Sc(a),a=Oh(a,e),a=zh(a,e),o=kh(o),a=kh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=y+g+o,x=y+d+a,M=Uh(s,s.VERTEX_SHADER,E),v=Uh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,M),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_).trim(),T=s.getShaderInfoLog(M).trim(),C=s.getShaderInfoLog(v).trim(),L=!0,I=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,v);else{let z=Fh(s,M,"vertex"),N=Fh(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+z+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(T===""||C==="")&&(I=!1);I&&(R.diagnostics={runnable:L,programLog:U,vertexShader:{log:T,prefix:g},fragmentShader:{log:C,prefix:d}})}s.deleteShader(M),s.deleteShader(v),A=new Ms(s,_),S=hg(s,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,eg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=v,this}var bg=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tc(t),e.set(t,n)),n}},Tc=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function wg(i,t,e,n,s,r,o){let a=new no,c=new Ec,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,R,U,T){let C=U.fog,L=T.geometry,I=S.isMeshStandardMaterial?U.environment:null,z=(S.isMeshStandardMaterial?e:t).get(S.envMap||I),N=z&&z.mapping===vo?z.image.height:null,B=p[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=G!==void 0?G.length:0,ft=0;L.morphAttributes.position!==void 0&&(ft=1),L.morphAttributes.normal!==void 0&&(ft=2),L.morphAttributes.color!==void 0&&(ft=3);let pt,Q,ot,gt;if(B){let Ft=On[B];pt=Ft.vertexShader,Q=Ft.fragmentShader}else pt=S.vertexShader,Q=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),gt=c.getFragmentShaderID(S);let xt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Mt=T.isInstancedMesh===!0,$=T.isBatchedMesh===!0,K=!!S.map,mt=!!S.matcap,Ct=!!z,H=!!S.aoMap,qt=!!S.lightMap,Et=!!S.bumpMap,Lt=!!S.normalMap,_t=!!S.displacementMap,Dt=!!S.emissiveMap,It=!!S.metalnessMap,O=!!S.roughnessMap,P=S.anisotropy>0,W=S.clearcoat>0,at=S.dispersion>0,ht=S.iridescence>0,dt=S.sheen>0,Nt=S.transmission>0,St=P&&!!S.anisotropyMap,At=W&&!!S.clearcoatMap,$t=W&&!!S.clearcoatNormalMap,vt=W&&!!S.clearcoatRoughnessMap,F=ht&&!!S.iridescenceMap,V=ht&&!!S.iridescenceThicknessMap,j=dt&&!!S.sheenColorMap,tt=dt&&!!S.sheenRoughnessMap,et=!!S.specularMap,ct=!!S.specularColorMap,yt=!!S.specularIntensityMap,k=Nt&&!!S.transmissionMap,rt=Nt&&!!S.thicknessMap,q=!!S.gradientMap,nt=!!S.alphaMap,ut=S.alphaTest>0,lt=!!S.alphaHash,Tt=!!S.extensions,Ut=gi;S.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let Ht={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:pt,fragmentShader:Q,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:$,batchingColor:$&&T._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&T.instanceColor!==null,instancingMorph:Mt&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Us,alphaToCoverage:!!S.alphaToCoverage,map:K,matcap:mt,envMap:Ct,envMapMode:Ct&&z.mapping,envMapCubeUVHeight:N,aoMap:H,lightMap:qt,bumpMap:Et,normalMap:Lt,displacementMap:u&&_t,emissiveMap:Dt,normalMapObjectSpace:Lt&&S.normalMapType===Hf,normalMapTangentSpace:Lt&&S.normalMapType===lu,metalnessMap:It,roughnessMap:O,anisotropy:P,anisotropyMap:St,clearcoat:W,clearcoatMap:At,clearcoatNormalMap:$t,clearcoatRoughnessMap:vt,dispersion:at,iridescence:ht,iridescenceMap:F,iridescenceThicknessMap:V,sheen:dt,sheenColorMap:j,sheenRoughnessMap:tt,specularMap:et,specularColorMap:ct,specularIntensityMap:yt,transmission:Nt,transmissionMap:k,thicknessMap:rt,gradientMap:q,opaque:S.transparent===!1&&S.blending===_s&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:ut,alphaHash:lt,combine:S.combine,mapUv:K&&_(S.map.channel),aoMapUv:H&&_(S.aoMap.channel),lightMapUv:qt&&_(S.lightMap.channel),bumpMapUv:Et&&_(S.bumpMap.channel),normalMapUv:Lt&&_(S.normalMap.channel),displacementMapUv:_t&&_(S.displacementMap.channel),emissiveMapUv:Dt&&_(S.emissiveMap.channel),metalnessMapUv:It&&_(S.metalnessMap.channel),roughnessMapUv:O&&_(S.roughnessMap.channel),anisotropyMapUv:St&&_(S.anisotropyMap.channel),clearcoatMapUv:At&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:V&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:j&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:tt&&_(S.sheenRoughnessMap.channel),specularMapUv:et&&_(S.specularMap.channel),specularColorMapUv:ct&&_(S.specularColorMap.channel),specularIntensityMapUv:yt&&_(S.specularIntensityMap.channel),transmissionMapUv:k&&_(S.transmissionMap.channel),thicknessMapUv:rt&&_(S.thicknessMap.channel),alphaMapUv:nt&&_(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Lt||P),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(K||nt),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:wt,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:K&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:Dt&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===oe,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(b,S),E(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function E(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=p[S.type],R;if(b){let U=On[b];R=dd.clone(U.uniforms)}else R=S.uniforms;return R}function M(S,b){let R;for(let U=0,T=h.length;U<T;U++){let C=h[U];if(C.cacheKey===b){R=C,++R.usedTimes;break}}return R===void 0&&(R=new Mg(i,b,S,r),h.push(R)),R}function v(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){c.remove(S)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:h,dispose:A}}function Sg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,m,p,_,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:p,renderOrder:f.renderOrder,z:_,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=p,d.renderOrder=f.renderOrder,d.z=_,d.group=g),t++,d}function a(f,u,m,p,_,g){let d=o(f,u,m,p,_,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,u,m,p,_,g){let d=o(f,u,m,p,_,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||Eg),n.length>1&&n.sort(u||Hh),s.length>1&&s.sort(u||Hh)}function h(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vh,i.set(n,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Bt};break;case"SpotLight":e={position:new X,direction:new X,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cg=0;function Ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i){let t=new Ag,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new le,o=new le;function a(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,p=0,_=0,g=0,d=0,y=0,E=0,x=0,M=0,v=0,w=0;l.sort(Ig);for(let S=0,b=l.length;S<b;S++){let R=l[S],U=R.color,T=R.intensity,C=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*T,f+=U.g*T,u+=U.b*T;else if(R.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(R.sh.coefficients[I],T);w++}else if(R.isDirectionalLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,N=e.get(R);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=I,m++}else if(R.isSpotLight){let I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(U).multiplyScalar(T),I.distance=C,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,n.spot[_]=I;let z=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,z.updateMatrices(R),R.castShadow&&v++),n.spotLightMatrix[_]=z.matrix,R.castShadow){let N=e.get(R);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=L,x++}_++}else if(R.isRectAreaLight){let I=t.get(R);I.color.copy(U).multiplyScalar(T),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=I,g++}else if(R.isPointLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){let z=R.shadow,N=e.get(R);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=R.shadow.matrix,E++}n.point[p]=I,p++}else if(R.isHemisphereLight){let I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(T),I.groundColor.copy(R.groundColor).multiplyScalar(T),n.hemi[d]=I,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.directionalLength!==m||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==d||A.numDirectionalShadows!==y||A.numPointShadows!==E||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=w,A.directionalLength=m,A.pointLength=p,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=d,A.numDirectionalShadows=y,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=w,n.version=Cg++)}function c(l,h){let f=0,u=0,m=0,p=0,_=0,g=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let E=l[d];if(E.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(E.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(E.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Gh(i){let t=new Pg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Lg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gh(i),t.set(s,[a])):r>=o.length?(a=new Gh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ac=class extends ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function Ng(i,t,e){let n=new hr,s=new jt,r=new jt,o=new Se,a=new Ac({depthPacking:Bf}),c=new Rc,l={},h=e.maxTextureSize,f={[xi]:qe,[qe]:xi,[oe]:oe},u=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Dg,fragmentShader:Ug}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let d=this.type;this.render=function(v,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(mi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let T=d!==Kn&&this.type===Kn,C=d===Kn&&this.type!==Kn;for(let L=0,I=v.length;L<I;L++){let z=v[L],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||T===!0||C===!0){let J=this.type!==Kn?{minFilter:mn,magFilter:mn}:{};N.map!==null&&N.map.dispose(),N.map=new In(s.x,s.y,J),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let G=N.getViewportCount();for(let J=0;J<G;J++){let ft=N.getViewport(J);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),U.viewport(o),N.updateMatrices(z,J),n=N.getFrustum(),x(w,A,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Kn&&y(N,A),N.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,R)};function y(v,w){let A=t.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new In(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(w,null,A,u,_,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value=v.mapSize,m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(w,null,A,m,_,null)}function E(v,w,A,S){let b=null,R=A.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=b.uuid,T=w.uuid,C=l[U];C===void 0&&(C={},l[U]=C);let L=C[T];L===void 0&&(L=b.clone(),C[T]=L,w.addEventListener("dispose",M)),b=L}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Kn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=A}return b}function x(v,w,A,S,b){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Kn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,v.matrixWorld);let T=t.update(v),C=v.material;if(Array.isArray(C)){let L=T.groups;for(let I=0,z=L.length;I<z;I++){let N=L[I],B=C[N.materialIndex];if(B&&B.visible){let G=E(v,B,S,b);v.onBeforeShadow(i,v,w,A,T,G,N),i.renderBufferDirect(A,null,T,G,v,N),v.onAfterShadow(i,v,w,A,T,G,N)}}}else if(C.visible){let L=E(v,C,S,b);v.onBeforeShadow(i,v,w,A,T,L,null),i.renderBufferDirect(A,null,T,L,v,null),v.onAfterShadow(i,v,w,A,T,L,null)}}let U=v.children;for(let T=0,C=U.length;T<C;T++)x(U[T],w,A,S,b)}function M(v){v.target.removeEventListener("dispose",M);for(let A in l){let S=l[A],b=v.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Fg={[La]:Da,[Ua]:Oa,[Na]:za,[bs]:Fa,[Da]:La,[Oa]:Ua,[za]:Na,[Fa]:bs};function Og(i,t){function e(){let k=!1,rt=new Se,q=null,nt=new Se(0,0,0,0);return{setMask:function(ut){q!==ut&&!k&&(i.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){k=ut},setClear:function(ut,lt,Tt,Ut,Ht){Ht===!0&&(ut*=Ut,lt*=Ut,Tt*=Ut),rt.set(ut,lt,Tt,Ut),nt.equals(rt)===!1&&(i.clearColor(ut,lt,Tt,Ut),nt.copy(rt))},reset:function(){k=!1,q=null,nt.set(-1,0,0,0)}}}function n(){let k=!1,rt=!1,q=null,nt=null,ut=null;return{setReversed:function(lt){if(rt!==lt){let Tt=t.get("EXT_clip_control");rt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT);let Ut=ut;ut=null,this.setClear(Ut)}rt=lt},getReversed:function(){return rt},setTest:function(lt){lt?xt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(lt){q!==lt&&!k&&(i.depthMask(lt),q=lt)},setFunc:function(lt){if(rt&&(lt=Fg[lt]),nt!==lt){switch(lt){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=lt}},setLocked:function(lt){k=lt},setClear:function(lt){ut!==lt&&(rt&&(lt=1-lt),i.clearDepth(lt),ut=lt)},reset:function(){k=!1,q=null,nt=null,ut=null,rt=!1}}}function s(){let k=!1,rt=null,q=null,nt=null,ut=null,lt=null,Tt=null,Ut=null,Ht=null;return{setTest:function(Ft){k||(Ft?xt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Ft){rt!==Ft&&!k&&(i.stencilMask(Ft),rt=Ft)},setFunc:function(Ft,ee,ve){(q!==Ft||nt!==ee||ut!==ve)&&(i.stencilFunc(Ft,ee,ve),q=Ft,nt=ee,ut=ve)},setOp:function(Ft,ee,ve){(lt!==Ft||Tt!==ee||Ut!==ve)&&(i.stencilOp(Ft,ee,ve),lt=Ft,Tt=ee,Ut=ve)},setLocked:function(Ft){k=Ft},setClear:function(Ft){Ht!==Ft&&(i.clearStencil(Ft),Ht=Ft)},reset:function(){k=!1,rt=null,q=null,nt=null,ut=null,lt=null,Tt=null,Ut=null,Ht=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,m=[],p=null,_=!1,g=null,d=null,y=null,E=null,x=null,M=null,v=null,w=new Bt(0,0,0),A=0,S=!1,b=null,R=null,U=null,T=null,C=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=z>=2);let B=null,G={},J=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),pt=new Se().fromArray(J),Q=new Se().fromArray(ft);function ot(k,rt,q,nt){let ut=new Uint8Array(4),lt=i.createTexture();i.bindTexture(k,lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<q;Tt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(rt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return lt}let gt={};gt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(bs),Et(!1),Lt(ql),xt(i.CULL_FACE),H(mi);function xt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function wt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Mt(k,rt){return f[k]!==rt?(i.bindFramebuffer(k,rt),f[k]=rt,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function $(k,rt){let q=m,nt=!1;if(k){q=u.get(rt),q===void 0&&(q=[],u.set(rt,q));let ut=k.textures;if(q.length!==ut.length||q[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Tt=ut.length;lt<Tt;lt++)q[lt]=i.COLOR_ATTACHMENT0+lt;q.length=ut.length,nt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,nt=!0);nt&&i.drawBuffers(q)}function K(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let mt={[ki]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};mt[mf]=i.MIN,mt[gf]=i.MAX;let Ct={[xf]:i.ZERO,[_f]:i.ONE,[yf]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function H(k,rt,q,nt,ut,lt,Tt,Ut,Ht,Ft){if(k===mi){_===!0&&(wt(i.BLEND),_=!1);return}if(_===!1&&(xt(i.BLEND),_=!0),k!==ff){if(k!==g||Ft!==S){if((d!==ki||x!==ki)&&(i.blendEquation(i.FUNC_ADD),d=ki,x=ki),Ft)switch(k){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,E=null,M=null,v=null,w.set(0,0,0),A=0,g=k,S=Ft}return}ut=ut||rt,lt=lt||q,Tt=Tt||nt,(rt!==d||ut!==x)&&(i.blendEquationSeparate(mt[rt],mt[ut]),d=rt,x=ut),(q!==y||nt!==E||lt!==M||Tt!==v)&&(i.blendFuncSeparate(Ct[q],Ct[nt],Ct[lt],Ct[Tt]),y=q,E=nt,M=lt,v=Tt),(Ut.equals(w)===!1||Ht!==A)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Ht),w.copy(Ut),A=Ht),g=k,S=!1}function qt(k,rt){k.side===oe?wt(i.CULL_FACE):xt(i.CULL_FACE);let q=k.side===qe;rt&&(q=!q),Et(q),k.blending===_s&&k.transparent===!1?H(mi):H(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let nt=k.stencilWrite;a.setTest(nt),nt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function Lt(k){k!==hf?(xt(i.CULL_FACE),k!==R&&(k===ql?i.cullFace(i.BACK):k===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),R=k}function _t(k){k!==U&&(I&&i.lineWidth(k),U=k)}function Dt(k,rt,q){k?(xt(i.POLYGON_OFFSET_FILL),(T!==rt||C!==q)&&(i.polygonOffset(rt,q),T=rt,C=q)):wt(i.POLYGON_OFFSET_FILL)}function It(k){k?xt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function O(k){k===void 0&&(k=i.TEXTURE0+L-1),B!==k&&(i.activeTexture(k),B=k)}function P(k,rt,q){q===void 0&&(B===null?q=i.TEXTURE0+L-1:q=B);let nt=G[q];nt===void 0&&(nt={type:void 0,texture:void 0},G[q]=nt),(nt.type!==k||nt.texture!==rt)&&(B!==q&&(i.activeTexture(q),B=q),i.bindTexture(k,rt||gt[k]),nt.type=k,nt.texture=rt)}function W(){let k=G[B];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(k){pt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),pt.copy(k))}function tt(k){Q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function et(k,rt){let q=l.get(rt);q===void 0&&(q=new WeakMap,l.set(rt,q));let nt=q.get(k);nt===void 0&&(nt=i.getUniformBlockIndex(rt,k.name),q.set(k,nt))}function ct(k,rt){let nt=l.get(rt).get(k);c.get(rt)!==nt&&(i.uniformBlockBinding(rt,nt,k.__bindingPointIndex),c.set(rt,nt))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,G={},f={},u=new WeakMap,m=[],p=null,_=!1,g=null,d=null,y=null,E=null,x=null,M=null,v=null,w=new Bt(0,0,0),A=0,S=!1,b=null,R=null,U=null,T=null,C=null,pt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:wt,bindFramebuffer:Mt,drawBuffers:$,useProgram:K,setBlending:H,setMaterial:qt,setFlipSided:Et,setCullFace:Lt,setLineWidth:_t,setPolygonOffset:Dt,setScissorTest:It,activeTexture:O,bindTexture:P,unbindTexture:W,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:F,texImage3D:V,updateUBOMapping:et,uniformBlockBinding:ct,texStorage2D:$t,texStorage3D:vt,texSubImage2D:dt,texSubImage3D:Nt,compressedTexSubImage2D:St,compressedTexSubImage3D:At,scissor:j,viewport:tt,reset:yt}}function Wh(i,t,e,n){let s=zg(n);switch(e){case iu:return i*t;case ru:return i*t;case ou:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case lc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case ei:case tu:return{byteLength:1,components:1};case lr:case eu:case dr:return{byteLength:2,components:1};case Qc:case jc:return{byteLength:2,components:4};case Xi:case Kc:case kn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,P){return m?new OffscreenCanvas(O,P):Qr("canvas")}function _(O,P,W){let at=1,ht=It(O);if((ht.width>W||ht.height>W)&&(at=W/Math.max(ht.width,ht.height)),at<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let dt=Math.floor(at*ht.width),Nt=Math.floor(at*ht.height);f===void 0&&(f=p(dt,Nt));let St=P?p(dt,Nt):f;return St.width=dt,St.height=Nt,St.getContext("2d").drawImage(O,0,0,dt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+dt+"x"+Nt+")."),St}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),O;return O}function g(O){return O.generateMipmaps}function d(O){i.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(O,P,W,at,ht=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let dt=P;if(P===i.RED&&(W===i.FLOAT&&(dt=i.R32F),W===i.HALF_FLOAT&&(dt=i.R16F),W===i.UNSIGNED_BYTE&&(dt=i.R8)),P===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.R8UI),W===i.UNSIGNED_SHORT&&(dt=i.R16UI),W===i.UNSIGNED_INT&&(dt=i.R32UI),W===i.BYTE&&(dt=i.R8I),W===i.SHORT&&(dt=i.R16I),W===i.INT&&(dt=i.R32I)),P===i.RG&&(W===i.FLOAT&&(dt=i.RG32F),W===i.HALF_FLOAT&&(dt=i.RG16F),W===i.UNSIGNED_BYTE&&(dt=i.RG8)),P===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.RG8UI),W===i.UNSIGNED_SHORT&&(dt=i.RG16UI),W===i.UNSIGNED_INT&&(dt=i.RG32UI),W===i.BYTE&&(dt=i.RG8I),W===i.SHORT&&(dt=i.RG16I),W===i.INT&&(dt=i.RG32I)),P===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),W===i.UNSIGNED_INT&&(dt=i.RGB32UI),W===i.BYTE&&(dt=i.RGB8I),W===i.SHORT&&(dt=i.RGB16I),W===i.INT&&(dt=i.RGB32I)),P===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),W===i.UNSIGNED_INT&&(dt=i.RGBA32UI),W===i.BYTE&&(dt=i.RGBA8I),W===i.SHORT&&(dt=i.RGBA16I),W===i.INT&&(dt=i.RGBA32I)),P===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),P===i.RGBA){let Nt=ht?Mo:re.getTransfer(at);W===i.FLOAT&&(dt=i.RGBA32F),W===i.HALF_FLOAT&&(dt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(dt=Nt===de?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(O,P){let W;return O?P===null||P===Xi||P===Es?W=i.DEPTH24_STENCIL8:P===kn?W=i.DEPTH32F_STENCIL8:P===lr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Xi||P===Es?W=i.DEPTH_COMPONENT24:P===kn?W=i.DEPTH_COMPONENT32F:P===lr&&(W=i.DEPTH_COMPONENT16),W}function M(O,P){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==mn&&O.minFilter!==zn?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function v(O){let P=O.target;P.removeEventListener("dispose",v),A(P),P.isVideoTexture&&h.delete(P)}function w(O){let P=O.target;P.removeEventListener("dispose",w),b(P)}function A(O){let P=n.get(O);if(P.__webglInit===void 0)return;let W=O.source,at=u.get(W);if(at){let ht=at[P.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(O),Object.keys(at).length===0&&u.delete(W)}n.remove(O)}function S(O){let P=n.get(O);i.deleteTexture(P.__webglTexture);let W=O.source,at=u.get(W);delete at[P.__cacheKey],o.memory.textures--}function b(O){let P=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let ht=0;ht<P.__webglFramebuffer[at].length;ht++)i.deleteFramebuffer(P.__webglFramebuffer[at][ht]);else i.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)i.deleteFramebuffer(P.__webglFramebuffer[at]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=O.textures;for(let at=0,ht=W.length;at<ht;at++){let dt=n.get(W[at]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(W[at])}n.remove(O)}let R=0;function U(){R=0}function T(){let O=R;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),R+=1,O}function C(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function L(O,P){let W=n.get(O);if(O.isVideoTexture&&_t(O),O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){let at=O.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,O,P);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+P)}function I(O,P){let W=n.get(O);if(O.version>0&&W.__version!==O.version){Q(W,O,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+P)}function z(O,P){let W=n.get(O);if(O.version>0&&W.__version!==O.version){Q(W,O,P);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+P)}function N(O,P){let W=n.get(O);if(O.version>0&&W.__version!==O.version){ot(W,O,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+P)}let B={[Wi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},G={[mn]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},J={[Vf]:i.NEVER,[Zf]:i.ALWAYS,[Gf]:i.LESS,[hu]:i.LEQUAL,[Wf]:i.EQUAL,[Yf]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function ft(O,P){if(P.type===kn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===zn||P.magFilter===jo||P.magFilter===yr||P.magFilter===Gi||P.minFilter===zn||P.minFilter===jo||P.minFilter===yr||P.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,B[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,B[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,B[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,G[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,G[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,J[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===mn||P.minFilter!==yr&&P.minFilter!==Gi||P.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function pt(O,P){let W=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",v));let at=P.source,ht=u.get(at);ht===void 0&&(ht={},u.set(at,ht));let dt=C(P);if(dt!==O.__cacheKey){ht[dt]===void 0&&(ht[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ht[dt].usedTimes++;let Nt=ht[O.__cacheKey];Nt!==void 0&&(ht[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(P)),O.__cacheKey=dt,O.__webglTexture=ht[dt].texture}return W}function Q(O,P,W){let at=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=i.TEXTURE_3D);let ht=pt(O,P),dt=P.source;e.bindTexture(at,O.__webglTexture,i.TEXTURE0+W);let Nt=n.get(dt);if(dt.version!==Nt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let St=re.getPrimaries(re.workingColorSpace),At=P.colorSpace===pi?null:re.getPrimaries(P.colorSpace),$t=P.colorSpace===pi||St===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let vt=_(P.image,!1,s.maxTextureSize);vt=Dt(P,vt);let F=r.convert(P.format,P.colorSpace),V=r.convert(P.type),j=E(P.internalFormat,F,V,P.colorSpace,P.isVideoTexture);ft(at,P);let tt,et=P.mipmaps,ct=P.isVideoTexture!==!0,yt=Nt.__version===void 0||ht===!0,k=dt.dataReady,rt=M(P,vt);if(P.isDepthTexture)j=x(P.format===Ts,P.type),yt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,j,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,j,vt.width,vt.height,0,F,V,null));else if(P.isDataTexture)if(et.length>0){ct&&yt&&e.texStorage2D(i.TEXTURE_2D,rt,j,et[0].width,et[0].height);for(let q=0,nt=et.length;q<nt;q++)tt=et[q],ct?k&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,tt.width,tt.height,F,V,tt.data):e.texImage2D(i.TEXTURE_2D,q,j,tt.width,tt.height,0,F,V,tt.data);P.generateMipmaps=!1}else ct?(yt&&e.texStorage2D(i.TEXTURE_2D,rt,j,vt.width,vt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,F,V,vt.data)):e.texImage2D(i.TEXTURE_2D,0,j,vt.width,vt.height,0,F,V,vt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ct&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,j,et[0].width,et[0].height,vt.depth);for(let q=0,nt=et.length;q<nt;q++)if(tt=et[q],P.format!==Cn)if(F!==null)if(ct){if(k)if(P.layerUpdates.size>0){let ut=Wh(tt.width,tt.height,P.format,P.type);for(let lt of P.layerUpdates){let Tt=tt.data.subarray(lt*ut/tt.data.BYTES_PER_ELEMENT,(lt+1)*ut/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,lt,tt.width,tt.height,1,F,Tt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,tt.width,tt.height,vt.depth,F,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,j,tt.width,tt.height,vt.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,tt.width,tt.height,vt.depth,F,V,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,j,tt.width,tt.height,vt.depth,0,F,V,tt.data)}else{ct&&yt&&e.texStorage2D(i.TEXTURE_2D,rt,j,et[0].width,et[0].height);for(let q=0,nt=et.length;q<nt;q++)tt=et[q],P.format!==Cn?F!==null?ct?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,tt.width,tt.height,F,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,j,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?k&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,tt.width,tt.height,F,V,tt.data):e.texImage2D(i.TEXTURE_2D,q,j,tt.width,tt.height,0,F,V,tt.data)}else if(P.isDataArrayTexture)if(ct){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,j,vt.width,vt.height,vt.depth),k)if(P.layerUpdates.size>0){let q=Wh(vt.width,vt.height,P.format,P.type);for(let nt of P.layerUpdates){let ut=vt.data.subarray(nt*q/vt.data.BYTES_PER_ELEMENT,(nt+1)*q/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,vt.width,vt.height,1,F,V,ut)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,F,V,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,vt.width,vt.height,vt.depth,0,F,V,vt.data);else if(P.isData3DTexture)ct?(yt&&e.texStorage3D(i.TEXTURE_3D,rt,j,vt.width,vt.height,vt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,F,V,vt.data)):e.texImage3D(i.TEXTURE_3D,0,j,vt.width,vt.height,vt.depth,0,F,V,vt.data);else if(P.isFramebufferTexture){if(yt)if(ct)e.texStorage2D(i.TEXTURE_2D,rt,j,vt.width,vt.height);else{let q=vt.width,nt=vt.height;for(let ut=0;ut<rt;ut++)e.texImage2D(i.TEXTURE_2D,ut,j,q,nt,0,F,V,null),q>>=1,nt>>=1}}else if(et.length>0){if(ct&&yt){let q=It(et[0]);e.texStorage2D(i.TEXTURE_2D,rt,j,q.width,q.height)}for(let q=0,nt=et.length;q<nt;q++)tt=et[q],ct?k&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,F,V,tt):e.texImage2D(i.TEXTURE_2D,q,j,F,V,tt);P.generateMipmaps=!1}else if(ct){if(yt){let q=It(vt);e.texStorage2D(i.TEXTURE_2D,rt,j,q.width,q.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,F,V,vt)}else e.texImage2D(i.TEXTURE_2D,0,j,F,V,vt);g(P)&&d(at),Nt.__version=dt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function ot(O,P,W){if(P.image.length!==6)return;let at=pt(O,P),ht=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+W);let dt=n.get(ht);if(ht.version!==dt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);let Nt=re.getPrimaries(re.workingColorSpace),St=P.colorSpace===pi?null:re.getPrimaries(P.colorSpace),At=P.colorSpace===pi||Nt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let $t=P.isCompressedTexture||P.image[0].isCompressedTexture,vt=P.image[0]&&P.image[0].isDataTexture,F=[];for(let nt=0;nt<6;nt++)!$t&&!vt?F[nt]=_(P.image[nt],!0,s.maxCubemapSize):F[nt]=vt?P.image[nt].image:P.image[nt],F[nt]=Dt(P,F[nt]);let V=F[0],j=r.convert(P.format,P.colorSpace),tt=r.convert(P.type),et=E(P.internalFormat,j,tt,P.colorSpace),ct=P.isVideoTexture!==!0,yt=dt.__version===void 0||at===!0,k=ht.dataReady,rt=M(P,V);ft(i.TEXTURE_CUBE_MAP,P);let q;if($t){ct&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,et,V.width,V.height);for(let nt=0;nt<6;nt++){q=F[nt].mipmaps;for(let ut=0;ut<q.length;ut++){let lt=q[ut];P.format!==Cn?j!==null?ct?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,0,0,lt.width,lt.height,j,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,et,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,0,0,lt.width,lt.height,j,tt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,et,lt.width,lt.height,0,j,tt,lt.data)}}}else{if(q=P.mipmaps,ct&&yt){q.length>0&&rt++;let nt=It(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,et,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(vt){ct?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,F[nt].width,F[nt].height,j,tt,F[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,et,F[nt].width,F[nt].height,0,j,tt,F[nt].data);for(let ut=0;ut<q.length;ut++){let Tt=q[ut].image[nt].image;ct?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,0,0,Tt.width,Tt.height,j,tt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,et,Tt.width,Tt.height,0,j,tt,Tt.data)}}else{ct?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,j,tt,F[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,et,j,tt,F[nt]);for(let ut=0;ut<q.length;ut++){let lt=q[ut];ct?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,0,0,j,tt,lt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,et,j,tt,lt.image[nt])}}}g(P)&&d(i.TEXTURE_CUBE_MAP),dt.__version=ht.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function gt(O,P,W,at,ht,dt){let Nt=r.convert(W.format,W.colorSpace),St=r.convert(W.type),At=E(W.internalFormat,Nt,St,W.colorSpace),$t=n.get(P),vt=n.get(W);if(vt.__renderTarget=P,!$t.__hasExternalTextures){let F=Math.max(1,P.width>>dt),V=Math.max(1,P.height>>dt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,dt,At,F,V,P.depth,0,Nt,St,null):e.texImage2D(ht,dt,At,F,V,0,Nt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Lt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ht,vt.__webglTexture,0,Et(P)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ht,vt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(O,P,W){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){let at=P.depthTexture,ht=at&&at.isDepthTexture?at.type:null,dt=x(P.stencilBuffer,ht),Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Et(P);Lt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,dt,P.width,P.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,dt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,O)}else{let at=P.textures;for(let ht=0;ht<at.length;ht++){let dt=at[ht],Nt=r.convert(dt.format,dt.colorSpace),St=r.convert(dt.type),At=E(dt.internalFormat,Nt,St,dt.colorSpace),$t=Et(P);W&&Lt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,At,P.width,P.height):Lt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,At,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,At,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(P.depthTexture);at.__renderTarget=P,(!at.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),L(P.depthTexture,0);let ht=at.__webglTexture,dt=Et(P);if(P.depthTexture.format===ys)Lt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(P.depthTexture.format===Ts)Lt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Mt(O){let P=n.get(O),W=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let at=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){let ht=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",ht)};at.addEventListener("dispose",ht),P.__depthDisposeCallback=ht}P.__boundDepthTexture=at}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");wt(P.__webglFramebuffer,O)}else if(W){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=i.createRenderbuffer(),xt(P.__webglDepthbuffer[at],O,!1);else{let ht=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),xt(P.__webglDepthbuffer,O,!1);else{let at=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(O,P,W){let at=n.get(O);P!==void 0&&gt(at.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Mt(O)}function K(O){let P=O.texture,W=n.get(O),at=n.get(P);O.addEventListener("dispose",w);let ht=O.textures,dt=O.isWebGLCubeRenderTarget===!0,Nt=ht.length>1;if(Nt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=P.version,o.memory.textures++),dt){W.__webglFramebuffer=[];for(let St=0;St<6;St++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[St]=[];for(let At=0;At<P.mipmaps.length;At++)W.__webglFramebuffer[St][At]=i.createFramebuffer()}else W.__webglFramebuffer[St]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let St=0;St<P.mipmaps.length;St++)W.__webglFramebuffer[St]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let St=0,At=ht.length;St<At;St++){let $t=n.get(ht[St]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Lt(O)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let St=0;St<ht.length;St++){let At=ht[St];W.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[St]);let $t=r.convert(At.format,At.colorSpace),vt=r.convert(At.type),F=E(At.internalFormat,$t,vt,At.colorSpace,O.isXRRenderTarget===!0),V=Et(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,F,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,W.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(W.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ft(i.TEXTURE_CUBE_MAP,P);for(let St=0;St<6;St++)if(P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)gt(W.__webglFramebuffer[St][At],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,At);else gt(W.__webglFramebuffer[St],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(P)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let St=0,At=ht.length;St<At;St++){let $t=ht[St],vt=n.get($t);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),ft(i.TEXTURE_2D,$t),gt(W.__webglFramebuffer,O,$t,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g($t)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(St=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,at.__webglTexture),ft(St,P),P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)gt(W.__webglFramebuffer[At],O,P,i.COLOR_ATTACHMENT0,St,At);else gt(W.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,St,0);g(P)&&d(St),e.unbindTexture()}O.depthBuffer&&Mt(O)}function mt(O){let P=O.textures;for(let W=0,at=P.length;W<at;W++){let ht=P[W];if(g(ht)){let dt=y(O),Nt=n.get(ht).__webglTexture;e.bindTexture(dt,Nt),d(dt),e.unbindTexture()}}}let Ct=[],H=[];function qt(O){if(O.samples>0){if(Lt(O)===!1){let P=O.textures,W=O.width,at=O.height,ht=i.COLOR_BUFFER_BIT,dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(O),St=P.length>1;if(St)for(let At=0;At<P.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let At=0;At<P.length;At++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let $t=n.get(P[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,ht,i.NEAREST),c===!0&&(Ct.length=0,H.length=0,Ct.push(i.COLOR_ATTACHMENT0+At),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Ct.push(dt),H.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let At=0;At<P.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let $t=n.get(P[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Et(O){return Math.min(s.maxSamples,O.samples)}function Lt(O){let P=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function _t(O){let P=o.render.frame;h.get(O)!==P&&(h.set(O,P),O.update())}function Dt(O,P){let W=O.colorSpace,at=O.format,ht=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||W!==Us&&W!==pi&&(re.getTransfer(W)===de?(at!==Cn||ht!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function It(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=$,this.setupRenderTarget=K,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Lt}function Bg(i,t){function e(n,s=pi){let r,o=re.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Cn)return i.RGBA;if(n===ru)return i.LUMINANCE;if(n===ou)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===au)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===lc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zr)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===uc||n===fc||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cc=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,p=.005;l.inputState.pinching&&u>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:Vg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,p=null,_=new Ic,g=e.getContextAttributes(),d=null,y=null,E=[],x=[],M=new jt,v=null,w=new Pe;w.viewport=new Se;let A=new Pe;A.viewport=new Se;let S=[w,A],b=new Cc,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=E[Q];return ot===void 0&&(ot=new cr,E[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=E[Q];return ot===void 0&&(ot=new cr,E[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=E[Q];return ot===void 0&&(ot=new cr,E[Q]=ot),ot.getHandSpace()};function T(Q){let ot=x.indexOf(Q.inputSource);if(ot===-1)return;let gt=E[ot];gt!==void 0&&(gt.update(Q.inputSource,Q.frame,l||o),gt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function C(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<E.length;Q++){let ot=x[Q];ot!==null&&(x[Q]=null,E[Q].disconnect(ot))}R=null,U=null,_.reset(),t.setRenderTarget(d),m=null,u=null,f=null,s=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",C),s.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new In(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,gt=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?Ts:ys,gt=g.stencil?Es:Xi);let wt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new In(u.textureWidth,u.textureHeight,{format:Cn,type:ei,depthTexture:new co(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(Q){for(let ot=0;ot<Q.removed.length;ot++){let gt=Q.removed[ot],xt=x.indexOf(gt);xt>=0&&(x[xt]=null,E[xt].disconnect(gt))}for(let ot=0;ot<Q.added.length;ot++){let gt=Q.added[ot],xt=x.indexOf(gt);if(xt===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=x.length){x.push(gt),xt=Mt;break}else if(x[Mt]===null){x[Mt]=gt,xt=Mt;break}if(xt===-1)break}let wt=E[xt];wt&&wt.connect(gt)}}let I=new X,z=new X;function N(Q,ot,gt){I.setFromMatrixPosition(ot.matrixWorld),z.setFromMatrixPosition(gt.matrixWorld);let xt=I.distanceTo(z),wt=ot.projectionMatrix.elements,Mt=gt.projectionMatrix.elements,$=wt[14]/(wt[10]-1),K=wt[14]/(wt[10]+1),mt=(wt[9]+1)/wt[5],Ct=(wt[9]-1)/wt[5],H=(wt[8]-1)/wt[0],qt=(Mt[8]+1)/Mt[0],Et=$*H,Lt=$*qt,_t=xt/(-H+qt),Dt=_t*-H;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Dt),Q.translateZ(_t),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),wt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let It=$+_t,O=K+_t,P=Et-Dt,W=Lt+(xt-Dt),at=mt*K/O*It,ht=Ct*K/O*It;Q.projectionMatrix.makePerspective(P,W,at,ht,It,O),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function B(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,gt=Q.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(gt=_.depthFar)),b.near=A.near=w.near=ot,b.far=A.far=w.far=gt,(R!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,U=b.far),w.layers.mask=Q.layers.mask|2,A.layers.mask=Q.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;let xt=Q.parent,wt=b.cameras;B(b,xt);for(let Mt=0;Mt<wt.length;Mt++)B(wt[Mt],xt);wt.length===2?N(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),G(Q,b,xt)};function G(Q,ot,gt){gt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(gt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=mc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let J=null;function ft(Q,ot){if(h=ot.getViewerPose(l||o),p=ot,h!==null){let gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let xt=!1;gt.length!==b.cameras.length&&(b.cameras.length=0,xt=!0);for(let Mt=0;Mt<gt.length;Mt++){let $=gt[Mt],K=null;if(m!==null)K=m.getViewport($);else{let Ct=f.getViewSubImage(u,$);K=Ct.viewport,Mt===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,u.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(y))}let mt=S[Mt];mt===void 0&&(mt=new Pe,mt.layers.enable(Mt),mt.viewport=new Se,S[Mt]=mt),mt.matrix.fromArray($.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray($.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(K.x,K.y,K.width,K.height),Mt===0&&(b.matrix.copy(mt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xt===!0&&b.cameras.push(mt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Mt=f.getDepthInformation(gt[0]);Mt&&Mt.isValid&&Mt.texture&&_.init(t,Mt,s.renderState)}}for(let gt=0;gt<E.length;gt++){let xt=x[gt],wt=E[gt];xt!==null&&wt!==void 0&&wt.update(xt,ot,l||o)}J&&J(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let pt=new pu;pt.setAnimationLoop(ft),this.setAnimationLoop=function(Q){J=Q},this.dispose=function(){}}},Oi=new Bn,Wg=new le;function Xg(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,du(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,y,E,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&m(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,y,E):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===qe&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===qe&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let y=t.get(d),E=y.envMap,x=y.envMapRotation;E&&(g.envMap.value=E,Oi.copy(x),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Oi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,y,E){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=E*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qe&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let y=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,E){let x=E.program;n.uniformBlockBinding(y,x)}function l(y,E){let x=s[y.id];x===void 0&&(p(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));let M=E.program;n.updateUBOMapping(y,M);let v=t.render.frame;r[y.id]!==v&&(u(y),r[y.id]=v)}function h(y){let E=f();y.__bindingPointIndex=E;let x=i.createBuffer(),M=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let E=s[y.id],x=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,w=x.length;v<w;v++){let A=Array.isArray(x[v])?x[v]:[x[v]];for(let S=0,b=A.length;S<b;S++){let R=A[S];if(m(R,v,S,M)===!0){let U=R.__offset,T=Array.isArray(R.value)?R.value:[R.value],C=0;for(let L=0;L<T.length;L++){let I=T[L],z=_(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,U+C,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,E,x,M){let v=y.value,w=E+"_"+x;if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:M[w]=v.clone(),!0;{let A=M[w];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[w]=v,!0}else if(A.equals(v)===!1)return A.copy(v),!0}return!1}function p(y){let E=y.uniforms,x=0,M=16;for(let w=0,A=E.length;w<A;w++){let S=Array.isArray(E[w])?E[w]:[E[w]];for(let b=0,R=S.length;b<R;b++){let U=S[b],T=Array.isArray(U.value)?U.value:[U.value];for(let C=0,L=T.length;C<L;C++){let I=T[C],z=_(I),N=x%M,B=N%z.boundary,G=N+B;x+=B,G!==0&&M-G<z.storage&&(x+=M-G),U.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=z.storage}}}let v=x%M;return v>0&&(x+=M-v),y.__size=x,y.__cache={},this}function _(y){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function g(y){let E=y.target;E.removeEventListener("dispose",g);let x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var lo=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,y=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=gi,this.toneMappingExposure=1;let x=this,M=!1,v=0,w=0,A=null,S=-1,b=null,R=new Se,U=new Se,T=null,C=new Bt(0),L=0,I=e.width,z=e.height,N=1,B=null,G=null,J=new Se(0,0,I,z),ft=new Se(0,0,I,z),pt=!1,Q=new hr,ot=!1,gt=!1,xt=new le,wt=new le,Mt=new X,$=new Se,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Ct(){return A===null?N:1}let H=n;function qt(D,Y){return e.getContext(D,Y)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),H===null){let Y="webgl2";if(H=qt(Y,D),H===null)throw qt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Et,Lt,_t,Dt,It,O,P,W,at,ht,dt,Nt,St,At,$t,vt,F,V,j,tt,et,ct,yt,k;function rt(){Et=new cm(H),Et.init(),ct=new Bg(H,Et),Lt=new nm(H,Et,t,ct),_t=new Og(H,Et),Lt.reverseDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),Dt=new um(H),It=new Sg,O=new kg(H,Et,_t,It,Lt,ct,Dt),P=new sm(x),W=new am(x),at=new _d(H),yt=new tm(H,at),ht=new lm(H,at,Dt,yt),dt=new dm(H,ht,at,Dt),j=new fm(H,Lt,O),vt=new im(It),Nt=new wg(x,P,W,Et,Lt,yt,vt),St=new Xg(x,It),At=new Tg,$t=new Lg(Et),V=new j0(x,P,W,_t,dt,m,c),F=new Ng(x,dt,Lt),k=new qg(H,Dt,Lt,_t),tt=new em(H,Et,Dt),et=new hm(H,Et,Dt),Dt.programs=Nt.programs,x.capabilities=Lt,x.extensions=Et,x.properties=It,x.renderLists=At,x.shadowMap=F,x.state=_t,x.info=Dt}rt();let q=new Pc(x,H);this.xr=q,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let D=Et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(D){D!==void 0&&(N=D,this.setSize(I,z,!1))},this.getSize=function(D){return D.set(I,z)},this.setSize=function(D,Y,it=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,z=Y,e.width=Math.floor(D*N),e.height=Math.floor(Y*N),it===!0&&(e.style.width=D+"px",e.style.height=Y+"px"),this.setViewport(0,0,D,Y)},this.getDrawingBufferSize=function(D){return D.set(I*N,z*N).floor()},this.setDrawingBufferSize=function(D,Y,it){I=D,z=Y,N=it,e.width=Math.floor(D*it),e.height=Math.floor(Y*it),this.setViewport(0,0,D,Y)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(J)},this.setViewport=function(D,Y,it,st){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,Y,it,st),_t.viewport(R.copy(J).multiplyScalar(N).round())},this.getScissor=function(D){return D.copy(ft)},this.setScissor=function(D,Y,it,st){D.isVector4?ft.set(D.x,D.y,D.z,D.w):ft.set(D,Y,it,st),_t.scissor(U.copy(ft).multiplyScalar(N).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(D){_t.setScissorTest(pt=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(D=!0,Y=!0,it=!0){let st=0;if(D){let Z=!1;if(A!==null){let bt=A.texture.format;Z=bt===il||bt===nl||bt===el}if(Z){let bt=A.texture.type,Pt=bt===ei||bt===Xi||bt===lr||bt===Es||bt===Qc||bt===jc,Ot=V.getClearColor(),zt=V.getClearAlpha(),Yt=Ot.r,Jt=Ot.g,kt=Ot.b;Pt?(p[0]=Yt,p[1]=Jt,p[2]=kt,p[3]=zt,H.clearBufferuiv(H.COLOR,0,p)):(_[0]=Yt,_[1]=Jt,_[2]=kt,_[3]=zt,H.clearBufferiv(H.COLOR,0,_))}else st|=H.COLOR_BUFFER_BIT}Y&&(st|=H.DEPTH_BUFFER_BIT),it&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),At.dispose(),$t.dispose(),It.dispose(),P.dispose(),W.dispose(),dt.dispose(),yt.dispose(),k.dispose(),Nt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ke),q.removeEventListener("sessionend",Oe),xe.stop()};function nt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let D=Dt.autoReset,Y=F.enabled,it=F.autoUpdate,st=F.needsUpdate,Z=F.type;rt(),Dt.autoReset=D,F.enabled=Y,F.autoUpdate=it,F.needsUpdate=st,F.type=Z}function lt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Tt(D){let Y=D.target;Y.removeEventListener("dispose",Tt),Ut(Y)}function Ut(D){Ht(D),It.remove(D)}function Ht(D){let Y=It.get(D).programs;Y!==void 0&&(Y.forEach(function(it){Nt.releaseProgram(it)}),D.isShaderMaterial&&Nt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Y,it,st,Z,bt){Y===null&&(Y=K);let Pt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=af(D,Y,it,st,Z);_t.setMaterial(st,Pt);let zt=it.index,Yt=1;if(st.wireframe===!0){if(zt=ht.getWireframeAttribute(it),zt===void 0)return;Yt=2}let Jt=it.drawRange,kt=it.attributes.position,ce=Jt.start*Yt,me=(Jt.start+Jt.count)*Yt;bt!==null&&(ce=Math.max(ce,bt.start*Yt),me=Math.min(me,(bt.start+bt.count)*Yt)),zt!==null?(ce=Math.max(ce,0),me=Math.min(me,zt.count)):kt!=null&&(ce=Math.max(ce,0),me=Math.min(me,kt.count));let _e=me-ce;if(_e<0||_e===1/0)return;yt.setup(Z,st,Ot,it,zt);let rn,he=tt;if(zt!==null&&(rn=at.get(zt),he=et,he.setIndex(rn)),Z.isMesh)st.wireframe===!0?(_t.setLineWidth(st.wireframeLinewidth*Ct()),he.setMode(H.LINES)):he.setMode(H.TRIANGLES);else if(Z.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),_t.setLineWidth(Vt*Ct()),Z.isLineSegments?he.setMode(H.LINES):Z.isLineLoop?he.setMode(H.LINE_LOOP):he.setMode(H.LINE_STRIP)}else Z.isPoints?he.setMode(H.POINTS):Z.isSprite&&he.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)he.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))he.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Vt=Z._multiDrawStarts,Xn=Z._multiDrawCounts,ue=Z._multiDrawCount,En=zt?at.get(zt).bytesPerElement:1,es=It.get(st).currentProgram.getUniforms();for(let fn=0;fn<ue;fn++)es.setValue(H,"_gl_DrawID",fn),he.render(Vt[fn]/En,Xn[fn])}else if(Z.isInstancedMesh)he.renderInstances(ce,_e,Z.count);else if(it.isInstancedBufferGeometry){let Vt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Xn=Math.min(it.instanceCount,Vt);he.renderInstances(ce,_e,Xn)}else he.render(ce,_e)};function Ft(D,Y,it){D.transparent===!0&&D.side===oe&&D.forceSinglePass===!1?(D.side=qe,D.needsUpdate=!0,Pi(D,Y,it),D.side=xi,D.needsUpdate=!0,Pi(D,Y,it),D.side=oe):Pi(D,Y,it)}this.compile=function(D,Y,it=null){it===null&&(it=D),d=$t.get(it),d.init(Y),E.push(d),it.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),D!==it&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let st=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let Ot=bt[Pt];Ft(Ot,it,Z),st.add(Ot)}else Ft(bt,it,Z),st.add(bt)}),E.pop(),d=null,st},this.compileAsync=function(D,Y,it=null){let st=this.compile(D,Y,it);return new Promise(Z=>{function bt(){if(st.forEach(function(Pt){It.get(Pt).currentProgram.isReady()&&st.delete(Pt)}),st.size===0){Z(D);return}setTimeout(bt,10)}Et.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ee=null;function ve(D){ee&&ee(D)}function Ke(){xe.stop()}function Oe(){xe.start()}let xe=new pu;xe.setAnimationLoop(ve),typeof self<"u"&&xe.setContext(self),this.setAnimationLoop=function(D){ee=D,q.setAnimationLoop(D),D===null?xe.stop():xe.start()},q.addEventListener("sessionstart",Ke),q.addEventListener("sessionend",Oe),this.render=function(D,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(Y),Y=q.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,Y,A),d=$t.get(D,E.length),d.init(Y),E.push(d),wt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(wt),gt=this.localClippingEnabled,ot=vt.init(this.clippingPlanes,gt),g=At.get(D,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let bt=x.xr.getDepthSensingMesh();bt!==null&&sn(bt,Y,-1/0,x.sortObjects)}sn(D,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(B,G),mt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,mt&&V.addToRenderList(g,D),this.info.render.frame++,ot===!0&&vt.beginShadows();let it=d.state.shadowsArray;F.render(it,D,Y),ot===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,Z=g.transmissive;if(d.setupLights(),Y.isArrayCamera){let bt=Y.cameras;if(Z.length>0)for(let Pt=0,Ot=bt.length;Pt<Ot;Pt++){let zt=bt[Pt];Ge(st,Z,D,zt)}mt&&V.render(D);for(let Pt=0,Ot=bt.length;Pt<Ot;Pt++){let zt=bt[Pt];un(g,D,zt,zt.viewport)}}else Z.length>0&&Ge(st,Z,D,Y),mt&&V.render(D),un(g,D,Y);A!==null&&(O.updateMultisampleRenderTarget(A),O.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(x,D,Y),yt.resetDefaultState(),S=-1,b=null,E.pop(),E.length>0?(d=E[E.length-1],ot===!0&&vt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function sn(D,Y,it,st){if(D.visible===!1)return;if(D.layers.test(Y.layers)){if(D.isGroup)it=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Y);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Q.intersectsSprite(D)){st&&$.setFromMatrixPosition(D.matrixWorld).applyMatrix4(wt);let Pt=dt.update(D),Ot=D.material;Ot.visible&&g.push(D,Pt,Ot,it,$.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Q.intersectsObject(D))){let Pt=dt.update(D),Ot=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),$.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),$.copy(Pt.boundingSphere.center)),$.applyMatrix4(D.matrixWorld).applyMatrix4(wt)),Array.isArray(Ot)){let zt=Pt.groups;for(let Yt=0,Jt=zt.length;Yt<Jt;Yt++){let kt=zt[Yt],ce=Ot[kt.materialIndex];ce&&ce.visible&&g.push(D,Pt,ce,it,$.z,kt)}}else Ot.visible&&g.push(D,Pt,Ot,it,$.z,null)}}let bt=D.children;for(let Pt=0,Ot=bt.length;Pt<Ot;Pt++)sn(bt[Pt],Y,it,st)}function un(D,Y,it,st){let Z=D.opaque,bt=D.transmissive,Pt=D.transparent;d.setupLightsView(it),ot===!0&&vt.setGlobalState(x.clippingPlanes,it),st&&_t.viewport(R.copy(st)),Z.length>0&&Ci(Z,Y,it),bt.length>0&&Ci(bt,Y,it),Pt.length>0&&Ci(Pt,Y,it),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ge(D,Y,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new In(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?dr:ei,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let bt=d.state.transmissionRenderTarget[st.id],Pt=st.viewport||R;bt.setSize(Pt.z,Pt.w);let Ot=x.getRenderTarget();x.setRenderTarget(bt),x.getClearColor(C),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),mt&&V.render(it);let zt=x.toneMapping;x.toneMapping=gi;let Yt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),ot===!0&&vt.setGlobalState(x.clippingPlanes,st),Ci(D,it,st),O.updateMultisampleRenderTarget(bt),O.updateRenderTargetMipmap(bt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,ce=Y.length;kt<ce;kt++){let me=Y[kt],_e=me.object,rn=me.geometry,he=me.material,Vt=me.group;if(he.side===oe&&_e.layers.test(st.layers)){let Xn=he.side;he.side=qe,he.needsUpdate=!0,Ii(_e,it,st,rn,he,Vt),he.side=Xn,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(O.updateMultisampleRenderTarget(bt),O.updateRenderTargetMipmap(bt))}x.setRenderTarget(Ot),x.setClearColor(C,L),Yt!==void 0&&(st.viewport=Yt),x.toneMapping=zt}function Ci(D,Y,it){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,bt=D.length;Z<bt;Z++){let Pt=D[Z],Ot=Pt.object,zt=Pt.geometry,Yt=st===null?Pt.material:st,Jt=Pt.group;Ot.layers.test(it.layers)&&Ii(Ot,Y,it,zt,Yt,Jt)}}function Ii(D,Y,it,st,Z,bt){D.onBeforeRender(x,Y,it,st,Z,bt),D.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(x,Y,it,st,D,bt),Z.transparent===!0&&Z.side===oe&&Z.forceSinglePass===!1?(Z.side=qe,Z.needsUpdate=!0,x.renderBufferDirect(it,Y,st,Z,D,bt),Z.side=xi,Z.needsUpdate=!0,x.renderBufferDirect(it,Y,st,Z,D,bt),Z.side=oe):x.renderBufferDirect(it,Y,st,Z,D,bt),D.onAfterRender(x,Y,it,st,Z,bt)}function Pi(D,Y,it){Y.isScene!==!0&&(Y=K);let st=It.get(D),Z=d.state.lights,bt=d.state.shadowsArray,Pt=Z.state.version,Ot=Nt.getParameters(D,Z.state,bt,Y,it),zt=Nt.getProgramCacheKey(Ot),Yt=st.programs;st.environment=D.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(D.isMeshStandardMaterial?W:P).get(D.envMap||st.environment),st.envMapRotation=st.environment!==null&&D.envMap===null?Y.environmentRotation:D.envMapRotation,Yt===void 0&&(D.addEventListener("dispose",Tt),Yt=new Map,st.programs=Yt);let Jt=Yt.get(zt);if(Jt!==void 0){if(st.currentProgram===Jt&&st.lightsStateVersion===Pt)return Wl(D,Ot),Jt}else Ot.uniforms=Nt.getUniforms(D),D.onBeforeCompile(Ot,x),Jt=Nt.acquireProgram(Ot,zt),Yt.set(zt,Jt),st.uniforms=Ot.uniforms;let kt=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(kt.clippingPlanes=vt.uniform),Wl(D,Ot),st.needsLights=lf(D),st.lightsStateVersion=Pt,st.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.directionalShadowMap.value=Z.state.directionalShadowMap,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotShadowMap.value=Z.state.spotShadowMap,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMap.value=Z.state.pointShadowMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),st.currentProgram=Jt,st.uniformsList=null,Jt}function Gl(D){if(D.uniformsList===null){let Y=D.currentProgram.getUniforms();D.uniformsList=Ms.seqWithValue(Y.seq,D.uniforms)}return D.uniformsList}function Wl(D,Y){let it=It.get(D);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function af(D,Y,it,st,Z){Y.isScene!==!0&&(Y=K),O.resetTextureUnits();let bt=Y.fog,Pt=st.isMeshStandardMaterial?Y.environment:null,Ot=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Us,zt=(st.isMeshStandardMaterial?W:P).get(st.envMap||Pt),Yt=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Jt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),kt=!!it.morphAttributes.position,ce=!!it.morphAttributes.normal,me=!!it.morphAttributes.color,_e=gi;st.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_e=x.toneMapping);let rn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,he=rn!==void 0?rn.length:0,Vt=It.get(st),Xn=d.state.lights;if(ot===!0&&(gt===!0||D!==b)){let yn=D===b&&st.id===S;vt.setState(st,D,yn)}let ue=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Xn.state.version||Vt.outputColorSpace!==Ot||Z.isBatchedMesh&&Vt.batching===!1||!Z.isBatchedMesh&&Vt.batching===!0||Z.isBatchedMesh&&Vt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Vt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Vt.instancing===!1||!Z.isInstancedMesh&&Vt.instancing===!0||Z.isSkinnedMesh&&Vt.skinning===!1||!Z.isSkinnedMesh&&Vt.skinning===!0||Z.isInstancedMesh&&Vt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Vt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Vt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Vt.instancingMorph===!1&&Z.morphTexture!==null||Vt.envMap!==zt||st.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Jt||Vt.morphTargets!==kt||Vt.morphNormals!==ce||Vt.morphColors!==me||Vt.toneMapping!==_e||Vt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Vt.__version=st.version);let En=Vt.currentProgram;ue===!0&&(En=Pi(st,Y,Z));let es=!1,fn=!1,Ks=!1,ye=En.getUniforms(),Fn=Vt.uniforms;if(_t.useProgram(En.program)&&(es=!0,fn=!0,Ks=!0),st.id!==S&&(S=st.id,fn=!0),es||b!==D){_t.buffers.depth.getReversed()?(xt.copy(D.projectionMatrix),Qf(xt),jf(xt),ye.setValue(H,"projectionMatrix",xt)):ye.setValue(H,"projectionMatrix",D.projectionMatrix),ye.setValue(H,"viewMatrix",D.matrixWorldInverse);let oi=ye.map.cameraPosition;oi!==void 0&&oi.setValue(H,Mt.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&ye.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ye.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,fn=!0,Ks=!0)}if(Z.isSkinnedMesh){ye.setOptional(H,Z,"bindMatrix"),ye.setOptional(H,Z,"bindMatrixInverse");let yn=Z.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),ye.setValue(H,"boneTexture",yn.boneTexture,O))}Z.isBatchedMesh&&(ye.setOptional(H,Z,"batchingTexture"),ye.setValue(H,"batchingTexture",Z._matricesTexture,O),ye.setOptional(H,Z,"batchingIdTexture"),ye.setValue(H,"batchingIdTexture",Z._indirectTexture,O),ye.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ye.setValue(H,"batchingColorTexture",Z._colorsTexture,O));let Qs=it.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0)&&j.update(Z,it,En),(fn||Vt.receiveShadow!==Z.receiveShadow)&&(Vt.receiveShadow=Z.receiveShadow,ye.setValue(H,"receiveShadow",Z.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Fn.envMap.value=zt,Fn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(Fn.envMapIntensity.value=Y.environmentIntensity),fn&&(ye.setValue(H,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&cf(Fn,Ks),bt&&st.fog===!0&&St.refreshFogUniforms(Fn,bt),St.refreshMaterialUniforms(Fn,st,N,z,d.state.transmissionRenderTarget[D.id]),Ms.upload(H,Gl(Vt),Fn,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ms.upload(H,Gl(Vt),Fn,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ye.setValue(H,"center",Z.center),ye.setValue(H,"modelViewMatrix",Z.modelViewMatrix),ye.setValue(H,"normalMatrix",Z.normalMatrix),ye.setValue(H,"modelMatrix",Z.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let yn=st.uniformsGroups;for(let oi=0,ai=yn.length;oi<ai;oi++){let Xl=yn[oi];k.update(Xl,En),k.bind(Xl,En)}}return En}function cf(D,Y){D.ambientLightColor.needsUpdate=Y,D.lightProbe.needsUpdate=Y,D.directionalLights.needsUpdate=Y,D.directionalLightShadows.needsUpdate=Y,D.pointLights.needsUpdate=Y,D.pointLightShadows.needsUpdate=Y,D.spotLights.needsUpdate=Y,D.spotLightShadows.needsUpdate=Y,D.rectAreaLights.needsUpdate=Y,D.hemisphereLights.needsUpdate=Y}function lf(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,Y,it){It.get(D.texture).__webglTexture=Y,It.get(D.depthTexture).__webglTexture=it;let st=It.get(D);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Y){let it=It.get(D);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(D,Y=0,it=0){A=D,v=Y,w=it;let st=!0,Z=null,bt=!1,Pt=!1;if(D){let zt=It.get(D);if(zt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(H.FRAMEBUFFER,null),st=!1;else if(zt.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(zt.__hasExternalTextures)O.rebindTextures(D,It.get(D.texture).__webglTexture,It.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let kt=D.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&It.has(kt)&&(D.width!==kt.image.width||D.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}let Yt=D.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);let Jt=It.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[Y])?Z=Jt[Y][it]:Z=Jt[Y],bt=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?Z=It.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?Z=Jt[it]:Z=Jt,R.copy(D.viewport),U.copy(D.scissor),T=D.scissorTest}else R.copy(J).multiplyScalar(N).floor(),U.copy(ft).multiplyScalar(N).floor(),T=pt;if(_t.bindFramebuffer(H.FRAMEBUFFER,Z)&&st&&_t.drawBuffers(D,Z),_t.viewport(R),_t.scissor(U),_t.setScissorTest(T),bt){let zt=It.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,it)}else if(Pt){let zt=It.get(D.texture),Yt=Y||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.__webglTexture,it||0,Yt)}S=-1},this.readRenderTargetPixels=function(D,Y,it,st,Z,bt,Pt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=It.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){_t.bindFramebuffer(H.FRAMEBUFFER,Ot);try{let zt=D.texture,Yt=zt.format,Jt=zt.type;if(!Lt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=D.width-st&&it>=0&&it<=D.height-Z&&H.readPixels(Y,it,st,Z,ct.convert(Yt),ct.convert(Jt),bt)}finally{let zt=A!==null?It.get(A).__webglFramebuffer:null;_t.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(D,Y,it,st,Z,bt,Pt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=It.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){let zt=D.texture,Yt=zt.format,Jt=zt.type;if(!Lt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=D.width-st&&it>=0&&it<=D.height-Z){_t.bindFramebuffer(H.FRAMEBUFFER,Ot);let kt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,kt),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),H.readPixels(Y,it,st,Z,ct.convert(Yt),ct.convert(Jt),0);let ce=A!==null?It.get(A).__webglFramebuffer:null;_t.bindFramebuffer(H.FRAMEBUFFER,ce);let me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Kf(H,me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,kt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.deleteBuffer(kt),H.deleteSync(me),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Y=null,it=0){D.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,D=arguments[1]);let st=Math.pow(2,-it),Z=Math.floor(D.image.width*st),bt=Math.floor(D.image.height*st),Pt=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;O.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,it,0,0,Pt,Ot,Z,bt),_t.unbindTexture()},this.copyTextureToTexture=function(D,Y,it=null,st=null,Z=0){D.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,D=arguments[1],Y=arguments[2],Z=arguments[3]||0,it=null);let bt,Pt,Ot,zt,Yt,Jt,kt,ce,me,_e=D.isCompressedTexture?D.mipmaps[Z]:D.image;it!==null?(bt=it.max.x-it.min.x,Pt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,zt=it.min.x,Yt=it.min.y,Jt=it.isBox3?it.min.z:0):(bt=_e.width,Pt=_e.height,Ot=_e.depth||1,zt=0,Yt=0,Jt=0),st!==null?(kt=st.x,ce=st.y,me=st.z):(kt=0,ce=0,me=0);let rn=ct.convert(Y.format),he=ct.convert(Y.type),Vt;Y.isData3DTexture?(O.setTexture3D(Y,0),Vt=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(O.setTexture2DArray(Y,0),Vt=H.TEXTURE_2D_ARRAY):(O.setTexture2D(Y,0),Vt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let Xn=H.getParameter(H.UNPACK_ROW_LENGTH),ue=H.getParameter(H.UNPACK_IMAGE_HEIGHT),En=H.getParameter(H.UNPACK_SKIP_PIXELS),es=H.getParameter(H.UNPACK_SKIP_ROWS),fn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);let Ks=D.isDataArrayTexture||D.isData3DTexture,ye=Y.isDataArrayTexture||Y.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let Fn=It.get(D),Qs=It.get(Y),yn=It.get(Fn.__renderTarget),oi=It.get(Qs.__renderTarget);_t.bindFramebuffer(H.READ_FRAMEBUFFER,yn.__webglFramebuffer),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<Ot;ai++)Ks&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.get(D).__webglTexture,Z,Jt+ai),D.isDepthTexture?(ye&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.get(Y).__webglTexture,Z,me+ai),H.blitFramebuffer(zt,Yt,bt,Pt,kt,ce,bt,Pt,H.DEPTH_BUFFER_BIT,H.NEAREST)):ye?H.copyTexSubImage3D(Vt,Z,kt,ce,me+ai,zt,Yt,bt,Pt):H.copyTexSubImage2D(Vt,Z,kt,ce,me+ai,zt,Yt,bt,Pt);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ye?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Vt,Z,kt,ce,me,bt,Pt,Ot,rn,he,_e.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(Vt,Z,kt,ce,me,bt,Pt,Ot,rn,_e.data):H.texSubImage3D(Vt,Z,kt,ce,me,bt,Pt,Ot,rn,he,_e):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Z,kt,ce,bt,Pt,rn,he,_e.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Z,kt,ce,_e.width,_e.height,rn,_e.data):H.texSubImage2D(H.TEXTURE_2D,Z,kt,ce,bt,Pt,rn,he,_e);H.pixelStorei(H.UNPACK_ROW_LENGTH,Xn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue),H.pixelStorei(H.UNPACK_SKIP_PIXELS,En),H.pixelStorei(H.UNPACK_SKIP_ROWS,es),H.pixelStorei(H.UNPACK_SKIP_IMAGES,fn),Z===0&&Y.generateMipmaps&&H.generateMipmap(Vt),_t.unbindTexture()},this.copyTextureToTexture3D=function(D,Y,it=null,st=null,Z=0){return D.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,D=arguments[2],Y=arguments[3],Z=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Y,it,st,Z)},this.initRenderTarget=function(D){It.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),_t.unbindTexture()},this.resetState=function(){v=0,w=0,A=null,_t.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ho=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lc=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new le,Xh=new le,Br=[],qh=new ni,Yg=new le,sr=new ne,rr=new yi,Is=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),qh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),rr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Xh.multiplyMatrices(n,gs),sr.matrixWorld=Xh,sr.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let c=Br[o];c.instanceId=r,c.object=this,e.push(c)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(s*this.count),s,this.count,tl,kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Dc=class extends ii{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yh=new le,Uc=new eo,Hr=new yi,Vr=new X,fo=class extends Ye{constructor(t=new ie,e=new Dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;Yh.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=u,_=m;p<_;p++){let g=l.getX(p);Vr.fromBufferAttribute(f,g),Zh(Vr,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let p=u,_=m;p<_;p++)Vr.fromBufferAttribute(f,p),Zh(Vr,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zh(i,t,e,n,s,r,o){let a=Uc.distanceSqToPoint(i);if(a<e){let c=new X;Uc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mn=class extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ps=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new X,h=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ze=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],p=0,_=[],g=n/2,d=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(m,2));function y(){let x=new X,M=new X,v=0,w=(e-t)/n;for(let A=0;A<=r;A++){let S=[],b=A/r,R=b*(e-t)+t;for(let U=0;U<=s;U++){let T=U/s,C=T*c+a,L=Math.sin(C),I=Math.cos(C);M.x=R*L,M.y=-b*n+g,M.z=R*I,f.push(M.x,M.y,M.z),x.set(L,w,I).normalize(),u.push(x.x,x.y,x.z),m.push(T,1-b),S.push(p++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let b=_[S][A],R=_[S+1][A],U=_[S+1][A+1],T=_[S][A+1];(t>0||S!==0)&&(h.push(b,R,T),v+=3),(e>0||S!==r-1)&&(h.push(R,U,T),v+=3)}l.addGroup(d,v,0),d+=v}function E(x){let M=p,v=new jt,w=new X,A=0,S=x===!0?t:e,b=x===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*b,0),u.push(0,b,0),m.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let C=U/s*c+a,L=Math.cos(C),I=Math.sin(C);w.x=S*I,w.y=g*b,w.z=S*L,f.push(w.x,w.y,w.z),u.push(0,b,0),v.x=L*.5+.5,v.y=I*.5*b+.5,m.push(v.x,v.y),p++}for(let U=0;U<s;U++){let T=M+U,C=R+U;x===!0?h.push(C,C+1,T):h.push(C+1,C,T),A+=3}l.addGroup(d,A,x===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vi=class i extends Ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nc=class i extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new X,x=new X,M=new X;for(let v=0;v<e.length;v+=3)m(e[v+0],E),m(e[v+1],x),m(e[v+2],M),c(E,x,M,y)}function c(y,E,x,M){let v=M+1,w=[];for(let A=0;A<=v;A++){w[A]=[];let S=y.clone().lerp(x,A/v),b=E.clone().lerp(x,A/v),R=v-A;for(let U=0;U<=R;U++)U===0&&A===v?w[A][U]=S:w[A][U]=S.clone().lerp(b,U/R)}for(let A=0;A<v;A++)for(let S=0;S<2*(v-A)-1;S++){let b=Math.floor(S/2);S%2===0?(u(w[A][b+1]),u(w[A+1][b]),u(w[A][b])):(u(w[A][b+1]),u(w[A+1][b+1]),u(w[A+1][b]))}}function l(y){let E=new X;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(y),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let y=new X;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let x=g(y)/2/Math.PI+.5,M=d(y)/Math.PI+.5;o.push(x,1-M)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let E=o[y+0],x=o[y+2],M=o[y+4],v=Math.max(E,x,M),w=Math.min(E,x,M);v>.9&&w<.1&&(E<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,E){let x=y*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function p(){let y=new X,E=new X,x=new X,M=new X,v=new jt,w=new jt,A=new jt;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),v.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),M.copy(y).add(E).add(x).divideScalar(3);let R=g(M);_(v,b+0,y,R),_(w,b+2,E,R),_(A,b+4,x,R)}}function _(y,E,x,M){M<0&&y.x===1&&(o[E]=y.x-1),x.x===0&&x.z===0&&(o[E]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ur=class i extends Nc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fr=class i extends ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/s,m=new X,p=new jt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let d=r+g/n*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let _=0;_<s;_++){let g=_*(n+1);for(let d=0;d<n;d++){let y=d+g,E=y,x=y+n+1,M=y+n+2,v=y+1;a.push(E,x,v),a.push(x,M,v)}}this.setIndex(a),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ls=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new X,u=new X,m=[],p=[],_=[],g=[];for(let d=0;d<=n;d++){let y=[],E=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let v=M/e;f.x=-t*Math.cos(s+v*r)*Math.sin(o+E*a),f.y=t*Math.cos(o+E*a),f.z=t*Math.sin(s+v*r)*Math.sin(o+E*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(v+x,1-E),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let E=h[d][y+1],x=h[d][y],M=h[d+1][y],v=h[d+1][y+1];(d!==0||o>0)&&m.push(E,x,v),(d!==n-1||c<Math.PI)&&m.push(x,M,v)}this.setIndex(m),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qi=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new X,f=new X,u=new X;for(let m=0;m<=n;m++)for(let p=0;p<=s;p++){let _=p/s*r,g=m/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let _=(s+1)*m+p-1,g=(s+1)*(m-1)+p-1,d=(s+1)*(m-1)+p,y=(s+1)*m+p;o.push(_,g,y),o.push(g,d,y)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var po=class extends ii{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var be=class extends ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mo=class extends be{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Gr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,a=2*e-n;break;case Kl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:o=t,c=2*n-e;break;case Kl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,d=-u*g+2*u*_-u*p,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,E=(-1-m)*g+(1.5+m)*_+.5*p,x=m*g-m*_;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+y*o[l+M]+E*o[c+M]+x*o[f+M];return r}},Oc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},zc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case pc:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Zg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[m+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=pc;var Yi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Ln{};kc.prototype.ValueTypeName="color";var Bc=class extends Ln{};Bc.prototype.ValueTypeName="number";var Hc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},go=class extends Ln{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Jr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Ln{};Vc.prototype.ValueTypeName="vector";var Gc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],p=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null}}},$g=new Gc,Wc=class{constructor(t){this.manager=t!==void 0?t:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_o=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ca=new le,$h=new X,Jh=new X,Xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jh),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qc=class extends Xc{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rl="\\[\\]\\.:\\/",Jg=new RegExp("["+rl+"]","g"),ol="[^"+rl+"]",Kg="[^"+rl.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",ol),jg=/(WCOD+)?/.source.replace("WCOD",Kg),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),nx=new RegExp("^"+Qg+jg+tx+ex+"$"),ix=["material","materials","bones","map"],Yc=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Yc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);var sx={lock:38,cg:.46,cgz:0,freq:2,zeta:.42,travel:.16,grip:1.05,gripRear:1.05,off:.75,cda:.62,df:.25,rpm:6800,gears:6,engine:"front",doors:2,roofW:.7,corner:.34,bulge:.1,tumble:.07,flare:.03,crown:.045,lights:"slim",feats:[],spokes:5,arb:.55},Ee=i=>({...sx,...i}),wo=[Ee({id:"k92",name:"Kaido K-92",type:"\u043A\u0443\u043F\u0435",drive:"RWD",hp:425,mass:1350,size:[4.48,1.8,1.28],wb:2.58,fo:.92,gc:.13,wr:.325,ww:.255,sh:[.62,.86,.92,.88],cab:[.72,.02,-.72,-1.38],color:"#d8262c",lock:48,gripRear:1.02,feats:["wing","skirt","scoop"],lights:"wide",spokes:6}),Ee({id:"s15",name:"Rin S15",type:"\u043B\u0451\u0433\u043A\u043E\u0435 \u043A\u0443\u043F\u0435",drive:"RWD",hp:336,mass:1220,size:[4.42,1.72,1.27],wb:2.52,fo:.9,gc:.13,wr:.315,ww:.24,sh:[.6,.85,.93,.91],cab:[.66,-.06,-.8,-1.42],color:"#1f9fb5",lock:50,gripRear:1,corner:.42,lights:"slim",feats:["lip","skirt"],spokes:10}),Ee({id:"aerovr",name:"Aero VR",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:615,mass:1540,size:[4.52,1.96,1.17],wb:2.66,fo:1.02,gc:.11,wr:.345,ww:.3,sh:[.52,.76,.93,.9],cab:[1.1,.2,-.42,-1.5],color:"#f4f4ef",cg:.41,cgz:-.14,freq:2.4,travel:.11,grip:1.18,gripRear:1.24,off:.6,df:1.1,engine:"mid",rpm:7800,gears:7,roofW:.6,bulge:.2,corner:.5,tumble:.1,flare:.05,lights:"slim",feats:["wing","splitter","intake"],spokes:10}),Ee({id:"zenith",name:"Zenith V8",type:"\u043C\u0430\u0441\u043B\u043A\u0430\u0440",drive:"RWD",hp:556,mass:1720,size:[4.86,1.93,1.37],wb:2.78,fo:.94,gc:.15,wr:.355,ww:.28,sh:[.8,.98,1.02,.98],cab:[.42,-.24,-.98,-1.66],color:"#e8761a",cg:.5,cgz:.08,freq:1.75,grip:1.02,gripRear:1,rpm:6200,corner:.2,bulge:.05,tumble:.05,lights:"round",feats:["scoop","stripes","lip"],spokes:5,lock:42}),Ee({id:"shin",name:"Shin R4",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:378,mass:1380,size:[4.45,1.77,1.45],wb:2.62,fo:.92,gc:.18,wr:.325,ww:.235,sh:[.72,.94,1,.99],cab:[.8,.18,-.74,-1.24],color:"#2453b8",doors:4,cg:.49,freq:1.8,travel:.21,off:1,feats:["wing","scoop","flaps","lamps"],lights:"wide",spokes:6}),Ee({id:"nova",name:"Nova RS",type:"\u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:266,mass:1160,size:[3.98,1.72,1.41],wb:2.5,fo:.8,gc:.14,wr:.305,ww:.215,sh:[.72,.94,.99,.97],cab:[.74,.12,-1.1,-1.52],color:"#f2c21a",cg:.48,cgz:.18,gripRear:1,lights:"round",feats:["roofspoiler","skirt"],spokes:5}),Ee({id:"kite",name:"Kite GT",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:311,mass:1270,size:[4.3,1.81,1.42],wb:2.64,fo:.88,gc:.14,wr:.33,ww:.24,sh:[.7,.93,1.03,1.03],cab:[.92,.22,-1.12,-1.66],color:"#58616b",doors:4,cg:.48,cgz:.17,grip:1.1,lights:"slim",feats:["roofspoiler","splitter","wing"],spokes:10}),Ee({id:"lumen",name:"Lumen EX",type:"\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:404,mass:1810,size:[5.06,1.9,1.47],wb:2.98,fo:.9,gc:.15,wr:.35,ww:.25,sh:[.76,.98,1.05,1.02],cab:[.92,.24,-.86,-1.52],color:"#173f38",doors:4,cg:.51,freq:1.45,zeta:.36,lights:"wide",feats:["chrome","lip"],spokes:10,arb:.4}),Ee({id:"orion",name:"Orion 6",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"RWD",hp:476,mass:1640,size:[4.72,1.88,1.42],wb:2.82,fo:.82,gc:.13,wr:.345,ww:.27,sh:[.73,.96,1.03,1.02],cab:[.8,.16,-.8,-1.36],color:"#5b2a86",doors:4,cg:.47,grip:1.12,gripRear:1.12,lights:"round",feats:["lip","splitter","skirt"],spokes:10,lock:44}),Ee({id:"atlas",name:"Atlas XR",type:"\u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:414,mass:2190,size:[4.7,1.96,1.84],wb:2.8,fo:.86,gc:.29,wr:.405,ww:.27,sh:[1.02,1.2,1.24,1.22],cab:[.78,.26,-1.56,-1.92],color:"#8c8f6a",doors:4,cg:.68,freq:1.4,travel:.3,off:1.18,grip:.95,gripRear:.98,cda:.95,df:0,roofW:.76,corner:.26,lights:"wide",feats:["rack","cladding"],spokes:6,arb:.7,lock:36}),Ee({id:"bison",name:"Bison 4X",type:"\u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:381,mass:2310,size:[5.42,1.98,1.86],wb:3.35,fo:.92,gc:.29,wr:.41,ww:.27,sh:[1.06,1.2,1.22,1.2],cab:[.98,.42,-.62,-.78],color:"#a63a24",doors:4,cg:.68,cgz:.14,freq:1.45,travel:.29,off:1.14,grip:.93,gripRear:.93,cda:1.05,df:0,roofW:.76,corner:.2,bulge:.05,rpm:5600,lights:"square",feats:["bed","chrome","cladding"],spokes:6,arb:.7,lock:36}),Ee({id:"dune",name:"Dune T1",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:611,mass:1960,size:[4.95,2.08,1.86],wb:3.02,fo:.8,gc:.4,wr:.455,ww:.32,sh:[1.06,1.24,1.26,1.24],cab:[.72,.18,-.62,-.84],color:"#efe9dc",doors:2,cg:.72,freq:1.35,zeta:.5,travel:.42,off:1.28,grip:.95,gripRear:.95,cda:1.05,df:0,roofW:.7,flare:.11,corner:.34,bulge:.12,rpm:6600,lights:"round",feats:["bed","spare","lightbar","livery","cage"],spokes:8,arb:.6,lock:38}),Ee({id:"nord",name:"Nord XL",type:"\u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:501,mass:2540,size:[5.1,2.04,1.96],wb:3.05,fo:.88,gc:.31,wr:.43,ww:.29,sh:[1.14,1.27,1.29,1.28],cab:[.86,.52,-1.88,-2.1],color:"#20262b",doors:4,cg:.74,freq:1.35,travel:.31,off:1.2,grip:.95,gripRear:.97,cda:1.2,df:0,roofW:.82,corner:.14,bulge:.03,tumble:.03,lights:"square",feats:["rack","cladding","spareback","bullbar"],spokes:6,arb:.75,lock:35}),Ee({id:"swift",name:"Swift X",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"AWD",hp:350,mass:1190,size:[4.02,1.82,1.4],wb:2.52,fo:.8,gc:.19,wr:.325,ww:.24,sh:[.72,.94,1.01,.99],cab:[.7,.08,-1.08,-1.5],color:"#19a56b",cg:.47,freq:1.8,travel:.24,off:1.08,flare:.09,lights:"slim",feats:["wing","roofscoop","flaps","lamps","livery"],spokes:8}),Ee({id:"blitz",name:"Blitz V10",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:708,mass:1620,size:[4.54,2.02,1.14],wb:2.68,fo:1,gc:.1,wr:.35,ww:.32,sh:[.48,.74,.95,.92],cab:[1.28,.1,-.36,-1.24],color:"#a4d020",cg:.4,cgz:-.17,freq:2.5,travel:.1,grip:1.22,gripRear:1.3,off:.55,df:1.3,engine:"mid",rpm:8400,gears:7,roofW:.56,corner:.22,bulge:.26,tumble:.13,flare:.04,lights:"slim",feats:["splitter","intake","bigwing"],spokes:5}),Ee({id:"mistral",name:"Mistral R",type:"\u043B\u0451\u0433\u043A\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:322,mass:1110,size:[3.96,1.72,1.2],wb:2.32,fo:.82,gc:.13,wr:.305,ww:.225,sh:[.6,.82,.88,.84],cab:[.5,.14,-.62,-.86],color:"#e4dccb",cg:.42,open:!0,corner:.46,bulge:.16,lights:"round",feats:["hoops"],spokes:8,lock:44,gripRear:1.04}),Ee({id:"veloce",name:"Veloce S",type:"\u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:456,mass:1340,size:[4.4,1.9,1.19],wb:2.6,fo:.94,gc:.12,wr:.34,ww:.28,sh:[.58,.82,.94,.88],cab:[.42,0,-.82,-1.16],color:"#9c1730",cg:.43,cgz:-.05,open:!0,corner:.44,bulge:.2,tumble:.09,flare:.045,grip:1.12,gripRear:1.14,rpm:7600,lights:"wide",feats:["hoops","splitter","lip","intake"],spokes:10,lock:42}),Ee({id:"volt",name:"Volt E7",type:"\u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0444\u0430\u0441\u0442\u0431\u044D\u043A",drive:"AWD",hp:650,mass:2150,size:[4.98,1.96,1.42],wb:2.96,fo:.88,gc:.14,wr:.36,ww:.28,sh:[.7,.95,1.06,1.07],cab:[1.08,.28,-.7,-1.92],color:"#b9c6cf",doors:4,cg:.42,freq:1.8,grip:1.12,gripRear:1.16,engine:"ev",gears:1,rpm:15e3,cda:.52,corner:.48,bulge:.16,lights:"bar",feats:["noGrille","lip"],spokes:5}),Ee({id:"draco",name:"Draco D1",type:"\u0434\u0440\u0438\u0444\u0442-\u043A\u0443\u043F\u0435",drive:"RWD",hp:593,mass:1290,size:[4.46,1.92,1.25],wb:2.62,fo:.88,gc:.1,wr:.33,ww:.285,sh:[.6,.86,.93,.91],cab:[.68,0,-.78,-1.38],color:"#ff4f8b",cg:.42,freq:2.4,travel:.13,lock:58,grip:1.16,gripRear:1.02,flare:.1,corner:.36,rpm:7600,lights:"slim",feats:["bigwing","splitter","skirt","livery","cage","scoop"],spokes:6}),Ee({id:"titan",name:"Titan Baja",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:576,mass:1880,size:[4.4,2.1,1.9],wb:2.9,fo:.66,gc:.46,wr:.47,ww:.33,sh:[1.08,1.26,1.28,1.24],cab:[.58,.1,-1.16,-1.62],color:"#f08c00",cg:.76,freq:1.3,zeta:.5,travel:.46,off:1.32,grip:.95,gripRear:.95,cda:1.1,df:0,roofW:.7,flare:.13,corner:.36,bulge:.16,rpm:6600,lights:"round",feats:["lightbar","spareback","bullbar","cage","livery"],spokes:8,arb:.6,lock:38}),Ee({id:"voltr",name:"Volt Roadster",type:"\u043B\u0435\u0442\u0430\u044E\u0449\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"AWD",hp:1e3,mass:1600,size:[4.36,1.94,1.2],wb:2.62,fo:.88,gc:.13,wr:.345,ww:.28,sh:[.56,.82,.95,.9],cab:[.95,.16,-.7,-1.2],color:"#b31b2c",cg:.4,cgz:-.03,open:!0,freq:2.1,grip:1.14,gripRear:1.18,engine:"ev",gears:1,rpm:15e3,cda:.5,df:.5,corner:.34,bulge:.18,tumble:.1,flare:.05,lights:"slim",feats:["noGrille","lip","splitter","jets"],spokes:10,fly:!0}),Ee({id:"kubik",name:"\u041A\u0443\u0431\u0438\u043A 92",type:"\u043C\u0430\u0448\u0438\u043D\u0430 \u0438\u0437 \u043A\u0443\u0431\u0438\u043A\u043E\u0432",drive:"RWD",hp:280,mass:1150,size:[4.16,1.92,1.52],wb:2.56,fo:.8,gc:.18,wr:.36,ww:.27,sh:[.72,.9,.92,.9],cab:[.62,.26,-.74,-1.06],color:"#d8262c",cg:.48,freq:1.9,off:.95,lock:44,corner:.16,bulge:.04,tumble:.03,roofW:.72,lights:"square",feats:["noGrille"],spokes:6,bricks:!0})],yu={RWD:"\u0437\u0430\u0434\u043D\u0438\u0439",FWD:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439",AWD:"\u043F\u043E\u043B\u043D\u044B\u0439"},mr=["#d8262c","#e8761a","#f2c21a","#19a56b","#1f9fb5","#2453b8","#5b2a86","#ff4f8b","#f4f4ef","#8a949c","#20262b","#8c8f6a"],Hn=i=>wo.find(t=>t.id===i)||wo[0];var Dn={asphalt:{mu:1,roll:.012,off:0,name:"\u0430\u0441\u0444\u0430\u043B\u044C\u0442"},concrete:{mu:.95,roll:.013,off:0,name:"\u0431\u0435\u0442\u043E\u043D"},slick:{mu:.1,roll:.01,off:0,name:"\u0441\u043A\u043E\u043B\u044C\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430"},dirt:{mu:.72,roll:.03,off:1,name:"\u0433\u0440\u0443\u043D\u0442"},grass:{mu:.6,roll:.045,off:1,name:"\u0442\u0440\u0430\u0432\u0430"},mud:{mu:.42,roll:.09,off:1,name:"\u0433\u0440\u044F\u0437\u044C"},rock:{mu:.85,roll:.03,off:1,name:"\u043A\u0430\u043C\u043D\u0438"}},rx=(i,t,e)=>{let n=Math.cos(i.yaw),s=Math.sin(i.yaw),r=t-i.x,o=e-i.z,a=r*n-o*s,c=r*s+o*n;return c<0||c>i.l+i.back||Math.abs(a)>i.w/2?0:Math.max(0,Math.min(i.h*c/i.l,(i.l+i.back-c)*i.h/i.back,(i.w/2-Math.abs(a))*i.h/i.side))},ox=(i,t,e)=>{let n=t-i.x,s=e-i.z;return Math.abs(n)>i.w/2||s<0||s>i.l?0:Math.min(1,(i.w/2-Math.abs(n))/.3)*i.h*.5*(1-Math.cos(s/i.step*Math.PI*2))},Vn=(i,t,e,n,s,r=0,o="barrier",a=null,c=0)=>({x:i,y:c+n/2,z:t,hx:e/2,hy:n/2,hz:s/2,yaw:r,kind:o,color:a}),$i=(i,t,e,n,s="pole",r=0)=>({x:i,z:t,r:e,y0:r,h:n,kind:s});function Eo(i){i.normal=i.normal||((t,e,n)=>{let r=i.height(t,e),o=i.height(t+.12,e)-r,a=i.height(t,e+.12)-r,c=1/Math.hypot(o/.12,1,a/.12);return n[0]=-o/.12*c,n[1]=c,n[2]=-a/.12*c,n});for(let t of i.boxes)t.c=Math.cos(t.yaw),t.s=Math.sin(t.yaw),t.rad=Math.hypot(t.hx,t.hz);return i}function Mu(i,t,e,n){for(let r=-t+12/2;r<t;r+=12)for(let o of[-1,1])i.push({...Vn(r,o*e,12,1.1,.7,0,n),skip:"x"});for(let r=-e+12/2;r<e;r+=12)for(let o of[-1,1])i.push({...Vn(o*t,r,.7,1.1,12,0,n),skip:"z"})}function bu(){let i=[],t=[],e=[];Mu(i,300,300,"barrier"),i.push(Vn(-120,150,16,3.2,2.4,0,"crashwall"),Vn(-150,150,14,3.2,2.4,0,"crashwall")),t.push($i(-95,150,.17,5,"testpole"));for(let l=0;l<7;l++)t.push($i(60+l*14,60,.14,4.5,"pole"));for(let l=0;l<6;l++)i.push(Vn(66+l*15,120,5,.95,.65,(l%2?1:-1)*.35,"barrier"));i.push(Vn(150,-40,9,2.6,9,Math.PI/4,"crashwall"));for(let l=0;l<10;l++)e.push([20,30+l*13]);for(let l=0;l<24;l++){let h=l/24*Math.PI*2;e.push([Math.sin(h)*12,-90+Math.cos(h)*12])}for(let l=0;l<6;l++)for(let h=0;h<=l%3;h++)i.push(Vn(170+l%3*22,205+Math.floor(l/3)*26,2.44,2.6,12.2,l*.5,"container",["#b5432e","#2f6f8f","#c9932b"][(l+h)%3],h*2.6));let r=[{x:-230,z:-180,yaw:0,w:14,l:46,h:8,back:2.2,side:1.6},{x:240,z:40,yaw:0,w:10,l:24,h:3.4,back:24,side:1.2},{x:80,z:-130,yaw:0,w:7,l:12,h:1.5,back:1.2,side:.5},{x:100,z:-130,yaw:0,w:7,l:14,h:2.6,back:1.6,side:.6},{x:80,z:-76,yaw:Math.PI,w:9,l:18,h:1.5,back:1,side:.6},{x:122,z:-130,yaw:0,w:3.2,l:9,h:1.1,back:1,side:.4}],o=[{x:160,z:-140,w:8,l:48,h:.13,step:3},{x:174,z:-140,w:8,l:48,h:.26,step:6}],a={x0:-158,x1:-142,z0:20,z1:148.8},c={x:-120,z:-120,r:26};return Eo({id:"polygon",name:"\u041F\u043E\u043B\u0438\u0433\u043E\u043D",desc:"600 \xD7 600 \u043C \u0430\u0441\u0444\u0430\u043B\u044C\u0442\u0430: \u0441\u0442\u0435\u043D\u044B, \u0441\u0442\u043E\u043B\u0431\u044B, \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u044B \u0438 \u043A\u0440\u0443\u0433 \u0434\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430",hx:300,hz:300,boxes:i,cyls:t,cones:e,ramps:r,bumps:o,slick:a,pad:c,spheres:[],spawn:{x:0,z:-20,yaw:0},parked:[{car:"lumen",color:"#8a949c",x:-40,z:70,yaw:1.57},{car:"nova",color:"#f2c21a",x:-52,z:78,yaw:.5},{car:"bison",color:"#a63a24",x:-30,z:86,yaw:2.4}],labels:[["\u0421\u0422\u0415\u041D\u042B",-120,60,10],["\u0411\u041E\u041B\u042C\u0428\u041E\u0419 \u041F\u0420\u042B\u0416\u041E\u041A",-230,-196,7],["\u0414\u0420\u0418\u0424\u0422",0,-90,9],["\u0422\u0420\u0410\u041C\u041F\u041B\u0418\u041D\u042B",95,-142,7],["\u0421\u041B\u0410\u041B\u041E\u041C",20,18,6],["\u0421\u0422\u041E\u041B\u0411\u042B",102,48,7],["\u0421\u041A\u041E\u041B\u042C\u0417\u041A\u041E",-120,-86,7],["\u041D\u0415\u0420\u041E\u0412\u041D\u041E\u0421\u0422\u0418",167,-148,5]],height(l,h){let f=0;for(let u of r){let m=rx(u,l,h);m>f&&(f=m)}for(let u of o){let m=ox(u,l,h);m>f&&(f=m)}return f},surface(l,h){return l>a.x0&&l<a.x1&&h>a.z0&&h<a.z1||(l-c.x)**2+(h-c.z)**2<c.r**2?Dn.slick:Dn.asphalt},crash(l,h){let f=Math.min(118,Math.max(24,h*2.1)),u={front:-120,rear:-120,side:-150,pole:-95}[l],m=148.8,p={front:0,rear:Math.PI,side:Math.PI/2,pole:0}[l];return{x:u,z:m-f-2.5,yaw:p,vx:0,vz:h}}})}var Ne=(i,t)=>{let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295},bi=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Ne(e,n)*(1-o)+Ne(e+1,n)*o)*(1-a)+(Ne(e,n+1)*(1-o)+Ne(e+1,n+1)*o)*a},Ve=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},gr=(i,t,e)=>i+(t-i)*e,al=[Dn.dirt,Dn.grass,Dn.mud,Dn.rock,Dn.asphalt];function cl(i,t,e=3){let n=i.length,s=[],r=o=>i[t?(o+n)%n:Math.min(n-1,Math.max(0,o))];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2),f=Math.max(2,Math.round(Math.hypot(l[0]-c[0],l[2]-c[2])/e));for(let u=0;u<f;u++){let m=u/f,p=_=>.5*(2*c[_]+(l[_]-a[_])*m+(2*a[_]-5*c[_]+4*l[_]-h[_])*m*m+(3*c[_]-a[_]-3*l[_]+h[_])*m*m*m);s.push([p(0),p(1),p(2)])}}return t||s.push([...i[n-1]]),s}function wu(i,t,e,n,s){let r=Math.round(i*2/t)+1,o=new Float32Array(r*r),a=new Uint8Array(r*r),c=new Float32Array(r*r).fill(1e3),l=new Float32Array(r*r),h=new Uint8Array(r*r);for(let p of n){let _=p.w/2+p.fall,g=p.pts,d=g.length;for(let y=0;y<(p.closed?d:d-1);y++){let E=g[y],x=g[(y+1)%d],M=x[0]-E[0],v=x[2]-E[2],w=M*M+v*v+1e-6,A=Math.max(0,Math.floor((Math.min(E[0],x[0])-_+i)/t)),S=Math.min(r-1,Math.ceil((Math.max(E[0],x[0])+_+i)/t)),b=Math.max(0,Math.floor((Math.min(E[2],x[2])-_+i)/t)),R=Math.min(r-1,Math.ceil((Math.max(E[2],x[2])+_+i)/t));for(let U=b;U<=R;U++)for(let T=A;T<=S;T++){let C=T*t-i,L=U*t-i,I=Math.min(1,Math.max(0,((C-E[0])*M+(L-E[2])*v)/w)),z=Math.hypot(C-E[0]-M*I,L-E[2]-v*I)-p.w/2,N=T+U*r;z<c[N]&&(c[N]=z,l[N]=E[1]+(x[1]-E[1])*I,h[N]=p.type)}}p.fall_=p.fall}let f=n[0].fall;for(let p=0;p<r;p++)for(let _=0;_<r;_++){let g=_*t-i,d=p*t-i,y=_+p*r,E=e(g,d),x=E[0],M=E[1];c[y]<f&&(x=gr(l[y],x,Ve(1.5,f,c[y])),c[y]<.6&&(M=h[y]));for(let v of s)g>=v.x0&&g<=v.x0+v.w&&d>=v.z0&&d<=v.z0+v.l&&(x=v.y-1,M=v.type);o[y]=x,a[y]=M}let u=(p,_)=>{let g=Math.min(r-1.001,Math.max(0,(p+i)/t)),d=Math.min(r-1.001,Math.max(0,(_+i)/t)),y=Math.floor(g),E=Math.floor(d),x=g-y,M=d-E,v=y+E*r;return x+M<=1?o[v]+(o[v+1]-o[v])*x+(o[v+r]-o[v])*M:o[v+r+1]+(o[v+r]-o[v+r+1])*(1-x)+(o[v+1]-o[v+r+1])*(1-M)},m=(p,_,g)=>_>p.x0&&_<p.x0+p.w&&g>p.z0&&g<p.z0+p.l;return{N:r,H:o,T:a,S:i,cell:t,types:al,D:c,roadD:(p,_)=>c[Math.round((p+i)/t)+r*Math.round((_+i)/t)]??1e3,height:(p,_)=>{for(let g of s)if(m(g,p,_))return g.y+g.fn(p-g.x0,_-g.z0);return u(p,_)},surface:(p,_)=>{for(let y of s)if(m(y,p,_))return al[y.type];let g=Math.min(r-1,Math.max(0,Math.round((p+i)/t))),d=Math.min(r-1,Math.max(0,Math.round((_+i)/t)));return al[a[g+d*r]]}}}var Su=(i,t,e,n)=>{for(let s=-t+4;s<t;s+=8)for(let r of[-1,1])i.push({...Vn(s,r*t,8,3.4,.6,0,n,null,e(s,r*t)-1.6),skip:"x"},{...Vn(r*t,s,.6,3.4,8,0,n,null,e(r*t,s)-1.6),skip:"z"})};function So(i,t,e,n,s){let r=0;for(let o=0;o<i*8&&r<i;o++){let a=(Ne(o,e)-.5)*2*t,c=(Ne(o,e+7)-.5)*2*t;n(a,c)&&(s(a,c,o),r++)}}function ax(){let n=p=>120*(1-Ve(-30,-222,p)*1),s=p=>120*Math.min(1,Math.max(0,1-(-28-p)/190)),r=[-218,-184,-150,-116,-82,-50],o=[[60,.5,205],[150,.5,190],[225,.5,130],[238,.5,0],[225,.5,-130],[160,1,-218]];r.forEach((p,_)=>{let g=_%2?1:-1,d=s(r[Math.max(0,_-1)]*.5+p*.5),y=s(((r[_+1]??-34)+p)*.5);_===0?o.push([60,4,p],[-50,9,p],[-84,y,p+6]):o.push([g*-84,d,p-6],[0,(d+y)/2,p],[g*84,y,p+6])}),o.push([72,119,-24],[46,120,-10],[16,120,-8]);let a=cl(o,!1),l=wu(300,2,(p,_)=>{let g=bi(p/30+5,_/30+11),d=bi(p/9+50,_/9),y=Math.abs(p),E,x=_-22-(g-.5)*5,M=1.6*g+.4*d,v=1,w=x<0?120:x<8?120-96*x/8:Math.max(M,24-(x-8)*.8),A=Math.max(0,x),S=Math.floor(A/19),b=A-S*19,R=Math.max(M,120-24*(S+Math.min(1,Math.max(0,(b-13)/6))))+(x>0&&d>.6?(d-.6)*4:0),U=Math.max(M,120-Math.max(0,x)*.78+(x>0?(d-.5)*2.6:0)),T=Ve(-46,-34,p),C=Ve(34,46,p);E=U*(1-T)+w*T*(1-C)+R*C;let L=_>-28?E:Math.max(M,s(_)+(d-.5)*2),I=Ve(108,205,y);return L=gr(L,M,I),_>-28&&x<0&&y<108&&(L=120+(d-.5)*.15),L>M+6&&!(_<-28&&y<100)&&!(x<0&&y<104)&&(v=p<-40&&y<108?1:3),x<0&&_>-28&&y<108&&(v=0),_>150&&Math.abs(p)<55&&_<235&&(L=.5,v=0),[L,v]},[{pts:a,w:9,fall:13,type:0}],[]),h=[],f=[],u=[];Su(h,295,l.height,"fence");let m=(p,_)=>Math.abs(l.height(p+1.5,_)-l.height(p-1.5,_))<2&&Math.abs(l.height(p,_+1.5)-l.height(p,_-1.5))<2;return So(170,286,5,(p,_)=>l.roadD(p,_)>5&&l.height(p,_)<100&&m(p,_)&&!(Math.abs(p)<110&&_>-30&&_<240),(p,_,g)=>u.push($i(p,_,.22+Ne(g,4)*.14,6+Ne(g,8)*5,"tree",l.height(p,_)-.4))),So(46,286,91,(p,_)=>l.roadD(p,_)>6&&l.height(p,_)<110&&!(Math.abs(p)<55&&_>0),(p,_,g)=>{let d=.8+Ne(g,2)*1.8;f.push({x:p,y:l.height(p,_)+d*.2,z:_,r:d})}),Eo({id:"mountain",name:"\u0413\u043E\u0440\u0430",desc:"\u0412\u0435\u0440\u0448\u0438\u043D\u0430 120 \u043C: \u043E\u0431\u0440\u044B\u0432, \u0443\u0441\u0442\u0443\u043F\u044B \u0438 \u0441\u043A\u043B\u043E\u043D, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443",hx:295,hz:295,boxes:h,spheres:f,cyls:u,cones:[[-34,12],[34,12],[-34,2],[34,2]],ramps:[],bumps:[],grid:l,patches:[],labels:[],roads:[],parked:[{car:"nova",color:"#f2c21a",x:-20,z:-16,yaw:.2},{car:"lumen",color:"#8a949c",x:6,z:190,yaw:1.4}],spawn:{x:0,z:-14,yaw:0},height:l.height,surface:l.surface})}function cx(){let t=[],n=g=>225+46*Math.sin(g*3+.6)+26*Math.sin(g*5+2),s=(g,d)=>26*bi(g/95+9,d/95+3)+7*bi(g/34+40,d/34);for(let g=0;g<18;g++){let d=g/18*Math.PI*2,y=n(d),E=Math.sin(d)*y,x=Math.cos(d)*y;t.push([E,s(E,x)*.85+2,x])}let r=cl(t,!0),o=r[0],a=10,c=cl([[r[0][0],r[0][1],r[0][2]],[o[0]*.6,(o[1]+a)/2,o[2]*.6-4],[0,a,78],[0,a,34]],!1),l=[{x0:-34,z0:-34,w:16,l:60,y:a,type:2,fn:(g,d)=>{let y=Ve(0,2,g)*Ve(0,2,16-g)*Ve(0,4,d)*Ve(0,4,60-d),E=0;for(let x of[4.2,5.95,10,11.75]){let M=Math.abs(g-x);M<.5&&(E-=.26*(.5+.5*Math.cos(M/.5*Math.PI)))}return y*(E+.1*bi(g*1.5,d*.7)+.09*Math.sin(d*1.2))}},{x0:18,z0:-30,w:20,l:44,y:a,type:3,fn:(g,d)=>Ve(0,2.5,g)*Ve(0,2.5,20-g)*Ve(0,4,d)*Ve(0,4,44-d)*(.75*Math.pow(bi(g*.9+3,d*.9),2)+.22*bi(g*2.6,d*2.6))}],f=wu(340,2,(g,d)=>{let y=Math.hypot(g,d),E=1-Ve(62,105,y),x=s(g,d)+1*bi(g/9,d/9+77),M=1;if(x=gr(x,a,E),y<56&&(M=0),g>-26&&g<26&&d<-44&&d>-140){let w=g<-9?0:g<9?1:2,A=[.27,.46,.68][w],S=-44-d,b=Math.min(11,S*A),R=Math.min(11,(d+140)*.42),U=Ve(0,3,26-Math.abs(g));x=gr(x,a+Math.min(b,R),U),M=0}let v=Math.hypot(g+74,d-20);return v<26&&(x=gr(x,a-1.4,1-Ve(8,26,v)),v<19&&(M=2)),x+=Ve(314,340,Math.max(Math.abs(g),Math.abs(d)))*7,[x,M]},[{pts:r,closed:!0,w:10,fall:12,type:0},{pts:c,w:7,fall:12,type:0}],l),u=[],m=[],p=[];Su(u,334,f.height,"fence");let _=(g,d)=>f.roadD(g,d)>5&&Math.hypot(g,d)>62&&!(Math.abs(g)<32&&d<-36&&d>-148)&&Math.hypot(g+74,d-20)>28;return So(230,324,25,_,(g,d,y)=>p.push($i(g,d,.2+Ne(y,4)*.14,6+Ne(y,8)*5,"tree",f.height(g,d)-.4))),So(60,324,61,_,(g,d,y)=>{let E=.7+Ne(y,2)*1.6;m.push({x:g,y:f.height(g,d)+E*.2,z:d,r:E})}),Eo({id:"route",name:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0432 \u0445\u043E\u043B\u043C\u0430\u0445",desc:"\u0413\u0440\u0443\u043D\u0442\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0441 \u0442\u0440\u0430\u0444\u0438\u043A\u043E\u043C, \u043A\u043E\u043B\u0435\u0438, \u043A\u0430\u043C\u043D\u0438, \u0433\u0440\u044F\u0437\u044C \u0438 \u043F\u043E\u0434\u044A\u0451\u043C\u044B",hx:334,hz:334,boxes:u,spheres:m,cyls:p,cones:[],ramps:[],bumps:[],grid:f,patches:l,labels:[],parked:[],spawn:{x:0,z:10,yaw:0},height:f.height,surface:f.surface,traffic:{kind:"loop",pts:r,lane:2.5,speed:13,count:9,models:["bison","atlas","nord","shin","nova","lumen"]}})}function lx(){let i=[],t=[],a=[],c=[],l=["#c9b59a","#a9b4ba","#b98a74","#d8d2c4","#8f9da6","#c7a24f","#9c6f62"];Mu(i,214,214,"barrier");for(let u=-2;u<=2;u++)for(let m=-2;m<=2;m++){let p=u*80,_=m*80,g=(u+2)*5+m+2,d=u===0&&m===0?"plaza":u===1&&m===-1?"park":u===-1&&m===1?"parking":"build";if(a.push({x:p,z:_,type:d}),d==="build")for(let y=0;y<4;y++){let E=y&1?1:-1,x=y&2?1:-1,M=17+Ne(g,y)*7,v=17+Ne(g,y+9)*7,w=8+Math.floor(Ne(g*3,y)**1.6*11)*3.2*(Math.abs(u)+Math.abs(m)<3?1:.6);i.push(Vn(p+E*(28-M/2),_+x*(28-v/2),M,w,v,0,"building",l[Math.floor(Ne(g,y+20)*7)]))}if(d==="park")for(let y=0;y<16;y++){let E=p+(Ne(y,31)-.5)*46,x=_+(Ne(y,37)-.5)*46;t.push($i(E,x,.2,6+Ne(y,3)*3,"tree",.1))}d==="parking"&&["lumen","kite","orion","bison","mistral"].forEach((y,E)=>c.push({car:y,color:null,x:p-18+E*9,z:_+8,yaw:0}));for(let y of[-1,1])t.push($i(p+y*31,_-13*y,.11,7,"lamp")),t.push($i(p-13*y,_+y*31,.11,7,"lamp"))}let h=(u,m)=>{let p=Math.abs((u+840)%80-40),_=Math.abs((m+80*10.5)%80-80/2),g=Math.min(32-p,32-_);return Math.max(Math.abs(u),Math.abs(m))>208?0:g};return Eo({id:"city",name:"\u0413\u043E\u0440\u043E\u0434",desc:"\u041F\u044F\u0442\u044C \u043D\u0430 \u043F\u044F\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u0432, \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0438, \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0438 \u0442\u0440\u0430\u0444\u0438\u043A",hx:214,hz:214,boxes:i,cyls:t,spheres:[],cones:[],ramps:[],bumps:[],blocks:a,block:32,parked:c,labels:[],spawn:{x:37,z:-186,yaw:0},height:(u,m)=>{let p=h(u,m);return p<=0?0:Math.min(.14,p*1.1)},surface(u,m){return h(u,m)<=0?Dn.asphalt:Math.abs(u-80)<28&&Math.abs(m+80)<28?Dn.grass:Dn.concrete},traffic:{kind:"grid",nodes:[-200,-120,-40,40,120,200],lane:3,speed:11.5,count:14,models:["nova","kite","lumen","orion","atlas","shin","volt","swift","bison"]}})}var vu={},To={polygon:bu,mountain:ax,city:lx,route:cx},Fs=i=>vu[i]||(vu[i]=(To[i]||bu)());var xn=["shell","engine","hood","trunk","bumperF","bumperR","fenderL","fenderR","doorL","doorR"];var gn=(i,t,e)=>i+(t-i)*e,Os=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),ll=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)-.5};function hx(i,t){let e=[],n=[],s=[],r=[],o=new Map,a=t.H,c=t.hw,l=i.gc+.04,[h,f,u,m]=i.cab,p=t.zAF,_=t.zAR,g=c*i.roofW,d=($,K,mt,Ct,H="")=>(e.push([K,mt,Ct]),n.push($),s.push(H),e.length-1),y=t.shoulder,E=t.halfW,x=$=>Math.min(t.zF-.02,Math.max(t.zR+.02,$)),M=($,K)=>{let mt=$<K?$*1e3+K:K*1e3+$;o.set(mt,[$,K])},v=($,K,mt)=>{r.push([$,K,mt]),M($,K),M(K,mt),M($,mt)},w=$=>{for(let K=0;K<$.length-1;K++)for(let mt=0;mt<$[K].length-1;mt++){let Ct=$[K][mt],H=$[K][mt+1],qt=$[K+1][mt+1],Et=$[K+1][mt];K+mt&1?(v(Ct,H,qt),v(Ct,qt,Et)):(v(Ct,H,Et),v(H,qt,Et))}},A=[0,1,2,3].map($=>gn(h-.02,m,$/3)),S=A.map($=>[-.86,0,.86].map(K=>d(0,K*c,l,$,"cab"))),b=[-1,1].map($=>A.map(K=>d(0,$*c*.95,i.gc+.16,K,"cab"))),R=[-1,1].map($=>A.map(K=>d(0,$*c*.92,y(K)-.03,K,"cab"))),U=d(0,0,y(h),h-.03,"cab"),T=d(0,0,y(m)-.02,m,"cab");w(S);for(let $ of[0,1])w([b[$],R[$]]);let C;if(i.open)C=[[-g,0,g].map($=>d(0,$,a-.05,f,"roof"))];else{C=[f,(f+u)/2,u].map($=>[-g,0,g].map(K=>d(0,K,a-.03+(K?0:.02),$,"roof"))),w(C),w([[R[0][0],U,R[1][0]],C[0]]),w([[R[0][3],T,R[1][3]],C[2]]);for(let $ of[0,1])w([[R[$][0],R[$][1],R[$][3]],C.map(K=>K[$*2])])}let L=[gn(h,p,.55),gn(p,t.zF-.2,.35),t.zF-.2],I=L.map($=>[-1,1].map(K=>d(0,K*c*.45,l+.13,$,"front"))),z=L.map($=>[-1,1].map(K=>d(0,K*Math.min(c*.8,E($)*.82),y($)-.11,$,"front"))),N=[d(0,0,l+.13,L[2],"front"),d(0,0,y(L[2])-.11,L[2],"front")];w([[I[2][0],N[0],I[2][1]],[z[2][0],N[1],z[2][1]]]);for(let $=0;$<2;$++)for(let K of[0,1])M(I[$][K],I[$+1][K]),M(z[$][K],z[$+1][K]);for(let $ of[0,1])M(S[0][$*2],I[0][$]),M(R[$][0],z[0][$]);let B=Math.max(2,Math.ceil((m-t.zR-.2)/.5)),G=Array.from({length:B},($,K)=>gn(m,t.zR+.2,(K+1)/B)),J=[0,1].map($=>G.map(K=>{let mt=($?1:-1)*E(x(K))*.97;return[d(0,mt,Math.max(i.gc+.2,.42*y(K)),K,"rear"),d(0,mt*.98,y(K)-.02,K,"rear")]})),ft=G.map($=>[-.5,0,.5].map(K=>d(0,K*c,l+.13,$,"rear")));w(ft);for(let $ of[0,1])w([[b[$][3],R[$][3]],...J[$]]);w([ft[B-1],[J[0][B-1][1],ft[B-1][1],J[1][B-1][1]]]);let pt=[[1,p],[-1,p],[1,_],[-1,_]].map(([$,K])=>d(0,$*(c-.045),i.wr,K,"hub")),Q=i.engine==="front"?p+.12:i.engine==="mid"?_+.18:0,ot=[],gt=i.engine==="ev"?[l+.02,l+.13]:[l+.1,l+.52],xt=i.engine==="ev"?.62:.27,wt=i.engine==="ev"?.8:.3;for(let $ of[-xt,xt])for(let K of gt)for(let mt of[-wt,wt])ot.push(d(1,$,K,Q+mt,"eng"));let Mt=($,K,mt,Ct)=>{v(ot[$],ot[K],ot[mt]),v(ot[$],ot[mt],ot[Ct])};Mt(1,3,7,5),Mt(0,2,6,4),Mt(0,1,3,2),Mt(4,5,7,6),Mt(2,3,7,6);{let $=[0,1,2,3].map(K=>{let mt=gn(h+.02,t.zF-.16,K/3);return[-.76,-.26,.26,.76].map(Ct=>d(2,Ct*E(x(mt)),y(mt)+(Math.abs(Ct)<.5?.035:.01)+ll(e.length)*.02,mt))});w($);for(let K of[.22,.72])for(let mt of[-.42,.42]){let Ct=gn(h,t.zF-.16,K);d(2,mt*c,y(Ct)-.075,Ct)}}{let $=i.feats.includes("bed"),K=t.zR+.08,mt=[-.76,0,.76],Ct=[0,1].map(H=>mt.map(qt=>d(3,qt*t.wr,gn(y(K)-.03,.52*y(K),H),t.rearZ(qt*t.wr)+.03)));if($){w(Ct);for(let H of[-.4,.4])d(3,H,.78*y(K),K+.09)}else{let H=m-K>.55?2:1,qt=Array.from({length:H},(Et,Lt)=>{let _t=gn(m-.03,K,Lt/H);return mt.map(Dt=>d(3,Dt*E(x(_t)),y(_t)+(Dt?.01:.035)+ll(e.length)*.015,_t))});w([...qt,...Ct]);for(let Et of[-.4,.4])d(3,Et*c,y(K)-.14,K+.14)}}for(let[$,K]of[[4,1],[5,-1]]){let mt=[-1,-.98,-.6,-.2,.2,.6,.98,1],Ct=K>0?t.wf+t.rF*.55:t.wr+t.rR*.55,H=[0,1].map(qt=>mt.map((Et,Lt)=>{let _t=Lt===0||Lt===7,Dt=_t?Et:Et*Ct/.98,It=K>0?t.zcF:t.zcR,O=_t?K>0?Math.min(It-.02,p+i.wr+.12):Math.max(It+.02,_-i.wr-.12):Math.abs(Dt)>(K>0?t.wf:t.wr)?It+K*(K>0?t.rF:t.rR)*.72:K>0?t.frontZ(Dt):t.rearZ(Dt),P=y(x(O));return d($,_t?Et*E(x(O)):Dt,gn(i.gc+.07,(K>0?.86:.48)*P,qt),O-K*.01)}));w(H);for(let qt of[-.55,0,.55])d($,qt*c,gn(i.gc+.1,y(K>0?t.zF:t.zR),.4),K>0?t.zF-.16:t.zR+.15)}for(let[$,K,mt]of[[1,6,8],[-1,7,9]]){let Ct=[h+.03,p,p+i.wr+.08],H=(W,at)=>$*(E(x(W))-(at>.8*y(W)?.05:0)),qt=Ct.map(W=>d(K,H(W,y(W)),y(W)-.03,W)),Et=Ct.map((W,at)=>d(K,H(W,0),at===1?Math.min(y(W)-.1,2*i.wr+.1):.5*y(W),W));w([qt,Et]);let Lt=d(K,$*c*.8,y(p)-.05,p);M(Lt,qt[1]);let _t=i.wr+.07,Dt=i.doors===4?Math.max(_+_t*.75,m+.05):Math.max(_+_t+.04,(h+m)/2-.5),It=h-.05-Dt,O=Math.max(3,Math.ceil(It/.55)+1),P=Array.from({length:O},(W,at)=>gn(h-.05,Dt,at/(O-1)));w([.12,.55,.95].map(W=>P.map(at=>{let ht=gn(i.gc+.05,y(at),W);return d(mt,H(at,ht)+ll(e.length)*.012,ht,at)})));for(let W=.5;W<O-1;W++){let at=gn(P[0],P[O-1],W/(O-1));d(mt,$*c*.86,.55*y(at),at)}}return{P:e,G:n,tag:s,tris:r,edges:[...o.values()],hub:pt,eng:ot,cab:{floor:S,sill:b,belt:R,cowl:U,bulk:T,roof:C}}}function ux(i,t){let e=t.hw,[n,,s,r]=i.cab,o=t.shoulder,a=i.wr+.07,c=i.doors===4?Math.max(t.zAR+a*.75,r+.05):Math.max(t.zAR+a+.04,(n+r)/2-.5),l=[],h=(f,u,m,p)=>l.push({g:f,p:u,F:m,kind:p});for(let f of[-1,1])h(2,[f*e*.7,o(n),n],5200,"\u043F\u0435\u0442\u043B\u044F"),h(3,[f*e*.6,i.feats.includes("bed")?.55*o(t.zR):o(r),i.feats.includes("bed")?t.zR+.1:r],4600,"\u043F\u0435\u0442\u043B\u044F"),h(4,[f*e*.7,.45,t.zF-.35],3e3,"\u0431\u043E\u043B\u0442"),h(5,[f*e*.7,.45,t.zR+.32],3e3,"\u0431\u043E\u043B\u0442");h(2,[0,o(t.zF-.2),t.zF-.22],3600,"\u0437\u0430\u043C\u043E\u043A"),h(3,[0,o(t.zR+.1)*(i.feats.includes("bed")?.95:.75),t.zR+.12],3200,"\u0437\u0430\u043C\u043E\u043A"),h(4,[0,.4,t.zF-.18],3e3,"\u0431\u043E\u043B\u0442"),h(5,[0,.4,t.zR+.18],3e3,"\u0431\u043E\u043B\u0442");for(let[f,u,m]of[[1,6,8],[-1,7,9]])h(u,[f*e*.92,o(n)-.1,n+.05],3e3,"\u0431\u043E\u043B\u0442"),h(u,[f*e*.88,o(t.zAF)-.06,t.zAF],2600,"\u0431\u043E\u043B\u0442"),h(u,[f*e*.85,o(t.zF-.4)-.1,t.zAF+i.wr+.05],2600,"\u0431\u043E\u043B\u0442"),h(m,[f*e*.95,.75*o(n),n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(m,[f*e*.95,i.gc+.22,n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(m,[f*e*.95,.7*o(c),c],6200,"\u0437\u0430\u043C\u043E\u043A");return l}var hl={};function fx(i,t){if(hl[i.id])return hl[i.id];let e=hx(i,t),{P:n,G:s,tag:r}=e,o=n.length,a=i.mass,c=new Float64Array(o),l={1:i.engine==="ev"?.24:.15,2:.014,3:.014,4:.012,5:.011,6:.006,7:.006,8:.022,9:.022},h=Array(10).fill(0);s.forEach(T=>h[T]++);let f=0;for(let T in l)f+=l[T];let u=.022;f+=u*4;for(let T=0;T<o;T++)c[T]=r[T]==="hub"?u*a:s[T]?l[s[T]]*a/h[s[T]]:(1-f)*a/(h[0]-4)*(r[T]==="roof"?.6:1);for(let T=0;T<12;T++){let C=0,L=0,I=0;for(let z=0;z<o;z++)C+=c[z],L+=c[z]*n[z][1],I+=c[z]*n[z][2];L/=C,I/=C;for(let z=0;z<o;z++)!s[z]&&r[z]!=="hub"&&(c[z]*=Math.min(1.7,Math.max(.5,1+(i.cg-L)*(n[z][1]-L)*7+(i.cgz-I)*(n[z][2]-I)*1.1))*a/C)}let m=[],p=(T,C,L)=>m.push({i:T,j:C,L:Os(n[T],n[C]),type:0,mt:-1,...L}),_=a/1350;for(let T=0;T<o;T++)for(let C=T+1;C<o;C++){if(s[T]!==s[C])continue;let L=Os(n[T],n[C]),I=s[T];if(I===0){let z=r[T],N=r[C],B=(z==="cab"||z==="roof")&&(N==="cab"||N==="roof"),G=z==="front"||N==="front",J=z==="hub"||N==="hub";if(z==="hub"&&N==="hub")continue;let ft=B?Math.max(1.15,t.W*.78):J?.95:.98;if(L>ft)continue;let pt=z==="roof"||N==="roof";B?p(T,C,{EA:pt?13e5:46e5,y:pt?.01:.016,br:pt?.3:.45}):J?p(T,C,{EA:24e5,y:.016,br:.22,hub:1}):p(T,C,{EA:G?14e5*(1+.5*Math.min(1,Math.max(0,(t.zF-.3-(n[T][2]+n[C][2])/2)/.9))):115e4,y:.011,br:.42})}else if(I===1)p(T,C,{EA:7e6,y:1,br:9});else if(L<(I<4?.95:I<6?.78:.9)){let z=I>=8,N=I===4||I===5;p(T,C,{EA:z?26e4:N?9e4:11e4,y:z?.01:N?.02:.007,br:N?.42:.55})}}{let T=new Set(m.map(C=>C.i*1e3+C.j));for(let C=0;C<o;C++){let L=s[C];if(L<2)continue;let I=[];for(let z=0;z<o;z++)z!==C&&s[z]===L&&I.push([Os(n[C],n[z]),z]);I.sort((z,N)=>z[0]-N[0]);for(let[,z]of I.slice(0,L===4||L===5?9:6)){let N=Math.min(C,z),B=Math.max(C,z),G=N*1e3+B;if(T.has(G))continue;T.add(G);let J=L===4||L===5;p(N,B,{EA:L>=8?26e4:J?9e4:11e4,y:L>=8?.01:J?.02:.007,br:J?.42:.55})}}}let g=(T,C,L,I=9)=>{let z=[];for(let N=0;N<o;N++)if(C(N)){let B=Os(n[N],T);B<I&&z.push([B,N])}return z.sort((N,B)=>N[0]-B[0]).slice(0,L).map(N=>N[1])},d=ux(i,t);d.forEach((T,C)=>{for(let L of g(T.p,I=>s[I]===T.g,3))for(let I of g(n[L],z=>s[z]===0&&r[z]!=="hub",4))p(L,I,{EA:22e4,y:0,F:T.F*.32*Math.sqrt(_),el:.045,mt:C,type:1})});for(let T of e.eng)for(let C of g(n[T],L=>s[L]===0&&r[L]!=="hub"&&n[L][1]<n[T][1]+.4,5))p(T,C,{EA:13e5,y:.012,br:.35,em:1});let y=new Set;for(let T=0;T<o;T++)if(s[T]!==0)for(let C of g(n[T],L=>s[L]!==s[T]&&s[L]<2&&r[L]!=="hub",s[T]===1?7:5,.85)){let L=Math.min(T,C)*1e3+Math.max(T,C);y.has(L)||(y.add(L),p(T,C,{EA:s[T]===1||s[C]===1?5e5:16e4,y:0,type:2}))}let E=m.length,x=1/1920,M=T=>Float64Array.from(m,T),v={B:e,n:o,nb:E,m:c,im:c.map(T=>1/T),rest:Float64Array.from(n.flat()),G:Uint8Array.from(s),tag:r,mt:d,bm:m,a:Uint16Array.from(m,T=>T.i),b:Uint16Array.from(m,T=>T.j),type:Uint8Array.from(m,T=>T.type),mtI:Int16Array.from(m,T=>T.mt),L0:M(T=>T.L),sc:_},w=new Float64Array(o);for(let T of m){let C=T.EA*(T.type||s[T.i]?1:_)/T.L;w[T.i]+=C,w[T.j]+=C}let A=.42/(x*x),S=Float64Array.from(w,(T,C)=>Math.min(1,A*c[C]/T));v.k=M(T=>T.EA*(T.type||s[T.i]?1:_)/T.L*Math.min(S[T.i],S[T.j]));let b=new Float64Array(o);v.c=M((T,C)=>{let L=1/(1/c[T.i]+1/c[T.j]),I=(T.type===2?.05:s[T.i]?.09:.055)*2*Math.sqrt(v.k[C]*L);return b[T.i]+=I,b[T.j]+=I,I});let R=Float64Array.from(b,(T,C)=>Math.min(1,.45*c[C]/x/T));m.forEach((T,C)=>{v.c[C]*=Math.min(R[T.i],R[T.j])}),v.Fy=M((T,C)=>T.type===1?T.F:T.type===2?1e12:T.EA*(s[T.i]?1:_)*T.y),v.br=M(T=>T.type===1?T.el:T.type===2?9:T.br*T.L);let U=[];for(let T=0;T<o;T++)U.push([T,T,1]);for(let[T,C]of e.edges){let L=Os(n[T],n[C]);L>.42?U.push([T,C,.67],[T,C,.33]):L>.16&&U.push([T,C,.5])}return v.sa=Uint16Array.from(U,T=>T[0]),v.sb=Uint16Array.from(U,T=>T[1]),v.sw=Float64Array.from(U,T=>T[2]),v.ns=U.length,v.tris=e.tris.map(([T,C,L])=>{let I=n[T],z=n[C].map((J,ft)=>J-I[ft]),N=n[L].map((J,ft)=>J-I[ft]),B=[z[1]*N[2]-z[2]*N[1],z[2]*N[0]-z[0]*N[2],z[0]*N[1]-z[1]*N[0]],G=[(I[0]+n[C][0]+n[L][0])/3,(I[1]+n[C][1]+n[L][1])/3-.45,(I[2]+n[C][2]+n[L][2])/3*.45];return s[T]===1&&(G[2]=(I[2]+n[C][2]+n[L][2])/3-n[e.eng[0]][2]-(n[e.eng[1]][2]-n[e.eng[0]][2])/2),B[0]*G[0]+B[1]*G[1]+B[2]*G[2]<0?[T,L,C]:[T,C,L]}),v.core=[...e.cab.floor.flat(),...e.cab.belt.flat(),...e.cab.sill.flat()],v.groups=xn.map((T,C)=>{let L=[];return s.forEach((I,z)=>I===C&&r[z]!=="hub"&&L.push(z)),L}),v.wset=e.hub.map(T=>{let C=g(n[T],I=>s[I]===0&&r[I]!=="hub",14,1.25),L=Array.from({length:4},()=>new Float64Array(8));for(let I of C){let z=[1,...n[I]];for(let N=0;N<4;N++)for(let B=0;B<4;B++)L[N][B]+=z[N]*z[B]}for(let I=0;I<4;I++)L[I][I]+=1e-6,L[I][4+I]=1;for(let I=0;I<4;I++){let z=I;for(let B=I;B<4;B++)Math.abs(L[B][I])>Math.abs(L[z][I])&&(z=B);[L[I],L[z]]=[L[z],L[I]];let N=L[I][I];for(let B=0;B<8;B++)L[I][B]/=N;for(let B=0;B<4;B++)if(B!==I){let G=L[B][I];for(let J=0;J<8;J++)L[B][J]-=G*L[I][J]}}return{idx:C,inv:L.map(I=>[...I.slice(4)])}}),v.glass=(()=>{let T=e.cab,C=T.roof,L={glassF:[T.belt[0][0],T.belt[1][0],T.cowl,C[0][0],C[0][1],C[0][2]]};i.open?(L.glassB=[],L.glassL=[],L.glassR=[]):(L.glassB=[T.belt[0][3],T.belt[1][3],T.bulk,C[2][0],C[2][1],C[2][2]],L.glassL=[T.belt[1][0],T.belt[1][3],T.belt[1][1],C[0][2],C[1][2],C[2][2]],L.glassR=[T.belt[0][0],T.belt[0][3],T.belt[0][1],C[0][0],C[1][0],C[2][0]]);let I={};for(let z in L){I[z]=[];for(let N=0;N<L[z].length;N++)for(let B=N+1;B<L[z].length;B++)I[z].push([L[z][N],L[z][B],Os(n[L[z][N]],n[L[z][B]])])}return I})(),hl[i.id]=v}function zs(i,t,e,n,s,r=3,o={}){let a=0,c=0,l=0,h=0,f=0,u=0,m=0;for(let g of i){let d=t[g],y=g*3;a+=d,c+=d*n[y],l+=d*n[y+1],h+=d*n[y+2],f+=d*e[y],u+=d*e[y+1],m+=d*e[y+2]}c/=a,l/=a,h/=a,f/=a,u/=a,m/=a;let p=[0,0,0,0,0,0,0,0,0];for(let g of i){let d=t[g],y=g*3,E=d*(n[y]-c),x=d*(n[y+1]-l),M=d*(n[y+2]-h),v=e[y]-f,w=e[y+1]-u,A=e[y+2]-m;p[0]+=E*v,p[1]+=E*w,p[2]+=E*A,p[3]+=x*v,p[4]+=x*w,p[5]+=x*A,p[6]+=M*v,p[7]+=M*w,p[8]+=M*A}let _;for(let g=0;g<=r;g++){let[d,y,E,x]=s;if(_=[1-2*(y*y+E*E),2*(d*y-E*x),2*(d*E+y*x),2*(d*y+E*x),1-2*(d*d+E*E),2*(y*E-d*x),2*(d*E-y*x),2*(y*E+d*x),1-2*(d*d+y*y)],g===r)break;let M=0,v=0,w=0,A=1e-9;for(let G=0;G<3;G++){let J=_[G],ft=_[3+G],pt=_[6+G],Q=p[G],ot=p[3+G],gt=p[6+G];M+=ft*gt-pt*ot,v+=pt*Q-J*gt,w+=J*ot-ft*Q,A+=J*Q+ft*ot+pt*gt}A=Math.abs(A),M/=A,v/=A,w/=A;let S=Math.hypot(M,v,w);if(S<1e-9)continue;let b=Math.sin(S/2)/S,R=Math.cos(S/2),U=M*b,T=v*b,C=w*b,L=R*d+U*x+T*E-C*y,I=R*y-U*E+T*x+C*d,z=R*E+U*y-T*d+C*x,N=R*x-U*d-T*y-C*E,B=1/Math.hypot(L,I,z,N);s[0]=L*B,s[1]=I*B,s[2]=z*B,s[3]=N*B}return o.c=[c,l,h],o.r=[f,u,m],o.R=_,o.M=a,o}var Eu=.25,ul=.72,Tu=.6,dx=.65,px=.15,Ao=class{constructor(t,e){let n=this.T=fx(t,e);this.n=n.n,this.x=new Float64Array(n.n*3),this.v=new Float64Array(n.n*3),this.f=new Float64Array(n.n*3),this.ext=new Float64Array(n.n*3),this.L=new Float64Array(n.nb),this.acc=new Float64Array(n.nb),this.dead=new Uint8Array(n.nb),this.list=new Uint16Array(n.nb),this.frozen=new Uint8Array(10),this.mBroken=new Uint8Array(n.mt.length),this.mLeft=new Uint16Array(n.mt.length),this.heal()}heal(){let t=this.T;this.L.set(t.L0),this.acc.fill(0),this.dead.fill(0),this.frozen.fill(0),this.mBroken.fill(0),this.mLeft.fill(0);for(let e of t.mtI)e>=0&&this.mLeft[e]++;this.broken=0,this.plastic=0,this.relist(),this.log=[]}relist(){let t=0,e=this.T,n=this.deg||(this.deg=new Uint8Array(e.n));n.fill(0);for(let s=0;s<e.nb;s++)!this.dead[s]&&!(e.type[s]===0&&this.frozen[e.G[e.a[s]]])&&(this.list[t++]=s,e.type[s]===0&&(n[e.a[s]]=Math.min(200,n[e.a[s]]+1),n[e.b[s]]=Math.min(200,n[e.b[s]]+1)));this.nl=t,this.dirty=!1}kill(t){if(this.dead[t])return;this.dead[t]=1,this.dirty=!0;let e=this.T.mtI[t];e>=0?--this.mLeft[e]<=0&&!this.mBroken[e]&&(this.mBroken[e]=1,this.log.push(e)):this.T.type[t]===0&&this.broken++}place(t,e,n,s,r){let o=this.T.rest;for(let a=0;a<this.n;a++){let c=a*3,l=o[c]-n[0],h=o[c+1]-n[1],f=o[c+2]-n[2],u=e[0]*l+e[1]*h+e[2]*f,m=e[3]*l+e[4]*h+e[5]*f,p=e[6]*l+e[7]*h+e[8]*f;this.x[c]=t[0]+u,this.x[c+1]=t[1]+m,this.x[c+2]=t[2]+p,this.v[c]=s[0]+r[1]*p-r[2]*m,this.v[c+1]=s[1]+r[2]*u-r[0]*p,this.v[c+2]=s[2]+r[0]*m-r[1]*u}}beams(t){let{x:e,v:n,f:s,L:r,acc:o,list:a,nl:c}=this,l=this.T,{a:h,b:f,k:u,c:m,Fy:p,br:_,L0:g,type:d,im:y,n:E}=l,x=this.ext;s.set(x);for(let v=0;v<c;v++){let w=a[v],A=h[w]*3,S=f[w]*3,b=e[S]-e[A],R=e[S+1]-e[A+1],U=e[S+2]-e[A+2],T=Math.sqrt(b*b+R*R+U*U)+1e-9,C=d[w],L;if(C===2){let G=g[w]*.72;if(T>=G)continue;L=u[w]*(T-G),(n[S]-n[A])*b+(n[S+1]-n[A+1])*R+(n[S+2]-n[A+2])*U>0&&(L*=Eu)}else{let G=T-r[w];L=u[w]*G;let J=p[w];if(C===0&&(L>J*ul||L<-J*ul)){let ft=o[w]/_[w],pt=Math.abs((n[S]-n[A])*b+(n[S+1]-n[A+1])*R+(n[S+2]-n[A+2])*U)/(T*T);J*=ul*(ft<.5?1+Tu*ft*2:(1+Tu)*(1-dx*(ft<1?ft*2-1:1)))*(1+px*Math.min(1,pt/40))}if(L>J){let ft=G-J/u[w];if(r[w]+=ft,o[w]+=ft,L=J,this.plastic++,o[w]>_[w]){this.kill(w);continue}}else if(L<-J){let ft=g[w]*.22;if(r[w]>ft){let pt=Math.min(-G-J/u[w],r[w]-ft);if(r[w]-=pt,o[w]+=pt*.35,L=-J,this.plastic++,C===1&&o[w]>_[w]*2.2){this.kill(w);continue}}else C===0&&(n[S]-n[A])*b+(n[S+1]-n[A+1])*R+(n[S+2]-n[A+2])*U>0&&(L=Math.min(-J,L*Eu))}}let I=1/T;L+=m[w]*((n[S]-n[A])*b+(n[S+1]-n[A+1])*R+(n[S+2]-n[A+2])*U)*I,L*=I;let z=L*b,N=L*R,B=L*U;s[A]+=z,s[A+1]+=N,s[A+2]+=B,s[S]-=z,s[S+1]-=N,s[S+2]-=B}let M=9.81*t;for(let v=0,w=0;v<E;v++,w+=3){let A=y[v]*t;n[w]+=s[w]*A,n[w+1]+=s[w+1]*A-M,n[w+2]+=s[w+2]*A}}move(t){let{x:e,v:n}=this,s=this.n*3,r=this.anyFrozen,o=this.T.G;if(r)for(let a=0;a<this.n;a++)this.frozen[o[a]]&&(n[a*3]=n[a*3+1]=n[a*3+2]=0);for(let a=0;a<s;a++)e[a]+=n[a]*t}};function Gn(i){let[t,e,n]=i.size,s=i.wb/2+i.fo,r=s-t,o=e/2,a=i.corner,c=i.corner*.75,l=i.bulge,h=i.bulge*.5,[f,u,m,p]=i.cab,_=(s+r)/2,g=(C,L,I)=>C+(L-C)*I,d=C=>Math.min(1,Math.max(0,C)),y=C=>o*(1-.07*Math.pow(Math.abs(C-_)/(t/2),3)),E=s-l-a,x=r+h+c,M=C=>{let L=y(C);if(C>E){let I=Math.min(a,C-E);L=y(E)-a+Math.sqrt(Math.max(0,a*a-I*I))}else if(C<x){let I=Math.min(c,x-C);L=y(x)-c+Math.sqrt(Math.max(0,c*c-I*I))}return L},v=y(E)-a,w=y(x)-c,A=C=>s-l*Math.min(1,(C/v)**2),S=C=>r+h*Math.min(1,(C/w)**2),b=C=>C*C*(3-2*C),R=C=>{let[L,I,z,N]=i.sh;if(C>=f){let B=d((s-C)/(s-f));return g(L,I,Math.pow(B,.62))}return C>=p?g(I,z,b(d((f-C)/(f-p)))):g(z,N,d((p-C)/(p-r)))},U=C=>{if(C>f||C<p)return 0;let L=R(C);return C>u?g(L,n,(f-C)/(f-u)):C<m?g(n,L,(m-C)/(m-p)):n};return{L:t,W:e,H:n,hw:o,zF:s,zR:r,zcF:E,zcR:x,wf:v,wr:w,rF:a,rR:c,halfW:M,frontZ:A,rearZ:S,shoulder:R,roof:U,top:C=>i.open?R(C):Math.max(R(C),U(C)),zAF:i.wb/2,zAR:-i.wb/2}}var Fe=(i,t,e)=>i<t?t:i>e?e:i,Au=[0,0,0],mx=.56,fl=170,gx=62;function xr(i){let t=i.size[1]/2-.34,e=i.wb/2-i.wr-.34;return[[t,e],[-t,e],[t,-e],[-t,-e]]}var Ro=class{constructor(t){this.v=t,this.at=xr(t.spec),this.reset()}reset(){this.on=!1,this.f=[0,0,0,0],this.push=0,this.hold=0,this.land=0,this.alt=0}toggle(){let t=this.v;return this.on=!this.on,this.land=0,this.on&&(t.sleep=!1,t.reverse=!1,this.hold=t.pos[1]+(this.alt<1?1.6:0)),this.on}get level(){return(this.f[0]+this.f[1]+this.f[2]+this.f[3])/(this.v.m*9.81)}ground(t,e,n,s){let r=t.height(e,s);for(let o of this.v.near?.boxes||[]){let a=o.y+o.hy;if(a<=r||n<a-.35)continue;let c=e-o.x,l=s-o.z;Math.abs(c*o.c-l*o.s)<o.hx&&Math.abs(c*o.s+l*o.c)<o.hz&&(r=a)}return r}step(t,e){let n=this.v,s=n.spec,r=n.m,o=9.81,a=n.R,c=n.v,l=n.w,h=n.input,f=n.soft.T.wset,u=n.pos;if(this.alt=Math.max(0,u[1]-n.com[1]-this.ground(e,u[0],u[1],u[2])),n.air>2){let x=n.soft.ext,M=n.soft.T,[v,w,A]=s.size,S=n.speed,b=[0,1,2].map(L=>c[0]*a[L]+c[1]*a[3+L]+c[2]*a[6+L]),R=.6*S,U=-R*1*v*A*.7*b[0],T=-R*1.1*v*w*.75*b[1],C=[0,1,2].map(L=>(a[L*3]*U+a[L*3+1]*T)/r);for(let L=0;L<M.n;L++)if(M.G[L]<2){let I=L*3;x[I]+=C[0]*M.m[L],x[I+1]+=C[1]*M.m[L],x[I+2]+=C[2]*M.m[L]}}let m=[0,0,0,0],p=r*o*mx,_=0,g=0;if(this.on){let x=n.yaw,M=Math.sin(x),v=Math.cos(x),w=c[0]*M+c[2]*v,A=c[0]*v-c[2]*M,S=h.hand?1:0,b=h.down?1:0,R;S||b?(R=S*9-b*Fe(this.alt*1.1+.7,.8,8),this.hold=u[1]+c[1]*.8):R=Fe((this.hold-u[1])*1.4,-4,4);let U=Fe((R-c[1])*2.6,-6,8);u[1]>fl&&(U=Math.min(U,(fl-u[1])*.8-c[1]),this.hold=Math.min(this.hold,fl));let T=h.throttle?Fe((gx-w)*.5,0,9):h.brake?Fe((-9-w)*.9,-9,4):Fe(-w*.35,-2.2,2.2),C=h.steer*(1.2-.85*Fe(w/40,0,1)),L=Fe(w*C-A*.9,-6.5,6.5),I=0,z=0,N=u[0]+c[0]*1.6;Math.abs(N)>e.hx-12&&(I=-Math.sign(N)*Fe((Math.abs(N)-e.hx+12)*.9,0,14));let B=u[2]+c[2]*1.6;Math.abs(B)>e.hz-12&&(z=-Math.sign(B)*Fe((Math.abs(B)-e.hz+12)*.9,0,14));let G=T*.32,J=M*G+v*L+I*.15,ft=Math.max(4,o+U),pt=v*G-M*L+z*.15,Q=1/Math.hypot(J,ft,pt),ot=[J*Q,ft*Q,pt*Q],gt=[a[1],a[4],a[7]];if(I||z){let Et=n.soft.ext,Lt=n.soft.T;for(let _t=0;_t<Lt.n;_t++)Lt.G[_t]<2&&(Et[_t*3]+=I*.85*Lt.m[_t],Et[_t*3+2]+=z*.85*Lt.m[_t])}let xt=[gt[1]*ot[2]-gt[2]*ot[1],gt[2]*ot[0]-gt[0]*ot[2],gt[0]*ot[1]-gt[1]*ot[0]],wt=[xt[0]*26-l[0]*8,(C-l[1])*5,xt[2]*26-l[2]*8],Mt=Et=>wt[0]*a[Et]+wt[1]*a[3+Et]+wt[2]*a[6+Et],$=Fe(Mt(0),-9,9)/n.iI[0],K=Fe(Mt(1),-5,5)/n.iI[1],mt=Fe(Mt(2),-11,11)/n.iI[2],Ct=gt[1]>.15?Fe(r*(J*gt[0]+ft*gt[1]+pt*gt[2]),0,p*4):0,H=0,qt=0;for(let[Et,Lt]of this.at)H+=Et*Et,qt+=(Lt-n.com[2])**2;this.at.forEach(([Et,Lt],_t)=>{m[_t]=Ct/4-$*(Lt-n.com[2])/qt+mt*Et/H}),g=K/qt,_=Fe(r*(T-G),-r*5.5,r*7),this.land=n.air<2&&!S&&Math.abs(c[1])<.5&&b?this.land+t:0,this.land>.4&&(this.on=!1,this.land=0,n.events.push({type:"landed"}))}let d=1-Math.exp(-t/.09),y=n.engine;this.push+=(_*y-this.push)*d*.7,Math.abs(this.push)<1&&(this.push=0);let E=1+.14*Fe(1-this.alt/1.5,0,1);for(let x=0;x<4;x++){let M=n.wheels[x],v=(M.attached?Fe((M.health-.15)/.6,0,1):0)*y,w=this.f[x]+=(Fe(m[x],0,p)*v-this.f[x])*d;if(w<1){this.on||(this.f[x]=0);continue}let[A,S]=this.at[x],b=n.toWorld(A,n.com[1]*.6,S,Au),R=w*E,U=Fe(g*(S-n.com[2]),-.3*w,.3*w);n.spread(f[x],b[0],b[1],b[2],a[1]*R+a[0]*U,a[4]*R+a[3]*U,a[7]*R+a[6]*U)}if(this.push)for(let x of this.push>0?[2,3]:[0,1]){let M=n.toWorld(this.at[x][0],n.com[1],this.at[x][1],Au),v=this.push/2*(n.wheels[x].attached?1:0);n.spread(f[x],M[0],M[1],M[2],a[2]*v,a[5]*v,a[8]*v)}}};var ks={a:.15,b:.48,c:.2,d:.5,e:.5,f:.15},wi=9.81,ae=(i,t,e)=>i<t?t:i>e?e:i,pl=1.6,ml=1.4,xx=pl*ml,_x=[0,0,0],yx=[0,1,0],dl=[0,0,0],Ru={hood:"\u043A\u0430\u043F\u043E\u0442",trunk:"\u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A",bumperF:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",bumperR:"\u0437\u0430\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",fenderL:"\u043B\u0435\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",fenderR:"\u043F\u0440\u0430\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",doorL:"\u043B\u0435\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C",doorR:"\u043F\u0440\u0430\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C"};var Si=class{constructor(t){this.spec=t,this.shape=Gn(t),this.soft=new Ao(t,this.shape);let e=this.m=t.mass,[n,s,r]=t.size;this.com=[0,t.cg,t.cgz],this.iI=[12/(e*(r*r+n*n))/.92,12/(e*(s*s+n*n))/.92,12/(e*(s*s+r*r))/.92],this.pos=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.I=new Float64Array(9),this.input={steer:0,throttle:0,brake:0,hand:0,down:0},this.assist=!0;let o=s/2-t.ww/2-.035,a=t.wb/2,c=a-t.cgz,l=a+t.cgz,h=e*wi*l/t.wb/2,f=e*wi*c/t.wb/2;this.wheels=[[o,a],[-o,a],[o,-a],[-o,-a]].map(([g,d],y)=>{let E=y<2?h:f,x=E/wi*(2*Math.PI*t.freq)**2;return{i:y,x:g,z:d,N0:E,k:x,c:2*t.zeta*Math.sqrt(x*E/wi),I:.9*(t.wr/.32)**3*(t.ww/.24)+.25,omega:0,spin:0,comp:0,steer:0,toe:0,camber:0,shift:[0,0,0],attached:!0,contact:!1,slip:0,slipSide:0,load:0,health:1,surf:null,cp:[0,0,0]}}),this.droop=t.travel*.5,this.bump=t.travel*.5,this.power=t.hp*735.5;let u=t.rpm*Math.PI/30;this.Tp=this.power/u,this.red=t.rpm*1.1;let m=Math.min(95,Math.cbrt(this.power/(.6*t.cda*1))*1.02),p=t.gears===1?m:16.5,_=this.red*Math.PI/30;this.ratios=Array.from({length:t.gears},(g,d)=>_*t.wr/(p*Math.pow(m/p,t.gears===1?0:d/(t.gears-1)))),this.revRatio=t.gears===1?this.ratios[0]:this.ratios[0]*1.05,this.vtop=m,this.buildPanels(),this.flight=t.fly?new Ro(this):null,this.events=[],this.reset(0,0,0,0)}buildPanels(){let t=this.shape,e=this.soft.T;this.radius=Math.hypot(t.L/2+.3,t.hw+.3,t.H/2),this.panels={};for(let n=2;n<10;n++)this.panels[xn[n]]={name:xn[n],g:n,state:0,mounts:e.mt.map((s,r)=>s.g===n?r:-1).filter(s=>s>=0),t:0};this.glass={glassF:{state:0},glassB:{state:0},glassL:{state:0},glassR:{state:0}}}repair(){this.soft.heal(),this.engine=1,this.trans=1,this.maxHit=0,this.brokenCount=0,this.active=0;for(let t in this.panels)this.panels[t].state=0,this.panels[t].t=0;for(let t in this.glass)this.glass[t].state=0;for(let t of this.wheels)t.attached=!0,t.toe=t.camber=0,t.shift=[0,0,0],t.health=1;this.damageVersion=(this.damageVersion||0)+1,this.reason="",(this.R[0]||this.R[2])&&this.sync()}sync(){this.updR(),this.soft.place(this.pos,this.R,this.com,this.v,this.w),this.soft.ext.fill(0),this.soft.anyFrozen=!1}frame(){let t=this.soft.T,e=this.soft.x,n=this.soft.v,s=t.m,r=zs(t.core,s,t.rest,e,this.q,2,this.fr||(this.fr={}));this.updR();let o=this.R,a=this.com[0]-r.r[0],c=this.com[1]-r.r[1],l=this.com[2]-r.r[2],h=o[0]*a+o[1]*c+o[2]*l,f=o[3]*a+o[4]*c+o[5]*l,u=o[6]*a+o[7]*c+o[8]*l,m=0,p=0,_=0,g=0,d=0,y=0,E=0,x=0,M=0,v=0,w=0,A=0,S=0;for(let L of t.core){let I=s[L],z=L*3;g+=I,m+=I*n[z],p+=I*n[z+1],_+=I*n[z+2]}m/=g,p/=g,_/=g;for(let L of t.core){let I=s[L],z=L*3,N=e[z]-r.c[0],B=e[z+1]-r.c[1],G=e[z+2]-r.c[2],J=n[z]-m,ft=n[z+1]-p,pt=n[z+2]-_;d+=I*(B*pt-G*ft),y+=I*(G*J-N*pt),E+=I*(N*ft-B*J),x+=I*(B*B+G*G),M+=I*(N*N+G*G),v+=I*(N*N+B*B),w-=I*N*B,A-=I*N*G,S-=I*B*G}let b=M*v-S*S,R=A*S-w*v,U=w*S-M*A,T=1/(x*b+w*R+A*U),C=this.w;C[0]=T*(b*d+R*y+U*E),C[1]=T*(R*d+(x*v-A*A)*y+(w*A-x*S)*E),C[2]=T*(U*d+(w*A-x*S)*y+(x*M-w*w)*E),this.pos[0]=r.c[0]+h,this.pos[1]=r.c[1]+f,this.pos[2]=r.c[2]+u,this.v[0]=m+C[1]*u-C[2]*f,this.v[1]=p+C[2]*h-C[0]*u,this.v[2]=_+C[0]*f-C[1]*h}spread(t,e,n,s,r,o,a){let c=this.toLocal(e,n,s,dl),l=t.inv,h=l[0][0]+l[0][1]*c[0]+l[0][2]*c[1]+l[0][3]*c[2],f=l[1][0]+l[1][1]*c[0]+l[1][2]*c[1]+l[1][3]*c[2],u=l[2][0]+l[2][1]*c[0]+l[2][2]*c[1]+l[2][3]*c[2],m=l[3][0]+l[3][1]*c[0]+l[3][2]*c[1]+l[3][3]*c[2],p=this.soft.T.rest,_=this.soft.ext;for(let g of t.idx){let d=g*3,y=h+f*p[d]+u*p[d+1]+m*p[d+2];_[d]+=r*y,_[d+1]+=o*y,_[d+2]+=a*y}}reset(t,e,n,s){this.repair(),this.place(t,e,n,s)}place(t,e,n,s,r=!1){let o=this.soft,a=o.T,c=r?Array.from({length:a.n},(m,p)=>this.local(p,[0,0,0])):null,l=m=>a.G[m]>1&&this.panels[xn[a.G[m]]].state===2,h=r?[o.x.slice(),o.v.slice(),o.anyFrozen]:null;this.q=[0,Math.sin(s/2),0,Math.cos(s/2)],this.v=[0,0,0],this.w=[0,0,0],this.updR();let f=this.com,u=this.R;this.pos=[t+u[2]*f[2],e+f[1]+.02,n+u[8]*f[2]];for(let m of this.wheels)m.omega=0,m.comp=0,m.steer=0;if(this.steer=0,this.thr=0,this.gear=1,this.shiftT=0,this.rpm=900,this.sleep=!1,this.idle=0,this.reverse=!1,this.air=0,this.flight?.reset(),this.sx=0,this.contactsN=0,this.cat=null,this.sync(),r){let m=0;for(let p=0;p<a.n;p++){let _=p*3;if(l(p)){for(let d=0;d<3;d++)o.x[_+d]=h[0][_+d],o.v[_+d]=h[1][_+d];continue}let g=this.toWorld(...c[p],dl);for(let d=0;d<3;d++)o.x[_+d]=g[d];o.deg[p]>2&&(m=Math.min(m,g[1]-e-.03))}if(m<0){this.pos[1]-=m;for(let p=0;p<a.n;p++)l(p)||(o.x[p*3+1]-=m)}o.anyFrozen=h[2],this.active=40}}updR(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e);let[o,a,c]=this.iI,l=this.I;for(let h=0;h<3;h++)for(let f=0;f<3;f++)l[h*3+f]=r[h*3]*o*r[f*3]+r[h*3+1]*a*r[f*3+1]+r[h*3+2]*c*r[f*3+2]}toWorld(t,e,n,s){let r=this.R,o=this.com,a=t-o[0],c=e-o[1],l=n-o[2];return s[0]=r[0]*a+r[1]*c+r[2]*l+this.pos[0],s[1]=r[3]*a+r[4]*c+r[5]*l+this.pos[1],s[2]=r[6]*a+r[7]*c+r[8]*l+this.pos[2],s}toLocal(t,e,n,s){let r=this.R,o=t-this.pos[0],a=e-this.pos[1],c=n-this.pos[2];return s[0]=r[0]*o+r[3]*a+r[6]*c+this.com[0],s[1]=r[1]*o+r[4]*a+r[7]*c+this.com[1],s[2]=r[2]*o+r[5]*a+r[8]*c+this.com[2],s}impulse(t,e,n,s,r,o){let a=this.v,c=this.w,l=this.I,h=1/this.m;a[0]+=t*h,a[1]+=e*h,a[2]+=n*h;let f=r*n-o*e,u=o*t-s*n,m=s*e-r*t;c[0]+=l[0]*f+l[1]*u+l[2]*m,c[1]+=l[3]*f+l[4]*u+l[5]*m,c[2]+=l[6]*f+l[7]*u+l[8]*m}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}get fwd(){return this.v[0]*this.R[2]+this.v[1]*this.R[5]+this.v[2]*this.R[8]}get yaw(){return Math.atan2(this.R[2],this.R[8])}get slipAngle(){let t=this.v[0]*this.R[0]+this.v[1]*this.R[3]+this.v[2]*this.R[6];return Math.atan2(t,Math.abs(this.fwd))}engineTorque(t){let e=this.spec;if(e.engine==="ev"){let r=Math.max(t,1)*Math.PI/30;return Math.min(this.Tp*2.6,this.power/r)}let n=ae(t/e.rpm,.15,1.2),s=(n-.65)/.35;return this.Tp*(1.15-.15*s*s)*(t>this.red?0:1)}drivetrain(t){let e=this.spec,n=this.input,s=this.wheels,r=this.fwd,o=Math.abs(r),a=e.lock*Math.PI/180,c=a*(.16+.84/(1+(o/15)**2)),l=r>4?this.slipAngle:0,h=n.steer*l<0,f=Math.abs(l),u=ae((r-4)/6,0,1),m=n.steer*c*(1+Math.min(1,f*1.4));this.assist&&h&&(m*=ae(1-(f-ks.a)/ks.b,0,1));let p=ae(m+l*(this.assist?1:.3)*u-(this.assist?this.w[1]*ks.c*u*ae((f-.12)*5,0,1):0),-a,a);this.steer+=ae(p-this.steer,-4.2*t,4.2*t);let _=Math.tan(this.steer),g=Math.abs(s[0].x)*2,d=e.wb;s[0].steer=Math.atan(_/(1-_*g/2/d))+s[0].toe,s[1].steer=Math.atan(_/(1+_*g/2/d))+s[1].toe,s[2].steer=s[2].toe,s[3].steer=s[3].toe,Math.abs(this.steer)>.7&&(s[0].steer=this.steer+s[0].toe,s[1].steer=this.steer+s[1].toe);let y=n.throttle,E=n.brake;this.reverse?n.throttle>.05&&r>-.6?this.reverse=!1:(y=n.brake*ae(1-(o-9)/4,0,1),E=n.throttle):n.brake>.05&&r<.6&&n.throttle<.05&&!this.cat&&(this.reverse=!0,y=0),this.reverse&&n.brake<.05&&n.throttle<.05&&o<.3&&(this.reverse=!1);let x=this.reverse?1.8:6;this.thr+=ae(y-this.thr,-10*t,x*t);let M=e.drive==="RWD"?[2,3]:e.drive==="FWD"?[0,1]:[0,1,2,3],v=M.filter(I=>s[I].attached),w=0;for(let I of v)w+=s[I].omega;w=v.length?w/v.length:0;let A=this.reverse?-this.revRatio:this.ratios[this.gear-1],S=Math.abs(w*A)*30/Math.PI,b=e.engine==="ev"?0:950+this.thr*e.rpm*.42,R=Math.max(S,b);if(this.rpm+=(Math.min(R,this.red*1.02)-this.rpm)*Math.min(1,t*14),this.shiftT>0&&(this.shiftT-=t),this.sinceShift=(this.sinceShift||0)+t,!this.reverse&&e.gears>1&&this.sinceShift>.45){let I=o/e.wr*30/Math.PI;S>e.rpm*(.62+.4*this.thr)&&this.gear<e.gears&&I*this.ratios[this.gear]>e.rpm*.28?(this.gear++,this.shiftT=.14,this.sinceShift=0):this.gear>1&&Math.max(S,I*this.ratios[this.gear-1])*this.ratios[this.gear-2]/this.ratios[this.gear-1]<e.rpm*(.5+.28*this.thr)&&(this.gear--,this.shiftT=.1,this.sinceShift=0)}this.reverse&&(this.gear=1);let U=this.engine*this.trans,T=0;v.length&&this.shiftT<=0&&(T=this.thr*this.engineTorque(R)*U*A*.88,!n.throttle&&!this.reverse&&(T-=Math.sign(w)*this.Tp*.1*Math.abs(A)*ae(Math.abs(w)/10,0,1)*.6));for(let I of s)I.T=0,I.B=0;let C=e.drive==="AWD"?v.some(I=>I<2)&&v.some(I=>I>1)?[.4,.6]:[1,1]:[1,1];for(let I of[[0,1],[2,3]]){let z=I.filter(B=>v.includes(B)),N=C[I[0]?1:0];for(let B of z)s[B].T=T*N/z.length;if(z.length===2){let B=ae((s[I[0]].omega-s[I[1]].omega)*(e.off>1||e.lock>45?130:70),-900,900);s[I[0]].T-=B,s[I[1]].T+=B}}if(e.drive==="AWD"&&v.length===4){let I=ae((s[0].omega+s[1].omega-s[2].omega-s[3].omega)*30,-700,700);s[0].T-=I,s[1].T-=I,s[2].T+=I,s[3].T+=I}let L=this.m*wi*1.25*e.wr;if(s[0].B=s[1].B=E*L*.32,s[2].B=s[3].B=E*L*.18,n.hand?(s[2].B=s[3].B=this.m*wi*e.wr*.8,s[2].hand=s[3].hand=!0,e.drive!=="FWD"&&(s[2].T=s[3].T=0)):s[2].hand=s[3].hand=!1,this.assist&&!n.hand&&r>3){let I=this.slipAngle,z=ae((Math.abs(I)-ks.d)*3,0,1);z>0&&I*this.w[1]<0&&(s[I<0?1:0].B+=z*L*.45)}if(this.parked)for(let I of s)I.B=L*.3;if(this.assist)for(let I of v){let z=s[I],N=(z.surf?.off?2:1)*(e.drive==="RWD"?ae(.15+Math.abs(n.steer)*.35+Math.min(.25,Math.abs(this.slipAngle))-Math.max(0,Math.abs(this.slipAngle)-ks.e)*1.5,ks.f,1):.2+Math.min(.4,Math.abs(this.slipAngle)));z.contact&&z.T*z.sx>0&&Math.abs(z.sx)>N&&(z.T*=ae(1-(Math.abs(z.sx)-N)*3,.05,1))}}forces(t,e){if(this.sleep||this.rail)return;let n=this.flight;if(this.frame(),n?.on){let M=this.input;this.input={...M,throttle:0,brake:0,hand:0,steer:M.steer*.4},this.drivetrain(t),this.input=M,this.reverse=!1}else this.drivetrain(t);let s=this.soft.ext,r=this.soft.T.wset;s.fill(0);let o=this.spec,a=this.R,c=this.wheels,l=this.v,h=this.w,f=0,u=[0,0,0],m=a[1],p=a[4],_=a[7];for(let M of c){if(!M.attached){M.contact=!1,M.load=0,M.slip=0,f++;continue}let v=this.toWorld(M.x+M.shift[0],0,M.z+M.shift[2],_x),w=-9;if(M.contact=!1,M.roof=!1,p>.3&&(w=(e.height(v[0],v[2])-v[1])/p,w=(e.height(v[0]+m*w,v[2]+_*w)-v[1])/p,n)){let A=(n.ground(e,v[0],v[1]+.3,v[2])-v[1])/p;A>w+.05&&(w=A,M.roof=!0)}w<-this.droop?M.compT=-this.droop:(M.contact=!0,M.compT=Math.min(w,this.bump+.1)),M.compV=(M.compT-M.comp)/t,M.comp+=ae(M.compT-M.comp,-3.5*t,60*t),M.cp[0]=v[0]+m*M.comp,M.cp[1]=v[1]+p*M.comp,M.cp[2]=v[2]+_*M.comp,M.x_=w}for(let M=0;M<4;M++){let v=c[M];if(!v.attached)continue;if(!v.contact){f++,v.load=0,v.slip=0,v.sx=0;let yt=Math.min(Math.abs(v.omega),v.B*t/v.I);v.omega+=v.T*t/v.I,v.omega-=Math.sign(v.omega)*yt,v.omega=ae(v.omega,-260,260),v.spin+=v.omega*t,v.surf=null;continue}let w=v.cp[0],A=v.cp[1],S=v.cp[2],b=v.roof?[0,1,0]:e.normal(w,S,yx),R=b[0],U=b[1],T=b[2],C=w-this.pos[0],L=A-this.pos[1],I=S-this.pos[2],z=l[0]+h[1]*I-h[2]*L,N=l[1]+h[2]*C-h[0]*I,B=l[2]+h[0]*L-h[1]*C,G=z*R+N*U+B*T,J=v.comp,ft=v.k*(.4+.6*v.health),pt=J<0?v.N0*(1+J/this.droop):v.N0+ft*J;J>this.bump&&(pt+=ft*7*(J-this.bump)),pt+=ae(-G*v.c*(G>0?1.15:.85),-v.N0*2.5,v.N0*5);let Q=c[M^1];Q.contact&&Q.attached&&(pt+=o.arb*v.k*(J-Q.comp)),pt=ae(pt,0,v.N0*9),v.load=pt;let ot=e.surface(w,S);v.surf=ot;let gt=Math.cos(v.steer),xt=Math.sin(v.steer),wt=a[0]*xt+a[2]*gt,Mt=a[3]*xt+a[5]*gt,$=a[6]*xt+a[8]*gt,K=wt*R+Mt*U+$*T;wt-=K*R,Mt-=K*U,$-=K*T;let mt=1/(Math.hypot(wt,Mt,$)+1e-9);wt*=mt,Mt*=mt,$*=mt;let Ct=U*$-T*Mt,H=T*wt-R*$,qt=R*Mt-U*wt,Et=z*wt+N*Mt+B*$,Lt=z*Ct+N*H+B*qt,_t=Math.max(Math.abs(Et),3+2*ae(1-this.speed/3,0,1)),Dt=o.wr,It=(M<2?o.grip:o.gripRear)*ot.mu*(ot.off?o.off:1)*ae(1.06-.06*pt/v.N0,.72,1.06)*(.65+.35*v.health),O=ot.off?1.9:1,P=.09*O,W=.13*O,at=-Lt/_t/W,ht=yt=>{let k=(yt*Dt-Et)/_t/P,rt=Math.hypot(k,at)+1e-6;return It*pt*Math.sin(ml*Math.atan(pl*rt))/rt},dt=It*pt*xx/(P*_t)*Dt,Nt=v.I+t*Dt*dt,St=ht(v.omega)*((v.omega*Dt-Et)/_t/P),At=v.omega+t*(v.T-St*Dt)/Nt,$t=v.B;this.assist&&!v.hand&&$t>0&&(Et-At*Dt)/_t>.13&&Et>3&&($t*=.12),$t+=ot.roll*pt*Dt+(1-v.health)*v.N0*.12*Dt;let vt=t*$t/Nt;At=Math.abs(At)<=vt?0:At-Math.sign(At)*vt,v.omega=ae(At,-260,260),v.spin+=v.omega*t;let F=(v.omega*Dt-Et)/_t/P,V=Math.hypot(F,at)+1e-6,j=It*pt*Math.sin(ml*Math.atan(pl*V))/V,tt=j*F,et=j*at;v.sx=F*P,v.slip=ae((V-1.6)/4,0,1)*ae(Math.hypot(v.omega*Dt-Et,Lt)/4,0,1),v.slipSide=Lt,this.spread(r[M],w,A,S,R*pt,U*pt,T*pt);let ct=.32*o.cg;this.spread(r[M],w+m*ct,A+p*ct,S+_*ct,wt*tt+Ct*et,Mt*tt+H*et,$*tt+qt*et)}this.air=f,n?.step(t,e);let g=this.speed,d=.6*o.cda*g;if(u[0]-=l[0]*d,u[1]-=l[1]*d,u[2]-=l[2]*d,f<3){let M=.6*o.df*g*g;u[0]-=m*M,u[1]-=p*M,u[2]-=_*M}if(this.cat){let M=this.cat;if(M.t-=t,M.t<=0||this.input.brake>.1||this.input.hand)this.cat=null;else{let v=ae((M.v-(l[0]*M.x+l[2]*M.z))*5,0,8)*this.m;u[0]+=M.x*v,u[2]+=M.z*v}}let y=this.soft.T,E=1/this.m;for(let M=0;M<y.n;M++){if(y.G[M]>1)continue;let v=M*3,w=y.m[M]*E;s[v]+=u[0]*w,s[v+1]+=u[1]*w,s[v+2]+=u[2]*w}{let M=this.freeG||(this.freeG=new Uint8Array(10));for(let $=2;$<10;$++)M[$]=this.panels[xn[$]].state;let v=this.soft.x,w=this.soft.v,A=1-Math.exp(-9*t),S=this.pos,b=0,R=0,U=0,T=0,C=0,L=0,I=0,z=1e-6,N=1e-6,B=1e-6,G=0,J=0,ft=0;for(let $=0;$<y.n;$++){if(M[y.G[$]])continue;let K=$*3,mt=v[K]-S[0],Ct=v[K+1]-S[1],H=v[K+2]-S[2],qt=A*(w[K]-l[0]-h[1]*H+h[2]*Ct),Et=A*(w[K+1]-l[1]-h[2]*mt+h[0]*H),Lt=A*(w[K+2]-l[2]-h[0]*Ct+h[1]*mt),_t=y.m[$];w[K]-=qt,w[K+1]-=Et,w[K+2]-=Lt,I+=_t,b+=_t*qt,R+=_t*Et,U+=_t*Lt,T+=_t*(Ct*Lt-H*Et),C+=_t*(H*qt-mt*Lt),L+=_t*(mt*Et-Ct*qt),z+=_t*(Ct*Ct+H*H),N+=_t*(mt*mt+H*H),B+=_t*(mt*mt+Ct*Ct),G-=_t*mt*Ct,J-=_t*mt*H,ft-=_t*Ct*H}b/=I,R/=I,U/=I;let pt=N*B-ft*ft,Q=J*ft-G*B,ot=G*ft-N*J,gt=1/(z*pt+G*Q+J*ot),xt=gt*(pt*T+Q*C+ot*L),wt=gt*(Q*T+(z*B-J*J)*C+(G*J-z*ft)*L),Mt=gt*(ot*T+(G*J-z*ft)*C+(z*N-G*G)*L);for(let $=0;$<y.n;$++){if(M[y.G[$]])continue;let K=$*3,mt=v[K]-S[0],Ct=v[K+1]-S[1],H=v[K+2]-S[2];w[K]+=b+wt*H-Mt*Ct,w[K+1]+=R+Mt*mt-xt*H,w[K+2]+=U+xt*Ct-wt*mt}}let x=this.fwd;if(this.panels.hood.state===1&&x>8&&this.soft.mBroken[this.hoodLatch??(this.hoodLatch=y.mt.findIndex(M=>M.g===2&&M.kind==="\u0437\u0430\u043C\u043E\u043A"))]){let M=.36*x*x/y.groups[2].length;for(let v of y.groups[2])s[v*3]+=m*M,s[v*3+1]+=p*M,s[v*3+2]+=_*M}}local(t,e){let n=this.soft.x,s=t*3;return this.toLocal(n[s],n[s+1],n[s+2],e)}assess(t){let e=this.soft,n=e.T;if(e.dirty&&e.relist(),e.log.length){for(let m of e.log){let p=this.panels[xn[n.mt[m].g]],_=p.mounts.filter(d=>!e.mBroken[d]).length,g=_?1:2;if(g>p.state&&(p.state=g,this.events.push({type:"panel",panel:p.name,state:g}),this.damageVersion++,g===2)){for(let d=0;d<n.nb;d++)n.type[d]&&(n.G[n.a[d]]===p.g||n.G[n.b[d]]===p.g)&&(e.dead[d]=1);e.relist(),p.name.startsWith("door")&&this.breakGlass(p.name==="doorL"?"glassL":"glassR",3)}}e.log.length=0}for(let m in this.panels){let p=this.panels[m];if(p.state===2&&!e.frozen[p.g]&&(p.t+=t,p.t>1.2)){let _=0;for(let g of n.groups[p.g])_=Math.max(_,Math.abs(e.v[g*3])+Math.abs(e.v[g*3+1])+Math.abs(e.v[g*3+2]));(_<.35||p.t>14)&&(e.frozen[p.g]=1,e.anyFrozen=!0,e.relist())}}if(e.plastic===this.lastPl){this.active>0&&this.active--;return}this.lastPl=e.plastic,this.active=40;for(let m of this.wheels)if(m.attached){let p=n.B.hub[m.i],_=p*3,g=this.local(p,dl),d=g[0]-n.rest[_],y=g[2]-n.rest[_+2];Math.hypot(d,y)>.02&&(m.shift=[ae(d,-.45,.45),0,ae(y,-.45,.45)],Math.hypot(d,(g[1]-n.rest[_+1])*.6,y)>.44&&(m.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:m.i})))}if((this.asT=(this.asT||0)+1)%3)return;let s=[0,0,0],r=n.rest,o=0;for(let m=0;m<n.n;m++){let p=n.G[m];if(p>1&&this.panels[xn[p]].state||e.deg[m]<5)continue;this.local(m,s);let _=m*3;o=Math.max(o,Math.hypot(s[0]-r[_],s[1]-r[_+1],s[2]-r[_+2]))}o>.025&&(this.maxHit=Math.max(this.maxHit,o)),this.brokenCount=e.broken;for(let m in this.glass){let p=this.glass[m];if(p.state>=3)continue;let _=0;for(let[d,y,E]of n.glass[m]){let x=d*3,M=y*3,v=e.x;_=Math.max(_,Math.abs(Math.hypot(v[x]-v[M],v[x+1]-v[M+1],v[x+2]-v[M+2])-E)/E)}let g=_>.1?3:_>.045?2:_>.02?1:0;g>p.state&&this.breakGlass(m,g)}let a=0;for(let m of n.B.eng)this.local(m,s),a+=Math.hypot(s[0]-r[m*3],s[1]-r[m*3+1],s[2]-r[m*3+2])/n.B.eng.length;let c=this.spec,l=1-ae((a-.07)/.42,0,1),h=0,f=c.engine==="mid"||c.drive==="RWD"?[2,3]:[0,1];for(let m of f)this.local(n.B.hub[m],s),h=Math.max(h,Math.abs(s[2]-r[n.B.hub[m]*3+2]));let u=1-ae((h-.08)/.4,0,.9);if(l<this.engine-.004&&(this.engine=l,this.damageVersion++),u<this.trans-.004&&(this.trans=u,this.damageVersion++),this.engine*this.trans<.97){let m=1-this.engine,p=1-this.trans;this.reason=`\u0422\u044F\u0433\u0430 \u2212${Math.round((1-this.engine*this.trans)*100)}%: ${m>=p?c.engine==="ev"?"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u044F":"\u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0441\u043E\u0440\u0432\u0430\u043D \u0441 \u043E\u043F\u043E\u0440":"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F"}`}this.wheels.forEach((m,p)=>{if(!m.attached)return;let _=n.B.hub[p],g=_*3;this.local(_,s);let d=s[0]-r[g],y=s[1]-r[g+1],E=s[2]-r[g+2],x=Math.hypot(d,y*.6,E),M=Math.sign(m.x);if(x<.02)return;m.shift=[ae(d,-.45,.45),0,ae(E,-.45,.45)],m.toe=ae(d*.55-E*M*.75,-.5,.5),m.camber=ae(-d*1.8,-.6,.6);let v=1-ae((x-.03)/.33,0,1);v<m.health-.004&&(m.health=v,this.damageVersion++),x>.44&&(m.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:p}))})}breakGlass(t,e){let n=this.glass[t];!n||n.state>=e||this.spec.open&&t!=="glassF"||(n.state=e,this.damageVersion++,this.events.push({type:"glass",glass:t,state:e}))}};var vx=(i,t,e)=>i<t?t:i>e?e:i,si=1/120,Iu=si/4,Mx=[0,1,0],gl=[0,0,0],Co={n:[0,0,0]},bx=[[1,0],[-1,0],[.7,.7],[-.7,.7],[.7,-.5],[-.7,-.5]];function Po(i,t,e,n,s,r){let o=0;for(let a of t.boxes){let c=e-a.x,l=s-a.z,h=c*a.c-l*a.s,f=c*a.s+l*a.c,u=a.hx-Math.abs(h),m=a.hz-Math.abs(f);if(u<=0||m<=0)continue;let p=a.hy-Math.abs(n-a.y);if(p<=0)continue;let _=1e9,g=0,d=0,y=0;a.skip!=="x"&&u<_&&(_=u,g=Math.sign(h)*a.c,y=-Math.sign(h)*a.s),a.skip!=="z"&&m<_&&(_=m,g=Math.sign(f)*a.s,y=Math.sign(f)*a.c),n>a.y&&p<_&&(_=p,g=y=0,d=1),_>o&&(o=_,r.n[0]=g,r.n[1]=d,r.n[2]=y,r.kind=a.kind)}for(let a of t.cyls){let c=e-a.x,l=s-a.z,h=Math.hypot(c,l);if(h>=a.r||n>a.y0+a.h)continue;let f=a.r-h,u=a.y0+a.h-n;if(u<f)u>o&&(o=u,r.n[0]=r.n[2]=0,r.n[1]=1,r.kind=a.kind);else if(f>o){o=f;let m=1/(h+1e-6);r.n[0]=c*m,r.n[1]=0,r.n[2]=l*m,r.kind=a.kind}}for(let a of t.spheres){let c=e-a.x,l=n-a.y,h=s-a.z,f=Math.hypot(c,l,h);if(f>=a.r)continue;let u=a.r-f;if(u>o){o=u;let m=1/(f+1e-6);r.n[0]=c*m,r.n[1]=l*m,r.n[2]=h*m,r.kind="rock"}}return r.d=o,o>0}var Ji=class{constructor(t,e,n,s,r,o,a){this.pos=t,this.q=e,this.v=n,this.w=s,this.h=r,this.m=o,this.tag=a,this.sleep=!1,this.t=0,this.still=0}step(t,e,n){if(this.sleep)return;this.t+=t;let{v:s,w:r,pos:o,q:a,h:c}=this;s[1]-=wi*t;let[l,h,f,u]=a,m=[1-2*(h*h+f*f),2*(l*h-f*u),2*(l*f+h*u),2*(l*h+f*u),1-2*(l*l+f*f),2*(h*f-l*u),2*(l*f-h*u),2*(h*f+l*u),1-2*(l*l+h*h)],p=this.m*(c[0]**2+c[1]**2+c[2]**2)*.33+.01,_=1/this.m,g=[0,1,0],d=0;for(let w=0;w<8;w++){let A=(w&1?1:-1)*c[0],S=(w&2?1:-1)*c[1],b=(w&4?1:-1)*c[2],R=m[0]*A+m[1]*S+m[2]*b,U=m[3]*A+m[4]*S+m[5]*b,T=m[6]*A+m[7]*S+m[8]*b,C=e.height(o[0]+R,o[2]+T),L=C-(o[1]+U);if(L<=0)continue;e.normal(o[0]+R,o[2]+T,g),d=Math.max(d,L);let I=s[0]+r[1]*T-r[2]*U,z=s[1]+r[2]*R-r[0]*T,N=s[2]+r[0]*U-r[1]*R,B=I*g[0]+z*g[1]+N*g[2];if(B>=0)continue;let G=U*g[2]-T*g[1],J=T*g[0]-R*g[2],ft=R*g[1]-U*g[0],pt=-B*(B<-1?1.25:1)/(_+(G*G+J*J+ft*ft)/p),Q=I-B*g[0],ot=z-B*g[1],gt=N-B*g[2],xt=Math.hypot(Q,ot,gt)+1e-6,wt=Math.min(pt*.5,xt*this.m*.4),Mt=pt*g[0]-Q/xt*wt,$=pt*g[1]-ot/xt*wt,K=pt*g[2]-gt/xt*wt;s[0]+=Mt*_,s[1]+=$*_,s[2]+=K*_,r[0]+=(U*K-T*$)/p,r[1]+=(T*Mt-R*K)/p,r[2]+=(R*$-U*Mt)/p}o[1]+=d*.4;let y={n:[0,0,0]};if(n){for(let[w,A]of this.tag==="wheel"?[[0,0],[c[2],0],[-c[2],0],[0,c[2]],[0,-c[2]]]:[[0,0]])if(Po(e,n,o[0]+w,o[1],o[2]+A,y)){let S=s[0]*y.n[0]+s[1]*y.n[1]+s[2]*y.n[2];S<0&&(s[0]-=1.4*S*y.n[0],s[1]-=1.4*S*y.n[1],s[2]-=1.4*S*y.n[2]),o[0]+=y.n[0]*y.d,o[1]+=y.n[1]*y.d,o[2]+=y.n[2]*y.d}}let E=Math.hypot(...r);if(E>25){let w=25/E;r[0]*=w,r[1]*=w,r[2]*=w}let x=1-t*(d>0?1.6:.2);r[0]*=x,r[1]*=x,r[2]*=x,o[0]+=s[0]*t,o[1]+=s[1]*t,o[2]+=s[2]*t;let M=t/2;a[0]+=M*(r[0]*u+r[1]*f-r[2]*h),a[1]+=M*(r[1]*u+r[2]*l-r[0]*f),a[2]+=M*(r[2]*u+r[0]*h-r[1]*l),a[3]+=M*(-r[0]*l-r[1]*h-r[2]*f);let v=1/Math.hypot(...a);for(let w=0;w<4;w++)a[w]*=v;Math.hypot(...s)<.25&&E<.5&&d>0?(this.still+=t,this.still>.7&&(this.sleep=!0)):this.still=0}},Io=class{constructor(t){this.map=t,this.cars=[],this.debris=[],this.events=[],this.time=0,this.acc=0,this.cones=[]}add(t){return this.cars.push(t),t}nearOf(t,e,n={boxes:[],cyls:[],spheres:[]}){let s=this.map;n.boxes.length=n.cyls.length=n.spheres.length=0;for(let r of s.boxes){let o=Math.abs(t[0]-r.x),a=Math.abs(t[2]-r.z);o<r.rad+e&&a<r.rad+e&&n.boxes.push(r)}for(let r of s.cyls)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.cyls.push(r);for(let r of s.spheres)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.spheres.push(r);return n}advance(t,e=6,n=si){this.acc+=Math.min(t,.1);let s=0;for(;this.acc>=n-1e-9&&s<e;)this.step(n),this.acc-=n,s++;return s===e&&(this.acc=Math.min(this.acc,n)),s}step(t=si){this.traffic&&this.traffic.step(t);let e=Math.round(16*t/si),n=this.live=this.cars.filter(c=>!c.rail),s=si/16,r=this.map;for(let c of n)c.pairs=n.filter(l=>l!==c&&Math.abs(l.pos[1]-c.pos[1])<6&&Math.hypot(l.pos[0]-c.pos[0],l.pos[2]-c.pos[2])<l.radius+c.radius+.4),c.sleep&&(c.input.throttle||c.input.brake||c.input.hand)&&(c.sleep=!1);let o=n.filter(c=>!c.sleep);for(let c of o)this.prepare(c);let a=[];for(let c=0;c<n.length;c++)for(let l=c+1;l<n.length;l++){let h=n[c],f=n[l];h.pairs.includes(f)&&!(h.sleep&&f.sleep)&&a.push([h,f])}for(let c=0;c<e;c++){if(!(c&3)){for(let l of o)l.sleep||l.forces(s*4,r);for(let l of a)l[2]=this.detect(l[0],l[1],s*4)}for(let l of o)l.soft.beams(s);for(let l of o)this.solids(l,s);for(let l of a)if(l[2].length){for(let h of l)h.sleep&&(h.sleep=!1,h.idle=0,o.push(h),this.prepare(h),h.forces(s,r));this.touch(l[2],s)}if((c&3)===3)for(let l of o)l.near.cyls.length&&l.contactsN&&this.pillars(l);if(c&1)for(let l of o)this.tyres(l);for(let l of o)l.soft.move(s)}for(let c of o){c.frame(),c.assess(t);let l=c.hit;l&&l.vn>1&&this.time-(c.lastHit??-9)>.09&&(c.lastHit=this.time,c.isTraffic&&l.vn>1.2&&l.kind!=="ground"&&(c.bumped=!0),this.events.push({type:"hit",car:c,other:l.other,kind:l.kind,pos:l.p,n:l.n,speed:l.vn,slide:l.vt})),c.speed<.12&&Math.hypot(...c.w)<.08&&!c.input.throttle&&!c.input.brake?(c.idle+=t,c.idle>1&&c.parked&&c.active<=0&&(c.sleep=!0,c.soft.v.fill(0))):c.idle=0}for(let c of n)if(c.events.length){for(let l of c.events)l.car=c,this.events.push(l);c.events.length=0}for(let c of this.debris)c.sleep||(c.near=this.nearOf(c.pos,1,c.near),c.step(t,this.map,c.near));for(let c of this.cones)if(!c.d)for(let l of n){if(l.sleep)continue;let h=l.toLocal(c.x,c.y+.3,c.z,[0,0,0]),f=l.shape;if(Math.abs(h[0])<f.hw+.1&&h[2]<f.zF+.1&&h[2]>f.zR-.1&&h[1]<f.H&&h[1]>-.3){let u=l.v,m=1.15;c.d=new Ji([c.x,c.y+.36,c.z],[0,0,0,1],[u[0]*m+(c.x-l.pos[0])*.8,1.5+l.speed*.12,u[2]*m+(c.z-l.pos[2])*.8],[u[2]*.7,1,-u[0]*.7],[.18,.34,.18],3,"cone"),this.debris.push(c.d),this.events.push({type:"cone",pos:[c.x,c.y,c.z],speed:l.speed});break}}for(let c of this.debris)if(c.tag==="wheel"||c.tag==="brick")for(let l of n){if(l.sleep||c.t<(c.tag==="brick"?.5:.15)||c.tag==="brick"&&l.speed<.5||Math.abs(c.pos[0]-l.pos[0])>l.radius||Math.abs(c.pos[2]-l.pos[2])>l.radius)continue;let h=l.toLocal(...c.pos,gl),f=l.shape,u=c.h[1],m=f.hw+u-Math.abs(h[0]),p=Math.min(f.zF+u-h[2],h[2]-f.zR+u);if(m<=0||p<=0||h[1]<-.2||h[1]>1)continue;let _=m<p?0:2,g=Math.sign(_?h[2]-(f.zF+f.zR)/2:h[0])||1,d=Math.min(m,p),y=[l.R[_]*g,0,l.R[6+_]*g],E=(c.v[0]-l.v[0])*y[0]+(c.v[2]-l.v[2])*y[2];if(l.speed<.3&&d<.02)continue;c.sleep=!1,c.still=0;let x=Math.max(0,.5-E*1.2);for(let M of[0,2])c.v[M]+=y[M]*x,c.pos[M]+=y[M]*Math.min(d,.04)}this.time+=t}prepare(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=this.map,o=t.near=this.nearOf(t.pos,t.radius+1.5+t.speed*si*2+(t.maxHit>.2?1:0),t.near),a=t.gc=t.gc||[],c=t.oc=t.oc||[];a.length=c.length=0,t.hit=null,t.contactsN=0,t.scrape=0;for(let l=0;l<e.ns;l++){let h=e.sa[l]*3,f=e.sb[l]*3,u=e.sw[l],m=1-u,p=n[h]*u+n[f]*m,_=n[h+1]*u+n[f+1]*m,g=n[h+2]*u+n[f+2]*m,d=.06+(Math.abs(s[h])+Math.abs(s[h+1])+Math.abs(s[h+2]))*si*1.3;if(!t.soft.frozen[e.G[e.sa[l]]]){_-r.height(p,g)<d+.05&&a.push(l);for(let y of o.boxes){let E=p-y.x,x=g-y.z;Math.abs(E*y.c-x*y.s)<y.hx+d&&Math.abs(E*y.s+x*y.c)<y.hz+d&&Math.abs(_-y.y)<y.hy+d&&c.push(l,0,y)}for(let y of o.cyls)Math.hypot(p-y.x,g-y.z)<y.r+d&&_<y.y0+y.h+d&&c.push(l,1,y);for(let y of o.spheres)Math.hypot(p-y.x,_-y.y,g-y.z)<y.r+d&&c.push(l,2,y)}}}solids(t,e){let n=this.map,s=t.gc,r=t.oc,o=t.soft.T,a=t.soft.x,c=Mx;for(let l=0;l<s.length;l++){let h=s[l],f=o.sa[h]*3,u=o.sb[h]*3,m=o.sw[h],p=1-m,_=a[f]*m+a[u]*p,g=a[f+1]*m+a[u+1]*p,d=a[f+2]*m+a[u+2]*p,y=n.height(_,d)-g;y<=0||(n.normal(_,d,c),this.bounce(t,h,c[0],c[1],c[2],y*c[1],.55,"ground",_,g,d))}for(let l=0;l<r.length;l+=3){let h=r[l],f=r[l+2],u=o.sa[h]*3,m=o.sb[h]*3,p=o.sw[h],_=1-p,g=a[u]*p+a[m]*_,d=a[u+1]*p+a[m+1]*_,y=a[u+2]*p+a[m+2]*_,E=r[l+1];if(E===0){let x=g-f.x,M=y-f.z,v=x*f.c-M*f.s,w=x*f.s+M*f.c,A=f.hx-Math.abs(v),S=f.hz-Math.abs(w),b=f.hy-Math.abs(d-f.y);if(A<=0||S<=0||b<=0)continue;let R=1e9,U=0,T=0,C=0;if(f.skip!=="x"){R=A;let L=Math.sign(v);U=L*f.c,C=-L*f.s}if(f.skip!=="z"&&S<R){R=S;let L=Math.sign(w);U=L*f.s,C=L*f.c}d>f.y&&b<R&&(R=b,U=C=0,T=1),this.bounce(t,h,U,T,C,R,.35,f.kind,g,d,y)}else if(E===1){if(d>f.y0+f.h)continue;let x=g-f.x,M=y-f.z,v=Math.hypot(x,M);if(v>=f.r)continue;let w=f.y0+f.h-d;w<f.r-v?this.bounce(t,h,0,1,0,w,.35,f.kind,g,d,y):this.bounce(t,h,x/(v+1e-6),0,M/(v+1e-6),f.r-v,.45,f.kind,g,d,y)}else{let x=g-f.x,M=d-f.y,v=y-f.z,w=Math.hypot(x,M,v);w<f.r&&this.bounce(t,h,x/(w+1e-6),M/(w+1e-6),v/(w+1e-6),f.r-w,.45,"rock",g,d,y)}}}bounce(t,e,n,s,r,o,a,c,l,h,f){let u=t.soft.T,m=t.soft.x,p=t.soft.v,_=u.sa[e],g=u.sb[e],d=_*3,y=g*3,E=u.sw[e],x=1-E,M=p[d]*E+p[y]*x,v=p[d+1]*E+p[y+1]*x,w=p[d+2]*E+p[y+2]*x,A=M*n+v*s+w*r,S=u.im[_]*E,b=g===_?0:u.im[g]*x,R=1/(S*E+b*x);if(t.contactsN++,A<0){let T=-A*R,C=M-A*n,L=v-A*s,I=w-A*r,z=Math.hypot(C,L,I)+1e-9,N=Math.min(a*T,z*R)/z,B=T*n-C*N,G=T*s-L*N,J=T*r-I*N;p[d]+=B*S,p[d+1]+=G*S,p[d+2]+=J*S,b&&(p[y]+=B*b,p[y+1]+=G*b,p[y+2]+=J*b),z>1&&z>t.scrape&&(t.scrape=z,t.scrapeP=[l,h,f]),A<-.6&&(!t.hit||-A>t.hit.vn)&&(t.hit={vn:-A,vt:z,kind:c,p:[l,h,f],n:[n,s,r],other:null})}let U=Math.min(o*.35,.004)*R;m[d]+=n*U*S,m[d+1]+=s*U*S,m[d+2]+=r*U*S,b&&(m[y]+=n*U*b,m[y+1]+=s*U*b,m[y+2]+=r*U*b)}detect(t,e,n){let s=[];return this.cross(t,e,n,s),this.cross(e,t,n,s),this.cores(t,e),this.cabin(t,e),this.cabin(e,t),s}cabin(t,e){let n=t.soft.T,s=e.soft.T,r=t.soft.x,o=t.soft.v,a=e.soft.v,c=e.R,l=gl,h=this.cabBox(e),f=1/h.m,u=e.I,m=e.m*f,p=0,_=0,g=0,d=e.w[0],y=e.w[1],E=e.w[2],x=[d,y,E],M=!1,v=(b,R,U,T,C,L)=>{e.toLocal(b,R,U,l);let I=h.z1-l[2],z=l[2]-h.z0,N=h.x1-l[0],B=l[0]-h.x0,G=h.y1-l[1];if(I<=0||z<=0||N<=0||B<=0||G<=0||l[1]<h.y0)return;let J=I,ft=2,pt=1;z<J&&(J=z,pt=-1),N<J&&(J=N,ft=0,pt=1),B<J&&(J=B,ft=0,pt=-1),G<J&&(J=G,ft=1,pt=1);let Q=c[ft]*pt,ot=c[3+ft]*pt,gt=c[6+ft]*pt,xt=1-L,wt=n.im[T/3]*L,Mt=C===T?0:n.im[C/3]*xt,$=b-e.pos[0],K=R-e.pos[1],mt=U-e.pos[2],Ct=o[T]*L+o[C]*xt-(e.v[0]+p+y*mt-E*K),H=o[T+1]*L+o[C+1]*xt-(e.v[1]+_+E*$-d*mt),qt=o[T+2]*L+o[C+2]*xt-(e.v[2]+g+d*K-y*$),Et=Ct*Q+H*ot+qt*gt,Lt=Math.min(1,J*5),_t=Math.min(J*.06,.004)/(wt*L+Mt*xt);if(r[T]+=Q*_t*wt,r[T+1]+=ot*_t*wt,r[T+2]+=gt*_t*wt,Mt&&(r[C]+=Q*_t*Mt,r[C+1]+=ot*_t*Mt,r[C+2]+=gt*_t*Mt),Et>=Lt)return;let Dt=K*gt-mt*ot,It=mt*Q-$*gt,O=$*ot-K*Q,P=(u[0]*Dt+u[1]*It+u[2]*O)*m,W=(u[3]*Dt+u[4]*It+u[5]*O)*m,at=(u[6]*Dt+u[7]*It+u[8]*O)*m,ht=(Lt-Et)/(wt*L+Mt*xt+f+Dt*P+It*W+O*at);o[T]+=Q*ht*wt,o[T+1]+=ot*ht*wt,o[T+2]+=gt*ht*wt,Mt&&(o[C]+=Q*ht*Mt,o[C+1]+=ot*ht*Mt,o[C+2]+=gt*ht*Mt),p-=Q*ht*f,_-=ot*ht*f,g-=gt*ht*f,d-=P*ht,y-=W*ht,E-=at*ht,M=!0};for(let b=0;b<n.ns;b++){let R=n.sa[b],U=n.sb[b],T=n.G[R];if(t.soft.deg[R]<3||t.soft.deg[U]<3||T>1&&t.soft.frozen[T])continue;let C=R*3,L=U*3,I=n.sw[b],z=1-I,N=r[C]*I+r[L]*z,B=r[C+2]*I+r[L+2]*z;Math.abs(N-e.pos[0])>h.r||Math.abs(B-e.pos[2])>h.r||v(N,r[C+1]*I+r[L+1]*z,B,C,L,I)}for(let b of t.wheels)b.attached&&this.rim(t,b,(R,U,T,C)=>v(R,U,T,C,C,1));if(!M)return;let w=d-x[0],A=y-x[1],S=E-x[2];for(let b of s.core){let R=b*3,U=e.soft.x[R]-e.pos[0],T=e.soft.x[R+1]-e.pos[1],C=e.soft.x[R+2]-e.pos[2];a[R]+=p+A*C-S*T,a[R+1]+=_+S*U-w*C,a[R+2]+=g+w*T-A*U}}cabBox(t){let e=t.cb||(t.cb={m:t.soft.T.core.reduce((r,o)=>r+t.soft.T.m[o],0)}),n=gl;e.x0=e.y0=e.z0=9,e.x1=e.y1=e.z1=-9;let s=t.soft.T.rest;for(let r of t.soft.T.core)if(!(t.soft.deg[r]<6)){t.local(r,n);for(let o=0;o<3;o++){let a=s[r*3+o],c=o===1||a-t.com[o]>0;n[o]=vx(n[o],a-(c?.6:.1),a+(c?.1:.6))}n[0]<e.x0&&(e.x0=n[0]),n[0]>e.x1&&(e.x1=n[0]),n[1]<e.y0&&(e.y0=n[1]),n[1]>e.y1&&(e.y1=n[1]),n[2]<e.z0&&(e.z0=n[2]),n[2]>e.z1&&(e.z1=n[2])}return e.r=Math.hypot(Math.max(e.x1,-e.x0),Math.max(e.z1-t.com[2],t.com[2]-e.z0))+.1,e}rim(t,e,n){let s=t.soft.T.B.hub[e.i]*3,r=t.soft.x,o=t.R,a=t.spec.wr*.94;for(let[c,l]of bx)n(r[s]+(o[2]*c+o[1]*l)*a,r[s+1]+(o[5]*c+o[4]*l)*a,r[s+2]+(o[8]*c+o[7]*l)*a,s)}tyres(t){let e=t.near;if(!e.boxes.length&&!e.cyls.length&&!e.spheres.length)return;let n=t.soft.x,s=t.soft.v;for(let r of t.wheels)r.attached&&this.rim(t,r,(o,a,c,l)=>{if(!Po(this.map,e,o,a,c,Co)||Co.n[1]>.5)return;let h=Co.n,f=s[l]*h[0]+s[l+1]*h[1]+s[l+2]*h[2],u=Math.max(0,-f),m=Math.min(Co.d,.05)*.6;if(u){let p=Math.min(.3*u,1),_=s[l]-f*h[0],g=s[l+2]-f*h[2],d=Math.hypot(_,g)+1e-6,y=Math.min(1,p/d);s[l]+=h[0]*u-_*y,s[l+1]+=h[1]*u,s[l+2]+=h[2]*u-g*y}n[l]+=h[0]*m,n[l+1]+=h[1]*m,n[l+2]+=h[2]*m})}cross(t,e,n,s){let r=t.soft.T,o=e.soft.T,a=t.soft.x,c=e.soft.x,l=t.soft.v,h=e.soft.v,f=(d,y)=>{let E=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let x=0;x<y*3;x+=3)for(let M=0;M<3;M++){let v=d[x+M];v<E[M]&&(E[M]=v),v>E[M+3]&&(E[M+3]=v)}return E},u=f(a,r.n),m=f(c,o.n),p=[0,1,2].map(d=>Math.max(u[d],m[d])-.12),_=[0,1,2].map(d=>Math.min(u[d+3],m[d+3])+.12);if(p[0]>_[0]||p[1]>_[1]||p[2]>_[2])return;let g=[];for(let d=0;d<r.ns;d++){let y=r.sa[d]*3,E=r.sb[d]*3,x=r.sw[d],M=1-x,v=a[y]*x+a[E]*M,w=a[y+1]*x+a[E+1]*M,A=a[y+2]*x+a[E+2]*M;v>p[0]&&v<_[0]&&w>p[1]&&w<_[1]&&A>p[2]&&A<_[2]&&g.push(d,v,w,A,l[y]*x+l[E]*M,l[y+1]*x+l[E+1]*M,l[y+2]*x+l[E+2]*M)}if(g.length)for(let d of o.tris){let y=d[0]*3,E=d[1]*3,x=d[2]*3,M=c[y],v=c[y+1],w=c[y+2],A=c[E]-M,S=c[E+1]-v,b=c[E+2]-w,R=c[x]-M,U=c[x+1]-v,T=c[x+2]-w;if(Math.max(M,M+A,M+R)<p[0]||Math.min(M,M+A,M+R)>_[0]||Math.max(w,w+b,w+T)<p[2]||Math.min(w,w+b,w+T)>_[2]||Math.max(v,v+S,v+U)<p[1])continue;let C=S*T-b*U,L=b*R-A*T,I=A*U-S*R,z=C*C+L*L+I*I;if(z<1e-6)continue;let N=1/Math.sqrt(z);C*=N,L*=N,I*=N;let B=(h[y]+h[E]+h[x])/3,G=(h[y+1]+h[E+1]+h[x+1])/3,J=(h[y+2]+h[E+2]+h[x+2])/3;for(let ft=0;ft<g.length;ft+=7){let pt=g[ft+1]-M,Q=g[ft+2]-v,ot=g[ft+3]-w,gt=pt*C+Q*L+ot*I;if(gt>.14||gt<-.4)continue;let xt=-((g[ft+4]-B)*C+(g[ft+5]-G)*L+(g[ft+6]-J)*I);if(gt>xt*n+.01||gt<-(.05+Math.max(0,xt)*n*1.8))continue;let wt=Q*I-ot*L,Mt=ot*C-pt*I,$=pt*L-Q*C,K=-(wt*A+Mt*S+$*b)*N,mt=(wt*R+Mt*U+$*T)*N,Ct=1-K-mt;if(K<-.04||mt<-.04||Ct<-.04)continue;let H=Math.hypot(g[ft+4]-B,g[ft+6]-J),qt=H>3&&Math.abs(g[ft+5]-G)<H*.6?.25:1,Et=1/Math.hypot(C,L*qt,I);Et>3||s.push({A:t,B:e,i:g[ft],t:d,b:[Ct,mt,K],n:[C*Et,L*qt*Et,I*Et]})}}}touch(t,e){for(let n of t){let{A:s,B:r,i:o,t:a,b:c,n:l}=n,h=s.soft.T,f=r.soft.T,u=s.soft.x,m=s.soft.v,p=r.soft.x,_=r.soft.v,g=h.sa[o],d=h.sb[o],y=g*3,E=d*3,x=h.sw[o],M=1-x,v=0,w=0,A=[0,0,0];for(let T=0;T<3;T++){let C=u[y+T]*x+u[E+T]*M,L=m[y+T]*x+m[E+T]*M;for(let I=0;I<3;I++)C-=p[a[I]*3+T]*c[I],L-=_[a[I]*3+T]*c[I];v+=C*l[T],A[T]=L,w+=L*l[T]}if((v>0||w>0)&&v>0)continue;let S=h.im[g]*x,b=g===d?0:h.im[d]*M,R=S*x+b*M;for(let T=0;T<3;T++)R+=f.im[a[T]]*c[T]*c[T];if(R=1/R,s.contactsN++,r.contactsN++,w<0){let T=Math.hypot(A[0]-w*l[0],A[1]-w*l[1],A[2]-w*l[2])+1e-9,C=-w*R,L=Math.min(.35*C,T*R)/T;for(let I=0;I<3;I++){let z=C*l[I]-(A[I]-w*l[I])*L;m[y+I]+=z*S,b&&(m[E+I]+=z*b);for(let N=0;N<3;N++)_[a[N]*3+I]-=z*f.im[a[N]]*c[N]}if(w<-.6&&(!s.hit||-w>s.hit.vn)){let I=[u[y],u[y+1],u[y+2]];s.hit={vn:-w,vt:T,kind:"car",p:I,n:l,other:r},(!r.hit||-w>r.hit.vn)&&(r.hit={vn:-w,vt:T,kind:"car",p:I,n:[-l[0],-l[1],-l[2]],other:s})}}let U=Math.min(-v*.08,.001)*R;for(let T=0;T<3;T++){u[y+T]+=l[T]*U*S,b&&(u[E+T]+=l[T]*U*b);for(let C=0;C<3;C++)p[a[C]*3+T]-=l[T]*U*f.im[a[C]]*c[C]}}}pillars(t){for(let e of this.balls(t))for(let n of t.near.cyls){if(e.p[1]>n.y0+n.h+.2)continue;let s=e.p[0]-n.x,r=e.p[2]-n.z,o=Math.hypot(s,r)+1e-6,a=e.r*.85+n.r-o;if(a<=0)continue;let c=s/o,l=r/o,h=e.v[0]*c+e.v[2]*l,f=Math.max(0,Math.min(1,a*6)-h);for(let u of e.idx)t.soft.v[u*3]+=c*f,t.soft.v[u*3+2]+=l*f}}balls(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=(c,l)=>{let h=[0,0,0,0,0,0],f=0;for(let u of c){let m=e.m[u];f+=m;for(let p=0;p<3;p++)h[p]+=m*n[u*3+p],h[p+3]+=m*s[u*3+p]}return{idx:c,r:l,m:f,p:h.slice(0,3).map(u=>u/f),v:h.slice(3).map(u=>u/f)}},o=e.B.cab,a=c=>[...o.floor[c],...o.floor[c+1],o.belt[0][c],o.belt[1][c],o.belt[0][c+1],o.belt[1][c+1]];return[...t.spec.engine==="ev"?[]:[r(e.B.eng,.27)],r(a(0),.5),r(a(2),.5)]}cores(t,e){let n=s=>this.balls(s);for(let s of n(t))for(let r of n(e)){let o=s.p.map((m,p)=>m-r.p[p]),a=Math.hypot(...o),c=s.r+r.r-a;if(c<=0||a<1e-6)continue;let l=(()=>{let m=[o[0],o[1]*.15,o[2]],p=Math.hypot(...m)+1e-9;return m.map(_=>_/p)})(),h=l.reduce((m,p,_)=>m+p*(s.v[_]-r.v[_]),0),f=1/s.m+1/r.m,u=Math.max(0,Math.min(1,c*4)-h)/f;for(let m of s.idx)for(let p=0;p<3;p++)t.soft.v[m*3+p]+=l[p]*u/s.m;for(let m of r.idx)for(let p=0;p<3;p++)e.soft.v[m*3+p]-=l[p]*u/r.m}}};function Lo(i,t,e,n=2.8,s=null){let r=i.map,o=(a,c)=>{let l=i.nearOf([a,0,c],n+1),h=r.height(a,c);for(let f of l.cyls)if(Math.hypot(a-f.x,c-f.z)<f.r+n)return!1;for(let f of l.spheres)if(Math.hypot(a-f.x,c-f.z)<f.r+n)return!1;for(let f of l.boxes){let u=a-f.x,m=c-f.z,p=Math.max(0,Math.abs(u*f.c-m*f.s)-f.hx),_=Math.max(0,Math.abs(u*f.s+m*f.c)-f.hz);if(Math.hypot(p,_)<n&&f.y-f.hy<h+2)return!1}for(let f of i.cars)if(f!==s&&Math.hypot(f.pos[0]-a,f.pos[2]-c)<n+2.8)return!1;return Math.abs(a)<r.hx-n&&Math.abs(c)<r.hz-n};for(let a=0;a<40;a+=1)for(let c=0;c<Math.max(1,a*5);c++){let l=c/Math.max(1,a*5)*Math.PI*2,h=t+Math.sin(l)*a,f=e+Math.cos(l)*a;if(o(h,f))return[h,f]}return[r.spawn.x,r.spawn.z]}var Bs=Math.random,Hs=(i,t,e)=>i<t?t:i>e?e:i,xl=class{constructor(t,e){this.tr=t,this.v=e,this.path=[],this.s=0,this.i=0,this.speed=0,this.crashed=!1,this.calm=0,this.stuck=0,this.lock=null}start(t,e){this.path=t,this.node=e,this.i=0,this.s=0,this.crashed=!1,this.speed=this.tr.cfg.speed*.8;let n=this.v;n.repair(),n.sleep=!1,n.parked=!1,n.rail=!0,this.pose(0)}point(t,e=[0,0,0,0]){let n=this.i,s=this.s+t,r=this.path;for(;n<r.length-2;){let h=Math.hypot(r[n+1][0]-r[n][0],r[n+1][1]-r[n][1]);if(s<=h)break;s-=h,n++}let o=r[n],a=r[n+1]||o,c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.min(1,s/c);return e[0]=o[0]+(a[0]-o[0])*l,e[1]=o[1]+(a[1]-o[1])*l,e[2]=(a[0]-o[0])/c,e[3]=(a[1]-o[1])/c,e}advance(t){this.s+=t;let e=this.path;for(;this.i<e.length-2;){let n=Math.hypot(e[this.i+1][0]-e[this.i][0],e[this.i+1][1]-e[this.i][1]);if(this.s<n)break;this.s-=n,this.i++}e.length-this.i<14&&this.tr.extend(this),this.i>40&&(e.splice(0,30),this.i-=30)}pose(t){let e=this.v,n=this.tr.map,s=this.point(e.spec.wb/2),r=s[0],o=s[1],a=this.point(0),c=n.height(a[0],a[1]),l=n.height(r,o),h=r-a[0],f=l-c,u=o-a[1],m=Math.hypot(h,f,u)||1;h/=m,f/=m,u/=m;let p=n.normal(a[0],a[1],[0,1,0]),_=p[1]*u-p[2]*f,g=p[2]*h-p[0]*u,d=p[0]*f-p[1]*h,y=Math.hypot(_,g,d)||1;_/=y,g/=y,d/=y;let E=f*d-u*g,x=u*_-h*d,M=h*g-f*_,v=Math.atan2(h,u),w=1+_+x+u;if(w>.1){let b=Math.sqrt(w)*2;e.q=[(M-f)/b,(h-d)/b,(g-E)/b,b/4]}else e.q=[0,Math.sin(v/2),0,Math.cos(v/2)];e.updR();let A=e.com;e.pos=[a[0]+E*A[1],c+x*A[1]+.01,a[1]+M*A[1]],e.v=[h*this.speed,f*this.speed,u*this.speed];let S=t?Hs((v-(this.yaw??v)+Math.PI*3)%(Math.PI*2)-Math.PI,-.1,.1)/t:0;this.yaw=v,e.w=[0,S,0];for(let b of e.wheels)b.omega=this.speed/e.spec.wr,b.spin+=b.omega*t,b.comp=0,b.steer=b.i<2?Hs(S*e.spec.wb/Math.max(3,this.speed),-.5,.5):0,b.contact=!0,b.slip=0}target(){let t=this.v,e=this.tr,n=e.cfg.speed*(this.k||1),s=this.point(0).slice(),r=this.point(9),o=1-(s[2]*r[2]+s[3]*r[3]);n=Math.min(n,4.5+9*Math.max(0,1-o*1.5));let a=t.pos[0],c=t.pos[2];for(let l of e.world.cars){if(l===t)continue;let h=l.pos[0]-a,f=l.pos[2]-c;if(Math.abs(h)>30||Math.abs(f)>30)continue;let u=this.point(Math.hypot(h,f)),m=Math.hypot(l.pos[0]-u[0],l.pos[2]-u[1]),p=h*s[2]+f*s[3];if(p>0&&m<2.1&&Math.abs(l.pos[1]-t.pos[1])<4){let _=p-5.4,g=Math.max(0,l.v[0]*s[2]+l.v[2]*s[3]);n=Math.min(n,_<.5?0:g+_*.8)}}return e.cfg.kind==="grid"&&(n=Math.min(n,e.gate(this))),n}step(t){let e=this.v,n=this.tr,s=n.player;if(this.crashed){e.input.throttle=0,e.input.brake=0,e.input.hand=0,e.parked=!0,this.dead+=t,this.dead>14&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])>110&&n.spawn(this);return}if(this.think=(this.think||0)-t,this.think<=0){this.think=.1,this.goal=this.target();let m=!1;for(let p of n.world.cars)p!==e&&!p.rail&&(!p.sleep||Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<6)&&Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<8+p.speed*.25&&(m=!0);this.near=m,this.goal<.5&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])<14&&(this.stuck+=.1,this.stuck>3&&(this.stuck=-4,n.world.events.push({type:"horn",pos:[...e.pos]})))}if(e.rail){this.speed+=Hs(this.goal-this.speed,-7*t,2.6*t),this.speed<0&&(this.speed=0),this.advance(this.speed*t),this.pose(t),this.near&&(e.rail=!1,e.sleep=!1,e.sync(),e.rpm=1800,e.gear=2,this.calm=0);return}if(e.maxHit>.03||e.brokenCount||e.bumped){this.crashed=!0,this.dead=0,e.bumped=!1,this.lock&&(this.lock.by=null,this.lock=null);return}let r=this.point(0),o=e.pos[0]-r[0],a=e.pos[2]-r[1],c=o*r[2]+a*r[3];c>0&&this.advance(c);let l=Math.hypot(o-r[2]*c,a-r[3]*c),h=this.point(4+e.speed*.4),f=e.toLocal(h[0],e.pos[1],h[1],[0,0,0]);e.input.steer=Hs(Math.atan2(f[0],f[2])*2.2,-1,1);let u=this.goal-e.fwd;e.input.throttle=u>.3?Hs(u*.25,0,.6):0,e.input.brake=u<-.8&&e.fwd>.7?Hs(-u*.3,0,1):0,this.goal<.3?(e.input.throttle=0,e.input.hand=e.fwd<1?1:0):e.input.hand=0,this.speed=Math.max(0,e.fwd),this.near?this.calm=0:this.calm+=t,this.calm>1&&l<.6&&e.R[4]>.8?(e.rail=!0,e.input.steer=e.input.throttle=e.input.brake=e.input.hand=0):l>6&&this.calm>3&&(this.crashed=!0,this.dead=0)}},Do=class{constructor(t,e,n=1){this.world=t,this.map=t.map,this.cfg=t.map.traffic,this.player=e,this.locks={},this.drivers=[];let s=Math.max(2,Math.round(this.cfg.count*n));if(this.byCar=new Map,this.cfg.kind==="loop"){let r=this.cfg.pts,o=r.length;this.lanes=[1,-1].map(a=>{let c=[];for(let l=0;l<o;l++){let h=r[(l-1+o)%o],f=r[(l+1)%o],u=r[l],m=Math.hypot(f[0]-h[0],f[2]-h[2]),p=(f[0]-h[0])/m,_=(f[2]-h[2])/m;c.push([u[0]-a*_*this.cfg.lane,u[2]+a*p*this.cfg.lane])}return a>0?c:c.reverse()})}for(let r=0;r<s;r++){let o=Hn(this.cfg.models[r%this.cfg.models.length]),a=new Si(o);a.color=mr[(r*5+3)%mr.length],a.isTraffic=!0;let c=new xl(this,a);c.k=.85+r%4*.08,this.drivers.push(c),this.byCar.set(a,c),t.add(a),c.index=r,this.spawn(c,!0)}t.traffic=this}spawn(t,e){let n=this.player;t.lock&&(t.lock.by=null,t.lock=null);for(let s=0;s<40;s++){let r,o=null;if(this.cfg.kind==="loop"){let l=t.index%2,h=this.lanes[l],f=Math.floor(e&&s===0?(t.index+.5)/this.drivers.length*h.length:Bs()*h.length);t.lane=h,t.at=f,r=[];for(let u=0;u<30;u++)r.push(h[(f+u)%h.length]);t.at=f+30}else{let l=this.cfg.nodes,h=Math.floor(Bs()*6),f=Math.floor(Bs()*6),u=[[1,0],[-1,0],[0,1],[0,-1]].filter(([_,g])=>l[h+_]!==void 0&&l[f+g]!==void 0),[m,p]=u[Math.floor(Bs()*u.length)];r=this.seg(h,f,m,p,.2+Bs()*.4),o={i:h+m,j:f+p,a:m,b:p}}let[a,c]=r[0];if(!(n&&Math.hypot(n.pos[0]-a,n.pos[2]-c)<(e?22:90))&&!this.world.cars.some(l=>l!==t.v&&Math.hypot(l.pos[0]-a,l.pos[2]-c)<11)){t.start(r,o);return}}t.crashed=!0,t.dead=0}seg(t,e,n,s,r=0){let o=this.cfg.nodes,a=this.cfg.lane,c=o[t]-s*a+n*11,l=o[e]+n*a+s*11,h=o[t+n]-s*a-n*11,f=o[e+s]+n*a-s*11,u=[];for(let m=r;m<1.0001;m+=1/24)u.push([c+(h-c)*m,l+(f-l)*m]);return u}extend(t){if(this.cfg.kind==="loop"){for(let p=0;p<20;p++)t.path.push(t.lane[(t.at+p)%t.lane.length]);t.at+=20;return}let e=this.cfg.nodes,{i:n,j:s,a:r,b:o}=t.node,a=[[r,o],[o,-r],[-o,r],[r,o]].filter(([p,_])=>e[n+p]!==void 0&&e[s+_]!==void 0),[c,l]=a[Math.floor(Bs()*a.length)],h=this.seg(n,s,c,l),f=t.path[t.path.length-1],u=h[0],m=c===r&&l===o?[(f[0]+u[0])/2,(f[1]+u[1])/2]:[r?u[0]:f[0],r?f[1]:u[1]];t.cross={key:n+","+s,x:e[n],z:e[s],in:f};for(let p=1;p<9;p++){let _=p/9,g=1-_;t.path.push([g*g*f[0]+2*g*_*m[0]+_*_*u[0],g*g*f[1]+2*g*_*m[1]+_*_*u[1]])}t.path.push(...h),t.node={i:n+c,j:s+l,a:c,b:l}}gate(t){let e=t.v,n=t.cross;if(t.lock)if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15&&t.lock.in!==n?.in)t.lock.by=null,t.lock=null;else if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15.5&&t.passed)t.lock.by=null,t.lock=null,t.passed=!1,t.cross=null;else return Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)<10&&(t.passed=!0),99;if(!n||t.cross!==n)return 99;let s=Math.hypot(e.pos[0]-n.in[0],e.pos[2]-n.in[1]);if(s>22)return 99;let r=this.locks[n.key]||(this.locks[n.key]={by:null});return!r.by||r.by.crashed?(r.by=t,r.x=n.x,r.z=n.z,r.in=n.in,t.lock=r,t.passed=!1,99):s<3?0:s*.5}step(t){for(let e of this.drivers)e.step(t)}};var te=(i,t,e)=>i+(t-i)*e,Uo=(i,t,e)=>Math.min(e,Math.max(t,i)),_n={black:[.035,.037,.04],seam:[.01,.01,.012],dark:[.09,.093,.1],chrome:[.82,.84,.86],floor:[.05,.05,.055],seat:[.16,.05,.05],metal:[.34,.35,.37],tan:[.3,.26,.2],white:[.9,.9,.88],amber:[.95,.42,.05],bronze:[.42,.28,.12],skin:[.98,.66,.04],driver:[.04,.2,.62]},_l=class{constructor(){this.p=[],this.i=[],this.c=[],this.uv=[]}v(t,e,n=0,s=0){return this.p.push(t[0],t[1],t[2]),this.c.push(e[0],e[1],e[2]),this.uv.push(n,s),this.p.length/3-1}};function Ei(i){let t=Gn(i),[e,n,,s]=i.cab;if(i.bricks)return{x:.36,y:i.gc+.62,z:.3,eye:[.36,i.gc+.9,-.02]};let r=(t.hw-.12)*.45,o=t.shoulder(e)-.02,a=te(e,s,.52),c=Math.max(a-.02,Math.min(e-.98,Math.max(a+.02,n-.75))),l=Math.max(e-.62,c+.4),h=Math.max(e-.49,l+.11);return{x:r,y:o,z:l,dz:h,eye:[r,Math.min(t.H-.15,o+.27),c]}}function Pu(){let i=[],t=[],e=[],n=(r,o)=>{let a=i.length/3;i.push(...r.attributes.position.array);for(let c=0;c<r.attributes.position.count;c++)t.push(...o);for(let c of r.index.array)e.push(c+a)};n(new qi(.17,.016,14,64),_n.black),n(new qi(.17,.0185,8,4,.35).rotateZ(Math.PI/2-.175),_n.white),n(new Ze(.046,.056,.035,40).rotateX(Math.PI/2),_n.dark);for(let r of[0,Math.PI,-Math.PI/2])n(new Pn(.13,.026,.014).translate(.1,0,0).rotateZ(r),_n.dark);let s=new ie;return s.setAttribute("position",new Wt(i,3)),s.setAttribute("color",new Wt(t,3)),s.setIndex(e),s.computeVertexNormals(),s}function Lu(i){let t=Gn(i),e={},n=new Set(i.feats),[s,r,o,a]=i.cab,c=t.H,l=i.wr,h=(F,V)=>{var j;return(j=e[F]||(e[F]={}))[V]||(j[V]=new _l)},f=(F,V,j,tt)=>{let et=new Map,ct=F.length,yt=V.length;for(let k=0;k<ct-1;k++)for(let rt=0;rt<yt-1;rt++){let q=tt((F[k]+F[k+1])/2,(V[rt]+V[rt+1])/2,k,rt);if(!q)continue;let nt=h(q[0],q[1]),ut=q[0]+q[1]+(q[2]||""),lt=(ee,ve)=>{let Ke=ut+ee+"_"+ve,Oe=et.get(Ke);return Oe===void 0&&(Oe=nt.v(j(F[ee],V[ve],ee,ve),_n[q[2]]||[1,1,1],ee/(ct-1),ve/(yt-1)),et.set(Ke,Oe)),Oe},Tt=lt(k,rt),Ut=lt(k+1,rt),Ht=lt(k+1,rt+1),Ft=lt(k,rt+1);nt.i.push(Tt,Ut,Ht,Tt,Ht,Ft)}},u=(F,V,j,tt,et,ct,yt,k,rt,q=0,nt=1)=>{let ut=h(F,V),lt=_n[j]||[1,1,1],Tt=Math.cos(q),Ut=Math.sin(q);for(let Ht=0;Ht<3;Ht++)for(let Ft of[-1,1]){let ee=(Ht+1)%3,ve=(Ht+2)%3,Ke=[yt/2,k/2,rt/2],Oe=[],xe=nt;for(let sn=0;sn<=xe;sn++)for(let un=0;un<=xe;un++){let Ge=[0,0,0];Ge[Ht]=Ft*Ke[Ht],Ge[ee]=te(-Ke[ee],Ke[ee],sn/xe),Ge[ve]=te(-Ke[ve],Ke[ve],un/xe),Oe.push(ut.v([tt+Ge[0],et+Ge[1]*Tt-Ge[2]*Ut,ct+Ge[1]*Ut+Ge[2]*Tt],lt))}for(let sn=0;sn<xe;sn++)for(let un=0;un<xe;un++){let Ge=Oe[sn*(xe+1)+un],Ci=Oe[(sn+1)*(xe+1)+un],Ii=Oe[(sn+1)*(xe+1)+un+1],Pi=Oe[sn*(xe+1)+un+1];Ft>0?ut.i.push(Ge,Ci,Ii,Ge,Ii,Pi):ut.i.push(Ge,Ii,Ci,Ge,Pi,Ii)}}},m=(F,V,j,tt,et)=>{let ct=h(F,"trim"),yt=[tt[0]-j[0],tt[1]-j[1],tt[2]-j[2]],k=Math.hypot(...yt),rt=yt.map(Ft=>Ft/k),q=Math.abs(rt[1])>.9?[1,0,0]:[0,1,0],nt=[rt[1]*q[2]-rt[2]*q[1],rt[2]*q[0]-rt[0]*q[2],rt[0]*q[1]-rt[1]*q[0]],ut=Math.hypot(...nt),lt=nt.map(Ft=>Ft/ut),Tt=[rt[1]*lt[2]-rt[2]*lt[1],rt[2]*lt[0]-rt[0]*lt[2],rt[0]*lt[1]-rt[1]*lt[0]],Ut=Math.max(1,Math.round(k/.35)),Ht=[];for(let Ft=0;Ft<=Ut;Ft++)for(let ee=0;ee<6;ee++){let ve=ee/6*Math.PI*2,Ke=Math.cos(ve)*et,Oe=Math.sin(ve)*et;Ht.push(ct.v([0,1,2].map(xe=>j[xe]+yt[xe]*Ft/Ut+lt[xe]*Ke+Tt[xe]*Oe),_n[V]))}for(let Ft=0;Ft<Ut;Ft++)for(let ee=0;ee<6;ee++){let ve=Ht[Ft*6+ee],Ke=Ht[Ft*6+(ee+1)%6],Oe=Ht[Ft*6+6+(ee+1)%6],xe=Ht[Ft*6+6+ee];ct.i.push(ve,Ke,Oe,ve,Oe,xe)}},p=()=>{let F=[];for(let V in e)for(let j in e[V]){let tt=e[V][j],et=new ie;et.setAttribute("position",new Wt(tt.p,3)),j==="trim"&&et.setAttribute("color",new Wt(tt.c,3)),j==="glass"&&et.setAttribute("uv",new Wt(tt.uv,2)),et.setIndex(tt.i),et.computeVertexNormals(),F.push({part:V,mat:j,geo:et})}return F};if(i.bricks){let F=i.gc+.1,V=t.hw-i.ww-.16;u("shell","trim","dark",0,F,0,V*2,.06,t.L-.5,0,6);for(let j of[-1,1])u("shell","trim","metal",j*V*.8,F+.08,0,.09,.12,t.L-.6,0,6),u("shell","trim","black",j*.36,F+.16,-.1,.42,.14,.46),u("shell","trim","black",j*.36,F+.4,-.36,.42,.44,.1,.15);for(let j of[t.zAF,t.zAR])m("shell","metal",[-t.hw+.2,i.wr,j],[t.hw-.2,i.wr,j],.04);u("engine","trim","metal",0,F+.25,t.zAF+.1,.5,.34,.6),u("engine","trim","amber",0,F+.45,t.zAF+.1,.36,.06,.46),u("shell","trim","driver",.36,F+.42,-.2,.32,.36,.22,0,1);for(let j of[-1,1])m("shell","driver",[.36+j*.17,F+.52,-.18],[.36+j*.12,F+.42,.16],.05);{let j=h("shell","trim"),tt=(ct,yt)=>Array.from({length:17},(k,rt)=>j.v([.36+Math.cos(rt/8*Math.PI)*yt,F+ct,-.2+Math.sin(rt/8*Math.PI)*yt],_n.skin)),et=[tt(.61,.05),tt(.63,.13),tt(.83,.13),tt(.86,.1),tt(.86,.06),tt(.9,.06),tt(.9,0)];for(let ct=0;ct<6;ct++)for(let yt=0;yt<16;yt++)j.i.push(et[ct][yt],et[ct+1][yt+1],et[ct][yt+1],et[ct][yt],et[ct+1][yt],et[ct+1][yt+1]);for(let ct of[-1,1])u("shell","trim","black",.36+ct*.045,F+.76,-.074,.024,.032,.012);for(let ct of[-1,0,1])u("shell","trim","black",.36+ct*.035,F+.69+Math.abs(ct)*.012,-.072,.036,.013,.012)}return p()}let _=l+(i.off>1?.09:.055),g=t.zAF,d=t.zAR,y=i.off>1?.05:.085,E=F=>{let V=i.gc+(n.has("skirt")?0:.03);for(let j of[g,d]){let tt=F-j;Math.abs(tt)<_&&(V=Math.max(V,l+Math.sqrt(_*_-tt*tt)))}return V},x=F=>i.gc+(F>0?.02:.06),M=(F,V,j)=>{let tt=0;F>.55&&(tt-=i.tumble*((F-.55)/.45)**1.8),F>.9&&(tt-=.022*((F-.9)/.1)**2);let et=Math.min(Math.abs(V-g),Math.abs(V-d));if(j){let ct=Uo((et-_)/.35,0,1);F<.3&&(tt-=y*(1-F/.3)**2*ct);let yt=Math.exp(-(((et-_*.8)/(_*.75))**2));tt+=i.flare*yt*Uo(1.25-F*1.3,0,1)}else F<.3&&(tt-=y*.9*(1-F/.3)**2);return tt-=.012*Math.exp(-(((F-.62)/.05)**2)),tt},v=F=>[...new Set(F.map(V=>+V.toFixed(4)))].sort((V,j)=>V-j),w=(F,V,j)=>Array.from({length:j+1},(tt,et)=>te(F,V,et/j)),A=[0,.1,.2,.3,.45,.57,.63,.7,.82,.92,.97,1],S=.007,b=g+_+.03,R=d-_-.03,U=s-.02,T=i.doors===4,C=T?te(s,a,.47):0,L=T?Math.max(d+_*.75,a+.05):Math.max(d+_+.04,(s+a)/2-.5),I=[g,d].flatMap(F=>w(-1,1,14).map(V=>F+_*Math.sin(V*Math.PI/2))),z=[b,R,U,L,...T?[C]:[]],N=v([...w(R,b,34),...I,...z.flatMap(F=>[F-S,F+S])].filter(F=>F>=R-S&&F<=b+S));for(let F of[1,-1]){let V=F>0?"L":"R";f(N,A,(et,ct)=>{let yt=E(et),k=t.shoulder(et),rt=t.halfW(et)+M(ct,et,!0);return[F*rt,te(yt,k,ct),et]},(et,ct)=>{let yt=z.some(q=>Math.abs(et-q)<S*.9),k=ct<.1;if(yt&&!k)return["shell","trim","seam"];if(k)return["shell","trim","black"];if(et>b)return["bumperF","paint"];if(et<R)return["bumperR","paint"];let rt=Math.min(Math.abs(et-g),Math.abs(et-d));return n.has("cladding")&&rt<_*.99&&ct<.2?[et>0?"fender"+V:"shell","trim","black"]:et>U?["fender"+V,"paint"]:et>L?["door"+V,"paint"]:["shell","paint"]});for(let et of[g,d])f(w(0,Math.PI,10),[0,1],(ct,yt)=>{let k=et-_*Math.cos(ct),rt=l+_*Math.sin(ct);return[F*(t.halfW(k)+M(0,k,!0)-yt*(i.ww+.12)),Math.max(rt,E(k)-.001),k]},()=>["shell","trim","black"]);for(let et of T?[C+.14,L+.16]:[L+.16]){let ct=t.shoulder(et)-.13;u("door"+V,"trim",n.has("chrome")?"chrome":"black",F*(t.halfW(et)+M(.82,et,!0)+.008),ct,et,.03,.028,.16)}let j=s-.24,tt=t.shoulder(j)+.1;u("door"+V,"paint","",F*(t.hw+.05),tt,j,.17,.11,.09,0,2),u("door"+V,"trim","black",F*(t.hw-.06),tt-.04,j,.12,.03,.05)}let B=F=>{let V=Math.sign(F),j=Math.abs(F);if(j<=t.wf)return[F,t.frontZ(F),0,1];let tt=Math.min(1,(j-t.wf)/t.rF)*Math.PI/2;return[V*(t.wf+t.rF*Math.sin(tt)),t.zcF+t.rF*Math.cos(tt),V*Math.sin(tt),Math.cos(tt)]},G=F=>{let V=Math.sign(F),j=Math.abs(F);if(j<=t.wr)return[F,t.rearZ(F),0,-1];let tt=Math.min(1,(j-t.wr)/t.rR)*Math.PI/2;return[V*(t.wr+t.rR*Math.sin(tt)),t.zcR-t.rR*Math.cos(tt),V*Math.sin(tt),-Math.cos(tt)]},J=(F,V,j,tt=0)=>{let[et,ct,yt,k]=F,rt=M(V,ct,!1)+tt,q=t.shoulder(ct),nt=te(x(j?1:-1),E(ct),0);return[et+yt*rt,te(nt,q,V),ct+k*rt]},ft=F=>{let V=F?t.wf:t.wr,j=F?t.rF:t.rR,tt=F?B:G,et=F?t.zcF:t.zcR,ct=F?b:R,yt=i.feats.includes("bed")?.9:.8,k=[];for(let ut of[-1,1]){let lt=[],Tt=Math.max(1,Math.ceil(Math.abs(et-ct)/.14));if(Math.abs(et-ct)>.02&&(F?et>ct:et<ct))for(let Ut=0;Ut<Tt;Ut++){let Ht=te(ct,et,Ut/Tt);lt.push([ut*t.halfW(Ht),Ht,ut,0,ut*9])}for(let Ut=0;Ut<=6;Ut++){let Ht=ut*(V+j*(1-Ut/6));lt.push([...tt(Ht),Ht])}k.push(lt)}let rt=v([...w(-V,V,14),...F?[]:[-V*yt-S,-V*yt+S,V*yt-S,V*yt+S]]).filter(ut=>Math.abs(ut)<V-.01).map(ut=>[...tt(ut),ut]),q=[...k[0],...rt,...k[1].reverse()],nt=F?A:v([...A,.45-.006,.45+.006]);f(w(0,q.length-1,q.length-1),nt,(ut,lt)=>J(q[Math.round(ut)],lt,F),(ut,lt)=>{let Tt=q[Math.floor(ut)],Ut=(Tt[4]+(q[Math.ceil(ut)]||Tt)[4])/2;if(lt<.1)return[F?"bumperF":"bumperR","trim","black"];if(F)return["bumperF","paint"];let Ht=Math.abs(Ut)<V*yt;return Ht&&Math.abs(lt-.45)<.006?["shell","trim","seam"]:lt>.45&&Math.abs(Math.abs(Ut)-V*yt)<S?["shell","trim","seam"]:[lt>.45&&Ht?"trunk":"bumperR","paint"]})};ft(!0),ft(!1);let pt=(F,V,j,tt,et,ct,yt,k,rt=.008,q=6,nt=2)=>f(w(V,j,q),w(tt,et,nt),(ut,lt)=>J((F?B:G)(ut),lt,F,rt),()=>[ct,yt,k]),Q=F=>t.halfW(F)+M(1,F,!1),ot=n.has("scoop")?.02:.012,gt=(F,V)=>{let j=F>s?Uo((t.zF-F)/.25,0,1):Uo((F-t.zR)/.2,0,1);return t.shoulder(F)+i.crown*(1-V**4)*(.25+.75*j)+(Math.abs(V)<.42&&F>s?ot*j:0)},xt=.8,wt=v([...w(-1,1,12),-xt-.008,-xt+.008,xt-.008,xt+.008,-.42,-.36,.36,.42]),Mt=F=>{let V=F?s-.05:a+.05,j=v([...w(0,1,F?9:5),.03,.045,.94,.95]),tt=F?B:G,et=F?t.wf:t.wr,ct=F?t.rF:t.rR,yt=!F&&n.has("bed"),k=(rt,q)=>{let nt=tt(rt*(et+0)),ut=M(1,nt[1],!1),lt=nt[1]+nt[3]*ut,Tt=te(V,lt,q);return[rt*te(Q(Tt),Q(Tt),1),Tt]};if(!yt)f(wt,j,(rt,q)=>{let[nt,ut]=k(rt,q);return[nt,gt(ut,rt),ut]},(rt,q)=>{let nt=F?"hood":"trunk";if(q<.03)return["shell","trim","black"];if(q<.045)return["shell","trim","seam"];let ut=Math.abs(rt)<xt-.008,lt=Math.abs(Math.abs(rt)-xt)<.0085;return q>.95?[F?"bumperF":"trunk","paint"]:q>.94?["shell","trim","seam"]:lt?["shell","trim","seam"]:ut?[nt,"paint"]:[F?rt>0?"fenderL":"fenderR":"shell","paint"]});else{let rt=[-1,-.88,-.87,-.5,0,.5,.87,.88,1],q=[0,.03,.035,.25,.5,.75,.95,.955,1],nt=Math.max(l+.28,i.gc+.42);f(rt,q,(ut,lt)=>{let[Tt,Ut]=k(ut,lt),Ht=Math.abs(ut)<.875&&lt>.032&&lt<.953;return[Tt,Ht?nt:t.shoulder(Ut)+.012,Ut]},(ut,lt)=>[lt>.955?"trunk":"shell",Math.abs(ut)<.88&&lt>.03&&lt<.955?"trim":"paint","dark"])}};if(Mt(!0),Mt(!1),n.has("stripes"))for(let F of[-.2,.2])f(w(F-.09,F+.09,2),w(.05,.93,8),(V,j)=>{let tt=B(V*t.wf),et=te(s-.05,tt[1]-.02,j);return[V*Q(et),gt(et,V)+.006,et]},()=>["hood","trim","white"]);let $=F=>Q(F)-.035,K=t.hw*i.roofW,mt=.1,Ct=c-.035,H=F=>t.shoulder(F)+.004,qt=(F,V)=>{let j=s-mt*F*F,tt=r-mt*.6*F*F;return[F*te($(j),K,V),te(gt(s-.02,F)-.005,Ct+.03*(1-F*F),V)+.025*Math.sin(V*Math.PI)*(1-F*F),te(j,tt,V)+.02*Math.sin(V*Math.PI)]},Et=(F,V)=>{let j=a+mt*.5*F*F,tt=o+mt*.4*F*F;return[F*te($(j),K,V),te(n.has("bed")?H(j):gt(a,F)-.005,Ct+.03*(1-F*F),V),te(j,tt,V)-.02*Math.sin(V*Math.PI)]},Lt=[-1,-.93,-.6,-.3,0,.3,.6,.93,1],_t=[0,.06,.28,.5,.72,.93,1];if(f(Lt,_t,qt,(F,V)=>Math.abs(F)<.93&&V>.06&&V<.93?["glassF","glass"]:Math.abs(F)>.93?["shell",i.open?"trim":"paint","black"]:["shell","trim","black"]),!i.open){f(Lt,_t,Et,(et,ct)=>Math.abs(et)<.9&&ct>.08&&ct<.93?["glassB","glass"]:["shell",Math.abs(et)>.93?"paint":"trim","black"]);let F=r-mt*.6,V=o+mt*.4;f([-1,-.75,-.4,0,.4,.75,1],w(0,1,8),(et,ct)=>{let yt=te(r-mt*.6*et*et,o+mt*.4*et*et,ct);return[et*(K+.012*Math.sin(ct*Math.PI)),Ct+.03*(1-et*et)+.022*Math.sin(ct*Math.PI),yt]},()=>["shell","paint"]);let j=T?.47:.62,tt=v([0,.045,.16,.3,j-.025,j+.025,.7,.8,.92,1]);for(let et of[1,-1])f(tt,[0,.07,.35,.65,.92,1],(ct,yt)=>{let k=te(s-mt,a+mt*.5,ct),rt=te(F,V,ct);return[et*(te($(k),K,yt)+.02*Math.sin(yt*Math.PI)),te(H(k)-.004,Ct+.022*Math.sin(ct*Math.PI),yt),te(k,rt,yt)]},(ct,yt)=>yt>.07&&yt<.92&&ct>.045&&ct<(n.has("bed")?.96:.9)&&Math.abs(ct-j)>.025?[et>0?"glassL":"glassR","glass"]:["shell",Math.abs(ct-j)<.026||yt<.07?"trim":"paint",yt<.07&&n.has("chrome")?"chrome":"black"])}let Dt=i.gc+.02,It=t.hw-.12,O=Math.min(It,t.hw-i.ww-.12);f(w(-1,1,4),w(t.zR+.18,t.zF-.2,12),(F,V)=>[F*O,Dt,V],()=>["shell","trim","floor"]);for(let F of[-1,1])f(w(t.zR+.2,t.zF-.22,12),[0,1],(V,j)=>[F*(V<s-.05&&V>a&&Math.abs(V-g)>_+.12&&Math.abs(V-d)>_+.12?t.hw-i.tumble-.1:O*.98),te(Dt,t.shoulder(V)-.07,j),V],()=>["shell","trim","floor"]);f(w(-1,1,4),[0,1],(F,V)=>[F*O,te(Dt,t.shoulder(s)-.04,V),s-.03],()=>["shell","trim","floor"]),f(w(-1,1,4),[0,1],(F,V)=>[F*O,te(Dt,t.shoulder(a)-.05,V),a+.02],()=>["shell","trim","floor"]);let P=Math.max(Dt+.28,t.shoulder(0)-.42),W=te(s,a,.52);for(let F of[-1,1])u("shell","trim","seat",F*It*.45,P,W+.12,.46,.16,.46),u("shell","trim","seat",F*It*.45,P+.32,W-.16,.44,.58,.12,.2);{let F=Ei(i).dz+.05,V=Math.max(F+.03,s-.17);u("shell","trim","dark",0,t.shoulder(s)-.1,(F+V)/2,It*1.75,.18,V-F)}{let F=Ei(i);m("shell","black",[F.x,F.y,F.z],[F.x,F.y-.05,F.z+.22],.025)}i.engine==="front"?(u("engine","trim","metal",0,Dt+.3,g+.12,.55,.42,.6,0,2),u("engine","trim",i.id==="zenith"?"chrome":"seat",0,Dt+.53,g+.12,.42,.06,.5),u("shell","trim","dark",0,Dt+.25,t.zF-.34,O*1.6,.34,.05)):i.engine==="mid"?u("engine","trim","metal",0,Dt+.32,d+.18,.6,.42,.62,0,2):u("shell","trim","dark",0,Dt+.3,g,O*1.6,.3,.6);let at=t.wf+t.rF*.72,ht=i.lights,dt=(F,V,j,tt)=>{for(let et of[-1,1]){pt(!0,et*F,et*V,j,tt,"bumperF","trim","black",.006,8,2);let ct=te(F,V,.07),yt=te(F,V,.93),k=tt-j;pt(!0,et*ct,et*yt,j+k*.14,tt-k*.14,"bumperF","lamp","",.011,8,2)}};if(ht==="slim")dt(t.wf*.55,at,.7,.86);else if(ht==="wide")dt(t.wf*.52,at,.6,.88);else if(ht==="square")dt(t.wf*.7,t.wf+t.rF*.5,.6,.88);else if(ht==="bar")pt(!0,-at,at,.8,.87,"bumperF","lamp","",.01,18,1),dt(t.wf*.75,at,.62,.75);else for(let F of[-1,1])for(let V of i.id==="zenith"||i.id==="orion"?[.62,.9]:[.82]){let j=B(F*t.wf*V),tt=.74,et=J(j,tt,!0,.012),ct=.085;for(let[yt,k,rt,q]of[["trim","chrome",ct*1.18,0],["lamp","",ct,.01]]){let nt=h("bumperF",yt),ut=_n[k]||[1,1,1],lt=nt.v([et[0],et[1],et[2]+.02+q],ut),Tt=-1;for(let Ut=0;Ut<=14;Ut++){let Ht=Ut/14*Math.PI*2,Ft=nt.v([et[0]+Math.cos(Ht)*rt,et[1]+Math.sin(Ht)*rt,et[2]+q+.012],ut);Tt>=0&&nt.i.push(lt,Tt,Ft),Tt=Ft}}}if(!n.has("noGrille")){if(i.engine==="mid")for(let F of[-1,1])pt(!0,F*t.wf*.42,F*(t.wf+t.rF*.3),.2,.52,"bumperF","trim","black",.006);else if(i.off>1&&i.doors===4){pt(!0,-t.wf*.62,t.wf*.62,.55,.9,"bumperF","trim","black",.007,10);for(let F=-3;F<=3;F++)pt(!0,F*t.wf*.17-.018,F*t.wf*.17+.018,.57,.88,"bumperF","trim",n.has("chrome")?"chrome":"metal",.014,1,1)}else pt(!0,-t.wf*.44,t.wf*.44,.64,.86,"bumperF","trim","black",.007,8);if(n.has("chrome"))for(let F of[.64,.75,.86])pt(!0,-t.wf*.46,t.wf*.46,F-.012,F+.012,"bumperF","trim","chrome",.014,8,1)}pt(!0,-t.wf*.78,t.wf*.78,.17,.44,"bumperF","trim","black",.007,10),pt(!0,-.26,.26,.47,.6,"bumperF","trim","white",.016,2,1);let Nt=t.wr+t.rR*.7;(ht==="bar"||ht==="slim")&&pt(!1,-Nt,Nt,.76,.86,(i.engine==="ev","bumperR"),"tail","",.01,18,2);for(let F of[-1,1])pt(!1,F*t.wr*(ht==="wide"?.55:.8),F*Nt,ht==="square"?.5:.64,.88,"bumperR","tail","",.009,7,2);if(pt(!1,-.26,.26,.52,.66,"trunk","trim","white",.014,2,1),pt(!1,-t.wr*.7,t.wr*.7,.1,.27,"bumperR","trim","black",.007,8),i.engine!=="ev")for(let F of i.hp>400?[-1,1]:[1])m("bumperR","metal",[F*t.wr*.6,i.gc+.09,t.zR+.2],[F*t.wr*.6,i.gc+.09,t.zR-.035],.042);let St=t.zR,At=t.shoulder(St+.15),$t=(F,V,j)=>{u("trunk","trim","black",0,At+F,St+.16,V,.03,j,-.12,4);for(let tt of[-1,1])u("trunk","trim","black",tt*V*.32,At+F/2,St+.2,.025,F,.12),u("trunk","paint","",tt*V/2,At+F-.02,St+.16,.02,.15,j*1.1)};if(n.has("wing")&&!n.has("roofspoiler")&&$t(.17,t.hw*1.75,.22),n.has("bigwing")&&$t(.3,t.hw*1.95,.32),n.has("lip")&&u("trunk","paint","",0,At+.03,St+.1,t.wr*1.7,.035,.16,-.25,3),n.has("roofspoiler")&&u("shell","paint","",0,c-.045,o-.1,K*1.85,.035,.28,.08,3),n.has("splitter")&&f(w(-1,1,12),[0,1],(F,V)=>{let j=B(F*(t.wf+t.rF*.6));return[j[0]+j[2]*(V*.1-.05),i.gc+.015,j[1]+j[3]*(V*.1-.05)]},()=>["bumperF","trim","black"]),n.has("scoop")&&(u("hood","paint","",0,gt(s+.45,0)+.03,s+.45,.5,.07,.42,.06,2),u("hood","trim","black",0,gt(s+.66,0)+.028,s+.665,.42,.045,.01)),n.has("roofscoop")&&(u("shell","paint","",0,c+.03,r-.22,.34,.08,.36),u("shell","trim","black",0,c+.03,r-.035,.28,.05,.01)),n.has("intake"))for(let F of[-1,1]){let V=Math.max(L-.12,d+_+.12);u("shell","trim","black",F*(t.halfW(V)+0),te(i.gc,t.shoulder(V),.62),V,.05,.2,.3,.25)}if(n.has("flaps"))for(let F of[-1,1])for(let V of[g,d])u("shell","trim","seat",F*(t.hw-i.ww/2-.02),l*.62,V-_-.05,i.ww+.04,l*.75,.015);if(n.has("lamps"))for(let F of[-.45,-.16,.16,.45]){let V=J(B(F),.92,!0,.05);u("bumperF","trim","black",F,V[1]+.03,V[2],.21,.2,.07),u("bumperF","lamp","",F,V[1]+.03,V[2]+.04,.16,.15,.012)}if(n.has("rack")){for(let F of[-1,1])m("shell","black",[F*K*.92,c+.05,r-.15],[F*K*.92,c+.05,o+.05],.022);for(let F=0;F<4;F++){let V=te(r-.25,o+.15,F/3);m("shell","black",[-K*.92,c+.05,V],[K*.92,c+.05,V],.016)}}if(n.has("lightbar")){u("shell","trim","black",0,c+.06,r-.08,K*1.6,.11,.08);for(let F=-2;F<=2;F++)u("shell","lamp","",F*K*.3,c+.06,r-.035,K*.24,.075,.012)}if(n.has("cage"))for(let F of[-1,1])m("shell","metal",[F*K*.86,c-.09,W-.3],[F*O*.9,Dt+.1,W-.36],.022),m("shell","metal",[F*K*.86,c-.09,W-.3],[-F*O*.8,Dt+.2,W-.36],.018);if(n.has("hoops"))for(let F of[-1,1]){let V=F*It*.45,j=W-.3,tt=t.shoulder(j),et=null;for(let ct=0;ct<=8;ct++){let yt=ct/8*Math.PI,k=[V+Math.cos(yt)*.17,tt-.04+Math.sin(yt)*.24,j];et&&m("shell","chrome",et,k,.02),et=k}}if(n.has("bullbar")){let F=t.zF+.06;for(let V of[-1,1])m("bumperF","dark",[V*.42,i.gc,F-.1],[V*.38,t.shoulder(t.zF)-.08,F],.032);for(let V of[.35,.75])m("bumperF","dark",[-.62,te(i.gc,t.shoulder(t.zF),V),F],[.62,te(i.gc,t.shoulder(t.zF),V),F],.028)}if(n.has("jets")){let F=(V,j,tt,et,ct,yt,k)=>{let rt=h(V,"trim"),q=[];for(let nt=0;nt<=18;nt++){let ut=nt/18*Math.PI*2,lt=Math.cos(ut),Tt=Math.sin(ut);for(let[Ut,Ht,Ft]of[[ct*1.18,yt,"metal"],[ct*1.18,0,"metal"],[ct,0,"chrome"],[ct*.8,yt*.9,"dark"],[0,yt*.9,"black"]])q.push(rt.v(k?[j+lt*Ut,tt+Tt*Ut,et+Ht]:[j+lt*Ut,tt+Ht,et+Tt*Ut],_n[Ft]))}for(let nt=0;nt<18;nt++)for(let ut=0;ut<4;ut++){let lt=q[nt*5+ut],Tt=q[nt*5+5+ut],Ut=q[nt*5+6+ut],Ht=q[nt*5+1+ut];rt.i.push(lt,Tt,Ut,lt,Ut,Ht)}};for(let[V,j]of xr(i))F("shell",V,i.gc-.035,j,.2,.12,!1);for(let V of[-1,1])F("bumperR",V*t.wr*.42,i.gc+.22,t.zR-.03,.085,.16,!0)}let vt=(F,V,j,tt,et)=>{let ct=l*.92,yt=h(F,"trim");for(let[k,rt,q,nt]of[[ct,ct*.6,"black",.12],[ct*.6,0,"metal",.07]]){let ut=[];for(let lt=0;lt<=16;lt++){let Tt=lt/16*Math.PI*2;for(let[Ut,Ht]of[[k,-nt],[k,nt],[rt,nt]]){let Ft=Math.cos(Tt)*Ut,ee=Math.sin(Tt)*Ut;ut.push(yt.v(et==="y"?[V+Ft,j+Ht,tt+ee]:[V+Ft,j+ee,tt-Ht],_n[q]))}}for(let lt=0;lt<16;lt++)for(let Tt=0;Tt<2;Tt++){let Ut=ut[lt*3+Tt],Ht=ut[lt*3+3+Tt],Ft=ut[lt*3+4+Tt],ee=ut[lt*3+1+Tt];yt.i.push(Ut,Ht,Ft,Ut,Ft,ee)}}};if(n.has("spareback")&&vt("trunk",0,t.shoulder(St)-.18,St-.13,"z"),n.has("spare")&&vt("shell",0,t.shoulder(St)+.05,te(a,St,.55),"y"),n.has("livery"))for(let F of[1,-1])for(let[V,j,tt]of[[.36,.44,"white"],[.47,.52,"black"]])f(N.filter(et=>et<=U-S&&et>=L+S),[V,j],(et,ct)=>[F*(t.halfW(et)+M(ct+(et-U)*.05,et,!0)+.006),te(E(et),t.shoulder(et),ct+(et-U)*.05),et],()=>[F>0?"doorL":"doorR","trim",tt]);return p()}function Du(i){let t={};for(let{mat:n,geo:s}of i)(t[n]||(t[n]=[])).push(s);let e=[];for(let n in t){let s=t[n],r=0,o=0;for(let u of s)r+=u.attributes.position.count,o+=u.index.count;let a=Object.keys(s[0].attributes),c=new ie;for(let u of a){let m=s[0].attributes[u].itemSize,p=new Float32Array(r*m),_=0;for(let g of s)p.set(g.attributes[u].array,_),_+=g.attributes[u].array.length;c.setAttribute(u,new se(p,m))}let l=new Uint32Array(o),h=0,f=0;for(let u of s){let m=u.index.array;for(let p=0;p<m.length;p++)l[h+p]=m[p]+f;h+=m.length,f+=u.attributes.position.count}c.setIndex(new se(l,1)),e.push({mat:n,geo:c})}return e}function Uu(i){let t=i.wr,e=i.ww,n=i.off>1,s=t*(n?.6:.72),r=[],o=[],a=[],c=(M,v,w,A)=>(r.push(M,v,w),o.push(...A),r.length/3-1),l=[.028,.028,.03],h=i.id==="shin"||i.id==="swift"||n?_n.bronze:["draco","dune"].includes(i.id)?_n.white:[.55,.57,.6],f=[.06,.06,.065],u=28,m=[[-e*.44,s,l],[-e/2,t*.9,l],[-e*.4,t*.985,l],[-e*.2,t,l],[e*.2,t,l],[e*.4,t*.985,l],[e/2,t*.9,l],[e*.44,s,l],[e*.45,s*1,h],[e*.42,s*.93,h],[e*.1,s*.9,f],[-e*.35,s*.9,f],[-e*.35,.02,f]],p=m.map(([M,v,w])=>Array.from({length:u+1},(A,S)=>{let b=S/u*Math.PI*2,R=n&&v>t*.97&&S%2?.965:1;return c(M,Math.cos(b)*v*R,Math.sin(b)*v*R,w)}));for(let M=0;M<m.length-1;M++)for(let v=0;v<u;v++)a.push(p[M][v],p[M][v+1],p[M+1][v+1],p[M][v],p[M+1][v+1],p[M+1][v]);let _=i.spokes;for(let M=0;M<_;M++){let v=M/_*Math.PI*2,w=_>7?.09:.16,A=e*.3,S=e*.4,b=(T,C,L)=>c(L,Math.cos(T)*C,Math.sin(T)*C,h),R=[b(v-w*2,s*.2,A),b(v+w*2,s*.2,A),b(v+w,s*.95,S),b(v-w,s*.95,S)],U=[b(v-w*2,s*.2,A-.04),b(v+w*2,s*.2,A-.04),b(v+w,s*.95,S-.05),b(v-w,s*.95,S-.05)];a.push(R[0],R[1],R[2],R[0],R[2],R[3],R[0],R[3],U[3],R[0],U[3],U[0],R[1],U[1],U[2],R[1],U[2],R[2])}let g=c(e*.36,0,0,h),d=-1;for(let M=0;M<=12;M++){let v=M/12*Math.PI*2,w=c(e*.32,Math.cos(v)*s*.24,Math.sin(v)*s*.24,h);d>=0&&a.push(g,d,w),d=w}let y=[.3,.3,.32],E=c(e*.05,0,0,y);d=-1;for(let M=0;M<=20;M++){let v=M/20*Math.PI*2,w=c(e*.05,Math.cos(v)*s*.74,Math.sin(v)*s*.74,y);d>=0&&a.push(E,d,w),d=w}let x=new ie;return x.setAttribute("position",new Wt(r,3)),x.setAttribute("color",new Wt(o,3)),x.setIndex(a),x.computeVertexNormals(),x}function Nu(i){let t=Gn(i),e=(r,o)=>`${((t.zF-r)*100).toFixed(0)},${((2.1-o)*100).toFixed(0)}`,n=[];for(let r=0;r<=40;r++){let o=te(t.zF,t.zR,r/40);n.push(e(o,t.top(o)))}for(let r of[t.zAR,t.zAF]){n.push(e(r-i.wr*1.1,i.gc+.05));for(let o=0;o<=8;o++){let a=Math.PI*(1-o/8);n.push(e(r+Math.cos(a)*i.wr*1.1,i.wr+Math.sin(a)*i.wr*1.1))}n.push(e(r+i.wr*1.1,i.gc+.05))}let s=r=>`<circle cx="${((t.zF-r)*100).toFixed(0)}" cy="${((2.1-i.wr)*100).toFixed(0)}" r="${(i.wr*92).toFixed(0)}"/>`;return`<svg viewBox="-10 0 580 215" aria-hidden="true"><polygon points="${n.join(" ")}"/>${s(t.zAF)}${s(t.zAR)}</svg>`}var _r=new X;function bn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_r.copy(t),_r[n]=0,_r.normalize();let l=.5*o/(o+a),h=1-_r.angleTo(i)/c;return Math.sign(_r[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Vs=class extends Pn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new X,c=new X,l=new X(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,p=new X,_=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:p.set(1,0,0),u[d+0]=bn(p,c,"z","y",r,n),u[d+1]=1-bn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),u[d+0]=1-bn(p,c,"z","y",r,n),u[d+1]=1-bn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),u[d+0]=1-bn(p,c,"x","z",r,t),u[d+1]=bn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),u[d+0]=1-bn(p,c,"x","z",r,t),u[d+1]=1-bn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),u[d+0]=1-bn(p,c,"x","y",r,t),u[d+1]=1-bn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),u[d+0]=bn(p,c,"x","y",r,t),u[d+1]=1-bn(p,c,"y","x",r,e);break}}};var Fu=(i,t,e)=>i+(t-i)*e,pe={soft:[.034,.035,.039],mid:[.075,.077,.084],light:[.16,.155,.15],metal:[.5,.51,.53],black:[.012,.012,.014]};function wx(i){let t=[],e=[],n=[],s=[];for(let[o,a]of i){let c=t.length/3,l=o.attributes.position,h=o.attributes.normal;for(let f=0;f<l.count;f++)t.push(l.getX(f),l.getY(f),l.getZ(f)),s.push(h.getX(f),h.getY(f),h.getZ(f)),e.push(...a);if(o.index)for(let f of o.index.array)n.push(f+c);else for(let f=0;f<l.count;f++)n.push(f+c);o.dispose()}let r=new ie;return r.setAttribute("position",new Wt(t,3)),r.setAttribute("normal",new Wt(s,3)),r.setAttribute("color",new Wt(e,3)),r.setIndex(n),r}var Ce=(i,t,e,n,s,r,o=0,a=.02,c=0)=>new Vs(i,t,e,3,Math.min(a,i/2.1,t/2.1,e/2.1)).rotateX(o).rotateZ(c).translate(n,s,r);function Ou(i,t,e){let n=[],s=[];for(let o=0;o<=i;o++)for(let a=0;a<=t;a++)n.push(...e(o/i,a));for(let o=0;o<i;o++)for(let a=0;a<t;a++){let c=o*(t+1)+a;s.push(c,c+1,c+t+2,c,c+t+2,c+t+1)}let r=new ie;return r.setAttribute("position",new Wt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}var No=class{constructor(t,e){let n=t.spec,s=Gn(n),[r,o,a,c]=n.cab,l=Ei(n),h=s.shoulder(r),f=s.hw-.1,u=this.root=new Le,m=[],p=[],_=!!n.bricks;this.v=t,this.own=[],this.t=0;let g=_?l.z+.16:l.dz,d=r-g,y=_?l.y+.1:h+.035;if(!_){let U=[[r-d*.08,-.035],[r-d*.49,.004],[r-d*.82,.004],[r-d*.95,-.012],[g+.004,-.04],[g,-.1],[g+.03,-.125],[g+.025,-.2],[g+.06,-.3],[g+.2,-.42]],T=N=>.05*N*N;m.push([Ou(20,9,(N,B)=>{let G=N*2-1,[J,ft]=U[B],pt=Math.min(f,s.halfW(r-.2)-.05);return[G*pt,h+ft-.012*G*G,J+(B>2?T(G):0)]}),pe.soft]),p.push([Ce(f*1.7,.012,.012,0,h-.112,g+.012,0,.005),pe.metal]);for(let N of[l.x+.29,-.115+0,.115,-l.x-.29]){if(Math.abs(N)>f-.09)continue;let B=Math.abs(N)<.2?h-.075:h-.07;if(!(Math.abs(N)<.2)){m.push([Ce(.13,.066,.02,N,B,g+.01,0,.012),pe.mid]);for(let G=-1;G<=1;G++)m.push([Ce(.112,.006,.024,N,B+G*.017,g+.004,.4,.002),pe.black])}}{let N=new Ze(.19,.2,.15,24,1,!0,-Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.55,1).translate(l.x,y-.02,g+.055);N.computeVertexNormals(),m.push([N,pe.soft]),m.push([new qi(.19,.012,8,24,Math.PI).scale(1,.55,1).translate(l.x,y-.02,g-.02),pe.mid])}let C=n.gc+.04,L=Math.max(C+.2,h-.42);m.push([Ce(.24,L-C,.95,0,(L+C)/2,g-.36,0,.03),pe.soft]),p.push([Ce(.2,.012,.42,0,L+.004,g-.26,0,.004),pe.mid]),m.push([new vi(.055,.09,16).translate(0,L+.05,g-.2),pe.mid]),p.push([new Ze(.008,.01,.13,10).translate(0,L+.12,g-.2),pe.metal],[new Ls(.03,16,12).translate(0,L+.19,g-.2),pe.black],[new Ze(.031,.031,.006,16).translate(0,L+.18,g-.2),pe.metal]),m.push([Ce(.035,.035,.26,-.06,L+.05,g-.46,.18,.015),pe.mid]),m.push([Ce(.2,.09,.3,0,L+.05,g-.72,0,.03),pe.mid]);let I=r-.06,z=c+.1;for(let N of[1,-1]){let B=[[.03,.012],[.075,.012],[.1,-.03],[.105,-.17],[.075,-.2],[.09,-.36],[.12,-.5]];m.push([Ou(14,6,(J,ft)=>{let pt=Fu(I,z,J),[Q,ot]=B[ft];return[N*(Math.min(s.halfW(pt),s.hw)-n.tumble-Q),Math.max(n.gc+.05,s.shoulder(pt)+ot),pt]}),pe.soft]);let G=N*(s.hw-n.tumble-.125);m.push([Ce(.07,.045,.46,G,s.shoulder(l.eye[2])-.2,l.eye[2]+.14,0,.018),pe.mid]),p.push([Ce(.012,.022,.12,N*(s.hw-n.tumble-.115),s.shoulder(r-.4)-.075,Math.min(r-.6,l.eye[2]+.35),0,.005),pe.metal])}for(let N of[l.x,-l.x]){let B=l.eye[2]-.06,G=Math.max(n.gc+.34,s.shoulder(0)-.38,l.eye[1]-.68),J=N>0;m.push([Ce(.5,.15,.5,N,G,B+.2,-.08,.05),pe.mid]);for(let pt of[-1,1])m.push([Ce(.09,.19,.46,N+pt*.225,G+.03,B+.18,-.08,.04),pe.soft]);let ft=B-.17;m.push([Ce(.46,.6,.13,N,G+.32,ft,-.2,.05),pe.mid]);for(let pt of[-1,1])m.push([Ce(.09,.5,.19,N+pt*.21,G+.28,ft+.04,-.2,.04),pe.soft]);if(!J){m.push([Ce(.26,.17,.1,N,G+.7,ft-.09,-.15,.04),pe.soft]);for(let pt of[-1,1])p.push([Ce(.012,.1,.012,N+pt*.05,G+.61,ft-.075,-.15,.004),pe.metal])}}if(!n.open)for(let N of[1,-1])m.push([Ce(.36,.014,.13,N*.29,s.H-.075,o-.07,.12,.006),pe.light]);if(e){let N=this.map=new Mn(e);N.colorSpace=Ae;let B=.17,G=h-.02,J=new ne(new He(B,B),new Re({map:N}));J.rotation.set(-.12,Math.PI,0,"YXZ"),J.position.set(0,G,g-.042),u.add(J),this.own.push(J.material,J.geometry,N),p.push([Ce(B+.026,B+.026,.022,0,G,g-.028,.12,.01),pe.black])}}let E=document.createElement("canvas");E.width=512,E.height=224,this.g=E.getContext("2d"),this.tex=new Mn(E),this.tex.colorSpace=Ae;let x=new ne(new He(.33,.144),new Re({map:this.tex}));x.rotation.set(-.18,Math.PI,0,"YXZ"),x.position.set(l.x,y+.018,g-.012),u.add(x),this.own.push(x.material,x.geometry,this.tex),m.push([Ce(.35,.16,.02,l.x,y+.016,g+.004,.18,.02),pe.black]);let M=_?l.eye[2]+.42:Math.max(l.eye[2]+.42,Fu(o,r,.22)),v=Math.min(s.H-.1,l.eye[1]+.13),w=_?-.02:0;this.rt=new In(360,110,{samples:0}),this.rt.texture.wrapS=Wi,this.rt.texture.repeat.x=-1,this.rt.texture.offset.x=1;let A=new ne(new He(.215,.062),new Re({map:this.rt.texture,color:14541798})),S=Math.atan2(l.eye[0]-w,M-l.eye[2])*.6;A.rotation.set(.1,Math.PI-S,0,"YXZ"),A.position.set(w+Math.sin(S)*.014,v,M-.0145*Math.cos(S)),u.add(A),this.mirror=A,this.own.push(A.material,A.geometry,this.rt),p.push([Ce(.235,.078,.026,0,0,0,0,.03).rotateY(-S).translate(w,v,M),pe.black],[Ce(.014,.08,.014,w,v+.055,M+.02,.4,.004),pe.black]),this.mc=new Pe(17,3.3,.5,700),this.mp=[w,v,s.zR-.1];let b=new be({vertexColors:!0,roughness:.82,metalness:0,side:oe,envMapIntensity:.55}),R=new be({vertexColors:!0,roughness:.28,metalness:.55,side:oe});for(let[U,T]of[[m,b],[p,R]]){let C=wx(U),L=new ne(C,T);L.frustumCulled=!1,L.receiveShadow=!0,u.add(L),this.own.push(C,T)}this.max=Math.ceil(t.vtop*3.6/40)*40+20,this.draw()}dial(t,e,n,s,r,o,a,c,l,h,f){let u=this.g,m=g=>s+(r-s)*Math.max(0,Math.min(1,g/o)),p=u.createRadialGradient(t,e,n*.2,t,e,n);p.addColorStop(0,"#1b2027"),p.addColorStop(1,"#07090c"),u.fillStyle=p,u.beginPath(),u.arc(t,e,n,0,7),u.fill(),u.lineWidth=3,u.strokeStyle="#59616b",u.stroke(),l<o&&(u.strokeStyle="#e0302a",u.lineWidth=7,u.beginPath(),u.arc(t,e,n-8,m(l),m(o)),u.stroke()),u.strokeStyle="#f2f4f5",u.fillStyle="#f2f4f5",u.font="600 15px Rubik,sans-serif",u.textAlign="center",u.textBaseline="middle";for(let g=0;g<=o+.001;g+=a/2){let d=m(g),y=Math.abs(g/a-Math.round(g/a))<.01,E=y?13:7;u.lineWidth=y?3:1.5,u.beginPath(),u.moveTo(t+Math.cos(d)*(n-5),e+Math.sin(d)*(n-5)),u.lineTo(t+Math.cos(d)*(n-5-E),e+Math.sin(d)*(n-5-E)),u.stroke(),y&&u.fillText(f(g),t+Math.cos(d)*(n-31),e+Math.sin(d)*(n-31))}u.fillStyle="#9fb0ba",u.font="500 13px Rubik,sans-serif",u.fillText(h,t,e+n*.62);let _=m(c);u.strokeStyle="#ff4a35",u.lineWidth=5,u.lineCap="round",u.beginPath(),u.moveTo(t-Math.cos(_)*14,e-Math.sin(_)*14),u.lineTo(t+Math.cos(_)*(n-16),e+Math.sin(_)*(n-16)),u.stroke(),u.lineCap="butt",u.fillStyle="#20262c",u.beginPath(),u.arc(t,e,11,0,7),u.fill()}draw(){let t=this.g,e=this.v,n=e.spec.engine==="ev",s=e.flight?.on,r=Math.PI*.78,o=Math.PI*2.22;t.fillStyle="#050608",t.fillRect(0,0,512,224);let a=Math.ceil(e.red/1e3);s?this.dial(112,112,104,r,o,180,30,e.flight.alt,999,"\u0432\u044B\u0441\u043E\u0442\u0430, \u043C",h=>h):n?this.dial(112,112,104,r,o,100,20,(e.thr||0)*100,90,"\u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C, %",h=>h):this.dial(112,112,104,r,o,a,1,e.rpm/1e3,e.spec.rpm/1e3,"\u043E\u0431/\u043C\u0438\u043D \xD71000",h=>h);let c=this.max>260?40:20;this.dial(400,112,104,r,o,this.max,c,e.speed*3.6,9999,"\u043A\u043C/\u0447",h=>h),t.textAlign="center",t.fillStyle="#fff",t.font='400 40px "Russo One",Rubik,sans-serif',t.fillText(s?"FLY":e.reverse?"R":e.gear,256,104);let l=(h,f,u,m)=>{t.fillStyle=f?u:"#23282e",t.font="600 13px Rubik,sans-serif",t.fillText(m,h,190)};l(238,e.input.hand&&!s,"#ff4a35","(P)"),l(276,e.engine*e.trans<.97,"#ffb020","(!)"),this.tex.needsUpdate=!0}update(t){(this.t-=t)>0||(this.t=1/20,this.draw(),this.map&&(this.map.needsUpdate=!0))}reflect(t,e,n){let s=this.v,r=this.mc,o=s.toWorld(...this.mp,[0,0,0]),a=s.toWorld(this.mp[0],this.mp[1]-.6,this.mp[2]-20,[0,0,0]),c=s.R,l=t.shadowMap.autoUpdate;r.position.set(...o),r.up.set(c[1],c[4],c[7]),r.lookAt(...a),n.visible=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(e,r),t.setRenderTarget(null),t.shadowMap.autoUpdate=l,n.visible=!0}dispose(){for(let t of this.own)t.dispose()}};var Ie=.16,Ki=.192,zu=[[2,4],[4,2],[2,3],[3,2],[2,2],[1,4],[4,1],[1,3],[3,1],[1,2],[2,1],[1,1]];function ku(i){let t=Gn(i),e=Math.round(t.W/Ie),n=Math.round(t.L/Ie),s=i.gc,r=Math.round((t.H-s)/Ki),[o,a,c,l]=i.cab,h=x=>(x-e/2+.5)*Ie,f=x=>t.zR+(x+.5)*Ie,u=x=>s+(x+.5)*Ki,m=i.wr+.06,p=Math.max(t.zAR+m+.04,(o+l)/2-.5),_=(x,M,v)=>Math.abs(x)>t.hw-i.ww-.14&&[t.zAF,t.zAR].some(w=>Math.hypot(v-w,M-i.wr)<m+.05||Math.abs(v-w)<m&&M<i.wr),g=(x,M,v)=>{if(x<0||M<0||v<0||x>=e||M>=r||v>=n)return!1;let w=Math.abs(h(x)),A=u(M),S=f(v),b=t.shoulder(S);if(w>t.halfW(S)+.03||_(w,A,S))return!1;if(A<b+.05)return!0;let R=t.roof(S);return A<R+.03&&w<t.hw*(i.roofW+.12)+.02},d=(x,M,v)=>g(x,M,v)&&M>0?[[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1]].some(([w,A,S])=>!g(x+w,M+A,v+S)):M===0&&g(x,M,v)&&(!g(x+1,M,v)||!g(x-1,M,v)||!g(x,M,v+1)||!g(x,M,v-1)),y=(x,M,v)=>{let w=h(x),A=Math.abs(w),S=u(M),b=f(v),R=t.shoulder(b),U=w>0?"L":"R",T=S>=R+.05,C=!g(x,M+1,v),L=!g(x,M,v+1)&&b>t.zAF,I=!g(x,M,v-1)&&b<t.zAR;if(T){let N=S>t.H-Ki*1.1,B=t.hw*(i.roofW+.12)-Ie,G=A>B-.02&&(!g(x,M,v+1)||!g(x,M,v-1)||Math.abs(b-(o+l)/2)<Ie*.6);return N?["shell",A<Ie*1.05?"white":"paint"]:G?["shell","paint"]:[b>a?"glassF":b<c?"glassB":"glass"+U,"clear"]}if(L||b>t.zF-.24&&S<R*.8)return L&&S>.42&&S<.72&&A>t.hw*.5&&A<t.hw*.86?["bumperF","yellow"]:L&&A<t.hw*.45&&S>.3&&S<.6?["bumperF","grey"]:["bumperF",M===0?"dark":"paint"];if(I||b<t.zR+.24&&S<R*.8)return I&&S>.5&&S<.82&&A>t.hw*.5?["bumperR","red"]:I&&A<Ie*1.6&&S>.4&&S<.6?["bumperR","white"]:["bumperR",M===0?"dark":"paint"];if(M===0)return["shell","dark"];let z=A<Ie*1.05?"white":"paint";return C&&b>o&&A<t.hw*.78?["hood",z]:C&&b<l&&A<t.hw*.78?["trunk",z]:b>o-.05?["fender"+U,"paint"]:b>p&&A>t.hw*.6?["door"+U,"paint"]:["shell","paint"]},E=[];for(let x=0;x<r;x++){let M=new Map;for(let A=0;A<e;A++)for(let S=0;S<n;S++)if(d(A,x,S)){let[b,R]=y(A,x,S);M.set(A*100+S,b+"|"+R)}let v=x&1?zu.map(([A,S])=>[S,A]):zu,w=x&1;for(let A=0;A<2;A++)for(let S=0;S<n;S++)for(let b=0;b<e;b++){let R=M.get(b*100+S);if(!(!R||!A&&((b+w)%2||(S+w)%2)))for(let[U,T]of v){let C=!0;for(let z=0;z<U&&C;z++)for(let N=0;N<T;N++)if(M.get((b+z)*100+S+N)!==R||S+N>=n){C=!1;break}if(!C)continue;for(let z=0;z<U;z++)for(let N=0;N<T;N++)M.delete((b+z)*100+S+N);let[L,I]=R.split("|");E.push({w:U,l:T,part:L,col:I,p:[h(b)+(U-1)*Ie/2,u(x),f(S)+(T-1)*Ie/2]});break}}}return E}var Sx={white:"#f4f3ee",dark:"#2b2e33",grey:"#8f959b",yellow:"#ffcf26",red:"#d3161b",clear:"#a9d8ef"},Bu=new le,Fo=new cn,Oo=new X,Hu=new X(1,1,1),T1=new X(1e-5,1e-5,1e-5),Ex=new Bt,yl={};function Tx(i,t){let e=i+"x"+t;if(yl[e])return yl[e];let n=[new Vs(i*Ie-.004,Ki-.003,t*Ie-.004,1,.009)];for(let h=0;h<i;h++)for(let f=0;f<t;f++){let u=new Ze(Ie*.3,Ie*.31,.036,12,1).toNonIndexed();u.translate((h-(i-1)/2)*Ie,Ki/2+.016,(f-(t-1)/2)*Ie),n.push(u)}let s=0,r=n.map(h=>h.index?h.toNonIndexed():h);for(let h of r)s+=h.attributes.position.count;let o=new Float32Array(s*3),a=new Float32Array(s*3),c=0;for(let h of r)o.set(h.attributes.position.array,c),a.set(h.attributes.normal.array,c),c+=h.attributes.position.array.length;let l=new ie;return l.setAttribute("position",new se(o,3)),l.setAttribute("normal",new se(a,3)),yl[e]=l}var vl={};function Ax(i){let t=i.spec.id;if(vl[t])return vl[t];let e=i.soft.T,n=e.rest,s=ku(i.spec);for(let r of s){let o=Math.max(0,xn.indexOf(r.part));r.g=o,r.idx=e.groups[o].map(a=>[Math.hypot(n[a*3]-r.p[0],n[a*3+1]-r.p[1],n[a*3+2]-r.p[2]),a]).sort((a,c)=>a[0]-c[0]).slice(0,7).map(a=>a[1]),r.pairs=[];for(let a=0;a<4;a++)for(let c=a+1;c<5;c++)if(r.idx[c]!==void 0){let l=r.idx[a]*3,h=r.idx[c]*3;r.pairs.push([l,h,Math.hypot(n[l]-n[h],n[l+1]-n[h+1],n[l+2]-n[h+2])])}r.h=Math.sin(r.p[0]*91.7+r.p[1]*47.3+r.p[2]*73.1)*.5+.5}return vl[t]=s}var zo=class{constructor(t,e,n){var r;this.scene=t,this.v=e,this.root=new Le,t.add(this.root),this.list=Ax(e).map(o=>({b:o,d:null,q:[0,0,0,1]}));let s={};for(let o of this.list)(s[r=`${o.b.w}x${o.b.l}${o.b.col==="clear"?"c":""}`]||(s[r]=[])).push(o);this.mat=new be({roughness:.28,metalness:0}),this.clear=new be({roughness:.1,transparent:!0,opacity:.55}),this.sets=Object.values(s).map(o=>{let{w:a,l:c,col:l}=o[0].b,h=l==="clear",f=new Is(Tx(a,c),h?this.clear:this.mat,o.length);return f.castShadow=!h,f.receiveShadow=!h,f.frustumCulled=!1,h&&(f.renderOrder=2),o.forEach((u,m)=>{u.m=f,u.i=m}),this.root.add(f),f}),this.setColor(n),this.lost=0,this.first=!0}setInside(t){this.clear.opacity=t?.16:.55}setColor(t){for(let e of this.list)e.m.setColorAt(e.i,Ex.set(e.b.col==="paint"?t:Sx[e.b.col]).multiplyScalar(.94+e.b.h*.12));for(let e of this.sets)e.instanceColor.needsUpdate=!0}pose(t){let e=this.v.soft.T,n=zs(t.b.idx,e.m,e.rest,this.v.soft.x,t.q,t.fresh?2:12,this.fr||(this.fr={}));t.fresh=!0;let[s,r,o]=t.b.p,a=n.R,c=s-n.r[0],l=r-n.r[1],h=o-n.r[2];t.x=[a[0]*c+a[1]*l+a[2]*h+n.c[0],a[3]*c+a[4]*l+a[5]*h+n.c[1],a[6]*c+a[7]*l+a[8]*h+n.c[2]]}pop(t,e,n,s){let r=this.v,o=r.soft.v,a=0,c=0,l=0;for(let g of t.b.idx)a+=o[g*3],c+=o[g*3+1],l+=o[g*3+2];let h=t.b.idx.length,f=()=>Math.random()-.5,u=s?t.x.map((g,d)=>g-s[d]):[0,1,0],m=Math.hypot(...u)+.2,p=t.b.w*Ie/2,_=t.b.l*Ie/2;t.d=new Ji([...t.x],[...t.q],[a/h*.8+u[0]/m*n+f()*2,c/h*.8+Math.abs(u[1]/m)*n*.6+1+Math.random()*2.2,l/h*.8+u[2]/m*n+f()*2],[f()*16,f()*16,f()*16],[p,Ki/2,_],.35*t.b.w*t.b.l,"brick"),e.debris.push(t.d),this.lost++}hit(t,e){if(t.speed<2.5)return;let n=Math.min(4.2,(t.speed-1.5)*.14),s=0;for(let r of this.list)if(!r.d&&r.x){let o=Math.hypot(r.x[0]-t.pos[0],r.x[1]-t.pos[1],r.x[2]-t.pos[2]);o<n*(.55+r.b.h*.6)&&(this.pop(r,e,Math.min(7,t.speed*.28)*(1-o/n*.5),t.pos),s++)}return s}update(t){let e=this.v,n=e.soft.x,s=e.sleep||e.rail;if(s&&!this.first&&this.calm)return;this.calm=s;let r=t&&e.soft.plastic>0;for(let o of this.list){if(o.d){Oo.set(...o.d.pos),Fo.set(...o.d.q),o.m.setMatrixAt(o.i,Bu.compose(Oo,Fo,Hu));continue}if(this.pose(o),r){let a=0;for(let[c,l,h]of o.b.pairs)a=Math.max(a,Math.abs(Math.hypot(n[c]-n[l],n[c+1]-n[l+1],n[c+2]-n[l+2])-h));a>.05+o.b.h*.07&&this.pop(o,t,1.5,e.pos)}Oo.set(...o.x),Fo.set(...o.q),o.m.setMatrixAt(o.i,Bu.compose(Oo,Fo,Hu))}for(let o of this.sets)o.instanceMatrix.needsUpdate=!0;this.first=!1}restore(t){for(let e of this.list){if(e.d&&t){let n=t.debris.indexOf(e.d);n>=0&&t.debris.splice(n,1)}e.d=null,e.fresh=!1,e.q=[0,0,0,1]}this.lost=0,this.calm=!1}dispose(t){this.restore(t),this.scene.remove(this.root);for(let e of this.sets)e.dispose();this.mat.dispose(),this.clear.dispose()}};var Gs={},Vu=(i,t,e)=>Math.hypot(i[t*3]-i[e*3],i[t*3+1]-i[e*3+1],i[t*3+2]-i[e*3+2]),U1=new X,N1=new le,F1=new cn,O1=new le,ge={},Ml=[];function Gu(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.strokeStyle="rgba(255,255,255,.85)";let n=7,s=()=>(n=n*16807%2147483647)/2147483647,r=i===1?1:4;for(let a=0;a<r;a++){let c=60+s()*136,l=60+s()*136,h=i===1?9:14,f=i===1?70:120;for(let u=0;u<h;u++){let m=u/h*6.28+s()*.3,p=c,_=l;e.lineWidth=1.6,e.beginPath(),e.moveTo(p,_);for(let g=0;g<5;g++)m+=(s()-.5)*.6,p+=Math.cos(m)*f/5,_+=Math.sin(m)*f/5,e.lineTo(p,_);e.stroke()}for(let u=1;u<(i===1?3:6);u++)e.lineWidth=.8,e.beginPath(),e.arc(c,l,u*11+s()*5,s()*3,3+s()*3),e.stroke()}return new Mn(t)}function wl(i){ge.trim=new be({vertexColors:!0,roughness:.55,metalness:.25,side:oe}),ge.wheel=new be({vertexColors:!0,roughness:.6,metalness:.3,side:oe}),ge.glass=new be({color:791832,roughness:.06,metalness:.35,transparent:!0,opacity:.62,side:oe,depthWrite:!1}),ge.lamp=new be({color:16054002,emissive:16774104,emissiveIntensity:.55,roughness:.2,side:oe}),ge.tail=new be({color:10685714,emissive:13635600,emissiveIntensity:.35,roughness:.3,side:oe}),Ml=[Gu(1),Gu(2)],ge.crack=Ml.map((t,e)=>new be({color:e?10465460:1713448,map:null,emissive:16777215,emissiveMap:t,emissiveIntensity:.55,transparent:!0,opacity:e?.8:.68,roughness:.25,side:oe,depthWrite:!1})),ge.flame=new ln({transparent:!0,depthWrite:!1,side:oe,blending:$r,uniforms:{k:{value:1}},vertexShader:"varying float h;varying float e;void main(){h=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"varying float h;varying float e;uniform float k;void main(){float a=pow(h,1.4)*(.5+.5*e)*k;gl_FragColor=vec4(mix(vec3(.12,.42,1.),vec3(.8,.95,1.),h*h*e)*a,a);}"}),ge.liner=new be({color:2829360,roughness:.95,side:oe,envMapIntensity:.5}),ge.glassIn=new be({color:10467517,roughness:.1,transparent:!0,opacity:.07,side:oe,depthWrite:!1}),ge.crackIn=Ml.map(t=>new Re({map:t,transparent:!0,opacity:.6,side:oe,depthWrite:!1})),ge.hi=i}var Wu={},bl=i=>Wu[i+ge.hi]||(Wu[i+ge.hi]=ge.hi?new mo({color:i,roughness:.42,metalness:.35,clearcoat:1,clearcoatRoughness:.08,side:oe}):new be({color:i,roughness:.3,metalness:.3,side:oe}));function Rx(i){let t=i.spec.id;if(Gs[t])return Gs[t];let e=Lu(i.spec),n=Uu(i.spec),s=i.soft.T,r=6;for(let o of e){let a=Math.max(0,xn.indexOf(o.part)),c=s.groups[a],l=o.geo.attributes.position.array,h=l.length/3,f=new Uint8Array(h*r),u=new Float32Array(h*r);o.g=a;for(let m=0;m<h;m++){let p=c.map(y=>[Math.hypot(s.rest[y*3]-l[m*3],s.rest[y*3+1]-l[m*3+1],s.rest[y*3+2]-l[m*3+2]),y]).sort((y,E)=>y[0]-E[0]).slice(0,r),_=p[p.length-1][0]*1.02,g=0,d=p.map(([y])=>{let E=(_-y)/(y*y+.0025);return g+=E,E});for(let y=0;y<p.length;y++)f[m*r+y]=p[y][1],u[m*r+y]=d[y]/g}o.I=f,o.W=u,o.rest=l}return Gs[t]={list:e,wheel:n,merged:Du(e)}}var Qi=class{constructor(t,e,n,s=!0){if(this.scene=t,this.v=e,this.color=n||e.color||e.spec.color,this.root=new Le,this.body=new Le,this.root.add(this.body),t.add(this.root),this.t=Rx(e),this.debris=[],this.ver=-1,this.dver=-1,this.fullOn=!1,this.wheels=e.wheels.map(r=>{let o=new Le,a=new ne(this.t.wheel,ge.wheel);return a.castShadow=!0,o.add(a),o.userData.m=a,r.x<0&&(a.scale.x=-1),this.root.add(o),o}),this.tail=ge.tail.clone(),s){let r=this.seat=Ei(e.spec),o=this.steer=new Le,a=new ne(Gs.steer||(Gs.steer=Pu()),ge.trim);o.add(a),o.position.set(r.x,r.y,r.z),o.rotation.x=.32,this.body.add(o)}e.flight&&this.makeJets(),e.spec.bricks&&(this.bricks=new zo(t,e,this.color)),s?this.makeFull():this.makeLite()}mat(t){return t==="paint"?bl(this.color):t==="tail"?this.tail:ge[t]}makeLite(){this.lite=this.t.merged.map(({mat:t,geo:e})=>{let n=new ne(e,this.mat(t));return n.castShadow=t==="paint",n.receiveShadow=!1,t==="glass"&&(n.renderOrder=2),n.userData.k=t,this.body.add(n),n})}makeFull(){var t,e;if(!this.fullOn){if(this.fullOn=!0,this.lite){for(let n of this.lite)this.body.remove(n);this.lite=null}this.parts={};for(let n of this.t.list){let s=new ie;s.setAttribute("position",new se(n.rest.slice(),3)),s.setAttribute("normal",n.geo.attributes.normal.clone());for(let o of["color","uv"])n.geo.attributes[o]&&s.setAttribute(o,n.geo.attributes[o]);s.setIndex(n.geo.index);let r=new ne(s,this.mat(n.mat));r.castShadow=n.mat==="paint",r.receiveShadow=ge.hi&&n.mat!=="glass",r.frustumCulled=!1,r.userData={g:n,k:n.mat},n.mat==="glass"&&(r.renderOrder=2),((t=this.parts)[e=n.part]||(t[e]=new Le)).add(r)}for(let n in this.parts)this.parts[n].matrixAutoUpdate=!1,this.body.add(this.parts[n]);this.ver=-1}}makeJets(){let t=this.v,e=t.spec,n=this.jg=new Ze(.19,.07,1,18,1,!0);n.translate(0,-.5,0),this.jets=[...xr(e).map(([s,r])=>[s,e.gc-.03,r,0]),...[-1,1].map(s=>[s*t.shape.wr*.42,e.gc+.22,t.shape.zR-.03,Math.PI/2])].map(([s,r,o,a],c)=>{let l=new ne(n,ge.flame.clone());return l.position.set(s,r,o),l.rotation.x=a,l.renderOrder=6,l.visible=!1,c>3&&(l.scale.x=l.scale.z=.42),this.body.add(l),l})}flames(){let t=this.v,e=t.flight,n=t.m*9.81;this.jets.forEach((s,r)=>{let o=r<4?e.f[r]/n*4:e.push/n*1.6,a=.9+Math.random()*.2;s.visible=o>.06,s.scale.y=Math.min(1.5,(r<4?.7:1.3)*o)*a,s.material.uniforms.k.value=Math.min(1.5,.5+o*.6)*a})}setInside(t,e){if(this.inside!==t){this.inside=t,t&&!this.pit&&(this.pit=new No(this.v,e),this.body.add(this.pit.root)),this.pit&&(this.pit.root.visible=t);for(let n of this.parts?.shell?.children||[])n.userData.k==="paint"&&(n.material=t&&!this.v.spec.open?ge.liner:bl(this.color));this.dver=-1,this.bricks?.setInside(t)}}setColor(t){this.color=t,this.bricks?.setColor(t),this.root.traverse(e=>{e.userData?.k==="paint"&&(e.material=bl(t))})}deform(){var f;let t=this.v,e=t.soft,n=e.T,s=n.n,r=this.L||(this.L=new Float64Array(s*3)),o=this.D||(this.D=new Float32Array(s*3)),a=this.P||(this.P=new Float64Array(s*3).fill(99)),c=t.R,l=e.x;this.gq||(this.gq=xn.map(()=>[0,0,0,1]));for(let u=0;u<s*3;u+=3){let m=l[u]-t.pos[0],p=l[u+1]-t.pos[1],_=l[u+2]-t.pos[2];r[u]=c[0]*m+c[3]*p+c[6]*_+t.com[0],r[u+1]=c[1]*m+c[4]*p+c[7]*_+t.com[1],r[u+2]=c[2]*m+c[5]*p+c[8]*_+t.com[2]}let h=[];for(let u=0;u<10;u++){let m=n.groups[u],p=0;for(let y of m){let E=y*3;p=Math.max(p,Math.abs(r[E]-a[E]),Math.abs(r[E+1]-a[E+1]),Math.abs(r[E+2]-a[E+2]))}if(p<.0025){h.push(null);continue}let _=e.frozen[u]?m:m.filter(y=>e.deg[y]>2),g=zs(_.length>3?_:m,n.m,n.rest,r,this.gq[u],u?6:0,{});u||(g.R=[1,0,0,0,1,0,0,0,1],g.c=[0,0,0],g.r=[0,0,0]);let d=g.R;for(let y of m){let E=y*3,x=n.rest[E]-g.r[0],M=n.rest[E+1]-g.r[1],v=n.rest[E+2]-g.r[2];o[E]=r[E]-(d[0]*x+d[1]*M+d[2]*v+g.c[0]),o[E+1]=r[E+1]-(d[3]*x+d[4]*M+d[5]*v+g.c[1]),o[E+2]=r[E+2]-(d[6]*x+d[7]*M+d[8]*v+g.c[2]),a[E]=r[E],a[E+1]=r[E+1],a[E+2]=r[E+2]}for(let y of m){let E=y*3,x=Math.hypot(o[E],o[E+1],o[E+2]),M=(f=n.nbr||(n.nbr=[]))[y]||(f[y]=m.filter(U=>U!==y).sort((U,T)=>Vu(n.rest,U,y)-Vu(n.rest,T,y)).slice(0,5)),v=0,w=0,A=0,S=0;for(let U of M)(e.deg[U]>2||e.frozen[u])&&(v+=o[U*3],w+=o[U*3+1],A+=o[U*3+2],S++);if(!S)continue;v/=S,w/=S,A/=S;let b=Math.hypot(o[E]-v,o[E+1]-w,o[E+2]-A),R=.45;if(!e.frozen[u]&&e.deg[y]<=2)o[E]=v,o[E+1]=w,o[E+2]=A;else if(b>R){let U=R/b;o[E]=v+(o[E]-v)*U,o[E+1]=w+(o[E+1]-w)*U,o[E+2]=A+(o[E+2]-A)*U}}h.push(g)}for(let u in this.parts)for(let m of this.parts[u].children){let p=m.userData.g,_=h[p.g];if(!_)continue;let g=m.geometry.attributes.position.array,{I:d,W:y,rest:E}=p,x=E.length/3,M=_.R;for(let v=0;v<x;v++){let w=0,A=0,S=0;for(let B=v*6;B<v*6+6;B++){let G=y[B],J=d[B]*3;w+=G*o[J],A+=G*o[J+1],S+=G*o[J+2]}let b=v*3,R=E[b],U=E[b+1],T=E[b+2],C=R-_.r[0],L=U-_.r[1],I=T-_.r[2],z=Math.abs(w)+Math.abs(A)+Math.abs(S),N=z>.05?Math.min(.022,(z-.05)*.07)*Math.sin(R*23+U*17)*Math.cos(T*21+U*13):0;g[b]=M[0]*C+M[1]*L+M[2]*I+_.c[0]+w+N,g[b+1]=M[3]*C+M[4]*L+M[5]*I+_.c[1]+A+N,g[b+2]=M[6]*C+M[7]*L+M[8]*I+_.c[2]+S}(e.broken||t.panels[u]?.state===2)&&this.tear(m,g,E),m.geometry.attributes.position.needsUpdate=!0,m.geometry.computeVertexNormals()}}tear(t,e,n){let s=t.geometry.index.array,r=s.length,o=t.userData.own;for(let a=0;a<r;a+=3){let c=s[a],l=s[a+1],h=s[a+2];if(c===l)continue;let f=!1;for(let[m,p]of[[c,l],[l,h],[h,c]]){let _=e[m*3]-e[p*3],g=e[m*3+1]-e[p*3+1],d=e[m*3+2]-e[p*3+2],y=_*_+g*g+d*d;if(y<.02)continue;let E=n[m*3]-n[p*3],x=n[m*3+1]-n[p*3+1],M=n[m*3+2]-n[p*3+2];if(y>6*(E*E+x*x+M*M)+.012){f=!0;break}}if(!f)continue;o||(t.userData.src=t.geometry.index,t.geometry.setIndex(t.geometry.index.clone()),o=t.userData.own=!0);let u=t.geometry.index.array;u[a]=u[a+1]=u[a+2]=c,t.geometry.index.needsUpdate=!0}}dropWheel(t,e){let n=this.v,s=n.wheels[e],r=n.toWorld(s.x+Math.sign(s.x)*.15,n.spec.wr,s.z,[0,0,0]),o=new Le,a=new ne(this.t.wheel,ge.wheel);a.castShadow=!0,o.add(a);let c=n.R,l=Math.sign(s.x)*2.5,h=new Ji(r,[...n.q],[n.v[0]+c[0]*l,n.v[1]+1.5,n.v[2]+c[6]*l],[n.w[0]+c[0]*s.omega*.5,n.w[1],n.w[2]+c[6]*s.omega*.5],[n.spec.ww/2,n.spec.wr*.75,n.spec.wr*.75],20,"wheel");t.debris.push(h),this.scene.add(o),this.debris.push({d:h,g:o}),this.wheels[e].visible=!1}restore(t){this.bricks?.restore(t);for(let e of this.debris){this.scene.remove(e.g);let n=t?t.debris.indexOf(e.d):-1;n>=0&&t.debris.splice(n,1)}this.debris.length=0;for(let e of this.wheels)e.visible=!0;if(this.P?.fill(99),this.gq=null,this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.userData.own&&(n.geometry.setIndex(n.userData.src),n.userData.own=!1);this.dver=-1}onEvent(t,e){if(t.type==="hit")return this.bricks?.hit(t,e);t.type==="panel"?this.makeFull():t.type==="wheel"&&this.dropWheel(e,t.i)}update(t,e){let n=this.v,s=this.root;if(s.position.set(n.pos[0],n.pos[1],n.pos[2]),s.quaternion.set(n.q[0],n.q[1],n.q[2],n.q[3]),this.body.position.set(-n.com[0],-n.com[1],-n.com[2]),!this.fullOn&&!n.rail&&(n.soft.plastic>0||n.contactsN>0)&&this.makeFull(),this.fullOn&&(!n.rail&&!(n.sleep&&this.slept)?(this.deform(),this.slept=n.sleep):n.rail&&this.P?.[0]!==99&&this.wasSoft&&(n.sync(),this.deform()),this.wasSoft=!n.rail,this.dver!==n.damageVersion)){this.dver=n.damageVersion;for(let r in n.glass){let o=this.parts[r];if(!o)continue;let a=n.glass[r].state;o.visible=a<3;for(let c of o.children)c.material=a===0?this.inside?ge.glassIn:ge.glass:(this.inside?ge.crackIn:ge.crack)[Math.min(1,a-1)]}}n.wheels.forEach((r,o)=>{let a=this.wheels[o];if(!r.attached){a.visible=!1;return}a.position.set(r.x+r.shift[0]-n.com[0],n.spec.wr+r.comp-n.com[1],r.z+r.shift[2]-n.com[2]),a.rotation.set(0,r.steer,r.camber,"YXZ"),a.userData.m.rotation.x=r.spin}),this.tail.emissiveIntensity=n.input.brake>.05&&!n.reverse||n.input.hand||n.rail&&n.braking?1.6:.35,this.inside&&this.pit.update(t),this.steer&&(this.steer.children[0].rotation.z=-(n.steer||0)*3.2),this.bricks?.update(e),this.jets&&this.flames();for(let r of this.debris)r.g.position.set(...r.d.pos),r.g.quaternion.set(...r.d.q)}dispose(t){if(this.restore(t),this.bricks?.dispose(t),this.scene.remove(this.root),this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.geometry.dispose();if(this.tail.dispose(),this.pit?.dispose(),this.jets){this.jg.dispose();for(let e of this.jets)e.material.dispose()}}};var Ti=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Mn(s);return r.colorSpace=Ae,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Wi),r},Ws=(i,t,e,n,s,r=2)=>{for(let o=0;o<n;o++){let a=Math.random()<.5?0:255;i.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*r,1+Math.random()*r)}},Sl={},ji=(i,t)=>Sl[i]||(Sl[i]=t()),Cx=()=>ji("asp",()=>Ti(512,512,(i,t,e)=>{i.fillStyle="#6d6f73",i.fillRect(0,0,t,e),Ws(i,t,e,9e3,.16),i.strokeStyle="rgba(30,30,32,.35)";for(let n=0;n<5;n++){i.lineWidth=1.5,i.beginPath();let s=Math.random()*t,r=Math.random()*e;i.moveTo(s,r);for(let o=0;o<9;o++)i.lineTo(s+=Math.random()*50-25,r+=Math.random()*50-12);i.stroke()}},!0)),El=()=>ji("det",()=>Ti(256,256,(i,t,e)=>{i.fillStyle="#d9d9d9",i.fillRect(0,0,t,e),Ws(i,t,e,5e3,.22,3)},!0)),Ix=()=>ji("bar",()=>Ti(256,64,(i,t,e)=>{i.fillStyle="#e9e7e1",i.fillRect(0,0,t,e),i.fillStyle="#d8322b",i.fillRect(0,0,t/2,e),Ws(i,t,e,900,.1),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,e-8,t,8)},!0)),Px=()=>ji("wall",()=>Ti(256,256,(i,t,e)=>{i.fillStyle="#c9c6bd",i.fillRect(0,0,t,e),Ws(i,t,e,2500,.12),i.strokeStyle="rgba(0,0,0,.25)",i.strokeRect(0,0,t,e),i.fillStyle="#e8b51f";for(let n=-2;n<6;n++)i.beginPath(),i.moveTo(n*64,e),i.lineTo(n*64+32,e),i.lineTo(n*64+72,e-40),i.lineTo(n*64+40,e-40),i.fill()},!0)),Lx=()=>ji("cont",()=>Ti(128,64,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)i.fillStyle=n%2?"rgba(0,0,0,.2)":"rgba(255,255,255,.25)",i.fillRect(n*8,0,4,e);i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,0,t,3),i.fillRect(0,e-3,t,3)},!0)),Dx=()=>ji("fen",()=>Ti(128,128,(i,t,e)=>{for(let n=0;n<5;n++)i.fillStyle=n%2?"#7d5a3b":"#8d6946",i.fillRect(0,n*26,t,24),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,n*26+23,t,3);Ws(i,t,e,700,.15)},!0)),Ux=()=>ji("win",()=>Ti(256,256,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),Ws(i,t,e,1500,.06);for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=n*64+14,o=s*64+14;i.fillStyle="#2b3a44",i.fillRect(r,o,36,38),i.fillStyle=["#54707e","#3d5460","#e7c98a","#48616d"][(n*3+s*5)%4],i.fillRect(r+2,o+2,15,34),i.fillRect(r+19,o+2,15,34),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(r-3,o+38,42,4)}},!0));function Tl(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=new Bt;for(let h of i){c.set(h.color||"#ffffff");let f=[h.hx,h.hy,h.hz];for(let u=0;u<3;u++)for(let m of[-1,1]){if(u===1&&m<0)continue;let p=u===0?2:0,_=u===1?2:1,g=n.length/3;for(let[y,E]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let x=[0,0,0],M=[0,0,0];x[u]=m*f[u],x[p]=y*f[p],x[_]=E*f[_],M[u]=m,n.push(h.x+x[0]*h.c+x[2]*h.s,h.y+x[1],h.z-x[0]*h.s+x[2]*h.c),s.push(M[0]*h.c+M[2]*h.s,M[1],-M[0]*h.s+M[2]*h.c);let v=u===1&&h.kind==="building";r.push(v?.02:(y+1)*f[p]/t,v?.02:(E+1)*f[_]/e),o.push(c.r,c.g,c.b)}u===0==m>0?a.push(g,g+2,g+1,g,g+3,g+2):a.push(g,g+1,g+2,g,g+2,g+3)}}let l=new ie;return l.setAttribute("position",new Wt(n,3)),l.setAttribute("normal",new Wt(s,3)),l.setAttribute("uv",new Wt(r,2)),l.setAttribute("color",new Wt(o,3)),l.setIndex(a),l}var ko=(i,t)=>{let e=[],n=[],s=[];for(let[o,a,c,l,h=0,f=t]of i){let u=Math.cos(h),m=Math.sin(h),p=e.length/3;for(let[_,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=_*c/2,y=g*l/2;e.push(o+d*u+y*m,f,a-d*m+y*u),n.push((_+1)/2,(g+1)/2)}s.push(p,p+2,p+1,p,p+3,p+2)}let r=new ie;return r.setAttribute("position",new Wt(e,3)),r.setAttribute("uv",new Wt(n,2)),r.setIndex(s),r.computeVertexNormals(),r},Ho={polygon:{sky:["#3f7fb5","#a9cbdc","#f1dfc3"],sun:"#fff0d6",dir:[.55,.62,.45],amb:"#c5d8e4",gnd:"#8b8478",fog:[220,760]},mountain:{sky:["#2f6fae","#9cc6e0","#e4ecea"],sun:"#fff6e6",dir:[-.5,.65,.55],amb:"#cfe0ec",gnd:"#7d7f6a",fog:[260,900]},city:{sky:["#5a83ad","#d9c6b4","#f3cfa0"],sun:"#ffdfb0",dir:[.62,.5,-.35],amb:"#c6cfe0",gnd:"#8f8578",fog:[180,620]},route:{sky:["#5c8cab","#c4d3cf","#ece3c8"],sun:"#ffefcf",dir:[.45,.6,-.5],amb:"#cbd8d2",gnd:"#75704f",fog:[200,720]}};function Al(i){let t=new Ls(1500,24,14),e=i.sky.map(a=>new Bt(a)),n=t.attributes.position,s=new Float32Array(n.count*3),r=new Bt;for(let a=0;a<n.count;a++){let c=Math.max(0,n.getY(a)/1500);c<.18?r.lerpColors(e[2],e[1],c/.18):r.lerpColors(e[1],e[0],Math.min(1,(c-.18)/.6)),s.set([r.r,r.g,r.b],a*3)}t.setAttribute("color",new se(s,3));let o=new ne(t,new Re({vertexColors:!0,side:qe,fog:!1,depthWrite:!1}));return o.renderOrder=-10,o.frustumCulled=!1,o}function Xu(i,t,e){var E;let n=new Le,s=Ho[i.id],r=x=>new be({roughness:.92,metalness:0,...x});t.add(n);let o=(x,M,v=!0,w=!1)=>{let A=new ne(x,M);return A.receiveShadow=v,A.castShadow=w,n.add(A),A},a=(x,M=0)=>({polygonOffset:!0,polygonOffsetFactor:-1-M,polygonOffsetUnits:-2-M*2});n.add(Al(s));{let x=[],M=[],v=[],S=new Bt(s.sky[2]).lerp(new Bt(s.sky[1]),.6),b=S.clone().lerp(new Bt("#5c7076"),.4);for(let T=0;T<=90;T++){let C=T/90*Math.PI*2,L=50+46*Math.abs(Math.sin(C*3.5+1))+30*Math.abs(Math.sin(C*9))+10*Math.sin(C*23);if(x.push(Math.sin(C)*1100,-30,Math.cos(C)*1100,Math.sin(C)*1100,L,Math.cos(C)*1100),v.push(S.r,S.g,S.b,b.r,b.g,b.b),T<90){let I=T*2;M.push(I,I+1,I+2,I+1,I+3,I+2)}}let R=new ie;R.setAttribute("position",new Wt(x,3)),R.setAttribute("color",new Wt(v,3)),R.setIndex(M);let U=o(R,new Re({vertexColors:!0,side:oe,fog:!1}),!1);U.renderOrder=-9}if(i.grid)Nx(i,o,r);else{let x=Cx(),M=new He(1600,1600);M.rotateX(-Math.PI/2);let v=M.attributes.uv;for(let w=0;w<v.count;w++)v.setXY(w,v.getX(w)*160,v.getY(w)*160);o(M,r({map:x,color:i.id==="city"?"#8b8d92":"#b4b2ac"}))}let c={};for(let x of i.boxes)(c[E=x.kind]||(c[E]=[])).push(x);let l={barrier:[Ix,4,1.1],crashwall:[Px,3,3.2],container:[Lx,3,2.6],fence:[Dx,3,3.4],building:[Ux,12.8,12.8]};for(let x in c){let[M,v,w]=l[x];o(Tl(c[x],v,w),r({map:M(),vertexColors:!0,roughness:x==="building"?.8:.85}),!0,!0)}let h=(x,M,v,w,A=!0)=>{if(!v.length)return;let S=new Is(x,M,v.length),b=new le,R=new cn;return v.forEach((U,T)=>{let[C,L,I=0]=w(U,T);R.setFromAxisAngle(new X(0,1,0),I),b.compose(new X(...C),R,new X(...L)),S.setMatrixAt(T,b)}),S.castShadow=A,S.receiveShadow=!0,S.frustumCulled=!1,n.add(S),S},f=i.cyls.filter(x=>x.kind==="pole"||x.kind==="testpole"),u=i.cyls.filter(x=>x.kind==="lamp"),m=i.cyls.filter(x=>x.kind==="tree"),p=new Ze(1,1,1,12);h(p,r({color:"#d8322b",roughness:.5}),f,x=>[[x.x,x.h/2,x.z],[x.r,x.h,x.r]]),h(p,r({color:"#f1efe9"}),f.flatMap(x=>[.3,.6].map(M=>({...x,t:M}))),x=>[[x.x,x.h*x.t,x.z],[x.r*1.02,x.h*.13,x.r*1.02]]),h(p,r({color:"#3b4247",roughness:.5,metalness:.5}),u,x=>[[x.x,x.y0+x.h/2,x.z],[x.r,x.h,x.r]]),h(new Pn(1,1,1),r({color:"#fff2cf",emissive:"#ffe2a0",emissiveIntensity:.35}),u,x=>[[x.x,x.y0+x.h,x.z],[.9,.14,.34]]),h(new Ze(.7,1,1,7),r({color:"#5b4330"}),m,x=>[[x.x,x.y0+x.h*.3,x.z],[x.r,x.h*.6,x.r]]);let _=i.id==="city",g=_?new ur(1,1):new vi(1,1,8);for(let[x,M,v,w]of _?[[.72,.3,.28,"#5d7f3c"]]:[[.45,.3,.55,"#2f5237"],[.68,.23,.45,"#38603d"],[.88,.15,.34,"#446f45"]]){let A=h(g,r({color:"#ffffff",flatShading:!0}),m,(S,b)=>[[S.x,S.y0+S.h*x,S.z],[S.h*M,S.h*v,S.h*M],b]);if(A){let S=new Bt;m.forEach((b,R)=>A.setColorAt(R,S.set(w).offsetHSL((R*37%10-5)*.004,0,(R*13%10-5)*.008)))}}h(new ur(1.04,1),r({color:"#8c8578",flatShading:!0}),i.spheres,(x,M)=>[[x.x,x.y,x.z],[x.r,x.r,x.r],M*1.7]);for(let x of i.ramps){let M=Math.cos(x.yaw),v=Math.sin(x.yaw),w=(N,B,G)=>[x.x+N*M+B*v,G,x.z-N*v+B*M],A=x.l+x.back,S=x.w/2,b=w(-S,0,0),R=w(S,0,0),U=w(S,A,0),T=w(-S,A,0),C=w(-(S-x.side),x.l,x.h),L=w(S-x.side,x.l,x.h),I=(N,B)=>{let G=new ie;G.setAttribute("position",new Wt(N.flat(),3)),G.computeVertexNormals(),o(G,r({color:B,side:oe,roughness:.75}),!0,!0)};I([b,R,L,b,L,C],"#1f9a93"),I([T,U,L,T,L,C],"#146d69"),I([b,C,T,R,U,L],"#e9e7e1");let z=[.2,.42,.64,.86].map(N=>{let B=x.h*N,G=(S-x.side)*.55,J=x.l*N,ft=J+x.l*.09;return[w(-G,J,B+.015),w(0,ft,x.h*(N+.09)+.015),w(0,ft+x.l*.05,x.h*(N+.14)+.015),w(-G,J+x.l*.05,x.h*(N+.05)+.015),w(G,J,B+.015),w(G,J+x.l*.05,x.h*(N+.05)+.015)]}).flatMap(([N,B,G,J,ft,pt])=>[N,B,G,N,G,J,ft,G,B,ft,pt,G]);I(z,"#f4f2ec")}for(let x of i.bumps){let v=Math.round(x.l/.25),w=new He(x.w,x.l,8,v);w.rotateX(-Math.PI/2),w.translate(x.x,0,x.z+x.l/2);let A=w.attributes.position;for(let S=0;S<A.count;S++)A.setY(S,i.height(A.getX(S),A.getZ(S))+.006);w.computeVertexNormals(),o(w,r({color:"#c9a53b"}))}if(i.slick){let x=i.slick,M=r({color:"#87b9c4",roughness:.12,metalness:.2,...a(0)});o(ko([[(x.x0+x.x1)/2,(x.z0+x.z1)/2,x.x1-x.x0,x.z1-x.z0]],.012),M);let v=new Ps(i.pad.r,48);v.rotateX(-Math.PI/2),v.translate(i.pad.x,.012,i.pad.z),o(v,M)}let d=r({color:"#efeee9",...a(0,1)}),y=r({color:"#e8b51f",...a(0,1)});if(i.id==="polygon"){let x=[];for(let M of[-127,-113,-102,-88])x.push([M,50,.25,190]);for(let M=-7;M<=7;M++)M&&x.push([0,M*40,560,.12]);for(let M=-190;M<200;M+=12)x.push([-14,M,.2,6],[14,M,.2,6]);o(ko(x,.014),d);for(let[M,v,w]of[[0,-90,13.5],[0,-90,34]]){let A=new fr(w-.3,w,72);A.rotateX(-Math.PI/2),A.translate(M,.016,v),o(A,y)}}if(i.id==="city"){let x=i.blocks.map(b=>({x:b.x,y:.07,z:b.z,hx:i.block,hy:.07,hz:i.block,c:1,s:0,color:b.type==="park"?"#7f9d5c":b.type==="parking"?"#8c8d90":b.type==="plaza"?"#c9b48e":"#bdb8ae"})),M=Tl(x,3,3);o(M,r({map:El(),vertexColors:!0}));let v=[],w=i.traffic.nodes;for(let b of w)for(let R=0;R<5;R++)for(let U=0;U<9;U++){let T=w[R]+12+U*7;v.push([b,T+1.5,.16,3],[T+1.5,b,3,.16])}for(let b of w)for(let R of w)for(let U of[-1,1])for(let T=-3;T<=3;T++)Math.abs(R+U*10)<208&&v.push([b+T*2,R+U*10.2,.8,2.6]),Math.abs(b+U*10)<208&&v.push([b+U*10.2,R+T*2,2.6,.8]);o(ko(v,.014),d);for(let b=0;b<6;b++);let A=[];for(let b=0;b<=5;b++)A.push([-80-22.5+b*9,88,.14,7,0,.155]);o(ko(A,.155),d);let S=new fr(15.6,16,60);S.rotateX(-Math.PI/2),S.translate(0,.155,0),o(S,d)}for(let[x,M,v,w]of i.labels){let A=Ti(1024,160,(b,R,U)=>{b.clearRect(0,0,R,U),b.fillStyle="#f4f2ec",b.font='700 130px "Russo One", Arial, sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText(x,R/2,U/2,R-20)}),S=new He(w*2.4,w*.375);S.rotateX(-Math.PI/2),S.rotateY(Math.PI),S.translate(M,.02,v),o(S,new Re({map:A,transparent:!0,...a(0,2)}),!1)}return{group:n,theme:s,dispose(){t.remove(n),n.traverse(x=>{x.geometry?.dispose(),x.material&&(x.material.dispose(),x.isMesh&&x.material.map&&!Object.values(Sl).includes(x.material.map)&&x.material.map.dispose())})}}}var Bo=[["#a98a5f","#94774f"],["#75914e","#8a9d5a"],["#5d4a35","#6b5740"],["#8f877a","#7a736a"],["#77787a","#77787a"]];function Nx(i,t,e){let{N:n,H:s,T:r,S:o,cell:a}=i.grid,c=50,l=new Bt,h=new Bt,f=e({vertexColors:!0,map:El()}),u=new X,m=(p,_)=>s[Math.min(n-1,Math.max(0,p))+n*Math.min(n-1,Math.max(0,_))];for(let p=0;p<n-1;p+=c)for(let _=0;_<n-1;_+=c){let g=Math.min(c,n-1-_),d=Math.min(c,n-1-p),y=(g+1)*(d+1),E=new Float32Array(y*3),x=new Float32Array(y*3),M=new Float32Array(y*3),v=new Float32Array(y*2),w=[],A=0;for(let b=0;b<=d;b++)for(let R=0;R<=g;R++,A++){let U=_+R,T=p+b,C=U*a-o,L=T*a-o,I=m(U,T),z=r[U+T*n];E.set([C,I,L],A*3),u.set(m(U-1,T)-m(U+1,T),a*2,m(U,T-1)-m(U,T+1)).normalize(),x.set([u.x,u.y,u.z],A*3);let N=Math.abs(Math.sin(U*12.9+T*78.2)*43758)%1,[B,G]=Bo[z];l.set(B).lerp(h.set(G),N*.8),u.y<.8&&z!==0&&l.lerp(h.set("#8a8074"),Math.min(1,(.8-u.y)*5)),u.y<.55&&l.multiplyScalar(.86+N*.16),M.set([l.r,l.g,l.b],A*3),v.set([C/5,(L+I*.8)/5],A*2)}for(let b=0;b<d;b++)for(let R=0;R<g;R++){let U=R+b*(g+1),T=U+g+1;w.push(U,T,U+1,U+1,T,T+1)}let S=new ie;S.setAttribute("position",new se(E,3)),S.setAttribute("normal",new se(x,3)),S.setAttribute("color",new se(M,3)),S.setAttribute("uv",new se(v,2)),S.setIndex(w),S.computeBoundingSphere(),t(S,f,!0,i.id==="mountain")}for(let p of i.patches||[]){let _=p.w*4,g=p.l*3,d=new He(p.w,p.l,_,g);d.rotateX(-Math.PI/2),d.translate(p.x0+p.w/2,0,p.z0+p.l/2);let y=d.attributes.position,E=new Float32Array(y.count*3),x=d.attributes.uv;for(let w=0;w<y.count;w++){let A=Math.min(p.w-.001,Math.max(.001,y.getX(w)-p.x0)),S=Math.min(p.l-.001,Math.max(.001,y.getZ(w)-p.z0)),b=p.fn(A,S);y.setY(w,p.y+b),l.set(Bo[p.type][0]).lerp(h.set(Bo[p.type][1]),w*.618%1),l.multiplyScalar(Math.max(.6,Math.min(1.25,1+b*(p.type===2?1.6:.5)))),E.set([l.r,l.g,l.b],w*3),x.setXY(w,A/4,S/4)}d.setAttribute("color",new se(E,3)),d.computeVertexNormals();let M=e({vertexColors:!0,map:El(),side:oe});t(d,M);let v=[[p.x0,p.z0+p.l/2,.06,p.l],[p.x0+p.w,p.z0+p.l/2,.06,p.l],[p.x0+p.w/2,p.z0,p.w,.06],[p.x0+p.w/2,p.z0+p.l,p.w,.06]].map(([w,A,S,b])=>({x:w,z:A,y:p.y-.6,hx:S/2,hy:.6,hz:b/2,c:1,s:0,color:"#9d8058"}));t(Tl(v,3,3),M)}}function Rl(i,t=220){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=Math.max(i.hx,i.hz)+2,r=t/2/s,o=c=>t/2-c*r,a=c=>t/2-c*r;if(i.grid){let c=n.createImageData(t,t),l=Bo.map(h=>new Bt(h[0]).convertLinearToSRGB());for(let h=0;h<t;h++)for(let f=0;f<t;f++){let u=(t/2-f)/r,m=(t/2-h)/r,p=3,_=1+(i.height(u+p,m)-i.height(u-p,m))*.07+(i.height(u,m+p)-i.height(u,m-p))*.05,g=i.grid.types.indexOf(i.surface(u,m)),d=(f+h*t)*4,y=Math.max(.35,Math.min(1.4,_))*(i.id==="mountain"?.72+i.height(u,m)/300:.95);c.data[d]=l[g].r*255*y,c.data[d+1]=l[g].g*255*y,c.data[d+2]=l[g].b*255*y,c.data[d+3]=255}n.putImageData(c,0,0)}else{if(n.fillStyle=i.id==="city"?"#5d6065":"#8b8c8e",n.fillRect(0,0,t,t),i.blocks)for(let c of i.blocks)n.fillStyle=c.type==="park"?"#7f9d5c":"#c4beb2",n.fillRect(o(c.x+i.block),a(c.z+i.block),i.block*2*r,i.block*2*r);i.pad&&(n.fillStyle="#87b9c4",n.beginPath(),n.arc(o(i.pad.x),a(i.pad.z),i.pad.r*r,0,7),n.fill(),n.fillRect(o(i.slick.x1),a(i.slick.z1),16*r,128*r),n.strokeStyle="#e8b51f",n.lineWidth=2,n.beginPath(),n.arc(o(0),a(-90),34*r,0,7),n.stroke())}for(let c of i.boxes)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle={building:c.color,barrier:"#d8322b",crashwall:"#f4f2ec",container:c.color,fence:"#6b4d33"}[c.kind],n.fillRect(-c.hx*r,-c.hz*r,Math.max(1.5,c.hx*2*r),Math.max(1.5,c.hz*2*r)),n.restore();for(let c of i.ramps)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle="#1f9a93",n.fillRect(-c.w/2*r,-(c.l+c.back)*r,c.w*r,(c.l+c.back)*r),n.restore();return{canvas:e,px:o,pz:a}}var Vo=class{constructor(t,e){this.max=e,this.scene=t;let n=this.g=new ie;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),n.setAttribute("position",new se(this.p,3)),n.setAttribute("aC",new se(this.c,4)),n.setAttribute("aS",new se(this.s,1)),this.mat=new ln({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 aC;attribute float aS;varying vec4 v;uniform float h;void main(){v=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(h*.45,aS*h/max(.5,-m.z));}",fragmentShader:"varying vec4 v;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q)*4.;if(d>1.||v.a<.01)discard;gl_FragColor=vec4(v.rgb,v.a*(1.-d)*(1.-d*.4));}"}),this.points=new fo(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.q=Array.from({length:e},()=>({t:0})),this.n=0;let s=this.M=1400;this.sp=new Float32Array(s*12),this.sc=new Float32Array(s*16);let r=this.sg=new ie,o=[];for(let a=0;a<s;a++){let c=a*4;o.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",new se(this.sp,3)),r.setAttribute("color",new se(this.sc,4)),r.setIndex(o),this.skid=new ne(r,new Re({vertexColors:!0,transparent:!0,depthWrite:!1,side:oe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),this.skid.frustumCulled=!1,this.skid.renderOrder=1,t.add(this.skid),this.si=0,this.last=new Map}emit(t,e,n,s,r,o,a,c,l,h,f,u,m,p=0,_=1){let g=this.q[this.n=(this.n+1)%this.max];Object.assign(g,{t:a,L:a,x:t,y:e,z:n,vx:s,vy:r,vz:o,s0:c,s1:l,r:h,g:f,b:u,a:m,grav:p,drag:_})}smoke(t,e,n,s,r){this.emit(t,e+.1,n,r[0]*.12+Math.random()-.5,.5+Math.random()*.6,r[2]*.12+Math.random()-.5,1.1+Math.random()*.6,.35,2.3,.8,.81,.83,.1*s,-.2,1.4)}dust(t,e,n,s,r,o){let a=o?[.3,.23,.16]:[.68,.57,.42];this.emit(t,e+.1,n,r[0]*.2+Math.random()*1.4-.7,.8+Math.random(),r[2]*.2+Math.random()*1.4-.7,o?.6:1.3,.4,o?.7:2.8,...a,o?.6*s:.24*s,o?6:0,1.2)}sparks(t,e,n,s){for(let r=0;r<s;r++)this.emit(t[0],t[1],t[2],n[0]*.5+e[0]*3+(Math.random()-.5)*6,1+Math.random()*4,n[2]*.5+e[2]*3+(Math.random()-.5)*6,.25+Math.random()*.4,.07,.03,1,.72,.3,1,12,.3)}shards(t,e,n){for(let s=0;s<n;s++)this.emit(t[0]+Math.random()-.5,t[1]+Math.random()*.4,t[2]+Math.random()-.5,e[0]*.7+(Math.random()-.5)*4,1+Math.random()*3,e[2]*.7+(Math.random()-.5)*4,.8+Math.random()*.7,.06,.05,.75,.88,.9,.95,10,.4)}mark(t,e,n,s,r,o){let a=this.last.get(t),c=e.w;if(s<=0){this.last.delete(t);return}let l=e.cp[0],h=e.cp[1]+.02,f=e.cp[2];if(a&&Math.hypot(a.x-l,a.z-f)<.22)return;let u=a?l-a.x:0,m=a?f-a.z:0,p=Math.hypot(u,m)||1,_=-m/p*c/2,g=u/p*c/2,d={x:l,y:h,z:f,a:[l+_,h,f+g],b:[l-_,h,f-g],k:s};if(a&&p<2.5){let y=this.si=(this.si+1)%this.M,E=a.a2||a.a,x=a.b2||a.b,M=!a.a2;this.sp.set([...M?[a.x+_,a.y,a.z+g]:E,...M?[a.x-_,a.y,a.z-g]:x,...d.a,...d.b],y*12);let v=r;for(let w=0;w<4;w++)this.sc.set([v[0],v[1],v[2],(w<2?a.k:s)*.62],y*16+w*4);d.a2=d.a,d.b2=d.b,this.dirty=!0}this.last.set(t,d)}update(t,e){this.mat.uniforms.h.value=e;for(let n=0;n<this.max;n++){let s=this.q[n];if(s.t<=0){this.c[n*4+3]=0,this.s[n]=0;continue}s.t-=t;let r=1-Math.min(1,s.drag*t);s.vx*=r,s.vz*=r,s.vy=s.vy*r-s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let o=1-Math.max(0,s.t)/s.L;this.p[n*3]=s.x,this.p[n*3+1]=s.y,this.p[n*3+2]=s.z,this.s[n]=s.s0+(s.s1-s.s0)*Math.sqrt(o),this.c[n*4]=s.r,this.c[n*4+1]=s.g,this.c[n*4+2]=s.b,this.c[n*4+3]=s.a*Math.min(1,(1-o)*1.6)}for(let n in this.g.attributes)this.g.attributes[n].needsUpdate=!0;this.dirty&&(this.sg.attributes.position.needsUpdate=this.sg.attributes.color.needsUpdate=!0,this.dirty=!1)}clear(){for(let t of this.q)t.t=0;this.sp.fill(0),this.sc.fill(0),this.dirty=!0,this.last.clear()}dispose(){this.scene.remove(this.points,this.skid),this.g.dispose(),this.sg.dispose()}};var Cl=new X,Un=new X,Fx={n:[0,0,0]},Il=3,Go=class{constructor(){this.c=new Pe(62,1.8,.1,2400),this.mode=0,this.yaw=0,this.look={yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1},this.shake=0,this.dist=6}turn(t,e){let n=this.look;n.yaw-=t*.008,n.pitch+=e*.006,n.on=!0,n.t=Il}zoom(t){let e=this.look;e.zoom=Math.max(.45,Math.min(3.5,e.zoom*t)),e.on=!0,e.t=Il}hold(t){this.look.held=t,this.look.on&&(this.look.t=Il)}relax(t){let e=this.look;if(!e.on||e.held)return;if(e.t>0){e.t-=t;return}let n=Math.exp(-t*4.5);e.yaw=Math.atan2(Math.sin(e.yaw),Math.cos(e.yaw))*n,e.pitch*=n,e.zoom=1+(e.zoom-1)*n,Math.abs(e.yaw)+Math.abs(e.pitch)+Math.abs(e.zoom-1)<.012&&this.drop()}drop(){Object.assign(this.look,{yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1})}get hood(){return this.mode===2&&!this.look.on}get cabin(){return this.mode===1}snap(t){this.drop(),this.yaw=t.yaw,this.y=null,this.dist=6}block(t,e,n,s,r,o){let a=t.nearOf([e.x,e.y,e.z],o+1);for(let c=.6;c<o;c+=.25){let l=e.x+n*c,h=e.y+s*c,f=e.z+r*c;if(Po(t.map,a,l,h,f,Fx)||t.map.height(l,f)>h-.25)return Math.max(.9,c-.35)}return o}update(t,e,n){this.relax(n);let s=this.c,r=t.shape.L,o=t.shape.H,a=t.toWorld(0,o*.6,0,[0,0,0]);if(this.shake*=Math.exp(-n*6),this.cabin){this.seatId!==t.spec.id&&(this.seatId=t.spec.id,this.eye=Ei(t.spec).eye);let x=this.look,M=this.eye,v=t.R;x.pitch=Math.max(-.7,Math.min(.9,x.pitch));let w=-x.yaw,A=-.1-x.pitch,S=[Math.sin(-w)*Math.cos(A),Math.sin(A),Math.cos(w)*Math.cos(A)],b=t.toWorld(M[0],M[1],M[2],[0,0,0]),R=t.toWorld(M[0]+S[0],M[1]+S[1],M[2]+S[2],[0,0,0]),U=this.shake*.12;s.position.set(b[0]+(Math.random()-.5)*U,b[1]+(Math.random()-.5)*U,b[2]),s.up.set(v[1],v[4],v[7]),s.lookAt(...R),this.yaw=t.yaw,this.y=null,this.fov(74/Math.sqrt(x.zoom),n);return}if(this.hood){let x=t.shape,M=t.spec.cab[0]+.05,v=t.toWorld(0,x.shoulder(M)+.36,M,[0,0,0]),w=t.toWorld(0,x.shoulder(M)+.28,M+10,[0,0,0]),A=t.R;s.position.set(...v),s.up.set(A[1],A[4],A[7]),s.lookAt(...w),this.fov(72,n);return}let c=Math.hypot(t.v[0],t.v[2]),l=t.yaw;if(c>3&&t.fwd>1){let M=Math.atan2(t.v[0],t.v[2])-l;M=Math.atan2(Math.sin(M),Math.cos(M)),l+=Math.max(-1.1,Math.min(1.1,M))*.62*Math.min(1,(c-3)/6)}else t.fwd<-3&&(l+=0);let h=l-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*(1-Math.exp(-n*5));let f=this.mode===3,u=(r*.92+1.7+Math.min(1.6,c*.03))*(f?1.7:1),m=(o*.75+.55)*(f?2:1);this.y=this.y==null?a[1]:this.y+(a[1]-this.y)*(1-Math.exp(-n*12)),Cl.set(a[0],this.y+.25,a[2]),Un.set(-Math.sin(this.yaw)*u,m,-Math.cos(this.yaw)*u);let p=Un.length();Un.divideScalar(p);let _=this.look,g=1;if(_.on){let x=Math.asin(Un.y),M=Math.max(-.12,Math.min(1.45,x+_.pitch)),v=Math.atan2(Un.x,Un.z)+_.yaw;_.pitch=M-x,Un.set(Math.sin(v)*Math.cos(M),Math.sin(M),Math.cos(v)*Math.cos(M)),p*=_.zoom,g=Math.max(0,1-(Math.abs(Math.sin(_.yaw/2))+Math.abs(_.pitch))*2.5)}let d=this.block(e,Cl,Un.x,Un.y,Un.z,p);this.dist=d<this.dist?d:this.dist+(d-this.dist)*(1-Math.exp(-n*(_.on?9:3)));let y=this.shake;s.position.copy(Cl).addScaledVector(Un,this.dist),s.position.x+=(Math.random()-.5)*y,s.position.y+=(Math.random()-.5)*y;let E=e.map.height(s.position.x,s.position.z)+.35;s.position.y<E&&(s.position.y=E),s.up.set(0,1,0),s.lookAt(a[0]+Math.sin(this.yaw)*2.2*g,this.y+.15,a[2]+Math.cos(this.yaw)*2.2*g),this.fov(60+Math.min(14,c*.24),n)}fov(t,e){this.c.fov+=(t-this.c.fov)*Math.min(1,e*5),this.c.updateProjectionMatrix()}};var Wo=class{constructor(t){this.ptr=new Map,this.keys=new Set,this.on={},this.steer=0,this.root=t;let e=r=>document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")||null,n=()=>{let r=new Set(this.ptr.values());t.querySelectorAll("[data-act]").forEach(o=>o.classList.toggle("on",r.has(o.dataset.act)))};t.addEventListener("pointerdown",r=>{let o=r.target.closest?.("[data-act]");if(o){r.preventDefault();try{o.setPointerCapture(r.pointerId)}catch{}this.ptr.set(r.pointerId,o.dataset.act),n()}}),addEventListener("pointermove",r=>{if(!this.ptr.has(r.pointerId))return;let o=e(r),a=o?o.dataset.act:"";this.ptr.get(r.pointerId)!==a&&(this.ptr.set(r.pointerId,a),n())});let s=r=>{this.ptr.delete(r.pointerId)&&n()};addEventListener("pointerup",s),addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s),this.clear=()=>{this.ptr.clear(),this.keys.clear(),this.steer=0,n()},addEventListener("blur",()=>{this.clear(),this.on.blur?.()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),this.on.blur?.())}),addEventListener("pagehide",this.clear),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("keydown",r=>{if(!(/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)&&r.code!=="Escape")){if(r.repeat){this.keys.has(r.code)&&r.preventDefault();return}this.keys.add(r.code),this.on.key?.(r.code)&&r.preventDefault()}}),addEventListener("keyup",r=>this.keys.delete(r.code))}held(t){for(let e of this.ptr.values())if(e===t)return!0;return!1}read(t,e){let n=this.keys,s=this.held("left")||n.has("KeyA")||n.has("ArrowLeft"),r=this.held("right")||n.has("KeyD")||n.has("ArrowRight"),o=(s?1:0)-(r?1:0),a=o===0?6:Math.sign(o)!==Math.sign(this.steer)?8:3.6;this.steer+=Math.max(-a*t,Math.min(a*t,o-this.steer)),e.steer=this.steer,e.throttle=this.held("gas")||n.has("KeyW")||n.has("ArrowUp")?1:0,e.brake=this.held("brake")||n.has("KeyS")||n.has("ArrowDown")?1:0,e.hand=this.held("hand")||n.has("Space")?1:0,e.down=this.held("down")||n.has("KeyQ")?1:0}};var Xo=class{constructor(){this.vol=.7,this.enabled=!0,this.ok=!1,this.run=!1}unlock(){if(this.ok){this.sync();return}try{let t=this.a=new(window.AudioContext||window.webkitAudioContext),e=this.master=t.createGain(),n=t.createDynamicsCompressor();e.connect(n),n.connect(t.destination);let s=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=(a,c,l)=>{let h=t.createBufferSource();h.buffer=s,h.loop=!0;let f=t.createBiquadFilter();f.type=a,f.frequency.value=c,f.Q.value=l;let u=t.createGain();return u.gain.value=0,h.connect(f),f.connect(u),u.connect(e),h.start(),{g:u,f}};this.eg=t.createGain(),this.eg.gain.value=0,this.ef=t.createBiquadFilter(),this.ef.type="lowpass",this.ef.frequency.value=700,this.o=[["sawtooth",1,.34],["square",.5,.26],["sawtooth",1.504,.12]].map(([a,c,l])=>{let h=t.createOscillator(),f=t.createGain();return h.type=a,f.gain.value=l,h.connect(f),f.connect(this.ef),h.start(),{o:h,k:c}}),this.ef.connect(this.eg),this.eg.connect(e),this.tyre=o("bandpass",900,2.2),this.scrape=o("bandpass",2400,.9),this.wind=o("lowpass",420,.3),this.ok=!0,this.sync()}catch{this.ok=!1}}sync(){if(!this.ok)return;let t=this.enabled&&this.vol>0&&this.run;this.master.gain.setTargetAtTime(t?this.vol:0,this.a.currentTime,.02),t?this.a.resume():this.a.state==="running"&&setTimeout(()=>{this.enabled&&this.vol>0&&this.run||this.a.suspend()},90)}set(t){this.run!==t&&(this.run=t,this.sync())}frame(t,e=1){if(!this.ok||!this.run)return;let n=this.a.currentTime,s=t.spec.engine==="ev",r=(s?70+t.speed*14:22+t.rpm/60*(t.spec.hp>450?1.7:1.4))*e,o=t.thr||0;for(let{o:l,k:h}of this.o)l.frequency.setTargetAtTime(r*h*1.6,n,.03);this.ef.frequency.setTargetAtTime((s?900:260+t.rpm*.16+o*900)*e,n,.05),this.eg.gain.setTargetAtTime((s?.03+o*.05:.1+o*.16)*(t.engine<.05?0:1),n,.05);let a=0,c=0;for(let l of t.wheels)l.contact&&(a=Math.max(a,l.slip),l.surf?.off&&c++);this.tyre.f.frequency.setTargetAtTime((c>1?380:760+a*380)*e,n,.05),this.tyre.f.Q.setTargetAtTime(c>1?.5:5,n,.1),this.tyre.g.gain.setTargetAtTime(a*(c>1?.35:.75),n,.05),this.scrape.g.gain.setTargetAtTime(Math.min(.4,(t.scrape||0)*.03),n,.04),this.wind.f.frequency.setTargetAtTime((t.flight?.level>.05?700+t.flight.level*500:420)*e,n,.1),this.wind.g.gain.setTargetAtTime(Math.min(.6,t.speed*.005+c*t.speed*.002+(t.flight?.level||0)*.28),n,.1)}hit(t,e,n=0){if(!this.ok||!this.run)return;let s=this.a,r=s.currentTime,o=Math.min(1,t/22)/(1+n*.05);if(o<.03)return;let a=(c,l,h,f,u)=>{let m=s.createBufferSource();m.buffer=this.noise,m.playbackRate.value=u;let p=s.createBiquadFilter();p.type=c,p.frequency.value=l;let _=s.createGain();_.gain.setValueAtTime(f,r),_.gain.exponentialRampToValueAtTime(.001,r+h),m.connect(p),p.connect(_),_.connect(this.master),m.start(r,Math.random()),m.stop(r+h)};a("lowpass",260+o*300,.25+o*.4,o*1.5,.7),a("bandpass",1500,.12+o*.35,o*.7,1),e==="glass"&&a("highpass",4200,.5,.3,1.4)}clatter(t,e=0){if(!this.ok||!this.run)return;let n=this.a,s=n.currentTime,r=Math.min(26,3+t*.5);for(let o=0;o<r;o++){let a=s+.02+Math.random()*(.25+r*.045),c=n.createBufferSource(),l=n.createBiquadFilter(),h=n.createGain();c.buffer=this.noise,l.type="bandpass",l.frequency.value=1500+Math.random()*2600,l.Q.value=7,h.gain.setValueAtTime(1e-4,s),h.gain.setValueAtTime(.55/(1+e*.05),a),h.gain.exponentialRampToValueAtTime(.001,a+.05),c.connect(l),l.connect(h),h.connect(this.master),c.start(a,Math.random()),c.stop(a+.06)}}horn(){if(!this.ok||!this.run)return;let t=this.a,e=t.currentTime;for(let n of[392,494]){let s=t.createOscillator(),r=t.createGain();s.type="square",s.frequency.value=n,r.gain.setValueAtTime(.05,e),r.gain.setTargetAtTime(0,e+.4,.03),s.connect(r),r.connect(this.master),s.start(),s.stop(e+.6)}}};var qu="drift92",Zt={car:"k92",map:"polygon",colors:{},quality:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?"medium":"high",volume:.7,sound:!0,assist:!0,fps:!1,best:0};try{Object.assign(Zt,JSON.parse(localStorage.getItem(qu)||"{}"))}catch{}["low","medium","high"].includes(Zt.quality)||(Zt.quality="medium");var ts=()=>{try{localStorage.setItem(qu,JSON.stringify(Zt))}catch{}};var Yu=["kubik","voltr"],hn=[...Yu.map(Hn),...wo.filter(i=>!Yu.includes(i.id))],Xt=i=>document.getElementById(i),Ri=Xt("root"),$e=new Xo,Ko=new Wo(Ri),fe=new Go,Fl={drop(){}},Ku={low:{pr:1,sh:0,part:90,tr:.55,ph:!1},medium:{pr:1.5,sh:1024,part:180,tr:.8,ph:!1},high:{pr:2,sh:2048,part:320,tr:1,ph:!0}},ke,Be=Ku[Zt.quality],tn,Nn,Ul,Ox,Ys,Ai,Gt=null,we="",Ol="menu",Xs=1,nn=0,Yo=!1,$o=1,zl=i=>Zt.colors[i]||Hn(i).color;function zx(){let i=Xt("gl");ke=new lo({canvas:i,antialias:Zt.quality!=="low",powerPreference:"high-performance"}),ke.outputColorSpace=Ae,ke.toneMapping=Jc,ke.toneMappingExposure=1.12,ke.shadowMap.type=$c,i.addEventListener("webglcontextlost",t=>{t.preventDefault(),ri("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0443 \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E"),setTimeout(()=>location.reload(),900)})}function kx(i){let t=new Rs(ke),e=new Cs;e.add(Al(i));let n=(o,a,c,l,h,f)=>{let u=new ne(new He(l,h),new Re({color:new Bt(f,f,f*.95),side:oe,fog:!1}));u.position.set(o,a,c),u.lookAt(0,0,0),e.add(u)};n(i.dir[0]*60,i.dir[1]*60,i.dir[2]*60,22,22,9),n(-40,46,0,60,8,1.6);let s=new ne(new Ps(1400,24),new Re({color:i.gnd}));s.rotation.x=-Math.PI/2,s.position.y=-6,e.add(s);let r=t.fromScene(e,.02,.1,2e3).texture;return t.dispose(),r}function Qu(i,t,e){let n=new _o(t.amb,t.gnd,1),s=new yo(t.sun,3);if(s.position.set(...t.dir).multiplyScalar(60),s.castShadow=Be.sh>0,Be.sh){s.shadow.mapSize.set(Be.sh,Be.sh);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=180,s.shadow.bias=-5e-4,s.shadow.normalBias=.05}return i.add(n,s,s.target),i.environment=kx(t),i.environmentIntensity=.8,[s,n]}function Bx(i,t){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/i);let n=e.getContext("2d"),s=e.height;n.fillStyle="#ece8dd",n.fillRect(0,0,1024,s);let r=(c,l,h)=>{n.fillStyle=h,n.beginPath(),n.moveTo(c,s),n.lineTo(c+l,s),n.lineTo(c+l+s*.62,0),n.lineTo(c+s*.62,0),n.fill()};r(120,210,"#d8322b"),r(345,78,"#0f8f88"),r(438,34,"#4b2a7b"),n.fillStyle="#dcd6c7",n.fillRect(0,s*.72,1024,s*.28);let o=n.createLinearGradient(0,s*.72,0,s);o.addColorStop(0,"rgba(90,80,60,.28)"),o.addColorStop(.35,"rgba(90,80,60,0)"),n.fillStyle=o,n.fillRect(0,s*.72,1024,s*.28);let a=new Mn(e);return a.colorSpace=Ae,a}function ju(){Nn=new Cs;let i={...Ho.polygon,sky:["#ffffff","#f1ede2","#d8d2c4"],dir:[.5,.75,.5],gnd:"#cfc8b8"};Qu(Nn,i,5),Nn.environmentIntensity=.9;let t=new ne(new He(40,40),new po({opacity:.33}));if(t.rotation.x=-Math.PI/2,t.receiveShadow=!0,Nn.add(t),!Be.sh){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(0,0,0,.5)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new ne(new He(2.6,5.4),new Re({map:new Mn(e),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.y=.004,Nn.add(r)}}var qs=new Pe(32,1.8,.1,100),en={yaw:.72,pitch:.17,dist:11};function Zs(i){Ys&&Ys.dispose(),Ai=new Si(Hn(i)),Ai.pos=[...Ai.com],Ai.sync(),Ai.rail=!0;for(let t of Ai.wheels)t.steer=t.i<2?.32:0;Ys=new Qi(Nn,Ai,zl(i))}var Wn=0,Sn=0;function $s(){let i=innerHeight>innerWidth*1.02;Xt("turn").classList.toggle("show",i&&!Yo),Ri.classList.toggle("rot",i&&Yo),Wn=Ri.clientWidth,Sn=Ri.clientHeight,!(!Wn||!Sn||!ke)&&(ke.setPixelRatio(Math.max(.6,Math.min(Be.pr,devicePixelRatio||1)*$o)),ke.setSize(Wn,Sn,!1),fe.c.aspect=qs.aspect=Wn/Sn,fe.c.updateProjectionMatrix(),qs.updateProjectionMatrix(),Nn&&(Nn.background?.dispose?.(),Nn.background=Bx(Wn,Sn)),i&&!Yo&&we==="hud"&&Je("pause"))}function Je(i){i==="settings"&&(Ol=we==="pause"?"pause":"menu"),we=i,Ko.clear(),document.querySelectorAll(".scr").forEach(t=>t.classList.toggle("show",t.id===i)),Fl.drop(),$e.set(i==="hud"),i==="menu"&&(kl(),nn=hn.findIndex(t=>t.id===Zt.car),Zs(Zt.car)),i==="garage"&&(Zs(hn[nn].id),en.yaw=.72,en.pitch=.17,Js()),i==="maps"&&tf(),i==="settings"&&ef(),i==="pause"&&(Xt("pInfo").textContent=`${Fs(Zt.map).name}. \u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u043D\u043E\u0441: ${Math.round(Zt.best)} \u043E\u0447\u043A\u043E\u0432.`)}var kl=()=>{Xt("selCar").textContent=Hn(Zt.car).name,Xt("selMap").textContent="\u041A\u0430\u0440\u0442\u0430: "+Fs(Zt.map).name};function Js(){let i=hn[nn];Xt("gName").textContent=i.name,Xt("gA").textContent=`${i.type}, ${yu[i.drive]} \u043F\u0440\u0438\u0432\u043E\u0434`,Xt("gB").textContent=`${i.hp} \u043B. \u0441., ${i.mass} \u043A\u0433`,Xt("pick").textContent=i.id===Zt.car?"\u0412\u042B\u0411\u0420\u0410\u041D\u0410":"\u0412\u042B\u0411\u0420\u0410\u0422\u042C";let t=Xt("strip");[...t.children].forEach((n,s)=>n.classList.toggle("on",s===nn));let e=t.children[nn];e&&t.scrollTo({left:e.offsetLeft-t.clientWidth/2+56,behavior:"smooth"}),[...Xt("colors").children].forEach(n=>n.classList.toggle("on",n.dataset.c===zl(i.id)))}function tf(){let i=Xt("mapg");if(!i.children.length)for(let t in To){let e=Fs(t),n=document.createElement("button");n.innerHTML=`<div class="im"></div><div class="tx"><span class="nm">${e.name}</span>${e.desc}</div>`,n.firstChild.style.backgroundImage=`url(${Rl(e,260).canvas.toDataURL("image/jpeg",.85)})`,n.dataset.map=t,n.onclick=()=>{Zt.map=t,ts(),tf(),kl(),Je("menu")},i.append(n)}[...i.children].forEach(t=>t.classList.toggle("on",t.dataset.map===Zt.map))}function ef(){let i=(t,e)=>[...Xt(t).children].forEach(n=>n.classList.toggle("on",n.dataset.v===String(e)));i("sQ",Zt.quality),i("sS",Zt.sound?1:0),i("sA",Zt.assist?1:0),i("sF",Zt.fps?1:0),Xt("vol").value=Math.round(Zt.volume*100)}var Nl=0;function ri(i,t=2){let e=Xt("msg");e.textContent=i,e.style.display="block",Nl=t}function nf(){if(Gt){for(let i of Gt.views)i.dispose(Gt.world);Gt.map3.dispose(),Gt.fx.dispose(),tn.environment?.dispose(),Gt=null,tn=null}}function Hx(){Xt("lt").textContent=`\u0421\u0442\u0440\u043E\u044E \u043A\u0430\u0440\u0442\u0443 \xAB${Fs(Zt.map).name}\xBB\u2026`,Je("load"),setTimeout(()=>{try{sf(),Je("hud")}catch(i){console.error(i),Xt("lt").textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443: "+i.message,setTimeout(()=>Je("menu"),2500)}},60)}function sf(){nf(),tn=new Cs;let i=Fs(Zt.map),t=Ho[i.id];tn.fog=new ho(new Bt(t.sky[2]).lerp(new Bt(t.sky[1]),.5),...t.fog),[Ul,Ox]=Qu(tn,t,30);let e=new Io(i),n=Xu(i,tn,Be),s=e.add(new Si(Hn(Zt.car)));s.assist=Zt.assist;let r=[new Qi(tn,s,zl(Zt.car))];for(let h of i.parked){let f=e.add(new Si(Hn(h.car)));f.parked=!0,f.reset(h.x,i.height(h.x,h.z),h.z,h.yaw),r.push(new Qi(tn,f,h.color||Hn(h.car).color,!1))}let o=i.spawn;s.reset(o.x,i.height(o.x,o.z),o.z,o.yaw);let a=i.traffic?new Do(e,s,Be.tr):null;if(a)for(let h of a.drivers)r.push(new Qi(tn,h.v,h.v.color,!1));let c=new vi(.19,.7,10);c.translate(0,0,0);let l=new be({color:"#e4572e",roughness:.6});e.cones=i.cones.map(([h,f])=>{let u=new ne(c,l);u.castShadow=!0;let m=i.height(h,f);return u.position.set(h,m+.35,f),tn.add(u),{x:h,y:m,z:f,m:u,d:null}}),Gt={world:e,map:i,map3:n,v:s,views:r,traffic:a,fx:new Vo(tn,Be.part),mini:Rl(i,208),drift:0,hold:0,last:0,t:0},r.forEach(h=>h.update(0)),fe.snap(s),Hl(1),Bl(),ke.shadowMap.enabled=Be.sh>0,ke.compile(tn,fe.c)}function Bl(){let i=Gt?.v.flight,t=!!i?.on;Xt("flyB").hidden=!i,Xt("flyB").textContent=t?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u0437\u043B\u0435\u0442\u0435\u0442\u044C",Xt("flyB").classList.toggle("on",t),Xt("flyB").setAttribute("aria-pressed",t),Ri.classList.toggle("fly",t),Xt("handB").textContent=t?"\u0412\u0432\u0435\u0440\u0445":"\u0420\u0443\u0447\u043D\u0438\u043A",Xt("gearT").textContent=t?"\u0432\u044B\u0441\u043E\u0442\u0430, \u043C:":"\u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430",Gt&&(Gt.flyOn=t)}var Jo=i=>Gt.views.find(t=>t.v===i);function Zu(){if(!Gt)return;let i=Gt.v,t=[...i.v];return i.repair(),Jo(i).restore(Gt.world),i.sleep=!1,ri("\u041C\u0430\u0448\u0438\u043D\u0430 \u043A\u0430\u043A \u043D\u043E\u0432\u0430\u044F",1.3),t}function Vx(){if(!Gt)return;let i=Gt.v,t=Gt.map,[e,n]=Lo(Gt.world,i.pos[0],i.pos[2],2.7,i);i.place(e,t.height(e,n),n,i.yaw,!0),fe.snap(i)}function rf(){let i=Gt.v,t=Gt.map.spawn;Jo(i).restore(Gt.world),i.repair();let[e,n]=Lo(Gt.world,t.x,t.z,2.7,i);i.reset(e,Gt.map.height(e,n),n,t.yaw);for(let s of Gt.world.cones)if(s.d){let r=Gt.world.debris.indexOf(s.d);r>=0&&Gt.world.debris.splice(r,1),s.d=null,s.m.position.set(s.x,s.y+.35,s.z),s.m.quaternion.identity()}for(let s of Gt.views)if(s.v.parked&&!s.v.isTraffic&&s.v!==i){let r=Gt.map.parked[Gt.views.indexOf(s)-1];s.restore(Gt.world),s.v.reset(r.x,Gt.map.height(r.x,r.z),r.z,r.yaw)}Gt.fx.clear(),fe.snap(i),Hl(1),Gt.drift=0,Gt.hold=0}var Gx=.2;function Hl(i){Xs=i,Xt("slowB").classList.toggle("on",i!==1),Xt("slowB").setAttribute("aria-pressed",i!==1)}var wn={play:Hx,pause:()=>Je("pause"),resume:()=>Je("hud"),back:()=>Je(Ol),menu:()=>{Je("menu"),nf()},cam:()=>{fe.drop(),fe.mode=(fe.mode+1)%4,ri(["\u041A\u0430\u043C\u0435\u0440\u0430: \u0441\u0437\u0430\u0434\u0438","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0441 \u043A\u0430\u043F\u043E\u0442\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430"][fe.mode],1)},repair:Zu,repairx:()=>{Zu(),wn.resume()},recover:Vx,restart:()=>{rf(),wn.resume()},slow:()=>Hl(Xs===1?Gx:1),fly:()=>{let i=Gt?.v.flight;if(i){if(Gt.v.engine<.1&&!i.on){ri("\u0411\u0430\u0442\u0430\u0440\u0435\u044F \u0440\u0430\u0437\u0431\u0438\u0442\u0430: \u043D\u0443\u0436\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442",1.6);return}i.toggle(),Bl(),ri(i.on?"\u041F\u043E\u043B\u0451\u0442: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \xAB\u0412\u0432\u0435\u0440\u0445\xBB, \u0433\u0430\u0437 \u2014 \u0432\u043F\u0435\u0440\u0451\u0434":i.alt>2?"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B!":"\u0415\u0434\u0435\u043C \u043F\u043E \u0437\u0435\u043C\u043B\u0435",1.6)}},full:async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}let i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(!t)throw 0;await t.call(i);try{await window.screen.orientation?.lock?.("landscape")}catch{}}catch{ri("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0434\u0430\u0451\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u2014 \u0438\u0433\u0440\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0438 \u0442\u0430\u043A",2.5),Xt("sQ").scrollIntoView?.()}}};Ri.addEventListener("click",i=>{$e.unlock();let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.go)Je(e.go);else if(e.do)wn[e.do]();else if(e.car)nn=(nn+ +e.car+hn.length)%hn.length,Zs(hn[nn].id),Js();else if(e.view){let n=[[0,.1],[Math.PI/2,.08],[Math.PI,.12],[.001,1.45]][e.view];en.yaw=n[0],en.pitch=n[1]}});Xt("pick").onclick=()=>{Zt.car=hn[nn].id,ts(),Js(),Je("menu")};hn.forEach((i,t)=>{let e=document.createElement("button");e.innerHTML=Nu(i)+i.name,e.onclick=()=>{nn=t,Zs(i.id),Js()},Xt("strip").append(e)});mr.forEach(i=>{let t=document.createElement("button");t.style.background=i,t.dataset.c=i,t.setAttribute("aria-label","\u0426\u0432\u0435\u0442 "+i),t.onclick=()=>{Zt.colors[hn[nn].id]=i,ts(),Ys.setColor(i),Js()},Xt("colors").append(t)});var Qo=(i,t)=>Xt(i).addEventListener("click",e=>{let n=e.target.dataset.v;n!==void 0&&(t(n),ts(),ef())});Qo("sQ",i=>{if(Zt.quality=i,Be=Ku[i],$o=1,wl(Be.ph),ju(),Zs(hn[nn].id),Gt){let t={p:[...Gt.v.pos],y:Gt.v.yaw};sf();let[e,n]=Lo(Gt.world,t.p[0],t.p[2],2.7,Gt.v);Gt.v.place(e,Gt.map.height(e,n),n,t.y),fe.snap(Gt.v)}$s()});Qo("sS",i=>{Zt.sound=$e.enabled=i==="1",$e.sync()});Qo("sA",i=>{Zt.assist=i==="1",Gt&&(Gt.v.assist=Zt.assist)});Qo("sF",i=>{Zt.fps=i==="1",Xt("fps").textContent=""});Xt("vol").oninput=i=>{Zt.volume=$e.vol=i.target.value/100,$e.sync(),ts()};Ko.on.blur=()=>{we==="hud"?Je("pause"):$e.set(!1),Fl.drop()};Ko.on.key=i=>{if($e.unlock(),we==="hud"){let t={KeyR:wn.recover,KeyF:wn.repair,KeyC:wn.cam,KeyV:wn.slow,KeyG:wn.fly,Escape:wn.pause}[i];return t?(t(),!0):/Arrow|Space|Key[WASDQ]/.test(i)}if(i==="Escape"){let t={pause:wn.resume,settings:wn.back,garage:()=>Je("menu"),maps:()=>Je("menu")}[we];return t?.(),!0}if(we==="garage"&&(i==="ArrowLeft"||i==="ArrowRight"))return nn=(nn+(i==="ArrowLeft"?-1:1)+hn.length)%hn.length,Zs(hn[nn].id),Js(),!0};{let i=new Map,t=0,e=r=>Ri.classList.contains("rot")?[r.clientY,-r.clientX]:[r.clientX,r.clientY],n=()=>we==="garage"||we==="menu";Fl.drop=()=>{i.clear(),t=0,fe.hold(!1)},Ri.addEventListener("pointerdown",r=>{r.target.closest("button,[data-act]")||!(we==="hud"||n())||(i.set(r.pointerId,e(r)),t=0,we==="hud"&&fe.hold(!0))}),addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!o)return;let a=e(r),c=a[0]-o[0],l=a[1]-o[1];if(i.set(r.pointerId,a),i.size>=2){let[h,f]=[...i.values()],u=Math.hypot(h[0]-f[0],h[1]-f[1]);t>0&&u>0&&(we==="hud"?fe.zoom(t/u):en.dist=Math.max(3,Math.min(24,en.dist*t/u))),t=u;return}we==="hud"?fe.turn(c,l):(en.yaw-=c*.008,en.pitch=Math.max(.03,Math.min(1.45,en.pitch+l*.006)))});let s=r=>{i.delete(r.pointerId)&&(t=0,i.size||fe.hold(!1))};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("wheel",r=>{we==="hud"&&fe.zoom(1+Math.max(-.5,Math.min(.5,r.deltaY*.001)))},{passive:!0})}Xt("rotB").onclick=()=>{Yo=!0,$s()};addEventListener("resize",$s);addEventListener("orientationchange",()=>setTimeout($s,250));var Pl=i=>i>.85?"#15171c":i>.55?"#d9a21b":i>0?"#d8322b":"none";function Wx(){let i=Gt,t=i.world,e=i.v;for(let n of t.events){let s=n.pos||n.car?.pos,r=s?Math.hypot(s[0]-e.pos[0],s[2]-e.pos[2]):0;if(n.type==="hit"){$e.hit(n.speed,n.kind,r);for(let o of[n.car,n.other])if(o?.spec.bricks){let a=Jo(o)?.onEvent(n,t);a&&$e.clatter(a,r)}if(n.speed>3&&r<60&&((n.kind!=="ground"||n.speed>5)&&i.fx.sparks(n.pos,n.n,n.car.v,Math.min(16,n.speed*.8)),n.kind==="ground"&&i.map.surface(s[0],s[2]).off))for(let o=0;o<5;o++)i.fx.dust(...s,1,n.car.v);(n.car===e||n.other===e)&&(fe.shake=Math.min(.5,fe.shake+n.speed*.02),n.speed>4&&(i.hold=0,i.drift=0))}else n.type==="panel"||n.type==="wheel"?(Jo(n.car)?.onEvent(n,t),n.car===e&&(n.type==="wheel"||n.state===2)&&ri(n.type==="wheel"?"\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E \u043A\u043E\u043B\u0435\u0441\u043E":`\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E: ${Ru[n.panel]}`,1.4)):n.type==="glass"&&n.state===3?(i.fx.shards(n.car.toWorld(0,n.car.shape.H*.85,0,[0,0,0]),n.car.v,Math.min(26,Be.part/5)),$e.hit(9,"glass",r)):n.type==="landed"?ri("\u041C\u044F\u0433\u043A\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430!",1.4):n.type==="horn"?r<40&&$e.horn():n.type==="cone"&&$e.hit(3,"cone",r)}t.events.length=0}function Xx(i){let t=Gt,e=t.map;for(let n of t.world.cars)if(!(n.rail||n.sleep)&&!(n!==t.v&&Math.hypot(n.pos[0]-t.v.pos[0],n.pos[2]-t.v.pos[2])>60)){for(let s of n.wheels){let r=n.uid=n.uid||++qx,o=r*4+s.i;s.w=n.spec.ww*.9;let a=s.contact?s.slip:0,c=s.surf?.off,l=s.surf?.mu<.2;t.fx.mark(o,s,null,l?0:c?n.speed>1&&s.contact?.35:0:a>.12?Math.min(1,a*1.6):0,c?[.2,.15,.1]:[.03,.03,.035],e),!c&&!l&&a>.2&&Math.random()<i*34*a*(Be.part/200)&&t.fx.smoke(...s.cp,Math.min(1,a*1.5),n.v),c&&s.contact&&Math.random()<i*(n.speed*.5+a*22)*(Be.part/220)&&t.fx.dust(...s.cp,.5+a*.5,n.v,s.surf.mu<.5)}if(n.flight?.on&&n.flight.alt<7&&Math.random()<i*60*(Be.part/220)*n.flight.level){let s=Math.random()*4|0,r=Math.random()*6.28,o=3+(7-n.flight.alt)*.7,[a,c]=n.flight.at[s],l=n.toWorld(a,0,c,[0,0,0]),h=n.flight.ground(e,l[0],l[1],l[2]),f=e.surface(l[0],l[2]).off,u=1-n.flight.alt/7;t.fx.emit(l[0],h+.15,l[2],Math.cos(r)*o,.4+Math.random()*.8,Math.sin(r)*o,1.1,.35,2.4,...f?[.68,.57,.42]:[.82,.82,.83],(f?.3:.15)*u,0,1.6)}if(n.scrape>3&&n.scrapeP&&Math.random()<i*26&&t.fx.sparks(n.scrapeP,[0,.5,0],n.v,2),n.engine<.55&&Math.random()<i*9){let s=n.toWorld(0,n.shape.shoulder(n.shape.zAF),n.spec.engine==="mid"?n.shape.zAR:n.shape.zAF,[0,0,0]),r=n.engine<.25?.3:.8;t.fx.emit(s[0],s[1],s[2],Math.random()-.5,1.5,Math.random()-.5,2.2,.3,2.4,r,r,r,.13,-.4,1)}}}var qx=0;function Yx(i){let t=Gt,e=t.v,n=Math.abs(e.slipAngle)*57.3,s=e.speed>7&&e.fwd>2&&n>12&&n<100&&e.air<3;s?(t.drift+=n*e.speed*i*.25,t.hold=1):t.hold>0&&(t.hold-=i,t.hold<=0&&(t.drift>Zt.best&&(Zt.best=t.drift,ts(),t.drift>300&&ri("\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0437\u0430\u043D\u043E\u0441\u0430: "+Math.round(t.drift),1.8)),t.drift=0));let r=Xt("pts");t.drift>30?r.innerHTML=`${Math.round(t.drift)}<small>${s?Math.round(n)+"\xB0":"\u0437\u0430\u043D\u043E\u0441 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D"}</small>`:r.firstChild&&(r.textContent="")}var $u=0;function Zx(i){let t=Gt,e=t.v;if(Xt("spd").textContent=Math.round(e.speed*3.6),e.flight&&t.flyOn!==e.flight.on&&Bl(),Xt("gear").textContent=e.flight?.on?Math.round(e.flight.alt):e.reverse?"R":e.gear,Xt("rpm").style.width=Math.min(100,e.rpm/e.red*100)+"%",($u-=i)>0)return;$u=.12,t.dv!==e.damageVersion&&(t.dv=e.damageVersion,e.wheels.forEach((o,a)=>Xt("d"+a).setAttribute("fill",o.attached?Pl(o.health):"none")),Xt("dE").setAttribute("fill",Pl(Math.max(.01,e.engine))),Xt("dT").setAttribute("fill",Pl(Math.max(.01,e.trans))),Xt("why").style.display=e.reason?"block":"none",Xt("why").textContent=e.reason);let n=Xt("mini").getContext("2d"),s=t.mini;n.drawImage(s.canvas,0,0);let r=(o,a,c)=>{n.fillStyle=c,n.beginPath(),n.arc(s.px(o[0]),s.pz(o[2]),a,0,7),n.fill()};for(let o of t.world.cars)o!==e&&r(o.pos,3.5,o.maxHit>.05?"#d8322b":"#fff");n.save(),n.translate(s.px(e.pos[0]),s.pz(e.pos[2])),n.rotate(-e.yaw),n.fillStyle="#15171c",n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(0,-11),n.lineTo(8,9),n.lineTo(-8,9),n.closePath(),n.fill(),n.stroke(),n.restore()}var Ju=0,qo=0,Ll=0,Dl=0,Zo={fps:0,ms:0};function of(i,t=!0){if(Nl>0&&(Nl-=i)<=0&&(Xt("msg").style.display="none"),we==="hud"){let e=Gt,n=e.v;Ko.read(i,n.input);let s=i*Xs;e.world.advance(s,Xs===1?12:48,Xs===1?si:Iu),Wx(),Xx(s),Yx(s),(n.pos[1]<-40||!isFinite(n.pos[0]))&&rf(),e.fx.update(s,Sn*ke.getPixelRatio());for(let o of e.views)o.update(s,e.world);for(let o of e.world.cones)o.d&&(o.m.position.set(...o.d.pos),o.m.quaternion.set(...o.d.q));e.views[0].setInside(fe.cabin,Xt("mini")),fe.update(n,e.world,i);let r=e.map3.theme.dir;Ul.target.position.set(...n.pos),Ul.position.set(n.pos[0]+r[0]*80,n.pos[1]+r[1]*80,n.pos[2]+r[2]*80),!fe.hood&&!fe.cabin?fe.c.setViewOffset(Wn,Sn,0,Sn*.09,Wn,Sn):fe.c.clearViewOffset(),$e.frame(n,Xs===1?1:.5),Zx(i),t&&(fe.cabin&&Zt.quality!=="low"&&(e.mf=(e.mf||0)+1)%3===1&&e.views[0].pit.reflect(ke,tn,e.views[0].root),ke.render(tn,fe.c))}else if(we==="pause"||we==="settings"&&Ol==="pause")t&&Gt&&ke.render(tn,fe.c);else if(Nn&&Ys){we==="menu"&&(en.yaw+=i*.12),Ys.update(i);let e=Ai.shape.L,n=(we==="garage"?en.dist*.9:8.4)*e/4.5,s=Math.cos(en.pitch),r=.55;qs.position.set(Math.sin(en.yaw)*s*n,r+Math.sin(en.pitch)*n,Math.cos(en.yaw)*s*n),qs.lookAt(0,r,0);let o=we==="menu"?.17:0,a=we==="garage"?.13:-.02;qs.setViewOffset(Wn,Sn,Wn*o,Sn*a,Wn,Sn),ke.shadowMap.enabled=Be.sh>0,t&&ke.render(Nn,qs)}}var Vl=function(i){requestAnimationFrame(e=>Vl(e));let t=Math.min(.1,(i-Ju)/1e3||.016);Ju=i,!Xt("turn").classList.contains("show")&&(of(t),qo+=t,Ll++,qo>.5&&(Zo.fps=Ll/qo,Zt.fps&&(Xt("fps").textContent=Math.round(Zo.fps)+" FPS"),we==="hud"&&Zo.fps<27?++Dl>5&&$o>.55&&($o*=.85,Dl=0,$s()):Dl=0,qo=Ll=0))};document.querySelectorAll(".scr").forEach(i=>i.classList.toggle("show",i.id==="load"));try{zx(),wl(Be.ph),$e.vol=Zt.volume,$e.enabled=Zt.sound,ju(),To[Zt.map]||(Zt.map="polygon"),Je("menu"),$s(),requestAnimationFrame(Vl),document.fonts?.ready.then(()=>kl())}catch(i){console.error(i),Xt("lt").textContent="\u041D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebGL 2. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0438\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."}window.DRIFT_PWA&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});window.D92={get G(){return Gt},go:Je,state:Zt,tick:of,stats:Zo,cam:fe,DO:wn,get screen(){return we},CARS:hn,renderer:()=>ke,stop(){Vl=()=>{}}};export{Zo as stats};
