/**
 * YouTube & YouTube Music 请求处理脚本 v1.3.0
 * 移植并优化自 Maasea/sgmodule (多密钥轮换环 + 100% 本地自托管，零第三方 Worker 依赖)
 * 适用: Egern / Surge (.sgmodule)
 * 仓库: https://github.com/ReLIFE-1/egern-modules
 */
(()=>{var nt=Object.create;var ge=Object.defineProperty;var it=Object.getOwnPropertyDescriptor;var st=Object.getOwnPropertyNames;var ot=Object.getPrototypeOf,at=Object.prototype.hasOwnProperty;var ft=(n,e,t)=>e in n?ge(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ut=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var ct=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of st(e))!at.call(n,i)&&i!==t&&ge(n,i,{get:()=>e[i],enumerable:!(r=it(e,i))||r.enumerable});return n};var h=(n,e,t)=>(t=n!=null?nt(ot(n)):{},ct(e||!n||!n.__esModule?ge(t,"default",{value:n,enumerable:!0}):t,n));var Y=(n,e,t)=>(ft(n,typeof e!="symbol"?e+"":e,t),t);var l=ut(Ae=>{"use strict";(function(n){function e(){}function t(){}var r=String.fromCharCode,i={}.toString,s=i.call(n.SharedArrayBuffer),o=i(),a=n.Uint8Array,u=a||Array,c=a?ArrayBuffer:u,d=c.isView||function(w){return w&&"length"in w},I=i.call(c.prototype);c=t.prototype;var y=n.TextEncoder,m=new(a?Uint16Array:u)(32);e.prototype.decode=function(w){if(!d(w)){var U=i.call(w);if(U!==I&&U!==s&&U!==o)throw TypeError("Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'");w=a?new u(w):w||[]}for(var x=U="",p=0,k=w.length|0,G=k-32|0,B,T,A=0,J=0,K,V=0,L=-1;p<k;){for(B=p<=G?32:k-p|0;V<B;p=p+1|0,V=V+1|0){switch(T=w[p]&255,T>>4){case 15:if(K=w[p=p+1|0]&255,K>>6!==2||247<T){p=p-1|0;break}A=(T&7)<<6|K&63,J=5,T=256;case 14:K=w[p=p+1|0]&255,A<<=6,A|=(T&15)<<6|K&63,J=K>>6===2?J+4|0:24,T=T+256&768;case 13:case 12:K=w[p=p+1|0]&255,A<<=6,A|=(T&31)<<6|K&63,J=J+7|0,p<k&&K>>6===2&&A>>J&&1114112>A?(T=A,A=A-65536|0,0<=A&&(L=(A>>10)+55296|0,T=(A&1023)+56320|0,31>V?(m[V]=L,V=V+1|0,L=-1):(K=L,L=T,T=K))):(T>>=8,p=p-T-1|0,T=65533),A=J=0,B=p<=G?32:k-p|0;default:m[V]=T;continue;case 11:case 10:case 9:case 8:}m[V]=65533}if(x+=r(m[0],m[1],m[2],m[3],m[4],m[5],m[6],m[7],m[8],m[9],m[10],m[11],m[12],m[13],m[14],m[15],m[16],m[17],m[18],m[19],m[20],m[21],m[22],m[23],m[24],m[25],m[26],m[27],m[28],m[29],m[30],m[31]),32>V&&(x=x.slice(0,V-32|0)),p<k){if(m[0]=L,V=~L>>>31,L=-1,x.length<U.length)continue}else L!==-1&&(x+=r(L));U+=x,x=""}return U},c.encode=function(w){w=w===void 0?"":""+w;var U=w.length|0,x=new u((U<<1)+8|0),p,k=0,G=!a;for(p=0;p<U;p=p+1|0,k=k+1|0){var B=w.charCodeAt(p)|0;if(127>=B)x[k]=B;else{if(2047>=B)x[k]=192|B>>6;else{e:{if(55296<=B)if(56319>=B){var T=w.charCodeAt(p=p+1|0)|0;if(56320<=T&&57343>=T){if(B=(B<<10)+T-56613888|0,65535<B){x[k]=240|B>>18,x[k=k+1|0]=128|B>>12&63,x[k=k+1|0]=128|B>>6&63,x[k=k+1|0]=128|B&63;continue}break e}B=65533}else 57343>=B&&(B=65533);!G&&p<<1<k&&p<<1<(k-7|0)&&(G=!0,T=new u(3*U),T.set(x),x=T)}x[k]=224|B>>12,x[k=k+1|0]=128|B>>6&63}x[k=k+1|0]=128|B&63}}return a?x.subarray(0,k):x.slice(0,k)},y||(n.TextDecoder=e,n.TextEncoder=t)})(""+void 0==typeof global?""+void 0==typeof globalThis?Ae:globalThis:global)});var ni=h(l(),1);var Kn=h(l(),1);var Nn=h(l());var At=h(l());function Q(n){let e=typeof n;if(e=="object"){if(Array.isArray(n))return"array";if(n===null)return"null"}return e}function Se(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}var Ut=h(l()),C="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),ee=[];for(let n=0;n<C.length;n++)ee[C[n].charCodeAt(0)]=n;ee["-".charCodeAt(0)]=C.indexOf("+");ee["_".charCodeAt(0)]=C.indexOf("/");function Z(n){let e=n.length*3/4;n[n.length-2]=="="?e-=2:n[n.length-1]=="="&&(e-=1);let t=new Uint8Array(e),r=0,i=0,s,o=0;for(let a=0;a<n.length;a++){if(s=ee[n.charCodeAt(a)],s===void 0)switch(n[a]){case"=":i=0;case`
`:case"\r":case"	":case" ":continue;default:throw Error("invalid base64 string.")}switch(i){case 0:o=s,i=1;break;case 1:t[r++]=o<<2|(s&48)>>4,o=s,i=2;break;case 2:t[r++]=(o&15)<<4|(s&60)>>2,o=s,i=3;break;case 3:t[r++]=(o&3)<<6|s,i=0;break}}if(i==1)throw Error("invalid base64 string.");return t.subarray(0,r)}function ye(n){let e="",t=0,r,i=0;for(let s=0;s<n.length;s++)switch(r=n[s],t){case 0:e+=C[r>>2],i=(r&3)<<4,t=1;break;case 1:e+=C[i|r>>4],i=(r&15)<<2,t=2;break;case 2:e+=C[i|r>>6],e+=C[r&63],t=0;break}return t&&(e+=C[i],e+="=",t==1&&(e+="=")),e}var Dt=h(l()),D;(function(n){n.symbol=Symbol.for("protobuf-ts/unknown"),n.onRead=(t,r,i,s,o)=>{(e(r)?r[n.symbol]:r[n.symbol]=[]).push({no:i,wireType:s,data:o})},n.onWrite=(t,r,i)=>{for(let{no:s,wireType:o,data:a}of n.list(r))i.tag(s,o).raw(a)},n.list=(t,r)=>{if(e(t)){let i=t[n.symbol];return r?i.filter(s=>s.no==r):i}return[]},n.last=(t,r)=>n.list(t,r).slice(-1)[0];let e=t=>t&&Array.isArray(t[n.symbol])})(D||(D={}));var b;(function(n){n[n.Varint=0]="Varint",n[n.Bit64=1]="Bit64",n[n.LengthDelimited=2]="LengthDelimited",n[n.StartGroup=3]="StartGroup",n[n.EndGroup=4]="EndGroup",n[n.Bit32=5]="Bit32"})(b||(b={}));var Xt=h(l());var $t=h(l());var Lt=h(l());function Ue(){let n=0,e=0;for(let r=0;r<28;r+=7){let i=this.buf[this.pos++];if(n|=(i&127)<<r,!(i&128))return this.assertBounds(),[n,e]}let t=this.buf[this.pos++];if(n|=(t&15)<<28,e=(t&112)>>4,!(t&128))return this.assertBounds(),[n,e];for(let r=3;r<=31;r+=7){let i=this.buf[this.pos++];if(e|=(i&127)<<r,!(i&128))return this.assertBounds(),[n,e]}throw new Error("invalid varint")}function re(n,e,t){for(let s=0;s<28;s=s+7){let o=n>>>s,a=!(!(o>>>7)&&e==0),u=(a?o|128:o)&255;if(t.push(u),!a)return}let r=n>>>28&15|(e&7)<<4,i=!!(e>>3);if(t.push((i?r|128:r)&255),!!i){for(let s=3;s<31;s=s+7){let o=e>>>s,a=!!(o>>>7),u=(a?o|128:o)&255;if(t.push(u),!a)return}t.push(e>>>31&1)}}var te=(1<<16)*(1<<16);function be(n){let e=n[0]=="-";e&&(n=n.slice(1));let t=1e6,r=0,i=0;function s(o,a){let u=Number(n.slice(o,a));i*=t,r=r*t+u,r>=te&&(i=i+(r/te|0),r=r%te)}return s(-24,-18),s(-18,-12),s(-12,-6),s(-6),[e,r,i]}function ne(n,e){if(e>>>0<=2097151)return""+(te*e+(n>>>0));let t=n&16777215,r=(n>>>24|e<<8)>>>0&16777215,i=e>>16&65535,s=t+r*6777216+i*6710656,o=r+i*8147497,a=i*2,u=1e7;s>=u&&(o+=Math.floor(s/u),s%=u),o>=u&&(a+=Math.floor(o/u),o%=u);function c(d,I){let y=d?String(d):"";return I?"0000000".slice(y.length)+y:y}return c(a,0)+c(o,a)+c(s,1)}function we(n,e){if(n>=0){for(;n>127;)e.push(n&127|128),n=n>>>7;e.push(n)}else{for(let t=0;t<9;t++)e.push(n&127|128),n=n>>7;e.push(1)}}function Ve(){let n=this.buf[this.pos++],e=n&127;if(!(n&128))return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<7,!(n&128))return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<14,!(n&128))return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<21,!(n&128))return this.assertBounds(),e;n=this.buf[this.pos++],e|=(n&15)<<28;for(let t=5;n&128&&t<10;t++)n=this.buf[this.pos++];if(n&128)throw new Error("invalid varint");return this.assertBounds(),e>>>0}var O;function lt(){let n=new DataView(new ArrayBuffer(8));O=globalThis.BigInt!==void 0&&typeof n.getBigInt64=="function"&&typeof n.getBigUint64=="function"&&typeof n.setBigInt64=="function"&&typeof n.setBigUint64=="function"?{MIN:BigInt("-9223372036854775808"),MAX:BigInt("9223372036854775807"),UMIN:BigInt("0"),UMAX:BigInt("18446744073709551615"),C:BigInt,V:n}:void 0}lt();function De(n){if(!n)throw new Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support")}var Ke=/^-?[0-9]+$/,se=4294967296,ie=2147483648,oe=class{constructor(e,t){this.lo=e|0,this.hi=t|0}isZero(){return this.lo==0&&this.hi==0}toNumber(){let e=this.hi*se+(this.lo>>>0);if(!Number.isSafeInteger(e))throw new Error("cannot convert to safe number");return e}},E=class extends oe{static from(e){if(O)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=O.C(e);case"number":if(e===0)return this.ZERO;e=O.C(e);case"bigint":if(!e)return this.ZERO;if(e<O.UMIN)throw new Error("signed value for ulong");if(e>O.UMAX)throw new Error("ulong too large");return O.V.setBigUint64(0,e,!0),new E(O.V.getInt32(0,!0),O.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!Ke.test(e))throw new Error("string is no integer");let[t,r,i]=be(e);if(t)throw new Error("signed value for ulong");return new E(r,i);case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");if(e<0)throw new Error("signed value for ulong");return new E(e,e/se)}throw new Error("unknown value "+typeof e)}toString(){return O?this.toBigInt().toString():ne(this.lo,this.hi)}toBigInt(){return De(O),O.V.setInt32(0,this.lo,!0),O.V.setInt32(4,this.hi,!0),O.V.getBigUint64(0,!0)}};E.ZERO=new E(0,0);var N=class extends oe{static from(e){if(O)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=O.C(e);case"number":if(e===0)return this.ZERO;e=O.C(e);case"bigint":if(!e)return this.ZERO;if(e<O.MIN)throw new Error("signed long too small");if(e>O.MAX)throw new Error("signed long too large");return O.V.setBigInt64(0,e,!0),new N(O.V.getInt32(0,!0),O.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!Ke.test(e))throw new Error("string is no integer");let[t,r,i]=be(e);if(t){if(i>ie||i==ie&&r!=0)throw new Error("signed long too small")}else if(i>=ie)throw new Error("signed long too large");let s=new N(r,i);return t?s.negate():s;case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");return e>0?new N(e,e/se):new N(-e,-e/se).negate()}throw new Error("unknown value "+typeof e)}isNegative(){return(this.hi&ie)!==0}negate(){let e=~this.hi,t=this.lo;return t?t=~t+1:e+=1,new N(t,e)}toString(){if(O)return this.toBigInt().toString();if(this.isNegative()){let e=this.negate();return"-"+ne(e.lo,e.hi)}return ne(this.lo,this.hi)}toBigInt(){return De(O),O.V.setInt32(0,this.lo,!0),O.V.setInt32(4,this.hi,!0),O.V.getBigInt64(0,!0)}};N.ZERO=new N(0,0);var Le={readUnknownField:!0,readerFactory:n=>new Ie(n)};function Ce(n){return n?Object.assign(Object.assign({},Le),n):Le}var Ie=class{constructor(e,t){this.varint64=Ue,this.uint32=Ve,this.buf=e,this.len=e.length,this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength),this.textDecoder=t??new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0})}tag(){let e=this.uint32(),t=e>>>3,r=e&7;if(t<=0||r<0||r>5)throw new Error("illegal tag: field no "+t+" wire type "+r);return[t,r]}skip(e){let t=this.pos;switch(e){case b.Varint:for(;this.buf[this.pos++]&128;);break;case b.Bit64:this.pos+=4;case b.Bit32:this.pos+=4;break;case b.LengthDelimited:let r=this.uint32();this.pos+=r;break;case b.StartGroup:let i;for(;(i=this.tag()[1])!==b.EndGroup;)this.skip(i);break;default:throw new Error("cant skip wire type "+e)}return this.assertBounds(),this.buf.subarray(t,this.pos)}assertBounds(){if(this.pos>this.len)throw new RangeError("premature EOF")}int32(){return this.uint32()|0}sint32(){let e=this.uint32();return e>>>1^-(e&1)}int64(){return new N(...this.varint64())}uint64(){return new E(...this.varint64())}sint64(){let[e,t]=this.varint64(),r=-(e&1);return e=(e>>>1|(t&1)<<31)^r,t=t>>>1^r,new N(e,t)}bool(){let[e,t]=this.varint64();return e!==0||t!==0}fixed32(){return this.view.getUint32((this.pos+=4)-4,!0)}sfixed32(){return this.view.getInt32((this.pos+=4)-4,!0)}fixed64(){return new E(this.sfixed32(),this.sfixed32())}sfixed64(){return new N(this.sfixed32(),this.sfixed32())}float(){return this.view.getFloat32((this.pos+=4)-4,!0)}double(){return this.view.getFloat64((this.pos+=8)-8,!0)}bytes(){let e=this.uint32(),t=this.pos;return this.pos+=e,this.assertBounds(),this.buf.subarray(t,t+e)}string(){return this.textDecoder.decode(this.bytes())}};var zt=h(l());var _t=h(l());function g(n,e){if(!n)throw new Error(e)}var ht=34028234663852886e22,mt=-34028234663852886e22,dt=4294967295,pt=2147483647,gt=-2147483648;function P(n){if(typeof n!="number")throw new Error("invalid int 32: "+typeof n);if(!Number.isInteger(n)||n>pt||n<gt)throw new Error("invalid int 32: "+n)}function j(n){if(typeof n!="number")throw new Error("invalid uint 32: "+typeof n);if(!Number.isInteger(n)||n>dt||n<0)throw new Error("invalid uint 32: "+n)}function X(n){if(typeof n!="number")throw new Error("invalid float 32: "+typeof n);if(Number.isFinite(n)&&(n>ht||n<mt))throw new Error("invalid float 32: "+n)}var qe={writeUnknownFields:!0,writerFactory:()=>new Ne};function $e(n){return n?Object.assign(Object.assign({},qe),n):qe}var Ne=class{constructor(e){this.stack=[],this.textEncoder=e??new TextEncoder,this.chunks=[],this.buf=[]}finish(){this.chunks.push(new Uint8Array(this.buf));let e=0;for(let i=0;i<this.chunks.length;i++)e+=this.chunks[i].length;let t=new Uint8Array(e),r=0;for(let i=0;i<this.chunks.length;i++)t.set(this.chunks[i],r),r+=this.chunks[i].length;return this.chunks=[],t}fork(){return this.stack.push({chunks:this.chunks,buf:this.buf}),this.chunks=[],this.buf=[],this}join(){let e=this.finish(),t=this.stack.pop();if(!t)throw new Error("invalid state, fork stack empty");return this.chunks=t.chunks,this.buf=t.buf,this.uint32(e.byteLength),this.raw(e)}tag(e,t){return this.uint32((e<<3|t)>>>0)}raw(e){return this.buf.length&&(this.chunks.push(new Uint8Array(this.buf)),this.buf=[]),this.chunks.push(e),this}uint32(e){for(j(e);e>127;)this.buf.push(e&127|128),e=e>>>7;return this.buf.push(e),this}int32(e){return P(e),we(e,this.buf),this}bool(e){return this.buf.push(e?1:0),this}bytes(e){return this.uint32(e.byteLength),this.raw(e)}string(e){let t=this.textEncoder.encode(e);return this.uint32(t.byteLength),this.raw(t)}float(e){X(e);let t=new Uint8Array(4);return new DataView(t.buffer).setFloat32(0,e,!0),this.raw(t)}double(e){let t=new Uint8Array(8);return new DataView(t.buffer).setFloat64(0,e,!0),this.raw(t)}fixed32(e){j(e);let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,e,!0),this.raw(t)}sfixed32(e){P(e);let t=new Uint8Array(4);return new DataView(t.buffer).setInt32(0,e,!0),this.raw(t)}sint32(e){return P(e),e=(e<<1^e>>31)>>>0,we(e,this.buf),this}sfixed64(e){let t=new Uint8Array(8),r=new DataView(t.buffer),i=N.from(e);return r.setInt32(0,i.lo,!0),r.setInt32(4,i.hi,!0),this.raw(t)}fixed64(e){let t=new Uint8Array(8),r=new DataView(t.buffer),i=E.from(e);return r.setInt32(0,i.lo,!0),r.setInt32(4,i.hi,!0),this.raw(t)}int64(e){let t=N.from(e);return re(t.lo,t.hi,this.buf),this}sint64(e){let t=N.from(e),r=t.hi>>31,i=t.lo<<1^r,s=(t.hi<<1|t.lo>>>31)^r;return re(i,s,this.buf),this}uint64(e){let t=E.from(e);return re(t.lo,t.hi,this.buf),this}};var Qt=h(l()),Pe={emitDefaultValues:!1,enumAsInteger:!1,useProtoFieldName:!1,prettySpaces:0},Me={ignoreUnknownFields:!1};function Je(n){return n?Object.assign(Object.assign({},Me),n):Me}function je(n){return n?Object.assign(Object.assign({},Pe),n):Pe}var tr=h(l()),ae=Symbol.for("protobuf-ts/message-type");var bn=h(l());var or=h(l());var nr=h(l());function ke(n){let e=!1,t=[];for(let r=0;r<n.length;r++){let i=n.charAt(r);i=="_"?e=!0:/\d/.test(i)?(t.push(i),e=!0):e?(t.push(i.toUpperCase()),e=!1):r==0?t.push(i.toLowerCase()):t.push(i)}return t.join("")}var f;(function(n){n[n.DOUBLE=1]="DOUBLE",n[n.FLOAT=2]="FLOAT",n[n.INT64=3]="INT64",n[n.UINT64=4]="UINT64",n[n.INT32=5]="INT32",n[n.FIXED64=6]="FIXED64",n[n.FIXED32=7]="FIXED32",n[n.BOOL=8]="BOOL",n[n.STRING=9]="STRING",n[n.BYTES=12]="BYTES",n[n.UINT32=13]="UINT32",n[n.SFIXED32=15]="SFIXED32",n[n.SFIXED64=16]="SFIXED64",n[n.SINT32=17]="SINT32",n[n.SINT64=18]="SINT64"})(f||(f={}));var F;(function(n){n[n.BIGINT=0]="BIGINT",n[n.STRING=1]="STRING",n[n.NUMBER=2]="NUMBER"})(F||(F={}));var v;(function(n){n[n.NO=0]="NO",n[n.PACKED=1]="PACKED",n[n.UNPACKED=2]="UNPACKED"})(v||(v={}));function Xe(n){var e,t,r,i;return n.localName=(e=n.localName)!==null&&e!==void 0?e:ke(n.name),n.jsonName=(t=n.jsonName)!==null&&t!==void 0?t:ke(n.name),n.repeat=(r=n.repeat)!==null&&r!==void 0?r:v.NO,n.opt=(i=n.opt)!==null&&i!==void 0?i:n.repeat||n.oneof?!1:n.kind=="message",n}var hr=h(l());var fr=h(l());function We(n){if(typeof n!="object"||n===null||!n.hasOwnProperty("oneofKind"))return!1;switch(typeof n.oneofKind){case"string":return n[n.oneofKind]===void 0?!1:Object.keys(n).length==2;case"undefined":return Object.keys(n).length==1;default:return!1}}var fe=class{constructor(e){var t;this.fields=(t=e.fields)!==null&&t!==void 0?t:[]}prepare(){if(this.data)return;let e=[],t=[],r=[];for(let i of this.fields)if(i.oneof)r.includes(i.oneof)||(r.push(i.oneof),e.push(i.oneof),t.push(i.oneof));else switch(t.push(i.localName),i.kind){case"scalar":case"enum":(!i.opt||i.repeat)&&e.push(i.localName);break;case"message":i.repeat&&e.push(i.localName);break;case"map":e.push(i.localName);break}this.data={req:e,known:t,oneofs:Object.values(r)}}is(e,t,r=!1){if(t<0)return!0;if(e==null||typeof e!="object")return!1;this.prepare();let i=Object.keys(e),s=this.data;if(i.length<s.req.length||s.req.some(o=>!i.includes(o))||!r&&i.some(o=>!s.known.includes(o)))return!1;if(t<1)return!0;for(let o of s.oneofs){let a=e[o];if(!We(a))return!1;if(a.oneofKind===void 0)continue;let u=this.fields.find(c=>c.localName===a.oneofKind);if(!u||!this.field(a[a.oneofKind],u,r,t))return!1}for(let o of this.fields)if(o.oneof===void 0&&!this.field(e[o.localName],o,r,t))return!1;return!0}field(e,t,r,i){let s=t.repeat;switch(t.kind){case"scalar":return e===void 0?t.opt:s?this.scalars(e,t.T,i,t.L):this.scalar(e,t.T,t.L);case"enum":return e===void 0?t.opt:s?this.scalars(e,f.INT32,i):this.scalar(e,f.INT32);case"message":return e===void 0?!0:s?this.messages(e,t.T(),r,i):this.message(e,t.T(),r,i);case"map":if(typeof e!="object"||e===null)return!1;if(i<2)return!0;if(!this.mapKeys(e,t.K,i))return!1;switch(t.V.kind){case"scalar":return this.scalars(Object.values(e),t.V.T,i,t.V.L);case"enum":return this.scalars(Object.values(e),f.INT32,i);case"message":return this.messages(Object.values(e),t.V.T(),r,i)}break}return!0}message(e,t,r,i){return r?t.isAssignable(e,i):t.is(e,i)}messages(e,t,r,i){if(!Array.isArray(e))return!1;if(i<2)return!0;if(r){for(let s=0;s<e.length&&s<i;s++)if(!t.isAssignable(e[s],i-1))return!1}else for(let s=0;s<e.length&&s<i;s++)if(!t.is(e[s],i-1))return!1;return!0}scalar(e,t,r){let i=typeof e;switch(t){case f.UINT64:case f.FIXED64:case f.INT64:case f.SFIXED64:case f.SINT64:switch(r){case F.BIGINT:return i=="bigint";case F.NUMBER:return i=="number"&&!isNaN(e);default:return i=="string"}case f.BOOL:return i=="boolean";case f.STRING:return i=="string";case f.BYTES:return e instanceof Uint8Array;case f.DOUBLE:case f.FLOAT:return i=="number"&&!isNaN(e);default:return i=="number"&&Number.isInteger(e)}}scalars(e,t,r,i){if(!Array.isArray(e))return!1;if(r<2)return!0;if(Array.isArray(e)){for(let s=0;s<e.length&&s<r;s++)if(!this.scalar(e[s],t,i))return!1}return!0}mapKeys(e,t,r){let i=Object.keys(e);switch(t){case f.INT32:case f.FIXED32:case f.SFIXED32:case f.SINT32:case f.UINT32:return this.scalars(i.slice(0,r).map(s=>parseInt(s)),t,r);case f.BOOL:return this.scalars(i.slice(0,r).map(s=>s=="true"?!0:s=="false"?!1:s),t,r);default:return this.scalars(i,t,r,F.STRING)}}};var Or=h(l());var pr=h(l());function S(n,e){switch(e){case F.BIGINT:return n.toBigInt();case F.NUMBER:return n.toNumber();default:return n.toString()}}var ue=class{constructor(e){this.info=e}prepare(){var e;if(this.fMap===void 0){this.fMap={};let t=(e=this.info.fields)!==null&&e!==void 0?e:[];for(let r of t)this.fMap[r.name]=r,this.fMap[r.jsonName]=r,this.fMap[r.localName]=r}}assert(e,t,r){if(!e){let i=Q(r);throw(i=="number"||i=="boolean")&&(i=r.toString()),new Error(`Cannot parse JSON ${i} for ${this.info.typeName}#${t}`)}}read(e,t,r){this.prepare();let i=[];for(let[s,o]of Object.entries(e)){let a=this.fMap[s];if(!a){if(!r.ignoreUnknownFields)throw new Error(`Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${s}`);continue}let u=a.localName,c;if(a.oneof){if(o===null&&(a.kind!=="enum"||a.T()[0]!=="google.protobuf.NullValue"))continue;if(i.includes(a.oneof))throw new Error(`Multiple members of the oneof group "${a.oneof}" of ${this.info.typeName} are present in JSON.`);i.push(a.oneof),c=t[a.oneof]={oneofKind:u}}else c=t;if(a.kind=="map"){if(o===null)continue;this.assert(Se(o),a.name,o);let d=c[u];for(let[I,y]of Object.entries(o)){this.assert(y!==null,a.name+" map value",null);let m;switch(a.V.kind){case"message":m=a.V.T().internalJsonRead(y,r);break;case"enum":if(m=this.enum(a.V.T(),y,a.name,r.ignoreUnknownFields),m===!1)continue;break;case"scalar":m=this.scalar(y,a.V.T,a.V.L,a.name);break}this.assert(m!==void 0,a.name+" map value",y);let w=I;a.K==f.BOOL&&(w=w=="true"?!0:w=="false"?!1:w),w=this.scalar(w,a.K,F.STRING,a.name).toString(),d[w]=m}}else if(a.repeat){if(o===null)continue;this.assert(Array.isArray(o),a.name,o);let d=c[u];for(let I of o){this.assert(I!==null,a.name,null);let y;switch(a.kind){case"message":y=a.T().internalJsonRead(I,r);break;case"enum":if(y=this.enum(a.T(),I,a.name,r.ignoreUnknownFields),y===!1)continue;break;case"scalar":y=this.scalar(I,a.T,a.L,a.name);break}this.assert(y!==void 0,a.name,o),d.push(y)}}else switch(a.kind){case"message":if(o===null&&a.T().typeName!="google.protobuf.Value"){this.assert(a.oneof===void 0,a.name+" (oneof member)",null);continue}c[u]=a.T().internalJsonRead(o,r,c[u]);break;case"enum":let d=this.enum(a.T(),o,a.name,r.ignoreUnknownFields);if(d===!1)continue;c[u]=d;break;case"scalar":c[u]=this.scalar(o,a.T,a.L,a.name);break}}}enum(e,t,r,i){if(e[0]=="google.protobuf.NullValue"&&g(t===null||t==="NULL_VALUE",`Unable to parse field ${this.info.typeName}#${r}, enum ${e[0]} only accepts null.`),t===null)return 0;switch(typeof t){case"number":return g(Number.isInteger(t),`Unable to parse field ${this.info.typeName}#${r}, enum can only be integral number, got ${t}.`),t;case"string":let s=t;e[2]&&t.substring(0,e[2].length)===e[2]&&(s=t.substring(e[2].length));let o=e[1][s];return typeof o>"u"&&i?!1:(g(typeof o=="number",`Unable to parse field ${this.info.typeName}#${r}, enum ${e[0]} has no value for "${t}".`),o)}g(!1,`Unable to parse field ${this.info.typeName}#${r}, cannot parse enum value from ${typeof t}".`)}scalar(e,t,r,i){let s;try{switch(t){case f.DOUBLE:case f.FLOAT:if(e===null)return 0;if(e==="NaN")return Number.NaN;if(e==="Infinity")return Number.POSITIVE_INFINITY;if(e==="-Infinity")return Number.NEGATIVE_INFINITY;if(e===""){s="empty string";break}if(typeof e=="string"&&e.trim().length!==e.length){s="extra whitespace";break}if(typeof e!="string"&&typeof e!="number")break;let o=Number(e);if(Number.isNaN(o)){s="not a number";break}if(!Number.isFinite(o)){s="too large or small";break}return t==f.FLOAT&&X(o),o;case f.INT32:case f.FIXED32:case f.SFIXED32:case f.SINT32:case f.UINT32:if(e===null)return 0;let a;if(typeof e=="number"?a=e:e===""?s="empty string":typeof e=="string"&&(e.trim().length!==e.length?s="extra whitespace":a=Number(e)),a===void 0)break;return t==f.UINT32?j(a):P(a),a;case f.INT64:case f.SFIXED64:case f.SINT64:if(e===null)return S(N.ZERO,r);if(typeof e!="number"&&typeof e!="string")break;return S(N.from(e),r);case f.FIXED64:case f.UINT64:if(e===null)return S(E.ZERO,r);if(typeof e!="number"&&typeof e!="string")break;return S(E.from(e),r);case f.BOOL:if(e===null)return!1;if(typeof e!="boolean")break;return e;case f.STRING:if(e===null)return"";if(typeof e!="string"){s="extra whitespace";break}try{encodeURIComponent(e)}catch(u){u="invalid UTF8";break}return e;case f.BYTES:if(e===null||e==="")return new Uint8Array(0);if(typeof e!="string")break;return Z(e)}}catch(o){s=o.message}this.assert(!1,i+(s?" - "+s:""),e)}};var Fr=h(l());var ce=class{constructor(e){var t;this.fields=(t=e.fields)!==null&&t!==void 0?t:[]}write(e,t){let r={},i=e;for(let s of this.fields){if(!s.oneof){let c=this.field(s,i[s.localName],t);c!==void 0&&(r[t.useProtoFieldName?s.name:s.jsonName]=c);continue}let o=i[s.oneof];if(o.oneofKind!==s.localName)continue;let a=s.kind=="scalar"||s.kind=="enum"?Object.assign(Object.assign({},t),{emitDefaultValues:!0}):t,u=this.field(s,o[s.localName],a);g(u!==void 0),r[t.useProtoFieldName?s.name:s.jsonName]=u}return r}field(e,t,r){let i;if(e.kind=="map"){g(typeof t=="object"&&t!==null);let s={};switch(e.V.kind){case"scalar":for(let[u,c]of Object.entries(t)){let d=this.scalar(e.V.T,c,e.name,!1,!0);g(d!==void 0),s[u.toString()]=d}break;case"message":let o=e.V.T();for(let[u,c]of Object.entries(t)){let d=this.message(o,c,e.name,r);g(d!==void 0),s[u.toString()]=d}break;case"enum":let a=e.V.T();for(let[u,c]of Object.entries(t)){g(c===void 0||typeof c=="number");let d=this.enum(a,c,e.name,!1,!0,r.enumAsInteger);g(d!==void 0),s[u.toString()]=d}break}(r.emitDefaultValues||Object.keys(s).length>0)&&(i=s)}else if(e.repeat){g(Array.isArray(t));let s=[];switch(e.kind){case"scalar":for(let u=0;u<t.length;u++){let c=this.scalar(e.T,t[u],e.name,e.opt,!0);g(c!==void 0),s.push(c)}break;case"enum":let o=e.T();for(let u=0;u<t.length;u++){g(t[u]===void 0||typeof t[u]=="number");let c=this.enum(o,t[u],e.name,e.opt,!0,r.enumAsInteger);g(c!==void 0),s.push(c)}break;case"message":let a=e.T();for(let u=0;u<t.length;u++){let c=this.message(a,t[u],e.name,r);g(c!==void 0),s.push(c)}break}(r.emitDefaultValues||s.length>0||r.emitDefaultValues)&&(i=s)}else switch(e.kind){case"scalar":i=this.scalar(e.T,t,e.name,e.opt,r.emitDefaultValues);break;case"enum":i=this.enum(e.T(),t,e.name,e.opt,r.emitDefaultValues,r.enumAsInteger);break;case"message":i=this.message(e.T(),t,e.name,r);break}return i}enum(e,t,r,i,s,o){if(e[0]=="google.protobuf.NullValue")return!s&&!i?void 0:null;if(t===void 0){g(i);return}if(!(t===0&&!s&&!i))return g(typeof t=="number"),g(Number.isInteger(t)),o||!e[1].hasOwnProperty(t)?t:e[2]?e[2]+e[1][t]:e[1][t]}message(e,t,r,i){return t===void 0?i.emitDefaultValues?null:void 0:e.internalJsonWrite(t,i)}scalar(e,t,r,i,s){if(t===void 0){g(i);return}let o=s||i;switch(e){case f.INT32:case f.SFIXED32:case f.SINT32:return t===0?o?0:void 0:(P(t),t);case f.FIXED32:case f.UINT32:return t===0?o?0:void 0:(j(t),t);case f.FLOAT:X(t);case f.DOUBLE:return t===0?o?0:void 0:(g(typeof t=="number"),Number.isNaN(t)?"NaN":t===Number.POSITIVE_INFINITY?"Infinity":t===Number.NEGATIVE_INFINITY?"-Infinity":t);case f.STRING:return t===""?o?"":void 0:(g(typeof t=="string"),t);case f.BOOL:return t===!1?o?!1:void 0:(g(typeof t=="boolean"),t);case f.UINT64:case f.FIXED64:g(typeof t=="number"||typeof t=="string"||typeof t=="bigint");let a=E.from(t);return a.isZero()&&!o?void 0:a.toString();case f.INT64:case f.SFIXED64:case f.SINT64:g(typeof t=="number"||typeof t=="string"||typeof t=="bigint");let u=N.from(t);return u.isZero()&&!o?void 0:u.toString();case f.BYTES:return g(t instanceof Uint8Array),t.byteLength?ye(t):o?"":void 0}}};var Pr=h(l());var Dr=h(l());function z(n,e=F.STRING){switch(n){case f.BOOL:return!1;case f.UINT64:case f.FIXED64:return S(E.ZERO,e);case f.INT64:case f.SFIXED64:case f.SINT64:return S(N.ZERO,e);case f.DOUBLE:case f.FLOAT:return 0;case f.BYTES:return new Uint8Array(0);case f.STRING:return"";default:return 0}}var le=class{constructor(e){this.info=e}prepare(){var e;if(!this.fieldNoToField){let t=(e=this.info.fields)!==null&&e!==void 0?e:[];this.fieldNoToField=new Map(t.map(r=>[r.no,r]))}}read(e,t,r,i){this.prepare();let s=i===void 0?e.len:e.pos+i;for(;e.pos<s;){let[o,a]=e.tag(),u=this.fieldNoToField.get(o);if(!u){let y=r.readUnknownField;if(y=="throw")throw new Error(`Unknown field ${o} (wire type ${a}) for ${this.info.typeName}`);let m=e.skip(a);y!==!1&&(y===!0?D.onRead:y)(this.info.typeName,t,o,a,m);continue}let c=t,d=u.repeat,I=u.localName;switch(u.oneof&&(c=c[u.oneof],c.oneofKind!==I&&(c=t[u.oneof]={oneofKind:I})),u.kind){case"scalar":case"enum":let y=u.kind=="enum"?f.INT32:u.T,m=u.kind=="scalar"?u.L:void 0;if(d){let x=c[I];if(a==b.LengthDelimited&&y!=f.STRING&&y!=f.BYTES){let p=e.uint32()+e.pos;for(;e.pos<p;)x.push(this.scalar(e,y,m))}else x.push(this.scalar(e,y,m))}else c[I]=this.scalar(e,y,m);break;case"message":if(d){let x=c[I],p=u.T().internalBinaryRead(e,e.uint32(),r);x.push(p)}else c[I]=u.T().internalBinaryRead(e,e.uint32(),r,c[I]);break;case"map":let[w,U]=this.mapEntry(u,e,r);c[I][w]=U;break}}}mapEntry(e,t,r){let i=t.uint32(),s=t.pos+i,o,a;for(;t.pos<s;){let[u,c]=t.tag();switch(u){case 1:e.K==f.BOOL?o=t.bool().toString():o=this.scalar(t,e.K,F.STRING);break;case 2:switch(e.V.kind){case"scalar":a=this.scalar(t,e.V.T,e.V.L);break;case"enum":a=t.int32();break;case"message":a=e.V.T().internalBinaryRead(t,t.uint32(),r);break}break;default:throw new Error(`Unknown field ${u} (wire type ${c}) in map entry for ${this.info.typeName}#${e.name}`)}}if(o===void 0){let u=z(e.K);o=e.K==f.BOOL?u.toString():u}if(a===void 0)switch(e.V.kind){case"scalar":a=z(e.V.T,e.V.L);break;case"enum":a=0;break;case"message":a=e.V.T().create();break}return[o,a]}scalar(e,t,r){switch(t){case f.INT32:return e.int32();case f.STRING:return e.string();case f.BOOL:return e.bool();case f.DOUBLE:return e.double();case f.FLOAT:return e.float();case f.INT64:return S(e.int64(),r);case f.UINT64:return S(e.uint64(),r);case f.FIXED64:return S(e.fixed64(),r);case f.FIXED32:return e.fixed32();case f.BYTES:return e.bytes();case f.UINT32:return e.uint32();case f.SFIXED32:return e.sfixed32();case f.SFIXED64:return S(e.sfixed64(),r);case f.SINT32:return e.sint32();case f.SINT64:return S(e.sint64(),r)}}};var _r=h(l());var he=class{constructor(e){this.info=e}prepare(){if(!this.fields){let e=this.info.fields?this.info.fields.concat():[];this.fields=e.sort((t,r)=>t.no-r.no)}}write(e,t,r){this.prepare();for(let s of this.fields){let o,a,u=s.repeat,c=s.localName;if(s.oneof){let d=e[s.oneof];if(d.oneofKind!==c)continue;o=d[c],a=!0}else o=e[c],a=!1;switch(s.kind){case"scalar":case"enum":let d=s.kind=="enum"?f.INT32:s.T;if(u)if(g(Array.isArray(o)),u==v.PACKED)this.packed(t,d,s.no,o);else for(let I of o)this.scalar(t,d,s.no,I,!0);else o===void 0?g(s.opt):this.scalar(t,d,s.no,o,a||s.opt);break;case"message":if(u){g(Array.isArray(o));for(let I of o)this.message(t,r,s.T(),s.no,I)}else this.message(t,r,s.T(),s.no,o);break;case"map":g(typeof o=="object"&&o!==null);for(let[I,y]of Object.entries(o))this.mapEntry(t,r,s,I,y);break}}let i=r.writeUnknownFields;i!==!1&&(i===!0?D.onWrite:i)(this.info.typeName,e,t)}mapEntry(e,t,r,i,s){e.tag(r.no,b.LengthDelimited),e.fork();let o=i;switch(r.K){case f.INT32:case f.FIXED32:case f.UINT32:case f.SFIXED32:case f.SINT32:o=Number.parseInt(i);break;case f.BOOL:g(i=="true"||i=="false"),o=i=="true";break}switch(this.scalar(e,r.K,1,o,!0),r.V.kind){case"scalar":this.scalar(e,r.V.T,2,s,!0);break;case"enum":this.scalar(e,f.INT32,2,s,!0);break;case"message":this.message(e,t,r.V.T(),2,s);break}e.join()}message(e,t,r,i,s){s!==void 0&&(r.internalBinaryWrite(s,e.tag(i,b.LengthDelimited).fork(),t),e.join())}scalar(e,t,r,i,s){let[o,a,u]=this.scalarInfo(t,i);(!u||s)&&(e.tag(r,o),e[a](i))}packed(e,t,r,i){if(!i.length)return;g(t!==f.BYTES&&t!==f.STRING),e.tag(r,b.LengthDelimited),e.fork();let[,s]=this.scalarInfo(t);for(let o=0;o<i.length;o++)e[s](i[o]);e.join()}scalarInfo(e,t){let r=b.Varint,i,s=t===void 0,o=t===0;switch(e){case f.INT32:i="int32";break;case f.STRING:o=s||!t.length,r=b.LengthDelimited,i="string";break;case f.BOOL:o=t===!1,i="bool";break;case f.UINT32:i="uint32";break;case f.DOUBLE:r=b.Bit64,i="double";break;case f.FLOAT:r=b.Bit32,i="float";break;case f.INT64:o=s||N.from(t).isZero(),i="int64";break;case f.UINT64:o=s||E.from(t).isZero(),i="uint64";break;case f.FIXED64:o=s||E.from(t).isZero(),r=b.Bit64,i="fixed64";break;case f.BYTES:o=s||!t.byteLength,r=b.LengthDelimited,i="bytes";break;case f.FIXED32:r=b.Bit32,i="fixed32";break;case f.SFIXED32:r=b.Bit32,i="sfixed32";break;case f.SFIXED64:o=s||N.from(t).isZero(),r=b.Bit64,i="sfixed64";break;case f.SINT32:i="sint32";break;case f.SINT64:o=s||N.from(t).isZero(),i="sint64";break}return[r,i,s||o]}};var vr=h(l());function _e(n){let e=n.messagePrototype?Object.create(n.messagePrototype):Object.defineProperty({},ae,{value:n});for(let t of n.fields){let r=t.localName;if(!t.opt)if(t.oneof)e[t.oneof]={oneofKind:void 0};else if(t.repeat)e[r]=[];else switch(t.kind){case"scalar":e[r]=z(t.T,t.L);break;case"enum":e[r]=0;break;case"map":e[r]={};break}}return e}var Hr=h(l());function M(n,e,t){let r,i=t,s;for(let o of n.fields){let a=o.localName;if(o.oneof){let u=i[o.oneof];if(u?.oneofKind==null)continue;if(r=u[a],s=e[o.oneof],s.oneofKind=u.oneofKind,r==null){delete s[a];continue}}else if(r=i[a],s=e,r==null)continue;switch(o.repeat&&(s[a].length=r.length),o.kind){case"scalar":case"enum":if(o.repeat)for(let c=0;c<r.length;c++)s[a][c]=r[c];else s[a]=r;break;case"message":let u=o.T();if(o.repeat)for(let c=0;c<r.length;c++)s[a][c]=u.create(r[c]);else s[a]===void 0?s[a]=u.create(r):u.mergePartial(s[a],r);break;case"map":switch(o.V.kind){case"scalar":case"enum":Object.assign(s[a],r);break;case"message":let c=o.V.T();for(let d of Object.keys(r))s[a][d]=c.create(r[d]);break}break}}}var tn=h(l());function Ze(n,e,t){if(e===t)return!0;if(!e||!t)return!1;for(let r of n.fields){let i=r.localName,s=r.oneof?e[r.oneof][i]:e[i],o=r.oneof?t[r.oneof][i]:t[i];switch(r.kind){case"enum":case"scalar":let a=r.kind=="enum"?f.INT32:r.T;if(!(r.repeat?Ge(a,s,o):ve(a,s,o)))return!1;break;case"map":if(!(r.V.kind=="message"?Ye(r.V.T(),me(s),me(o)):Ge(r.V.kind=="enum"?f.INT32:r.V.T,me(s),me(o))))return!1;break;case"message":let u=r.T();if(!(r.repeat?Ye(u,s,o):u.equals(s,o)))return!1;break}}return!0}var me=Object.values;function ve(n,e,t){if(e===t)return!0;if(n!==f.BYTES)return!1;let r=e,i=t;if(r.length!==i.length)return!1;for(let s=0;s<r.length;s++)if(r[s]!=i[s])return!1;return!0}function Ge(n,e,t){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(!ve(n,e[r],t[r]))return!1;return!0}function Ye(n,e,t){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(!n.equals(e[r],t[r]))return!1;return!0}var yt=Object.getOwnPropertyDescriptors(Object.getPrototypeOf({})),W=class{constructor(e,t,r){this.defaultCheckDepth=16,this.typeName=e,this.fields=t.map(Xe),this.options=r??{},this.messagePrototype=Object.create(null,Object.assign(Object.assign({},yt),{[ae]:{value:this}})),this.refTypeCheck=new fe(this),this.refJsonReader=new ue(this),this.refJsonWriter=new ce(this),this.refBinReader=new le(this),this.refBinWriter=new he(this)}create(e){let t=_e(this);return e!==void 0&&M(this,t,e),t}clone(e){let t=this.create();return M(this,t,e),t}equals(e,t){return Ze(this,e,t)}is(e,t=this.defaultCheckDepth){return this.refTypeCheck.is(e,t,!1)}isAssignable(e,t=this.defaultCheckDepth){return this.refTypeCheck.is(e,t,!0)}mergePartial(e,t){M(this,e,t)}fromBinary(e,t){let r=Ce(t);return this.internalBinaryRead(r.readerFactory(e),e.byteLength,r)}fromJson(e,t){return this.internalJsonRead(e,Je(t))}fromJsonString(e,t){let r=JSON.parse(e);return this.fromJson(r,t)}toJson(e,t){return this.internalJsonWrite(e,je(t))}toJsonString(e,t){var r;let i=this.toJson(e,t);return JSON.stringify(i,null,(r=t?.prettySpaces)!==null&&r!==void 0?r:0)}toBinary(e,t){let r=$e(t);return this.internalBinaryWrite(e,r.writerFactory(),r).finish()}internalJsonRead(e,t,r){if(e!==null&&typeof e=="object"&&!Array.isArray(e)){let i=r??this.create();return this.refJsonReader.read(e,i,t),i}throw new Error(`Unable to parse message ${this.typeName} from JSON ${Q(e)}.`)}internalJsonWrite(e,t){return this.refJsonWriter.write(e,t)}internalBinaryWrite(e,t,r){return this.refBinWriter.write(e,t,r),t}internalBinaryRead(e,t,r,i){let s=i??this.create();return this.refBinReader.read(e,s,r,t),s}};var Sn=h(l(),1);var xe=class extends W{constructor(){super("youtube.request.init.OnesieRequest",[{no:3,name:"encryptedInnertubeRequest",kind:"message",T:()=>Oe}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&M(this,t,e),t}internalBinaryRead(e,t,r,i){let s=i??this.create(),o=e.pos+t;for(;e.pos<o;){let[a,u]=e.tag();switch(a){case 3:s.encryptedInnertubeRequest=Oe.internalBinaryRead(e,e.uint32(),r,s.encryptedInnertubeRequest);break;default:let c=r.readUnknownField;if(c==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${u}) for ${this.typeName}`);let d=e.skip(u);c!==!1&&(c===!0?D.onRead:c)(this.typeName,s,a,u,d)}}return s}internalBinaryWrite(e,t,r){e.encryptedInnertubeRequest&&Oe.internalBinaryWrite(e.encryptedInnertubeRequest,t.tag(3,b.LengthDelimited).fork(),r).join();let i=r.writeUnknownFields;return i!==!1&&(i==!0?D.onWrite:i)(this.typeName,e,t),t}},ze=new xe,Te=class extends W{constructor(){super("youtube.request.init.EncryptedInnertubeRequest",[{no:2,name:"encryptedOnesieInnertubeRequest",kind:"scalar",T:12},{no:5,name:"encryptedClientKey",kind:"scalar",T:12},{no:6,name:"iv",kind:"scalar",T:12},{no:7,name:"hmac",kind:"scalar",T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.encryptedOnesieInnertubeRequest=new Uint8Array(0),t.encryptedClientKey=new Uint8Array(0),t.iv=new Uint8Array(0),t.hmac=new Uint8Array(0),e!==void 0&&M(this,t,e),t}internalBinaryRead(e,t,r,i){let s=i??this.create(),o=e.pos+t;for(;e.pos<o;){let[a,u]=e.tag();switch(a){case 2:s.encryptedOnesieInnertubeRequest=e.bytes();break;case 5:s.encryptedClientKey=e.bytes();break;case 6:s.iv=e.bytes();break;case 7:s.hmac=e.bytes();break;default:let c=r.readUnknownField;if(c==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${u}) for ${this.typeName}`);let d=e.skip(u);c!==!1&&(c===!0?D.onRead:c)(this.typeName,s,a,u,d)}}return s}internalBinaryWrite(e,t,r){e.encryptedOnesieInnertubeRequest.length&&t.tag(2,b.LengthDelimited).bytes(e.encryptedOnesieInnertubeRequest),e.encryptedClientKey.length&&t.tag(5,b.LengthDelimited).bytes(e.encryptedClientKey),e.iv.length&&t.tag(6,b.LengthDelimited).bytes(e.iv),e.hmac.length&&t.tag(7,b.LengthDelimited).bytes(e.hmac);let i=r.writeUnknownFields;return i!==!1&&(i==!0?D.onWrite:i)(this.typeName,e,t),t}},Oe=new Te;

// === ReLIFE-1 Optimized Runtime v1.3.0 (Egern / Surge .sgmodule) ===
const STORAGE_KEYS = {
  config: "YouTubeConfig"
};
const PLATFORMS = {
  video: "youtube",
  music: "youtubeMusic"
};
const KEY_HISTORY_MAX = 3;

// Deterministic 2026 ad field numbers:
// 424701016 = adSlotRenderer; 454362329 / 491441836 / 455507059 = sponsored/promoted renderers
const AD_FIELD_NOS = new Set([424701016, 454362329, 491441836, 455507059]);
// Precomputed protobuf varint tag bytes for (fieldNo << 3) | 2 for all AD_FIELD_NOS
const AD_FIELD_TAG_BYTES_LIST = Array.from(AD_FIELD_NOS, (no) => {
  let v = ((no * 8) + 2) >>> 0;
  const out = [];
  while (v > 0x7f) {
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  out.push(v);
  return out;
});
// Player unknown ad fields: 13=playerAds, 30=adBreakParams, 61=paidContentOverlay, 69=adBreakHeartbeatParams
const PLAYER_AD_UNKNOWN_FIELD_NOS = new Set([13, 30, 61, 69]);

const AD_EML_REGEX = /^(?:inline_injection_entrypoint_layout|video_display_button_group_layout|video_display_full_buttoned_layout|video_display_carousel_button_group_layout|video_display_billboard_layout|video_display_|full_width_portrait_image_layout|full_width_square_image_layout|full_width_[a-z0-9_]*image_layout|landscape_image_wide_button_layout|text_image_[a-z0-9_]*layout|banner_text_icon_buttoned_layout|shopping_item_card|product_carousel|merchandise_shelf|brand_video_|in_feed_ad|display_ad|promoted_|compact_promoted|watch_metadata_app_promo|statement_banner|app_promotion_card|mealbar_promo|ad_slot|ads_)/i;
const SHORTS_EML_REGEX = /shorts(?!_pivot_item)/i;

function asciiBytes(str) {
  const arr = new Array(str.length);
  for (let i = 0; i < str.length; i++) arr[i] = str.charCodeAt(i);
  return arr;
}

const AD_BYTE_MARKERS = [
  asciiBytes("/pagead/"),
  asciiBytes("pagead2.googlesyndication"),
  asciiBytes("/pcs/activeview"),
  asciiBytes("googleads.g.doubleclick"),
  asciiBytes("googleadservices.com"),
  asciiBytes("/api/stats/ads"),
  asciiBytes("ad_slot_metadata"),
  asciiBytes("adurl=")
];

const KEY_ALIASES = {
  captionLang: "captionLang",
  CAPTION_LANG: "captionLang",
  "字幕翻译语言": "captionLang",
  lyricLang: "lyricLang",
  LYRIC_LANG: "lyricLang",
  "歌词翻译语言": "lyricLang",
  subtitleMode: "subtitleMode",
  "字幕显示模式": "subtitleMode",
  blockUpload: "blockUpload",
  BLOCK_UPLOAD: "blockUpload",
  "屏蔽上传按钮": "blockUpload",
  blockImmersive: "blockImmersive",
  BLOCK_IMMERSIVE: "blockImmersive",
  "屏蔽选段按钮": "blockImmersive",
  blockShorts: "blockShorts",
  BLOCK_SHORTS: "blockShorts",
  "屏蔽Shorts按钮": "blockShorts",
  umpMode: "umpMode",
  UMP_MODE: "umpMode",
  "UMP解密模式": "umpMode",
  debug: "debug",
  DEBUG: "debug",
  "启用调试模式": "debug"
};

const LANG_ALIASES = {
  off: "off",
  none: "off",
  false: "off",
  und: "off",
  "关闭": "off",
  "关": "off",
  "zh-cn": "zh-Hans",
  "zh_cn": "zh-Hans",
  "zh-hans": "zh-Hans",
  "zh_hans": "zh-Hans",
  "zh-sg": "zh-Hans",
  "zh": "zh-Hans",
  "cn": "zh-Hans",
  "简体中文": "zh-Hans",
  "中文（简体）": "zh-Hans",
  "中文(简体)": "zh-Hans",
  "简体": "zh-Hans",
  "zh-tw": "zh-Hant",
  "zh_tw": "zh-Hant",
  "zh-hk": "zh-Hant",
  "zh_hk": "zh-Hant",
  "zh-mo": "zh-Hant",
  "zh-hant": "zh-Hant",
  "zh_hant": "zh-Hant",
  "tw": "zh-Hant",
  "繁体中文": "zh-Hant",
  "繁體中文": "zh-Hant",
  "中文（繁體）": "zh-Hant",
  "中文(繁體)": "zh-Hant",
  "中文（繁体）": "zh-Hant",
  "繁体": "zh-Hant",
  "英语": "en",
  "英文": "en",
  "日语": "ja",
  "日文": "ja",
  "韩语": "ko",
  "韩文": "ko"
};

function toUint8Array(data) {
  if (!data) return null;
  if (data instanceof Uint8Array) return data;
  if (typeof ArrayBuffer !== "undefined") {
    if (data instanceof ArrayBuffer) return new Uint8Array(data);
    if (ArrayBuffer.isView && ArrayBuffer.isView(data)) {
      return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    }
  }
  return null;
}

function toExactUint8Array(data) {
  const bytes = toUint8Array(data);
  if (!bytes) return null;
  if (bytes.byteOffset !== 0 || bytes.byteLength !== bytes.buffer.byteLength) {
    return bytes.slice();
  }
  return bytes;
}

function toArrayBuffer(data) {
  const bytes = toUint8Array(data);
  if (!bytes) return null;
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function concatBytes(chunks) {
  let total = 0;
  for (let i = 0; i < chunks.length; i++) total += chunks[i].length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (let i = 0; i < chunks.length; i++) {
    out.set(chunks[i], offset);
    offset += chunks[i].length;
  }
  return out;
}

function isUnresolvedPlaceholder(val) {
  if (typeof val !== "string") return false;
  const s = val.trim();
  if (!s) return false;
  if (s.includes("{{{") && s.includes("}}}")) return true;
  if (/^\{[a-zA-Z0-9_\u4e00-\u9fa5.-]+\}$/.test(s)) return true;
  return false;
}

function parseBool(val, fallback) {
  if (typeof val === "boolean") return val;
  if (typeof val === "number") return val !== 0;
  if (typeof val === "string") {
    if (isUnresolvedPlaceholder(val)) return fallback;
    const lower = val.trim().toLowerCase();
    if (lower === "true" || lower === "1" || lower === "on" || lower === "yes") return true;
    if (lower === "false" || lower === "0" || lower === "off" || lower === "no") return false;
  }
  return fallback;
}

function parseString(val, fallback) {
  if (typeof val !== "string") return fallback;
  const trimmed = val.trim();
  if (!trimmed || isUnresolvedPlaceholder(trimmed)) return fallback;
  return trimmed;
}

function normalizeLangCode(val) {
  if (typeof val !== "string") return "off";
  const trimmed = val.trim();
  if (!trimmed || isUnresolvedPlaceholder(trimmed)) return "off";
  const lower = trimmed.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(LANG_ALIASES, lower)) return LANG_ALIASES[lower];
  if (Object.prototype.hasOwnProperty.call(LANG_ALIASES, trimmed)) return LANG_ALIASES[trimmed];
  return trimmed;
}

function getLangBase(code) {
  const norm = normalizeLangCode(code);
  if (norm === "off") return "";
  return norm.split(/[-_]/)[0].toLowerCase();
}

function toGoogleTranslateLang(val) {
  const norm = normalizeLangCode(val);
  if (norm === "off") return "off";
  if (norm === "zh-Hans") return "zh-CN";
  if (norm === "zh-Hant") return "zh-TW";
  return norm;
}

function safeDecodeURIComponent(str) {
  try {
    return decodeURIComponent(String(str).replace(/\+/g, " "));
  } catch (_) {
    return String(str);
  }
}

function stripOuterQuotes(str) {
  let s = str.trim();
  while (s.length >= 2) {
    const first = s[0];
    const last = s[s.length - 1];
    if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
      const inner = s.slice(1, -1).trim();
      if (inner.startsWith("{") || inner.includes("=") || inner.includes('\\"')) {
        s = inner;
        continue;
      }
    }
    break;
  }
  return s;
}

function sanitizeJsonPlaceholders(raw) {
  return raw
    .replace(/"\{\{\{[^}]+\}\}\}"/g, "null")
    .replace(/\{\{\{[^}]+\}\}\}/g, "null")
    .replace(/"\{[a-zA-Z0-9_\u4e00-\u9fa5.-]+\}"/g, "null")
    .replace(/\{[a-zA-Z0-9_\u4e00-\u9fa5.-]+\}/g, "null");
}

