var Tc="170";var Iu=0,yl=1,Pu=2;var Eh=1,Ac=2,zn=3,ai=0,ze=1,de=2,ri=0,is=1,vl=2,Ml=3,bl=4,Lu=5,Ei=100,Du=101,Uu=102,Nu=103,Fu=104,Ou=200,Bu=201,zu=202,ku=203,ca=204,la=205,Hu=206,Vu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,$u=214,ha=0,ua=1,fa=2,as=3,da=4,pa=5,ma=6,ga=7,Th=0,Ju=1,Ku=2,oi=0,Qu=1,ju=2,tf=3,Rc=4,ef=5,nf=6,sf=7;var Ah=300,cs=301,ls=302,xa=303,_a=304,ro=306,Ys=1e3,Ri=1001,ya=1002,an=1003,rf=1004;var sr=1005;var Rn=1006,Po=1007;var Ci=1008;var Gn=1009,Rh=1010,Ch=1011,Zs=1012,Cc=1013,Ii=1014,Cn=1015,Qs=1016,Ic=1017,Pc=1018,hs=1020,Ih=35902,Ph=1021,Lh=1022,yn=1023,Dh=1024,Uh=1025,ss=1026,us=1027,Lc=1028,Dc=1029,Nh=1030,Uc=1031;var Nc=1033,Cr=33776,Ir=33777,Pr=33778,Lr=33779,va=35840,Ma=35841,ba=35842,Sa=35843,wa=36196,Ea=37492,Ta=37496,Aa=37808,Ra=37809,Ca=37810,Ia=37811,Pa=37812,La=37813,Da=37814,Ua=37815,Na=37816,Fa=37817,Oa=37818,Ba=37819,za=37820,ka=37821,Dr=36492,Ha=36494,Va=36495,Fh=36283,Ga=36284,Wa=36285,Xa=36286;var Ur=2300,qa=2301,Lo=2302,Sl=2400,wl=2401,El=2402;var of=3200,af=3201;var Oh=0,cf=1,si="",Ce="srgb",ys="srgb-linear",oo="linear",he="srgb";var Hi=7680;var Tl=519,lf=512,hf=513,uf=514,Bh=515,ff=516,df=517,pf=518,mf=519,Al=35044;var Rl="300 es",Hn=2e3,Nr=2001,ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,Ya=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function gf(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function Os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],p=n[8],_=s[0],g=s[3],f=s[6],y=s[1],S=s[4],x=s[7],M=s[2],v=s[5],w=s[8];return r[0]=o*_+a*y+c*M,r[3]=o*g+a*S+c*v,r[6]=o*f+a*x+c*w,r[1]=l*_+h*y+u*M,r[4]=l*g+h*S+u*v,r[7]=l*f+h*x+u*w,r[2]=d*_+m*y+p*M,r[5]=d*g+m*S+p*v,r[8]=d*f+m*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,p=e*u+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new $t;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Fr("canvas");return i.style.display="block",i}var Cl={};function Ws(i){i in Cl||(Cl[i]=!0,console.warn(i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?oo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Il=[.64,.33,.3,.6,.15,.06],Pl=[.2126,.7152,.0722],Ll=[.3127,.329],Dl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ys]:{primaries:Il,whitePoint:Ll,transfer:oo,toXYZ:Dl,fromXYZ:Ul,luminanceCoefficients:Pl,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Il,whitePoint:Ll,transfer:he,toXYZ:Dl,fromXYZ:Ul,luminanceCoefficients:Pl,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var Vi,Za=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=Fr("canvas")),Vi.width=t.width,Vi.height=t.height;let n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mf=0,Or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fo(s[o].image)):r.push(Fo(s[o]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,je=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Rn,o=Ci,a=yn,c=Gn,l=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=js(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Ah;je.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],p=c[9],_=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,x=(m+1)/2,M=(f+1)/2,v=(h+d)/4,w=(u+_)/4,A=(p+g)/4;return S>x&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=w/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Or(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Br=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=p,t[e+3]=_;return}if(u!==_||c!==d||l!==m||h!==p){let g=1-a,f=c*d+l*m+h*p+u*_,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let M=Math.sqrt(S),v=Math.atan2(M,f*y);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M}let x=a*y;if(c=c*g+d*x,l=l*g+m*x,h=h*g+p*x,u=u*g+_*x,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*m-l*d,t[e+1]=c*p+h*d+l*u-a*m,t[e+2]=l*p+h*m+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),m=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*p,this._y=l*m*u-d*h*p,this._z=l*h*p+d*m*u,this._w=l*h*u-d*m*p;break;case"YXZ":this._x=d*h*u+l*m*p,this._y=l*m*u-d*h*p,this._z=l*h*p-d*m*u,this._w=l*h*u+d*m*p;break;case"ZXY":this._x=d*h*u-l*m*p,this._y=l*m*u+d*h*p,this._z=l*h*p+d*m*u,this._w=l*h*u-d*m*p;break;case"ZYX":this._x=d*h*u-l*m*p,this._y=l*m*u+d*h*p,this._z=l*h*p-d*m*u,this._w=l*h*u+d*m*p;break;case"YZX":this._x=d*h*u+l*m*p,this._y=l*m*u+d*h*p,this._z=l*h*p-d*m*u,this._w=l*h*u-d*m*p;break;case"XZY":this._x=d*h*u-l*m*p,this._y=l*m*u-d*h*p,this._z=l*h*p+d*m*u,this._w=l*h*u+d*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new Y,Nl=new fn,Xn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),or.subVectors(this.max,Bs),Gi.subVectors(t.a,Bs),Wi.subVectors(t.b,Bs),Xi.subVectors(t.c,Bs),Qn.subVectors(Wi,Gi),jn.subVectors(Xi,Wi),_i.subVectors(Gi,Xi);let e=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-_i.z,_i.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,_i.z,0,-_i.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-_i.y,_i.x,0];return!Bo(e,Gi,Wi,Xi,or)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,Gi,Wi,Xi,or))?!1:(ar.crossVectors(Qn,jn),e=[ar.x,ar.y,ar.z],Bo(e,Gi,Wi,Xi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Un=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],gn=new Y,rr=new Xn,Gi=new Y,Wi=new Y,Xi=new Y,Qn=new Y,jn=new Y,_i=new Y,Bs=new Y,or=new Y,ar=new Y,yi=new Y;function Bo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);let a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sf=new Xn,zs=new Y,zo=new Y,li=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(zo)),this.expandByPoint(zs.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new Y,ko=new Y,cr=new Y,ti=new Y,Ho=new Y,lr=new Y,Vo=new Y,zr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ko.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cr),a=ti.dot(this.direction),c=-ti.dot(cr),l=ti.lengthSq(),h=Math.abs(1-o*o),u,d,m,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ko).addScaledVector(cr,d),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Ho.subVectors(e,t),lr.subVectors(n,t),Vo.crossVectors(Ho,lr);let o=this.direction.dot(Vo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);let c=a*this.direction.dot(lr.crossVectors(ti,lr));if(c<0)return null;let l=a*this.direction.dot(Ho.cross(ti));if(l<0||c+l>o)return null;let h=-a*ti.dot(Vo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,m,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,m,p,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,m,p,_,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=p,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+p*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,p=l*h,_=l*u;e[0]=d+_*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,p=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=p*l-m,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=p*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,m=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=m*u-p,e[2]=p*u-m,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Ef)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ei.crossVectors(n,rn),ei.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ei.crossVectors(n,rn)),ei.normalize(),hr.crossVectors(rn,ei),s[0]=ei.x,s[4]=hr.x,s[8]=rn.x,s[1]=ei.y,s[5]=hr.y,s[9]=rn.y,s[2]=ei.z,s[6]=hr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],p=n[2],_=n[6],g=n[10],f=n[14],y=n[3],S=n[7],x=n[11],M=n[15],v=s[0],w=s[4],A=s[8],E=s[12],b=s[1],I=s[5],U=s[9],T=s[13],C=s[2],D=s[6],P=s[10],z=s[14],O=s[3],H=s[7],$=s[11],ot=s[15];return r[0]=o*v+a*b+c*C+l*O,r[4]=o*w+a*I+c*D+l*H,r[8]=o*A+a*U+c*P+l*$,r[12]=o*E+a*T+c*z+l*ot,r[1]=h*v+u*b+d*C+m*O,r[5]=h*w+u*I+d*D+m*H,r[9]=h*A+u*U+d*P+m*$,r[13]=h*E+u*T+d*z+m*ot,r[2]=p*v+_*b+g*C+f*O,r[6]=p*w+_*I+g*D+f*H,r[10]=p*A+_*U+g*P+f*$,r[14]=p*E+_*T+g*z+f*ot,r[3]=y*v+S*b+x*C+M*O,r[7]=y*w+S*I+x*D+M*H,r[11]=y*A+S*U+x*P+M*$,r[15]=y*E+S*T+x*z+M*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],p=t[3],_=t[7],g=t[11],f=t[15];return p*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*m-n*c*m)+_*(+e*c*m-e*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+g*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],p=t[12],_=t[13],g=t[14],f=t[15],y=u*g*l-_*d*l+_*c*m-a*g*m-u*c*f+a*d*f,S=p*d*l-h*g*l-p*c*m+o*g*m+h*c*f-o*d*f,x=h*_*l-p*u*l+p*a*m-o*_*m-h*a*f+o*u*f,M=p*u*c-h*_*c-p*a*d+o*_*d+h*a*g-o*u*g,v=e*y+n*S+s*x+r*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=y*w,t[1]=(_*d*r-u*g*r-_*s*m+n*g*m+u*s*f-n*d*f)*w,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*f+n*c*f)*w,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*m-n*c*m)*w,t[4]=S*w,t[5]=(h*g*r-p*d*r+p*s*m-e*g*m-h*s*f+e*d*f)*w,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*f-e*c*f)*w,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*m+e*c*m)*w,t[8]=x*w,t[9]=(p*u*r-h*_*r-p*n*m+e*_*m+h*n*f-e*u*f)*w,t[10]=(o*_*r-p*a*r+p*n*l-e*_*l-o*n*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*w,t[12]=M*w,t[13]=(h*_*s-p*u*s+p*n*d-e*_*d-h*n*g+e*u*g)*w,t[14]=(p*a*s-o*_*s-p*n*c+e*_*c+o*n*g-e*a*g)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,p=r*u,_=o*h,g=o*u,f=a*u,y=c*l,S=c*h,x=c*u,M=n.x,v=n.y,w=n.z;return s[0]=(1-(_+f))*M,s[1]=(m+x)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(m-x)*v,s[5]=(1-(d+f))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(p+S)*w,s[9]=(g-y)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),a=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,p;if(a===Hn)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Nr)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,m=(n+s)*h,p,_;if(a===Hn)p=(o+r)*u,_=-2*u;else if(a===Nr)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new Y,xn=new ce,wf=new Y(0,0,0),Ef=new Y(1,1,1),ei=new Y,hr=new Y,rn=new Y,Fl=new ce,Ol=new fn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tf=0,Bl=new Y,Yi=new fn,Fn=new ce,ur=new Y,ks=new Y,Af=new Y,Rf=new fn,zl=new Y(1,0,0),kl=new Y(0,1,0),Hl=new Y(0,0,1),Vl={type:"added"},Cf={type:"removed"},Zi={type:"childadded",child:null},Go={type:"childremoved",child:null},ke=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new In,n=new fn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new $t}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Hl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ks,ur,this.up):Fn.lookAt(ur,ks,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cf),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new Y(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new Y,On=new Y,Wo=new Y,Bn=new Y,$i=new Y,Ji=new Y,Gl=new Y,Xo=new Y,qo=new Y,Yo=new Y,Zo=new Me,$o=new Me,Jo=new Me,Ti=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),On.subVectors(n,e),Wo.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(On),c=_n.dot(Wo),l=On.dot(On),h=On.dot(Wo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zo.setScalar(0),$o.setScalar(0),Jo.setScalar(0),Zo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector($o,r.y),o.addScaledVector(Jo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),On.subVectors(t,e),_n.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$i.subVectors(s,n),Ji.subVectors(r,n),Xo.subVectors(t,n);let c=$i.dot(Xo),l=Ji.dot(Xo);if(c<=0&&l<=0)return e.copy(n);qo.subVectors(t,s);let h=$i.dot(qo),u=Ji.dot(qo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($i,o);Yo.subVectors(t,r);let m=$i.dot(Yo),p=Ji.dot(Yo);if(p>=0&&m<=p)return e.copy(r);let _=m*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ji,a);let g=h*p-m*u;if(g<=0&&u-h>=0&&m-p>=0)return Gl.subVectors(r,s),a=(u-h)/(u-h+(m-p)),e.copy(s).addScaledVector(Gl,a);let f=1/(g+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector($i,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=gf(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ko(o,r,t+1/3),this.g=Ko(o,r,t),this.b=Ko(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ne.fromWorkingColorSpace(Be.copy(this),t),Math.round(We(Be.r*255,0,255))*65536+Math.round(We(Be.g*255,0,255))*256+Math.round(We(Be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ce){ne.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(fr);let n=Uo(ni.h,fr.h,e),s=Uo(ni.s,fr.s,e),r=Uo(ni.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new kt;kt.NAMES=kh;var If=0,qn=class extends ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=js(),this.name="",this.blending=is,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=la,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tn=class extends qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new Y,dr=new jt,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var Hr=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pf=0,un=new ce,Qo=new ke,Ki=new Y,on=new Xn,Hs=new Xn,Re=new Y,ue=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Vr:Hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(on.min,Hs.min),on.expandByPoint(Re),Re.addVectors(on.max,Hs.max),on.expandByPoint(Re)):(on.expandByPoint(Hs.min),on.expandByPoint(Hs.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Re.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(t,l),Re.add(Ki)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new Y,c[A]=new Y;let l=new Y,h=new Y,u=new Y,d=new jt,m=new jt,p=new jt,_=new Y,g=new Y;function f(A,E,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),m.sub(d),p.sub(d);let I=1/(m.x*p.y-p.x*m.y);isFinite(I)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(I),a[A].add(_),a[E].add(_),a[b].add(_),c[A].add(g),c[E].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){let b=y[A],I=b.start,U=b.count;for(let T=I,C=I+U;T<C;T+=3)f(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let S=new Y,x=new Y,M=new Y,v=new Y;function w(A){M.fromBufferAttribute(s,A),v.copy(M);let E=a[A];S.copy(E),S.sub(M.multiplyScalar(M.dot(E))).normalize(),x.crossVectors(v,E);let I=x.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,I)}for(let A=0,E=y.length;A<E;++A){let b=y[A],I=b.start,U=b.count;for(let T=I,C=I+U;T<C;T+=3)w(t.getX(T+0)),w(t.getX(T+1)),w(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,h=new Y,u=new Y;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let f=0;f<h;f++)d[p++]=l[m++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wl=new ce,vi=new zr,pr=new li,Xl=new Y,mr=new Y,gr=new Y,xr=new Y,jo=new Y,_r=new Y,ql=new Y,yr=new Y,le=class extends ke{constructor(t=new ue,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(jo.fromBufferAttribute(u,t),o?_r.addScaledVector(jo,h):_r.addScaledVector(jo.sub(e),h))}e.add(_r)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(pr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(pr,Xl)===null||vi.origin.distanceToSquared(Xl)>(t.far-t.near)**2))&&(Wl.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],f=o[g.materialIndex],y=Math.max(g.start,m.start),S=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,M=S;x<M;x+=3){let v=a.getX(x),w=a.getX(x+1),A=a.getX(x+2);s=vr(this,f,t,n,l,h,u,v,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=p,f=_;g<f;g+=3){let y=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=vr(this,o,t,n,l,h,u,y,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],f=o[g.materialIndex],y=Math.max(g.start,m.start),S=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,M=S;x<M;x+=3){let v=x,w=x+1,A=x+2;s=vr(this,f,t,n,l,h,u,v,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=p,f=_;g<f;g+=3){let y=g,S=g+1,x=g+2;s=vr(this,o,t,n,l,h,u,y,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lf(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ai,a),c===null)return null;yr.copy(a),yr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yr);return l<e.near||l>e.far?null:{distance:l,point:yr.clone(),object:i}}function vr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,mr),i.getVertexPosition(c,gr),i.getVertexPosition(l,xr);let h=Lf(i,t,e,n,mr,gr,xr,ql);if(h){let u=new Y;Ti.getBarycoord(ql,mr,gr,xr,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,u,new jt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,u,new jt)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,u,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new Y,materialIndex:0};Ti.getNormal(mr,gr,xr,d.normal),h.face=d,h.barycoord=u}return h}var Pi=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(_,g,f,y,S,x,M,v,w,A,E){let b=x/w,I=M/A,U=x/2,T=M/2,C=v/2,D=w+1,P=A+1,z=0,O=0,H=new Y;for(let $=0;$<P;$++){let ot=$*I-T;for(let ct=0;ct<D;ct++){let Rt=ct*b-U;H[_]=Rt*y,H[g]=ot*S,H[f]=C,l.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[f]=v>0?1:-1,h.push(H.x,H.y,H.z),u.push(ct/w),u.push(1-$/A),z+=1}}for(let $=0;$<A;$++)for(let ot=0;ot<w;ot++){let ct=d+ot+D*$,Rt=d+ot+D*($+1),nt=d+(ot+1)+D*($+1),ht=d+(ot+1)+D*$;c.push(ct,Rt,ht),c.push(Rt,nt,ht),O+=6}a.addGroup(m,O,E),m+=O,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Df(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Uf={clone:fs,merge:Ge},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new Y,Yl=new jt,Zl=new jt,Ie=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Yl,Zl),e.subVectors(Zl,Yl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qi=-90,ji=1,Ka=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Qi,ji,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Qi,ji,t,e);r.layers=this.layers,this.add(r);let o=new Ie(Qi,ji,t,e);o.layers=this.layers,this.add(o);let a=new Ie(Qi,ji,t,e);a.layers=this.layers,this.add(a);let c=new Ie(Qi,ji,t,e);c.layers=this.layers,this.add(c);let l=new Ie(Qi,ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wr=class extends je{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:ri});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Rn),new Ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ta=new Y,Of=new Y,Bf=new $t,kn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ta.subVectors(n,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bf.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new li,Mr=new Y,$s=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],m=s[8],p=s[9],_=s[10],g=s[11],f=s[12],y=s[13],S=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,g-m,x-f).normalize(),n[1].setComponents(c+r,d+l,g+m,x+f).normalize(),n[2].setComponents(c+o,d+h,g+p,x+y).normalize(),n[3].setComponents(c-o,d-h,g-p,x-y).normalize(),n[4].setComponents(c-a,d-u,g-_,x-S).normalize(),e===Hn)n[5].setComponents(c+a,d+u,g+_,x+S).normalize();else if(e===Nr)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<u.length;m++){let p=u[d],_=u[m];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let m=0,p=u.length;m<p;m++){let _=u[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cn=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,m=[],p=[],_=[],g=[];for(let f=0;f<h;f++){let y=f*d-o;for(let S=0;S<l;S++){let x=S*u-r;p.push(x,-y,0),_.push(0,0,1),g.push(S/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let S=y+l*f,x=y+l*(f+1),M=y+1+l*(f+1),v=y+1+l*f;m.push(S,x,v),m.push(x,M,v)}this.setIndex(m),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,Bd=`struct PhysicalMaterial {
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
}`,zd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$d=`#if defined( USE_POINTS_UV )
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
#endif`,Jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:kf,alphahash_pars_fragment:Hf,alphamap_fragment:Vf,alphamap_pars_fragment:Gf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:$f,begin_vertex:Jf,beginnormal_vertex:Kf,bsdfs:Qf,iridescence_fragment:jf,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:od,color_pars_vertex:ad,color_vertex:cd,common:ld,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:fd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:xd,envmap_fragment:_d,envmap_common_pars_fragment:yd,envmap_pars_fragment:vd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Ld,envmap_vertex:bd,fog_vertex:Sd,fog_pars_vertex:wd,fog_fragment:Ed,fog_pars_fragment:Td,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Id,lights_pars_begin:Pd,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ud,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:kd,lights_fragment_end:Hd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:Zd,map_particle_pars_fragment:$d,metalnessmap_fragment:Jd,metalnessmap_pars_fragment:Kd,morphinstance_vertex:Qd,morphcolor_vertex:jd,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:op,normal_vertex:ap,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:xp,dithering_pars_fragment:_p,roughnessmap_fragment:yp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:bp,shadowmap_vertex:Sp,shadowmask_pars_fragment:wp,skinbase_vertex:Ep,skinning_pars_vertex:Tp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Ip,tonemapping_fragment:Pp,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:kp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Gp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:Zp,equirect_vert:$p,equirect_frag:Jp,linedashed_vert:Kp,linedashed_frag:Qp,meshbasic_vert:jp,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:c0,meshphysical_vert:l0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:_0},wt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},An={basic:{uniforms:Ge([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ge([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ge([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ge([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ge([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ge([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ge([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ge([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ge([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ge([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ge([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ge([wt.common,wt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ge([wt.lights,wt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};An.physical={uniforms:Ge([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var br={r:0,b:0,g:0},bi=new In,y0=new ce;function v0(i,t,e,n,s,r,o){let a=new kt(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function p(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1,x=p(y);x===null?f(a,c):x&&x.isColor&&(f(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,S){let x=p(S);x&&(x.isCubeTexture||x.mapping===ro)?(h===void 0&&(h=new le(new Pi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:fs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,v,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(S.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(bi)),h.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,(u!==x||d!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new le(new cn(2,2),new dn({name:"BackgroundMaterial",uniforms:fs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,S){y.getRGB(br,Hh(i)),n.buffers.color.setClear(br.r,br.g,br.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:_,addToRenderList:g}}function M0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,I,U,T,C){let D=!1,P=u(T,U,I);r!==P&&(r=P,l(r.object)),D=m(b,T,U,C),D&&p(b,T,U,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(b,I,U,T),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,U){let T=U.wireframe===!0,C=n[b.id];C===void 0&&(C={},n[b.id]=C);let D=C[I.id];D===void 0&&(D={},C[I.id]=D);let P=D[T];return P===void 0&&(P=d(c()),D[T]=P),P}function d(b){let I=[],U=[],T=[];for(let C=0;C<e;C++)I[C]=0,U[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:T,object:b,attributes:{},index:null}}function m(b,I,U,T){let C=r.attributes,D=I.attributes,P=0,z=U.getAttributes();for(let O in z)if(z[O].location>=0){let $=C[O],ot=D[O];if(ot===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),$===void 0||$.attribute!==ot||ot&&$.data!==ot.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(b,I,U,T){let C={},D=I.attributes,P=0,z=U.getAttributes();for(let O in z)if(z[O].location>=0){let $=D[O];$===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let ot={};ot.attribute=$,$&&$.data&&(ot.data=$.data),C[O]=ot,P++}r.attributes=C,r.attributesNum=P,r.index=T}function _(){let b=r.newAttributes;for(let I=0,U=b.length;I<U;I++)b[I]=0}function g(b){f(b,0)}function f(b,I){let U=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;U[b]=1,T[b]===0&&(i.enableVertexAttribArray(b),T[b]=1),C[b]!==I&&(i.vertexAttribDivisor(b,I),C[b]=I)}function y(){let b=r.newAttributes,I=r.enabledAttributes;for(let U=0,T=I.length;U<T;U++)I[U]!==b[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function S(b,I,U,T,C,D,P){P===!0?i.vertexAttribIPointer(b,I,U,C,D):i.vertexAttribPointer(b,I,U,T,C,D)}function x(b,I,U,T){_();let C=T.attributes,D=U.getAttributes(),P=I.defaultAttributeValues;for(let z in D){let O=D[z];if(O.location>=0){let H=C[z];if(H===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let $=H.normalized,ot=H.itemSize,ct=t.get(H);if(ct===void 0)continue;let Rt=ct.buffer,nt=ct.type,ht=ct.bytesPerElement,xt=nt===i.INT||nt===i.UNSIGNED_INT||H.gpuType===Cc;if(H.isInterleavedBufferAttribute){let mt=H.data,Et=mt.stride,yt=H.offset;if(mt.isInstancedInterleavedBuffer){for(let Z=0;Z<O.locationSize;Z++)f(O.location+Z,mt.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Z=0;Z<O.locationSize;Z++)g(O.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Z=0;Z<O.locationSize;Z++)S(O.location+Z,ot/O.locationSize,nt,$,Et*ht,(yt+ot/O.locationSize*Z)*ht,xt)}else{if(H.isInstancedBufferAttribute){for(let mt=0;mt<O.locationSize;mt++)f(O.location+mt,H.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let mt=0;mt<O.locationSize;mt++)g(O.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let mt=0;mt<O.locationSize;mt++)S(O.location+mt,ot/O.locationSize,nt,$,ot*ht,ot/O.locationSize*mt*ht,xt)}}else if(P!==void 0){let $=P[z];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(O.location,$);break;case 3:i.vertexAttrib3fv(O.location,$);break;case 4:i.vertexAttrib4fv(O.location,$);break;default:i.vertexAttrib1fv(O.location,$)}}}}y()}function M(){A();for(let b in n){let I=n[b];for(let U in I){let T=I[U];for(let C in T)h(T[C].object),delete T[C];delete I[U]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let U in I){let T=I[U];for(let C in T)h(T[C].object),delete T[C];delete I[U]}delete n[b.id]}function w(b){for(let I in n){let U=n[I];if(U[b.id]===void 0)continue;let T=U[b.id];for(let C in T)h(T[C].object),delete T[C];delete U[b.id]}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function b0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let p=0;p<u;p++)m+=h[p];e.update(m,n,1)}function c(l,h,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Cn&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:M,maxSamples:v}}function w0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,S=y*4,x=f.clippingState||null;c.value=x,x=h(p,d,S,m);for(let M=0;M!==S;++M)x[M]=e[M];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let f=m+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=m;S!==_;++S,x+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function E0(i){let t=new WeakMap;function e(o,a){return a===xa?o.mapping=cs:a===_a&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===_a)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xr=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ns=4,$l=[.125,.215,.35,.446,.526,.582],Ai=20,ea=new Xr,Jl=new kt,na=null,ia=0,sa=0,ra=!1,wi=(1+Math.sqrt(5))/2,ts=1/wi,Kl=[new Y(-wi,ts,0),new Y(wi,ts,0),new Y(-ts,0,wi),new Y(ts,0,wi),new Y(0,wi,-ts),new Y(0,wi,ts),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Qs,format:yn,colorSpace:ys,depthBuffer:!1},s=Ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=A0(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){let a=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jl),h.toneMapping=oi,h.autoClear=!1;let m=new tn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),p=new le(new Pi,m),_=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,_=!0):(m.color.copy(Jl),_=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let S=this._cubeSize;Sr(s,y*S,f>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cs||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Sr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kl[(s-r-1)%Kl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ai-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Ai;g>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ai}`);let f=[],y=0;for(let w=0;w<Ai;++w){let A=w/_,E=Math.exp(-A*A/2);f.push(E),w===0?y+=E:w<g&&(y+=2*E)}for(let w=0;w<f.length;w++)f[w]=f[w]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=p,d.mipInt.value=S-n;let x=this._sizeLods[s],M=3*x*(s>S-ns?s-S+ns:0),v=4*(this._cubeSize-x);Sr(e,M,v,3*x,2*x),c.setRenderTarget(e),c.render(u,ea)}};function T0(i){let t=[],e=[],n=[],s=i,r=i-ns+1+$l.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ns?c=$l[o-i+ns-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,p=6,_=3,g=2,f=1,y=new Float32Array(_*p*m),S=new Float32Array(g*p*m),x=new Float32Array(f*p*m);for(let v=0;v<m;v++){let w=v%3*2/3-1,A=v>2?0:-1,E=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(E,_*p*v),S.set(d,g*p*v);let b=[v,v,v,v,v,v];x.set(b,f*p*v)}let M=new ue;M.setAttribute("position",new se(y,_)),M.setAttribute("uv",new se(S,g)),M.setAttribute("faceIndex",new se(x,f)),t.push(M),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ql(i,t,e){let n=new Wn(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A0(i,t,e){let n=new Float32Array(Ai),s=new Y(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function jl(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function th(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===xa||c===_a,h=c===cs||c===ls;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function C0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let g=0,f=_.length;g<f;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let p in m){let _=m[p];for(let g=0,f=_.length;g<f;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,p=u.attributes.position,_=0;if(m!==null){let y=m.array;_=m.version;for(let S=0,x=y.length;S<x;S+=3){let M=y[S+0],v=y[S+1],w=y[S+2];d.push(M,v,v,w,w,M)}}else if(p!==void 0){let y=p.array;_=p.version;for(let S=0,x=y.length/3-1;S<x;S+=3){let M=S+0,v=S+1,w=S+2;d.push(M,v,v,w,w,M)}}else return;let g=new(zh(d)?Vr:Hr)(d,1);g.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function P0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function l(d,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,d*o,p),e.update(m,n,p))}function h(d,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,p);let g=0;for(let f=0;f<p;f++)g+=m[f];e.update(g,n,1)}function u(d,m,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,m[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,_,0,p);let f=0;for(let y=0;y<p;y++)f+=m[y]*_[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;m===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let v=new Float32Array(x*M*4*u),w=new Br(v,x,M,u);w.type=Cn,w.needsUpdate=!0;let A=S*4;for(let b=0;b<u;b++){let I=g[b],U=f[b],T=y[b],C=x*M*4*b;for(let D=0;D<I.count;D++){let P=D*A;m===!0&&(s.fromBufferAttribute(I,D),v[C+P+0]=s.x,v[C+P+1]=s.y,v[C+P+2]=s.z,v[C+P+3]=0),p===!0&&(s.fromBufferAttribute(U,D),v[C+P+4]=s.x,v[C+P+5]=s.y,v[C+P+6]=s.z,v[C+P+7]=0),_===!0&&(s.fromBufferAttribute(T,D),v[C+P+8]=s.x,v[C+P+9]=s.y,v[C+P+10]=s.z,v[C+P+11]=T.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new jt(x,M)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let p=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var qr=class extends je{constructor(t,e,n,s,r,o,a,c,l,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Ii),n===void 0&&h===us&&(n=hs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gh=new je,eh=new qr(1,1),Wh=new Br,Xh=new Ja,qh=new Wr,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ao(i,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Ee(e,n)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),Ee(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),Ee(e,n)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Bh,r=eh):r=Gh,e.setTexture2D(t||r,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xh,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qh,s)}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wh,s)}function tm(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return j0}}function em(i,t){i.uniform1fv(this.addr,t)}function nm(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function im(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function sm(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function rm(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function om(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function am(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cm(i,t){i.uniform1iv(this.addr,t)}function lm(i,t){i.uniform2iv(this.addr,t)}function hm(i,t){i.uniform3iv(this.addr,t)}function um(i,t){i.uniform4iv(this.addr,t)}function fm(i,t){i.uniform1uiv(this.addr,t)}function dm(i,t){i.uniform2uiv(this.addr,t)}function pm(i,t){i.uniform3uiv(this.addr,t)}function mm(i,t){i.uniform4uiv(this.addr,t)}function gm(i,t,e){let n=this.cache,s=t.length,r=ao(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gh,r[o])}function xm(i,t,e){let n=this.cache,s=t.length,r=ao(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xh,r[o])}function _m(i,t,e){let n=this.cache,s=t.length,r=ao(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qh,r[o])}function ym(i,t,e){let n=this.cache,s=t.length,r=ao(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wh,r[o])}function vm(i){switch(i){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return cm;case 35667:case 35671:return lm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return fm;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return ym}}var ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tm(e.type)}},tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vm(e.type)}},ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oa=/(\w+)(\])?(\[|\.)?/g;function ah(i,t){i.seq.push(t),i.map[t.id]=t}function Mm(i,t,e){let n=i.name,s=n.length;for(oa.lastIndex=0;;){let r=oa.exec(n),o=oa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ah(e,l===void 0?new ja(a,i,t):new tc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ec(a),ah(e,u)),e=u}}}var os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ch(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bm=37297,Sm=0;function wm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lh=new $t;function Em(i){ne._getMatrix(lh,ne.workingColorSpace,i);let t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wm(i.getShaderSource(t),o)}else return s}function Tm(i,t){let e=Em(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Am(i,t){let e;switch(t){case Qu:e="Linear";break;case ju:e="Reinhard";break;case tf:e="Cineon";break;case Rc:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wr=new Y;function Rm(){ne.getLuminanceCoefficients(wr);let i=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Im(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xs(i){return i!==""}function uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(Lm,Um)}var Dm=new Map;function Um(i,t){let e=Jt[t];if(e===void 0){let n=Dm.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}var Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(Nm,Fm)}function Fm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Om(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case ls:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function km(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Th:t="ENVMAP_BLENDING_MULTIPLY";break;case Ju:t="ENVMAP_BLENDING_MIX";break;case Ku:t="ENVMAP_BLENDING_ADD";break}return t}function Hm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Vm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Om(e),l=Bm(e),h=zm(e),u=km(e),d=Hm(e),m=Cm(e),p=Im(r),_=s.createProgram(),g,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xs).join(`
`),f.length>0&&(f+=`
`)):(g=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),f=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?Am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Tm("linearToOutputTexel",e.outputColorSpace),Rm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=nc(o),o=uh(o,e),o=fh(o,e),a=nc(a),a=uh(a,e),a=fh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=y+g+o,x=y+f+a,M=ch(s,s.VERTEX_SHADER,S),v=ch(s,s.FRAGMENT_SHADER,x);s.attachShader(_,M),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_).trim(),T=s.getShaderInfoLog(M).trim(),C=s.getShaderInfoLog(v).trim(),D=!0,P=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,v);else{let z=hh(s,M,"vertex"),O=hh(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+z+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(T===""||C==="")&&(P=!1);P&&(I.diagnostics={runnable:D,programLog:U,vertexShader:{log:T,prefix:g},fragmentShader:{log:C,prefix:f}})}s.deleteShader(M),s.deleteShader(v),A=new os(s,_),E=Pm(s,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,bm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=v,this}var Gm=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sc(t),e.set(t,n)),n}},sc=class{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}};function Wm(i,t,e,n,s,r,o){let a=new kr,c=new ic,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,b,I,U,T){let C=U.fog,D=T.geometry,P=E.isMeshStandardMaterial?U.environment:null,z=(E.isMeshStandardMaterial?e:t).get(E.envMap||P),O=z&&z.mapping===ro?z.image.height:null,H=p[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ot=$!==void 0?$.length:0,ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let Rt,nt,ht,xt;if(H){let Ut=An[H];Rt=Ut.vertexShader,nt=Ut.fragmentShader}else Rt=E.vertexShader,nt=E.fragmentShader,c.update(E),ht=c.getVertexShaderID(E),xt=c.getFragmentShaderID(E);let mt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),yt=T.isInstancedMesh===!0,Z=T.isBatchedMesh===!0,J=!!E.map,pt=!!E.matcap,Pt=!!z,k=!!E.aoMap,Wt=!!E.lightMap,Dt=!!E.bumpMap,Lt=!!E.normalMap,vt=!!E.displacementMap,Gt=!!E.emissiveMap,Ct=!!E.metalnessMap,N=!!E.roughnessMap,R=E.anisotropy>0,G=E.clearcoat>0,st=E.dispersion>0,dt=E.iridescence>0,lt=E.sheen>0,It=E.transmission>0,Mt=R&&!!E.anisotropyMap,Tt=G&&!!E.clearcoatMap,Qt=G&&!!E.clearcoatNormalMap,gt=G&&!!E.clearcoatRoughnessMap,F=dt&&!!E.iridescenceMap,V=dt&&!!E.iridescenceThicknessMap,tt=lt&&!!E.sheenColorMap,K=lt&&!!E.sheenRoughnessMap,it=!!E.specularMap,ft=!!E.specularColorMap,bt=!!E.specularIntensityMap,B=It&&!!E.transmissionMap,rt=It&&!!E.thicknessMap,q=!!E.gradientMap,et=!!E.alphaMap,ut=E.alphaTest>0,at=!!E.alphaHash,St=!!E.extensions,Bt=oi;E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let Ht={shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:Rt,fragmentShader:nt,defines:E.defines,customVertexShaderID:ht,customFragmentShaderID:xt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Z,batchingColor:Z&&T._colorsTexture!==null,instancing:yt,instancingColor:yt&&T.instanceColor!==null,instancingMorph:yt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ys,alphaToCoverage:!!E.alphaToCoverage,map:J,matcap:pt,envMap:Pt,envMapMode:Pt&&z.mapping,envMapCubeUVHeight:O,aoMap:k,lightMap:Wt,bumpMap:Dt,normalMap:Lt,displacementMap:d&&vt,emissiveMap:Gt,normalMapObjectSpace:Lt&&E.normalMapType===cf,normalMapTangentSpace:Lt&&E.normalMapType===Oh,metalnessMap:Ct,roughnessMap:N,anisotropy:R,anisotropyMap:Mt,clearcoat:G,clearcoatMap:Tt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:gt,dispersion:st,iridescence:dt,iridescenceMap:F,iridescenceThicknessMap:V,sheen:lt,sheenColorMap:tt,sheenRoughnessMap:K,specularMap:it,specularColorMap:ft,specularIntensityMap:bt,transmission:It,transmissionMap:B,thicknessMap:rt,gradientMap:q,opaque:E.transparent===!1&&E.blending===is&&E.alphaToCoverage===!1,alphaMap:et,alphaTest:ut,alphaHash:at,combine:E.combine,mapUv:J&&_(E.map.channel),aoMapUv:k&&_(E.aoMap.channel),lightMapUv:Wt&&_(E.lightMap.channel),bumpMapUv:Dt&&_(E.bumpMap.channel),normalMapUv:Lt&&_(E.normalMap.channel),displacementMapUv:vt&&_(E.displacementMap.channel),emissiveMapUv:Gt&&_(E.emissiveMap.channel),metalnessMapUv:Ct&&_(E.metalnessMap.channel),roughnessMapUv:N&&_(E.roughnessMap.channel),anisotropyMapUv:Mt&&_(E.anisotropyMap.channel),clearcoatMapUv:Tt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:V&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(E.sheenRoughnessMap.channel),specularMapUv:it&&_(E.specularMap.channel),specularColorMapUv:ft&&_(E.specularColorMap.channel),specularIntensityMapUv:bt&&_(E.specularIntensityMap.channel),transmissionMapUv:B&&_(E.transmissionMap.channel),thicknessMapUv:rt&&_(E.thicknessMap.channel),alphaMapUv:et&&_(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Lt||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(J||et),fog:!!C,useFog:E.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:T.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:J&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===he,decodeVideoTextureEmissive:Gt&&E.emissiveMap.isVideoTexture===!0&&ne.getTransfer(E.emissiveMap.colorSpace)===he,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===de,flipSided:E.side===ze,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:St&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&E.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function f(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)b.push(I),b.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(y(b,E),S(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function S(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let b=p[E.type],I;if(b){let U=An[b];I=Uf.clone(U.uniforms)}else I=E.uniforms;return I}function M(E,b){let I;for(let U=0,T=h.length;U<T;U++){let C=h[U];if(C.cacheKey===b){I=C,++I.usedTimes;break}}return I===void 0&&(I=new Vm(i,b,E,r),h.push(I)),I}function v(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function w(E){c.remove(E)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:h,dispose:A}}function Xm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,m,p,_,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=_,f.group=g),t++,f}function a(u,d,m,p,_,g){let f=o(u,d,m,p,_,g);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function c(u,d,m,p,_,g){let f=o(u,d,m,p,_,g);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||qm),n.length>1&&n.sort(d||mh),s.length>1&&s.sort(d||mh)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ym(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new kt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function $m(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jm=0;function Km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qm(i){let t=new Zm,e=$m(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let s=new Y,r=new ce,o=new ce;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,p=0,_=0,g=0,f=0,y=0,S=0,x=0,M=0,v=0,w=0;l.sort(Km);for(let E=0,b=l.length;E<b;E++){let I=l[E],U=I.color,T=I.intensity,C=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*T,u+=U.g*T,d+=U.b*T;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],T);w++}else if(I.isDirectionalLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,O=e.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=I.shadow.matrix,y++}n.directional[m]=P,m++}else if(I.isSpotLight){let P=t.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(U).multiplyScalar(T),P.distance=C,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[_]=P;let z=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,z.updateMatrices(I),I.castShadow&&v++),n.spotLightMatrix[_]=z.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=D,x++}_++}else if(I.isRectAreaLight){let P=t.get(I);P.color.copy(U).multiplyScalar(T),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=P,g++}else if(I.isPointLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let z=I.shadow,O=e.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=P,p++}else if(I.isHemisphereLight){let P=t.get(I);P.skyColor.copy(I.color).multiplyScalar(T),P.groundColor.copy(I.groundColor).multiplyScalar(T),n.hemi[f]=P,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==m||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==y||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=w,A.directionalLength=m,A.pointLength=p,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=y,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=w,n.version=Jm++)}function c(l,h){let u=0,d=0,m=0,p=0,_=0,g=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let S=l[f];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(S.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function xh(i){let t=new Qm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rc=class extends qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(i,t,e){let n=new $s,s=new jt,r=new jt,o=new Me,a=new rc({depthPacking:af}),c=new oc,l={},h=e.maxTextureSize,u={[ai]:ze,[ze]:ai,[de]:de},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new le(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let f=this.type;this.render=function(v,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ri),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let T=f!==zn&&this.type===zn,C=f===zn&&this.type!==zn;for(let D=0,P=v.length;D<P;D++){let z=v[D],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();if(s.multiply(H),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,O.mapSize.y=r.y)),O.map===null||T===!0||C===!0){let ot=this.type!==zn?{minFilter:an,magFilter:an}:{};O.map!==null&&O.map.dispose(),O.map=new Wn(s.x,s.y,ot),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let $=O.getViewportCount();for(let ot=0;ot<$;ot++){let ct=O.getViewport(ot);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),U.viewport(o),O.updateMatrices(z,ot),n=O.getFrustum(),x(w,A,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===zn&&y(O,A),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,I)};function y(v,w){let A=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(w,null,A,d,_,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value=v.mapSize,m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(w,null,A,m,_,null)}function S(v,w,A,E){let b=null,I=A.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)b=I;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=b.uuid,T=w.uuid,C=l[U];C===void 0&&(C={},l[U]=C);let D=C[T];D===void 0&&(D=b.clone(),C[T]=D,w.addEventListener("dispose",M)),b=D}if(b.visible=w.visible,b.wireframe=w.wireframe,E===zn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=A}return b}function x(v,w,A,E,b){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===zn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,v.matrixWorld);let T=t.update(v),C=v.material;if(Array.isArray(C)){let D=T.groups;for(let P=0,z=D.length;P<z;P++){let O=D[P],H=C[O.materialIndex];if(H&&H.visible){let $=S(v,H,E,b);v.onBeforeShadow(i,v,w,A,T,$,O),i.renderBufferDirect(A,null,T,$,v,O),v.onAfterShadow(i,v,w,A,T,$,O)}}}else if(C.visible){let D=S(v,C,E,b);v.onBeforeShadow(i,v,w,A,T,D,null),i.renderBufferDirect(A,null,T,D,v,null),v.onAfterShadow(i,v,w,A,T,D,null)}}let U=v.children;for(let T=0,C=U.length;T<C;T++)x(U[T],w,A,E,b)}function M(v){v.target.removeEventListener("dispose",M);for(let A in l){let E=l[A],b=v.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var ig={[ha]:ua,[fa]:ma,[da]:ga,[as]:pa,[ua]:ha,[ma]:fa,[ga]:da,[pa]:as};function sg(i,t){function e(){let B=!1,rt=new Me,q=null,et=new Me(0,0,0,0);return{setMask:function(ut){q!==ut&&!B&&(i.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){B=ut},setClear:function(ut,at,St,Bt,Ht){Ht===!0&&(ut*=Bt,at*=Bt,St*=Bt),rt.set(ut,at,St,Bt),et.equals(rt)===!1&&(i.clearColor(ut,at,St,Bt),et.copy(rt))},reset:function(){B=!1,q=null,et.set(-1,0,0,0)}}}function n(){let B=!1,rt=!1,q=null,et=null,ut=null;return{setReversed:function(at){if(rt!==at){let St=t.get("EXT_clip_control");rt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);let Bt=ut;ut=null,this.setClear(Bt)}rt=at},getReversed:function(){return rt},setTest:function(at){at?mt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(at){q!==at&&!B&&(i.depthMask(at),q=at)},setFunc:function(at){if(rt&&(at=ig[at]),et!==at){switch(at){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=at}},setLocked:function(at){B=at},setClear:function(at){ut!==at&&(rt&&(at=1-at),i.clearDepth(at),ut=at)},reset:function(){B=!1,q=null,et=null,ut=null,rt=!1}}}function s(){let B=!1,rt=null,q=null,et=null,ut=null,at=null,St=null,Bt=null,Ht=null;return{setTest:function(Ut){B||(Ut?mt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Ut){rt!==Ut&&!B&&(i.stencilMask(Ut),rt=Ut)},setFunc:function(Ut,te,_e){(q!==Ut||et!==te||ut!==_e)&&(i.stencilFunc(Ut,te,_e),q=Ut,et=te,ut=_e)},setOp:function(Ut,te,_e){(at!==Ut||St!==te||Bt!==_e)&&(i.stencilOp(Ut,te,_e),at=Ut,St=te,Bt=_e)},setLocked:function(Ut){B=Ut},setClear:function(Ut){Ht!==Ut&&(i.clearStencil(Ut),Ht=Ut)},reset:function(){B=!1,rt=null,q=null,et=null,ut=null,at=null,St=null,Bt=null,Ht=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],p=null,_=!1,g=null,f=null,y=null,S=null,x=null,M=null,v=null,w=new kt(0,0,0),A=0,E=!1,b=null,I=null,U=null,T=null,C=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let H=null,$={},ot=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Rt=new Me().fromArray(ot),nt=new Me().fromArray(ct);function ht(B,rt,q,et){let ut=new Uint8Array(4),at=i.createTexture();i.bindTexture(B,at),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<q;St++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(rt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return at}let xt={};xt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(as),Dt(!1),Lt(yl),mt(i.CULL_FACE),k(ri);function mt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Et(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function yt(B,rt){return u[B]!==rt?(i.bindFramebuffer(B,rt),u[B]=rt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Z(B,rt){let q=m,et=!1;if(B){q=d.get(rt),q===void 0&&(q=[],d.set(rt,q));let ut=B.textures;if(q.length!==ut.length||q[0]!==i.COLOR_ATTACHMENT0){for(let at=0,St=ut.length;at<St;at++)q[at]=i.COLOR_ATTACHMENT0+at;q.length=ut.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function J(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let pt={[Ei]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};pt[Nu]=i.MIN,pt[Fu]=i.MAX;let Pt={[Ou]:i.ZERO,[Bu]:i.ONE,[zu]:i.SRC_COLOR,[ca]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function k(B,rt,q,et,ut,at,St,Bt,Ht,Ut){if(B===ri){_===!0&&(Et(i.BLEND),_=!1);return}if(_===!1&&(mt(i.BLEND),_=!0),B!==Lu){if(B!==g||Ut!==E){if((f!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,x=Ei),Ut)switch(B){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,S=null,M=null,v=null,w.set(0,0,0),A=0,g=B,E=Ut}return}ut=ut||rt,at=at||q,St=St||et,(rt!==f||ut!==x)&&(i.blendEquationSeparate(pt[rt],pt[ut]),f=rt,x=ut),(q!==y||et!==S||at!==M||St!==v)&&(i.blendFuncSeparate(Pt[q],Pt[et],Pt[at],Pt[St]),y=q,S=et,M=at,v=St),(Bt.equals(w)===!1||Ht!==A)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Ht),w.copy(Bt),A=Ht),g=B,E=!1}function Wt(B,rt){B.side===de?Et(i.CULL_FACE):mt(i.CULL_FACE);let q=B.side===ze;rt&&(q=!q),Dt(q),B.blending===is&&B.transparent===!1?k(ri):k(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let et=B.stencilWrite;a.setTest(et),et&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function Lt(B){B!==Iu?(mt(i.CULL_FACE),B!==I&&(B===yl?i.cullFace(i.BACK):B===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),I=B}function vt(B){B!==U&&(P&&i.lineWidth(B),U=B)}function Gt(B,rt,q){B?(mt(i.POLYGON_OFFSET_FILL),(T!==rt||C!==q)&&(i.polygonOffset(rt,q),T=rt,C=q)):Et(i.POLYGON_OFFSET_FILL)}function Ct(B){B?mt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function N(B){B===void 0&&(B=i.TEXTURE0+D-1),H!==B&&(i.activeTexture(B),H=B)}function R(B,rt,q){q===void 0&&(H===null?q=i.TEXTURE0+D-1:q=H);let et=$[q];et===void 0&&(et={type:void 0,texture:void 0},$[q]=et),(et.type!==B||et.texture!==rt)&&(H!==q&&(i.activeTexture(q),H=q),i.bindTexture(B,rt||xt[B]),et.type=B,et.texture=rt)}function G(){let B=$[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function F(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(B){Rt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Rt.copy(B))}function K(B){nt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function it(B,rt){let q=l.get(rt);q===void 0&&(q=new WeakMap,l.set(rt,q));let et=q.get(B);et===void 0&&(et=i.getUniformBlockIndex(rt,B.name),q.set(B,et))}function ft(B,rt){let et=l.get(rt).get(B);c.get(rt)!==et&&(i.uniformBlockBinding(rt,et,B.__bindingPointIndex),c.set(rt,et))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,$={},u={},d=new WeakMap,m=[],p=null,_=!1,g=null,f=null,y=null,S=null,x=null,M=null,v=null,w=new kt(0,0,0),A=0,E=!1,b=null,I=null,U=null,T=null,C=null,Rt.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Et,bindFramebuffer:yt,drawBuffers:Z,useProgram:J,setBlending:k,setMaterial:Wt,setFlipSided:Dt,setCullFace:Lt,setLineWidth:vt,setPolygonOffset:Gt,setScissorTest:Ct,activeTexture:N,bindTexture:R,unbindTexture:G,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:F,texImage3D:V,updateUBOMapping:it,uniformBlockBinding:ft,texStorage2D:Qt,texStorage3D:gt,texSubImage2D:lt,texSubImage3D:It,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Tt,scissor:tt,viewport:K,reset:bt}}function _h(i,t,e,n){let s=rg(n);switch(e){case Ph:return i*t;case Dh:return i*t;case Uh:return i*t*2;case Lc:return i*t/s.components*s.byteLength;case Dc:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case Lh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:case Sa:return Math.max(i,16)*Math.max(t,8)/4;case va:case ba:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dr:case Ha:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(i){switch(i){case Gn:case Rh:return{byteLength:1,components:1};case Zs:case Ch:case Qs:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case Ii:case Cc:case Cn:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function og(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,R){return m?new OffscreenCanvas(N,R):Fr("canvas")}function _(N,R,G){let st=1,dt=Ct(N);if((dt.width>G||dt.height>G)&&(st=G/Math.max(dt.width,dt.height)),st<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let lt=Math.floor(st*dt.width),It=Math.floor(st*dt.height);u===void 0&&(u=p(lt,It));let Mt=R?p(lt,It):u;return Mt.width=lt,Mt.height=It,Mt.getContext("2d").drawImage(N,0,0,lt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+lt+"x"+It+")."),Mt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),N;return N}function g(N){return N.generateMipmaps}function f(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,R,G,st,dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let lt=R;if(R===i.RED&&(G===i.FLOAT&&(lt=i.R32F),G===i.HALF_FLOAT&&(lt=i.R16F),G===i.UNSIGNED_BYTE&&(lt=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.R8UI),G===i.UNSIGNED_SHORT&&(lt=i.R16UI),G===i.UNSIGNED_INT&&(lt=i.R32UI),G===i.BYTE&&(lt=i.R8I),G===i.SHORT&&(lt=i.R16I),G===i.INT&&(lt=i.R32I)),R===i.RG&&(G===i.FLOAT&&(lt=i.RG32F),G===i.HALF_FLOAT&&(lt=i.RG16F),G===i.UNSIGNED_BYTE&&(lt=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.RG8UI),G===i.UNSIGNED_SHORT&&(lt=i.RG16UI),G===i.UNSIGNED_INT&&(lt=i.RG32UI),G===i.BYTE&&(lt=i.RG8I),G===i.SHORT&&(lt=i.RG16I),G===i.INT&&(lt=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),G===i.UNSIGNED_INT&&(lt=i.RGB32UI),G===i.BYTE&&(lt=i.RGB8I),G===i.SHORT&&(lt=i.RGB16I),G===i.INT&&(lt=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),G===i.UNSIGNED_INT&&(lt=i.RGBA32UI),G===i.BYTE&&(lt=i.RGBA8I),G===i.SHORT&&(lt=i.RGBA16I),G===i.INT&&(lt=i.RGBA32I)),R===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),R===i.RGBA){let It=dt?oo:ne.getTransfer(st);G===i.FLOAT&&(lt=i.RGBA32F),G===i.HALF_FLOAT&&(lt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(lt=It===he?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(N,R){let G;return N?R===null||R===Ii||R===hs?G=i.DEPTH24_STENCIL8:R===Cn?G=i.DEPTH32F_STENCIL8:R===Zs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ii||R===hs?G=i.DEPTH_COMPONENT24:R===Cn?G=i.DEPTH_COMPONENT32F:R===Zs&&(G=i.DEPTH_COMPONENT16),G}function M(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Rn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function v(N){let R=N.target;R.removeEventListener("dispose",v),A(R),R.isVideoTexture&&h.delete(R)}function w(N){let R=N.target;R.removeEventListener("dispose",w),b(R)}function A(N){let R=n.get(N);if(R.__webglInit===void 0)return;let G=N.source,st=d.get(G);if(st){let dt=st[R.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&E(N),Object.keys(st).length===0&&d.delete(G)}n.remove(N)}function E(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let G=N.source,st=d.get(G);delete st[R.__cacheKey],o.memory.textures--}function b(N){let R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(R.__webglFramebuffer[st]))for(let dt=0;dt<R.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(R.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(R.__webglFramebuffer[st]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[st])}else{if(Array.isArray(R.__webglFramebuffer))for(let st=0;st<R.__webglFramebuffer.length;st++)i.deleteFramebuffer(R.__webglFramebuffer[st]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let st=0;st<R.__webglColorRenderbuffer.length;st++)R.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[st]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=N.textures;for(let st=0,dt=G.length;st<dt;st++){let lt=n.get(G[st]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(G[st])}n.remove(N)}let I=0;function U(){I=0}function T(){let N=I;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),I+=1,N}function C(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function D(N,R){let G=n.get(N);if(N.isVideoTexture&&vt(N),N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){let st=N.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,N,R);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function P(N,R){let G=n.get(N);if(N.version>0&&G.__version!==N.version){nt(G,N,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function z(N,R){let G=n.get(N);if(N.version>0&&G.__version!==N.version){nt(G,N,R);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function O(N,R){let G=n.get(N);if(N.version>0&&G.__version!==N.version){ht(G,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}let H={[Ys]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},$={[an]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},ot={[lf]:i.NEVER,[mf]:i.ALWAYS,[hf]:i.LESS,[Bh]:i.LEQUAL,[uf]:i.EQUAL,[pf]:i.GEQUAL,[ff]:i.GREATER,[df]:i.NOTEQUAL};function ct(N,R){if(R.type===Cn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Rn||R.magFilter===Po||R.magFilter===sr||R.magFilter===Ci||R.minFilter===Rn||R.minFilter===Po||R.minFilter===sr||R.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,H[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,H[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,H[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,$[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,$[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ot[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===an||R.minFilter!==sr&&R.minFilter!==Ci||R.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Rt(N,R){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",v));let st=R.source,dt=d.get(st);dt===void 0&&(dt={},d.set(st,dt));let lt=C(R);if(lt!==N.__cacheKey){dt[lt]===void 0&&(dt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),dt[lt].usedTimes++;let It=dt[N.__cacheKey];It!==void 0&&(dt[N.__cacheKey].usedTimes--,It.usedTimes===0&&E(R)),N.__cacheKey=lt,N.__webglTexture=dt[lt].texture}return G}function nt(N,R,G){let st=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=i.TEXTURE_3D);let dt=Rt(N,R),lt=R.source;e.bindTexture(st,N.__webglTexture,i.TEXTURE0+G);let It=n.get(lt);if(lt.version!==It.__version||dt===!0){e.activeTexture(i.TEXTURE0+G);let Mt=ne.getPrimaries(ne.workingColorSpace),Tt=R.colorSpace===si?null:ne.getPrimaries(R.colorSpace),Qt=R.colorSpace===si||Mt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let gt=_(R.image,!1,s.maxTextureSize);gt=Gt(R,gt);let F=r.convert(R.format,R.colorSpace),V=r.convert(R.type),tt=S(R.internalFormat,F,V,R.colorSpace,R.isVideoTexture);ct(st,R);let K,it=R.mipmaps,ft=R.isVideoTexture!==!0,bt=It.__version===void 0||dt===!0,B=lt.dataReady,rt=M(R,gt);if(R.isDepthTexture)tt=x(R.format===us,R.type),bt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,tt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,tt,gt.width,gt.height,0,F,V,null));else if(R.isDataTexture)if(it.length>0){ft&&bt&&e.texStorage2D(i.TEXTURE_2D,rt,tt,it[0].width,it[0].height);for(let q=0,et=it.length;q<et;q++)K=it[q],ft?B&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,K.width,K.height,F,V,K.data):e.texImage2D(i.TEXTURE_2D,q,tt,K.width,K.height,0,F,V,K.data);R.generateMipmaps=!1}else ft?(bt&&e.texStorage2D(i.TEXTURE_2D,rt,tt,gt.width,gt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,F,V,gt.data)):e.texImage2D(i.TEXTURE_2D,0,tt,gt.width,gt.height,0,F,V,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ft&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,tt,it[0].width,it[0].height,gt.depth);for(let q=0,et=it.length;q<et;q++)if(K=it[q],R.format!==yn)if(F!==null)if(ft){if(B)if(R.layerUpdates.size>0){let ut=_h(K.width,K.height,R.format,R.type);for(let at of R.layerUpdates){let St=K.data.subarray(at*ut/K.data.BYTES_PER_ELEMENT,(at+1)*ut/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,at,K.width,K.height,1,F,St)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,K.width,K.height,gt.depth,F,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,tt,K.width,K.height,gt.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,K.width,K.height,gt.depth,F,V,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,tt,K.width,K.height,gt.depth,0,F,V,K.data)}else{ft&&bt&&e.texStorage2D(i.TEXTURE_2D,rt,tt,it[0].width,it[0].height);for(let q=0,et=it.length;q<et;q++)K=it[q],R.format!==yn?F!==null?ft?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,K.width,K.height,F,K.data):e.compressedTexImage2D(i.TEXTURE_2D,q,tt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?B&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,K.width,K.height,F,V,K.data):e.texImage2D(i.TEXTURE_2D,q,tt,K.width,K.height,0,F,V,K.data)}else if(R.isDataArrayTexture)if(ft){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,tt,gt.width,gt.height,gt.depth),B)if(R.layerUpdates.size>0){let q=_h(gt.width,gt.height,R.format,R.type);for(let et of R.layerUpdates){let ut=gt.data.subarray(et*q/gt.data.BYTES_PER_ELEMENT,(et+1)*q/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,gt.width,gt.height,1,F,V,ut)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,F,V,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,gt.width,gt.height,gt.depth,0,F,V,gt.data);else if(R.isData3DTexture)ft?(bt&&e.texStorage3D(i.TEXTURE_3D,rt,tt,gt.width,gt.height,gt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,F,V,gt.data)):e.texImage3D(i.TEXTURE_3D,0,tt,gt.width,gt.height,gt.depth,0,F,V,gt.data);else if(R.isFramebufferTexture){if(bt)if(ft)e.texStorage2D(i.TEXTURE_2D,rt,tt,gt.width,gt.height);else{let q=gt.width,et=gt.height;for(let ut=0;ut<rt;ut++)e.texImage2D(i.TEXTURE_2D,ut,tt,q,et,0,F,V,null),q>>=1,et>>=1}}else if(it.length>0){if(ft&&bt){let q=Ct(it[0]);e.texStorage2D(i.TEXTURE_2D,rt,tt,q.width,q.height)}for(let q=0,et=it.length;q<et;q++)K=it[q],ft?B&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,F,V,K):e.texImage2D(i.TEXTURE_2D,q,tt,F,V,K);R.generateMipmaps=!1}else if(ft){if(bt){let q=Ct(gt);e.texStorage2D(i.TEXTURE_2D,rt,tt,q.width,q.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,F,V,gt)}else e.texImage2D(i.TEXTURE_2D,0,tt,F,V,gt);g(R)&&f(st),It.__version=lt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ht(N,R,G){if(R.image.length!==6)return;let st=Rt(N,R),dt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+G);let lt=n.get(dt);if(dt.version!==lt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let It=ne.getPrimaries(ne.workingColorSpace),Mt=R.colorSpace===si?null:ne.getPrimaries(R.colorSpace),Tt=R.colorSpace===si||It===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Qt=R.isCompressedTexture||R.image[0].isCompressedTexture,gt=R.image[0]&&R.image[0].isDataTexture,F=[];for(let et=0;et<6;et++)!Qt&&!gt?F[et]=_(R.image[et],!0,s.maxCubemapSize):F[et]=gt?R.image[et].image:R.image[et],F[et]=Gt(R,F[et]);let V=F[0],tt=r.convert(R.format,R.colorSpace),K=r.convert(R.type),it=S(R.internalFormat,tt,K,R.colorSpace),ft=R.isVideoTexture!==!0,bt=lt.__version===void 0||st===!0,B=dt.dataReady,rt=M(R,V);ct(i.TEXTURE_CUBE_MAP,R);let q;if(Qt){ft&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,it,V.width,V.height);for(let et=0;et<6;et++){q=F[et].mipmaps;for(let ut=0;ut<q.length;ut++){let at=q[ut];R.format!==yn?tt!==null?ft?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut,0,0,at.width,at.height,tt,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut,it,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut,0,0,at.width,at.height,tt,K,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut,it,at.width,at.height,0,tt,K,at.data)}}}else{if(q=R.mipmaps,ft&&bt){q.length>0&&rt++;let et=Ct(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,it,et.width,et.height)}for(let et=0;et<6;et++)if(gt){ft?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,F[et].width,F[et].height,tt,K,F[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,F[et].width,F[et].height,0,tt,K,F[et].data);for(let ut=0;ut<q.length;ut++){let St=q[ut].image[et].image;ft?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut+1,0,0,St.width,St.height,tt,K,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut+1,it,St.width,St.height,0,tt,K,St.data)}}else{ft?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,tt,K,F[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,tt,K,F[et]);for(let ut=0;ut<q.length;ut++){let at=q[ut];ft?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut+1,0,0,tt,K,at.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut+1,it,tt,K,at.image[et])}}}g(R)&&f(i.TEXTURE_CUBE_MAP),lt.__version=dt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function xt(N,R,G,st,dt,lt){let It=r.convert(G.format,G.colorSpace),Mt=r.convert(G.type),Tt=S(G.internalFormat,It,Mt,G.colorSpace),Qt=n.get(R),gt=n.get(G);if(gt.__renderTarget=R,!Qt.__hasExternalTextures){let F=Math.max(1,R.width>>lt),V=Math.max(1,R.height>>lt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,lt,Tt,F,V,R.depth,0,It,Mt,null):e.texImage2D(dt,lt,Tt,F,V,0,It,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Lt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,dt,gt.__webglTexture,0,Dt(R)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,dt,gt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(N,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let st=R.depthTexture,dt=st&&st.isDepthTexture?st.type:null,lt=x(R.stencilBuffer,dt),It=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Dt(R);Lt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,lt,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,lt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,N)}else{let st=R.textures;for(let dt=0;dt<st.length;dt++){let lt=st[dt],It=r.convert(lt.format,lt.colorSpace),Mt=r.convert(lt.type),Tt=S(lt.internalFormat,It,Mt,lt.colorSpace),Qt=Dt(R);G&&Lt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Tt,R.width,R.height):Lt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,Tt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(R.depthTexture);st.__renderTarget=R,(!st.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),D(R.depthTexture,0);let dt=st.__webglTexture,lt=Dt(R);if(R.depthTexture.format===ss)Lt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(R.depthTexture.format===us)Lt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function yt(N){let R=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let st=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),st){let dt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,st.removeEventListener("dispose",dt)};st.addEventListener("dispose",dt),R.__depthDisposeCallback=dt}R.__boundDepthTexture=st}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Et(R.__webglFramebuffer,N)}else if(G){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]===void 0)R.__webglDepthbuffer[st]=i.createRenderbuffer(),mt(R.__webglDepthbuffer[st],N,!1);else{let dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=R.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),mt(R.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(N,R,G){let st=n.get(N);R!==void 0&&xt(st.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&yt(N)}function J(N){let R=N.texture,G=n.get(N),st=n.get(R);N.addEventListener("dispose",w);let dt=N.textures,lt=N.isWebGLCubeRenderTarget===!0,It=dt.length>1;if(It||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=R.version,o.memory.textures++),lt){G.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<R.mipmaps.length;Tt++)G.__webglFramebuffer[Mt][Tt]=i.createFramebuffer()}else G.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)G.__webglFramebuffer[Mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(It)for(let Mt=0,Tt=dt.length;Mt<Tt;Mt++){let Qt=n.get(dt[Mt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Lt(N)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Mt=0;Mt<dt.length;Mt++){let Tt=dt[Mt];G.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Mt]);let Qt=r.convert(Tt.format,Tt.colorSpace),gt=r.convert(Tt.type),F=S(Tt.internalFormat,Qt,gt,Tt.colorSpace,N.isXRRenderTarget===!0),V=Dt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,F,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ct(i.TEXTURE_CUBE_MAP,R);for(let Mt=0;Mt<6;Mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)xt(G.__webglFramebuffer[Mt][Tt],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else xt(G.__webglFramebuffer[Mt],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(R)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,Tt=dt.length;Mt<Tt;Mt++){let Qt=dt[Mt],gt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),ct(i.TEXTURE_2D,Qt),xt(G.__webglFramebuffer,N,Qt,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),g(Qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Mt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),ct(Mt,R),R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)xt(G.__webglFramebuffer[Tt],N,R,i.COLOR_ATTACHMENT0,Mt,Tt);else xt(G.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,Mt,0);g(R)&&f(Mt),e.unbindTexture()}N.depthBuffer&&yt(N)}function pt(N){let R=N.textures;for(let G=0,st=R.length;G<st;G++){let dt=R[G];if(g(dt)){let lt=y(N),It=n.get(dt).__webglTexture;e.bindTexture(lt,It),f(lt),e.unbindTexture()}}}let Pt=[],k=[];function Wt(N){if(N.samples>0){if(Lt(N)===!1){let R=N.textures,G=N.width,st=N.height,dt=i.COLOR_BUFFER_BIT,lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(N),Mt=R.length>1;if(Mt)for(let Tt=0;Tt<R.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Tt]);let Qt=n.get(R[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,dt,i.NEAREST),c===!0&&(Pt.length=0,k.length=0,Pt.push(i.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Pt.push(lt),k.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Tt=0;Tt<R.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Tt]);let Qt=n.get(R[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Dt(N){return Math.min(s.maxSamples,N.samples)}function Lt(N){let R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function vt(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Gt(N,R){let G=N.colorSpace,st=N.format,dt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==ys&&G!==si&&(ne.getTransfer(G)===he?(st!==yn||dt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Ct(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=Z,this.setupRenderTarget=J,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Lt}function ag(i,t){function e(n,s=si){let r,o=ne.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Lh)return i.RGB;if(n===yn)return i.RGBA;if(n===Dh)return i.LUMINANCE;if(n===Uh)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Cr||n===Ir||n===Pr||n===Lr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===Ma||n===ba||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ea)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===Ha||n===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Ga||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ac=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qe=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),f=this._getHandJoint(l,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,p=.005;l.inputState.pinching&&d>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:lg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,p=null,_=new cc,g=e.getContextAttributes(),f=null,y=null,S=[],x=[],M=new jt,v=null,w=new Ie;w.viewport=new Me;let A=new Ie;A.viewport=new Me;let E=[w,A],b=new ac,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ht=S[nt];return ht===void 0&&(ht=new qs,S[nt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(nt){let ht=S[nt];return ht===void 0&&(ht=new qs,S[nt]=ht),ht.getGripSpace()},this.getHand=function(nt){let ht=S[nt];return ht===void 0&&(ht=new qs,S[nt]=ht),ht.getHandSpace()};function T(nt){let ht=x.indexOf(nt.inputSource);if(ht===-1)return;let xt=S[ht];xt!==void 0&&(xt.update(nt.inputSource,nt.frame,l||o),xt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function C(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",D);for(let nt=0;nt<S.length;nt++){let ht=x[nt];ht!==null&&(x[nt]=null,S[nt].disconnect(ht))}I=null,U=null,_.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",C),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Wn(m.framebufferWidth,m.framebufferHeight,{format:yn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,xt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?us:ss,xt=g.stencil?hs:Ii);let Et={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Wn(d.textureWidth,d.textureHeight,{format:yn,type:Gn,depthTexture:new qr(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(nt){for(let ht=0;ht<nt.removed.length;ht++){let xt=nt.removed[ht],mt=x.indexOf(xt);mt>=0&&(x[mt]=null,S[mt].disconnect(xt))}for(let ht=0;ht<nt.added.length;ht++){let xt=nt.added[ht],mt=x.indexOf(xt);if(mt===-1){for(let yt=0;yt<S.length;yt++)if(yt>=x.length){x.push(xt),mt=yt;break}else if(x[yt]===null){x[yt]=xt,mt=yt;break}if(mt===-1)break}let Et=S[mt];Et&&Et.connect(xt)}}let P=new Y,z=new Y;function O(nt,ht,xt){P.setFromMatrixPosition(ht.matrixWorld),z.setFromMatrixPosition(xt.matrixWorld);let mt=P.distanceTo(z),Et=ht.projectionMatrix.elements,yt=xt.projectionMatrix.elements,Z=Et[14]/(Et[10]-1),J=Et[14]/(Et[10]+1),pt=(Et[9]+1)/Et[5],Pt=(Et[9]-1)/Et[5],k=(Et[8]-1)/Et[0],Wt=(yt[8]+1)/yt[0],Dt=Z*k,Lt=Z*Wt,vt=mt/(-k+Wt),Gt=vt*-k;if(ht.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Gt),nt.translateZ(vt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Et[10]===-1)nt.projectionMatrix.copy(ht.projectionMatrix),nt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Ct=Z+vt,N=J+vt,R=Dt-Gt,G=Lt+(mt-Gt),st=pt*J/N*Ct,dt=Pt*J/N*Ct;nt.projectionMatrix.makePerspective(R,G,st,dt,Ct,N),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function H(nt,ht){ht===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ht.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ht=nt.near,xt=nt.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),b.near=A.near=w.near=ht,b.far=A.far=w.far=xt,(I!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,U=b.far),w.layers.mask=nt.layers.mask|2,A.layers.mask=nt.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;let mt=nt.parent,Et=b.cameras;H(b,mt);for(let yt=0;yt<Et.length;yt++)H(Et[yt],mt);Et.length===2?O(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),$(nt,b,mt)};function $(nt,ht,xt){xt===null?nt.matrix.copy(ht.matrixWorld):(nt.matrix.copy(xt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ht.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ht.projectionMatrix),nt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Ya*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(nt){c=nt,d!==null&&(d.fixedFoveation=nt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let ot=null;function ct(nt,ht){if(h=ht.getViewerPose(l||o),p=ht,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let mt=!1;xt.length!==b.cameras.length&&(b.cameras.length=0,mt=!0);for(let yt=0;yt<xt.length;yt++){let Z=xt[yt],J=null;if(m!==null)J=m.getViewport(Z);else{let Pt=u.getViewSubImage(d,Z);J=Pt.viewport,yt===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,d.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(y))}let pt=E[yt];pt===void 0&&(pt=new Ie,pt.layers.enable(yt),pt.viewport=new Me,E[yt]=pt),pt.matrix.fromArray(Z.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Z.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(J.x,J.y,J.width,J.height),yt===0&&(b.matrix.copy(pt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),mt===!0&&b.cameras.push(pt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let yt=u.getDepthInformation(xt[0]);yt&&yt.isValid&&yt.texture&&_.init(t,yt,s.renderState)}}for(let xt=0;xt<S.length;xt++){let mt=x[xt],Et=S[xt];mt!==null&&Et!==void 0&&Et.update(mt,ht,l||o)}ot&&ot(nt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Rt=new Vh;Rt.setAnimationLoop(ct),this.setAnimationLoop=function(nt){ot=nt},this.dispose=function(){}}},Si=new In,ug=new ce;function fg(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Hh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),p(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,y,S):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===ze&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===ze&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=t.get(f),S=y.envMap,x=y.envMapRotation;S&&(g.envMap.value=S,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Si)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,y,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=S*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){let x=S.program;n.uniformBlockBinding(y,x)}function l(y,S){let x=s[y.id];x===void 0&&(p(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(y,M);let v=t.render.frame;r[y.id]!==v&&(d(y),r[y.id]=v)}function h(y){let S=u();y.__bindingPointIndex=S;let x=i.createBuffer(),M=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let S=s[y.id],x=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,w=x.length;v<w;v++){let A=Array.isArray(x[v])?x[v]:[x[v]];for(let E=0,b=A.length;E<b;E++){let I=A[E];if(m(I,v,E,M)===!0){let U=I.__offset,T=Array.isArray(I.value)?I.value:[I.value],C=0;for(let D=0;D<T.length;D++){let P=T[D],z=_(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,U+C,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,S,x,M){let v=y.value,w=S+"_"+x;if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:M[w]=v.clone(),!0;{let A=M[w];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[w]=v,!0}else if(A.equals(v)===!1)return A.copy(v),!0}return!1}function p(y){let S=y.uniforms,x=0,M=16;for(let w=0,A=S.length;w<A;w++){let E=Array.isArray(S[w])?S[w]:[S[w]];for(let b=0,I=E.length;b<I;b++){let U=E[b],T=Array.isArray(U.value)?U.value:[U.value];for(let C=0,D=T.length;C<D;C++){let P=T[C],z=_(P),O=x%M,H=O%z.boundary,$=O+H;x+=H,$!==0&&M-$<z.storage&&(x+=M-$),U.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=z.storage}}}let v=x%M;return v>0&&(x+=M-v),y.__size=x,y.__cache={},this}function _(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){let S=y.target;S.removeEventListener("dispose",g);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Yr=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,f=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=oi,this.toneMappingExposure=1;let x=this,M=!1,v=0,w=0,A=null,E=-1,b=null,I=new Me,U=new Me,T=null,C=new kt(0),D=0,P=e.width,z=e.height,O=1,H=null,$=null,ot=new Me(0,0,P,z),ct=new Me(0,0,P,z),Rt=!1,nt=new $s,ht=!1,xt=!1,mt=new ce,Et=new ce,yt=new Y,Z=new Me,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Pt(){return A===null?O:1}let k=n;function Wt(L,W){return e.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",at,!1),k===null){let W="webgl2";if(k=Wt(W,L),k===null)throw Wt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Dt,Lt,vt,Gt,Ct,N,R,G,st,dt,lt,It,Mt,Tt,Qt,gt,F,V,tt,K,it,ft,bt,B;function rt(){Dt=new C0(k),Dt.init(),ft=new ag(k,Dt),Lt=new S0(k,Dt,t,ft),vt=new sg(k,Dt),Lt.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Gt=new L0(k),Ct=new Xm,N=new og(k,Dt,vt,Ct,Lt,ft,Gt),R=new E0(x),G=new R0(x),st=new zf(k),bt=new M0(k,st),dt=new I0(k,st,Gt,bt),lt=new U0(k,dt,st,Gt),tt=new D0(k,Lt,N),gt=new w0(Ct),It=new Wm(x,R,G,Dt,Lt,bt,gt),Mt=new fg(x,Ct),Tt=new Ym,Qt=new jm(Dt),V=new v0(x,R,G,vt,lt,m,c),F=new ng(x,lt,Lt),B=new dg(k,Gt,Lt,vt),K=new b0(k,Dt,Gt),it=new P0(k,Dt,Gt),Gt.programs=It.programs,x.capabilities=Lt,x.extensions=Dt,x.properties=Ct,x.renderLists=Tt,x.shadowMap=F,x.state=vt,x.info=Gt}rt();let q=new lc(x,k);this.xr=q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=Dt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Dt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(P,z,!1))},this.getSize=function(L){return L.set(P,z)},this.setSize=function(L,W,Q=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=L,z=W,e.width=Math.floor(L*O),e.height=Math.floor(W*O),Q===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(P*O,z*O).floor()},this.setDrawingBufferSize=function(L,W,Q){P=L,z=W,O=Q,e.width=Math.floor(L*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(ot)},this.setViewport=function(L,W,Q,j){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,W,Q,j),vt.viewport(I.copy(ot).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(ct)},this.setScissor=function(L,W,Q,j){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,W,Q,j),vt.scissor(U.copy(ct).multiplyScalar(O).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(L){vt.setScissorTest(Rt=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(L=!0,W=!0,Q=!0){let j=0;if(L){let X=!1;if(A!==null){let _t=A.texture.format;X=_t===Nc||_t===Uc||_t===Dc}if(X){let _t=A.texture.type,At=_t===Gn||_t===Ii||_t===Zs||_t===hs||_t===Ic||_t===Pc,Nt=V.getClearColor(),Ft=V.getClearAlpha(),Xt=Nt.r,Zt=Nt.g,Ot=Nt.b;At?(p[0]=Xt,p[1]=Zt,p[2]=Ot,p[3]=Ft,k.clearBufferuiv(k.COLOR,0,p)):(_[0]=Xt,_[1]=Zt,_[2]=Ot,_[3]=Ft,k.clearBufferiv(k.COLOR,0,_))}else j|=k.COLOR_BUFFER_BIT}W&&(j|=k.DEPTH_BUFFER_BIT),Q&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Tt.dispose(),Qt.dispose(),Ct.dispose(),R.dispose(),G.dispose(),lt.dispose(),bt.dispose(),B.dispose(),It.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ve),q.removeEventListener("sessionend",Ae),pe.stop()};function et(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Gt.autoReset,W=F.enabled,Q=F.autoUpdate,j=F.needsUpdate,X=F.type;rt(),Gt.autoReset=L,F.enabled=W,F.autoUpdate=Q,F.needsUpdate=j,F.type=X}function at(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function St(L){let W=L.target;W.removeEventListener("dispose",St),Bt(W)}function Bt(L){Ht(L),Ct.remove(L)}function Ht(L){let W=Ct.get(L).programs;W!==void 0&&(W.forEach(function(Q){It.releaseProgram(Q)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Q,j,X,_t){W===null&&(W=J);let At=X.isMesh&&X.matrixWorld.determinant()<0,Nt=Au(L,W,Q,j,X);vt.setMaterial(j,At);let Ft=Q.index,Xt=1;if(j.wireframe===!0){if(Ft=dt.getWireframeAttribute(Q),Ft===void 0)return;Xt=2}let Zt=Q.drawRange,Ot=Q.attributes.position,ie=Zt.start*Xt,fe=(Zt.start+Zt.count)*Xt;_t!==null&&(ie=Math.max(ie,_t.start*Xt),fe=Math.min(fe,(_t.start+_t.count)*Xt)),Ft!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Ft.count)):Ot!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Ot.count));let me=fe-ie;if(me<0||me===1/0)return;bt.setup(X,j,Nt,Q,Ft);let Je,oe=K;if(Ft!==null&&(Je=st.get(Ft),oe=it,oe.setIndex(Je)),X.isMesh)j.wireframe===!0?(vt.setLineWidth(j.wireframeLinewidth*Pt()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if(X.isLine){let zt=j.linewidth;zt===void 0&&(zt=1),vt.setLineWidth(zt*Pt()),X.isLineSegments?oe.setMode(k.LINES):X.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else X.isPoints?oe.setMode(k.POINTS):X.isSprite&&oe.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)oe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zt=X._multiDrawStarts,Dn=X._multiDrawCounts,ae=X._multiDrawCount,mn=Ft?st.get(Ft).bytesPerElement:1,ki=Ct.get(j).currentProgram.getUniforms();for(let sn=0;sn<ae;sn++)ki.setValue(k,"_gl_DrawID",sn),oe.render(zt[sn]/mn,Dn[sn])}else if(X.isInstancedMesh)oe.renderInstances(ie,me,X.count);else if(Q.isInstancedBufferGeometry){let zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Dn=Math.min(Q.instanceCount,zt);oe.renderInstances(ie,me,Dn)}else oe.render(ie,me)};function Ut(L,W,Q){L.transparent===!0&&L.side===de&&L.forceSinglePass===!1?(L.side=ze,L.needsUpdate=!0,xi(L,W,Q),L.side=ai,L.needsUpdate=!0,xi(L,W,Q),L.side=de):xi(L,W,Q)}this.compile=function(L,W,Q=null){Q===null&&(Q=L),f=Qt.get(Q),f.init(W),S.push(f),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),L!==Q&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();let j=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){let Nt=_t[At];Ut(Nt,Q,X),j.add(Nt)}else Ut(_t,Q,X),j.add(_t)}),S.pop(),f=null,j},this.compileAsync=function(L,W,Q=null){let j=this.compile(L,W,Q);return new Promise(X=>{function _t(){if(j.forEach(function(At){Ct.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){X(L);return}setTimeout(_t,10)}Dt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let te=null;function _e(L){te&&te(L)}function Ve(){pe.stop()}function Ae(){pe.start()}let pe=new Vh;pe.setAnimationLoop(_e),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(L){te=L,q.setAnimationLoop(L),L===null?pe.stop():pe.start()},q.addEventListener("sessionstart",Ve),q.addEventListener("sessionend",Ae),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(W),W=q.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,W,A),f=Qt.get(L,S.length),f.init(W),S.push(f),Et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),nt.setFromProjectionMatrix(Et),xt=this.localClippingEnabled,ht=gt.init(this.clippingPlanes,xt),g=Tt.get(L,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let _t=x.xr.getDepthSensingMesh();_t!==null&&$e(_t,W,-1/0,x.sortObjects)}$e(L,W,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(H,$),pt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,pt&&V.addToRenderList(g,L),this.info.render.frame++,ht===!0&&gt.beginShadows();let Q=f.state.shadowsArray;F.render(Q,L,W),ht===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(f.setupLights(),W.isArrayCamera){let _t=W.cameras;if(X.length>0)for(let At=0,Nt=_t.length;At<Nt;At++){let Ft=_t[At];Fe(j,X,L,Ft)}pt&&V.render(L);for(let At=0,Nt=_t.length;At<Nt;At++){let Ft=_t[At];nn(g,L,Ft,Ft.viewport)}}else X.length>0&&Fe(j,X,L,W),pt&&V.render(L),nn(g,L,W);A!==null&&(N.updateMultisampleRenderTarget(A),N.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(x,L,W),bt.resetDefaultState(),E=-1,b=null,S.pop(),S.length>0?(f=S[S.length-1],ht===!0&&gt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function $e(L,W,Q,j){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||nt.intersectsSprite(L)){j&&Z.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Et);let At=lt.update(L),Nt=L.material;Nt.visible&&g.push(L,At,Nt,Q,Z.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||nt.intersectsObject(L))){let At=lt.update(L),Nt=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Z.copy(L.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Z.copy(At.boundingSphere.center)),Z.applyMatrix4(L.matrixWorld).applyMatrix4(Et)),Array.isArray(Nt)){let Ft=At.groups;for(let Xt=0,Zt=Ft.length;Xt<Zt;Xt++){let Ot=Ft[Xt],ie=Nt[Ot.materialIndex];ie&&ie.visible&&g.push(L,At,ie,Q,Z.z,Ot)}}else Nt.visible&&g.push(L,At,Nt,Q,Z.z,null)}}let _t=L.children;for(let At=0,Nt=_t.length;At<Nt;At++)$e(_t[At],W,Q,j)}function nn(L,W,Q,j){let X=L.opaque,_t=L.transmissive,At=L.transparent;f.setupLightsView(Q),ht===!0&&gt.setGlobalState(x.clippingPlanes,Q),j&&vt.viewport(I.copy(j)),X.length>0&&mi(X,W,Q),_t.length>0&&mi(_t,W,Q),At.length>0&&mi(At,W,Q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Fe(L,W,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Qs:Gn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let _t=f.state.transmissionRenderTarget[j.id],At=j.viewport||I;_t.setSize(At.z,At.w);let Nt=x.getRenderTarget();x.setRenderTarget(_t),x.getClearColor(C),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),pt&&V.render(Q);let Ft=x.toneMapping;x.toneMapping=oi;let Xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),ht===!0&&gt.setGlobalState(x.clippingPlanes,j),mi(L,Q,j),N.updateMultisampleRenderTarget(_t),N.updateRenderTargetMipmap(_t),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ot=0,ie=W.length;Ot<ie;Ot++){let fe=W[Ot],me=fe.object,Je=fe.geometry,oe=fe.material,zt=fe.group;if(oe.side===de&&me.layers.test(j.layers)){let Dn=oe.side;oe.side=ze,oe.needsUpdate=!0,gi(me,Q,j,Je,oe,zt),oe.side=Dn,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(N.updateMultisampleRenderTarget(_t),N.updateRenderTargetMipmap(_t))}x.setRenderTarget(Nt),x.setClearColor(C,D),Xt!==void 0&&(j.viewport=Xt),x.toneMapping=Ft}function mi(L,W,Q){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_t=L.length;X<_t;X++){let At=L[X],Nt=At.object,Ft=At.geometry,Xt=j===null?At.material:j,Zt=At.group;Nt.layers.test(Q.layers)&&gi(Nt,W,Q,Ft,Xt,Zt)}}function gi(L,W,Q,j,X,_t){L.onBeforeRender(x,W,Q,j,X,_t),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(x,W,Q,j,L,_t),X.transparent===!0&&X.side===de&&X.forceSinglePass===!1?(X.side=ze,X.needsUpdate=!0,x.renderBufferDirect(Q,W,j,X,L,_t),X.side=ai,X.needsUpdate=!0,x.renderBufferDirect(Q,W,j,X,L,_t),X.side=de):x.renderBufferDirect(Q,W,j,X,L,_t),L.onAfterRender(x,W,Q,j,X,_t)}function xi(L,W,Q){W.isScene!==!0&&(W=J);let j=Ct.get(L),X=f.state.lights,_t=f.state.shadowsArray,At=X.state.version,Nt=It.getParameters(L,X.state,_t,W,Q),Ft=It.getProgramCacheKey(Nt),Xt=j.programs;j.environment=L.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(L.isMeshStandardMaterial?G:R).get(L.envMap||j.environment),j.envMapRotation=j.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Xt===void 0&&(L.addEventListener("dispose",St),Xt=new Map,j.programs=Xt);let Zt=Xt.get(Ft);if(Zt!==void 0){if(j.currentProgram===Zt&&j.lightsStateVersion===At)return xl(L,Nt),Zt}else Nt.uniforms=It.getUniforms(L),L.onBeforeCompile(Nt,x),Zt=It.acquireProgram(Nt,Ft),Xt.set(Ft,Zt),j.uniforms=Nt.uniforms;let Ot=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ot.clippingPlanes=gt.uniform),xl(L,Nt),j.needsLights=Cu(L),j.lightsStateVersion=At,j.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.lightProbe.value=X.state.probe,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.directionalShadowMap.value=X.state.directionalShadowMap,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotShadowMap.value=X.state.spotShadowMap,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMap.value=X.state.pointShadowMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Zt,j.uniformsList=null,Zt}function gl(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=os.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function xl(L,W){let Q=Ct.get(L);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Au(L,W,Q,j,X){W.isScene!==!0&&(W=J),N.resetTextureUnits();let _t=W.fog,At=j.isMeshStandardMaterial?W.environment:null,Nt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ys,Ft=(j.isMeshStandardMaterial?G:R).get(j.envMap||At),Xt=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Zt=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ot=!!Q.morphAttributes.position,ie=!!Q.morphAttributes.normal,fe=!!Q.morphAttributes.color,me=oi;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(me=x.toneMapping);let Je=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,oe=Je!==void 0?Je.length:0,zt=Ct.get(j),Dn=f.state.lights;if(ht===!0&&(xt===!0||L!==b)){let hn=L===b&&j.id===E;gt.setState(j,L,hn)}let ae=!1;j.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Dn.state.version||zt.outputColorSpace!==Nt||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Ft||j.fog===!0&&zt.fog!==_t||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==gt.numPlanes||zt.numIntersection!==gt.numIntersection)||zt.vertexAlphas!==Xt||zt.vertexTangents!==Zt||zt.morphTargets!==Ot||zt.morphNormals!==ie||zt.morphColors!==fe||zt.toneMapping!==me||zt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,zt.__version=j.version);let mn=zt.currentProgram;ae===!0&&(mn=xi(j,W,X));let ki=!1,sn=!1,Ns=!1,ge=mn.getUniforms(),Tn=zt.uniforms;if(vt.useProgram(mn.program)&&(ki=!0,sn=!0,Ns=!0),j.id!==E&&(E=j.id,sn=!0),ki||b!==L){vt.buffers.depth.getReversed()?(mt.copy(L.projectionMatrix),yf(mt),vf(mt),ge.setValue(k,"projectionMatrix",mt)):ge.setValue(k,"projectionMatrix",L.projectionMatrix),ge.setValue(k,"viewMatrix",L.matrixWorldInverse);let Jn=ge.map.cameraPosition;Jn!==void 0&&Jn.setValue(k,yt.setFromMatrixPosition(L.matrixWorld)),Lt.logarithmicDepthBuffer&&ge.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ge.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,sn=!0,Ns=!0)}if(X.isSkinnedMesh){ge.setOptional(k,X,"bindMatrix"),ge.setOptional(k,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ge.setValue(k,"boneTexture",hn.boneTexture,N))}X.isBatchedMesh&&(ge.setOptional(k,X,"batchingTexture"),ge.setValue(k,"batchingTexture",X._matricesTexture,N),ge.setOptional(k,X,"batchingIdTexture"),ge.setValue(k,"batchingIdTexture",X._indirectTexture,N),ge.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(k,"batchingColorTexture",X._colorsTexture,N));let Fs=Q.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&tt.update(X,Q,mn),(sn||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,ge.setValue(k,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Tn.envMap.value=Ft,Tn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Tn.envMapIntensity.value=W.environmentIntensity),sn&&(ge.setValue(k,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&Ru(Tn,Ns),_t&&j.fog===!0&&Mt.refreshFogUniforms(Tn,_t),Mt.refreshMaterialUniforms(Tn,j,O,z,f.state.transmissionRenderTarget[L.id]),os.upload(k,gl(zt),Tn,N)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(os.upload(k,gl(zt),Tn,N),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ge.setValue(k,"center",X.center),ge.setValue(k,"modelViewMatrix",X.modelViewMatrix),ge.setValue(k,"normalMatrix",X.normalMatrix),ge.setValue(k,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let hn=j.uniformsGroups;for(let Jn=0,Kn=hn.length;Jn<Kn;Jn++){let _l=hn[Jn];B.update(_l,mn),B.bind(_l,mn)}}return mn}function Ru(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Cu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,W,Q){Ct.get(L.texture).__webglTexture=W,Ct.get(L.depthTexture).__webglTexture=Q;let j=Ct.get(L);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){let Q=Ct.get(L);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,Q=0){A=L,v=W,w=Q;let j=!0,X=null,_t=!1,At=!1;if(L){let Ft=Ct.get(L);if(Ft.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Ft.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Ft.__hasExternalTextures)N.rebindTextures(L,Ct.get(L.texture).__webglTexture,Ct.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ot=L.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&Ct.has(Ot)&&(L.width!==Ot.image.width||L.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}let Xt=L.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(At=!0);let Zt=Ct.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?X=Zt[W][Q]:X=Zt[W],_t=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?X=Ct.get(L).__webglMultisampledFramebuffer:Array.isArray(Zt)?X=Zt[Q]:X=Zt,I.copy(L.viewport),U.copy(L.scissor),T=L.scissorTest}else I.copy(ot).multiplyScalar(O).floor(),U.copy(ct).multiplyScalar(O).floor(),T=Rt;if(vt.bindFramebuffer(k.FRAMEBUFFER,X)&&j&&vt.drawBuffers(L,X),vt.viewport(I),vt.scissor(U),vt.setScissorTest(T),_t){let Ft=Ct.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,Q)}else if(At){let Ft=Ct.get(L.texture),Xt=W||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,Q||0,Xt)}E=-1},this.readRenderTargetPixels=function(L,W,Q,j,X,_t,At){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){vt.bindFramebuffer(k.FRAMEBUFFER,Nt);try{let Ft=L.texture,Xt=Ft.format,Zt=Ft.type;if(!Lt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-j&&Q>=0&&Q<=L.height-X&&k.readPixels(W,Q,j,X,ft.convert(Xt),ft.convert(Zt),_t)}finally{let Ft=A!==null?Ct.get(A).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(L,W,Q,j,X,_t,At){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){let Ft=L.texture,Xt=Ft.format,Zt=Ft.type;if(!Lt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-j&&Q>=0&&Q<=L.height-X){vt.bindFramebuffer(k.FRAMEBUFFER,Nt);let Ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(W,Q,j,X,ft.convert(Xt),ft.convert(Zt),0);let ie=A!==null?Ct.get(A).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,ie);let fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _f(k,fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.deleteBuffer(Ot),k.deleteSync(fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,Q=0){L.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);let j=Math.pow(2,-Q),X=Math.floor(L.image.width*j),_t=Math.floor(L.image.height*j),At=W!==null?W.x:0,Nt=W!==null?W.y:0;N.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,At,Nt,X,_t),vt.unbindTexture()},this.copyTextureToTexture=function(L,W,Q=null,j=null,X=0){L.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1],W=arguments[2],X=arguments[3]||0,Q=null);let _t,At,Nt,Ft,Xt,Zt,Ot,ie,fe,me=L.isCompressedTexture?L.mipmaps[X]:L.image;Q!==null?(_t=Q.max.x-Q.min.x,At=Q.max.y-Q.min.y,Nt=Q.isBox3?Q.max.z-Q.min.z:1,Ft=Q.min.x,Xt=Q.min.y,Zt=Q.isBox3?Q.min.z:0):(_t=me.width,At=me.height,Nt=me.depth||1,Ft=0,Xt=0,Zt=0),j!==null?(Ot=j.x,ie=j.y,fe=j.z):(Ot=0,ie=0,fe=0);let Je=ft.convert(W.format),oe=ft.convert(W.type),zt;W.isData3DTexture?(N.setTexture3D(W,0),zt=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),zt=k.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),zt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let Dn=k.getParameter(k.UNPACK_ROW_LENGTH),ae=k.getParameter(k.UNPACK_IMAGE_HEIGHT),mn=k.getParameter(k.UNPACK_SKIP_PIXELS),ki=k.getParameter(k.UNPACK_SKIP_ROWS),sn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ft),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Zt);let Ns=L.isDataArrayTexture||L.isData3DTexture,ge=W.isDataArrayTexture||W.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Tn=Ct.get(L),Fs=Ct.get(W),hn=Ct.get(Tn.__renderTarget),Jn=Ct.get(Fs.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,hn.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Kn=0;Kn<Nt;Kn++)Ns&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(L).__webglTexture,X,Zt+Kn),L.isDepthTexture?(ge&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(W).__webglTexture,X,fe+Kn),k.blitFramebuffer(Ft,Xt,_t,At,Ot,ie,_t,At,k.DEPTH_BUFFER_BIT,k.NEAREST)):ge?k.copyTexSubImage3D(zt,X,Ot,ie,fe+Kn,Ft,Xt,_t,At):k.copyTexSubImage2D(zt,X,Ot,ie,fe+Kn,Ft,Xt,_t,At);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ge?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(zt,X,Ot,ie,fe,_t,At,Nt,Je,oe,me.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,X,Ot,ie,fe,_t,At,Nt,Je,me.data):k.texSubImage3D(zt,X,Ot,ie,fe,_t,At,Nt,Je,oe,me):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,Ot,ie,_t,At,Je,oe,me.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,Ot,ie,me.width,me.height,Je,me.data):k.texSubImage2D(k.TEXTURE_2D,X,Ot,ie,_t,At,Je,oe,me);k.pixelStorei(k.UNPACK_ROW_LENGTH,Dn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),k.pixelStorei(k.UNPACK_SKIP_PIXELS,mn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ki),k.pixelStorei(k.UNPACK_SKIP_IMAGES,sn),X===0&&W.generateMipmaps&&k.generateMipmap(zt),vt.unbindTexture()},this.copyTextureToTexture3D=function(L,W,Q=null,j=null,X=0){return L.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,L=arguments[2],W=arguments[3],X=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,Q,j,X)},this.initRenderTarget=function(L){Ct.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),vt.unbindTexture()},this.resetState=function(){v=0,w=0,A=null,vt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hc=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},es=new ce,yh=new ce,Er=[],vh=new Xn,pg=new ce,Vs=new le,Gs=new li,Jr=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),vh.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Gs.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),yh.multiplyMatrices(n,es),Vs.matrixWorld=yh,Vs.raycast(t,Er);for(let o=0,a=Er.length;o<a;o++){let c=Er[o];c.instanceId=r,c.object=this,e.push(c)}Er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(s*this.count),s,this.count,Lc,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var uc=class extends qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mh=new ce,fc=new zr,Tr=new li,Ar=new Y,Kr=class extends ke{constructor(t=new ue,e=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,t.ray.intersectsSphere(Tr)===!1)return;Mh.copy(s).invert(),fc.copy(t.ray).applyMatrix4(Mh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=d,_=m;p<_;p++){let g=l.getX(p);Ar.fromBufferAttribute(u,g),bh(Ar,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=d,_=m;p<_;p++)Ar.fromBufferAttribute(u,p),bh(Ar,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bh(i,t,e,n,s,r,o){let a=fc.distanceSqToPoint(i);if(a<e){let c=new Y;fc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yn=class extends je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Y,h=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gs=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],p=0,_=[],g=n/2,f=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(m,2));function y(){let x=new Y,M=new Y,v=0,w=(e-t)/n;for(let A=0;A<=r;A++){let E=[],b=A/r,I=b*(e-t)+t;for(let U=0;U<=s;U++){let T=U/s,C=T*c+a,D=Math.sin(C),P=Math.cos(C);M.x=I*D,M.y=-b*n+g,M.z=I*P,u.push(M.x,M.y,M.z),x.set(D,w,P).normalize(),d.push(x.x,x.y,x.z),m.push(T,1-b),E.push(p++)}_.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){let b=_[E][A],I=_[E+1][A],U=_[E+1][A+1],T=_[E][A+1];(t>0||E!==0)&&(h.push(b,I,T),v+=3),(e>0||E!==r-1)&&(h.push(I,U,T),v+=3)}l.addGroup(f,v,0),f+=v}function S(x){let M=p,v=new jt,w=new Y,A=0,E=x===!0?t:e,b=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*b,0),d.push(0,b,0),m.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let C=U/s*c+a,D=Math.cos(C),P=Math.sin(C);w.x=E*P,w.y=g*b,w.z=E*D,u.push(w.x,w.y,w.z),d.push(0,b,0),v.x=D*.5+.5,v.y=P*.5*b+.5,m.push(v.x,v.y),p++}for(let U=0;U<s;U++){let T=M+U,C=I+U;x===!0?h.push(C,C+1,T):h.push(C+1,C,T),A+=3}l.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xs=class i extends gs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new Y,x=new Y,M=new Y;for(let v=0;v<e.length;v+=3)m(e[v+0],S),m(e[v+1],x),m(e[v+2],M),c(S,x,M,y)}function c(y,S,x,M){let v=M+1,w=[];for(let A=0;A<=v;A++){w[A]=[];let E=y.clone().lerp(x,A/v),b=S.clone().lerp(x,A/v),I=v-A;for(let U=0;U<=I;U++)U===0&&A===v?w[A][U]=E:w[A][U]=E.clone().lerp(b,U/I)}for(let A=0;A<v;A++)for(let E=0;E<2*(v-A)-1;E++){let b=Math.floor(E/2);E%2===0?(d(w[A][b+1]),d(w[A+1][b]),d(w[A][b])):(d(w[A][b+1]),d(w[A+1][b+1]),d(w[A+1][b]))}}function l(y){let S=new Y;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(y),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let y=new Y;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let x=g(y)/2/Math.PI+.5,M=f(y)/Math.PI+.5;o.push(x,1-M)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],x=o[y+2],M=o[y+4],v=Math.max(S,x,M),w=Math.min(S,x,M);v>.9&&w<.1&&(S<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,S){let x=y*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function p(){let y=new Y,S=new Y,x=new Y,M=new Y,v=new jt,w=new jt,A=new jt;for(let E=0,b=0;E<r.length;E+=9,b+=6){y.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),v.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),M.copy(y).add(S).add(x).divideScalar(3);let I=g(M);_(v,b+0,y,I),_(w,b+2,S,I),_(A,b+4,x,I)}}function _(y,S,x,M){M<0&&y.x===1&&(o[S]=y.x-1),x.x===0&&x.z===0&&(o[S]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Js=class i extends dc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ks=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,m=new Y,p=new jt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let f=r+g/n*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let f=0;f<n;f++){let y=f+g,S=y,x=y+n+1,M=y+n+2,v=y+1;a.push(S,x,v),a.push(x,M,v)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qr=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new Y,d=new Y,m=[],p=[],_=[],g=[];for(let f=0;f<=n;f++){let y=[],S=f/n,x=0;f===0&&o===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let v=M/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(v+x,1-S),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let S=h[f][y+1],x=h[f][y],M=h[f+1][y],v=h[f+1][y+1];(f!==0||o>0)&&m.push(S,x,v),(f!==n-1||c<Math.PI)&&m.push(x,M,v)}this.setIndex(m),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jr=class extends qn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Xe=class extends qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},to=class extends Xe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Rr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=t,a=2*e-n;break;case El:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=t,c=2*n-e;break;case El:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,f=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-m)*g+(1.5+m)*_+.5*p,x=m*g-m*_;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+y*o[l+M]+S*o[c+M]+x*o[u+M];return r}},mc=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},gc=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,m=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[m+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=qa;var Li=class extends vn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ur;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends vn{};xc.prototype.ValueTypeName="color";var _c=class extends vn{};_c.prototype.ValueTypeName="number";var yc=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends vn{InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends vn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ur;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends vn{};vc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],p=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null}}},gg=new Mc,bc=class{constructor(t){this.manager=t!==void 0?t:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},io=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},aa=new ce,Sh=new Y,wh=new Y,Sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wc=class extends Sc{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oc="\\[\\]\\.:\\/",xg=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",_g="[^"+Oc.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",Bc),vg=/(WCOD+)?/.source.replace("WCOD",_g),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Sg=new RegExp("^"+yg+vg+Mg+bg+"$"),wg=["material","materials","bones","map"],Ec=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xg,"")}static parseTrackName(t){let e=Sg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Ec;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);var Eg={lock:38,cg:.46,cgz:0,freq:2,zeta:.42,travel:.16,grip:1.05,gripRear:1.05,off:.75,cda:.62,df:.25,rpm:6800,gears:6,engine:"front",doors:2,roofW:.7,corner:.34,bulge:.1,tumble:.07,flare:.03,crown:.045,lights:"slim",feats:[],spokes:5,arb:.55},Se=i=>({...Eg,...i}),Pe=[Se({id:"k92",name:"Kaido K-92",type:"\u043A\u0443\u043F\u0435",drive:"RWD",hp:425,mass:1350,size:[4.48,1.8,1.28],wb:2.58,fo:.92,gc:.13,wr:.325,ww:.255,sh:[.62,.86,.92,.88],cab:[.72,.02,-.72,-1.38],color:"#d8262c",lock:48,gripRear:1.02,feats:["wing","skirt","scoop"],lights:"wide",spokes:6}),Se({id:"s15",name:"Rin S15",type:"\u043B\u0451\u0433\u043A\u043E\u0435 \u043A\u0443\u043F\u0435",drive:"RWD",hp:336,mass:1220,size:[4.42,1.72,1.27],wb:2.52,fo:.9,gc:.13,wr:.315,ww:.24,sh:[.6,.85,.93,.91],cab:[.66,-.06,-.8,-1.42],color:"#1f9fb5",lock:50,gripRear:1,corner:.42,lights:"slim",feats:["lip","skirt"],spokes:10}),Se({id:"aerovr",name:"Aero VR",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:615,mass:1540,size:[4.52,1.96,1.17],wb:2.66,fo:1.02,gc:.11,wr:.345,ww:.3,sh:[.52,.76,.93,.9],cab:[1.1,.2,-.42,-1.5],color:"#f4f4ef",cg:.41,cgz:-.14,freq:2.4,travel:.11,grip:1.18,gripRear:1.24,off:.6,df:1.1,engine:"mid",rpm:7800,gears:7,roofW:.6,bulge:.2,corner:.5,tumble:.1,flare:.05,lights:"slim",feats:["wing","splitter","intake"],spokes:10}),Se({id:"zenith",name:"Zenith V8",type:"\u043C\u0430\u0441\u043B\u043A\u0430\u0440",drive:"RWD",hp:556,mass:1720,size:[4.86,1.93,1.37],wb:2.78,fo:.94,gc:.15,wr:.355,ww:.28,sh:[.8,.98,1.02,.98],cab:[.42,-.24,-.98,-1.66],color:"#e8761a",cg:.5,cgz:.08,freq:1.75,grip:1.02,gripRear:1,rpm:6200,corner:.2,bulge:.05,tumble:.05,lights:"round",feats:["scoop","stripes","lip"],spokes:5,lock:42}),Se({id:"shin",name:"Shin R4",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:378,mass:1380,size:[4.45,1.77,1.45],wb:2.62,fo:.92,gc:.18,wr:.325,ww:.235,sh:[.72,.94,1,.99],cab:[.8,.18,-.74,-1.24],color:"#2453b8",doors:4,cg:.49,freq:1.8,travel:.21,off:1,feats:["wing","scoop","flaps","lamps"],lights:"wide",spokes:6}),Se({id:"nova",name:"Nova RS",type:"\u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:266,mass:1160,size:[3.98,1.72,1.41],wb:2.5,fo:.8,gc:.14,wr:.305,ww:.215,sh:[.72,.94,.99,.97],cab:[.74,.12,-1.1,-1.52],color:"#f2c21a",cg:.48,cgz:.18,gripRear:1,lights:"round",feats:["roofspoiler","skirt"],spokes:5}),Se({id:"kite",name:"Kite GT",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"FWD",hp:311,mass:1270,size:[4.3,1.81,1.42],wb:2.64,fo:.88,gc:.14,wr:.33,ww:.24,sh:[.7,.93,1.03,1.03],cab:[.92,.22,-1.12,-1.66],color:"#58616b",doors:4,cg:.48,cgz:.17,grip:1.1,lights:"slim",feats:["roofspoiler","splitter","wing"],spokes:10}),Se({id:"lumen",name:"Lumen EX",type:"\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"AWD",hp:404,mass:1810,size:[5.06,1.9,1.47],wb:2.98,fo:.9,gc:.15,wr:.35,ww:.25,sh:[.76,.98,1.05,1.02],cab:[.92,.24,-.86,-1.52],color:"#173f38",doors:4,cg:.51,freq:1.45,zeta:.36,lights:"wide",feats:["chrome","lip"],spokes:10,arb:.4}),Se({id:"orion",name:"Orion 6",type:"\u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0441\u0435\u0434\u0430\u043D",drive:"RWD",hp:476,mass:1640,size:[4.72,1.88,1.42],wb:2.82,fo:.82,gc:.13,wr:.345,ww:.27,sh:[.73,.96,1.03,1.02],cab:[.8,.16,-.8,-1.36],color:"#5b2a86",doors:4,cg:.47,grip:1.12,gripRear:1.12,lights:"round",feats:["lip","splitter","skirt"],spokes:10,lock:44}),Se({id:"atlas",name:"Atlas XR",type:"\u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:414,mass:2190,size:[4.7,1.96,1.84],wb:2.8,fo:.86,gc:.29,wr:.405,ww:.27,sh:[1.02,1.2,1.24,1.22],cab:[.78,.26,-1.56,-1.92],color:"#8c8f6a",doors:4,cg:.68,freq:1.4,travel:.3,off:1.18,grip:.95,gripRear:.98,cda:.95,df:0,roofW:.76,corner:.26,lights:"wide",feats:["rack","cladding"],spokes:6,arb:.7,lock:36}),Se({id:"bison",name:"Bison 4X",type:"\u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:381,mass:2310,size:[5.42,1.98,1.86],wb:3.35,fo:.92,gc:.29,wr:.41,ww:.27,sh:[1.06,1.2,1.22,1.2],cab:[.98,.42,-.62,-.78],color:"#a63a24",doors:4,cg:.68,cgz:.14,freq:1.45,travel:.29,off:1.14,grip:.93,gripRear:.93,cda:1.05,df:0,roofW:.76,corner:.2,bulge:.05,rpm:5600,lights:"square",feats:["bed","chrome","cladding"],spokes:6,arb:.7,lock:36}),Se({id:"dune",name:"Dune T1",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u0438\u043A\u0430\u043F",drive:"AWD",hp:611,mass:1960,size:[4.95,2.08,1.86],wb:3.02,fo:.8,gc:.4,wr:.455,ww:.32,sh:[1.06,1.24,1.26,1.24],cab:[.72,.18,-.62,-.84],color:"#efe9dc",doors:2,cg:.72,freq:1.35,zeta:.5,travel:.42,off:1.28,grip:.95,gripRear:.95,cda:1.05,df:0,roofW:.7,flare:.11,corner:.34,bulge:.12,rpm:6600,lights:"round",feats:["bed","spare","lightbar","livery","cage"],spokes:8,arb:.6,lock:38}),Se({id:"nord",name:"Nord XL",type:"\u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:501,mass:2540,size:[5.1,2.04,1.96],wb:3.05,fo:.88,gc:.31,wr:.43,ww:.29,sh:[1.14,1.27,1.29,1.28],cab:[.86,.52,-1.88,-2.1],color:"#20262b",doors:4,cg:.74,freq:1.35,travel:.31,off:1.2,grip:.95,gripRear:.97,cda:1.2,df:0,roofW:.82,corner:.14,bulge:.03,tumble:.03,lights:"square",feats:["rack","cladding","spareback","bullbar"],spokes:6,arb:.75,lock:35}),Se({id:"swift",name:"Swift X",type:"\u0440\u0430\u043B\u043B\u0438\u0439\u043D\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",drive:"AWD",hp:350,mass:1190,size:[4.02,1.82,1.4],wb:2.52,fo:.8,gc:.19,wr:.325,ww:.24,sh:[.72,.94,1.01,.99],cab:[.7,.08,-1.08,-1.5],color:"#19a56b",cg:.47,freq:1.8,travel:.24,off:1.08,flare:.09,lights:"slim",feats:["wing","roofscoop","flaps","lamps","livery"],spokes:8}),Se({id:"blitz",name:"Blitz V10",type:"\u0441\u0443\u043F\u0435\u0440\u043A\u0430\u0440",drive:"AWD",hp:708,mass:1620,size:[4.54,2.02,1.14],wb:2.68,fo:1,gc:.1,wr:.35,ww:.32,sh:[.48,.74,.95,.92],cab:[1.28,.1,-.36,-1.24],color:"#a4d020",cg:.4,cgz:-.17,freq:2.5,travel:.1,grip:1.22,gripRear:1.3,off:.55,df:1.3,engine:"mid",rpm:8400,gears:7,roofW:.56,corner:.22,bulge:.26,tumble:.13,flare:.04,lights:"slim",feats:["splitter","intake","bigwing"],spokes:5}),Se({id:"mistral",name:"Mistral R",type:"\u043B\u0451\u0433\u043A\u0438\u0439 \u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:322,mass:1110,size:[3.96,1.72,1.2],wb:2.32,fo:.82,gc:.13,wr:.305,ww:.225,sh:[.6,.82,.88,.84],cab:[.5,.14,-.62,-.86],color:"#e4dccb",cg:.42,open:!0,corner:.46,bulge:.16,lights:"round",feats:["hoops"],spokes:8,lock:44,gripRear:1.04}),Se({id:"veloce",name:"Veloce S",type:"\u0440\u043E\u0434\u0441\u0442\u0435\u0440",drive:"RWD",hp:456,mass:1340,size:[4.4,1.9,1.19],wb:2.6,fo:.94,gc:.12,wr:.34,ww:.28,sh:[.58,.82,.94,.88],cab:[.42,0,-.82,-1.16],color:"#9c1730",cg:.43,cgz:-.05,open:!0,corner:.44,bulge:.2,tumble:.09,flare:.045,grip:1.12,gripRear:1.14,rpm:7600,lights:"wide",feats:["hoops","splitter","lip","intake"],spokes:10,lock:42}),Se({id:"volt",name:"Volt E7",type:"\u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0444\u0430\u0441\u0442\u0431\u044D\u043A",drive:"AWD",hp:650,mass:2150,size:[4.98,1.96,1.42],wb:2.96,fo:.88,gc:.14,wr:.36,ww:.28,sh:[.7,.95,1.06,1.07],cab:[1.08,.28,-.7,-1.92],color:"#b9c6cf",doors:4,cg:.42,freq:1.8,grip:1.12,gripRear:1.16,engine:"ev",gears:1,rpm:15e3,cda:.52,corner:.48,bulge:.16,lights:"bar",feats:["noGrille","lip"],spokes:5}),Se({id:"draco",name:"Draco D1",type:"\u0434\u0440\u0438\u0444\u0442-\u043A\u0443\u043F\u0435",drive:"RWD",hp:593,mass:1290,size:[4.46,1.92,1.25],wb:2.62,fo:.88,gc:.1,wr:.33,ww:.285,sh:[.6,.86,.93,.91],cab:[.68,0,-.78,-1.38],color:"#ff4f8b",cg:.42,freq:2.4,travel:.13,lock:58,grip:1.16,gripRear:1.02,flare:.1,corner:.36,rpm:7600,lights:"slim",feats:["bigwing","splitter","skirt","livery","cage","scoop"],spokes:6}),Se({id:"titan",name:"Titan Baja",type:"\u0433\u043E\u043D\u043E\u0447\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",drive:"AWD",hp:576,mass:1880,size:[4.4,2.1,1.9],wb:2.9,fo:.66,gc:.46,wr:.47,ww:.33,sh:[1.08,1.26,1.28,1.24],cab:[.58,.1,-1.16,-1.62],color:"#f08c00",cg:.76,freq:1.3,zeta:.5,travel:.46,off:1.32,grip:.95,gripRear:.95,cda:1.1,df:0,roofW:.7,flare:.13,corner:.36,bulge:.16,rpm:6600,lights:"round",feats:["lightbar","spareback","bullbar","cage","livery"],spokes:8,arb:.6,lock:38})],Yh={RWD:"\u0437\u0430\u0434\u043D\u0438\u0439",FWD:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439",AWD:"\u043F\u043E\u043B\u043D\u044B\u0439"},tr=["#d8262c","#e8761a","#f2c21a","#19a56b","#1f9fb5","#2453b8","#5b2a86","#ff4f8b","#f4f4ef","#8a949c","#20262b","#8c8f6a"],Zn=i=>Pe.find(t=>t.id===i)||Pe[0];var Mn={asphalt:{mu:1,roll:.012,off:0,name:"\u0430\u0441\u0444\u0430\u043B\u044C\u0442"},concrete:{mu:.95,roll:.013,off:0,name:"\u0431\u0435\u0442\u043E\u043D"},slick:{mu:.1,roll:.01,off:0,name:"\u0441\u043A\u043E\u043B\u044C\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430"},dirt:{mu:.72,roll:.03,off:1,name:"\u0433\u0440\u0443\u043D\u0442"},grass:{mu:.6,roll:.045,off:1,name:"\u0442\u0440\u0430\u0432\u0430"},mud:{mu:.42,roll:.09,off:1,name:"\u0433\u0440\u044F\u0437\u044C"},rock:{mu:.85,roll:.03,off:1,name:"\u043A\u0430\u043C\u043D\u0438"}},Tg=(i,t,e)=>{let n=Math.cos(i.yaw),s=Math.sin(i.yaw),r=t-i.x,o=e-i.z,a=r*n-o*s,c=r*s+o*n;return c<0||c>i.l+i.back||Math.abs(a)>i.w/2?0:Math.max(0,Math.min(i.h*c/i.l,(i.l+i.back-c)*i.h/i.back,(i.w/2-Math.abs(a))*i.h/i.side))},Ag=(i,t,e)=>{let n=t-i.x,s=e-i.z;return Math.abs(n)>i.w/2||s<0||s>i.l?0:Math.min(1,(i.w/2-Math.abs(n))/.3)*i.h*.5*(1-Math.cos(s/i.step*Math.PI*2))},Pn=(i,t,e,n,s,r=0,o="barrier",a=null,c=0)=>({x:i,y:c+n/2,z:t,hx:e/2,hy:n/2,hz:s/2,yaw:r,kind:o,color:a}),Ui=(i,t,e,n,s="pole",r=0)=>({x:i,z:t,r:e,y0:r,h:n,kind:s});function lo(i){i.normal=i.normal||((t,e,n)=>{let r=i.height(t,e),o=i.height(t+.12,e)-r,a=i.height(t,e+.12)-r,c=1/Math.hypot(o/.12,1,a/.12);return n[0]=-o/.12*c,n[1]=c,n[2]=-a/.12*c,n});for(let t of i.boxes)t.c=Math.cos(t.yaw),t.s=Math.sin(t.yaw),t.rad=Math.hypot(t.hx,t.hz);return i}function $h(i,t,e,n){for(let r=-t+12/2;r<t;r+=12)for(let o of[-1,1])i.push({...Pn(r,o*e,12,1.1,.7,0,n),skip:"x"});for(let r=-e+12/2;r<e;r+=12)for(let o of[-1,1])i.push({...Pn(o*t,r,.7,1.1,12,0,n),skip:"z"})}function Jh(){let i=[],t=[],e=[];$h(i,300,300,"barrier"),i.push(Pn(-120,150,16,3.2,2.4,0,"crashwall"),Pn(-150,150,14,3.2,2.4,0,"crashwall")),t.push(Ui(-95,150,.17,5,"testpole"));for(let l=0;l<7;l++)t.push(Ui(60+l*14,60,.14,4.5,"pole"));for(let l=0;l<6;l++)i.push(Pn(66+l*15,120,5,.95,.65,(l%2?1:-1)*.35,"barrier"));i.push(Pn(150,-40,9,2.6,9,Math.PI/4,"crashwall"));for(let l=0;l<10;l++)e.push([20,30+l*13]);for(let l=0;l<24;l++){let h=l/24*Math.PI*2;e.push([Math.sin(h)*12,-90+Math.cos(h)*12])}for(let l=0;l<6;l++)for(let h=0;h<=l%3;h++)i.push(Pn(170+l%3*22,205+Math.floor(l/3)*26,2.44,2.6,12.2,l*.5,"container",["#b5432e","#2f6f8f","#c9932b"][(l+h)%3],h*2.6));let r=[{x:-230,z:-180,yaw:0,w:14,l:46,h:8,back:2.2,side:1.6},{x:240,z:40,yaw:0,w:10,l:24,h:3.4,back:24,side:1.2},{x:80,z:-130,yaw:0,w:7,l:12,h:1.5,back:1.2,side:.5},{x:100,z:-130,yaw:0,w:7,l:14,h:2.6,back:1.6,side:.6},{x:80,z:-76,yaw:Math.PI,w:9,l:18,h:1.5,back:1,side:.6},{x:122,z:-130,yaw:0,w:3.2,l:9,h:1.1,back:1,side:.4}],o=[{x:160,z:-140,w:8,l:48,h:.13,step:3},{x:174,z:-140,w:8,l:48,h:.26,step:6}],a={x0:-158,x1:-142,z0:20,z1:148.8},c={x:-120,z:-120,r:26};return lo({id:"polygon",name:"\u041F\u043E\u043B\u0438\u0433\u043E\u043D",desc:"600 \xD7 600 \u043C \u0430\u0441\u0444\u0430\u043B\u044C\u0442\u0430: \u0441\u0442\u0435\u043D\u044B, \u0441\u0442\u043E\u043B\u0431\u044B, \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u044B \u0438 \u043A\u0440\u0443\u0433 \u0434\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430",hx:300,hz:300,boxes:i,cyls:t,cones:e,ramps:r,bumps:o,slick:a,pad:c,spheres:[],spawn:{x:0,z:-20,yaw:0},parked:[{car:"lumen",color:"#8a949c",x:-40,z:70,yaw:1.57},{car:"nova",color:"#f2c21a",x:-52,z:78,yaw:.5},{car:"bison",color:"#a63a24",x:-30,z:86,yaw:2.4}],labels:[["\u0421\u0422\u0415\u041D\u042B",-120,60,10],["\u0411\u041E\u041B\u042C\u0428\u041E\u0419 \u041F\u0420\u042B\u0416\u041E\u041A",-230,-196,7],["\u0414\u0420\u0418\u0424\u0422",0,-90,9],["\u0422\u0420\u0410\u041C\u041F\u041B\u0418\u041D\u042B",95,-142,7],["\u0421\u041B\u0410\u041B\u041E\u041C",20,18,6],["\u0421\u0422\u041E\u041B\u0411\u042B",102,48,7],["\u0421\u041A\u041E\u041B\u042C\u0417\u041A\u041E",-120,-86,7],["\u041D\u0415\u0420\u041E\u0412\u041D\u041E\u0421\u0422\u0418",167,-148,5]],height(l,h){let u=0;for(let d of r){let m=Tg(d,l,h);m>u&&(u=m)}for(let d of o){let m=Ag(d,l,h);m>u&&(u=m)}return u},surface(l,h){return l>a.x0&&l<a.x1&&h>a.z0&&h<a.z1||(l-c.x)**2+(h-c.z)**2<c.r**2?Mn.slick:Mn.asphalt},crash(l,h){let u=Math.min(118,Math.max(24,h*2.1)),d={front:-120,rear:-120,side:-150,pole:-95}[l],m=148.8,p={front:0,rear:Math.PI,side:Math.PI/2,pole:0}[l];return{x:d,z:m-u-2.5,yaw:p,vx:0,vz:h}}})}var Te=(i,t)=>{let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295},hi=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Te(e,n)*(1-o)+Te(e+1,n)*o)*(1-a)+(Te(e,n+1)*(1-o)+Te(e+1,n+1)*o)*a},Le=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},er=(i,t,e)=>i+(t-i)*e,zc=[Mn.dirt,Mn.grass,Mn.mud,Mn.rock,Mn.asphalt];function kc(i,t,e=3){let n=i.length,s=[],r=o=>i[t?(o+n)%n:Math.min(n-1,Math.max(0,o))];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2),u=Math.max(2,Math.round(Math.hypot(l[0]-c[0],l[2]-c[2])/e));for(let d=0;d<u;d++){let m=d/u,p=_=>.5*(2*c[_]+(l[_]-a[_])*m+(2*a[_]-5*c[_]+4*l[_]-h[_])*m*m+(3*c[_]-a[_]-3*l[_]+h[_])*m*m*m);s.push([p(0),p(1),p(2)])}}return t||s.push([...i[n-1]]),s}function Kh(i,t,e,n,s){let r=Math.round(i*2/t)+1,o=new Float32Array(r*r),a=new Uint8Array(r*r),c=new Float32Array(r*r).fill(1e3),l=new Float32Array(r*r),h=new Uint8Array(r*r);for(let p of n){let _=p.w/2+p.fall,g=p.pts,f=g.length;for(let y=0;y<(p.closed?f:f-1);y++){let S=g[y],x=g[(y+1)%f],M=x[0]-S[0],v=x[2]-S[2],w=M*M+v*v+1e-6,A=Math.max(0,Math.floor((Math.min(S[0],x[0])-_+i)/t)),E=Math.min(r-1,Math.ceil((Math.max(S[0],x[0])+_+i)/t)),b=Math.max(0,Math.floor((Math.min(S[2],x[2])-_+i)/t)),I=Math.min(r-1,Math.ceil((Math.max(S[2],x[2])+_+i)/t));for(let U=b;U<=I;U++)for(let T=A;T<=E;T++){let C=T*t-i,D=U*t-i,P=Math.min(1,Math.max(0,((C-S[0])*M+(D-S[2])*v)/w)),z=Math.hypot(C-S[0]-M*P,D-S[2]-v*P)-p.w/2,O=T+U*r;z<c[O]&&(c[O]=z,l[O]=S[1]+(x[1]-S[1])*P,h[O]=p.type)}}p.fall_=p.fall}let u=n[0].fall;for(let p=0;p<r;p++)for(let _=0;_<r;_++){let g=_*t-i,f=p*t-i,y=_+p*r,S=e(g,f),x=S[0],M=S[1];c[y]<u&&(x=er(l[y],x,Le(1.5,u,c[y])),c[y]<.6&&(M=h[y]));for(let v of s)g>=v.x0&&g<=v.x0+v.w&&f>=v.z0&&f<=v.z0+v.l&&(x=v.y-1,M=v.type);o[y]=x,a[y]=M}let d=(p,_)=>{let g=Math.min(r-1.001,Math.max(0,(p+i)/t)),f=Math.min(r-1.001,Math.max(0,(_+i)/t)),y=Math.floor(g),S=Math.floor(f),x=g-y,M=f-S,v=y+S*r;return x+M<=1?o[v]+(o[v+1]-o[v])*x+(o[v+r]-o[v])*M:o[v+r+1]+(o[v+r]-o[v+r+1])*(1-x)+(o[v+1]-o[v+r+1])*(1-M)},m=(p,_,g)=>_>p.x0&&_<p.x0+p.w&&g>p.z0&&g<p.z0+p.l;return{N:r,H:o,T:a,S:i,cell:t,types:zc,D:c,roadD:(p,_)=>c[Math.round((p+i)/t)+r*Math.round((_+i)/t)]??1e3,height:(p,_)=>{for(let g of s)if(m(g,p,_))return g.y+g.fn(p-g.x0,_-g.z0);return d(p,_)},surface:(p,_)=>{for(let y of s)if(m(y,p,_))return zc[y.type];let g=Math.min(r-1,Math.max(0,Math.round((p+i)/t))),f=Math.min(r-1,Math.max(0,Math.round((_+i)/t)));return zc[a[g+f*r]]}}}var Qh=(i,t,e,n)=>{for(let s=-t+4;s<t;s+=8)for(let r of[-1,1])i.push({...Pn(s,r*t,8,3.4,.6,0,n,null,e(s,r*t)-1.6),skip:"x"},{...Pn(r*t,s,.6,3.4,8,0,n,null,e(r*t,s)-1.6),skip:"z"})};function co(i,t,e,n,s){let r=0;for(let o=0;o<i*8&&r<i;o++){let a=(Te(o,e)-.5)*2*t,c=(Te(o,e+7)-.5)*2*t;n(a,c)&&(s(a,c,o),r++)}}function Rg(){let n=p=>120*(1-Le(-30,-222,p)*1),s=p=>120*Math.min(1,Math.max(0,1-(-28-p)/190)),r=[-218,-184,-150,-116,-82,-50],o=[[60,.5,205],[150,.5,190],[225,.5,130],[238,.5,0],[225,.5,-130],[160,1,-218]];r.forEach((p,_)=>{let g=_%2?1:-1,f=s(r[Math.max(0,_-1)]*.5+p*.5),y=s(((r[_+1]??-34)+p)*.5);_===0?o.push([60,4,p],[-50,9,p],[-84,y,p+6]):o.push([g*-84,f,p-6],[0,(f+y)/2,p],[g*84,y,p+6])}),o.push([72,119,-24],[46,120,-10],[16,120,-8]);let a=kc(o,!1),l=Kh(300,2,(p,_)=>{let g=hi(p/30+5,_/30+11),f=hi(p/9+50,_/9),y=Math.abs(p),S,x=_-22-(g-.5)*5,M=1.6*g+.4*f,v=1,w=x<0?120:x<8?120-96*x/8:Math.max(M,24-(x-8)*.8),A=Math.max(0,x),E=Math.floor(A/19),b=A-E*19,I=Math.max(M,120-24*(E+Math.min(1,Math.max(0,(b-13)/6))))+(x>0&&f>.6?(f-.6)*4:0),U=Math.max(M,120-Math.max(0,x)*.78+(x>0?(f-.5)*2.6:0)),T=Le(-46,-34,p),C=Le(34,46,p);S=U*(1-T)+w*T*(1-C)+I*C;let D=_>-28?S:Math.max(M,s(_)+(f-.5)*2),P=Le(108,205,y);return D=er(D,M,P),_>-28&&x<0&&y<108&&(D=120+(f-.5)*.15),D>M+6&&!(_<-28&&y<100)&&!(x<0&&y<104)&&(v=p<-40&&y<108?1:3),x<0&&_>-28&&y<108&&(v=0),_>150&&Math.abs(p)<55&&_<235&&(D=.5,v=0),[D,v]},[{pts:a,w:9,fall:13,type:0}],[]),h=[],u=[],d=[];Qh(h,295,l.height,"fence");let m=(p,_)=>Math.abs(l.height(p+1.5,_)-l.height(p-1.5,_))<2&&Math.abs(l.height(p,_+1.5)-l.height(p,_-1.5))<2;return co(170,286,5,(p,_)=>l.roadD(p,_)>5&&l.height(p,_)<100&&m(p,_)&&!(Math.abs(p)<110&&_>-30&&_<240),(p,_,g)=>d.push(Ui(p,_,.22+Te(g,4)*.14,6+Te(g,8)*5,"tree",l.height(p,_)-.4))),co(46,286,91,(p,_)=>l.roadD(p,_)>6&&l.height(p,_)<110&&!(Math.abs(p)<55&&_>0),(p,_,g)=>{let f=.8+Te(g,2)*1.8;u.push({x:p,y:l.height(p,_)+f*.2,z:_,r:f})}),lo({id:"mountain",name:"\u0413\u043E\u0440\u0430",desc:"\u0412\u0435\u0440\u0448\u0438\u043D\u0430 120 \u043C: \u043E\u0431\u0440\u044B\u0432, \u0443\u0441\u0442\u0443\u043F\u044B \u0438 \u0441\u043A\u043B\u043E\u043D, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443",hx:295,hz:295,boxes:h,spheres:u,cyls:d,cones:[[-34,12],[34,12],[-34,2],[34,2]],ramps:[],bumps:[],grid:l,patches:[],labels:[],roads:[],parked:[{car:"nova",color:"#f2c21a",x:-20,z:-16,yaw:.2},{car:"lumen",color:"#8a949c",x:6,z:190,yaw:1.4}],spawn:{x:0,z:-14,yaw:0},height:l.height,surface:l.surface})}function Cg(){let t=[],n=g=>225+46*Math.sin(g*3+.6)+26*Math.sin(g*5+2),s=(g,f)=>26*hi(g/95+9,f/95+3)+7*hi(g/34+40,f/34);for(let g=0;g<18;g++){let f=g/18*Math.PI*2,y=n(f),S=Math.sin(f)*y,x=Math.cos(f)*y;t.push([S,s(S,x)*.85+2,x])}let r=kc(t,!0),o=r[0],a=10,c=kc([[r[0][0],r[0][1],r[0][2]],[o[0]*.6,(o[1]+a)/2,o[2]*.6-4],[0,a,78],[0,a,34]],!1),l=[{x0:-34,z0:-34,w:16,l:60,y:a,type:2,fn:(g,f)=>{let y=Le(0,2,g)*Le(0,2,16-g)*Le(0,4,f)*Le(0,4,60-f),S=0;for(let x of[4.2,5.95,10,11.75]){let M=Math.abs(g-x);M<.5&&(S-=.26*(.5+.5*Math.cos(M/.5*Math.PI)))}return y*(S+.1*hi(g*1.5,f*.7)+.09*Math.sin(f*1.2))}},{x0:18,z0:-30,w:20,l:44,y:a,type:3,fn:(g,f)=>Le(0,2.5,g)*Le(0,2.5,20-g)*Le(0,4,f)*Le(0,4,44-f)*(.75*Math.pow(hi(g*.9+3,f*.9),2)+.22*hi(g*2.6,f*2.6))}],u=Kh(340,2,(g,f)=>{let y=Math.hypot(g,f),S=1-Le(62,105,y),x=s(g,f)+1*hi(g/9,f/9+77),M=1;if(x=er(x,a,S),y<56&&(M=0),g>-26&&g<26&&f<-44&&f>-140){let w=g<-9?0:g<9?1:2,A=[.27,.46,.68][w],E=-44-f,b=Math.min(11,E*A),I=Math.min(11,(f+140)*.42),U=Le(0,3,26-Math.abs(g));x=er(x,a+Math.min(b,I),U),M=0}let v=Math.hypot(g+74,f-20);return v<26&&(x=er(x,a-1.4,1-Le(8,26,v)),v<19&&(M=2)),x+=Le(314,340,Math.max(Math.abs(g),Math.abs(f)))*7,[x,M]},[{pts:r,closed:!0,w:10,fall:12,type:0},{pts:c,w:7,fall:12,type:0}],l),d=[],m=[],p=[];Qh(d,334,u.height,"fence");let _=(g,f)=>u.roadD(g,f)>5&&Math.hypot(g,f)>62&&!(Math.abs(g)<32&&f<-36&&f>-148)&&Math.hypot(g+74,f-20)>28;return co(230,324,25,_,(g,f,y)=>p.push(Ui(g,f,.2+Te(y,4)*.14,6+Te(y,8)*5,"tree",u.height(g,f)-.4))),co(60,324,61,_,(g,f,y)=>{let S=.7+Te(y,2)*1.6;m.push({x:g,y:u.height(g,f)+S*.2,z:f,r:S})}),lo({id:"route",name:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0432 \u0445\u043E\u043B\u043C\u0430\u0445",desc:"\u0413\u0440\u0443\u043D\u0442\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0441 \u0442\u0440\u0430\u0444\u0438\u043A\u043E\u043C, \u043A\u043E\u043B\u0435\u0438, \u043A\u0430\u043C\u043D\u0438, \u0433\u0440\u044F\u0437\u044C \u0438 \u043F\u043E\u0434\u044A\u0451\u043C\u044B",hx:334,hz:334,boxes:d,spheres:m,cyls:p,cones:[],ramps:[],bumps:[],grid:u,patches:l,labels:[],parked:[],spawn:{x:0,z:10,yaw:0},height:u.height,surface:u.surface,traffic:{kind:"loop",pts:r,lane:2.5,speed:13,count:9,models:["bison","atlas","nord","shin","nova","lumen"]}})}function Ig(){let i=[],t=[],a=[],c=[],l=["#c9b59a","#a9b4ba","#b98a74","#d8d2c4","#8f9da6","#c7a24f","#9c6f62"];$h(i,214,214,"barrier");for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++){let p=d*80,_=m*80,g=(d+2)*5+m+2,f=d===0&&m===0?"plaza":d===1&&m===-1?"park":d===-1&&m===1?"parking":"build";if(a.push({x:p,z:_,type:f}),f==="build")for(let y=0;y<4;y++){let S=y&1?1:-1,x=y&2?1:-1,M=17+Te(g,y)*7,v=17+Te(g,y+9)*7,w=8+Math.floor(Te(g*3,y)**1.6*11)*3.2*(Math.abs(d)+Math.abs(m)<3?1:.6);i.push(Pn(p+S*(28-M/2),_+x*(28-v/2),M,w,v,0,"building",l[Math.floor(Te(g,y+20)*7)]))}if(f==="park")for(let y=0;y<16;y++){let S=p+(Te(y,31)-.5)*46,x=_+(Te(y,37)-.5)*46;t.push(Ui(S,x,.2,6+Te(y,3)*3,"tree",.1))}f==="parking"&&["lumen","kite","orion","bison","mistral"].forEach((y,S)=>c.push({car:y,color:null,x:p-18+S*9,z:_+8,yaw:0}));for(let y of[-1,1])t.push(Ui(p+y*31,_-13*y,.11,7,"lamp")),t.push(Ui(p-13*y,_+y*31,.11,7,"lamp"))}let h=(d,m)=>{let p=Math.abs((d+840)%80-40),_=Math.abs((m+80*10.5)%80-80/2),g=Math.min(32-p,32-_);return Math.max(Math.abs(d),Math.abs(m))>208?0:g};return lo({id:"city",name:"\u0413\u043E\u0440\u043E\u0434",desc:"\u041F\u044F\u0442\u044C \u043D\u0430 \u043F\u044F\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u0432, \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0438, \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0438 \u0442\u0440\u0430\u0444\u0438\u043A",hx:214,hz:214,boxes:i,cyls:t,spheres:[],cones:[],ramps:[],bumps:[],blocks:a,block:32,parked:c,labels:[],spawn:{x:37,z:-186,yaw:0},height:(d,m)=>{let p=h(d,m);return p<=0?0:Math.min(.14,p*1.1)},surface(d,m){return h(d,m)<=0?Mn.asphalt:Math.abs(d-80)<28&&Math.abs(m+80)<28?Mn.grass:Mn.concrete},traffic:{kind:"grid",nodes:[-200,-120,-40,40,120,200],lane:3,speed:11.5,count:14,models:["nova","kite","lumen","orion","atlas","shin","volt","swift","bison"]}})}var Zh={},ho={polygon:Jh,mountain:Rg,city:Ig,route:Cg},bs=i=>Zh[i]||(Zh[i]=(ho[i]||Jh)());var bn=["shell","engine","hood","trunk","bumperF","bumperR","fenderL","fenderR","doorL","doorR"];var ln=(i,t,e)=>i+(t-i)*e,Ss=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),Hc=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)-.5};function Pg(i,t){let e=[],n=[],s=[],r=[],o=new Map,a=t.H,c=t.hw,l=i.gc+.04,[h,u,d,m]=i.cab,p=t.zAF,_=t.zAR,g=c*i.roofW,f=(Z,J,pt,Pt,k="")=>(e.push([J,pt,Pt]),n.push(Z),s.push(k),e.length-1),y=t.shoulder,S=t.halfW,x=Z=>Math.min(t.zF-.02,Math.max(t.zR+.02,Z)),M=(Z,J)=>{let pt=Z<J?Z*1e3+J:J*1e3+Z;o.set(pt,[Z,J])},v=(Z,J,pt)=>{r.push([Z,J,pt]),M(Z,J),M(J,pt),M(Z,pt)},w=Z=>{for(let J=0;J<Z.length-1;J++)for(let pt=0;pt<Z[J].length-1;pt++){let Pt=Z[J][pt],k=Z[J][pt+1],Wt=Z[J+1][pt+1],Dt=Z[J+1][pt];J+pt&1?(v(Pt,k,Wt),v(Pt,Wt,Dt)):(v(Pt,k,Dt),v(k,Wt,Dt))}},A=[0,1,2,3].map(Z=>ln(h-.02,m,Z/3)),E=A.map(Z=>[-.86,0,.86].map(J=>f(0,J*c,l,Z,"cab"))),b=[-1,1].map(Z=>A.map(J=>f(0,Z*c*.95,i.gc+.16,J,"cab"))),I=[-1,1].map(Z=>A.map(J=>f(0,Z*c*.92,y(J)-.03,J,"cab"))),U=f(0,0,y(h),h-.03,"cab"),T=f(0,0,y(m)-.02,m,"cab");w(E);for(let Z of[0,1])w([b[Z],I[Z]]);let C;if(i.open)C=[[-g,0,g].map(Z=>f(0,Z,a-.05,u,"roof"))];else{C=[u,(u+d)/2,d].map(Z=>[-g,0,g].map(J=>f(0,J,a-.03+(J?0:.02),Z,"roof"))),w(C),w([[I[0][0],U,I[1][0]],C[0]]),w([[I[0][3],T,I[1][3]],C[2]]);for(let Z of[0,1])w([[I[Z][0],I[Z][1],I[Z][3]],C.map(J=>J[Z*2])])}let D=[ln(h,p,.55),ln(p,t.zF-.2,.35),t.zF-.2],P=D.map(Z=>[-1,1].map(J=>f(0,J*c*.45,l+.13,Z,"front"))),z=D.map(Z=>[-1,1].map(J=>f(0,J*Math.min(c*.8,S(Z)*.82),y(Z)-.11,Z,"front"))),O=[f(0,0,l+.13,D[2],"front"),f(0,0,y(D[2])-.11,D[2],"front")];w([[P[2][0],O[0],P[2][1]],[z[2][0],O[1],z[2][1]]]);for(let Z=0;Z<2;Z++)for(let J of[0,1])M(P[Z][J],P[Z+1][J]),M(z[Z][J],z[Z+1][J]);for(let Z of[0,1])M(E[0][Z*2],P[0][Z]),M(I[Z][0],z[0][Z]);let H=Math.max(2,Math.ceil((m-t.zR-.2)/.5)),$=Array.from({length:H},(Z,J)=>ln(m,t.zR+.2,(J+1)/H)),ot=[0,1].map(Z=>$.map(J=>{let pt=(Z?1:-1)*S(x(J))*.97;return[f(0,pt,Math.max(i.gc+.2,.42*y(J)),J,"rear"),f(0,pt*.98,y(J)-.02,J,"rear")]})),ct=$.map(Z=>[-.5,0,.5].map(J=>f(0,J*c,l+.13,Z,"rear")));w(ct);for(let Z of[0,1])w([[b[Z][3],I[Z][3]],...ot[Z]]);w([ct[H-1],[ot[0][H-1][1],ct[H-1][1],ot[1][H-1][1]]]);let Rt=[[1,p],[-1,p],[1,_],[-1,_]].map(([Z,J])=>f(0,Z*(c-.045),i.wr,J,"hub")),nt=i.engine==="front"?p+.12:i.engine==="mid"?_+.18:0,ht=[],xt=i.engine==="ev"?[l+.02,l+.13]:[l+.1,l+.52],mt=i.engine==="ev"?.62:.27,Et=i.engine==="ev"?.8:.3;for(let Z of[-mt,mt])for(let J of xt)for(let pt of[-Et,Et])ht.push(f(1,Z,J,nt+pt,"eng"));let yt=(Z,J,pt,Pt)=>{v(ht[Z],ht[J],ht[pt]),v(ht[Z],ht[pt],ht[Pt])};yt(1,3,7,5),yt(0,2,6,4),yt(0,1,3,2),yt(4,5,7,6),yt(2,3,7,6);{let Z=[0,1,2,3].map(J=>{let pt=ln(h+.02,t.zF-.16,J/3);return[-.76,-.26,.26,.76].map(Pt=>f(2,Pt*S(x(pt)),y(pt)+(Math.abs(Pt)<.5?.035:.01)+Hc(e.length)*.02,pt))});w(Z);for(let J of[.22,.72])for(let pt of[-.42,.42]){let Pt=ln(h,t.zF-.16,J);f(2,pt*c,y(Pt)-.075,Pt)}}{let Z=i.feats.includes("bed"),J=t.zR+.08,pt=[-.76,0,.76],Pt=[0,1].map(k=>pt.map(Wt=>f(3,Wt*t.wr,ln(y(J)-.03,.52*y(J),k),t.rearZ(Wt*t.wr)+.03)));if(Z){w(Pt);for(let k of[-.4,.4])f(3,k,.78*y(J),J+.09)}else{let k=m-J>.55?2:1,Wt=Array.from({length:k},(Dt,Lt)=>{let vt=ln(m-.03,J,Lt/k);return pt.map(Gt=>f(3,Gt*S(x(vt)),y(vt)+(Gt?.01:.035)+Hc(e.length)*.015,vt))});w([...Wt,...Pt]);for(let Dt of[-.4,.4])f(3,Dt*c,y(J)-.14,J+.14)}}for(let[Z,J]of[[4,1],[5,-1]]){let pt=[-1,-.98,-.6,-.2,.2,.6,.98,1],Pt=J>0?t.wf+t.rF*.55:t.wr+t.rR*.55,k=[0,1].map(Wt=>pt.map((Dt,Lt)=>{let vt=Lt===0||Lt===7,Gt=vt?Dt:Dt*Pt/.98,Ct=J>0?t.zcF:t.zcR,N=vt?J>0?Math.min(Ct-.02,p+i.wr+.12):Math.max(Ct+.02,_-i.wr-.12):Math.abs(Gt)>(J>0?t.wf:t.wr)?Ct+J*(J>0?t.rF:t.rR)*.72:J>0?t.frontZ(Gt):t.rearZ(Gt),R=y(x(N));return f(Z,vt?Dt*S(x(N)):Gt,ln(i.gc+.07,(J>0?.86:.48)*R,Wt),N-J*.01)}));w(k);for(let Wt of[-.55,0,.55])f(Z,Wt*c,ln(i.gc+.1,y(J>0?t.zF:t.zR),.4),J>0?t.zF-.16:t.zR+.15)}for(let[Z,J,pt]of[[1,6,8],[-1,7,9]]){let Pt=[h+.03,p,p+i.wr+.08],k=(G,st)=>Z*(S(x(G))-(st>.8*y(G)?.05:0)),Wt=Pt.map(G=>f(J,k(G,y(G)),y(G)-.03,G)),Dt=Pt.map((G,st)=>f(J,k(G,0),st===1?Math.min(y(G)-.1,2*i.wr+.1):.5*y(G),G));w([Wt,Dt]);let Lt=f(J,Z*c*.8,y(p)-.05,p);M(Lt,Wt[1]);let vt=i.wr+.07,Gt=i.doors===4?Math.max(_+vt*.75,m+.05):Math.max(_+vt+.04,(h+m)/2-.5),Ct=h-.05-Gt,N=Math.max(3,Math.ceil(Ct/.55)+1),R=Array.from({length:N},(G,st)=>ln(h-.05,Gt,st/(N-1)));w([.12,.55,.95].map(G=>R.map(st=>{let dt=ln(i.gc+.05,y(st),G);return f(pt,k(st,dt)+Hc(e.length)*.012,dt,st)})));for(let G=.5;G<N-1;G++){let st=ln(R[0],R[N-1],G/(N-1));f(pt,Z*c*.86,.55*y(st),st)}}return{P:e,G:n,tag:s,tris:r,edges:[...o.values()],hub:Rt,eng:ht,cab:{floor:E,sill:b,belt:I,cowl:U,bulk:T,roof:C}}}function Lg(i,t){let e=t.hw,[n,,s,r]=i.cab,o=t.shoulder,a=i.wr+.07,c=i.doors===4?Math.max(t.zAR+a*.75,r+.05):Math.max(t.zAR+a+.04,(n+r)/2-.5),l=[],h=(u,d,m,p)=>l.push({g:u,p:d,F:m,kind:p});for(let u of[-1,1])h(2,[u*e*.7,o(n),n],5200,"\u043F\u0435\u0442\u043B\u044F"),h(3,[u*e*.6,i.feats.includes("bed")?.55*o(t.zR):o(r),i.feats.includes("bed")?t.zR+.1:r],4600,"\u043F\u0435\u0442\u043B\u044F"),h(4,[u*e*.7,.45,t.zF-.35],3e3,"\u0431\u043E\u043B\u0442"),h(5,[u*e*.7,.45,t.zR+.32],3e3,"\u0431\u043E\u043B\u0442");h(2,[0,o(t.zF-.2),t.zF-.22],3600,"\u0437\u0430\u043C\u043E\u043A"),h(3,[0,o(t.zR+.1)*(i.feats.includes("bed")?.95:.75),t.zR+.12],3200,"\u0437\u0430\u043C\u043E\u043A"),h(4,[0,.4,t.zF-.18],3e3,"\u0431\u043E\u043B\u0442"),h(5,[0,.4,t.zR+.18],3e3,"\u0431\u043E\u043B\u0442");for(let[u,d,m]of[[1,6,8],[-1,7,9]])h(d,[u*e*.92,o(n)-.1,n+.05],3e3,"\u0431\u043E\u043B\u0442"),h(d,[u*e*.88,o(t.zAF)-.06,t.zAF],2600,"\u0431\u043E\u043B\u0442"),h(d,[u*e*.85,o(t.zF-.4)-.1,t.zAF+i.wr+.05],2600,"\u0431\u043E\u043B\u0442"),h(m,[u*e*.95,.75*o(n),n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(m,[u*e*.95,i.gc+.22,n-.05],8500,"\u043F\u0435\u0442\u043B\u044F"),h(m,[u*e*.95,.7*o(c),c],6200,"\u0437\u0430\u043C\u043E\u043A");return l}var Vc={};function Dg(i,t){if(Vc[i.id])return Vc[i.id];let e=Pg(i,t),{P:n,G:s,tag:r}=e,o=n.length,a=i.mass,c=new Float64Array(o),l={1:i.engine==="ev"?.24:.15,2:.014,3:.014,4:.012,5:.011,6:.006,7:.006,8:.022,9:.022},h=Array(10).fill(0);s.forEach(T=>h[T]++);let u=0;for(let T in l)u+=l[T];let d=.022;u+=d*4;for(let T=0;T<o;T++)c[T]=r[T]==="hub"?d*a:s[T]?l[s[T]]*a/h[s[T]]:(1-u)*a/(h[0]-4)*(r[T]==="roof"?.6:1);for(let T=0;T<12;T++){let C=0,D=0,P=0;for(let z=0;z<o;z++)C+=c[z],D+=c[z]*n[z][1],P+=c[z]*n[z][2];D/=C,P/=C;for(let z=0;z<o;z++)!s[z]&&r[z]!=="hub"&&(c[z]*=Math.min(1.7,Math.max(.5,1+(i.cg-D)*(n[z][1]-D)*7+(i.cgz-P)*(n[z][2]-P)*1.1))*a/C)}let m=[],p=(T,C,D)=>m.push({i:T,j:C,L:Ss(n[T],n[C]),type:0,mt:-1,...D}),_=a/1350;for(let T=0;T<o;T++)for(let C=T+1;C<o;C++){if(s[T]!==s[C])continue;let D=Ss(n[T],n[C]),P=s[T];if(P===0){let z=r[T],O=r[C],H=(z==="cab"||z==="roof")&&(O==="cab"||O==="roof"),$=z==="front"||O==="front",ot=z==="hub"||O==="hub";if(z==="hub"&&O==="hub")continue;let ct=H?Math.max(1.15,t.W*.78):ot?.95:.98;if(D>ct)continue;let Rt=z==="roof"||O==="roof";H?p(T,C,{EA:Rt?13e5:46e5,y:Rt?.01:.016,br:Rt?.3:.45}):ot?p(T,C,{EA:24e5,y:.016,br:.22,hub:1}):p(T,C,{EA:$?14e5*(1+.5*Math.min(1,Math.max(0,(t.zF-.3-(n[T][2]+n[C][2])/2)/.9))):115e4,y:.011,br:.42})}else if(P===1)p(T,C,{EA:7e6,y:1,br:9});else if(D<(P<4?.95:P<6?.78:.9)){let z=P>=8,O=P===4||P===5;p(T,C,{EA:z?26e4:O?9e4:11e4,y:z?.01:O?.02:.007,br:O?.42:.55})}}{let T=new Set(m.map(C=>C.i*1e3+C.j));for(let C=0;C<o;C++){let D=s[C];if(D<2)continue;let P=[];for(let z=0;z<o;z++)z!==C&&s[z]===D&&P.push([Ss(n[C],n[z]),z]);P.sort((z,O)=>z[0]-O[0]);for(let[,z]of P.slice(0,D===4||D===5?9:6)){let O=Math.min(C,z),H=Math.max(C,z),$=O*1e3+H;if(T.has($))continue;T.add($);let ot=D===4||D===5;p(O,H,{EA:D>=8?26e4:ot?9e4:11e4,y:D>=8?.01:ot?.02:.007,br:ot?.42:.55})}}}let g=(T,C,D,P=9)=>{let z=[];for(let O=0;O<o;O++)if(C(O)){let H=Ss(n[O],T);H<P&&z.push([H,O])}return z.sort((O,H)=>O[0]-H[0]).slice(0,D).map(O=>O[1])},f=Lg(i,t);f.forEach((T,C)=>{for(let D of g(T.p,P=>s[P]===T.g,3))for(let P of g(n[D],z=>s[z]===0&&r[z]!=="hub",4))p(D,P,{EA:22e4,y:0,F:T.F*.32*Math.sqrt(_),el:.045,mt:C,type:1})});for(let T of e.eng)for(let C of g(n[T],D=>s[D]===0&&r[D]!=="hub"&&n[D][1]<n[T][1]+.4,5))p(T,C,{EA:13e5,y:.012,br:.35,em:1});let y=new Set;for(let T=0;T<o;T++)if(s[T]!==0)for(let C of g(n[T],D=>s[D]!==s[T]&&s[D]<2&&r[D]!=="hub",s[T]===1?7:5,.85)){let D=Math.min(T,C)*1e3+Math.max(T,C);y.has(D)||(y.add(D),p(T,C,{EA:s[T]===1||s[C]===1?5e5:16e4,y:0,type:2}))}let S=m.length,x=1/1920,M=T=>Float64Array.from(m,T),v={B:e,n:o,nb:S,m:c,im:c.map(T=>1/T),rest:Float64Array.from(n.flat()),G:Uint8Array.from(s),tag:r,mt:f,bm:m,a:Uint16Array.from(m,T=>T.i),b:Uint16Array.from(m,T=>T.j),type:Uint8Array.from(m,T=>T.type),mtI:Int16Array.from(m,T=>T.mt),L0:M(T=>T.L),sc:_},w=new Float64Array(o);for(let T of m){let C=T.EA*(T.type||s[T.i]?1:_)/T.L;w[T.i]+=C,w[T.j]+=C}let A=.42/(x*x),E=Float64Array.from(w,(T,C)=>Math.min(1,A*c[C]/T));v.k=M(T=>T.EA*(T.type||s[T.i]?1:_)/T.L*Math.min(E[T.i],E[T.j]));let b=new Float64Array(o);v.c=M((T,C)=>{let D=1/(1/c[T.i]+1/c[T.j]),P=(T.type===2?.05:s[T.i]?.09:.055)*2*Math.sqrt(v.k[C]*D);return b[T.i]+=P,b[T.j]+=P,P});let I=Float64Array.from(b,(T,C)=>Math.min(1,.45*c[C]/x/T));m.forEach((T,C)=>{v.c[C]*=Math.min(I[T.i],I[T.j])}),v.Fy=M((T,C)=>T.type===1?T.F:T.type===2?1e12:T.EA*(s[T.i]?1:_)*T.y),v.br=M(T=>T.type===1?T.el:T.type===2?9:T.br*T.L);let U=[];for(let T=0;T<o;T++)U.push([T,T,1]);for(let[T,C]of e.edges){let D=Ss(n[T],n[C]);D>.42?U.push([T,C,.67],[T,C,.33]):D>.16&&U.push([T,C,.5])}return v.sa=Uint16Array.from(U,T=>T[0]),v.sb=Uint16Array.from(U,T=>T[1]),v.sw=Float64Array.from(U,T=>T[2]),v.ns=U.length,v.tris=e.tris.map(([T,C,D])=>{let P=n[T],z=n[C].map((ot,ct)=>ot-P[ct]),O=n[D].map((ot,ct)=>ot-P[ct]),H=[z[1]*O[2]-z[2]*O[1],z[2]*O[0]-z[0]*O[2],z[0]*O[1]-z[1]*O[0]],$=[(P[0]+n[C][0]+n[D][0])/3,(P[1]+n[C][1]+n[D][1])/3-.45,(P[2]+n[C][2]+n[D][2])/3*.45];return s[T]===1&&($[2]=(P[2]+n[C][2]+n[D][2])/3-n[e.eng[0]][2]-(n[e.eng[1]][2]-n[e.eng[0]][2])/2),H[0]*$[0]+H[1]*$[1]+H[2]*$[2]<0?[T,D,C]:[T,C,D]}),v.core=[...e.cab.floor.flat(),...e.cab.belt.flat(),...e.cab.sill.flat()],v.groups=bn.map((T,C)=>{let D=[];return s.forEach((P,z)=>P===C&&r[z]!=="hub"&&D.push(z)),D}),v.wset=e.hub.map(T=>{let C=g(n[T],P=>s[P]===0&&r[P]!=="hub",14,1.25),D=Array.from({length:4},()=>new Float64Array(8));for(let P of C){let z=[1,...n[P]];for(let O=0;O<4;O++)for(let H=0;H<4;H++)D[O][H]+=z[O]*z[H]}for(let P=0;P<4;P++)D[P][P]+=1e-6,D[P][4+P]=1;for(let P=0;P<4;P++){let z=P;for(let H=P;H<4;H++)Math.abs(D[H][P])>Math.abs(D[z][P])&&(z=H);[D[P],D[z]]=[D[z],D[P]];let O=D[P][P];for(let H=0;H<8;H++)D[P][H]/=O;for(let H=0;H<4;H++)if(H!==P){let $=D[H][P];for(let ot=0;ot<8;ot++)D[H][ot]-=$*D[P][ot]}}return{idx:C,inv:D.map(P=>[...P.slice(4)])}}),v.glass=(()=>{let T=e.cab,C=T.roof,D={glassF:[T.belt[0][0],T.belt[1][0],T.cowl,C[0][0],C[0][1],C[0][2]]};i.open?(D.glassB=[],D.glassL=[],D.glassR=[]):(D.glassB=[T.belt[0][3],T.belt[1][3],T.bulk,C[2][0],C[2][1],C[2][2]],D.glassL=[T.belt[1][0],T.belt[1][3],T.belt[1][1],C[0][2],C[1][2],C[2][2]],D.glassR=[T.belt[0][0],T.belt[0][3],T.belt[0][1],C[0][0],C[1][0],C[2][0]]);let P={};for(let z in D){P[z]=[];for(let O=0;O<D[z].length;O++)for(let H=O+1;H<D[z].length;H++)P[z].push([D[z][O],D[z][H],Ss(n[D[z][O]],n[D[z][H]])])}return P})(),Vc[i.id]=v}function fo(i,t,e,n,s,r=3,o={}){let a=0,c=0,l=0,h=0,u=0,d=0,m=0;for(let g of i){let f=t[g],y=g*3;a+=f,c+=f*n[y],l+=f*n[y+1],h+=f*n[y+2],u+=f*e[y],d+=f*e[y+1],m+=f*e[y+2]}c/=a,l/=a,h/=a,u/=a,d/=a,m/=a;let p=[0,0,0,0,0,0,0,0,0];for(let g of i){let f=t[g],y=g*3,S=f*(n[y]-c),x=f*(n[y+1]-l),M=f*(n[y+2]-h),v=e[y]-u,w=e[y+1]-d,A=e[y+2]-m;p[0]+=S*v,p[1]+=S*w,p[2]+=S*A,p[3]+=x*v,p[4]+=x*w,p[5]+=x*A,p[6]+=M*v,p[7]+=M*w,p[8]+=M*A}let _;for(let g=0;g<=r;g++){let[f,y,S,x]=s;if(_=[1-2*(y*y+S*S),2*(f*y-S*x),2*(f*S+y*x),2*(f*y+S*x),1-2*(f*f+S*S),2*(y*S-f*x),2*(f*S-y*x),2*(y*S+f*x),1-2*(f*f+y*y)],g===r)break;let M=0,v=0,w=0,A=1e-9;for(let $=0;$<3;$++){let ot=_[$],ct=_[3+$],Rt=_[6+$],nt=p[$],ht=p[3+$],xt=p[6+$];M+=ct*xt-Rt*ht,v+=Rt*nt-ot*xt,w+=ot*ht-ct*nt,A+=ot*nt+ct*ht+Rt*xt}A=Math.abs(A),M/=A,v/=A,w/=A;let E=Math.hypot(M,v,w);if(E<1e-9)continue;let b=Math.sin(E/2)/E,I=Math.cos(E/2),U=M*b,T=v*b,C=w*b,D=I*f+U*x+T*S-C*y,P=I*y-U*S+T*x+C*f,z=I*S+U*y-T*f+C*x,O=I*x-U*f-T*y-C*S,H=1/Math.hypot(D,P,z,O);s[0]=D*H,s[1]=P*H,s[2]=z*H,s[3]=O*H}return o.c=[c,l,h],o.r=[u,d,m],o.R=_,o.M=a,o}var Gc=.72,jh=.6,Ug=.65,Ng=.15,uo=class{constructor(t,e){let n=this.T=Dg(t,e);this.n=n.n,this.x=new Float64Array(n.n*3),this.v=new Float64Array(n.n*3),this.f=new Float64Array(n.n*3),this.ext=new Float64Array(n.n*3),this.L=new Float64Array(n.nb),this.acc=new Float64Array(n.nb),this.dead=new Uint8Array(n.nb),this.list=new Uint16Array(n.nb),this.frozen=new Uint8Array(10),this.mBroken=new Uint8Array(n.mt.length),this.mLeft=new Uint16Array(n.mt.length),this.heal()}heal(){let t=this.T;this.L.set(t.L0),this.acc.fill(0),this.dead.fill(0),this.frozen.fill(0),this.mBroken.fill(0),this.mLeft.fill(0);for(let e of t.mtI)e>=0&&this.mLeft[e]++;this.broken=0,this.plastic=0,this.relist(),this.log=[]}relist(){let t=0,e=this.T,n=this.deg||(this.deg=new Uint8Array(e.n));n.fill(0);for(let s=0;s<e.nb;s++)!this.dead[s]&&!(e.type[s]===0&&this.frozen[e.G[e.a[s]]])&&(this.list[t++]=s,e.type[s]===0&&(n[e.a[s]]=Math.min(200,n[e.a[s]]+1),n[e.b[s]]=Math.min(200,n[e.b[s]]+1)));this.nl=t,this.dirty=!1}kill(t){if(this.dead[t])return;this.dead[t]=1,this.dirty=!0;let e=this.T.mtI[t];e>=0?--this.mLeft[e]<=0&&!this.mBroken[e]&&(this.mBroken[e]=1,this.log.push(e)):this.T.type[t]===0&&this.broken++}place(t,e,n,s,r){let o=this.T.rest;for(let a=0;a<this.n;a++){let c=a*3,l=o[c]-n[0],h=o[c+1]-n[1],u=o[c+2]-n[2],d=e[0]*l+e[1]*h+e[2]*u,m=e[3]*l+e[4]*h+e[5]*u,p=e[6]*l+e[7]*h+e[8]*u;this.x[c]=t[0]+d,this.x[c+1]=t[1]+m,this.x[c+2]=t[2]+p,this.v[c]=s[0]+r[1]*p-r[2]*m,this.v[c+1]=s[1]+r[2]*d-r[0]*p,this.v[c+2]=s[2]+r[0]*m-r[1]*d}}beams(t){let{x:e,v:n,f:s,L:r,acc:o,list:a,nl:c}=this,l=this.T,{a:h,b:u,k:d,c:m,Fy:p,br:_,L0:g,type:f,im:y,n:S}=l,x=this.ext;s.set(x);for(let v=0;v<c;v++){let w=a[v],A=h[w]*3,E=u[w]*3,b=e[E]-e[A],I=e[E+1]-e[A+1],U=e[E+2]-e[A+2],T=Math.sqrt(b*b+I*I+U*U)+1e-9,C=f[w],D;if(C===2){let $=g[w]*.72;if(T>=$)continue;D=d[w]*(T-$)}else{let $=T-r[w];D=d[w]*$;let ot=p[w];if(C===0&&(D>ot*Gc||D<-ot*Gc)){let ct=o[w]/_[w],Rt=Math.abs((n[E]-n[A])*b+(n[E+1]-n[A+1])*I+(n[E+2]-n[A+2])*U)/(T*T);ot*=Gc*(ct<.5?1+jh*ct*2:(1+jh)*(1-Ug*(ct<1?ct*2-1:1)))*(1+Ng*Math.min(1,Rt/40))}if(D>ot){let ct=$-ot/d[w];if(r[w]+=ct,o[w]+=ct,D=ot,this.plastic++,o[w]>_[w]){this.kill(w);continue}}else if(D<-ot){let ct=g[w]*.22;if(r[w]>ct){let Rt=Math.min(-$-ot/d[w],r[w]-ct);if(r[w]-=Rt,o[w]+=Rt*.35,D=-ot,this.plastic++,C===1&&o[w]>_[w]*2.2){this.kill(w);continue}}}}let P=1/T;D+=m[w]*((n[E]-n[A])*b+(n[E+1]-n[A+1])*I+(n[E+2]-n[A+2])*U)*P,D*=P;let z=D*b,O=D*I,H=D*U;s[A]+=z,s[A+1]+=O,s[A+2]+=H,s[E]-=z,s[E+1]-=O,s[E+2]-=H}let M=9.81*t;for(let v=0,w=0;v<S;v++,w+=3){let A=y[v]*t;n[w]+=s[w]*A,n[w+1]+=s[w+1]*A-M,n[w+2]+=s[w+2]*A}}move(t){let{x:e,v:n}=this,s=this.n*3,r=this.anyFrozen,o=this.T.G;if(r)for(let a=0;a<this.n;a++)this.frozen[o[a]]&&(n[a*3]=n[a*3+1]=n[a*3+2]=0);for(let a=0;a<s;a++)e[a]+=n[a]*t}};function nr(i){let[t,e,n]=i.size,s=i.wb/2+i.fo,r=s-t,o=e/2,a=i.corner,c=i.corner*.75,l=i.bulge,h=i.bulge*.5,[u,d,m,p]=i.cab,_=(s+r)/2,g=(C,D,P)=>C+(D-C)*P,f=C=>Math.min(1,Math.max(0,C)),y=C=>o*(1-.07*Math.pow(Math.abs(C-_)/(t/2),3)),S=s-l-a,x=r+h+c,M=C=>{let D=y(C);if(C>S){let P=Math.min(a,C-S);D=y(S)-a+Math.sqrt(Math.max(0,a*a-P*P))}else if(C<x){let P=Math.min(c,x-C);D=y(x)-c+Math.sqrt(Math.max(0,c*c-P*P))}return D},v=y(S)-a,w=y(x)-c,A=C=>s-l*Math.min(1,(C/v)**2),E=C=>r+h*Math.min(1,(C/w)**2),b=C=>C*C*(3-2*C),I=C=>{let[D,P,z,O]=i.sh;if(C>=u){let H=f((s-C)/(s-u));return g(D,P,Math.pow(H,.62))}return C>=p?g(P,z,b(f((u-C)/(u-p)))):g(z,O,f((p-C)/(p-r)))},U=C=>{if(C>u||C<p)return 0;let D=I(C);return C>d?g(D,n,(u-C)/(u-d)):C<m?g(n,D,(m-C)/(m-p)):n};return{L:t,W:e,H:n,hw:o,zF:s,zR:r,zcF:S,zcR:x,wf:v,wr:w,rF:a,rR:c,halfW:M,frontZ:A,rearZ:E,shoulder:I,roof:U,top:C=>i.open?I(C):Math.max(I(C),U(C)),zAF:i.wb/2,zAR:-i.wb/2}}var ws={a:.15,b:.48,c:.2,d:.5,e:.5,f:.15},ui=9.81,re=(i,t,e)=>i<t?t:i>e?e:i,Wc=1.6,Xc=1.4,Fg=Wc*Xc,Og=[0,0,0],Bg=[0,1,0],tu=[0,0,0],eu={hood:"\u043A\u0430\u043F\u043E\u0442",trunk:"\u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A",bumperF:"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",bumperR:"\u0437\u0430\u0434\u043D\u0438\u0439 \u0431\u0430\u043C\u043F\u0435\u0440",fenderL:"\u043B\u0435\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",fenderR:"\u043F\u0440\u0430\u0432\u043E\u0435 \u043A\u0440\u044B\u043B\u043E",doorL:"\u043B\u0435\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C",doorR:"\u043F\u0440\u0430\u0432\u0430\u044F \u0434\u0432\u0435\u0440\u044C"};var fi=class{constructor(t){this.spec=t,this.shape=nr(t),this.soft=new uo(t,this.shape);let e=this.m=t.mass,[n,s,r]=t.size;this.com=[0,t.cg,t.cgz],this.iI=[12/(e*(r*r+n*n))/.92,12/(e*(s*s+n*n))/.92,12/(e*(s*s+r*r))/.92],this.pos=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.I=new Float64Array(9),this.input={steer:0,throttle:0,brake:0,hand:0},this.assist=!0;let o=s/2-t.ww/2-.035,a=t.wb/2,c=a-t.cgz,l=a+t.cgz,h=e*ui*l/t.wb/2,u=e*ui*c/t.wb/2;this.wheels=[[o,a],[-o,a],[o,-a],[-o,-a]].map(([g,f],y)=>{let S=y<2?h:u,x=S/ui*(2*Math.PI*t.freq)**2;return{i:y,x:g,z:f,N0:S,k:x,c:2*t.zeta*Math.sqrt(x*S/ui),I:.9*(t.wr/.32)**3*(t.ww/.24)+.25,omega:0,spin:0,comp:0,steer:0,toe:0,camber:0,shift:[0,0,0],attached:!0,contact:!1,slip:0,slipSide:0,load:0,health:1,surf:null,cp:[0,0,0]}}),this.droop=t.travel*.5,this.bump=t.travel*.5,this.power=t.hp*735.5;let d=t.rpm*Math.PI/30;this.Tp=this.power/d,this.red=t.rpm*1.1;let m=Math.min(95,Math.cbrt(this.power/(.6*t.cda*1))*1.02),p=t.gears===1?m:16.5,_=this.red*Math.PI/30;this.ratios=Array.from({length:t.gears},(g,f)=>_*t.wr/(p*Math.pow(m/p,t.gears===1?0:f/(t.gears-1)))),this.revRatio=t.gears===1?this.ratios[0]:this.ratios[0]*1.05,this.vtop=m,this.buildPanels(),this.events=[],this.reset(0,0,0,0)}buildPanels(){let t=this.shape,e=this.soft.T;this.radius=Math.hypot(t.L/2+.3,t.hw+.3,t.H/2),this.panels={};for(let n=2;n<10;n++)this.panels[bn[n]]={name:bn[n],g:n,state:0,mounts:e.mt.map((s,r)=>s.g===n?r:-1).filter(s=>s>=0),t:0};this.glass={glassF:{state:0},glassB:{state:0},glassL:{state:0},glassR:{state:0}}}repair(){this.soft.heal(),this.engine=1,this.trans=1,this.maxHit=0,this.brokenCount=0,this.active=0;for(let t in this.panels)this.panels[t].state=0,this.panels[t].t=0;for(let t in this.glass)this.glass[t].state=0;for(let t of this.wheels)t.attached=!0,t.toe=t.camber=0,t.shift=[0,0,0],t.health=1;this.damageVersion=(this.damageVersion||0)+1,this.reason="",(this.R[0]||this.R[2])&&this.sync()}sync(){this.updR(),this.soft.place(this.pos,this.R,this.com,this.v,this.w),this.soft.ext.fill(0),this.soft.anyFrozen=!1}frame(){let t=this.soft.T,e=this.soft.x,n=this.soft.v,s=t.m,r=fo(t.core,s,t.rest,e,this.q,2,this.fr||(this.fr={}));this.updR();let o=this.R,a=this.com[0]-r.r[0],c=this.com[1]-r.r[1],l=this.com[2]-r.r[2],h=o[0]*a+o[1]*c+o[2]*l,u=o[3]*a+o[4]*c+o[5]*l,d=o[6]*a+o[7]*c+o[8]*l,m=0,p=0,_=0,g=0,f=0,y=0,S=0,x=0,M=0,v=0,w=0,A=0,E=0;for(let D of t.core){let P=s[D],z=D*3;g+=P,m+=P*n[z],p+=P*n[z+1],_+=P*n[z+2]}m/=g,p/=g,_/=g;for(let D of t.core){let P=s[D],z=D*3,O=e[z]-r.c[0],H=e[z+1]-r.c[1],$=e[z+2]-r.c[2],ot=n[z]-m,ct=n[z+1]-p,Rt=n[z+2]-_;f+=P*(H*Rt-$*ct),y+=P*($*ot-O*Rt),S+=P*(O*ct-H*ot),x+=P*(H*H+$*$),M+=P*(O*O+$*$),v+=P*(O*O+H*H),w-=P*O*H,A-=P*O*$,E-=P*H*$}let b=M*v-E*E,I=A*E-w*v,U=w*E-M*A,T=1/(x*b+w*I+A*U),C=this.w;C[0]=T*(b*f+I*y+U*S),C[1]=T*(I*f+(x*v-A*A)*y+(w*A-x*E)*S),C[2]=T*(U*f+(w*A-x*E)*y+(x*M-w*w)*S),this.pos[0]=r.c[0]+h,this.pos[1]=r.c[1]+u,this.pos[2]=r.c[2]+d,this.v[0]=m+C[1]*d-C[2]*u,this.v[1]=p+C[2]*h-C[0]*d,this.v[2]=_+C[0]*u-C[1]*h}spread(t,e,n,s,r,o,a){let c=this.toLocal(e,n,s,tu),l=t.inv,h=l[0][0]+l[0][1]*c[0]+l[0][2]*c[1]+l[0][3]*c[2],u=l[1][0]+l[1][1]*c[0]+l[1][2]*c[1]+l[1][3]*c[2],d=l[2][0]+l[2][1]*c[0]+l[2][2]*c[1]+l[2][3]*c[2],m=l[3][0]+l[3][1]*c[0]+l[3][2]*c[1]+l[3][3]*c[2],p=this.soft.T.rest,_=this.soft.ext;for(let g of t.idx){let f=g*3,y=h+u*p[f]+d*p[f+1]+m*p[f+2];_[f]+=r*y,_[f+1]+=o*y,_[f+2]+=a*y}}reset(t,e,n,s){this.repair(),this.place(t,e,n,s)}place(t,e,n,s,r=!1){let o=this.soft,a=o.T,c=r?Array.from({length:a.n},(m,p)=>this.local(p,[0,0,0])):null,l=m=>a.G[m]>1&&this.panels[bn[a.G[m]]].state===2,h=r?[o.x.slice(),o.v.slice(),o.anyFrozen]:null;this.q=[0,Math.sin(s/2),0,Math.cos(s/2)],this.v=[0,0,0],this.w=[0,0,0],this.updR();let u=this.com,d=this.R;this.pos=[t+d[2]*u[2],e+u[1]+.02,n+d[8]*u[2]];for(let m of this.wheels)m.omega=0,m.comp=0,m.steer=0;if(this.steer=0,this.thr=0,this.gear=1,this.shiftT=0,this.rpm=900,this.sleep=!1,this.idle=0,this.reverse=!1,this.air=0,this.sx=0,this.contactsN=0,this.cat=null,this.sync(),r){let m=0;for(let p=0;p<a.n;p++){let _=p*3;if(l(p)){for(let f=0;f<3;f++)o.x[_+f]=h[0][_+f],o.v[_+f]=h[1][_+f];continue}let g=this.toWorld(...c[p],tu);for(let f=0;f<3;f++)o.x[_+f]=g[f];o.deg[p]>2&&(m=Math.min(m,g[1]-e-.03))}if(m<0){this.pos[1]-=m;for(let p=0;p<a.n;p++)l(p)||(o.x[p*3+1]-=m)}o.anyFrozen=h[2],this.active=40}}updR(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e);let[o,a,c]=this.iI,l=this.I;for(let h=0;h<3;h++)for(let u=0;u<3;u++)l[h*3+u]=r[h*3]*o*r[u*3]+r[h*3+1]*a*r[u*3+1]+r[h*3+2]*c*r[u*3+2]}toWorld(t,e,n,s){let r=this.R,o=this.com,a=t-o[0],c=e-o[1],l=n-o[2];return s[0]=r[0]*a+r[1]*c+r[2]*l+this.pos[0],s[1]=r[3]*a+r[4]*c+r[5]*l+this.pos[1],s[2]=r[6]*a+r[7]*c+r[8]*l+this.pos[2],s}toLocal(t,e,n,s){let r=this.R,o=t-this.pos[0],a=e-this.pos[1],c=n-this.pos[2];return s[0]=r[0]*o+r[3]*a+r[6]*c+this.com[0],s[1]=r[1]*o+r[4]*a+r[7]*c+this.com[1],s[2]=r[2]*o+r[5]*a+r[8]*c+this.com[2],s}impulse(t,e,n,s,r,o){let a=this.v,c=this.w,l=this.I,h=1/this.m;a[0]+=t*h,a[1]+=e*h,a[2]+=n*h;let u=r*n-o*e,d=o*t-s*n,m=s*e-r*t;c[0]+=l[0]*u+l[1]*d+l[2]*m,c[1]+=l[3]*u+l[4]*d+l[5]*m,c[2]+=l[6]*u+l[7]*d+l[8]*m}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}get fwd(){return this.v[0]*this.R[2]+this.v[1]*this.R[5]+this.v[2]*this.R[8]}get yaw(){return Math.atan2(this.R[2],this.R[8])}get slipAngle(){let t=this.v[0]*this.R[0]+this.v[1]*this.R[3]+this.v[2]*this.R[6];return Math.atan2(t,Math.abs(this.fwd))}engineTorque(t){let e=this.spec;if(e.engine==="ev"){let r=Math.max(t,1)*Math.PI/30;return Math.min(this.Tp*2.6,this.power/r)}let n=re(t/e.rpm,.15,1.2),s=(n-.65)/.35;return this.Tp*(1.15-.15*s*s)*(t>this.red?0:1)}drivetrain(t){let e=this.spec,n=this.input,s=this.wheels,r=this.fwd,o=Math.abs(r),a=e.lock*Math.PI/180,c=a*(.16+.84/(1+(o/15)**2)),l=r>4?this.slipAngle:0,h=n.steer*l<0,u=Math.abs(l),d=re((r-4)/6,0,1),m=n.steer*c*(1+Math.min(1,u*1.4));this.assist&&h&&(m*=re(1-(u-ws.a)/ws.b,0,1));let p=re(m+l*(this.assist?1:.3)*d-(this.assist?this.w[1]*ws.c*d*re((u-.12)*5,0,1):0),-a,a);this.steer+=re(p-this.steer,-4.2*t,4.2*t);let _=Math.tan(this.steer),g=Math.abs(s[0].x)*2,f=e.wb;s[0].steer=Math.atan(_/(1-_*g/2/f))+s[0].toe,s[1].steer=Math.atan(_/(1+_*g/2/f))+s[1].toe,s[2].steer=s[2].toe,s[3].steer=s[3].toe,Math.abs(this.steer)>.7&&(s[0].steer=this.steer+s[0].toe,s[1].steer=this.steer+s[1].toe);let y=n.throttle,S=n.brake;this.reverse?n.throttle>.05&&r>-.6?this.reverse=!1:(y=n.brake*re(1-(o-9)/4,0,1),S=n.throttle):n.brake>.05&&r<.6&&n.throttle<.05&&!this.cat&&(this.reverse=!0,y=0),this.reverse&&n.brake<.05&&n.throttle<.05&&o<.3&&(this.reverse=!1);let x=this.reverse?1.8:6;this.thr+=re(y-this.thr,-10*t,x*t);let M=e.drive==="RWD"?[2,3]:e.drive==="FWD"?[0,1]:[0,1,2,3],v=M.filter(P=>s[P].attached),w=0;for(let P of v)w+=s[P].omega;w=v.length?w/v.length:0;let A=this.reverse?-this.revRatio:this.ratios[this.gear-1],E=Math.abs(w*A)*30/Math.PI,b=e.engine==="ev"?0:950+this.thr*e.rpm*.42,I=Math.max(E,b);if(this.rpm+=(Math.min(I,this.red*1.02)-this.rpm)*Math.min(1,t*14),this.shiftT>0&&(this.shiftT-=t),this.sinceShift=(this.sinceShift||0)+t,!this.reverse&&e.gears>1&&this.sinceShift>.45){let P=o/e.wr*30/Math.PI;E>e.rpm*(.62+.4*this.thr)&&this.gear<e.gears&&P*this.ratios[this.gear]>e.rpm*.28?(this.gear++,this.shiftT=.14,this.sinceShift=0):this.gear>1&&Math.max(E,P*this.ratios[this.gear-1])*this.ratios[this.gear-2]/this.ratios[this.gear-1]<e.rpm*(.5+.28*this.thr)&&(this.gear--,this.shiftT=.1,this.sinceShift=0)}this.reverse&&(this.gear=1);let U=this.engine*this.trans,T=0;v.length&&this.shiftT<=0&&(T=this.thr*this.engineTorque(I)*U*A*.88,!n.throttle&&!this.reverse&&(T-=Math.sign(w)*this.Tp*.1*Math.abs(A)*re(Math.abs(w)/10,0,1)*.6));for(let P of s)P.T=0,P.B=0;let C=e.drive==="AWD"?v.some(P=>P<2)&&v.some(P=>P>1)?[.4,.6]:[1,1]:[1,1];for(let P of[[0,1],[2,3]]){let z=P.filter(H=>v.includes(H)),O=C[P[0]?1:0];for(let H of z)s[H].T=T*O/z.length;if(z.length===2){let H=re((s[P[0]].omega-s[P[1]].omega)*(e.off>1||e.lock>45?130:70),-900,900);s[P[0]].T-=H,s[P[1]].T+=H}}if(e.drive==="AWD"&&v.length===4){let P=re((s[0].omega+s[1].omega-s[2].omega-s[3].omega)*30,-700,700);s[0].T-=P,s[1].T-=P,s[2].T+=P,s[3].T+=P}let D=this.m*ui*1.25*e.wr;if(s[0].B=s[1].B=S*D*.32,s[2].B=s[3].B=S*D*.18,n.hand?(s[2].B=s[3].B=this.m*ui*e.wr*.8,s[2].hand=s[3].hand=!0,e.drive!=="FWD"&&(s[2].T=s[3].T=0)):s[2].hand=s[3].hand=!1,this.assist&&!n.hand&&r>3){let P=this.slipAngle,z=re((Math.abs(P)-ws.d)*3,0,1);z>0&&P*this.w[1]<0&&(s[P<0?1:0].B+=z*D*.45)}if(this.parked)for(let P of s)P.B=D*.3;if(this.assist)for(let P of v){let z=s[P],O=(z.surf?.off?2:1)*(e.drive==="RWD"?re(.15+Math.abs(n.steer)*.35+Math.min(.25,Math.abs(this.slipAngle))-Math.max(0,Math.abs(this.slipAngle)-ws.e)*1.5,ws.f,1):.2+Math.min(.4,Math.abs(this.slipAngle)));z.contact&&z.T*z.sx>0&&Math.abs(z.sx)>O&&(z.T*=re(1-(Math.abs(z.sx)-O)*3,.05,1))}}forces(t,e){if(this.sleep||this.rail)return;this.frame(),this.drivetrain(t);let n=this.soft.ext,s=this.soft.T.wset;n.fill(0);let r=this.spec,o=this.R,a=this.wheels,c=this.v,l=this.w,h=0,u=[0,0,0],d=o[1],m=o[4],p=o[7];for(let x of a){if(!x.attached){x.contact=!1,x.load=0,x.slip=0,h++;continue}let M=this.toWorld(x.x+x.shift[0],0,x.z+x.shift[2],Og),v=-9;x.contact=!1,m>.3&&(v=(e.height(M[0],M[2])-M[1])/m,v=(e.height(M[0]+d*v,M[2]+p*v)-M[1])/m),v<-this.droop?x.compT=-this.droop:(x.contact=!0,x.compT=Math.min(v,this.bump+.1)),x.compV=(x.compT-x.comp)/t,x.comp+=re(x.compT-x.comp,-3.5*t,60*t),x.cp[0]=M[0]+d*x.comp,x.cp[1]=M[1]+m*x.comp,x.cp[2]=M[2]+p*x.comp,x.x_=v}for(let x=0;x<4;x++){let M=a[x];if(!M.attached)continue;if(!M.contact){h++,M.load=0,M.slip=0,M.sx=0;let ft=Math.min(Math.abs(M.omega),M.B*t/M.I);M.omega+=M.T*t/M.I,M.omega-=Math.sign(M.omega)*ft,M.omega=re(M.omega,-260,260),M.spin+=M.omega*t,M.surf=null;continue}let v=M.cp[0],w=M.cp[1],A=M.cp[2],E=e.normal(v,A,Bg),b=E[0],I=E[1],U=E[2],T=v-this.pos[0],C=w-this.pos[1],D=A-this.pos[2],P=c[0]+l[1]*D-l[2]*C,z=c[1]+l[2]*T-l[0]*D,O=c[2]+l[0]*C-l[1]*T,H=P*b+z*I+O*U,$=M.comp,ot=M.k*(.4+.6*M.health),ct=$<0?M.N0*(1+$/this.droop):M.N0+ot*$;$>this.bump&&(ct+=ot*7*($-this.bump)),ct+=re(-H*M.c*(H>0?1.15:.85),-M.N0*2.5,M.N0*5);let Rt=a[x^1];Rt.contact&&Rt.attached&&(ct+=r.arb*M.k*($-Rt.comp)),ct=re(ct,0,M.N0*9),M.load=ct;let nt=e.surface(v,A);M.surf=nt;let ht=Math.cos(M.steer),xt=Math.sin(M.steer),mt=o[0]*xt+o[2]*ht,Et=o[3]*xt+o[5]*ht,yt=o[6]*xt+o[8]*ht,Z=mt*b+Et*I+yt*U;mt-=Z*b,Et-=Z*I,yt-=Z*U;let J=1/(Math.hypot(mt,Et,yt)+1e-9);mt*=J,Et*=J,yt*=J;let pt=I*yt-U*Et,Pt=U*mt-b*yt,k=b*Et-I*mt,Wt=P*mt+z*Et+O*yt,Dt=P*pt+z*Pt+O*k,Lt=Math.max(Math.abs(Wt),3+2*re(1-this.speed/3,0,1)),vt=r.wr,Gt=(x<2?r.grip:r.gripRear)*nt.mu*(nt.off?r.off:1)*re(1.06-.06*ct/M.N0,.72,1.06)*(.65+.35*M.health),Ct=nt.off?1.9:1,N=.09*Ct,R=.13*Ct,G=-Dt/Lt/R,st=ft=>{let bt=(ft*vt-Wt)/Lt/N,B=Math.hypot(bt,G)+1e-6;return Gt*ct*Math.sin(Xc*Math.atan(Wc*B))/B},dt=Gt*ct*Fg/(N*Lt)*vt,lt=M.I+t*vt*dt,It=st(M.omega)*((M.omega*vt-Wt)/Lt/N),Mt=M.omega+t*(M.T-It*vt)/lt,Tt=M.B;this.assist&&!M.hand&&Tt>0&&(Wt-Mt*vt)/Lt>.13&&Wt>3&&(Tt*=.12),Tt+=nt.roll*ct*vt+(1-M.health)*M.N0*.12*vt;let Qt=t*Tt/lt;Mt=Math.abs(Mt)<=Qt?0:Mt-Math.sign(Mt)*Qt,M.omega=re(Mt,-260,260),M.spin+=M.omega*t;let gt=(M.omega*vt-Wt)/Lt/N,F=Math.hypot(gt,G)+1e-6,V=Gt*ct*Math.sin(Xc*Math.atan(Wc*F))/F,tt=V*gt,K=V*G;M.sx=gt*N,M.slip=re((F-1.6)/4,0,1)*re(Math.hypot(M.omega*vt-Wt,Dt)/4,0,1),M.slipSide=Dt,this.spread(s[x],v,w,A,b*ct,I*ct,U*ct);let it=.32*r.cg;this.spread(s[x],v+d*it,w+m*it,A+p*it,mt*tt+pt*K,Et*tt+Pt*K,yt*tt+k*K)}this.air=h;let _=this.speed,g=.6*r.cda*_;if(u[0]-=c[0]*g,u[1]-=c[1]*g,u[2]-=c[2]*g,h<3){let x=.6*r.df*_*_;u[0]-=d*x,u[1]-=m*x,u[2]-=p*x}if(this.cat){let x=this.cat;if(x.t-=t,x.t<=0||this.input.brake>.1||this.input.hand)this.cat=null;else{let M=re((x.v-(c[0]*x.x+c[2]*x.z))*5,0,8)*this.m;u[0]+=x.x*M,u[2]+=x.z*M}}let f=this.soft.T,y=1/this.m;for(let x=0;x<f.n;x++){if(f.G[x]>1)continue;let M=x*3,v=f.m[x]*y;n[M]+=u[0]*v,n[M+1]+=u[1]*v,n[M+2]+=u[2]*v}{let x=this.freeG||(this.freeG=new Uint8Array(10));for(let yt=2;yt<10;yt++)x[yt]=this.panels[bn[yt]].state;let M=this.soft.x,v=this.soft.v,w=1-Math.exp(-9*t),A=this.pos,E=0,b=0,I=0,U=0,T=0,C=0,D=0,P=1e-6,z=1e-6,O=1e-6,H=0,$=0,ot=0;for(let yt=0;yt<f.n;yt++){if(x[f.G[yt]])continue;let Z=yt*3,J=M[Z]-A[0],pt=M[Z+1]-A[1],Pt=M[Z+2]-A[2],k=w*(v[Z]-c[0]-l[1]*Pt+l[2]*pt),Wt=w*(v[Z+1]-c[1]-l[2]*J+l[0]*Pt),Dt=w*(v[Z+2]-c[2]-l[0]*pt+l[1]*J),Lt=f.m[yt];v[Z]-=k,v[Z+1]-=Wt,v[Z+2]-=Dt,D+=Lt,E+=Lt*k,b+=Lt*Wt,I+=Lt*Dt,U+=Lt*(pt*Dt-Pt*Wt),T+=Lt*(Pt*k-J*Dt),C+=Lt*(J*Wt-pt*k),P+=Lt*(pt*pt+Pt*Pt),z+=Lt*(J*J+Pt*Pt),O+=Lt*(J*J+pt*pt),H-=Lt*J*pt,$-=Lt*J*Pt,ot-=Lt*pt*Pt}E/=D,b/=D,I/=D;let ct=z*O-ot*ot,Rt=$*ot-H*O,nt=H*ot-z*$,ht=1/(P*ct+H*Rt+$*nt),xt=ht*(ct*U+Rt*T+nt*C),mt=ht*(Rt*U+(P*O-$*$)*T+(H*$-P*ot)*C),Et=ht*(nt*U+(H*$-P*ot)*T+(P*z-H*H)*C);for(let yt=0;yt<f.n;yt++){if(x[f.G[yt]])continue;let Z=yt*3,J=M[Z]-A[0],pt=M[Z+1]-A[1],Pt=M[Z+2]-A[2];v[Z]+=E+mt*Pt-Et*pt,v[Z+1]+=b+Et*J-xt*Pt,v[Z+2]+=I+xt*pt-mt*J}}let S=this.fwd;if(this.panels.hood.state===1&&S>8&&this.soft.mBroken[this.hoodLatch??(this.hoodLatch=f.mt.findIndex(x=>x.g===2&&x.kind==="\u0437\u0430\u043C\u043E\u043A"))]){let x=.36*S*S/f.groups[2].length;for(let M of f.groups[2])n[M*3]+=d*x,n[M*3+1]+=m*x,n[M*3+2]+=p*x}}local(t,e){let n=this.soft.x,s=t*3;return this.toLocal(n[s],n[s+1],n[s+2],e)}assess(t){let e=this.soft,n=e.T;if(e.dirty&&e.relist(),e.log.length){for(let m of e.log){let p=this.panels[bn[n.mt[m].g]],_=p.mounts.filter(f=>!e.mBroken[f]).length,g=_?1:2;if(g>p.state&&(p.state=g,this.events.push({type:"panel",panel:p.name,state:g}),this.damageVersion++,g===2)){for(let f=0;f<n.nb;f++)n.type[f]&&(n.G[n.a[f]]===p.g||n.G[n.b[f]]===p.g)&&(e.dead[f]=1);e.relist(),p.name.startsWith("door")&&this.breakGlass(p.name==="doorL"?"glassL":"glassR",3)}}e.log.length=0}for(let m in this.panels){let p=this.panels[m];if(p.state===2&&!e.frozen[p.g]&&(p.t+=t,p.t>1.2)){let _=0;for(let g of n.groups[p.g])_=Math.max(_,Math.abs(e.v[g*3])+Math.abs(e.v[g*3+1])+Math.abs(e.v[g*3+2]));(_<.35||p.t>14)&&(e.frozen[p.g]=1,e.anyFrozen=!0,e.relist())}}if(e.plastic===this.lastPl){this.active>0&&this.active--;return}if(this.lastPl=e.plastic,this.active=40,(this.asT=(this.asT||0)+1)%3)return;let s=[0,0,0],r=n.rest,o=0;for(let m=0;m<n.n;m++){let p=n.G[m];if(p>1&&this.panels[bn[p]].state||e.deg[m]<5)continue;this.local(m,s);let _=m*3;o=Math.max(o,Math.hypot(s[0]-r[_],s[1]-r[_+1],s[2]-r[_+2]))}o>.025&&(this.maxHit=Math.max(this.maxHit,o)),this.brokenCount=e.broken;for(let m in this.glass){let p=this.glass[m];if(p.state>=3)continue;let _=0;for(let[f,y,S]of n.glass[m]){let x=f*3,M=y*3,v=e.x;_=Math.max(_,Math.abs(Math.hypot(v[x]-v[M],v[x+1]-v[M+1],v[x+2]-v[M+2])-S)/S)}let g=_>.1?3:_>.045?2:_>.02?1:0;g>p.state&&this.breakGlass(m,g)}let a=0;for(let m of n.B.eng)this.local(m,s),a+=Math.hypot(s[0]-r[m*3],s[1]-r[m*3+1],s[2]-r[m*3+2])/n.B.eng.length;let c=this.spec,l=1-re((a-.07)/.42,0,1),h=0,u=c.engine==="mid"||c.drive==="RWD"?[2,3]:[0,1];for(let m of u)this.local(n.B.hub[m],s),h=Math.max(h,Math.abs(s[2]-r[n.B.hub[m]*3+2]));let d=1-re((h-.08)/.4,0,.9);if(l<this.engine-.004&&(this.engine=l,this.damageVersion++),d<this.trans-.004&&(this.trans=d,this.damageVersion++),this.engine*this.trans<.97){let m=1-this.engine,p=1-this.trans;this.reason=`\u0422\u044F\u0433\u0430 \u2212${Math.round((1-this.engine*this.trans)*100)}%: ${m>=p?c.engine==="ev"?"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u044F":"\u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0441\u043E\u0440\u0432\u0430\u043D \u0441 \u043E\u043F\u043E\u0440":"\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F"}`}this.wheels.forEach((m,p)=>{if(!m.attached)return;let _=n.B.hub[p],g=_*3;this.local(_,s);let f=s[0]-r[g],y=s[1]-r[g+1],S=s[2]-r[g+2],x=Math.hypot(f,y*.6,S),M=Math.sign(m.x);if(x<.02)return;m.shift=[re(f,-.3,.3),0,re(S,-.35,.35)],m.toe=re(f*.55-S*M*.75,-.5,.5),m.camber=re(-f*1.8,-.6,.6);let v=1-re((x-.03)/.33,0,1);v<m.health-.004&&(m.health=v,this.damageVersion++),x>.44&&(m.attached=!1,this.damageVersion++,this.events.push({type:"wheel",i:p}))})}breakGlass(t,e){let n=this.glass[t];!n||n.state>=e||this.spec.open&&t!=="glassF"||(n.state=e,this.damageVersion++,this.events.push({type:"glass",glass:t,state:e}))}};var $n=1/120,iu=$n/4,zg=[0,1,0];function qc(i,t,e,n,s,r){let o=0;for(let a of t.boxes){let c=e-a.x,l=s-a.z,h=c*a.c-l*a.s,u=c*a.s+l*a.c,d=a.hx-Math.abs(h),m=a.hz-Math.abs(u);if(d<=0||m<=0)continue;let p=a.hy-Math.abs(n-a.y);if(p<=0)continue;let _=1e9,g=0,f=0,y=0;a.skip!=="x"&&d<_&&(_=d,g=Math.sign(h)*a.c,y=-Math.sign(h)*a.s),a.skip!=="z"&&m<_&&(_=m,g=Math.sign(u)*a.s,y=Math.sign(u)*a.c),n>a.y&&p<_&&(_=p,g=y=0,f=1),_>o&&(o=_,r.n[0]=g,r.n[1]=f,r.n[2]=y,r.kind=a.kind)}for(let a of t.cyls){let c=e-a.x,l=s-a.z,h=Math.hypot(c,l);if(h>=a.r||n>a.y0+a.h)continue;let u=a.r-h,d=a.y0+a.h-n;if(d<u)d>o&&(o=d,r.n[0]=r.n[2]=0,r.n[1]=1,r.kind=a.kind);else if(u>o){o=u;let m=1/(h+1e-6);r.n[0]=c*m,r.n[1]=0,r.n[2]=l*m,r.kind=a.kind}}for(let a of t.spheres){let c=e-a.x,l=n-a.y,h=s-a.z,u=Math.hypot(c,l,h);if(u>=a.r)continue;let d=a.r-u;if(d>o){o=d;let m=1/(u+1e-6);r.n[0]=c*m,r.n[1]=l*m,r.n[2]=h*m,r.kind="rock"}}return r.d=o,o>0}var ir=class{constructor(t,e,n,s,r,o,a){this.pos=t,this.q=e,this.v=n,this.w=s,this.h=r,this.m=o,this.tag=a,this.sleep=!1,this.t=0,this.still=0}step(t,e,n){if(this.sleep)return;this.t+=t;let{v:s,w:r,pos:o,q:a,h:c}=this;s[1]-=ui*t;let[l,h,u,d]=a,m=[1-2*(h*h+u*u),2*(l*h-u*d),2*(l*u+h*d),2*(l*h+u*d),1-2*(l*l+u*u),2*(h*u-l*d),2*(l*u-h*d),2*(h*u+l*d),1-2*(l*l+h*h)],p=this.m*(c[0]**2+c[1]**2+c[2]**2)*.33+.01,_=1/this.m,g=[0,1,0],f=0;for(let w=0;w<8;w++){let A=(w&1?1:-1)*c[0],E=(w&2?1:-1)*c[1],b=(w&4?1:-1)*c[2],I=m[0]*A+m[1]*E+m[2]*b,U=m[3]*A+m[4]*E+m[5]*b,T=m[6]*A+m[7]*E+m[8]*b,C=e.height(o[0]+I,o[2]+T),D=C-(o[1]+U);if(D<=0)continue;e.normal(o[0]+I,o[2]+T,g),f=Math.max(f,D);let P=s[0]+r[1]*T-r[2]*U,z=s[1]+r[2]*I-r[0]*T,O=s[2]+r[0]*U-r[1]*I,H=P*g[0]+z*g[1]+O*g[2];if(H>=0)continue;let $=U*g[2]-T*g[1],ot=T*g[0]-I*g[2],ct=I*g[1]-U*g[0],Rt=-H*(H<-1?1.25:1)/(_+($*$+ot*ot+ct*ct)/p),nt=P-H*g[0],ht=z-H*g[1],xt=O-H*g[2],mt=Math.hypot(nt,ht,xt)+1e-6,Et=Math.min(Rt*.5,mt*this.m*.4),yt=Rt*g[0]-nt/mt*Et,Z=Rt*g[1]-ht/mt*Et,J=Rt*g[2]-xt/mt*Et;s[0]+=yt*_,s[1]+=Z*_,s[2]+=J*_,r[0]+=(U*J-T*Z)/p,r[1]+=(T*yt-I*J)/p,r[2]+=(I*Z-U*yt)/p}o[1]+=f*.4;let y={n:[0,0,0]};if(n&&qc(e,n,o[0],o[1],o[2],y)){let w=s[0]*y.n[0]+s[1]*y.n[1]+s[2]*y.n[2];w<0&&(s[0]-=1.4*w*y.n[0],s[1]-=1.4*w*y.n[1],s[2]-=1.4*w*y.n[2]),o[0]+=y.n[0]*y.d,o[1]+=y.n[1]*y.d,o[2]+=y.n[2]*y.d}let S=Math.hypot(...r);if(S>25){let w=25/S;r[0]*=w,r[1]*=w,r[2]*=w}let x=1-t*(f>0?1.6:.2);r[0]*=x,r[1]*=x,r[2]*=x,o[0]+=s[0]*t,o[1]+=s[1]*t,o[2]+=s[2]*t;let M=t/2;a[0]+=M*(r[0]*d+r[1]*u-r[2]*h),a[1]+=M*(r[1]*d+r[2]*l-r[0]*u),a[2]+=M*(r[2]*d+r[0]*h-r[1]*l),a[3]+=M*(-r[0]*l-r[1]*h-r[2]*u);let v=1/Math.hypot(...a);for(let w=0;w<4;w++)a[w]*=v;Math.hypot(...s)<.25&&S<.5&&f>0?(this.still+=t,this.still>.7&&(this.sleep=!0)):this.still=0}},po=class{constructor(t){this.map=t,this.cars=[],this.debris=[],this.events=[],this.time=0,this.acc=0,this.cones=[]}add(t){return this.cars.push(t),t}nearOf(t,e,n={boxes:[],cyls:[],spheres:[]}){let s=this.map;n.boxes.length=n.cyls.length=n.spheres.length=0;for(let r of s.boxes){let o=Math.abs(t[0]-r.x),a=Math.abs(t[2]-r.z);o<r.rad+e&&a<r.rad+e&&n.boxes.push(r)}for(let r of s.cyls)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.cyls.push(r);for(let r of s.spheres)Math.abs(t[0]-r.x)<r.r+e&&Math.abs(t[2]-r.z)<r.r+e&&n.spheres.push(r);return n}advance(t,e=6,n=$n){this.acc+=Math.min(t,.1);let s=0;for(;this.acc>=n-1e-9&&s<e;)this.step(n),this.acc-=n,s++;return s===e&&(this.acc=Math.min(this.acc,n)),s}step(t=$n){this.traffic&&this.traffic.step(t);let e=Math.round(16*t/$n),n=this.live=this.cars.filter(c=>!c.rail),s=$n/16,r=this.map;for(let c of n)c.pairs=n.filter(l=>l!==c&&Math.abs(l.pos[1]-c.pos[1])<6&&Math.hypot(l.pos[0]-c.pos[0],l.pos[2]-c.pos[2])<l.radius+c.radius+.4),c.sleep&&(c.input.throttle||c.input.brake||c.input.hand)&&(c.sleep=!1);let o=n.filter(c=>!c.sleep);for(let c of o)this.prepare(c);let a=[];for(let c=0;c<n.length;c++)for(let l=c+1;l<n.length;l++){let h=n[c],u=n[l];h.pairs.includes(u)&&!(h.sleep&&u.sleep)&&a.push([h,u])}for(let c=0;c<e;c++){if(!(c&3)){for(let l of o)l.sleep||l.forces(s*4,r);for(let l of a)l[2]=this.detect(l[0],l[1],s*4)}for(let l of o)l.soft.beams(s);for(let l of o)this.solids(l,s);for(let l of a)if(l[2].length){for(let h of l)h.sleep&&(h.sleep=!1,h.idle=0,o.push(h),this.prepare(h),h.forces(s,r));this.touch(l[2],s)}if((c&3)===3)for(let l of o)l.near.cyls.length&&l.contactsN&&this.pillars(l);for(let l of o)l.soft.move(s)}for(let c of o){c.frame(),c.assess(t);let l=c.hit;l&&l.vn>1&&this.time-(c.lastHit??-9)>.09&&(c.lastHit=this.time,c.isTraffic&&l.vn>1.2&&l.kind!=="ground"&&(c.bumped=!0),this.events.push({type:"hit",car:c,other:l.other,kind:l.kind,pos:l.p,n:l.n,speed:l.vn,slide:l.vt})),c.speed<.12&&Math.hypot(...c.w)<.08&&!c.input.throttle&&!c.input.brake?(c.idle+=t,c.idle>1&&c.parked&&c.active<=0&&(c.sleep=!0,c.soft.v.fill(0))):c.idle=0}for(let c of n)if(c.events.length){for(let l of c.events)l.car=c,this.events.push(l);c.events.length=0}for(let c of this.debris)c.sleep||(c.near=this.nearOf(c.pos,1,c.near),c.step(t,this.map,c.near));for(let c of this.cones)if(!c.d)for(let l of n){if(l.sleep)continue;let h=l.toLocal(c.x,c.y+.3,c.z,[0,0,0]),u=l.shape;if(Math.abs(h[0])<u.hw+.1&&h[2]<u.zF+.1&&h[2]>u.zR-.1&&h[1]<u.H&&h[1]>-.3){let d=l.v,m=1.15;c.d=new ir([c.x,c.y+.36,c.z],[0,0,0,1],[d[0]*m+(c.x-l.pos[0])*.8,1.5+l.speed*.12,d[2]*m+(c.z-l.pos[2])*.8],[d[2]*.7,1,-d[0]*.7],[.18,.34,.18],3,"cone"),this.debris.push(c.d),this.events.push({type:"cone",pos:[c.x,c.y,c.z],speed:l.speed});break}}this.time+=t}prepare(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=this.map,o=t.near=this.nearOf(t.pos,t.radius+1.5+t.speed*$n*2+(t.maxHit>.2?1:0),t.near),a=t.gc=t.gc||[],c=t.oc=t.oc||[];a.length=c.length=0,t.hit=null,t.contactsN=0,t.scrape=0;for(let l=0;l<e.ns;l++){let h=e.sa[l]*3,u=e.sb[l]*3,d=e.sw[l],m=1-d,p=n[h]*d+n[u]*m,_=n[h+1]*d+n[u+1]*m,g=n[h+2]*d+n[u+2]*m,f=.06+(Math.abs(s[h])+Math.abs(s[h+1])+Math.abs(s[h+2]))*$n*1.3;if(!t.soft.frozen[e.G[e.sa[l]]]){_-r.height(p,g)<f+.05&&a.push(l);for(let y of o.boxes){let S=p-y.x,x=g-y.z;Math.abs(S*y.c-x*y.s)<y.hx+f&&Math.abs(S*y.s+x*y.c)<y.hz+f&&Math.abs(_-y.y)<y.hy+f&&c.push(l,0,y)}for(let y of o.cyls)Math.hypot(p-y.x,g-y.z)<y.r+f&&_<y.y0+y.h+f&&c.push(l,1,y);for(let y of o.spheres)Math.hypot(p-y.x,_-y.y,g-y.z)<y.r+f&&c.push(l,2,y)}}}solids(t,e){let n=this.map,s=t.gc,r=t.oc,o=t.soft.T,a=t.soft.x,c=zg;for(let l=0;l<s.length;l++){let h=s[l],u=o.sa[h]*3,d=o.sb[h]*3,m=o.sw[h],p=1-m,_=a[u]*m+a[d]*p,g=a[u+1]*m+a[d+1]*p,f=a[u+2]*m+a[d+2]*p,y=n.height(_,f)-g;y<=0||(n.normal(_,f,c),this.bounce(t,h,c[0],c[1],c[2],y*c[1],.55,"ground",_,g,f))}for(let l=0;l<r.length;l+=3){let h=r[l],u=r[l+2],d=o.sa[h]*3,m=o.sb[h]*3,p=o.sw[h],_=1-p,g=a[d]*p+a[m]*_,f=a[d+1]*p+a[m+1]*_,y=a[d+2]*p+a[m+2]*_,S=r[l+1];if(S===0){let x=g-u.x,M=y-u.z,v=x*u.c-M*u.s,w=x*u.s+M*u.c,A=u.hx-Math.abs(v),E=u.hz-Math.abs(w),b=u.hy-Math.abs(f-u.y);if(A<=0||E<=0||b<=0)continue;let I=1e9,U=0,T=0,C=0;if(u.skip!=="x"){I=A;let D=Math.sign(v);U=D*u.c,C=-D*u.s}if(u.skip!=="z"&&E<I){I=E;let D=Math.sign(w);U=D*u.s,C=D*u.c}f>u.y&&b<I&&(I=b,U=C=0,T=1),this.bounce(t,h,U,T,C,I,.35,u.kind,g,f,y)}else if(S===1){if(f>u.y0+u.h)continue;let x=g-u.x,M=y-u.z,v=Math.hypot(x,M);if(v>=u.r)continue;let w=u.y0+u.h-f;w<u.r-v?this.bounce(t,h,0,1,0,w,.35,u.kind,g,f,y):this.bounce(t,h,x/(v+1e-6),0,M/(v+1e-6),u.r-v,.45,u.kind,g,f,y)}else{let x=g-u.x,M=f-u.y,v=y-u.z,w=Math.hypot(x,M,v);w<u.r&&this.bounce(t,h,x/(w+1e-6),M/(w+1e-6),v/(w+1e-6),u.r-w,.45,"rock",g,f,y)}}}bounce(t,e,n,s,r,o,a,c,l,h,u){let d=t.soft.T,m=t.soft.x,p=t.soft.v,_=d.sa[e],g=d.sb[e],f=_*3,y=g*3,S=d.sw[e],x=1-S,M=p[f]*S+p[y]*x,v=p[f+1]*S+p[y+1]*x,w=p[f+2]*S+p[y+2]*x,A=M*n+v*s+w*r,E=d.im[_]*S,b=g===_?0:d.im[g]*x,I=1/(E*S+b*x);if(t.contactsN++,A<0){let T=-A*I,C=M-A*n,D=v-A*s,P=w-A*r,z=Math.hypot(C,D,P)+1e-9,O=Math.min(a*T,z*I)/z,H=T*n-C*O,$=T*s-D*O,ot=T*r-P*O;p[f]+=H*E,p[f+1]+=$*E,p[f+2]+=ot*E,b&&(p[y]+=H*b,p[y+1]+=$*b,p[y+2]+=ot*b),z>1&&z>t.scrape&&(t.scrape=z,t.scrapeP=[l,h,u]),A<-.6&&(!t.hit||-A>t.hit.vn)&&(t.hit={vn:-A,vt:z,kind:c,p:[l,h,u],n:[n,s,r],other:null})}let U=Math.min(o,.05)*.35*I;m[f]+=n*U*E,m[f+1]+=s*U*E,m[f+2]+=r*U*E,b&&(m[y]+=n*U*b,m[y+1]+=s*U*b,m[y+2]+=r*U*b)}detect(t,e,n){let s=[];return this.cross(t,e,n,s),this.cross(e,t,n,s),this.cores(t,e),s}cross(t,e,n,s){let r=t.soft.T,o=e.soft.T,a=t.soft.x,c=e.soft.x,l=t.soft.v,h=e.soft.v,u=(f,y)=>{let S=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let x=0;x<y*3;x+=3)for(let M=0;M<3;M++){let v=f[x+M];v<S[M]&&(S[M]=v),v>S[M+3]&&(S[M+3]=v)}return S},d=u(a,r.n),m=u(c,o.n),p=[0,1,2].map(f=>Math.max(d[f],m[f])-.12),_=[0,1,2].map(f=>Math.min(d[f+3],m[f+3])+.12);if(p[0]>_[0]||p[1]>_[1]||p[2]>_[2])return;let g=[];for(let f=0;f<r.ns;f++){let y=r.sa[f]*3,S=r.sb[f]*3,x=r.sw[f],M=1-x,v=a[y]*x+a[S]*M,w=a[y+1]*x+a[S+1]*M,A=a[y+2]*x+a[S+2]*M;v>p[0]&&v<_[0]&&w>p[1]&&w<_[1]&&A>p[2]&&A<_[2]&&g.push(f,v,w,A,l[y]*x+l[S]*M,l[y+1]*x+l[S+1]*M,l[y+2]*x+l[S+2]*M)}if(g.length)for(let f of o.tris){let y=f[0]*3,S=f[1]*3,x=f[2]*3,M=c[y],v=c[y+1],w=c[y+2],A=c[S]-M,E=c[S+1]-v,b=c[S+2]-w,I=c[x]-M,U=c[x+1]-v,T=c[x+2]-w;if(Math.max(M,M+A,M+I)<p[0]||Math.min(M,M+A,M+I)>_[0]||Math.max(w,w+b,w+T)<p[2]||Math.min(w,w+b,w+T)>_[2]||Math.max(v,v+E,v+U)<p[1])continue;let C=E*T-b*U,D=b*I-A*T,P=A*U-E*I,z=C*C+D*D+P*P;if(z<1e-6)continue;let O=1/Math.sqrt(z);C*=O,D*=O,P*=O;let H=(h[y]+h[S]+h[x])/3,$=(h[y+1]+h[S+1]+h[x+1])/3,ot=(h[y+2]+h[S+2]+h[x+2])/3;for(let ct=0;ct<g.length;ct+=7){let Rt=g[ct+1]-M,nt=g[ct+2]-v,ht=g[ct+3]-w,xt=Rt*C+nt*D+ht*P;if(xt>.14||xt<-.4)continue;let mt=-((g[ct+4]-H)*C+(g[ct+5]-$)*D+(g[ct+6]-ot)*P);if(xt>mt*n+.01||xt<-(.05+Math.max(0,mt)*n*1.8))continue;let Et=nt*P-ht*D,yt=ht*C-Rt*P,Z=Rt*D-nt*C,J=-(Et*A+yt*E+Z*b)*O,pt=(Et*I+yt*U+Z*T)*O,Pt=1-J-pt;if(J<-.04||pt<-.04||Pt<-.04)continue;let k=Math.hypot(g[ct+4]-H,g[ct+6]-ot),Wt=k>3&&Math.abs(g[ct+5]-$)<k*.6?.25:1,Dt=1/Math.hypot(C,D*Wt,P);Dt>3||s.push({A:t,B:e,i:g[ct],t:f,b:[Pt,pt,J],n:[C*Dt,D*Wt*Dt,P*Dt]})}}}touch(t,e){for(let n of t){let{A:s,B:r,i:o,t:a,b:c,n:l}=n,h=s.soft.T,u=r.soft.T,d=s.soft.x,m=s.soft.v,p=r.soft.x,_=r.soft.v,g=h.sa[o],f=h.sb[o],y=g*3,S=f*3,x=h.sw[o],M=1-x,v=0,w=0,A=[0,0,0];for(let T=0;T<3;T++){let C=d[y+T]*x+d[S+T]*M,D=m[y+T]*x+m[S+T]*M;for(let P=0;P<3;P++)C-=p[a[P]*3+T]*c[P],D-=_[a[P]*3+T]*c[P];v+=C*l[T],A[T]=D,w+=D*l[T]}if((v>0||w>0)&&v>0)continue;let E=h.im[g]*x,b=g===f?0:h.im[f]*M,I=E*x+b*M;for(let T=0;T<3;T++)I+=u.im[a[T]]*c[T]*c[T];if(I=1/I,s.contactsN++,r.contactsN++,w<0){let T=Math.hypot(A[0]-w*l[0],A[1]-w*l[1],A[2]-w*l[2])+1e-9,C=-w*I,D=Math.min(.35*C,T*I)/T;for(let P=0;P<3;P++){let z=C*l[P]-(A[P]-w*l[P])*D;m[y+P]+=z*E,b&&(m[S+P]+=z*b);for(let O=0;O<3;O++)_[a[O]*3+P]-=z*u.im[a[O]]*c[O]}if(w<-.6&&(!s.hit||-w>s.hit.vn)){let P=[d[y],d[y+1],d[y+2]];s.hit={vn:-w,vt:T,kind:"car",p:P,n:l,other:r},(!r.hit||-w>r.hit.vn)&&(r.hit={vn:-w,vt:T,kind:"car",p:P,n:[-l[0],-l[1],-l[2]],other:s})}}let U=Math.min(-v,.05)*.25*I;for(let T=0;T<3;T++){d[y+T]+=l[T]*U*E,b&&(d[S+T]+=l[T]*U*b);for(let C=0;C<3;C++)p[a[C]*3+T]-=l[T]*U*u.im[a[C]]*c[C]}}}pillars(t){for(let e of this.balls(t))for(let n of t.near.cyls){if(e.p[1]>n.y0+n.h+.2)continue;let s=e.p[0]-n.x,r=e.p[2]-n.z,o=Math.hypot(s,r)+1e-6,a=e.r*.85+n.r-o;if(a<=0)continue;let c=s/o,l=r/o,h=e.v[0]*c+e.v[2]*l,u=Math.max(0,-h)+a*6;for(let d of e.idx)t.soft.v[d*3]+=c*u,t.soft.v[d*3+2]+=l*u}}balls(t){let e=t.soft.T,n=t.soft.x,s=t.soft.v,r=(c,l)=>{let h=[0,0,0,0,0,0],u=0;for(let d of c){let m=e.m[d];u+=m;for(let p=0;p<3;p++)h[p]+=m*n[d*3+p],h[p+3]+=m*s[d*3+p]}return{idx:c,r:l,m:u,p:h.slice(0,3).map(d=>d/u),v:h.slice(3).map(d=>d/u)}},o=e.B.cab,a=c=>[...o.floor[c],...o.floor[c+1],o.belt[0][c],o.belt[1][c],o.belt[0][c+1],o.belt[1][c+1]];return[...t.spec.engine==="ev"?[]:[r(e.B.eng,.27)],r(a(0),.5),r(a(2),.5)]}cores(t,e){let n=s=>this.balls(s);for(let s of n(t))for(let r of n(e)){let o=s.p.map((m,p)=>m-r.p[p]),a=Math.hypot(...o),c=s.r+r.r-a;if(c<=0||a<1e-6)continue;let l=(()=>{let m=[o[0],o[1]*.15,o[2]],p=Math.hypot(...m)+1e-9;return m.map(_=>_/p)})(),h=l.reduce((m,p,_)=>m+p*(s.v[_]-r.v[_]),0),u=1/s.m+1/r.m,d=(Math.max(0,-h)+c*4)/u;for(let m of s.idx)for(let p=0;p<3;p++)t.soft.v[m*3+p]+=l[p]*d/s.m;for(let m of r.idx)for(let p=0;p<3;p++)e.soft.v[m*3+p]-=l[p]*d/r.m}}};function mo(i,t,e,n=2.8,s=null){let r=i.map,o=(a,c)=>{let l=i.nearOf([a,0,c],n+1),h=r.height(a,c);for(let u of l.cyls)if(Math.hypot(a-u.x,c-u.z)<u.r+n)return!1;for(let u of l.spheres)if(Math.hypot(a-u.x,c-u.z)<u.r+n)return!1;for(let u of l.boxes){let d=a-u.x,m=c-u.z,p=Math.max(0,Math.abs(d*u.c-m*u.s)-u.hx),_=Math.max(0,Math.abs(d*u.s+m*u.c)-u.hz);if(Math.hypot(p,_)<n&&u.y-u.hy<h+2)return!1}for(let u of i.cars)if(u!==s&&Math.hypot(u.pos[0]-a,u.pos[2]-c)<n+2.8)return!1;return Math.abs(a)<r.hx-n&&Math.abs(c)<r.hz-n};for(let a=0;a<40;a+=1)for(let c=0;c<Math.max(1,a*5);c++){let l=c/Math.max(1,a*5)*Math.PI*2,h=t+Math.sin(l)*a,u=e+Math.cos(l)*a;if(o(h,u))return[h,u]}return[r.spawn.x,r.spawn.z]}var Es=Math.random,Ts=(i,t,e)=>i<t?t:i>e?e:i,Yc=class{constructor(t,e){this.tr=t,this.v=e,this.path=[],this.s=0,this.i=0,this.speed=0,this.crashed=!1,this.calm=0,this.stuck=0,this.lock=null}start(t,e){this.path=t,this.node=e,this.i=0,this.s=0,this.crashed=!1,this.speed=this.tr.cfg.speed*.8;let n=this.v;n.repair(),n.sleep=!1,n.parked=!1,n.rail=!0,this.pose(0)}point(t,e=[0,0,0,0]){let n=this.i,s=this.s+t,r=this.path;for(;n<r.length-2;){let h=Math.hypot(r[n+1][0]-r[n][0],r[n+1][1]-r[n][1]);if(s<=h)break;s-=h,n++}let o=r[n],a=r[n+1]||o,c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.min(1,s/c);return e[0]=o[0]+(a[0]-o[0])*l,e[1]=o[1]+(a[1]-o[1])*l,e[2]=(a[0]-o[0])/c,e[3]=(a[1]-o[1])/c,e}advance(t){this.s+=t;let e=this.path;for(;this.i<e.length-2;){let n=Math.hypot(e[this.i+1][0]-e[this.i][0],e[this.i+1][1]-e[this.i][1]);if(this.s<n)break;this.s-=n,this.i++}e.length-this.i<14&&this.tr.extend(this),this.i>40&&(e.splice(0,30),this.i-=30)}pose(t){let e=this.v,n=this.tr.map,s=this.point(e.spec.wb/2),r=s[0],o=s[1],a=this.point(0),c=n.height(a[0],a[1]),l=n.height(r,o),h=r-a[0],u=l-c,d=o-a[1],m=Math.hypot(h,u,d)||1;h/=m,u/=m,d/=m;let p=n.normal(a[0],a[1],[0,1,0]),_=p[1]*d-p[2]*u,g=p[2]*h-p[0]*d,f=p[0]*u-p[1]*h,y=Math.hypot(_,g,f)||1;_/=y,g/=y,f/=y;let S=u*f-d*g,x=d*_-h*f,M=h*g-u*_,v=Math.atan2(h,d),w=1+_+x+d;if(w>.1){let b=Math.sqrt(w)*2;e.q=[(M-u)/b,(h-f)/b,(g-S)/b,b/4]}else e.q=[0,Math.sin(v/2),0,Math.cos(v/2)];e.updR();let A=e.com;e.pos=[a[0]+S*A[1],c+x*A[1]+.01,a[1]+M*A[1]],e.v=[h*this.speed,u*this.speed,d*this.speed];let E=t?Ts((v-(this.yaw??v)+Math.PI*3)%(Math.PI*2)-Math.PI,-.1,.1)/t:0;this.yaw=v,e.w=[0,E,0];for(let b of e.wheels)b.omega=this.speed/e.spec.wr,b.spin+=b.omega*t,b.comp=0,b.steer=b.i<2?Ts(E*e.spec.wb/Math.max(3,this.speed),-.5,.5):0,b.contact=!0,b.slip=0}target(){let t=this.v,e=this.tr,n=e.cfg.speed*(this.k||1),s=this.point(0).slice(),r=this.point(9),o=1-(s[2]*r[2]+s[3]*r[3]);n=Math.min(n,4.5+9*Math.max(0,1-o*1.5));let a=t.pos[0],c=t.pos[2];for(let l of e.world.cars){if(l===t)continue;let h=l.pos[0]-a,u=l.pos[2]-c;if(Math.abs(h)>30||Math.abs(u)>30)continue;let d=this.point(Math.hypot(h,u)),m=Math.hypot(l.pos[0]-d[0],l.pos[2]-d[1]),p=h*s[2]+u*s[3];if(p>0&&m<2.1&&Math.abs(l.pos[1]-t.pos[1])<4){let _=p-5.4,g=Math.max(0,l.v[0]*s[2]+l.v[2]*s[3]);n=Math.min(n,_<.5?0:g+_*.8)}}return e.cfg.kind==="grid"&&(n=Math.min(n,e.gate(this))),n}step(t){let e=this.v,n=this.tr,s=n.player;if(this.crashed){e.input.throttle=0,e.input.brake=0,e.input.hand=0,e.parked=!0,this.dead+=t,this.dead>14&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])>110&&n.spawn(this);return}if(this.think=(this.think||0)-t,this.think<=0){this.think=.1,this.goal=this.target();let m=!1;for(let p of n.world.cars)p!==e&&!p.rail&&(!p.sleep||Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<6)&&Math.hypot(p.pos[0]-e.pos[0],p.pos[2]-e.pos[2])<8+p.speed*.25&&(m=!0);this.near=m,this.goal<.5&&s&&Math.hypot(s.pos[0]-e.pos[0],s.pos[2]-e.pos[2])<14&&(this.stuck+=.1,this.stuck>3&&(this.stuck=-4,n.world.events.push({type:"horn",pos:[...e.pos]})))}if(e.rail){this.speed+=Ts(this.goal-this.speed,-7*t,2.6*t),this.speed<0&&(this.speed=0),this.advance(this.speed*t),this.pose(t),this.near&&(e.rail=!1,e.sleep=!1,e.sync(),e.rpm=1800,e.gear=2,this.calm=0);return}if(e.maxHit>.03||e.brokenCount||e.bumped){this.crashed=!0,this.dead=0,e.bumped=!1,this.lock&&(this.lock.by=null,this.lock=null);return}let r=this.point(0),o=e.pos[0]-r[0],a=e.pos[2]-r[1],c=o*r[2]+a*r[3];c>0&&this.advance(c);let l=Math.hypot(o-r[2]*c,a-r[3]*c),h=this.point(4+e.speed*.4),u=e.toLocal(h[0],e.pos[1],h[1],[0,0,0]);e.input.steer=Ts(Math.atan2(u[0],u[2])*2.2,-1,1);let d=this.goal-e.fwd;e.input.throttle=d>.3?Ts(d*.25,0,.6):0,e.input.brake=d<-.8&&e.fwd>.7?Ts(-d*.3,0,1):0,this.goal<.3?(e.input.throttle=0,e.input.hand=e.fwd<1?1:0):e.input.hand=0,this.speed=Math.max(0,e.fwd),this.near?this.calm=0:this.calm+=t,this.calm>1&&l<.6&&e.R[4]>.8?(e.rail=!0,e.input.steer=e.input.throttle=e.input.brake=e.input.hand=0):l>6&&this.calm>3&&(this.crashed=!0,this.dead=0)}},go=class{constructor(t,e,n=1){this.world=t,this.map=t.map,this.cfg=t.map.traffic,this.player=e,this.locks={},this.drivers=[];let s=Math.max(2,Math.round(this.cfg.count*n));if(this.byCar=new Map,this.cfg.kind==="loop"){let r=this.cfg.pts,o=r.length;this.lanes=[1,-1].map(a=>{let c=[];for(let l=0;l<o;l++){let h=r[(l-1+o)%o],u=r[(l+1)%o],d=r[l],m=Math.hypot(u[0]-h[0],u[2]-h[2]),p=(u[0]-h[0])/m,_=(u[2]-h[2])/m;c.push([d[0]-a*_*this.cfg.lane,d[2]+a*p*this.cfg.lane])}return a>0?c:c.reverse()})}for(let r=0;r<s;r++){let o=Zn(this.cfg.models[r%this.cfg.models.length]),a=new fi(o);a.color=tr[(r*5+3)%tr.length],a.isTraffic=!0;let c=new Yc(this,a);c.k=.85+r%4*.08,this.drivers.push(c),this.byCar.set(a,c),t.add(a),c.index=r,this.spawn(c,!0)}t.traffic=this}spawn(t,e){let n=this.player;t.lock&&(t.lock.by=null,t.lock=null);for(let s=0;s<40;s++){let r,o=null;if(this.cfg.kind==="loop"){let l=t.index%2,h=this.lanes[l],u=Math.floor(e&&s===0?(t.index+.5)/this.drivers.length*h.length:Es()*h.length);t.lane=h,t.at=u,r=[];for(let d=0;d<30;d++)r.push(h[(u+d)%h.length]);t.at=u+30}else{let l=this.cfg.nodes,h=Math.floor(Es()*6),u=Math.floor(Es()*6),d=[[1,0],[-1,0],[0,1],[0,-1]].filter(([_,g])=>l[h+_]!==void 0&&l[u+g]!==void 0),[m,p]=d[Math.floor(Es()*d.length)];r=this.seg(h,u,m,p,.2+Es()*.4),o={i:h+m,j:u+p,a:m,b:p}}let[a,c]=r[0];if(!(n&&Math.hypot(n.pos[0]-a,n.pos[2]-c)<(e?22:90))&&!this.world.cars.some(l=>l!==t.v&&Math.hypot(l.pos[0]-a,l.pos[2]-c)<11)){t.start(r,o);return}}t.crashed=!0,t.dead=0}seg(t,e,n,s,r=0){let o=this.cfg.nodes,a=this.cfg.lane,c=o[t]-s*a+n*11,l=o[e]+n*a+s*11,h=o[t+n]-s*a-n*11,u=o[e+s]+n*a-s*11,d=[];for(let m=r;m<1.0001;m+=1/24)d.push([c+(h-c)*m,l+(u-l)*m]);return d}extend(t){if(this.cfg.kind==="loop"){for(let p=0;p<20;p++)t.path.push(t.lane[(t.at+p)%t.lane.length]);t.at+=20;return}let e=this.cfg.nodes,{i:n,j:s,a:r,b:o}=t.node,a=[[r,o],[o,-r],[-o,r],[r,o]].filter(([p,_])=>e[n+p]!==void 0&&e[s+_]!==void 0),[c,l]=a[Math.floor(Es()*a.length)],h=this.seg(n,s,c,l),u=t.path[t.path.length-1],d=h[0],m=c===r&&l===o?[(u[0]+d[0])/2,(u[1]+d[1])/2]:[r?d[0]:u[0],r?u[1]:d[1]];t.cross={key:n+","+s,x:e[n],z:e[s],in:u};for(let p=1;p<9;p++){let _=p/9,g=1-_;t.path.push([g*g*u[0]+2*g*_*m[0]+_*_*d[0],g*g*u[1]+2*g*_*m[1]+_*_*d[1]])}t.path.push(...h),t.node={i:n+c,j:s+l,a:c,b:l}}gate(t){let e=t.v,n=t.cross;if(t.lock)if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15&&t.lock.in!==n?.in)t.lock.by=null,t.lock=null;else if(Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)>15.5&&t.passed)t.lock.by=null,t.lock=null,t.passed=!1,t.cross=null;else return Math.hypot(e.pos[0]-t.lock.x,e.pos[2]-t.lock.z)<10&&(t.passed=!0),99;if(!n||t.cross!==n)return 99;let s=Math.hypot(e.pos[0]-n.in[0],e.pos[2]-n.in[1]);if(s>22)return 99;let r=this.locks[n.key]||(this.locks[n.key]={by:null});return!r.by||r.by.crashed?(r.by=t,r.x=n.x,r.z=n.z,r.in=n.in,t.lock=r,t.passed=!1,99):s<3?0:s*.5}step(t){for(let e of this.drivers)e.step(t)}};var ee=(i,t,e)=>i+(t-i)*e,xo=(i,t,e)=>Math.min(e,Math.max(t,i)),Ni={black:[.035,.037,.04],seam:[.01,.01,.012],dark:[.09,.093,.1],chrome:[.82,.84,.86],floor:[.05,.05,.055],seat:[.16,.05,.05],metal:[.34,.35,.37],tan:[.3,.26,.2],white:[.9,.9,.88],amber:[.95,.42,.05],bronze:[.42,.28,.12]},Zc=class{constructor(){this.p=[],this.i=[],this.c=[],this.uv=[]}v(t,e,n=0,s=0){return this.p.push(t[0],t[1],t[2]),this.c.push(e[0],e[1],e[2]),this.uv.push(n,s),this.p.length/3-1}};function su(i){let t=nr(i),e={},n=new Set(i.feats),[s,r,o,a]=i.cab,c=t.H,l=i.wr,h=(F,V)=>{var tt;return(tt=e[F]||(e[F]={}))[V]||(tt[V]=new Zc)},u=(F,V,tt,K)=>{let it=new Map,ft=F.length,bt=V.length;for(let B=0;B<ft-1;B++)for(let rt=0;rt<bt-1;rt++){let q=K((F[B]+F[B+1])/2,(V[rt]+V[rt+1])/2,B,rt);if(!q)continue;let et=h(q[0],q[1]),ut=q[0]+q[1]+(q[2]||""),at=(te,_e)=>{let Ve=ut+te+"_"+_e,Ae=it.get(Ve);return Ae===void 0&&(Ae=et.v(tt(F[te],V[_e],te,_e),Ni[q[2]]||[1,1,1],te/(ft-1),_e/(bt-1)),it.set(Ve,Ae)),Ae},St=at(B,rt),Bt=at(B+1,rt),Ht=at(B+1,rt+1),Ut=at(B,rt+1);et.i.push(St,Bt,Ht,St,Ht,Ut)}},d=(F,V,tt,K,it,ft,bt,B,rt,q=0,et=1)=>{let ut=h(F,V),at=Ni[tt]||[1,1,1],St=Math.cos(q),Bt=Math.sin(q);for(let Ht=0;Ht<3;Ht++)for(let Ut of[-1,1]){let te=(Ht+1)%3,_e=(Ht+2)%3,Ve=[bt/2,B/2,rt/2],Ae=[],pe=et;for(let $e=0;$e<=pe;$e++)for(let nn=0;nn<=pe;nn++){let Fe=[0,0,0];Fe[Ht]=Ut*Ve[Ht],Fe[te]=ee(-Ve[te],Ve[te],$e/pe),Fe[_e]=ee(-Ve[_e],Ve[_e],nn/pe),Ae.push(ut.v([K+Fe[0],it+Fe[1]*St-Fe[2]*Bt,ft+Fe[1]*Bt+Fe[2]*St],at))}for(let $e=0;$e<pe;$e++)for(let nn=0;nn<pe;nn++){let Fe=Ae[$e*(pe+1)+nn],mi=Ae[($e+1)*(pe+1)+nn],gi=Ae[($e+1)*(pe+1)+nn+1],xi=Ae[$e*(pe+1)+nn+1];Ut>0?ut.i.push(Fe,mi,gi,Fe,gi,xi):ut.i.push(Fe,gi,mi,Fe,xi,gi)}}},m=(F,V,tt,K,it)=>{let ft=h(F,"trim"),bt=[K[0]-tt[0],K[1]-tt[1],K[2]-tt[2]],B=Math.hypot(...bt),rt=bt.map(Ut=>Ut/B),q=Math.abs(rt[1])>.9?[1,0,0]:[0,1,0],et=[rt[1]*q[2]-rt[2]*q[1],rt[2]*q[0]-rt[0]*q[2],rt[0]*q[1]-rt[1]*q[0]],ut=Math.hypot(...et),at=et.map(Ut=>Ut/ut),St=[rt[1]*at[2]-rt[2]*at[1],rt[2]*at[0]-rt[0]*at[2],rt[0]*at[1]-rt[1]*at[0]],Bt=Math.max(1,Math.round(B/.35)),Ht=[];for(let Ut=0;Ut<=Bt;Ut++)for(let te=0;te<6;te++){let _e=te/6*Math.PI*2,Ve=Math.cos(_e)*it,Ae=Math.sin(_e)*it;Ht.push(ft.v([0,1,2].map(pe=>tt[pe]+bt[pe]*Ut/Bt+at[pe]*Ve+St[pe]*Ae),Ni[V]))}for(let Ut=0;Ut<Bt;Ut++)for(let te=0;te<6;te++){let _e=Ht[Ut*6+te],Ve=Ht[Ut*6+(te+1)%6],Ae=Ht[Ut*6+6+(te+1)%6],pe=Ht[Ut*6+6+te];ft.i.push(_e,Ve,Ae,_e,Ae,pe)}},p=l+(i.off>1?.09:.055),_=t.zAF,g=t.zAR,f=i.off>1?.05:.085,y=F=>{let V=i.gc+(n.has("skirt")?0:.03);for(let tt of[_,g]){let K=F-tt;Math.abs(K)<p&&(V=Math.max(V,l+Math.sqrt(p*p-K*K)))}return V},S=F=>i.gc+(F>0?.02:.06),x=(F,V,tt)=>{let K=0;F>.55&&(K-=i.tumble*((F-.55)/.45)**1.8),F>.9&&(K-=.022*((F-.9)/.1)**2);let it=Math.min(Math.abs(V-_),Math.abs(V-g));if(tt){let ft=xo((it-p)/.35,0,1);F<.3&&(K-=f*(1-F/.3)**2*ft);let bt=Math.exp(-(((it-p*.8)/(p*.75))**2));K+=i.flare*bt*xo(1.25-F*1.3,0,1)}else F<.3&&(K-=f*.9*(1-F/.3)**2);return K-=.012*Math.exp(-(((F-.62)/.05)**2)),K},M=F=>[...new Set(F.map(V=>+V.toFixed(4)))].sort((V,tt)=>V-tt),v=(F,V,tt)=>Array.from({length:tt+1},(K,it)=>ee(F,V,it/tt)),w=[0,.1,.2,.3,.45,.57,.63,.7,.82,.92,.97,1],A=.007,E=_+p+.03,b=g-p-.03,I=s-.02,U=i.doors===4,T=U?ee(s,a,.47):0,C=U?Math.max(g+p*.75,a+.05):Math.max(g+p+.04,(s+a)/2-.5),D=[_,g].flatMap(F=>v(-1,1,14).map(V=>F+p*Math.sin(V*Math.PI/2))),P=[E,b,I,C,...U?[T]:[]],z=M([...v(b,E,34),...D,...P.flatMap(F=>[F-A,F+A])].filter(F=>F>=b-A&&F<=E+A));for(let F of[1,-1]){let V=F>0?"L":"R";u(z,w,(it,ft)=>{let bt=y(it),B=t.shoulder(it),rt=t.halfW(it)+x(ft,it,!0);return[F*rt,ee(bt,B,ft),it]},(it,ft)=>{let bt=P.some(q=>Math.abs(it-q)<A*.9),B=ft<.1;if(bt&&!B)return["shell","trim","seam"];if(B)return["shell","trim","black"];if(it>E)return["bumperF","paint"];if(it<b)return["bumperR","paint"];let rt=Math.min(Math.abs(it-_),Math.abs(it-g));return n.has("cladding")&&rt<p*.99&&ft<.2?[it>0?"fender"+V:"shell","trim","black"]:it>I?["fender"+V,"paint"]:it>C?["door"+V,"paint"]:["shell","paint"]});for(let it of[_,g])u(v(0,Math.PI,10),[0,1],(ft,bt)=>{let B=it-p*Math.cos(ft),rt=l+p*Math.sin(ft);return[F*(t.halfW(B)+x(0,B,!0)-bt*(i.ww+.12)),Math.max(rt,y(B)-.001),B]},()=>["shell","trim","black"]);for(let it of U?[T+.14,C+.16]:[C+.16]){let ft=t.shoulder(it)-.13;d("door"+V,"trim",n.has("chrome")?"chrome":"black",F*(t.halfW(it)+x(.82,it,!0)+.008),ft,it,.03,.028,.16)}let tt=s-.24,K=t.shoulder(tt)+.1;d("door"+V,"paint","",F*(t.hw+.05),K,tt,.17,.11,.09,0,2),d("door"+V,"trim","black",F*(t.hw-.06),K-.04,tt,.12,.03,.05)}let O=F=>{let V=Math.sign(F),tt=Math.abs(F);if(tt<=t.wf)return[F,t.frontZ(F),0,1];let K=Math.min(1,(tt-t.wf)/t.rF)*Math.PI/2;return[V*(t.wf+t.rF*Math.sin(K)),t.zcF+t.rF*Math.cos(K),V*Math.sin(K),Math.cos(K)]},H=F=>{let V=Math.sign(F),tt=Math.abs(F);if(tt<=t.wr)return[F,t.rearZ(F),0,-1];let K=Math.min(1,(tt-t.wr)/t.rR)*Math.PI/2;return[V*(t.wr+t.rR*Math.sin(K)),t.zcR-t.rR*Math.cos(K),V*Math.sin(K),-Math.cos(K)]},$=(F,V,tt,K=0)=>{let[it,ft,bt,B]=F,rt=x(V,ft,!1)+K,q=t.shoulder(ft),et=ee(S(tt?1:-1),y(ft),0);return[it+bt*rt,ee(et,q,V),ft+B*rt]},ot=F=>{let V=F?t.wf:t.wr,tt=F?t.rF:t.rR,K=F?O:H,it=F?t.zcF:t.zcR,ft=F?E:b,bt=i.feats.includes("bed")?.9:.8,B=[];for(let ut of[-1,1]){let at=[],St=Math.max(1,Math.ceil(Math.abs(it-ft)/.14));if(Math.abs(it-ft)>.02&&(F?it>ft:it<ft))for(let Bt=0;Bt<St;Bt++){let Ht=ee(ft,it,Bt/St);at.push([ut*t.halfW(Ht),Ht,ut,0,ut*9])}for(let Bt=0;Bt<=6;Bt++){let Ht=ut*(V+tt*(1-Bt/6));at.push([...K(Ht),Ht])}B.push(at)}let rt=M([...v(-V,V,14),...F?[]:[-V*bt-A,-V*bt+A,V*bt-A,V*bt+A]]).filter(ut=>Math.abs(ut)<V-.01).map(ut=>[...K(ut),ut]),q=[...B[0],...rt,...B[1].reverse()],et=F?w:M([...w,.45-.006,.45+.006]);u(v(0,q.length-1,q.length-1),et,(ut,at)=>$(q[Math.round(ut)],at,F),(ut,at)=>{let St=q[Math.floor(ut)],Bt=(St[4]+(q[Math.ceil(ut)]||St)[4])/2;if(at<.1)return[F?"bumperF":"bumperR","trim","black"];if(F)return["bumperF","paint"];let Ht=Math.abs(Bt)<V*bt;return Ht&&Math.abs(at-.45)<.006?["shell","trim","seam"]:at>.45&&Math.abs(Math.abs(Bt)-V*bt)<A?["shell","trim","seam"]:[at>.45&&Ht?"trunk":"bumperR","paint"]})};ot(!0),ot(!1);let ct=(F,V,tt,K,it,ft,bt,B,rt=.008,q=6,et=2)=>u(v(V,tt,q),v(K,it,et),(ut,at)=>$((F?O:H)(ut),at,F,rt),()=>[ft,bt,B]),Rt=F=>t.halfW(F)+x(1,F,!1),nt=n.has("scoop")?.02:.012,ht=(F,V)=>{let tt=F>s?xo((t.zF-F)/.25,0,1):xo((F-t.zR)/.2,0,1);return t.shoulder(F)+i.crown*(1-V**4)*(.25+.75*tt)+(Math.abs(V)<.42&&F>s?nt*tt:0)},xt=.8,mt=M([...v(-1,1,12),-xt-.008,-xt+.008,xt-.008,xt+.008,-.42,-.36,.36,.42]),Et=F=>{let V=F?s-.05:a+.05,tt=M([...v(0,1,F?9:5),.03,.045,.94,.95]),K=F?O:H,it=F?t.wf:t.wr,ft=F?t.rF:t.rR,bt=!F&&n.has("bed"),B=(rt,q)=>{let et=K(rt*(it+0)),ut=x(1,et[1],!1),at=et[1]+et[3]*ut,St=ee(V,at,q);return[rt*ee(Rt(St),Rt(St),1),St]};if(!bt)u(mt,tt,(rt,q)=>{let[et,ut]=B(rt,q);return[et,ht(ut,rt),ut]},(rt,q)=>{let et=F?"hood":"trunk";if(q<.03)return["shell","trim","black"];if(q<.045)return["shell","trim","seam"];let ut=Math.abs(rt)<xt-.008,at=Math.abs(Math.abs(rt)-xt)<.0085;return q>.95?[F?"bumperF":"trunk","paint"]:q>.94?["shell","trim","seam"]:at?["shell","trim","seam"]:ut?[et,"paint"]:[F?rt>0?"fenderL":"fenderR":"shell","paint"]});else{let rt=[-1,-.88,-.87,-.5,0,.5,.87,.88,1],q=[0,.03,.035,.25,.5,.75,.95,.955,1],et=Math.max(l+.28,i.gc+.42);u(rt,q,(ut,at)=>{let[St,Bt]=B(ut,at),Ht=Math.abs(ut)<.875&&at>.032&&at<.953;return[St,Ht?et:t.shoulder(Bt)+.012,Bt]},(ut,at)=>[at>.955?"trunk":"shell",Math.abs(ut)<.88&&at>.03&&at<.955?"trim":"paint","dark"])}};if(Et(!0),Et(!1),n.has("stripes"))for(let F of[-.2,.2])u(v(F-.09,F+.09,2),v(.05,.93,8),(V,tt)=>{let K=O(V*t.wf),it=ee(s-.05,K[1]-.02,tt);return[V*Rt(it),ht(it,V)+.006,it]},()=>["hood","trim","white"]);let yt=F=>Rt(F)-.035,Z=t.hw*i.roofW,J=.1,pt=c-.035,Pt=F=>t.shoulder(F)+.004,k=(F,V)=>{let tt=s-J*F*F,K=r-J*.6*F*F;return[F*ee(yt(tt),Z,V),ee(ht(s-.02,F)-.005,pt+.03*(1-F*F),V)+.025*Math.sin(V*Math.PI)*(1-F*F),ee(tt,K,V)+.02*Math.sin(V*Math.PI)]},Wt=(F,V)=>{let tt=a+J*.5*F*F,K=o+J*.4*F*F;return[F*ee(yt(tt),Z,V),ee(n.has("bed")?Pt(tt):ht(a,F)-.005,pt+.03*(1-F*F),V),ee(tt,K,V)-.02*Math.sin(V*Math.PI)]},Dt=[-1,-.93,-.6,-.3,0,.3,.6,.93,1],Lt=[0,.06,.28,.5,.72,.93,1];if(u(Dt,Lt,k,(F,V)=>Math.abs(F)<.93&&V>.06&&V<.93?["glassF","glass"]:Math.abs(F)>.93?["shell",i.open?"trim":"paint","black"]:["shell","trim","black"]),!i.open){u(Dt,Lt,Wt,(it,ft)=>Math.abs(it)<.9&&ft>.08&&ft<.93?["glassB","glass"]:["shell",Math.abs(it)>.93?"paint":"trim","black"]);let F=r-J*.6,V=o+J*.4;u([-1,-.75,-.4,0,.4,.75,1],v(0,1,8),(it,ft)=>{let bt=ee(r-J*.6*it*it,o+J*.4*it*it,ft);return[it*(Z+.012*Math.sin(ft*Math.PI)),pt+.03*(1-it*it)+.022*Math.sin(ft*Math.PI),bt]},()=>["shell","paint"]);let tt=U?.47:.62,K=M([0,.045,.16,.3,tt-.025,tt+.025,.7,.8,.92,1]);for(let it of[1,-1])u(K,[0,.07,.35,.65,.92,1],(ft,bt)=>{let B=ee(s-J,a+J*.5,ft),rt=ee(F,V,ft);return[it*(ee(yt(B),Z,bt)+.02*Math.sin(bt*Math.PI)),ee(Pt(B)-.004,pt+.022*Math.sin(ft*Math.PI),bt),ee(B,rt,bt)]},(ft,bt)=>bt>.07&&bt<.92&&ft>.045&&ft<(n.has("bed")?.96:.9)&&Math.abs(ft-tt)>.025?[it>0?"glassL":"glassR","glass"]:["shell",Math.abs(ft-tt)<.026||bt<.07?"trim":"paint",bt<.07&&n.has("chrome")?"chrome":"black"])}let vt=i.gc+.02,Gt=t.hw-.12,Ct=Math.min(Gt,t.hw-i.ww-.12);u(v(-1,1,4),v(t.zR+.18,t.zF-.2,12),(F,V)=>[F*Ct,vt,V],()=>["shell","trim","floor"]);for(let F of[-1,1])u(v(t.zR+.2,t.zF-.22,12),[0,1],(V,tt)=>[F*Ct*.98,ee(vt,t.shoulder(V)-.07,tt),V],()=>["shell","trim","floor"]);u(v(-1,1,4),[0,1],(F,V)=>[F*Ct,ee(vt,t.shoulder(s)-.04,V),s-.03],()=>["shell","trim","floor"]),u(v(-1,1,4),[0,1],(F,V)=>[F*Ct,ee(vt,t.shoulder(a)-.05,V),a+.02],()=>["shell","trim","floor"]);let N=Math.max(vt+.28,t.shoulder(0)-.42),R=ee(s,a,.52);for(let F of[-1,1])d("shell","trim","seat",F*Gt*.45,N,R+.12,.46,.16,.46),d("shell","trim","seat",F*Gt*.45,N+.32,R-.16,.44,.58,.12,.2);d("shell","trim","dark",0,t.shoulder(s)-.1,s-.32,Gt*1.75,.18,.3);{let F=[Gt*.45,t.shoulder(s)+0,s-.55],V=null;for(let tt=0;tt<=10;tt++){let K=tt/10*Math.PI*2,it=[F[0]+Math.cos(K)*.17,F[1]+Math.sin(K)*.16,F[2]+Math.sin(K)*.05];V&&m("shell","black",V,it,.014),V=it}}i.engine==="front"?(d("engine","trim","metal",0,vt+.3,_+.12,.55,.42,.6,0,2),d("engine","trim",i.id==="zenith"?"chrome":"seat",0,vt+.53,_+.12,.42,.06,.5),d("shell","trim","dark",0,vt+.25,t.zF-.34,Ct*1.6,.34,.05)):i.engine==="mid"?d("engine","trim","metal",0,vt+.32,g+.18,.6,.42,.62,0,2):d("shell","trim","dark",0,vt+.3,_,Ct*1.6,.3,.6);let G=t.wf+t.rF*.72,st=i.lights,dt=(F,V,tt,K)=>{for(let it of[-1,1]){ct(!0,it*F,it*V,tt,K,"bumperF","trim","black",.006,8,2);let ft=ee(F,V,.07),bt=ee(F,V,.93),B=K-tt;ct(!0,it*ft,it*bt,tt+B*.14,K-B*.14,"bumperF","lamp","",.011,8,2)}};if(st==="slim")dt(t.wf*.55,G,.7,.86);else if(st==="wide")dt(t.wf*.52,G,.6,.88);else if(st==="square")dt(t.wf*.7,t.wf+t.rF*.5,.6,.88);else if(st==="bar")ct(!0,-G,G,.8,.87,"bumperF","lamp","",.01,18,1),dt(t.wf*.75,G,.62,.75);else for(let F of[-1,1])for(let V of i.id==="zenith"||i.id==="orion"?[.62,.9]:[.82]){let tt=O(F*t.wf*V),K=.74,it=$(tt,K,!0,.012),ft=.085;for(let[bt,B,rt,q]of[["trim","chrome",ft*1.18,0],["lamp","",ft,.01]]){let et=h("bumperF",bt),ut=Ni[B]||[1,1,1],at=et.v([it[0],it[1],it[2]+.02+q],ut),St=-1;for(let Bt=0;Bt<=14;Bt++){let Ht=Bt/14*Math.PI*2,Ut=et.v([it[0]+Math.cos(Ht)*rt,it[1]+Math.sin(Ht)*rt,it[2]+q+.012],ut);St>=0&&et.i.push(at,St,Ut),St=Ut}}}if(!n.has("noGrille")){if(i.engine==="mid")for(let F of[-1,1])ct(!0,F*t.wf*.42,F*(t.wf+t.rF*.3),.2,.52,"bumperF","trim","black",.006);else if(i.off>1&&i.doors===4){ct(!0,-t.wf*.62,t.wf*.62,.55,.9,"bumperF","trim","black",.007,10);for(let F=-3;F<=3;F++)ct(!0,F*t.wf*.17-.018,F*t.wf*.17+.018,.57,.88,"bumperF","trim",n.has("chrome")?"chrome":"metal",.014,1,1)}else ct(!0,-t.wf*.44,t.wf*.44,.64,.86,"bumperF","trim","black",.007,8);if(n.has("chrome"))for(let F of[.64,.75,.86])ct(!0,-t.wf*.46,t.wf*.46,F-.012,F+.012,"bumperF","trim","chrome",.014,8,1)}ct(!0,-t.wf*.78,t.wf*.78,.17,.44,"bumperF","trim","black",.007,10),ct(!0,-.26,.26,.47,.6,"bumperF","trim","white",.016,2,1);let lt=t.wr+t.rR*.7;(st==="bar"||st==="slim")&&ct(!1,-lt,lt,.76,.86,(i.engine==="ev","bumperR"),"tail","",.01,18,2);for(let F of[-1,1])ct(!1,F*t.wr*(st==="wide"?.55:.8),F*lt,st==="square"?.5:.64,.88,"bumperR","tail","",.009,7,2);if(ct(!1,-.26,.26,.52,.66,"trunk","trim","white",.014,2,1),ct(!1,-t.wr*.7,t.wr*.7,.1,.27,"bumperR","trim","black",.007,8),i.engine!=="ev")for(let F of i.hp>400?[-1,1]:[1])m("bumperR","metal",[F*t.wr*.6,i.gc+.09,t.zR+.2],[F*t.wr*.6,i.gc+.09,t.zR-.035],.042);let It=t.zR,Mt=t.shoulder(It+.15),Tt=(F,V,tt)=>{d("trunk","trim","black",0,Mt+F,It+.16,V,.03,tt,-.12,4);for(let K of[-1,1])d("trunk","trim","black",K*V*.32,Mt+F/2,It+.2,.025,F,.12),d("trunk","paint","",K*V/2,Mt+F-.02,It+.16,.02,.15,tt*1.1)};if(n.has("wing")&&!n.has("roofspoiler")&&Tt(.17,t.hw*1.75,.22),n.has("bigwing")&&Tt(.3,t.hw*1.95,.32),n.has("lip")&&d("trunk","paint","",0,Mt+.03,It+.1,t.wr*1.7,.035,.16,-.25,3),n.has("roofspoiler")&&d("shell","paint","",0,c-.045,o-.1,Z*1.85,.035,.28,.08,3),n.has("splitter")&&u(v(-1,1,12),[0,1],(F,V)=>{let tt=O(F*(t.wf+t.rF*.6));return[tt[0]+tt[2]*(V*.1-.05),i.gc+.015,tt[1]+tt[3]*(V*.1-.05)]},()=>["bumperF","trim","black"]),n.has("scoop")&&(d("hood","paint","",0,ht(s+.45,0)+.03,s+.45,.5,.07,.42,.06,2),d("hood","trim","black",0,ht(s+.66,0)+.028,s+.665,.42,.045,.01)),n.has("roofscoop")&&(d("shell","paint","",0,c+.03,r-.22,.34,.08,.36),d("shell","trim","black",0,c+.03,r-.035,.28,.05,.01)),n.has("intake"))for(let F of[-1,1]){let V=Math.max(C-.12,g+p+.12);d("shell","trim","black",F*(t.halfW(V)+0),ee(i.gc,t.shoulder(V),.62),V,.05,.2,.3,.25)}if(n.has("flaps"))for(let F of[-1,1])for(let V of[_,g])d("shell","trim","seat",F*(t.hw-i.ww/2-.02),l*.62,V-p-.05,i.ww+.04,l*.75,.015);if(n.has("lamps"))for(let F of[-.45,-.16,.16,.45]){let V=$(O(F),.92,!0,.05);d("bumperF","trim","black",F,V[1]+.03,V[2],.21,.2,.07),d("bumperF","lamp","",F,V[1]+.03,V[2]+.04,.16,.15,.012)}if(n.has("rack")){for(let F of[-1,1])m("shell","black",[F*Z*.92,c+.05,r-.15],[F*Z*.92,c+.05,o+.05],.022);for(let F=0;F<4;F++){let V=ee(r-.25,o+.15,F/3);m("shell","black",[-Z*.92,c+.05,V],[Z*.92,c+.05,V],.016)}}if(n.has("lightbar")){d("shell","trim","black",0,c+.06,r-.08,Z*1.6,.11,.08);for(let F=-2;F<=2;F++)d("shell","lamp","",F*Z*.3,c+.06,r-.035,Z*.24,.075,.012)}if(n.has("cage"))for(let F of[-1,1])m("shell","metal",[F*Z*.86,c-.09,R-.3],[F*Ct*.9,vt+.1,R-.36],.022),m("shell","metal",[F*Z*.86,c-.09,R-.3],[-F*Ct*.8,vt+.2,R-.36],.018);if(n.has("hoops"))for(let F of[-1,1]){let V=F*Gt*.45,tt=R-.3,K=t.shoulder(tt),it=null;for(let ft=0;ft<=8;ft++){let bt=ft/8*Math.PI,B=[V+Math.cos(bt)*.17,K-.04+Math.sin(bt)*.24,tt];it&&m("shell","chrome",it,B,.02),it=B}}if(n.has("bullbar")){let F=t.zF+.06;for(let V of[-1,1])m("bumperF","dark",[V*.42,i.gc,F-.1],[V*.38,t.shoulder(t.zF)-.08,F],.032);for(let V of[.35,.75])m("bumperF","dark",[-.62,ee(i.gc,t.shoulder(t.zF),V),F],[.62,ee(i.gc,t.shoulder(t.zF),V),F],.028)}let Qt=(F,V,tt,K,it)=>{let ft=l*.92,bt=h(F,"trim");for(let[B,rt,q,et]of[[ft,ft*.6,"black",.12],[ft*.6,0,"metal",.07]]){let ut=[];for(let at=0;at<=16;at++){let St=at/16*Math.PI*2;for(let[Bt,Ht]of[[B,-et],[B,et],[rt,et]]){let Ut=Math.cos(St)*Bt,te=Math.sin(St)*Bt;ut.push(bt.v(it==="y"?[V+Ut,tt+Ht,K+te]:[V+Ut,tt+te,K-Ht],Ni[q]))}}for(let at=0;at<16;at++)for(let St=0;St<2;St++){let Bt=ut[at*3+St],Ht=ut[at*3+3+St],Ut=ut[at*3+4+St],te=ut[at*3+1+St];bt.i.push(Bt,Ht,Ut,Bt,Ut,te)}}};if(n.has("spareback")&&Qt("trunk",0,t.shoulder(It)-.18,It-.13,"z"),n.has("spare")&&Qt("shell",0,t.shoulder(It)+.05,ee(a,It,.55),"y"),n.has("livery"))for(let F of[1,-1])for(let[V,tt,K]of[[.36,.44,"white"],[.47,.52,"black"]])u(z.filter(it=>it<=I-A&&it>=C+A),[V,tt],(it,ft)=>[F*(t.halfW(it)+x(ft+(it-I)*.05,it,!0)+.006),ee(y(it),t.shoulder(it),ft+(it-I)*.05),it],()=>[F>0?"doorL":"doorR","trim",K]);let gt=[];for(let F in e)for(let V in e[F]){let tt=e[F][V],K=new ue;K.setAttribute("position",new Kt(tt.p,3)),V==="trim"&&K.setAttribute("color",new Kt(tt.c,3)),V==="glass"&&K.setAttribute("uv",new Kt(tt.uv,2)),K.setIndex(tt.i),K.computeVertexNormals(),gt.push({part:F,mat:V,geo:K})}return gt}function ru(i){let t={};for(let{mat:n,geo:s}of i)(t[n]||(t[n]=[])).push(s);let e=[];for(let n in t){let s=t[n],r=0,o=0;for(let d of s)r+=d.attributes.position.count,o+=d.index.count;let a=Object.keys(s[0].attributes),c=new ue;for(let d of a){let m=s[0].attributes[d].itemSize,p=new Float32Array(r*m),_=0;for(let g of s)p.set(g.attributes[d].array,_),_+=g.attributes[d].array.length;c.setAttribute(d,new se(p,m))}let l=new Uint32Array(o),h=0,u=0;for(let d of s){let m=d.index.array;for(let p=0;p<m.length;p++)l[h+p]=m[p]+u;h+=m.length,u+=d.attributes.position.count}c.setIndex(new se(l,1)),e.push({mat:n,geo:c})}return e}function ou(i){let t=i.wr,e=i.ww,n=i.off>1,s=t*(n?.6:.72),r=[],o=[],a=[],c=(M,v,w,A)=>(r.push(M,v,w),o.push(...A),r.length/3-1),l=[.028,.028,.03],h=i.id==="shin"||i.id==="swift"||n?Ni.bronze:["draco","dune"].includes(i.id)?Ni.white:[.55,.57,.6],u=[.06,.06,.065],d=28,m=[[-e*.44,s,l],[-e/2,t*.9,l],[-e*.4,t*.985,l],[-e*.2,t,l],[e*.2,t,l],[e*.4,t*.985,l],[e/2,t*.9,l],[e*.44,s,l],[e*.45,s*1,h],[e*.42,s*.93,h],[e*.1,s*.9,u],[-e*.35,s*.9,u],[-e*.35,.02,u]],p=m.map(([M,v,w])=>Array.from({length:d+1},(A,E)=>{let b=E/d*Math.PI*2,I=n&&v>t*.97&&E%2?.965:1;return c(M,Math.cos(b)*v*I,Math.sin(b)*v*I,w)}));for(let M=0;M<m.length-1;M++)for(let v=0;v<d;v++)a.push(p[M][v],p[M][v+1],p[M+1][v+1],p[M][v],p[M+1][v+1],p[M+1][v]);let _=i.spokes;for(let M=0;M<_;M++){let v=M/_*Math.PI*2,w=_>7?.09:.16,A=e*.3,E=e*.4,b=(T,C,D)=>c(D,Math.cos(T)*C,Math.sin(T)*C,h),I=[b(v-w*2,s*.2,A),b(v+w*2,s*.2,A),b(v+w,s*.95,E),b(v-w,s*.95,E)],U=[b(v-w*2,s*.2,A-.04),b(v+w*2,s*.2,A-.04),b(v+w,s*.95,E-.05),b(v-w,s*.95,E-.05)];a.push(I[0],I[1],I[2],I[0],I[2],I[3],I[0],I[3],U[3],I[0],U[3],U[0],I[1],U[1],U[2],I[1],U[2],I[2])}let g=c(e*.36,0,0,h),f=-1;for(let M=0;M<=12;M++){let v=M/12*Math.PI*2,w=c(e*.32,Math.cos(v)*s*.24,Math.sin(v)*s*.24,h);f>=0&&a.push(g,f,w),f=w}let y=[.3,.3,.32],S=c(e*.05,0,0,y);f=-1;for(let M=0;M<=20;M++){let v=M/20*Math.PI*2,w=c(e*.05,Math.cos(v)*s*.74,Math.sin(v)*s*.74,y);f>=0&&a.push(S,f,w),f=w}let x=new ue;return x.setAttribute("position",new Kt(r,3)),x.setAttribute("color",new Kt(o,3)),x.setIndex(a),x.computeVertexNormals(),x}function au(i){let t=nr(i),e=(r,o)=>`${((t.zF-r)*100).toFixed(0)},${((2.1-o)*100).toFixed(0)}`,n=[];for(let r=0;r<=40;r++){let o=ee(t.zF,t.zR,r/40);n.push(e(o,t.top(o)))}for(let r of[t.zAR,t.zAF]){n.push(e(r-i.wr*1.1,i.gc+.05));for(let o=0;o<=8;o++){let a=Math.PI*(1-o/8);n.push(e(r+Math.cos(a)*i.wr*1.1,i.wr+Math.sin(a)*i.wr*1.1))}n.push(e(r+i.wr*1.1,i.gc+.05))}let s=r=>`<circle cx="${((t.zF-r)*100).toFixed(0)}" cy="${((2.1-i.wr)*100).toFixed(0)}" r="${(i.wr*92).toFixed(0)}"/>`;return`<svg viewBox="-10 0 580 215" aria-hidden="true"><polygon points="${n.join(" ")}"/>${s(t.zAF)}${s(t.zAR)}</svg>`}var $c={},cu=(i,t,e)=>Math.hypot(i[t*3]-i[e*3],i[t*3+1]-i[e*3+1],i[t*3+2]-i[e*3+2]),Tx=new Y,Ax=new ce,Rx=new fn,Cx=new ce,De={},lu=[];function hu(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.strokeStyle="rgba(255,255,255,.85)";let n=7,s=()=>(n=n*16807%2147483647)/2147483647,r=i===1?1:4;for(let a=0;a<r;a++){let c=60+s()*136,l=60+s()*136,h=i===1?9:14,u=i===1?70:120;for(let d=0;d<h;d++){let m=d/h*6.28+s()*.3,p=c,_=l;e.lineWidth=1.6,e.beginPath(),e.moveTo(p,_);for(let g=0;g<5;g++)m+=(s()-.5)*.6,p+=Math.cos(m)*u/5,_+=Math.sin(m)*u/5,e.lineTo(p,_);e.stroke()}for(let d=1;d<(i===1?3:6);d++)e.lineWidth=.8,e.beginPath(),e.arc(c,l,d*11+s()*5,s()*3,3+s()*3),e.stroke()}return new Yn(t)}function Jc(i){De.trim=new Xe({vertexColors:!0,roughness:.55,metalness:.25,side:de}),De.wheel=new Xe({vertexColors:!0,roughness:.6,metalness:.3,side:de}),De.glass=new Xe({color:791832,roughness:.06,metalness:.35,transparent:!0,opacity:.62,side:de,depthWrite:!1}),De.lamp=new Xe({color:16054002,emissive:16774104,emissiveIntensity:.55,roughness:.2,side:de}),De.tail=new Xe({color:10685714,emissive:13635600,emissiveIntensity:.35,roughness:.3,side:de}),lu=[hu(1),hu(2)],De.crack=lu.map((t,e)=>new Xe({color:e?10465460:1713448,map:null,emissive:16777215,emissiveMap:t,emissiveIntensity:.55,transparent:!0,opacity:e?.8:.68,roughness:.25,side:de,depthWrite:!1})),De.hi=i}var uu={},fu=i=>uu[i+De.hi]||(uu[i+De.hi]=De.hi?new to({color:i,roughness:.42,metalness:.35,clearcoat:1,clearcoatRoughness:.08,side:de}):new Xe({color:i,roughness:.3,metalness:.3,side:de}));function kg(i){let t=i.spec.id;if($c[t])return $c[t];let e=su(i.spec),n=ou(i.spec),s=i.soft.T,r=6;for(let o of e){let a=Math.max(0,bn.indexOf(o.part)),c=s.groups[a],l=o.geo.attributes.position.array,h=l.length/3,u=new Uint8Array(h*r),d=new Float32Array(h*r);o.g=a;for(let m=0;m<h;m++){let p=c.map(y=>[Math.hypot(s.rest[y*3]-l[m*3],s.rest[y*3+1]-l[m*3+1],s.rest[y*3+2]-l[m*3+2]),y]).sort((y,S)=>y[0]-S[0]).slice(0,r),_=p[p.length-1][0]*1.02,g=0,f=p.map(([y])=>{let S=(_-y)/(y*y+.0025);return g+=S,S});for(let y=0;y<p.length;y++)u[m*r+y]=p[y][1],d[m*r+y]=f[y]/g}o.I=u,o.W=d,o.rest=l}return $c[t]={list:e,wheel:n,merged:ru(e)}}var Fi=class{constructor(t,e,n,s=!0){this.scene=t,this.v=e,this.color=n||e.color||e.spec.color,this.root=new Qe,this.body=new Qe,this.root.add(this.body),t.add(this.root),this.t=kg(e),this.debris=[],this.ver=-1,this.dver=-1,this.fullOn=!1,this.wheels=e.wheels.map(r=>{let o=new Qe,a=new le(this.t.wheel,De.wheel);return a.castShadow=!0,o.add(a),o.userData.m=a,r.x<0&&(a.scale.x=-1),this.root.add(o),o}),this.tail=De.tail.clone(),s?this.makeFull():this.makeLite()}mat(t){return t==="paint"?fu(this.color):t==="tail"?this.tail:De[t]}makeLite(){this.lite=this.t.merged.map(({mat:t,geo:e})=>{let n=new le(e,this.mat(t));return n.castShadow=t==="paint",n.receiveShadow=!1,t==="glass"&&(n.renderOrder=2),n.userData.k=t,this.body.add(n),n})}makeFull(){var t,e;if(!this.fullOn){if(this.fullOn=!0,this.lite){for(let n of this.lite)this.body.remove(n);this.lite=null}this.parts={};for(let n of this.t.list){let s=new ue;s.setAttribute("position",new se(n.rest.slice(),3)),s.setAttribute("normal",n.geo.attributes.normal.clone());for(let o of["color","uv"])n.geo.attributes[o]&&s.setAttribute(o,n.geo.attributes[o]);s.setIndex(n.geo.index);let r=new le(s,this.mat(n.mat));r.castShadow=n.mat==="paint",r.receiveShadow=De.hi&&n.mat!=="glass",r.frustumCulled=!1,r.userData={g:n,k:n.mat},n.mat==="glass"&&(r.renderOrder=2),((t=this.parts)[e=n.part]||(t[e]=new Qe)).add(r)}for(let n in this.parts)this.parts[n].matrixAutoUpdate=!1,this.body.add(this.parts[n]);this.ver=-1}}setColor(t){this.color=t,this.root.traverse(e=>{e.userData?.k==="paint"&&(e.material=fu(t))})}deform(){var u;let t=this.v,e=t.soft,n=e.T,s=n.n,r=this.L||(this.L=new Float64Array(s*3)),o=this.D||(this.D=new Float32Array(s*3)),a=this.P||(this.P=new Float64Array(s*3).fill(99)),c=t.R,l=e.x;this.gq||(this.gq=bn.map(()=>[0,0,0,1]));for(let d=0;d<s*3;d+=3){let m=l[d]-t.pos[0],p=l[d+1]-t.pos[1],_=l[d+2]-t.pos[2];r[d]=c[0]*m+c[3]*p+c[6]*_+t.com[0],r[d+1]=c[1]*m+c[4]*p+c[7]*_+t.com[1],r[d+2]=c[2]*m+c[5]*p+c[8]*_+t.com[2]}let h=[];for(let d=0;d<10;d++){let m=n.groups[d],p=0;for(let y of m){let S=y*3;p=Math.max(p,Math.abs(r[S]-a[S]),Math.abs(r[S+1]-a[S+1]),Math.abs(r[S+2]-a[S+2]))}if(p<.0025){h.push(null);continue}let _=e.frozen[d]?m:m.filter(y=>e.deg[y]>2),g=fo(_.length>3?_:m,n.m,n.rest,r,this.gq[d],d?6:0,{});d||(g.R=[1,0,0,0,1,0,0,0,1],g.c=[0,0,0],g.r=[0,0,0]);let f=g.R;for(let y of m){let S=y*3,x=n.rest[S]-g.r[0],M=n.rest[S+1]-g.r[1],v=n.rest[S+2]-g.r[2];o[S]=r[S]-(f[0]*x+f[1]*M+f[2]*v+g.c[0]),o[S+1]=r[S+1]-(f[3]*x+f[4]*M+f[5]*v+g.c[1]),o[S+2]=r[S+2]-(f[6]*x+f[7]*M+f[8]*v+g.c[2]),a[S]=r[S],a[S+1]=r[S+1],a[S+2]=r[S+2]}for(let y of m){let S=y*3,x=Math.hypot(o[S],o[S+1],o[S+2]),M=(u=n.nbr||(n.nbr=[]))[y]||(u[y]=m.filter(U=>U!==y).sort((U,T)=>cu(n.rest,U,y)-cu(n.rest,T,y)).slice(0,5)),v=0,w=0,A=0,E=0;for(let U of M)(e.deg[U]>2||e.frozen[d])&&(v+=o[U*3],w+=o[U*3+1],A+=o[U*3+2],E++);if(!E)continue;v/=E,w/=E,A/=E;let b=Math.hypot(o[S]-v,o[S+1]-w,o[S+2]-A),I=.45;if(!e.frozen[d]&&e.deg[y]<=2)o[S]=v,o[S+1]=w,o[S+2]=A;else if(b>I){let U=I/b;o[S]=v+(o[S]-v)*U,o[S+1]=w+(o[S+1]-w)*U,o[S+2]=A+(o[S+2]-A)*U}}h.push(g)}for(let d in this.parts)for(let m of this.parts[d].children){let p=m.userData.g,_=h[p.g];if(!_)continue;let g=m.geometry.attributes.position.array,{I:f,W:y,rest:S}=p,x=S.length/3,M=_.R;for(let v=0;v<x;v++){let w=0,A=0,E=0;for(let H=v*6;H<v*6+6;H++){let $=y[H],ot=f[H]*3;w+=$*o[ot],A+=$*o[ot+1],E+=$*o[ot+2]}let b=v*3,I=S[b],U=S[b+1],T=S[b+2],C=I-_.r[0],D=U-_.r[1],P=T-_.r[2],z=Math.abs(w)+Math.abs(A)+Math.abs(E),O=z>.05?Math.min(.022,(z-.05)*.07)*Math.sin(I*23+U*17)*Math.cos(T*21+U*13):0;g[b]=M[0]*C+M[1]*D+M[2]*P+_.c[0]+w+O,g[b+1]=M[3]*C+M[4]*D+M[5]*P+_.c[1]+A+O,g[b+2]=M[6]*C+M[7]*D+M[8]*P+_.c[2]+E}(e.broken||t.panels[d]?.state===2)&&this.tear(m,g,S),m.geometry.attributes.position.needsUpdate=!0,m.geometry.computeVertexNormals()}}tear(t,e,n){let s=t.geometry.index.array,r=s.length,o=t.userData.own;for(let a=0;a<r;a+=3){let c=s[a],l=s[a+1],h=s[a+2];if(c===l)continue;let u=!1;for(let[m,p]of[[c,l],[l,h],[h,c]]){let _=e[m*3]-e[p*3],g=e[m*3+1]-e[p*3+1],f=e[m*3+2]-e[p*3+2],y=_*_+g*g+f*f;if(y<.02)continue;let S=n[m*3]-n[p*3],x=n[m*3+1]-n[p*3+1],M=n[m*3+2]-n[p*3+2];if(y>6*(S*S+x*x+M*M)+.012){u=!0;break}}if(!u)continue;o||(t.userData.src=t.geometry.index,t.geometry.setIndex(t.geometry.index.clone()),o=t.userData.own=!0);let d=t.geometry.index.array;d[a]=d[a+1]=d[a+2]=c,t.geometry.index.needsUpdate=!0}}dropWheel(t,e){let n=this.v,s=n.wheels[e],r=n.toWorld(s.x+Math.sign(s.x)*.15,n.spec.wr,s.z,[0,0,0]),o=new Qe,a=new le(this.t.wheel,De.wheel);a.castShadow=!0,o.add(a);let c=n.R,l=Math.sign(s.x)*2.5,h=new ir(r,[...n.q],[n.v[0]+c[0]*l,n.v[1]+1.5,n.v[2]+c[6]*l],[n.w[0]+c[0]*s.omega*.5,n.w[1],n.w[2]+c[6]*s.omega*.5],[n.spec.ww/2,n.spec.wr*.75,n.spec.wr*.75],20,"wheel");t.debris.push(h),this.scene.add(o),this.debris.push({d:h,g:o}),this.wheels[e].visible=!1}restore(t){for(let e of this.debris){this.scene.remove(e.g);let n=t?t.debris.indexOf(e.d):-1;n>=0&&t.debris.splice(n,1)}this.debris.length=0;for(let e of this.wheels)e.visible=!0;if(this.P?.fill(99),this.gq=null,this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.userData.own&&(n.geometry.setIndex(n.userData.src),n.userData.own=!1);this.dver=-1}onEvent(t,e){t.type==="panel"?this.makeFull():t.type==="wheel"&&this.dropWheel(e,t.i)}update(t){let e=this.v,n=this.root;if(n.position.set(e.pos[0],e.pos[1],e.pos[2]),n.quaternion.set(e.q[0],e.q[1],e.q[2],e.q[3]),this.body.position.set(-e.com[0],-e.com[1],-e.com[2]),!this.fullOn&&!e.rail&&(e.soft.plastic>0||e.contactsN>0)&&this.makeFull(),this.fullOn&&(!e.rail&&!(e.sleep&&this.slept)?(this.deform(),this.slept=e.sleep):e.rail&&this.P?.[0]!==99&&this.wasSoft&&(e.sync(),this.deform()),this.wasSoft=!e.rail,this.dver!==e.damageVersion)){this.dver=e.damageVersion;for(let s in e.glass){let r=this.parts[s];if(!r)continue;let o=e.glass[s].state;r.visible=o<3;for(let a of r.children)a.material=o===0?De.glass:De.crack[Math.min(1,o-1)]}}e.wheels.forEach((s,r)=>{let o=this.wheels[r];if(!s.attached){o.visible=!1;return}o.position.set(s.x+s.shift[0]-e.com[0],e.spec.wr+s.comp-e.com[1],s.z+s.shift[2]-e.com[2]),o.rotation.set(0,s.steer,s.camber,"YXZ"),o.userData.m.rotation.x=s.spin}),this.tail.emissiveIntensity=e.input.brake>.05&&!e.reverse||e.input.hand||e.rail&&e.braking?1.6:.35;for(let s of this.debris)s.g.position.set(...s.d.pos),s.g.quaternion.set(...s.d.q)}dispose(t){if(this.restore(t),this.scene.remove(this.root),this.parts)for(let e in this.parts)for(let n of this.parts[e].children)n.geometry.dispose();this.tail.dispose()}};var di=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Yn(s);return r.colorSpace=Ce,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Ys),r},As=(i,t,e,n,s,r=2)=>{for(let o=0;o<n;o++){let a=Math.random()<.5?0:255;i.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*r,1+Math.random()*r)}},Kc={},Oi=(i,t)=>Kc[i]||(Kc[i]=t()),Hg=()=>Oi("asp",()=>di(512,512,(i,t,e)=>{i.fillStyle="#6d6f73",i.fillRect(0,0,t,e),As(i,t,e,9e3,.16),i.strokeStyle="rgba(30,30,32,.35)";for(let n=0;n<5;n++){i.lineWidth=1.5,i.beginPath();let s=Math.random()*t,r=Math.random()*e;i.moveTo(s,r);for(let o=0;o<9;o++)i.lineTo(s+=Math.random()*50-25,r+=Math.random()*50-12);i.stroke()}},!0)),Qc=()=>Oi("det",()=>di(256,256,(i,t,e)=>{i.fillStyle="#d9d9d9",i.fillRect(0,0,t,e),As(i,t,e,5e3,.22,3)},!0)),Vg=()=>Oi("bar",()=>di(256,64,(i,t,e)=>{i.fillStyle="#e9e7e1",i.fillRect(0,0,t,e),i.fillStyle="#d8322b",i.fillRect(0,0,t/2,e),As(i,t,e,900,.1),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,e-8,t,8)},!0)),Gg=()=>Oi("wall",()=>di(256,256,(i,t,e)=>{i.fillStyle="#c9c6bd",i.fillRect(0,0,t,e),As(i,t,e,2500,.12),i.strokeStyle="rgba(0,0,0,.25)",i.strokeRect(0,0,t,e),i.fillStyle="#e8b51f";for(let n=-2;n<6;n++)i.beginPath(),i.moveTo(n*64,e),i.lineTo(n*64+32,e),i.lineTo(n*64+72,e-40),i.lineTo(n*64+40,e-40),i.fill()},!0)),Wg=()=>Oi("cont",()=>di(128,64,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)i.fillStyle=n%2?"rgba(0,0,0,.2)":"rgba(255,255,255,.25)",i.fillRect(n*8,0,4,e);i.fillStyle="rgba(0,0,0,.3)",i.fillRect(0,0,t,3),i.fillRect(0,e-3,t,3)},!0)),Xg=()=>Oi("fen",()=>di(128,128,(i,t,e)=>{for(let n=0;n<5;n++)i.fillStyle=n%2?"#7d5a3b":"#8d6946",i.fillRect(0,n*26,t,24),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,n*26+23,t,3);As(i,t,e,700,.15)},!0)),qg=()=>Oi("win",()=>di(256,256,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),As(i,t,e,1500,.06);for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=n*64+14,o=s*64+14;i.fillStyle="#2b3a44",i.fillRect(r,o,36,38),i.fillStyle=["#54707e","#3d5460","#e7c98a","#48616d"][(n*3+s*5)%4],i.fillRect(r+2,o+2,15,34),i.fillRect(r+19,o+2,15,34),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(r-3,o+38,42,4)}},!0));function jc(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=new kt;for(let h of i){c.set(h.color||"#ffffff");let u=[h.hx,h.hy,h.hz];for(let d=0;d<3;d++)for(let m of[-1,1]){if(d===1&&m<0)continue;let p=d===0?2:0,_=d===1?2:1,g=n.length/3;for(let[y,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let x=[0,0,0],M=[0,0,0];x[d]=m*u[d],x[p]=y*u[p],x[_]=S*u[_],M[d]=m,n.push(h.x+x[0]*h.c+x[2]*h.s,h.y+x[1],h.z-x[0]*h.s+x[2]*h.c),s.push(M[0]*h.c+M[2]*h.s,M[1],-M[0]*h.s+M[2]*h.c);let v=d===1&&h.kind==="building";r.push(v?.02:(y+1)*u[p]/t,v?.02:(S+1)*u[_]/e),o.push(c.r,c.g,c.b)}d===0==m>0?a.push(g,g+2,g+1,g,g+3,g+2):a.push(g,g+1,g+2,g,g+2,g+3)}}let l=new ue;return l.setAttribute("position",new Kt(n,3)),l.setAttribute("normal",new Kt(s,3)),l.setAttribute("uv",new Kt(r,2)),l.setAttribute("color",new Kt(o,3)),l.setIndex(a),l}var _o=(i,t)=>{let e=[],n=[],s=[];for(let[o,a,c,l,h=0,u=t]of i){let d=Math.cos(h),m=Math.sin(h),p=e.length/3;for(let[_,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let f=_*c/2,y=g*l/2;e.push(o+f*d+y*m,u,a-f*m+y*d),n.push((_+1)/2,(g+1)/2)}s.push(p,p+2,p+1,p,p+3,p+2)}let r=new ue;return r.setAttribute("position",new Kt(e,3)),r.setAttribute("uv",new Kt(n,2)),r.setIndex(s),r.computeVertexNormals(),r},vo={polygon:{sky:["#3f7fb5","#a9cbdc","#f1dfc3"],sun:"#fff0d6",dir:[.55,.62,.45],amb:"#c5d8e4",gnd:"#8b8478",fog:[220,760]},mountain:{sky:["#2f6fae","#9cc6e0","#e4ecea"],sun:"#fff6e6",dir:[-.5,.65,.55],amb:"#cfe0ec",gnd:"#7d7f6a",fog:[260,900]},city:{sky:["#5a83ad","#d9c6b4","#f3cfa0"],sun:"#ffdfb0",dir:[.62,.5,-.35],amb:"#c6cfe0",gnd:"#8f8578",fog:[180,620]},route:{sky:["#5c8cab","#c4d3cf","#ece3c8"],sun:"#ffefcf",dir:[.45,.6,-.5],amb:"#cbd8d2",gnd:"#75704f",fog:[200,720]}};function tl(i){let t=new Qr(1500,24,14),e=i.sky.map(a=>new kt(a)),n=t.attributes.position,s=new Float32Array(n.count*3),r=new kt;for(let a=0;a<n.count;a++){let c=Math.max(0,n.getY(a)/1500);c<.18?r.lerpColors(e[2],e[1],c/.18):r.lerpColors(e[1],e[0],Math.min(1,(c-.18)/.6)),s.set([r.r,r.g,r.b],a*3)}t.setAttribute("color",new se(s,3));let o=new le(t,new tn({vertexColors:!0,side:ze,fog:!1,depthWrite:!1}));return o.renderOrder=-10,o.frustumCulled=!1,o}function du(i,t,e){var S;let n=new Qe,s=vo[i.id],r=x=>new Xe({roughness:.92,metalness:0,...x});t.add(n);let o=(x,M,v=!0,w=!1)=>{let A=new le(x,M);return A.receiveShadow=v,A.castShadow=w,n.add(A),A},a=(x,M=0)=>({polygonOffset:!0,polygonOffsetFactor:-1-M,polygonOffsetUnits:-2-M*2});n.add(tl(s));{let x=[],M=[],v=[],E=new kt(s.sky[2]).lerp(new kt(s.sky[1]),.6),b=E.clone().lerp(new kt("#5c7076"),.4);for(let T=0;T<=90;T++){let C=T/90*Math.PI*2,D=50+46*Math.abs(Math.sin(C*3.5+1))+30*Math.abs(Math.sin(C*9))+10*Math.sin(C*23);if(x.push(Math.sin(C)*1100,-30,Math.cos(C)*1100,Math.sin(C)*1100,D,Math.cos(C)*1100),v.push(E.r,E.g,E.b,b.r,b.g,b.b),T<90){let P=T*2;M.push(P,P+1,P+2,P+1,P+3,P+2)}}let I=new ue;I.setAttribute("position",new Kt(x,3)),I.setAttribute("color",new Kt(v,3)),I.setIndex(M);let U=o(I,new tn({vertexColors:!0,side:de,fog:!1}),!1);U.renderOrder=-9}if(i.grid)Yg(i,o,r);else{let x=Hg(),M=new cn(1600,1600);M.rotateX(-Math.PI/2);let v=M.attributes.uv;for(let w=0;w<v.count;w++)v.setXY(w,v.getX(w)*160,v.getY(w)*160);o(M,r({map:x,color:i.id==="city"?"#8b8d92":"#b4b2ac"}))}let c={};for(let x of i.boxes)(c[S=x.kind]||(c[S]=[])).push(x);let l={barrier:[Vg,4,1.1],crashwall:[Gg,3,3.2],container:[Wg,3,2.6],fence:[Xg,3,3.4],building:[qg,12.8,12.8]};for(let x in c){let[M,v,w]=l[x];o(jc(c[x],v,w),r({map:M(),vertexColors:!0,roughness:x==="building"?.8:.85}),!0,!0)}let h=(x,M,v,w,A=!0)=>{if(!v.length)return;let E=new Jr(x,M,v.length),b=new ce,I=new fn;return v.forEach((U,T)=>{let[C,D,P=0]=w(U,T);I.setFromAxisAngle(new Y(0,1,0),P),b.compose(new Y(...C),I,new Y(...D)),E.setMatrixAt(T,b)}),E.castShadow=A,E.receiveShadow=!0,E.frustumCulled=!1,n.add(E),E},u=i.cyls.filter(x=>x.kind==="pole"||x.kind==="testpole"),d=i.cyls.filter(x=>x.kind==="lamp"),m=i.cyls.filter(x=>x.kind==="tree"),p=new gs(1,1,1,12);h(p,r({color:"#d8322b",roughness:.5}),u,x=>[[x.x,x.h/2,x.z],[x.r,x.h,x.r]]),h(p,r({color:"#f1efe9"}),u.flatMap(x=>[.3,.6].map(M=>({...x,t:M}))),x=>[[x.x,x.h*x.t,x.z],[x.r*1.02,x.h*.13,x.r*1.02]]),h(p,r({color:"#3b4247",roughness:.5,metalness:.5}),d,x=>[[x.x,x.y0+x.h/2,x.z],[x.r,x.h,x.r]]),h(new Pi(1,1,1),r({color:"#fff2cf",emissive:"#ffe2a0",emissiveIntensity:.35}),d,x=>[[x.x,x.y0+x.h,x.z],[.9,.14,.34]]),h(new gs(.7,1,1,7),r({color:"#5b4330"}),m,x=>[[x.x,x.y0+x.h*.3,x.z],[x.r,x.h*.6,x.r]]);let _=i.id==="city",g=_?new Js(1,1):new xs(1,1,8);for(let[x,M,v,w]of _?[[.72,.3,.28,"#5d7f3c"]]:[[.45,.3,.55,"#2f5237"],[.68,.23,.45,"#38603d"],[.88,.15,.34,"#446f45"]]){let A=h(g,r({color:"#ffffff",flatShading:!0}),m,(E,b)=>[[E.x,E.y0+E.h*x,E.z],[E.h*M,E.h*v,E.h*M],b]);if(A){let E=new kt;m.forEach((b,I)=>A.setColorAt(I,E.set(w).offsetHSL((I*37%10-5)*.004,0,(I*13%10-5)*.008)))}}h(new Js(1.04,1),r({color:"#8c8578",flatShading:!0}),i.spheres,(x,M)=>[[x.x,x.y,x.z],[x.r,x.r,x.r],M*1.7]);for(let x of i.ramps){let M=Math.cos(x.yaw),v=Math.sin(x.yaw),w=(O,H,$)=>[x.x+O*M+H*v,$,x.z-O*v+H*M],A=x.l+x.back,E=x.w/2,b=w(-E,0,0),I=w(E,0,0),U=w(E,A,0),T=w(-E,A,0),C=w(-(E-x.side),x.l,x.h),D=w(E-x.side,x.l,x.h),P=(O,H)=>{let $=new ue;$.setAttribute("position",new Kt(O.flat(),3)),$.computeVertexNormals(),o($,r({color:H,side:de,roughness:.75}),!0,!0)};P([b,I,D,b,D,C],"#1f9a93"),P([T,U,D,T,D,C],"#146d69"),P([b,C,T,I,U,D],"#e9e7e1");let z=[.2,.42,.64,.86].map(O=>{let H=x.h*O,$=(E-x.side)*.55,ot=x.l*O,ct=ot+x.l*.09;return[w(-$,ot,H+.015),w(0,ct,x.h*(O+.09)+.015),w(0,ct+x.l*.05,x.h*(O+.14)+.015),w(-$,ot+x.l*.05,x.h*(O+.05)+.015),w($,ot,H+.015),w($,ot+x.l*.05,x.h*(O+.05)+.015)]}).flatMap(([O,H,$,ot,ct,Rt])=>[O,H,$,O,$,ot,ct,$,H,ct,Rt,$]);P(z,"#f4f2ec")}for(let x of i.bumps){let v=Math.round(x.l/.25),w=new cn(x.w,x.l,8,v);w.rotateX(-Math.PI/2),w.translate(x.x,0,x.z+x.l/2);let A=w.attributes.position;for(let E=0;E<A.count;E++)A.setY(E,i.height(A.getX(E),A.getZ(E))+.006);w.computeVertexNormals(),o(w,r({color:"#c9a53b"}))}if(i.slick){let x=i.slick,M=r({color:"#87b9c4",roughness:.12,metalness:.2,...a(0)});o(_o([[(x.x0+x.x1)/2,(x.z0+x.z1)/2,x.x1-x.x0,x.z1-x.z0]],.012),M);let v=new ms(i.pad.r,48);v.rotateX(-Math.PI/2),v.translate(i.pad.x,.012,i.pad.z),o(v,M)}let f=r({color:"#efeee9",...a(0,1)}),y=r({color:"#e8b51f",...a(0,1)});if(i.id==="polygon"){let x=[];for(let M of[-127,-113,-102,-88])x.push([M,50,.25,190]);for(let M=-7;M<=7;M++)M&&x.push([0,M*40,560,.12]);for(let M=-190;M<200;M+=12)x.push([-14,M,.2,6],[14,M,.2,6]);o(_o(x,.014),f);for(let[M,v,w]of[[0,-90,13.5],[0,-90,34]]){let A=new Ks(w-.3,w,72);A.rotateX(-Math.PI/2),A.translate(M,.016,v),o(A,y)}}if(i.id==="city"){let x=i.blocks.map(b=>({x:b.x,y:.07,z:b.z,hx:i.block,hy:.07,hz:i.block,c:1,s:0,color:b.type==="park"?"#7f9d5c":b.type==="parking"?"#8c8d90":b.type==="plaza"?"#c9b48e":"#bdb8ae"})),M=jc(x,3,3);o(M,r({map:Qc(),vertexColors:!0}));let v=[],w=i.traffic.nodes;for(let b of w)for(let I=0;I<5;I++)for(let U=0;U<9;U++){let T=w[I]+12+U*7;v.push([b,T+1.5,.16,3],[T+1.5,b,3,.16])}for(let b of w)for(let I of w)for(let U of[-1,1])for(let T=-3;T<=3;T++)Math.abs(I+U*10)<208&&v.push([b+T*2,I+U*10.2,.8,2.6]),Math.abs(b+U*10)<208&&v.push([b+U*10.2,I+T*2,2.6,.8]);o(_o(v,.014),f);for(let b=0;b<6;b++);let A=[];for(let b=0;b<=5;b++)A.push([-80-22.5+b*9,88,.14,7,0,.155]);o(_o(A,.155),f);let E=new Ks(15.6,16,60);E.rotateX(-Math.PI/2),E.translate(0,.155,0),o(E,f)}for(let[x,M,v,w]of i.labels){let A=di(1024,160,(b,I,U)=>{b.clearRect(0,0,I,U),b.fillStyle="#f4f2ec",b.font='700 130px "Russo One", Arial, sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText(x,I/2,U/2,I-20)}),E=new cn(w*2.4,w*.375);E.rotateX(-Math.PI/2),E.rotateY(Math.PI),E.translate(M,.02,v),o(E,new tn({map:A,transparent:!0,...a(0,2)}),!1)}return{group:n,theme:s,dispose(){t.remove(n),n.traverse(x=>{x.geometry?.dispose(),x.material&&(x.material.dispose(),x.isMesh&&x.material.map&&!Object.values(Kc).includes(x.material.map)&&x.material.map.dispose())})}}}var yo=[["#a98a5f","#94774f"],["#75914e","#8a9d5a"],["#5d4a35","#6b5740"],["#8f877a","#7a736a"],["#77787a","#77787a"]];function Yg(i,t,e){let{N:n,H:s,T:r,S:o,cell:a}=i.grid,c=50,l=new kt,h=new kt,u=e({vertexColors:!0,map:Qc()}),d=new Y,m=(p,_)=>s[Math.min(n-1,Math.max(0,p))+n*Math.min(n-1,Math.max(0,_))];for(let p=0;p<n-1;p+=c)for(let _=0;_<n-1;_+=c){let g=Math.min(c,n-1-_),f=Math.min(c,n-1-p),y=(g+1)*(f+1),S=new Float32Array(y*3),x=new Float32Array(y*3),M=new Float32Array(y*3),v=new Float32Array(y*2),w=[],A=0;for(let b=0;b<=f;b++)for(let I=0;I<=g;I++,A++){let U=_+I,T=p+b,C=U*a-o,D=T*a-o,P=m(U,T),z=r[U+T*n];S.set([C,P,D],A*3),d.set(m(U-1,T)-m(U+1,T),a*2,m(U,T-1)-m(U,T+1)).normalize(),x.set([d.x,d.y,d.z],A*3);let O=Math.abs(Math.sin(U*12.9+T*78.2)*43758)%1,[H,$]=yo[z];l.set(H).lerp(h.set($),O*.8),d.y<.8&&z!==0&&l.lerp(h.set("#8a8074"),Math.min(1,(.8-d.y)*5)),d.y<.55&&l.multiplyScalar(.86+O*.16),M.set([l.r,l.g,l.b],A*3),v.set([C/5,(D+P*.8)/5],A*2)}for(let b=0;b<f;b++)for(let I=0;I<g;I++){let U=I+b*(g+1),T=U+g+1;w.push(U,T,U+1,U+1,T,T+1)}let E=new ue;E.setAttribute("position",new se(S,3)),E.setAttribute("normal",new se(x,3)),E.setAttribute("color",new se(M,3)),E.setAttribute("uv",new se(v,2)),E.setIndex(w),E.computeBoundingSphere(),t(E,u,!0,i.id==="mountain")}for(let p of i.patches||[]){let _=p.w*4,g=p.l*3,f=new cn(p.w,p.l,_,g);f.rotateX(-Math.PI/2),f.translate(p.x0+p.w/2,0,p.z0+p.l/2);let y=f.attributes.position,S=new Float32Array(y.count*3),x=f.attributes.uv;for(let w=0;w<y.count;w++){let A=Math.min(p.w-.001,Math.max(.001,y.getX(w)-p.x0)),E=Math.min(p.l-.001,Math.max(.001,y.getZ(w)-p.z0)),b=p.fn(A,E);y.setY(w,p.y+b),l.set(yo[p.type][0]).lerp(h.set(yo[p.type][1]),w*.618%1),l.multiplyScalar(Math.max(.6,Math.min(1.25,1+b*(p.type===2?1.6:.5)))),S.set([l.r,l.g,l.b],w*3),x.setXY(w,A/4,E/4)}f.setAttribute("color",new se(S,3)),f.computeVertexNormals();let M=e({vertexColors:!0,map:Qc(),side:de});t(f,M);let v=[[p.x0,p.z0+p.l/2,.06,p.l],[p.x0+p.w,p.z0+p.l/2,.06,p.l],[p.x0+p.w/2,p.z0,p.w,.06],[p.x0+p.w/2,p.z0+p.l,p.w,.06]].map(([w,A,E,b])=>({x:w,z:A,y:p.y-.6,hx:E/2,hy:.6,hz:b/2,c:1,s:0,color:"#9d8058"}));t(jc(v,3,3),M)}}function el(i,t=220){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=Math.max(i.hx,i.hz)+2,r=t/2/s,o=c=>t/2-c*r,a=c=>t/2-c*r;if(i.grid){let c=n.createImageData(t,t),l=yo.map(h=>new kt(h[0]).convertLinearToSRGB());for(let h=0;h<t;h++)for(let u=0;u<t;u++){let d=(t/2-u)/r,m=(t/2-h)/r,p=3,_=1+(i.height(d+p,m)-i.height(d-p,m))*.07+(i.height(d,m+p)-i.height(d,m-p))*.05,g=i.grid.types.indexOf(i.surface(d,m)),f=(u+h*t)*4,y=Math.max(.35,Math.min(1.4,_))*(i.id==="mountain"?.72+i.height(d,m)/300:.95);c.data[f]=l[g].r*255*y,c.data[f+1]=l[g].g*255*y,c.data[f+2]=l[g].b*255*y,c.data[f+3]=255}n.putImageData(c,0,0)}else{if(n.fillStyle=i.id==="city"?"#5d6065":"#8b8c8e",n.fillRect(0,0,t,t),i.blocks)for(let c of i.blocks)n.fillStyle=c.type==="park"?"#7f9d5c":"#c4beb2",n.fillRect(o(c.x+i.block),a(c.z+i.block),i.block*2*r,i.block*2*r);i.pad&&(n.fillStyle="#87b9c4",n.beginPath(),n.arc(o(i.pad.x),a(i.pad.z),i.pad.r*r,0,7),n.fill(),n.fillRect(o(i.slick.x1),a(i.slick.z1),16*r,128*r),n.strokeStyle="#e8b51f",n.lineWidth=2,n.beginPath(),n.arc(o(0),a(-90),34*r,0,7),n.stroke())}for(let c of i.boxes)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle={building:c.color,barrier:"#d8322b",crashwall:"#f4f2ec",container:c.color,fence:"#6b4d33"}[c.kind],n.fillRect(-c.hx*r,-c.hz*r,Math.max(1.5,c.hx*2*r),Math.max(1.5,c.hz*2*r)),n.restore();for(let c of i.ramps)n.save(),n.translate(o(c.x),a(c.z)),n.rotate(-c.yaw),n.fillStyle="#1f9a93",n.fillRect(-c.w/2*r,-(c.l+c.back)*r,c.w*r,(c.l+c.back)*r),n.restore();return{canvas:e,px:o,pz:a}}var Mo=class{constructor(t,e){this.max=e,this.scene=t;let n=this.g=new ue;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),n.setAttribute("position",new se(this.p,3)),n.setAttribute("aC",new se(this.c,4)),n.setAttribute("aS",new se(this.s,1)),this.mat=new dn({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 aC;attribute float aS;varying vec4 v;uniform float h;void main(){v=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(h*.45,aS*h/max(.5,-m.z));}",fragmentShader:"varying vec4 v;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q)*4.;if(d>1.||v.a<.01)discard;gl_FragColor=vec4(v.rgb,v.a*(1.-d)*(1.-d*.4));}"}),this.points=new Kr(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.q=Array.from({length:e},()=>({t:0})),this.n=0;let s=this.M=1400;this.sp=new Float32Array(s*12),this.sc=new Float32Array(s*16);let r=this.sg=new ue,o=[];for(let a=0;a<s;a++){let c=a*4;o.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",new se(this.sp,3)),r.setAttribute("color",new se(this.sc,4)),r.setIndex(o),this.skid=new le(r,new tn({vertexColors:!0,transparent:!0,depthWrite:!1,side:de,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),this.skid.frustumCulled=!1,this.skid.renderOrder=1,t.add(this.skid),this.si=0,this.last=new Map}emit(t,e,n,s,r,o,a,c,l,h,u,d,m,p=0,_=1){let g=this.q[this.n=(this.n+1)%this.max];Object.assign(g,{t:a,L:a,x:t,y:e,z:n,vx:s,vy:r,vz:o,s0:c,s1:l,r:h,g:u,b:d,a:m,grav:p,drag:_})}smoke(t,e,n,s,r){this.emit(t,e+.1,n,r[0]*.12+Math.random()-.5,.5+Math.random()*.6,r[2]*.12+Math.random()-.5,1.1+Math.random()*.6,.35,2.3,.8,.81,.83,.1*s,-.2,1.4)}dust(t,e,n,s,r,o){let a=o?[.3,.23,.16]:[.68,.57,.42];this.emit(t,e+.1,n,r[0]*.2+Math.random()*1.4-.7,.8+Math.random(),r[2]*.2+Math.random()*1.4-.7,o?.6:1.3,.4,o?.7:2.8,...a,o?.6*s:.24*s,o?6:0,1.2)}sparks(t,e,n,s){for(let r=0;r<s;r++)this.emit(t[0],t[1],t[2],n[0]*.5+e[0]*3+(Math.random()-.5)*6,1+Math.random()*4,n[2]*.5+e[2]*3+(Math.random()-.5)*6,.25+Math.random()*.4,.07,.03,1,.72,.3,1,12,.3)}shards(t,e,n){for(let s=0;s<n;s++)this.emit(t[0]+Math.random()-.5,t[1]+Math.random()*.4,t[2]+Math.random()-.5,e[0]*.7+(Math.random()-.5)*4,1+Math.random()*3,e[2]*.7+(Math.random()-.5)*4,.8+Math.random()*.7,.06,.05,.75,.88,.9,.95,10,.4)}mark(t,e,n,s,r,o){let a=this.last.get(t),c=e.w;if(s<=0){this.last.delete(t);return}let l=e.cp[0],h=e.cp[1]+.02,u=e.cp[2];if(a&&Math.hypot(a.x-l,a.z-u)<.22)return;let d=a?l-a.x:0,m=a?u-a.z:0,p=Math.hypot(d,m)||1,_=-m/p*c/2,g=d/p*c/2,f={x:l,y:h,z:u,a:[l+_,h,u+g],b:[l-_,h,u-g],k:s};if(a&&p<2.5){let y=this.si=(this.si+1)%this.M,S=a.a2||a.a,x=a.b2||a.b,M=!a.a2;this.sp.set([...M?[a.x+_,a.y,a.z+g]:S,...M?[a.x-_,a.y,a.z-g]:x,...f.a,...f.b],y*12);let v=r;for(let w=0;w<4;w++)this.sc.set([v[0],v[1],v[2],(w<2?a.k:s)*.62],y*16+w*4);f.a2=f.a,f.b2=f.b,this.dirty=!0}this.last.set(t,f)}update(t,e){this.mat.uniforms.h.value=e;for(let n=0;n<this.max;n++){let s=this.q[n];if(s.t<=0){this.c[n*4+3]=0,this.s[n]=0;continue}s.t-=t;let r=1-Math.min(1,s.drag*t);s.vx*=r,s.vz*=r,s.vy=s.vy*r-s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let o=1-Math.max(0,s.t)/s.L;this.p[n*3]=s.x,this.p[n*3+1]=s.y,this.p[n*3+2]=s.z,this.s[n]=s.s0+(s.s1-s.s0)*Math.sqrt(o),this.c[n*4]=s.r,this.c[n*4+1]=s.g,this.c[n*4+2]=s.b,this.c[n*4+3]=s.a*Math.min(1,(1-o)*1.6)}for(let n in this.g.attributes)this.g.attributes[n].needsUpdate=!0;this.dirty&&(this.sg.attributes.position.needsUpdate=this.sg.attributes.color.needsUpdate=!0,this.dirty=!1)}clear(){for(let t of this.q)t.t=0;this.sp.fill(0),this.sc.fill(0),this.dirty=!0,this.last.clear()}dispose(){this.scene.remove(this.points,this.skid),this.g.dispose(),this.sg.dispose()}};var nl=new Y,Sn=new Y,Zg={n:[0,0,0]},il=3,bo=class{constructor(){this.c=new Ie(62,1.8,.1,2400),this.mode=0,this.yaw=0,this.look={yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1},this.shake=0,this.dist=6}turn(t,e){let n=this.look;n.yaw-=t*.008,n.pitch+=e*.006,n.on=!0,n.t=il}zoom(t){let e=this.look;e.zoom=Math.max(.45,Math.min(3.5,e.zoom*t)),e.on=!0,e.t=il}hold(t){this.look.held=t,this.look.on&&(this.look.t=il)}relax(t){let e=this.look;if(!e.on||e.held)return;if(e.t>0){e.t-=t;return}let n=Math.exp(-t*4.5);e.yaw=Math.atan2(Math.sin(e.yaw),Math.cos(e.yaw))*n,e.pitch*=n,e.zoom=1+(e.zoom-1)*n,Math.abs(e.yaw)+Math.abs(e.pitch)+Math.abs(e.zoom-1)<.012&&this.drop()}drop(){Object.assign(this.look,{yaw:0,pitch:0,zoom:1,t:0,held:!1,on:!1})}get hood(){return this.mode===1&&!this.look.on}snap(t){this.drop(),this.yaw=t.yaw,this.y=null,this.dist=6}block(t,e,n,s,r,o){let a=t.nearOf([e.x,e.y,e.z],o+1);for(let c=.6;c<o;c+=.25){let l=e.x+n*c,h=e.y+s*c,u=e.z+r*c;if(qc(t.map,a,l,h,u,Zg)||t.map.height(l,u)>h-.25)return Math.max(.9,c-.35)}return o}update(t,e,n){this.relax(n);let s=this.c,r=t.shape.L,o=t.shape.H,a=t.toWorld(0,o*.6,0,[0,0,0]);if(this.shake*=Math.exp(-n*6),this.hood){let x=t.shape,M=t.spec.cab[0]+.05,v=t.toWorld(0,x.shoulder(M)+.36,M,[0,0,0]),w=t.toWorld(0,x.shoulder(M)+.28,M+10,[0,0,0]),A=t.R;s.position.set(...v),s.up.set(A[1],A[4],A[7]),s.lookAt(...w),this.fov(72,n);return}let c=Math.hypot(t.v[0],t.v[2]),l=t.yaw;if(c>3&&t.fwd>1){let M=Math.atan2(t.v[0],t.v[2])-l;M=Math.atan2(Math.sin(M),Math.cos(M)),l+=Math.max(-1.1,Math.min(1.1,M))*.62*Math.min(1,(c-3)/6)}else t.fwd<-3&&(l+=0);let h=l-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*(1-Math.exp(-n*5));let u=this.mode===2,d=(r*.92+1.7+Math.min(1.6,c*.03))*(u?1.7:1),m=(o*.75+.55)*(u?2:1);this.y=this.y==null?a[1]:this.y+(a[1]-this.y)*(1-Math.exp(-n*12)),nl.set(a[0],this.y+.25,a[2]),Sn.set(-Math.sin(this.yaw)*d,m,-Math.cos(this.yaw)*d);let p=Sn.length();Sn.divideScalar(p);let _=this.look,g=1;if(_.on){let x=Math.asin(Sn.y),M=Math.max(-.12,Math.min(1.45,x+_.pitch)),v=Math.atan2(Sn.x,Sn.z)+_.yaw;_.pitch=M-x,Sn.set(Math.sin(v)*Math.cos(M),Math.sin(M),Math.cos(v)*Math.cos(M)),p*=_.zoom,g=Math.max(0,1-(Math.abs(Math.sin(_.yaw/2))+Math.abs(_.pitch))*2.5)}let f=this.block(e,nl,Sn.x,Sn.y,Sn.z,p);this.dist=f<this.dist?f:this.dist+(f-this.dist)*(1-Math.exp(-n*(_.on?9:3)));let y=this.shake;s.position.copy(nl).addScaledVector(Sn,this.dist),s.position.x+=(Math.random()-.5)*y,s.position.y+=(Math.random()-.5)*y;let S=e.map.height(s.position.x,s.position.z)+.35;s.position.y<S&&(s.position.y=S),s.up.set(0,1,0),s.lookAt(a[0]+Math.sin(this.yaw)*2.2*g,this.y+.15,a[2]+Math.cos(this.yaw)*2.2*g),this.fov(60+Math.min(14,c*.24),n)}fov(t,e){this.c.fov+=(t-this.c.fov)*Math.min(1,e*5),this.c.updateProjectionMatrix()}};var So=class{constructor(t){this.ptr=new Map,this.keys=new Set,this.on={},this.steer=0,this.root=t;let e=r=>document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")||null,n=()=>{let r=new Set(this.ptr.values());t.querySelectorAll("[data-act]").forEach(o=>o.classList.toggle("on",r.has(o.dataset.act)))};t.addEventListener("pointerdown",r=>{let o=r.target.closest?.("[data-act]");if(o){r.preventDefault();try{o.setPointerCapture(r.pointerId)}catch{}this.ptr.set(r.pointerId,o.dataset.act),n()}}),addEventListener("pointermove",r=>{if(!this.ptr.has(r.pointerId))return;let o=e(r),a=o?o.dataset.act:"";this.ptr.get(r.pointerId)!==a&&(this.ptr.set(r.pointerId,a),n())});let s=r=>{this.ptr.delete(r.pointerId)&&n()};addEventListener("pointerup",s),addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s),this.clear=()=>{this.ptr.clear(),this.keys.clear(),this.steer=0,n()},addEventListener("blur",()=>{this.clear(),this.on.blur?.()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),this.on.blur?.())}),addEventListener("pagehide",this.clear),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("keydown",r=>{if(!(/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)&&r.code!=="Escape")){if(r.repeat){this.keys.has(r.code)&&r.preventDefault();return}this.keys.add(r.code),this.on.key?.(r.code)&&r.preventDefault()}}),addEventListener("keyup",r=>this.keys.delete(r.code))}held(t){for(let e of this.ptr.values())if(e===t)return!0;return!1}read(t,e){let n=this.keys,s=this.held("left")||n.has("KeyA")||n.has("ArrowLeft"),r=this.held("right")||n.has("KeyD")||n.has("ArrowRight"),o=(s?1:0)-(r?1:0),a=o===0?6:Math.sign(o)!==Math.sign(this.steer)?8:3.6;this.steer+=Math.max(-a*t,Math.min(a*t,o-this.steer)),e.steer=this.steer,e.throttle=this.held("gas")||n.has("KeyW")||n.has("ArrowUp")?1:0,e.brake=this.held("brake")||n.has("KeyS")||n.has("ArrowDown")?1:0,e.hand=this.held("hand")||n.has("Space")?1:0}};var wo=class{constructor(){this.vol=.7,this.enabled=!0,this.ok=!1,this.run=!1}unlock(){if(this.ok){this.sync();return}try{let t=this.a=new(window.AudioContext||window.webkitAudioContext),e=this.master=t.createGain(),n=t.createDynamicsCompressor();e.connect(n),n.connect(t.destination);let s=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=(a,c,l)=>{let h=t.createBufferSource();h.buffer=s,h.loop=!0;let u=t.createBiquadFilter();u.type=a,u.frequency.value=c,u.Q.value=l;let d=t.createGain();return d.gain.value=0,h.connect(u),u.connect(d),d.connect(e),h.start(),{g:d,f:u}};this.eg=t.createGain(),this.eg.gain.value=0,this.ef=t.createBiquadFilter(),this.ef.type="lowpass",this.ef.frequency.value=700,this.o=[["sawtooth",1,.34],["square",.5,.26],["sawtooth",1.504,.12]].map(([a,c,l])=>{let h=t.createOscillator(),u=t.createGain();return h.type=a,u.gain.value=l,h.connect(u),u.connect(this.ef),h.start(),{o:h,k:c}}),this.ef.connect(this.eg),this.eg.connect(e),this.tyre=o("bandpass",900,2.2),this.scrape=o("bandpass",2400,.9),this.wind=o("lowpass",420,.3),this.ok=!0,this.sync()}catch{this.ok=!1}}sync(){if(!this.ok)return;let t=this.enabled&&this.vol>0&&this.run;this.master.gain.setTargetAtTime(t?this.vol:0,this.a.currentTime,.02),t?this.a.resume():this.a.state==="running"&&setTimeout(()=>{this.enabled&&this.vol>0&&this.run||this.a.suspend()},90)}set(t){this.run!==t&&(this.run=t,this.sync())}frame(t,e=1){if(!this.ok||!this.run)return;let n=this.a.currentTime,s=t.spec.engine==="ev",r=(s?70+t.speed*14:22+t.rpm/60*(t.spec.hp>450?1.7:1.4))*e,o=t.thr||0;for(let{o:l,k:h}of this.o)l.frequency.setTargetAtTime(r*h*1.6,n,.03);this.ef.frequency.setTargetAtTime((s?900:260+t.rpm*.16+o*900)*e,n,.05),this.eg.gain.setTargetAtTime((s?.03+o*.05:.1+o*.16)*(t.engine<.05?0:1),n,.05);let a=0,c=0;for(let l of t.wheels)l.contact&&(a=Math.max(a,l.slip),l.surf?.off&&c++);this.tyre.f.frequency.setTargetAtTime((c>1?380:760+a*380)*e,n,.05),this.tyre.f.Q.setTargetAtTime(c>1?.5:5,n,.1),this.tyre.g.gain.setTargetAtTime(a*(c>1?.35:.75),n,.05),this.scrape.g.gain.setTargetAtTime(Math.min(.4,(t.scrape||0)*.03),n,.04),this.wind.g.gain.setTargetAtTime(Math.min(.32,t.speed*.005+c*t.speed*.002),n,.1)}hit(t,e,n=0){if(!this.ok||!this.run)return;let s=this.a,r=s.currentTime,o=Math.min(1,t/22)/(1+n*.05);if(o<.03)return;let a=(c,l,h,u,d)=>{let m=s.createBufferSource();m.buffer=this.noise,m.playbackRate.value=d;let p=s.createBiquadFilter();p.type=c,p.frequency.value=l;let _=s.createGain();_.gain.setValueAtTime(u,r),_.gain.exponentialRampToValueAtTime(.001,r+h),m.connect(p),p.connect(_),_.connect(this.master),m.start(r,Math.random()),m.stop(r+h)};a("lowpass",260+o*300,.25+o*.4,o*1.5,.7),a("bandpass",1500,.12+o*.35,o*.7,1),e==="glass"&&a("highpass",4200,.5,.3,1.4)}horn(){if(!this.ok||!this.run)return;let t=this.a,e=t.currentTime;for(let n of[392,494]){let s=t.createOscillator(),r=t.createGain();s.type="square",s.frequency.value=n,r.gain.setValueAtTime(.05,e),r.gain.setTargetAtTime(0,e+.4,.03),s.connect(r),r.connect(this.master),s.start(),s.stop(e+.6)}}};var pu="drift92",qt={car:"k92",map:"polygon",colors:{},quality:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?"medium":"high",volume:.7,sound:!0,assist:!0,fps:!1,best:0};try{Object.assign(qt,JSON.parse(localStorage.getItem(pu)||"{}"))}catch{}["low","medium","high"].includes(qt.quality)||(qt.quality="medium");var Bi=()=>{try{localStorage.setItem(pu,JSON.stringify(qt))}catch{}};var Yt=i=>document.getElementById(i),zi=Yt("root"),Ye=new wo,Co=new So(zi),xe=new bo,ll={drop(){}},_u={low:{pr:1,sh:0,part:90,tr:.55,ph:!1},medium:{pr:1.5,sh:1024,part:180,tr:.8,ph:!1},high:{pr:2,sh:2048,part:320,tr:1,ph:!0}},Ue,Ne=_u[qt.quality],en,En,al,$g,Is,pi,Vt=null,ve="",hl="menu",Rs=1,Ze=0,To=!1,Ro=1,ul=i=>qt.colors[i]||Zn(i).color;function Jg(){let i=Yt("gl");Ue=new Yr({canvas:i,antialias:qt.quality!=="low",powerPreference:"high-performance"}),Ue.outputColorSpace=Ce,Ue.toneMapping=Rc,Ue.toneMappingExposure=1.12,Ue.shadowMap.type=Ac,i.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ls("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0443 \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E"),setTimeout(()=>location.reload(),900)})}function Kg(i){let t=new ds(Ue),e=new ps;e.add(tl(i));let n=(o,a,c,l,h,u)=>{let d=new le(new cn(l,h),new tn({color:new kt(u,u,u*.95),side:de,fog:!1}));d.position.set(o,a,c),d.lookAt(0,0,0),e.add(d)};n(i.dir[0]*60,i.dir[1]*60,i.dir[2]*60,22,22,9),n(-40,46,0,60,8,1.6);let s=new le(new ms(1400,24),new tn({color:i.gnd}));s.rotation.x=-Math.PI/2,s.position.y=-6,e.add(s);let r=t.fromScene(e,.02,.1,2e3).texture;return t.dispose(),r}function yu(i,t,e){let n=new io(t.amb,t.gnd,1),s=new so(t.sun,3);if(s.position.set(...t.dir).multiplyScalar(60),s.castShadow=Ne.sh>0,Ne.sh){s.shadow.mapSize.set(Ne.sh,Ne.sh);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=180,s.shadow.bias=-5e-4,s.shadow.normalBias=.05}return i.add(n,s,s.target),i.environment=Kg(t),i.environmentIntensity=.8,[s,n]}function Qg(i,t){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/i);let n=e.getContext("2d"),s=e.height;n.fillStyle="#ece8dd",n.fillRect(0,0,1024,s);let r=(c,l,h)=>{n.fillStyle=h,n.beginPath(),n.moveTo(c,s),n.lineTo(c+l,s),n.lineTo(c+l+s*.62,0),n.lineTo(c+s*.62,0),n.fill()};r(120,210,"#d8322b"),r(345,78,"#0f8f88"),r(438,34,"#4b2a7b"),n.fillStyle="#dcd6c7",n.fillRect(0,s*.72,1024,s*.28);let o=n.createLinearGradient(0,s*.72,0,s);o.addColorStop(0,"rgba(90,80,60,.28)"),o.addColorStop(.35,"rgba(90,80,60,0)"),n.fillStyle=o,n.fillRect(0,s*.72,1024,s*.28);let a=new Yn(e);return a.colorSpace=Ce,a}function vu(){En=new ps;let i={...vo.polygon,sky:["#ffffff","#f1ede2","#d8d2c4"],dir:[.5,.75,.5],gnd:"#cfc8b8"};yu(En,i,5),En.environmentIntensity=.9;let t=new le(new cn(40,40),new jr({opacity:.33}));if(t.rotation.x=-Math.PI/2,t.receiveShadow=!0,En.add(t),!Ne.sh){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(0,0,0,.5)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new le(new cn(2.6,5.4),new tn({map:new Yn(e),transparent:!0}));r.rotation.x=-Math.PI/2,r.position.y=.004,En.add(r)}}var Cs=new Ie(32,1.8,.1,100),qe={yaw:.72,pitch:.17,dist:11};function Ps(i){Is&&Is.dispose(),pi=new fi(Zn(i)),pi.pos=[...pi.com],pi.sync(),pi.rail=!0;for(let t of pi.wheels)t.steer=t.i<2?.32:0;Is=new Fi(En,pi,ul(i))}var Ln=0,pn=0;function Ds(){let i=innerHeight>innerWidth*1.02;Yt("turn").classList.toggle("show",i&&!To),zi.classList.toggle("rot",i&&To),Ln=zi.clientWidth,pn=zi.clientHeight,!(!Ln||!pn||!Ue)&&(Ue.setPixelRatio(Math.max(.6,Math.min(Ne.pr,devicePixelRatio||1)*Ro)),Ue.setSize(Ln,pn,!1),xe.c.aspect=Cs.aspect=Ln/pn,xe.c.updateProjectionMatrix(),Cs.updateProjectionMatrix(),En&&(En.background?.dispose?.(),En.background=Qg(Ln,pn)),i&&!To&&ve==="hud"&&He("pause"))}function He(i){i==="settings"&&(hl=ve==="pause"?"pause":"menu"),ve=i,Co.clear(),document.querySelectorAll(".scr").forEach(t=>t.classList.toggle("show",t.id===i)),ll.drop(),Ye.set(i==="hud"),i==="menu"&&(fl(),Ze=Pe.findIndex(t=>t.id===qt.car),Ps(qt.car)),i==="garage"&&(Ps(Pe[Ze].id),qe.yaw=.72,qe.pitch=.17,Us()),i==="maps"&&Mu(),i==="settings"&&bu(),i==="pause"&&(Yt("pInfo").textContent=`${bs(qt.map).name}. \u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u043D\u043E\u0441: ${Math.round(qt.best)} \u043E\u0447\u043A\u043E\u0432.`)}var fl=()=>{Yt("selCar").textContent=Zn(qt.car).name,Yt("selMap").textContent="\u041A\u0430\u0440\u0442\u0430: "+bs(qt.map).name};function Us(){let i=Pe[Ze];Yt("gName").textContent=i.name,Yt("gA").textContent=`${i.type}, ${Yh[i.drive]} \u043F\u0440\u0438\u0432\u043E\u0434`,Yt("gB").textContent=`${i.hp} \u043B. \u0441., ${i.mass} \u043A\u0433`,Yt("pick").textContent=i.id===qt.car?"\u0412\u042B\u0411\u0420\u0410\u041D\u0410":"\u0412\u042B\u0411\u0420\u0410\u0422\u042C";let t=Yt("strip");[...t.children].forEach((n,s)=>n.classList.toggle("on",s===Ze));let e=t.children[Ze];e&&t.scrollTo({left:e.offsetLeft-t.clientWidth/2+56,behavior:"smooth"}),[...Yt("colors").children].forEach(n=>n.classList.toggle("on",n.dataset.c===ul(i.id)))}function Mu(){let i=Yt("mapg");if(!i.children.length)for(let t in ho){let e=bs(t),n=document.createElement("button");n.innerHTML=`<div class="im"></div><div class="tx"><span class="nm">${e.name}</span>${e.desc}</div>`,n.firstChild.style.backgroundImage=`url(${el(e,260).canvas.toDataURL("image/jpeg",.85)})`,n.dataset.map=t,n.onclick=()=>{qt.map=t,Bi(),Mu(),fl(),He("menu")},i.append(n)}[...i.children].forEach(t=>t.classList.toggle("on",t.dataset.map===qt.map))}function bu(){let i=(t,e)=>[...Yt(t).children].forEach(n=>n.classList.toggle("on",n.dataset.v===String(e)));i("sQ",qt.quality),i("sS",qt.sound?1:0),i("sA",qt.assist?1:0),i("sF",qt.fps?1:0),Yt("vol").value=Math.round(qt.volume*100)}var cl=0;function Ls(i,t=2){let e=Yt("msg");e.textContent=i,e.style.display="block",cl=t}function Su(){if(Vt){for(let i of Vt.views)i.dispose(Vt.world);Vt.map3.dispose(),Vt.fx.dispose(),en.environment?.dispose(),Vt=null,en=null}}function jg(){Yt("lt").textContent=`\u0421\u0442\u0440\u043E\u044E \u043A\u0430\u0440\u0442\u0443 \xAB${bs(qt.map).name}\xBB\u2026`,He("load"),setTimeout(()=>{try{wu(),He("hud")}catch(i){console.error(i),Yt("lt").textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443: "+i.message,setTimeout(()=>He("menu"),2500)}},60)}function wu(){Su(),en=new ps;let i=bs(qt.map),t=vo[i.id];en.fog=new Zr(new kt(t.sky[2]).lerp(new kt(t.sky[1]),.5),...t.fog),[al,$g]=yu(en,t,30);let e=new po(i),n=du(i,en,Ne),s=e.add(new fi(Zn(qt.car)));s.assist=qt.assist;let r=[new Fi(en,s,ul(qt.car))];for(let h of i.parked){let u=e.add(new fi(Zn(h.car)));u.parked=!0,u.reset(h.x,i.height(h.x,h.z),h.z,h.yaw),r.push(new Fi(en,u,h.color||Zn(h.car).color,!1))}let o=i.spawn;s.reset(o.x,i.height(o.x,o.z),o.z,o.yaw);let a=i.traffic?new go(e,s,Ne.tr):null;if(a)for(let h of a.drivers)r.push(new Fi(en,h.v,h.v.color,!1));let c=new xs(.19,.7,10);c.translate(0,0,0);let l=new Xe({color:"#e4572e",roughness:.6});e.cones=i.cones.map(([h,u])=>{let d=new le(c,l);d.castShadow=!0;let m=i.height(h,u);return d.position.set(h,m+.35,u),en.add(d),{x:h,y:m,z:u,m:d,d:null}}),Vt={world:e,map:i,map3:n,v:s,views:r,traffic:a,fx:new Mo(en,Ne.part),mini:el(i,208),drift:0,hold:0,last:0,t:0},r.forEach(h=>h.update(0)),xe.snap(s),pl(1),Ue.shadowMap.enabled=Ne.sh>0,Ue.compile(en,xe.c)}var dl=i=>Vt.views.find(t=>t.v===i);function mu(){if(!Vt)return;let i=Vt.v,t=[...i.v];return i.repair(),dl(i).restore(Vt.world),i.sleep=!1,Ls("\u041C\u0430\u0448\u0438\u043D\u0430 \u043A\u0430\u043A \u043D\u043E\u0432\u0430\u044F",1.3),t}function tx(){if(!Vt)return;let i=Vt.v,t=Vt.map,[e,n]=mo(Vt.world,i.pos[0],i.pos[2],2.7,i);i.place(e,t.height(e,n),n,i.yaw,!0),xe.snap(i)}function Eu(){let i=Vt.v,t=Vt.map.spawn;dl(i).restore(Vt.world),i.repair();let[e,n]=mo(Vt.world,t.x,t.z,2.7,i);i.reset(e,Vt.map.height(e,n),n,t.yaw);for(let s of Vt.world.cones)if(s.d){let r=Vt.world.debris.indexOf(s.d);r>=0&&Vt.world.debris.splice(r,1),s.d=null,s.m.position.set(s.x,s.y+.35,s.z),s.m.quaternion.identity()}for(let s of Vt.views)if(s.v.parked&&!s.v.isTraffic&&s.v!==i){let r=Vt.map.parked[Vt.views.indexOf(s)-1];s.restore(Vt.world),s.v.reset(r.x,Vt.map.height(r.x,r.z),r.z,r.yaw)}Vt.fx.clear(),xe.snap(i),pl(1),Vt.drift=0,Vt.hold=0}var ex=.2;function pl(i){Rs=i,Yt("slowB").classList.toggle("on",i!==1),Yt("slowB").setAttribute("aria-pressed",i!==1)}var wn={play:jg,pause:()=>He("pause"),resume:()=>He("hud"),back:()=>He(hl),menu:()=>{He("menu"),Su()},cam:()=>{xe.mode=(xe.mode+1)%3,Ls(["\u041A\u0430\u043C\u0435\u0440\u0430: \u0441\u0437\u0430\u0434\u0438","\u041A\u0430\u043C\u0435\u0440\u0430: \u0441 \u043A\u0430\u043F\u043E\u0442\u0430","\u041A\u0430\u043C\u0435\u0440\u0430: \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430"][xe.mode],1)},repair:mu,repairx:()=>{mu(),wn.resume()},recover:tx,restart:()=>{Eu(),wn.resume()},slow:()=>pl(Rs===1?ex:1),full:async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}let i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(!t)throw 0;await t.call(i);try{await window.screen.orientation?.lock?.("landscape")}catch{}}catch{Ls("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0434\u0430\u0451\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u2014 \u0438\u0433\u0440\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0438 \u0442\u0430\u043A",2.5),Yt("sQ").scrollIntoView?.()}}};zi.addEventListener("click",i=>{Ye.unlock();let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.go)He(e.go);else if(e.do)wn[e.do]();else if(e.car)Ze=(Ze+ +e.car+Pe.length)%Pe.length,Ps(Pe[Ze].id),Us();else if(e.view){let n=[[0,.1],[Math.PI/2,.08],[Math.PI,.12],[.001,1.45]][e.view];qe.yaw=n[0],qe.pitch=n[1]}});Yt("pick").onclick=()=>{qt.car=Pe[Ze].id,Bi(),Us(),He("menu")};Pe.forEach((i,t)=>{let e=document.createElement("button");e.innerHTML=au(i)+i.name,e.onclick=()=>{Ze=t,Ps(i.id),Us()},Yt("strip").append(e)});tr.forEach(i=>{let t=document.createElement("button");t.style.background=i,t.dataset.c=i,t.setAttribute("aria-label","\u0426\u0432\u0435\u0442 "+i),t.onclick=()=>{qt.colors[Pe[Ze].id]=i,Bi(),Is.setColor(i),Us()},Yt("colors").append(t)});var Io=(i,t)=>Yt(i).addEventListener("click",e=>{let n=e.target.dataset.v;n!==void 0&&(t(n),Bi(),bu())});Io("sQ",i=>{if(qt.quality=i,Ne=_u[i],Ro=1,Jc(Ne.ph),vu(),Ps(Pe[Ze].id),Vt){let t={p:[...Vt.v.pos],y:Vt.v.yaw};wu();let[e,n]=mo(Vt.world,t.p[0],t.p[2],2.7,Vt.v);Vt.v.place(e,Vt.map.height(e,n),n,t.y),xe.snap(Vt.v)}Ds()});Io("sS",i=>{qt.sound=Ye.enabled=i==="1",Ye.sync()});Io("sA",i=>{qt.assist=i==="1",Vt&&(Vt.v.assist=qt.assist)});Io("sF",i=>{qt.fps=i==="1",Yt("fps").textContent=""});Yt("vol").oninput=i=>{qt.volume=Ye.vol=i.target.value/100,Ye.sync(),Bi()};Co.on.blur=()=>{ve==="hud"?He("pause"):Ye.set(!1),ll.drop()};Co.on.key=i=>{if(Ye.unlock(),ve==="hud"){let t={KeyR:wn.recover,KeyF:wn.repair,KeyC:wn.cam,KeyV:wn.slow,Escape:wn.pause}[i];return t?(t(),!0):/Arrow|Space|Key[WASD]/.test(i)}if(i==="Escape"){let t={pause:wn.resume,settings:wn.back,garage:()=>He("menu"),maps:()=>He("menu")}[ve];return t?.(),!0}if(ve==="garage"&&(i==="ArrowLeft"||i==="ArrowRight"))return Ze=(Ze+(i==="ArrowLeft"?-1:1)+Pe.length)%Pe.length,Ps(Pe[Ze].id),Us(),!0};{let i=new Map,t=0,e=r=>zi.classList.contains("rot")?[r.clientY,-r.clientX]:[r.clientX,r.clientY],n=()=>ve==="garage"||ve==="menu";ll.drop=()=>{i.clear(),t=0,xe.hold(!1)},zi.addEventListener("pointerdown",r=>{r.target.closest("button,[data-act]")||!(ve==="hud"||n())||(i.set(r.pointerId,e(r)),t=0,ve==="hud"&&xe.hold(!0))}),addEventListener("pointermove",r=>{let o=i.get(r.pointerId);if(!o)return;let a=e(r),c=a[0]-o[0],l=a[1]-o[1];if(i.set(r.pointerId,a),i.size>=2){let[h,u]=[...i.values()],d=Math.hypot(h[0]-u[0],h[1]-u[1]);t>0&&d>0&&(ve==="hud"?xe.zoom(t/d):qe.dist=Math.max(3,Math.min(24,qe.dist*t/d))),t=d;return}ve==="hud"?xe.turn(c,l):(qe.yaw-=c*.008,qe.pitch=Math.max(.03,Math.min(1.45,qe.pitch+l*.006)))});let s=r=>{i.delete(r.pointerId)&&(t=0,i.size||xe.hold(!1))};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("wheel",r=>{ve==="hud"&&xe.zoom(1+Math.max(-.5,Math.min(.5,r.deltaY*.001)))},{passive:!0})}Yt("rotB").onclick=()=>{To=!0,Ds()};addEventListener("resize",Ds);addEventListener("orientationchange",()=>setTimeout(Ds,250));var sl=i=>i>.85?"#15171c":i>.55?"#d9a21b":i>0?"#d8322b":"none";function nx(){let i=Vt,t=i.world,e=i.v;for(let n of t.events){let s=n.pos||n.car?.pos,r=s?Math.hypot(s[0]-e.pos[0],s[2]-e.pos[2]):0;if(n.type==="hit"){if(Ye.hit(n.speed,n.kind,r),n.speed>3&&r<60&&((n.kind!=="ground"||n.speed>5)&&i.fx.sparks(n.pos,n.n,n.car.v,Math.min(16,n.speed*.8)),n.kind==="ground"&&i.map.surface(s[0],s[2]).off))for(let o=0;o<5;o++)i.fx.dust(...s,1,n.car.v);(n.car===e||n.other===e)&&(xe.shake=Math.min(.5,xe.shake+n.speed*.02),n.speed>4&&(i.hold=0,i.drift=0))}else n.type==="panel"||n.type==="wheel"?(dl(n.car)?.onEvent(n,t),n.car===e&&(n.type==="wheel"||n.state===2)&&Ls(n.type==="wheel"?"\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E \u043A\u043E\u043B\u0435\u0441\u043E":`\u041E\u0442\u043E\u0440\u0432\u0430\u043D\u043E: ${eu[n.panel]}`,1.4)):n.type==="glass"&&n.state===3?(i.fx.shards(n.car.toWorld(0,n.car.shape.H*.85,0,[0,0,0]),n.car.v,Math.min(26,Ne.part/5)),Ye.hit(9,"glass",r)):n.type==="horn"?r<40&&Ye.horn():n.type==="cone"&&Ye.hit(3,"cone",r)}t.events.length=0}function ix(i){let t=Vt,e=t.map;for(let n of t.world.cars)if(!(n.rail||n.sleep)&&!(n!==t.v&&Math.hypot(n.pos[0]-t.v.pos[0],n.pos[2]-t.v.pos[2])>60)){for(let s of n.wheels){let r=n.uid=n.uid||++sx,o=r*4+s.i;s.w=n.spec.ww*.9;let a=s.contact?s.slip:0,c=s.surf?.off,l=s.surf?.mu<.2;t.fx.mark(o,s,null,l?0:c?n.speed>1&&s.contact?.35:0:a>.12?Math.min(1,a*1.6):0,c?[.2,.15,.1]:[.03,.03,.035],e),!c&&!l&&a>.2&&Math.random()<i*34*a*(Ne.part/200)&&t.fx.smoke(...s.cp,Math.min(1,a*1.5),n.v),c&&s.contact&&Math.random()<i*(n.speed*.5+a*22)*(Ne.part/220)&&t.fx.dust(...s.cp,.5+a*.5,n.v,s.surf.mu<.5)}if(n.scrape>3&&n.scrapeP&&Math.random()<i*26&&t.fx.sparks(n.scrapeP,[0,.5,0],n.v,2),n.engine<.55&&Math.random()<i*9){let s=n.toWorld(0,n.shape.shoulder(n.shape.zAF),n.spec.engine==="mid"?n.shape.zAR:n.shape.zAF,[0,0,0]),r=n.engine<.25?.3:.8;t.fx.emit(s[0],s[1],s[2],Math.random()-.5,1.5,Math.random()-.5,2.2,.3,2.4,r,r,r,.13,-.4,1)}}}var sx=0;function rx(i){let t=Vt,e=t.v,n=Math.abs(e.slipAngle)*57.3,s=e.speed>7&&e.fwd>2&&n>12&&n<100&&e.air<3;s?(t.drift+=n*e.speed*i*.25,t.hold=1):t.hold>0&&(t.hold-=i,t.hold<=0&&(t.drift>qt.best&&(qt.best=t.drift,Bi(),t.drift>300&&Ls("\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0437\u0430\u043D\u043E\u0441\u0430: "+Math.round(t.drift),1.8)),t.drift=0));let r=Yt("pts");t.drift>30?r.innerHTML=`${Math.round(t.drift)}<small>${s?Math.round(n)+"\xB0":"\u0437\u0430\u043D\u043E\u0441 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D"}</small>`:r.firstChild&&(r.textContent="")}var gu=0;function ox(i){let t=Vt,e=t.v;if(Yt("spd").textContent=Math.round(e.speed*3.6),Yt("gear").textContent=e.reverse?"R":e.gear,Yt("rpm").style.width=Math.min(100,e.rpm/e.red*100)+"%",(gu-=i)>0)return;gu=.12,t.dv!==e.damageVersion&&(t.dv=e.damageVersion,e.wheels.forEach((o,a)=>Yt("d"+a).setAttribute("fill",o.attached?sl(o.health):"none")),Yt("dE").setAttribute("fill",sl(Math.max(.01,e.engine))),Yt("dT").setAttribute("fill",sl(Math.max(.01,e.trans))),Yt("why").style.display=e.reason?"block":"none",Yt("why").textContent=e.reason);let n=Yt("mini").getContext("2d"),s=t.mini;n.drawImage(s.canvas,0,0);let r=(o,a,c)=>{n.fillStyle=c,n.beginPath(),n.arc(s.px(o[0]),s.pz(o[2]),a,0,7),n.fill()};for(let o of t.world.cars)o!==e&&r(o.pos,3.5,o.maxHit>.05?"#d8322b":"#fff");n.save(),n.translate(s.px(e.pos[0]),s.pz(e.pos[2])),n.rotate(-e.yaw),n.fillStyle="#15171c",n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(0,-11),n.lineTo(8,9),n.lineTo(-8,9),n.closePath(),n.fill(),n.stroke(),n.restore()}var xu=0,Eo=0,rl=0,ol=0,Ao={fps:0,ms:0};function Tu(i,t=!0){if(cl>0&&(cl-=i)<=0&&(Yt("msg").style.display="none"),ve==="hud"){let e=Vt,n=e.v;Co.read(i,n.input);let s=i*Rs;e.world.advance(s,Rs===1?12:48,Rs===1?$n:iu),nx(),ix(s),rx(s),(n.pos[1]<-40||!isFinite(n.pos[0]))&&Eu(),e.fx.update(s,pn*Ue.getPixelRatio());for(let o of e.views)o.update(s);for(let o of e.world.cones)o.d&&(o.m.position.set(...o.d.pos),o.m.quaternion.set(...o.d.q));xe.update(n,e.world,i);let r=e.map3.theme.dir;al.target.position.set(...n.pos),al.position.set(n.pos[0]+r[0]*80,n.pos[1]+r[1]*80,n.pos[2]+r[2]*80),xe.hood?xe.c.clearViewOffset():xe.c.setViewOffset(Ln,pn,0,pn*.09,Ln,pn),Ye.frame(n,Rs===1?1:.5),ox(i),t&&Ue.render(en,xe.c)}else if(ve==="pause"||ve==="settings"&&hl==="pause")t&&Vt&&Ue.render(en,xe.c);else if(En&&Is){ve==="menu"&&(qe.yaw+=i*.12),Is.update(i);let e=pi.shape.L,n=(ve==="garage"?qe.dist*.9:8.4)*e/4.5,s=Math.cos(qe.pitch),r=.55;Cs.position.set(Math.sin(qe.yaw)*s*n,r+Math.sin(qe.pitch)*n,Math.cos(qe.yaw)*s*n),Cs.lookAt(0,r,0);let o=ve==="menu"?.17:0,a=ve==="garage"?.13:-.02;Cs.setViewOffset(Ln,pn,Ln*o,pn*a,Ln,pn),Ue.shadowMap.enabled=Ne.sh>0,t&&Ue.render(En,Cs)}}var ml=function(i){requestAnimationFrame(e=>ml(e));let t=Math.min(.1,(i-xu)/1e3||.016);xu=i,!Yt("turn").classList.contains("show")&&(Tu(t),Eo+=t,rl++,Eo>.5&&(Ao.fps=rl/Eo,qt.fps&&(Yt("fps").textContent=Math.round(Ao.fps)+" FPS"),ve==="hud"&&Ao.fps<27?++ol>5&&Ro>.55&&(Ro*=.85,ol=0,Ds()):ol=0,Eo=rl=0))};document.querySelectorAll(".scr").forEach(i=>i.classList.toggle("show",i.id==="load"));try{Jg(),Jc(Ne.ph),Ye.vol=qt.volume,Ye.enabled=qt.sound,vu(),ho[qt.map]||(qt.map="polygon"),He("menu"),Ds(),requestAnimationFrame(ml),document.fonts?.ready.then(()=>fl())}catch(i){console.error(i),Yt("lt").textContent="\u041D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebGL 2. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0438\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."}window.DRIFT_PWA&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});window.D92={get G(){return Vt},go:He,state:qt,tick:Tu,stats:Ao,cam:xe,DO:wn,get screen(){return ve},CARS:Pe,renderer:()=>Ue,stop(){ml=()=>{}}};export{Ao as stats};