function parseArgString(rawInput, onWarn) {
  if (typeof rawInput !== "string") return null;
  let raw = stripOuterQuotes(rawInput);
  if (!raw) return null;

  if (raw.startsWith("{") || raw.includes('\\"')) {
    const candidates = [raw];
    if (raw.includes('\\"')) {
      candidates.push(raw.replace(/\\"/g, '"').replace(/\\\\/g, "\\"));
    }
    for (const candidate of candidates) {
      const trimmed = stripOuterQuotes(candidate);
      if (!trimmed.startsWith("{")) continue;
      try {
        const parsed = JSON.parse(sanitizeJsonPlaceholders(trimmed));
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
      } catch (_) {}
      const fallbackObj = {};
      const pairRe = /"?([a-zA-Z0-9_\u4e00-\u9fa5-]+)"?\s*:\s*(?:"([^"]*)"|'([^']*)'|([^,}\s]+))/g;
      let match;
      let matchedAny = false;
      while ((match = pairRe.exec(trimmed)) !== null) {
        matchedAny = true;
        fallbackObj[match[1]] = match[2] !== undefined ? match[2] : (match[3] !== undefined ? match[3] : match[4]);
      }
      if (matchedAny) return fallbackObj;
    }
    if (onWarn) onWarn("Failed to parse JSON argument: " + rawInput);
    return null;
  }

  if (raw.includes("=")) {
    const out = {};
    const sep = raw.includes("&") ? "&" : ",";
    for (const part of raw.split(sep)) {
      const eq = part.indexOf("=");
      if (eq <= 0) continue;
      const k = safeDecodeURIComponent(part.slice(0, eq).trim());
      let v = safeDecodeURIComponent(part.slice(eq + 1).trim());
      if (v.length >= 2 && ((v[0] === '"' && v[v.length - 1] === '"') || (v[0] === "'" && v[v.length - 1] === "'"))) {
        v = v.slice(1, -1);
      }
      out[k] = v;
    }
    return Object.keys(out).length ? out : null;
  }

  return null;
}

// Lookahead-free JS probe-frame detector for /initplayback:
// Matches prewarm/discovery probes carrying owc=1|yes, pai=0, pvi=0 without rn=/ack=
function isInitPlaybackProbe(url) {
  if (!url) return false;
  const qIdx = url.indexOf("?");
  if (qIdx < 0) return false;
  const hIdx = url.indexOf("#", qIdx);
  const qs = "&" + (hIdx >= 0 ? url.slice(qIdx + 1, hIdx) : url.slice(qIdx + 1));
  if (/&(?:rn|ack)=/i.test(qs)) return false;
  return (
    /&owc=(?:1|yes)(?:&|$)/i.test(qs) &&
    /&pai=0(?:&|$)/i.test(qs) &&
    /&pvi=0(?:&|$)/i.test(qs)
  );
}

function extractEndpointPath(url) {
  if (!url) return "";
  const m = String(url).match(/\/youtubei\/v1\/([^?#]+)/i);
  return m ? m[1].replace(/\/+$/, "").toLowerCase() : "";
}

function shortUrlForLog(url) {
  if (!url) return "";
  const s = String(url);
  return s.length > 140 ? s.slice(0, 140) + "..." : s;
}

function createClient(name) {
  const isQuanX = typeof $task !== "undefined";
  const hasCtx = typeof ctx !== "undefined" && ctx !== null;
  const rawReq = typeof $request !== "undefined" ? $request : hasCtx ? ctx.request : null;
  const rawResp = typeof $response !== "undefined" ? $response : hasCtx ? ctx.response : null;

  const client = {
    name,
    isDebug: false,
    isQuanX,
    rawReq,
    rawResp,
    log(msg) {
      const text = typeof msg === "object" ? JSON.stringify(msg) : String(msg);
      console.log("[" + name + "] " + text);
    },
    debug(msg) {
      if (!this.isDebug) return;
      this.log(msg);
    },
    getUrl() {
      return (rawReq && rawReq.url) ? String(rawReq.url) : "";
    },
    getMethod() {
      return (rawReq && rawReq.method) ? String(rawReq.method).toUpperCase() : "";
    },
    getHeaders(target) {
      const src = target || rawReq;
      return (src && src.headers && typeof src.headers === "object") ? { ...src.headers } : {};
    },
    getHeader(headerName, target) {
      const headers = (target || rawReq)?.headers;
      if (!headers || typeof headers !== "object") return "";
      const lower = String(headerName).toLowerCase();
      for (const k of Object.keys(headers)) {
        if (k.toLowerCase() === lower) {
          const v = headers[k];
          return v == null ? "" : String(v);
        }
      }
      return "";
    },
    getStatus() {
      const s = rawResp ? (rawResp.status ?? rawResp.statusCode ?? 200) : 200;
      if (typeof s === "number" && Number.isFinite(s)) return s;
      const m = String(s).match(/\b(\d{3})\b/);
      return m ? Number(m[1]) : 200;
    },
    getPlatform() {
      const ua = this.getHeader("user-agent").toLowerCase();
      if (ua.includes("music")) return PLATFORMS.music;
      const url = this.getUrl();
      if (/[?&]c=(?:ios_music|android_music|web_remix)(?:&|$)/i.test(url)) return PLATFORMS.music;
      const clientName = this.getHeader("x-youtube-client-name").trim();
      if (clientName === "26" || clientName === "21" || clientName === "67") return PLATFORMS.music;
      return PLATFORMS.video;
    },
    getBodyBytes(source) {
      const obj = source || rawResp;
      if (!obj) return null;
      return toUint8Array(obj.bodyBytes ?? obj.body);
    },
    getBodyInfo(source) {
      const obj = source || rawResp;
      if (!obj) return "none";
      const val = obj.bodyBytes !== undefined ? obj.bodyBytes : obj.body;
      if (val === undefined) return "undefined";
      if (val === null) return "null";
      if (typeof val === "string") return "string(" + val.length + ")";
      const ctor = val.constructor ? val.constructor.name : typeof val;
      const len = val.byteLength ?? val.length ?? "?";
      return ctor + "(" + len + ")";
    },
    getVal(key) {
      const readers = [
        () => (typeof $persistentStore !== "undefined" && typeof $persistentStore.read === "function" ? $persistentStore.read(key) : null),
        () => (typeof $prefs !== "undefined" && typeof $prefs.valueForKey === "function" ? $prefs.valueForKey(key) : null),
        () => (hasCtx && ctx.storage && typeof ctx.storage.get === "function" ? ctx.storage.get(key) : null)
      ];
      for (const read of readers) {
        try {
          const val = read();
          if (val !== undefined && val !== null && val !== "") return val;
        } catch (_) {}
      }
      return null;
    },
    setVal(key, val) {
      const str = String(val);
      let ok = false;
      try {
        if (typeof $persistentStore !== "undefined" && typeof $persistentStore.write === "function") {
          ok = Boolean($persistentStore.write(str, key)) || ok;
        }
      } catch (_) {}
      try {
        if (typeof $prefs !== "undefined" && typeof $prefs.setValueForKey === "function") {
          ok = Boolean($prefs.setValueForKey(str, key)) || ok;
        }
      } catch (_) {}
      try {
        if (hasCtx && ctx.storage && typeof ctx.storage.set === "function") {
          ctx.storage.set(key, str);
          ok = true;
        }
      } catch (_) {}
      if (!ok) this.debug("setVal returned false for key=" + key);
      return ok;
    },
    getJSON(key, fallback) {
      const raw = this.getVal(key);
      if (raw == null || raw === "") return fallback;
      try {
        return typeof raw === "string" ? JSON.parse(raw) : raw;
      } catch (e) {
        this.debug("getJSON parse error for " + key + ": " + e);
        return fallback;
      }
    },
    setJSON(key, obj) {
      try {
        return this.setVal(key, JSON.stringify(obj));
      } catch (e) {
        this.debug("setJSON error for " + key + ": " + e);
        return false;
      }
    },
    decodeParams(defaults) {
      const out = { ...defaults };
      const applyObj = (src) => {
        if (!src || typeof src !== "object" || Array.isArray(src)) return;
        for (const [rawKey, rawVal] of Object.entries(src)) {
          const mappedKey = KEY_ALIASES[rawKey] || (rawKey in out ? rawKey : null);
          if (!mappedKey || !(mappedKey in out)) continue;
          if (rawVal === undefined || rawVal === null) continue;
          if (typeof rawVal === "string" && isUnresolvedPlaceholder(rawVal)) continue;

          if (typeof out[mappedKey] === "boolean") {
            out[mappedKey] = parseBool(rawVal, out[mappedKey]);
          } else if (mappedKey === "captionLang" || mappedKey === "lyricLang") {
            out[mappedKey] = normalizeLangCode(String(rawVal));
          } else {
            out[mappedKey] = parseString(String(rawVal), out[mappedKey]);
          }
        }
      };

      const warnings = [];
      if (typeof $argument !== "undefined" && $argument !== null) {
        if (typeof $argument === "object") {
          applyObj($argument);
        } else if (typeof $argument === "string") {
          applyObj(parseArgString($argument, (m) => warnings.push(m)));
        }
      }

      if (typeof out.umpMode === "string") {
        out.umpMode = out.umpMode.toLowerCase();
      }

      this.isDebug = Boolean(out.debug);
      if (this.isDebug) {
        for (const w of warnings) this.debug(w);
        this.debug("params=" + JSON.stringify(out));
      }
      return out;
    },
    exit() {
      $done({});
    },
    done(payload) {
      if (!payload || typeof payload !== "object") {
        $done({});
        return;
      }
      if (isQuanX) {
        const src = payload.response ?? payload;
        const qx = {};
        for (const [k, v] of Object.entries(src)) {
          if (k === "status") {
            qx.status = typeof v === "number" ? "HTTP/1.1 " + v : v;
          } else if (k === "bodyBytes") {
            qx.bodyBytes = toArrayBuffer(v);
          } else if (k === "body" && v instanceof Uint8Array) {
            qx.bodyBytes = toArrayBuffer(v);
          } else {
            qx[k] = v;
          }
        }
        $done(qx);
        return;
      }

      if (payload.response && typeof payload.response === "object") {
        const resp = { ...payload.response };
        if (resp.bodyBytes !== undefined) {
          resp.body = toExactUint8Array(resp.bodyBytes);
          delete resp.bodyBytes;
        } else if (resp.body instanceof Uint8Array) {
          resp.body = toExactUint8Array(resp.body);
        }
        $done({ response: resp });
        return;
      }

      const out = { ...payload };
      if (out.bodyBytes !== undefined) {
        out.body = toExactUint8Array(out.bodyBytes);
        delete out.bodyBytes;
      } else if (out.body instanceof Uint8Array) {
        out.body = toExactUint8Array(out.body);
      }
      $done(out);
    },
    fetch(options) {
      const timeoutMs = options.timeout || 6000;
      const methodUpper = (options.method || "GET").toUpperCase();
      const headers = options.headers || {};
      const body = options.body;
      return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            reject(new Error("fetch timeout"));
          }
        }, timeoutMs);
        const ok = (res) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(res);
          }
        };
        const fail = (err) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        };
        try {
          if (isQuanX) {
            const req = { url: options.url, method: methodUpper, headers };
            if (body !== undefined) req.body = body;
            $task.fetch(req)
              .then((resp) => ok({ status: resp.statusCode ?? resp.status ?? 200, headers: resp.headers || {}, body: resp.body || "" }))
              .catch(fail);
          } else if (typeof $httpClient !== "undefined") {
            const method = methodUpper.toLowerCase();
            const req = { url: options.url, headers, timeout: Math.ceil(timeoutMs / 1000) };
            if (body !== undefined) req.body = body;
            $httpClient[method](req, (err, resp, respBody) => {
              if (err) {
                fail(err);
                return;
              }
              ok({ status: resp?.status ?? resp?.statusCode ?? 200, headers: resp?.headers || {}, body: respBody || "" });
            });
          } else if (typeof fetch === "function") {
            const init = { method: methodUpper, headers };
            if (body !== undefined) init.body = body;
            fetch(options.url, init)
              .then(async (resp) => ok({ status: resp.status, headers: {}, body: await resp.text() }))
              .catch(fail);
          } else {
            fail(new Error("No HTTP client available"));
          }
        } catch (e) {
          fail(e);
        }
      });
    }
  };

  return client;
}

function loadConfig(client) {
  const cfg = client.getJSON(STORAGE_KEYS.config, {});
  return (cfg && typeof cfg === "object" && !Array.isArray(cfg)) ? cfg : {};
}

function saveConfig(client, cfg) {
  client.debug("saveConfig keys=" + Object.keys(cfg).join(","));
  client.setJSON(STORAGE_KEYS.config, cfg);
}

// Multi-key rotation ring: keep current + up to 3 previous keys so in-flight initplayback never breaks
function isValidKeyPair(item) {
  return Boolean(
    item &&
    typeof item === "object" &&
    typeof item.clientKey === "string" &&
    item.clientKey.length > 0 &&
    item.clientKey.length <= 5500 &&
    typeof item.encryptKey === "string" &&
    item.encryptKey.length > 0 &&
    item.encryptKey.length <= 5500
  );
}

function getKeyCandidates(entry) {
  if (!entry || typeof entry !== "object") return [];
  const rawList = [entry];
  if (Array.isArray(entry.previous)) {
    for (const prev of entry.previous.slice(0, KEY_HISTORY_MAX)) {
      rawList.push(prev);
    }
  }
  const seen = new Set();
  const out = [];
  for (const item of rawList) {
    if (!isValidKeyPair(item)) continue;
    const sig = item.clientKey + "|" + item.encryptKey;
    if (seen.has(sig)) continue;
    seen.add(sig);
    out.push({ clientKey: item.clientKey, encryptKey: item.encryptKey });
  }
  return out;
}

// Try primary platform keys first, then the other platform as read-only fallback
function getAllPlatformKeyCandidates(config, primaryPlatform) {
  const otherPlatform = primaryPlatform === PLATFORMS.music ? PLATFORMS.video : PLATFORMS.music;
  const ordered = [primaryPlatform, otherPlatform];
  const seen = new Set();
  const out = [];
  for (const plat of ordered) {
    const list = getKeyCandidates(config && config[plat]);
    for (const item of list) {
      const sig = item.clientKey + "|" + item.encryptKey;
      if (seen.has(sig)) continue;
      seen.add(sig);
      out.push({ clientKey: item.clientKey, encryptKey: item.encryptKey, platform: plat });
    }
  }
  return out;
}

function pushPlatformKey(config, platform, clientKey, encryptKey) {
  const cur = config[platform];
  if (cur && cur.clientKey === clientKey && cur.encryptKey === encryptKey) {
    if (cur.needsRefresh) {
      delete cur.needsRefresh;
      return true;
    }
    return false;
  }
  const previous = getKeyCandidates(cur)
    .filter((k) => k.clientKey !== clientKey || k.encryptKey !== encryptKey)
    .slice(0, KEY_HISTORY_MAX);
  config[platform] = previous.length
    ? { clientKey, encryptKey, previous }
    : { clientKey, encryptKey };
  return true;
}

// Re-read fresh config to avoid clobbering concurrent key writes; mark needsRefresh instead of
// deleting the newest key to promote already-failed older keys.
function markPlatformKeyNeedsRefresh(client, platform, clearIfEmpty) {
  const latest = loadConfig(client);
  const cur = latest[platform];
  if (!cur || typeof cur !== "object") return;
  if (clearIfEmpty && getKeyCandidates(cur).length === 0) {
    delete latest[platform];
    saveConfig(client, latest);
    return;
  }
  if (cur.needsRefresh) return;
  cur.needsRefresh = true;
  saveConfig(client, latest);
}

function needsKeyRefresh(config, platform) {
  const entry = config && config[platform];
  return getKeyCandidates(entry).length === 0 || Boolean(entry && entry.needsRefresh);
}

function bytesEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function iterateObj(root, targetKey, visitor) {
  const stack = (root !== null && typeof root === "object") ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (k === targetKey && visitor(node)) return;
      const val = node[k];
      if (val !== null && typeof val === "object" && !(ArrayBuffer.isView && ArrayBuffer.isView(val))) {
        stack.push(val);
      }
    }
  }
}

function containsBytes(bytes, pat) {
  if (!bytes || bytes.length < pat.length) return false;
  const n = pat.length;
  const len = bytes.length;
  const shift = new Int32Array(256).fill(n + 1);
  for (let i = 0; i < n; i++) shift[pat[i]] = n - i;
  let pos = 0;
  while (pos <= len - n) {
    let ok = true;
    for (let j = 0; j < n; j++) {
      if (bytes[pos + j] !== pat[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
    pos += shift[bytes[pos + n]] || (n + 1);
  }
  return false;
}

function containsAdMarker(bytes) {
  if (!bytes || bytes.length < 6) return false;
  for (let i = 0; i < AD_BYTE_MARKERS.length; i++) {
    if (containsBytes(bytes, AD_BYTE_MARKERS[i])) return true;
  }
  return false;
}

function readVarint32(buf, pos, end) {
  let value = 0;
  let shift = 0;
  while (pos < end && shift < 35) {
    const b = buf[pos++];
    value |= (b & 0x7f) << shift;
    if ((b & 0x80) === 0) return { value: value >>> 0, pos };
    shift += 7;
  }
  return null;
}

function encodeVarint32(val) {
  let v = val >>> 0;
  const out = [];
  while (v > 0x7f) {
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  out.push(v);
  return new Uint8Array(out);
}

// Unwrap protobuf-ts e.skip(2) unknown bytes ([lenVarint || payload]) -> payload subarray
function unwrapUnknownLd(data) {
  if (!data || data.length === 0) return null;
  const lenInfo = readVarint32(data, 0, data.length);
  if (!lenInfo) return null;
  const payloadEnd = lenInfo.pos + lenInfo.value;
  if (payloadEnd !== data.length) return null;
  return data.subarray(lenInfo.pos, payloadEnd);
}

function wrapUnknownLd(payload) {
  const lenBytes = encodeVarint32(payload.length);
  const out = new Uint8Array(lenBytes.length + payload.length);
  out.set(lenBytes, 0);
  out.set(payload, lenBytes.length);
  return out;
}

function containsAdFieldTag(bytes) {
  if (!bytes || bytes.length < 5) return false;
  for (let i = 0; i < AD_FIELD_TAG_BYTES_LIST.length; i++) {
    if (containsBytes(bytes, AD_FIELD_TAG_BYTES_LIST[i])) return true;
  }
  return false;
}

// Wire-safe recursive TLV pruner for AD_FIELD_NOS (esp. 424701016 adSlotRenderer) inside unmapped containers.
// Validates every TLV across the entire buffer; aborts losslessly if any byte is not valid proto3 TLV.
function pruneWireAdSlots(payload, depth, stats) {
  if (!payload || payload.length < 5 || depth > 12) return null;
  if (!containsAdFieldTag(payload)) return null;

  const end = payload.length;
  let pos = 0;
  let changed = false;
  const keptChunks = [];

  while (pos < end) {
    const tlvStart = pos;
    const tagInfo = readVarint32(payload, pos, end);
    if (!tagInfo) return null;
    const tag = tagInfo.value;
    const fieldNo = tag >>> 3;
    const wireType = tag & 7;
    if (fieldNo === 0 || wireType === 3 || wireType === 4 || wireType > 5) return null;
    pos = tagInfo.pos;

    if (wireType === 0) {
      let count = 0;
      while (pos < end && (payload[pos] & 0x80) !== 0) {
        pos++;
        if (++count >= 10) return null;
      }
      if (pos >= end) return null;
      pos++;
      keptChunks.push(payload.subarray(tlvStart, pos));
    } else if (wireType === 1) {
      if (pos + 8 > end) return null;
      pos += 8;
      keptChunks.push(payload.subarray(tlvStart, pos));
    } else if (wireType === 5) {
      if (pos + 4 > end) return null;
      pos += 4;
      keptChunks.push(payload.subarray(tlvStart, pos));
    } else if (wireType === 2) {
      const lenInfo = readVarint32(payload, pos, end);
      if (!lenInfo) return null;
      const valStart = lenInfo.pos;
      const valEnd = valStart + lenInfo.value;
      if (valEnd > end) return null;
      pos = valEnd;

      if (AD_FIELD_NOS.has(fieldNo)) {
        changed = true;
        if (stats) stats.tlvPruned++;
        continue;
      }

      const child = payload.subarray(valStart, valEnd);
      const prunedChild = containsAdFieldTag(child)
        ? pruneWireAdSlots(child, depth + 1, stats)
        : null;
      if (prunedChild !== null) {
        changed = true;
        if (prunedChild.length === 0) {
          // Thin wrapper held only the pruned adSlotRenderer; drop empty wrapper cleanly
          continue;
        }
        const tagBytes = payload.subarray(tlvStart, tagInfo.pos);
        const newLenBytes = encodeVarint32(prunedChild.length);
        keptChunks.push(tagBytes, newLenBytes, prunedChild);
      } else {
        keptChunks.push(payload.subarray(tlvStart, valEnd));
      }
    }
  }

  if (pos !== end || !changed) return null;
  return keptChunks.length === 0 ? new Uint8Array(0) : concatBytes(keptChunks);
}

function pruneAdSlotsInUnknowns(root, unknownHandler, stats) {
  if (!root || !unknownHandler || !unknownHandler.symbol) return false;
  let changed = false;
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node || typeof node !== "object" || (ArrayBuffer.isView && ArrayBuffer.isView(node))) continue;

    const uList = node[unknownHandler.symbol];
    if (Array.isArray(uList) && uList.length > 0) {
      for (let i = uList.length - 1; i >= 0; i--) {
        const entry = uList[i];
        if (!entry || entry.wireType !== 2 || !entry.data) continue;
        if (AD_FIELD_NOS.has(entry.no)) {
          uList.splice(i, 1);
          changed = true;
          if (stats) stats.tlvPruned++;
          continue;
        }
        if (containsAdFieldTag(entry.data)) {
          const payload = unwrapUnknownLd(entry.data);
          if (!payload) continue;
          const pruned = pruneWireAdSlots(payload, 0, stats);
          if (pruned !== null) {
            if (pruned.length === 0) {
              uList.splice(i, 1);
            } else {
              entry.data = wrapUnknownLd(pruned);
            }
            changed = true;
          }
        }
      }
    }

    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      const val = node[keys[i]];
      if (val !== null && typeof val === "object" && !(ArrayBuffer.isView && ArrayBuffer.isView(val))) {
        stack.push(val);
      }
    }
  }
  return changed;
}

// Deterministic 2026 Feed Ad Detector (no whiteNo/blackNo cache poisoning; scans all unknowns & children)
function isFeedItemAd(item, unknownHandler, options) {
  if (!item || typeof item !== "object") return false;
  const blockShorts = Boolean(options && options.blockShorts);
  const seenEmls = options && options.stats && Array.isArray(options.stats.seenEmls) ? options.stats.seenEmls : null;

  const stack = [item];
  while (stack.length) {
    const node = stack.pop();
    if (!node || typeof node !== "object" || (ArrayBuffer.isView && ArrayBuffer.isView(node))) continue;

    if (node.layoutRender && typeof node.layoutRender.eml === "string") {
      const eml = node.layoutRender.eml.split("|")[0].trim();
      if (eml) {
        if (AD_EML_REGEX.test(eml)) return true;
        if (blockShorts && SHORTS_EML_REGEX.test(eml)) return true;
        if (seenEmls && seenEmls.length < 10 && !seenEmls.includes(eml)) seenEmls.push(eml);
      }
    }

    const uList = unknownHandler.list(node);
    if (Array.isArray(uList) && uList.length > 0) {
      for (let i = 0; i < uList.length; i++) {
        const entry = uList[i];
        if (!entry || entry.wireType !== 2) continue;
        if (AD_FIELD_NOS.has(entry.no) || containsAdMarker(entry.data)) {
          return true;
        }
      }
    }

    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      const val = node[keys[i]];
      if (val !== null && typeof val === "object" && !(ArrayBuffer.isView && ArrayBuffer.isView(val))) {
        stack.push(val);
      }
    }
  }
  return false;
}

function stripFeedAds(msg, unknownHandler, options) {
  if (!msg || typeof msg !== "object") return false;
  const stats = (options && options.stats) || {
    richRemoved: 0,
    sectionRemoved: 0,
    emptySectionPruned: 0,
    tlvPruned: 0,
    seenEmls: []
  };
  const opts = { blockShorts: Boolean(options && options.blockShorts), stats };
  const emptiedItemSections = new WeakSet();
  let changed = false;

  // 1. Strip ads inside richItemContents (ItemSectionRenderer / ReelShelfRenderer)
  iterateObj(msg, "richItemContents", (node) => {
    const items = node.richItemContents;
    if (!Array.isArray(items) || items.length === 0) return false;
    const origLen = items.length;
    for (let i = items.length - 1; i >= 0; i--) {
      if (isFeedItemAd(items[i], unknownHandler, opts)) {
        items.splice(i, 1);
        stats.richRemoved++;
        changed = true;
      }
    }
    if (origLen > 0 && items.length === 0) {
      emptiedItemSections.add(node);
    }
    return false;
  });

  // 2. Strip direct ad renderers & emptied itemSectionRenderers in sectionListSupportedRenderers
  iterateObj(msg, "sectionListSupportedRenderers", (node) => {
    const list = node.sectionListSupportedRenderers;
    if (!Array.isArray(list) || list.length === 0) return false;
    for (let i = list.length - 1; i >= 0; i--) {
      const sr = list[i];
      if (!sr || typeof sr !== "object") continue;
      if (sr.itemSectionRenderer && emptiedItemSections.has(sr.itemSectionRenderer)) {
        list.splice(i, 1);
        stats.emptySectionPruned++;
        changed = true;
      } else if (!sr.itemSectionRenderer && isFeedItemAd(sr, unknownHandler, opts)) {
        list.splice(i, 1);
        stats.sectionRemoved++;
        changed = true;
      }
    }
    return false;
  });

  // 3. Wire-safe TLV pruning of 424701016 (adSlotRenderer) in unmapped 2026 containers
  if (pruneAdSlotsInUnknowns(msg, unknownHandler, stats)) {
    changed = true;
  }

  return changed;
}

function stripPlayerAdFields(player, unknownHandler) {
  const result = { changed: false, adPlacements: 0, adSlots: 0, tracking: 0, unknownAds: 0 };
  if (!player || typeof player !== "object") return result;

  if (Array.isArray(player.adPlacements) && player.adPlacements.length > 0) {
    result.adPlacements = player.adPlacements.length;
    player.adPlacements.length = 0;
    result.changed = true;
  }
  if (Array.isArray(player.adSlots) && player.adSlots.length > 0) {
    result.adSlots = player.adSlots.length;
    player.adSlots.length = 0;
    result.changed = true;
  }
  if (player.playbackTracking && "pageadViewthroughconversion" in player.playbackTracking && player.playbackTracking.pageadViewthroughconversion !== undefined) {
    delete player.playbackTracking.pageadViewthroughconversion;
    result.tracking = 1;
    result.changed = true;
  }
  if (unknownHandler && unknownHandler.symbol) {
    const list = player[unknownHandler.symbol];
    if (Array.isArray(list)) {
      for (let i = list.length - 1; i >= 0; i--) {
        const entry = list[i];
        if (entry && entry.wireType === 2 && PLAYER_AD_UNKNOWN_FIELD_NOS.has(entry.no)) {
          list.splice(i, 1);
          result.unknownAds++;
          result.changed = true;
        }
      }
    }
  }
  return result;
}

const TRANSLATION_LANGUAGES = {
  de: "Deutsch",
  ru: "Русский",
  fr: "Français",
  fil: "Filipino",
  ko: "한국어",
  ja: "日本語",
  en: "English",
  vi: "Tiếng Việt",
  "zh-Hant": "中文（繁體）",
  "zh-Hans": "中文（简体）",
  und: "Original"
};

function stripExistingTlang(url) {
  if (!url) return "";
  return url
    .replace(/([?&])tlang=[^&]*(&?)/g, (_, sep, trail) => (trail ? sep : ""))
    .replace(/[?&]$/, "");
}

function appendTlang(url, langCode) {
  const clean = stripExistingTlang(url);
  if (!clean) return "";
  const sep = clean.includes("?") ? "&" : "?";
  return clean + sep + "tlang=" + encodeURIComponent(langCode);
}

function applyPlayerCaptions(player, captionLang, CaptionTrackType, TranslationLanguageType, client) {
  const lang = normalizeLangCode(captionLang);
  if (!lang || lang === "off") return false;
  const langBase = getLangBase(lang);
  let changed = false;

  iterateObj(player, "captionTracks", (node) => {
    const tracks = node.captionTracks;
    const audioTracks = node.audioTracks;
    if (!Array.isArray(tracks) || tracks.length === 0) return true;

    let bestScore = -2;
    let bestIdx = 0;
    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i];
      if (!track) continue;
      const isAsr = track.kind === "asr";
      const trackNorm = normalizeLangCode(track.languageCode || "");
      const trackBase = getLangBase(track.languageCode || "");
      let score = isAsr ? -1 : 0;
      if (trackNorm === lang || (langBase && langBase !== "zh" && trackBase === langBase)) {
        score = isAsr ? 3 : 4;
      } else if (trackBase === "en") {
        score = isAsr ? 1 : 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
      if (!track.isTranslatable) {
        track.isTranslatable = true;
        changed = true;
      }
    }

    let injected = false;
    if (bestScore < 3 && tracks[bestIdx]?.baseUrl) {
      const injectedUrl = appendTlang(tracks[bestIdx].baseUrl, lang);
      tracks.push(CaptionTrackType.create({
        baseUrl: injectedUrl,
        name: { runs: [{ text: "@Enhance (" + lang + ")" }] },
        vssId: "." + lang,
        languageCode: lang,
        isTranslatable: true
      }));
      injected = true;
      changed = true;
      if (client) {
        const hostMatch = injectedUrl.match(/^https?:\/\/([^/]+)/i);
        client.debug("caption injected lang=" + lang + " srcIdx=" + bestIdx + " host=" + (hostMatch ? hostMatch[1] : "?"));
      }
    }

    const targetIdx = injected ? tracks.length - 1 : bestIdx;
    if (Array.isArray(audioTracks) && audioTracks.length > 0) {
      for (const audio of audioTracks) {
        if (!audio || typeof audio !== "object") continue;
        if (!Array.isArray(audio.captionTrackIndices)) audio.captionTrackIndices = [];
        if (!audio.captionTrackIndices.includes(targetIdx)) {
          audio.captionTrackIndices.push(targetIdx);
          changed = true;
        }
        if (audio.defaultCaptionTrackIndex !== targetIdx) {
          audio.defaultCaptionTrackIndex = targetIdx;
          changed = true;
        }
        if (audio.captionsInitialState !== 3) {
          audio.captionsInitialState = 3;
          changed = true;
        }
      }
    } else if (node.defaultCaptionTrackIndex !== targetIdx) {
      node.defaultCaptionTrackIndex = targetIdx;
      changed = true;
    }

    node.translationLanguages = Object.entries(TRANSLATION_LANGUAGES).map(([code, label]) =>
      TranslationLanguageType.create({ languageCode: code, languageName: { runs: [{ text: label }] } })
    );
    changed = true;
    return true;
  });

  return changed;
}

function handleConfigOrLogEvent(client, config, platform, endpointPath) {
  const shouldRefresh = needsKeyRefresh(config, platform);
  if (!shouldRefresh) {
    client.debug(endpointPath + ": cached key active (platform=" + platform + "), passing through");
    client.exit();
    return;
  }
  const headers = client.getHeaders();
  let modified = false;
  for (const key of Object.keys(headers)) {
    // NEVER delete content-encoding on requires-body=0 requests (would send gzip body without header -> HTTP 400)
    if (key.toLowerCase() === "x-youtube-hot-hash-data") {
      delete headers[key];
      modified = true;
    }
  }
  if (modified) {
    client.debug(endpointPath + ": stripped x-youtube-hot-hash-data to refresh key (platform=" + platform + ")");
    client.done({ headers });
  } else {
    client.debug(endpointPath + ": needsRefresh=true but no x-youtube-hot-hash-data header (platform=" + platform + ")");
    client.exit();
  }
}

function fallbackToPlayer(client, reason) {
  client.debug("initplayback: fallback to v1/player (" + reason + ")");
  client.done({
    response: {
      status: 200,
      headers: { "Content-Type": "text/plain" },
      body: ""
    }
  });
}

function handleInitPlayback(client, config, platform, params, url) {
  const method = client.getMethod();
  const bodyInfo = client.getBodyInfo(client.rawReq);
  client.debug("initplayback req: method=" + (method || "?") + " platform=" + platform + " mode=" + params.umpMode + " body=" + bodyInfo + " url=" + shortUrlForLog(url));

  if (method && method !== "POST") {
    client.debug("initplayback: skip non-POST method=" + method);
    client.exit();
    return;
  }

  if (isInitPlaybackProbe(url)) {
    client.debug("initplayback: skip probe-frame URL");
    client.exit();
    return;
  }

  const bodyBytes = client.getBodyBytes(client.rawReq);
  if (bodyBytes && bodyBytes.length === 0) {
    client.debug("initplayback: skip empty POST body");
    client.exit();
    return;
  }

  if (params.umpMode === "fallback") {
    fallbackToPlayer(client, "umpMode=fallback");
    return;
  }

  const candidates = getAllPlatformKeyCandidates(config, platform);

  if (!bodyBytes) {
    if (candidates.length === 0) {
      fallbackToPlayer(client, "missing cached onesie key (req body=" + bodyInfo + ")");
      return;
    }
    client.debug("initplayback: req body unavailable (" + bodyInfo + "), passing through with " + candidates.length + " cached keys");
    client.exit();
    return;
  }

  try {
    const parsed = ze.fromBinary(bodyBytes);
    const reqEncKey = parsed && parsed.encryptedInnertubeRequest && parsed.encryptedInnertubeRequest.encryptedClientKey;
    if (!reqEncKey || reqEncKey.length === 0) {
      // Non-encrypted or probe initplayback request; bypass cleanly even before key capture
      client.debug("initplayback: no encryptedClientKey in OnesieRequest, passing through");
      client.exit();
      return;
    }

    if (candidates.length === 0) {
      fallbackToPlayer(client, "missing cached onesie key for " + platform);
      return;
    }

    for (let i = 0; i < candidates.length; i++) {
      try {
        if (bytesEqual(reqEncKey, Z(candidates[i].encryptKey))) {
          client.debug("initplayback: matched cached key idx=" + i + " keyPlatform=" + candidates[i].platform);
          client.exit();
          return;
        }
      } catch (_) {}
    }

    markPlatformKeyNeedsRefresh(client, platform, false);
    fallbackToPlayer(client, "encryptedClientKey mismatch against " + candidates.length + " cached keys");
  } catch (err) {
    client.debug("initplayback parse error (fallback): " + String(err));
    fallbackToPlayer(client, "OnesieRequest parse error");
  }
}

try {
  const client = createClient("YouTubeRequest");
  const params = client.decodeParams({
    umpMode: "local",
    debug: false
  });
  const url = client.getUrl();
  const config = loadConfig(client);
  const platform = client.getPlatform();
  const endpointPath = extractEndpointPath(url);

  if (endpointPath === "player/ad_break") {
    client.debug("player/ad_break: returning 0-byte 200");
    client.done({
      response: {
        status: 200,
        headers: { "Content-Type": "application/x-protobuf" },
        body: ""
      }
    });
  } else if (endpointPath === "log_event" || endpointPath === "config") {
    handleConfigOrLogEvent(client, config, platform, endpointPath);
  } else if (/\/initplayback(?:\?|$)/i.test(url)) {
    handleInitPlayback(client, config, platform, params, url);
  } else {
    client.debug("unmatched request url=" + shortUrlForLog(url));
    client.exit();
  }
} catch (err) {
  console.log("[YouTubeRequest] error: " + String(err));
  $done({});
}
})();
