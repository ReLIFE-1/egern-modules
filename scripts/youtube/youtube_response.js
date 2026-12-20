/**
 * YouTube & YouTube Music 响应体增强与去广告脚本 v1.3.0
 * 移植并优化自 Maasea/sgmodule (2026 广告特征强化 + 多密钥轮换环 + 免 tk 歌词翻译)
 * 适用: Egern / Surge (.sgmodule)
 * 仓库: https://github.com/ReLIFE-1/egern-modules
 */
(()=>{var fi=Object.create;var Me=Object.defineProperty;var di=Object.getOwnPropertyDescriptor;var pi=Object.getOwnPropertyNames;var yi=Object.getPrototypeOf,hi=Object.prototype.hasOwnProperty;var mi=(l,e,t)=>e in l?Me(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var gi=(l,e)=>()=>(e||l((e={exports:{}}).exports,e),e.exports);var bi=(l,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of pi(e))!hi.call(l,i)&&i!==t&&Me(l,i,{get:()=>e[i],enumerable:!(n=di(e,i))||n.enumerable});return l};var g=(l,e,t)=>(t=l!=null?fi(yi(l)):{},bi(e||!l||!l.__esModule?Me(t,"default",{value:l,enumerable:!0}):t,l));var pe=(l,e,t)=>(mi(l,typeof e!="symbol"?e+"":e,t),t);var h=gi(Nr=>{"use strict";(function(l){function e(){}function t(){}var n=String.fromCharCode,i={}.toString,r=i.call(l.SharedArrayBuffer),c=i(),o=l.Uint8Array,s=o||Array,a=o?ArrayBuffer:s,u=a.isView||function(I){return I&&"length"in I},B=i.call(a.prototype);a=t.prototype;var w=l.TextEncoder,b=new(o?Uint16Array:s)(32);e.prototype.decode=function(I){if(!u(I)){var $=i.call(I);if($!==B&&$!==r&&$!==c)throw TypeError("Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'");I=o?new s(I):I||[]}for(var N=$="",k=0,C=I.length|0,de=C-32|0,U,S,A=0,J=0,V,j=0,M=-1;k<C;){for(U=k<=de?32:C-k|0;j<U;k=k+1|0,j=j+1|0){switch(S=I[k]&255,S>>4){case 15:if(V=I[k=k+1|0]&255,V>>6!==2||247<S){k=k-1|0;break}A=(S&7)<<6|V&63,J=5,S=256;case 14:V=I[k=k+1|0]&255,A<<=6,A|=(S&15)<<6|V&63,J=V>>6===2?J+4|0:24,S=S+256&768;case 13:case 12:V=I[k=k+1|0]&255,A<<=6,A|=(S&31)<<6|V&63,J=J+7|0,k<C&&V>>6===2&&A>>J&&1114112>A?(S=A,A=A-65536|0,0<=A&&(M=(A>>10)+55296|0,S=(A&1023)+56320|0,31>j?(b[j]=M,j=j+1|0,M=-1):(V=M,M=S,S=V))):(S>>=8,k=k-S-1|0,S=65533),A=J=0,U=k<=de?32:C-k|0;default:b[j]=S;continue;case 11:case 10:case 9:case 8:}b[j]=65533}if(N+=n(b[0],b[1],b[2],b[3],b[4],b[5],b[6],b[7],b[8],b[9],b[10],b[11],b[12],b[13],b[14],b[15],b[16],b[17],b[18],b[19],b[20],b[21],b[22],b[23],b[24],b[25],b[26],b[27],b[28],b[29],b[30],b[31]),32>j&&(N=N.slice(0,j-32|0)),k<C){if(b[0]=M,j=~M>>>31,M=-1,N.length<$.length)continue}else M!==-1&&(N+=n(M));$+=N,N=""}return $},a.encode=function(I){I=I===void 0?"":""+I;var $=I.length|0,N=new s(($<<1)+8|0),k,C=0,de=!o;for(k=0;k<$;k=k+1|0,C=C+1|0){var U=I.charCodeAt(k)|0;if(127>=U)N[C]=U;else{if(2047>=U)N[C]=192|U>>6;else{e:{if(55296<=U)if(56319>=U){var S=I.charCodeAt(k=k+1|0)|0;if(56320<=S&&57343>=S){if(U=(U<<10)+S-56613888|0,65535<U){N[C]=240|U>>18,N[C=C+1|0]=128|U>>12&63,N[C=C+1|0]=128|U>>6&63,N[C=C+1|0]=128|U&63;continue}break e}U=65533}else 57343>=U&&(U=65533);!de&&k<<1<C&&k<<1<(C-7|0)&&(de=!0,S=new s(3*$),S.set(N),N=S)}N[C]=224|U>>12,N[C=C+1|0]=128|U>>6&63}N[C=C+1|0]=128|U&63}}return o?N.subarray(0,C):N.slice(0,C)},w||(l.TextDecoder=e,l.TextEncoder=t)})(""+void 0==typeof global?""+void 0==typeof globalThis?Nr:globalThis:global)});var Wc=g(h(),1);var tc=g(h(),1);var jo=g(h());var Xi=g(h());function Be(l){let e=typeof l;if(e=="object"){if(Array.isArray(l))return"array";if(l===null)return"null"}return e}function Sr(l){return l!==null&&typeof l=="object"&&!Array.isArray(l)}var Yi=g(h()),v="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),Ie=[];for(let l=0;l<v.length;l++)Ie[v[l].charCodeAt(0)]=l;Ie["-".charCodeAt(0)]=v.indexOf("+");Ie["_".charCodeAt(0)]=v.indexOf("/");function Te(l){let e=l.length*3/4;l[l.length-2]=="="?e-=2:l[l.length-1]=="="&&(e-=1);let t=new Uint8Array(e),n=0,i=0,r,c=0;for(let o=0;o<l.length;o++){if(r=Ie[l.charCodeAt(o)],r===void 0)switch(l[o]){case"=":i=0;case`
`:case"\r":case"	":case" ":continue;default:throw Error("invalid base64 string.")}switch(i){case 0:c=r,i=1;break;case 1:t[n++]=c<<2|(r&48)>>4,c=r,i=2;break;case 2:t[n++]=(c&15)<<4|(r&60)>>2,c=r,i=3;break;case 3:t[n++]=(c&3)<<6|r,i=0;break}}if(i==1)throw Error("invalid base64 string.");return t.subarray(0,n)}function Q(l){let e="",t=0,n,i=0;for(let r=0;r<l.length;r++)switch(n=l[r],t){case 0:e+=v[n>>2],i=(n&3)<<4,t=1;break;case 1:e+=v[i|n>>4],i=(n&15)<<2,t=2;break;case 2:e+=v[i|n>>6],e+=v[n&63],t=0;break}return t&&(e+=v[i],e+="=",t==1&&(e+="=")),e}var Zi=g(h()),d;(function(l){l.symbol=Symbol.for("protobuf-ts/unknown"),l.onRead=(t,n,i,r,c)=>{(e(n)?n[l.symbol]:n[l.symbol]=[]).push({no:i,wireType:r,data:c})},l.onWrite=(t,n,i)=>{for(let{no:r,wireType:c,data:o}of l.list(n))i.tag(r,c).raw(o)},l.list=(t,n)=>{if(e(t)){let i=t[l.symbol];return n?i.filter(r=>r.no==n):i}return[]},l.last=(t,n)=>l.list(t,n).slice(-1)[0];let e=t=>t&&Array.isArray(t[l.symbol])})(d||(d={}));var f;(function(l){l[l.Varint=0]="Varint",l[l.Bit64=1]="Bit64",l[l.LengthDelimited=2]="LengthDelimited",l[l.StartGroup=3]="StartGroup",l[l.EndGroup=4]="EndGroup",l[l.Bit32=5]="Bit32"})(f||(f={}));var la=g(h());var ra=g(h());var ea=g(h());function Or(){let l=0,e=0;for(let n=0;n<28;n+=7){let i=this.buf[this.pos++];if(l|=(i&127)<<n,!(i&128))return this.assertBounds(),[l,e]}let t=this.buf[this.pos++];if(l|=(t&15)<<28,e=(t&112)>>4,!(t&128))return this.assertBounds(),[l,e];for(let n=3;n<=31;n+=7){let i=this.buf[this.pos++];if(e|=(i&127)<<n,!(i&128))return this.assertBounds(),[l,e]}throw new Error("invalid varint")}function xe(l,e,t){for(let r=0;r<28;r=r+7){let c=l>>>r,o=!(!(c>>>7)&&e==0),s=(o?c|128:c)&255;if(t.push(s),!o)return}let n=l>>>28&15|(e&7)<<4,i=!!(e>>3);if(t.push((i?n|128:n)&255),!!i){for(let r=3;r<31;r=r+7){let c=e>>>r,o=!!(c>>>7),s=(o?c|128:c)&255;if(t.push(s),!o)return}t.push(e>>>31&1)}}var Ce=(1<<16)*(1<<16);function ve(l){let e=l[0]=="-";e&&(l=l.slice(1));let t=1e6,n=0,i=0;function r(c,o){let s=Number(l.slice(c,o));i*=t,n=n*t+s,n>=Ce&&(i=i+(n/Ce|0),n=n%Ce)}return r(-24,-18),r(-18,-12),r(-12,-6),r(-6),[e,n,i]}function We(l,e){if(e>>>0<=2097151)return""+(Ce*e+(l>>>0));let t=l&16777215,n=(l>>>24|e<<8)>>>0&16777215,i=e>>16&65535,r=t+n*6777216+i*6710656,c=n+i*8147497,o=i*2,s=1e7;r>=s&&(c+=Math.floor(r/s),r%=s),c>=s&&(o+=Math.floor(c/s),c%=s);function a(u,B){let w=u?String(u):"";return B?"0000000".slice(w.length)+w:w}return a(o,0)+a(c,o)+a(r,1)}function Ge(l,e){if(l>=0){for(;l>127;)e.push(l&127|128),l=l>>>7;e.push(l)}else{for(let t=0;t<9;t++)e.push(l&127|128),l=l>>7;e.push(1)}}function Pr(){let l=this.buf[this.pos++],e=l&127;if(!(l&128))return this.assertBounds(),e;if(l=this.buf[this.pos++],e|=(l&127)<<7,!(l&128))return this.assertBounds(),e;if(l=this.buf[this.pos++],e|=(l&127)<<14,!(l&128))return this.assertBounds(),e;if(l=this.buf[this.pos++],e|=(l&127)<<21,!(l&128))return this.assertBounds(),e;l=this.buf[this.pos++],e|=(l&15)<<28;for(let t=5;l&128&&t<10;t++)l=this.buf[this.pos++];if(l&128)throw new Error("invalid varint");return this.assertBounds(),e>>>0}var x;function ki(){let l=new DataView(new ArrayBuffer(8));x=globalThis.BigInt!==void 0&&typeof l.getBigInt64=="function"&&typeof l.getBigUint64=="function"&&typeof l.setBigInt64=="function"&&typeof l.setBigUint64=="function"?{MIN:BigInt("-9223372036854775808"),MAX:BigInt("9223372036854775807"),UMIN:BigInt("0"),UMAX:BigInt("18446744073709551615"),C:BigInt,V:l}:void 0}ki();function Ur(l){if(!l)throw new Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support")}var Er=/^-?[0-9]+$/,Se=4294967296,Ne=2147483648,Oe=class{constructor(e,t){this.lo=e|0,this.hi=t|0}isZero(){return this.lo==0&&this.hi==0}toNumber(){let e=this.hi*Se+(this.lo>>>0);if(!Number.isSafeInteger(e))throw new Error("cannot convert to safe number");return e}},O=class extends Oe{static from(e){if(x)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=x.C(e);case"number":if(e===0)return this.ZERO;e=x.C(e);case"bigint":if(!e)return this.ZERO;if(e<x.UMIN)throw new Error("signed value for ulong");if(e>x.UMAX)throw new Error("ulong too large");return x.V.setBigUint64(0,e,!0),new O(x.V.getInt32(0,!0),x.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!Er.test(e))throw new Error("string is no integer");let[t,n,i]=ve(e);if(t)throw new Error("signed value for ulong");return new O(n,i);case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");if(e<0)throw new Error("signed value for ulong");return new O(e,e/Se)}throw new Error("unknown value "+typeof e)}toString(){return x?this.toBigInt().toString():We(this.lo,this.hi)}toBigInt(){return Ur(x),x.V.setInt32(0,this.lo,!0),x.V.setInt32(4,this.hi,!0),x.V.getBigUint64(0,!0)}};O.ZERO=new O(0,0);var T=class extends Oe{static from(e){if(x)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=x.C(e);case"number":if(e===0)return this.ZERO;e=x.C(e);case"bigint":if(!e)return this.ZERO;if(e<x.MIN)throw new Error("signed long too small");if(e>x.MAX)throw new Error("signed long too large");return x.V.setBigInt64(0,e,!0),new T(x.V.getInt32(0,!0),x.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!Er.test(e))throw new Error("string is no integer");let[t,n,i]=ve(e);if(t){if(i>Ne||i==Ne&&n!=0)throw new Error("signed long too small")}else if(i>=Ne)throw new Error("signed long too large");let r=new T(n,i);return t?r.negate():r;case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");return e>0?new T(e,e/Se):new T(-e,-e/Se).negate()}throw new Error("unknown value "+typeof e)}isNegative(){return(this.hi&Ne)!==0}negate(){let e=~this.hi,t=this.lo;return t?t=~t+1:e+=1,new T(t,e)}toString(){if(x)return this.toBigInt().toString();if(this.isNegative()){let e=this.negate();return"-"+We(e.lo,e.hi)}return We(this.lo,this.hi)}toBigInt(){return Ur(x),x.V.setInt32(0,this.lo,!0),x.V.setInt32(4,this.hi,!0),x.V.getBigInt64(0,!0)}};T.ZERO=new T(0,0);var Fr={readUnknownField:!0,readerFactory:l=>new Ke(l)};function Lr(l){return l?Object.assign(Object.assign({},Fr),l):Fr}var Ke=class{constructor(e,t){this.varint64=Or,this.uint32=Pr,this.buf=e,this.len=e.length,this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength),this.textDecoder=t??new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0})}tag(){let e=this.uint32(),t=e>>>3,n=e&7;if(t<=0||n<0||n>5)throw new Error("illegal tag: field no "+t+" wire type "+n);return[t,n]}skip(e){let t=this.pos;switch(e){case f.Varint:for(;this.buf[this.pos++]&128;);break;case f.Bit64:this.pos+=4;case f.Bit32:this.pos+=4;break;case f.LengthDelimited:let n=this.uint32();this.pos+=n;break;case f.StartGroup:let i;for(;(i=this.tag()[1])!==f.EndGroup;)this.skip(i);break;default:throw new Error("cant skip wire type "+e)}return this.assertBounds(),this.buf.subarray(t,this.pos)}assertBounds(){if(this.pos>this.len)throw new RangeError("premature EOF")}int32(){return this.uint32()|0}sint32(){let e=this.uint32();return e>>>1^-(e&1)}int64(){return new T(...this.varint64())}uint64(){return new O(...this.varint64())}sint64(){let[e,t]=this.varint64(),n=-(e&1);return e=(e>>>1|(t&1)<<31)^n,t=t>>>1^n,new T(e,t)}bool(){let[e,t]=this.varint64();return e!==0||t!==0}fixed32(){return this.view.getUint32((this.pos+=4)-4,!0)}sfixed32(){return this.view.getInt32((this.pos+=4)-4,!0)}fixed64(){return new O(this.sfixed32(),this.sfixed32())}sfixed64(){return new T(this.sfixed32(),this.sfixed32())}float(){return this.view.getFloat32((this.pos+=4)-4,!0)}double(){return this.view.getFloat64((this.pos+=8)-8,!0)}bytes(){let e=this.uint32(),t=this.pos;return this.pos+=e,this.assertBounds(),this.buf.subarray(t,t+e)}string(){return this.textDecoder.decode(this.bytes())}};var ha=g(h());var ua=g(h());function R(l,e){if(!l)throw new Error(e)}var Ri=34028234663852886e22,wi=-34028234663852886e22,Bi=4294967295,Ii=2147483647,Ti=-2147483648;function H(l){if(typeof l!="number")throw new Error("invalid int 32: "+typeof l);if(!Number.isInteger(l)||l>Ii||l<Ti)throw new Error("invalid int 32: "+l)}function X(l){if(typeof l!="number")throw new Error("invalid uint 32: "+typeof l);if(!Number.isInteger(l)||l>Bi||l<0)throw new Error("invalid uint 32: "+l)}function ee(l){if(typeof l!="number")throw new Error("invalid float 32: "+typeof l);if(Number.isFinite(l)&&(l>Ri||l<wi))throw new Error("invalid float 32: "+l)}var Ar={writeUnknownFields:!0,writerFactory:()=>new He};function Dr(l){return l?Object.assign(Object.assign({},Ar),l):Ar}var He=class{constructor(e){this.stack=[],this.textEncoder=e??new TextEncoder,this.chunks=[],this.buf=[]}finish(){this.chunks.push(new Uint8Array(this.buf));let e=0;for(let i=0;i<this.chunks.length;i++)e+=this.chunks[i].length;let t=new Uint8Array(e),n=0;for(let i=0;i<this.chunks.length;i++)t.set(this.chunks[i],n),n+=this.chunks[i].length;return this.chunks=[],t}fork(){return this.stack.push({chunks:this.chunks,buf:this.buf}),this.chunks=[],this.buf=[],this}join(){let e=this.finish(),t=this.stack.pop();if(!t)throw new Error("invalid state, fork stack empty");return this.chunks=t.chunks,this.buf=t.buf,this.uint32(e.byteLength),this.raw(e)}tag(e,t){return this.uint32((e<<3|t)>>>0)}raw(e){return this.buf.length&&(this.chunks.push(new Uint8Array(this.buf)),this.buf=[]),this.chunks.push(e),this}uint32(e){for(X(e);e>127;)this.buf.push(e&127|128),e=e>>>7;return this.buf.push(e),this}int32(e){return H(e),Ge(e,this.buf),this}bool(e){return this.buf.push(e?1:0),this}bytes(e){return this.uint32(e.byteLength),this.raw(e)}string(e){let t=this.textEncoder.encode(e);return this.uint32(t.byteLength),this.raw(t)}float(e){ee(e);let t=new Uint8Array(4);return new DataView(t.buffer).setFloat32(0,e,!0),this.raw(t)}double(e){let t=new Uint8Array(8);return new DataView(t.buffer).setFloat64(0,e,!0),this.raw(t)}fixed32(e){X(e);let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,e,!0),this.raw(t)}sfixed32(e){H(e);let t=new Uint8Array(4);return new DataView(t.buffer).setInt32(0,e,!0),this.raw(t)}sint32(e){return H(e),e=(e<<1^e>>31)>>>0,Ge(e,this.buf),this}sfixed64(e){let t=new Uint8Array(8),n=new DataView(t.buffer),i=T.from(e);return n.setInt32(0,i.lo,!0),n.setInt32(4,i.hi,!0),this.raw(t)}fixed64(e){let t=new Uint8Array(8),n=new DataView(t.buffer),i=O.from(e);return n.setInt32(0,i.lo,!0),n.setInt32(4,i.hi,!0),this.raw(t)}int64(e){let t=T.from(e);return xe(t.lo,t.hi,this.buf),this}sint64(e){let t=T.from(e),n=t.hi>>31,i=t.lo<<1^n,r=(t.hi<<1|t.lo>>>31)^n;return xe(i,r,this.buf),this}uint64(e){let t=O.from(e);return xe(t.lo,t.hi,this.buf),this}};var ga=g(h()),$r={emitDefaultValues:!1,enumAsInteger:!1,useProtoFieldName:!1,prettySpaces:0},jr={ignoreUnknownFields:!1};function Vr(l){return l?Object.assign(Object.assign({},jr),l):jr}function Mr(l){return l?Object.assign(Object.assign({},$r),l):$r}var ka=g(h()),Pe=Symbol.for("protobuf-ts/message-type");var Ao=g(h());var Ta=g(h());var wa=g(h());function _e(l){let e=!1,t=[];for(let n=0;n<l.length;n++){let i=l.charAt(n);i=="_"?e=!0:/\d/.test(i)?(t.push(i),e=!0):e?(t.push(i.toUpperCase()),e=!1):n==0?t.push(i.toLowerCase()):t.push(i)}return t.join("")}var p;(function(l){l[l.DOUBLE=1]="DOUBLE",l[l.FLOAT=2]="FLOAT",l[l.INT64=3]="INT64",l[l.UINT64=4]="UINT64",l[l.INT32=5]="INT32",l[l.FIXED64=6]="FIXED64",l[l.FIXED32=7]="FIXED32",l[l.BOOL=8]="BOOL",l[l.STRING=9]="STRING",l[l.BYTES=12]="BYTES",l[l.UINT32=13]="UINT32",l[l.SFIXED32=15]="SFIXED32",l[l.SFIXED64=16]="SFIXED64",l[l.SINT32=17]="SINT32",l[l.SINT64=18]="SINT64"})(p||(p={}));var L;(function(l){l[l.BIGINT=0]="BIGINT",l[l.STRING=1]="STRING",l[l.NUMBER=2]="NUMBER"})(L||(L={}));var ye;(function(l){l[l.NO=0]="NO",l[l.PACKED=1]="PACKED",l[l.UNPACKED=2]="UNPACKED"})(ye||(ye={}));function vr(l){var e,t,n,i;return l.localName=(e=l.localName)!==null&&e!==void 0?e:_e(l.name),l.jsonName=(t=l.jsonName)!==null&&t!==void 0?t:_e(l.name),l.repeat=(n=l.repeat)!==null&&n!==void 0?n:ye.NO,l.opt=(i=l.opt)!==null&&i!==void 0?i:l.repeat||l.oneof?!1:l.kind=="message",l}var Oa=g(h());var xa=g(h());function Gr(l){if(typeof l!="object"||l===null||!l.hasOwnProperty("oneofKind"))return!1;switch(typeof l.oneofKind){case"string":return l[l.oneofKind]===void 0?!1:Object.keys(l).length==2;case"undefined":return Object.keys(l).length==1;default:return!1}}var Ue=class{constructor(e){var t;this.fields=(t=e.fields)!==null&&t!==void 0?t:[]}prepare(){if(this.data)return;let e=[],t=[],n=[];for(let i of this.fields)if(i.oneof)n.includes(i.oneof)||(n.push(i.oneof),e.push(i.oneof),t.push(i.oneof));else switch(t.push(i.localName),i.kind){case"scalar":case"enum":(!i.opt||i.repeat)&&e.push(i.localName);break;case"message":i.repeat&&e.push(i.localName);break;case"map":e.push(i.localName);break}this.data={req:e,known:t,oneofs:Object.values(n)}}is(e,t,n=!1){if(t<0)return!0;if(e==null||typeof e!="object")return!1;this.prepare();let i=Object.keys(e),r=this.data;if(i.length<r.req.length||r.req.some(c=>!i.includes(c))||!n&&i.some(c=>!r.known.includes(c)))return!1;if(t<1)return!0;for(let c of r.oneofs){let o=e[c];if(!Gr(o))return!1;if(o.oneofKind===void 0)continue;let s=this.fields.find(a=>a.localName===o.oneofKind);if(!s||!this.field(o[o.oneofKind],s,n,t))return!1}for(let c of this.fields)if(c.oneof===void 0&&!this.field(e[c.localName],c,n,t))return!1;return!0}field(e,t,n,i){let r=t.repeat;switch(t.kind){case"scalar":return e===void 0?t.opt:r?this.scalars(e,t.T,i,t.L):this.scalar(e,t.T,t.L);case"enum":return e===void 0?t.opt:r?this.scalars(e,p.INT32,i):this.scalar(e,p.INT32);case"message":return e===void 0?!0:r?this.messages(e,t.T(),n,i):this.message(e,t.T(),n,i);case"map":if(typeof e!="object"||e===null)return!1;if(i<2)return!0;if(!this.mapKeys(e,t.K,i))return!1;switch(t.V.kind){case"scalar":return this.scalars(Object.values(e),t.V.T,i,t.V.L);case"enum":return this.scalars(Object.values(e),p.INT32,i);case"message":return this.messages(Object.values(e),t.V.T(),n,i)}break}return!0}message(e,t,n,i){return n?t.isAssignable(e,i):t.is(e,i)}messages(e,t,n,i){if(!Array.isArray(e))return!1;if(i<2)return!0;if(n){for(let r=0;r<e.length&&r<i;r++)if(!t.isAssignable(e[r],i-1))return!1}else for(let r=0;r<e.length&&r<i;r++)if(!t.is(e[r],i-1))return!1;return!0}scalar(e,t,n){let i=typeof e;switch(t){case p.UINT64:case p.FIXED64:case p.INT64:case p.SFIXED64:case p.SINT64:switch(n){case L.BIGINT:return i=="bigint";case L.NUMBER:return i=="number"&&!isNaN(e);default:return i=="string"}case p.BOOL:return i=="boolean";case p.STRING:return i=="string";case p.BYTES:return e instanceof Uint8Array;case p.DOUBLE:case p.FLOAT:return i=="number"&&!isNaN(e);default:return i=="number"&&Number.isInteger(e)}}scalars(e,t,n,i){if(!Array.isArray(e))return!1;if(n<2)return!0;if(Array.isArray(e)){for(let r=0;r<e.length&&r<n;r++)if(!this.scalar(e[r],t,i))return!1}return!0}mapKeys(e,t,n){let i=Object.keys(e);switch(t){case p.INT32:case p.FIXED32:case p.SFIXED32:case p.SINT32:case p.UINT32:return this.scalars(i.slice(0,n).map(r=>parseInt(r)),t,n);case p.BOOL:return this.scalars(i.slice(0,n).map(r=>r=="true"?!0:r=="false"?!1:r),t,n);default:return this.scalars(i,t,n,L.STRING)}}};var Ma=g(h());var Ea=g(h());function D(l,e){switch(e){case L.BIGINT:return l.toBigInt();case L.NUMBER:return l.toNumber();default:return l.toString()}}var Ee=class{constructor(e){this.info=e}prepare(){var e;if(this.fMap===void 0){this.fMap={};let t=(e=this.info.fields)!==null&&e!==void 0?e:[];for(let n of t)this.fMap[n.name]=n,this.fMap[n.jsonName]=n,this.fMap[n.localName]=n}}assert(e,t,n){if(!e){let i=Be(n);throw(i=="number"||i=="boolean")&&(i=n.toString()),new Error(`Cannot parse JSON ${i} for ${this.info.typeName}#${t}`)}}read(e,t,n){this.prepare();let i=[];for(let[r,c]of Object.entries(e)){let o=this.fMap[r];if(!o){if(!n.ignoreUnknownFields)throw new Error(`Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${r}`);continue}let s=o.localName,a;if(o.oneof){if(c===null&&(o.kind!=="enum"||o.T()[0]!=="google.protobuf.NullValue"))continue;if(i.includes(o.oneof))throw new Error(`Multiple members of the oneof group "${o.oneof}" of ${this.info.typeName} are present in JSON.`);i.push(o.oneof),a=t[o.oneof]={oneofKind:s}}else a=t;if(o.kind=="map"){if(c===null)continue;this.assert(Sr(c),o.name,c);let u=a[s];for(let[B,w]of Object.entries(c)){this.assert(w!==null,o.name+" map value",null);let b;switch(o.V.kind){case"message":b=o.V.T().internalJsonRead(w,n);break;case"enum":if(b=this.enum(o.V.T(),w,o.name,n.ignoreUnknownFields),b===!1)continue;break;case"scalar":b=this.scalar(w,o.V.T,o.V.L,o.name);break}this.assert(b!==void 0,o.name+" map value",w);let I=B;o.K==p.BOOL&&(I=I=="true"?!0:I=="false"?!1:I),I=this.scalar(I,o.K,L.STRING,o.name).toString(),u[I]=b}}else if(o.repeat){if(c===null)continue;this.assert(Array.isArray(c),o.name,c);let u=a[s];for(let B of c){this.assert(B!==null,o.name,null);let w;switch(o.kind){case"message":w=o.T().internalJsonRead(B,n);break;case"enum":if(w=this.enum(o.T(),B,o.name,n.ignoreUnknownFields),w===!1)continue;break;case"scalar":w=this.scalar(B,o.T,o.L,o.name);break}this.assert(w!==void 0,o.name,c),u.push(w)}}else switch(o.kind){case"message":if(c===null&&o.T().typeName!="google.protobuf.Value"){this.assert(o.oneof===void 0,o.name+" (oneof member)",null);continue}a[s]=o.T().internalJsonRead(c,n,a[s]);break;case"enum":let u=this.enum(o.T(),c,o.name,n.ignoreUnknownFields);if(u===!1)continue;a[s]=u;break;case"scalar":a[s]=this.scalar(c,o.T,o.L,o.name);break}}}enum(e,t,n,i){if(e[0]=="google.protobuf.NullValue"&&R(t===null||t==="NULL_VALUE",`Unable to parse field ${this.info.typeName}#${n}, enum ${e[0]} only accepts null.`),t===null)return 0;switch(typeof t){case"number":return R(Number.isInteger(t),`Unable to parse field ${this.info.typeName}#${n}, enum can only be integral number, got ${t}.`),t;case"string":let r=t;e[2]&&t.substring(0,e[2].length)===e[2]&&(r=t.substring(e[2].length));let c=e[1][r];return typeof c>"u"&&i?!1:(R(typeof c=="number",`Unable to parse field ${this.info.typeName}#${n}, enum ${e[0]} has no value for "${t}".`),c)}R(!1,`Unable to parse field ${this.info.typeName}#${n}, cannot parse enum value from ${typeof t}".`)}scalar(e,t,n,i){let r;try{switch(t){case p.DOUBLE:case p.FLOAT:if(e===null)return 0;if(e==="NaN")return Number.NaN;if(e==="Infinity")return Number.POSITIVE_INFINITY;if(e==="-Infinity")return Number.NEGATIVE_INFINITY;if(e===""){r="empty string";break}if(typeof e=="string"&&e.trim().length!==e.length){r="extra whitespace";break}if(typeof e!="string"&&typeof e!="number")break;let c=Number(e);if(Number.isNaN(c)){r="not a number";break}if(!Number.isFinite(c)){r="too large or small";break}return t==p.FLOAT&&ee(c),c;case p.INT32:case p.FIXED32:case p.SFIXED32:case p.SINT32:case p.UINT32:if(e===null)return 0;let o;if(typeof e=="number"?o=e:e===""?r="empty string":typeof e=="string"&&(e.trim().length!==e.length?r="extra whitespace":o=Number(e)),o===void 0)break;return t==p.UINT32?X(o):H(o),o;case p.INT64:case p.SFIXED64:case p.SINT64:if(e===null)return D(T.ZERO,n);if(typeof e!="number"&&typeof e!="string")break;return D(T.from(e),n);case p.FIXED64:case p.UINT64:if(e===null)return D(O.ZERO,n);if(typeof e!="number"&&typeof e!="string")break;return D(O.from(e),n);case p.BOOL:if(e===null)return!1;if(typeof e!="boolean")break;return e;case p.STRING:if(e===null)return"";if(typeof e!="string"){r="extra whitespace";break}try{encodeURIComponent(e)}catch(s){s="invalid UTF8";break}return e;case p.BYTES:if(e===null||e==="")return new Uint8Array(0);if(typeof e!="string")break;return Te(e)}}catch(c){r=c.message}this.assert(!1,i+(r?" - "+r:""),e)}};var Ja=g(h());var Fe=class{constructor(e){var t;this.fields=(t=e.fields)!==null&&t!==void 0?t:[]}write(e,t){let n={},i=e;for(let r of this.fields){if(!r.oneof){let a=this.field(r,i[r.localName],t);a!==void 0&&(n[t.useProtoFieldName?r.name:r.jsonName]=a);continue}let c=i[r.oneof];if(c.oneofKind!==r.localName)continue;let o=r.kind=="scalar"||r.kind=="enum"?Object.assign(Object.assign({},t),{emitDefaultValues:!0}):t,s=this.field(r,c[r.localName],o);R(s!==void 0),n[t.useProtoFieldName?r.name:r.jsonName]=s}return n}field(e,t,n){let i;if(e.kind=="map"){R(typeof t=="object"&&t!==null);let r={};switch(e.V.kind){case"scalar":for(let[s,a]of Object.entries(t)){let u=this.scalar(e.V.T,a,e.name,!1,!0);R(u!==void 0),r[s.toString()]=u}break;case"message":let c=e.V.T();for(let[s,a]of Object.entries(t)){let u=this.message(c,a,e.name,n);R(u!==void 0),r[s.toString()]=u}break;case"enum":let o=e.V.T();for(let[s,a]of Object.entries(t)){R(a===void 0||typeof a=="number");let u=this.enum(o,a,e.name,!1,!0,n.enumAsInteger);R(u!==void 0),r[s.toString()]=u}break}(n.emitDefaultValues||Object.keys(r).length>0)&&(i=r)}else if(e.repeat){R(Array.isArray(t));let r=[];switch(e.kind){case"scalar":for(let s=0;s<t.length;s++){let a=this.scalar(e.T,t[s],e.name,e.opt,!0);R(a!==void 0),r.push(a)}break;case"enum":let c=e.T();for(let s=0;s<t.length;s++){R(t[s]===void 0||typeof t[s]=="number");let a=this.enum(c,t[s],e.name,e.opt,!0,n.enumAsInteger);R(a!==void 0),r.push(a)}break;case"message":let o=e.T();for(let s=0;s<t.length;s++){let a=this.message(o,t[s],e.name,n);R(a!==void 0),r.push(a)}break}(n.emitDefaultValues||r.length>0||n.emitDefaultValues)&&(i=r)}else switch(e.kind){case"scalar":i=this.scalar(e.T,t,e.name,e.opt,n.emitDefaultValues);break;case"enum":i=this.enum(e.T(),t,e.name,e.opt,n.emitDefaultValues,n.enumAsInteger);break;case"message":i=this.message(e.T(),t,e.name,n);break}return i}enum(e,t,n,i,r,c){if(e[0]=="google.protobuf.NullValue")return!r&&!i?void 0:null;if(t===void 0){R(i);return}if(!(t===0&&!r&&!i))return R(typeof t=="number"),R(Number.isInteger(t)),c||!e[1].hasOwnProperty(t)?t:e[2]?e[2]+e[1][t]:e[1][t]}message(e,t,n,i){return t===void 0?i.emitDefaultValues?null:void 0:e.internalJsonWrite(t,i)}scalar(e,t,n,i,r){if(t===void 0){R(i);return}let c=r||i;switch(e){case p.INT32:case p.SFIXED32:case p.SINT32:return t===0?c?0:void 0:(H(t),t);case p.FIXED32:case p.UINT32:return t===0?c?0:void 0:(X(t),t);case p.FLOAT:ee(t);case p.DOUBLE:return t===0?c?0:void 0:(R(typeof t=="number"),Number.isNaN(t)?"NaN":t===Number.POSITIVE_INFINITY?"Infinity":t===Number.NEGATIVE_INFINITY?"-Infinity":t);case p.STRING:return t===""?c?"":void 0:(R(typeof t=="string"),t);case p.BOOL:return t===!1?c?!1:void 0:(R(typeof t=="boolean"),t);case p.UINT64:case p.FIXED64:R(typeof t=="number"||typeof t=="string"||typeof t=="bigint");let o=O.from(t);return o.isZero()&&!c?void 0:o.toString();case p.INT64:case p.SFIXED64:case p.SINT64:R(typeof t=="number"||typeof t=="string"||typeof t=="bigint");let s=T.from(t);return s.isZero()&&!c?void 0:s.toString();case p.BYTES:return R(t instanceof Uint8Array),t.byteLength?Q(t):c?"":void 0}}};var io=g(h());var Za=g(h());function he(l,e=L.STRING){switch(l){case p.BOOL:return!1;case p.UINT64:case p.FIXED64:return D(O.ZERO,e);case p.INT64:case p.SFIXED64:case p.SINT64:return D(T.ZERO,e);case p.DOUBLE:case p.FLOAT:return 0;case p.BYTES:return new Uint8Array(0);case p.STRING:return"";default:return 0}}var Le=class{constructor(e){this.info=e}prepare(){var e;if(!this.fieldNoToField){let t=(e=this.info.fields)!==null&&e!==void 0?e:[];this.fieldNoToField=new Map(t.map(n=>[n.no,n]))}}read(e,t,n,i){this.prepare();let r=i===void 0?e.len:e.pos+i;for(;e.pos<r;){let[c,o]=e.tag(),s=this.fieldNoToField.get(c);if(!s){let w=n.readUnknownField;if(w=="throw")throw new Error(`Unknown field ${c} (wire type ${o}) for ${this.info.typeName}`);let b=e.skip(o);w!==!1&&(w===!0?d.onRead:w)(this.info.typeName,t,c,o,b);continue}let a=t,u=s.repeat,B=s.localName;switch(s.oneof&&(a=a[s.oneof],a.oneofKind!==B&&(a=t[s.oneof]={oneofKind:B})),s.kind){case"scalar":case"enum":let w=s.kind=="enum"?p.INT32:s.T,b=s.kind=="scalar"?s.L:void 0;if(u){let N=a[B];if(o==f.LengthDelimited&&w!=p.STRING&&w!=p.BYTES){let k=e.uint32()+e.pos;for(;e.pos<k;)N.push(this.scalar(e,w,b))}else N.push(this.scalar(e,w,b))}else a[B]=this.scalar(e,w,b);break;case"message":if(u){let N=a[B],k=s.T().internalBinaryRead(e,e.uint32(),n);N.push(k)}else a[B]=s.T().internalBinaryRead(e,e.uint32(),n,a[B]);break;case"map":let[I,$]=this.mapEntry(s,e,n);a[B][I]=$;break}}}mapEntry(e,t,n){let i=t.uint32(),r=t.pos+i,c,o;for(;t.pos<r;){let[s,a]=t.tag();switch(s){case 1:e.K==p.BOOL?c=t.bool().toString():c=this.scalar(t,e.K,L.STRING);break;case 2:switch(e.V.kind){case"scalar":o=this.scalar(t,e.V.T,e.V.L);break;case"enum":o=t.int32();break;case"message":o=e.V.T().internalBinaryRead(t,t.uint32(),n);break}break;default:throw new Error(`Unknown field ${s} (wire type ${a}) in map entry for ${this.info.typeName}#${e.name}`)}}if(c===void 0){let s=he(e.K);c=e.K==p.BOOL?s.toString():s}if(o===void 0)switch(e.V.kind){case"scalar":o=he(e.V.T,e.V.L);break;case"enum":o=0;break;case"message":o=e.V.T().create();break}return[c,o]}scalar(e,t,n){switch(t){case p.INT32:return e.int32();case p.STRING:return e.string();case p.BOOL:return e.bool();case p.DOUBLE:return e.double();case p.FLOAT:return e.float();case p.INT64:return D(e.int64(),n);case p.UINT64:return D(e.uint64(),n);case p.FIXED64:return D(e.fixed64(),n);case p.FIXED32:return e.fixed32();case p.BYTES:return e.bytes();case p.UINT32:return e.uint32();case p.SFIXED32:return e.sfixed32();case p.SFIXED64:return D(e.sfixed64(),n);case p.SINT32:return e.sint32();case p.SINT64:return D(e.sint64(),n)}}};var uo=g(h());var Ae=class{constructor(e){this.info=e}prepare(){if(!this.fields){let e=this.info.fields?this.info.fields.concat():[];this.fields=e.sort((t,n)=>t.no-n.no)}}write(e,t,n){this.prepare();for(let r of this.fields){let c,o,s=r.repeat,a=r.localName;if(r.oneof){let u=e[r.oneof];if(u.oneofKind!==a)continue;c=u[a],o=!0}else c=e[a],o=!1;switch(r.kind){case"scalar":case"enum":let u=r.kind=="enum"?p.INT32:r.T;if(s)if(R(Array.isArray(c)),s==ye.PACKED)this.packed(t,u,r.no,c);else for(let B of c)this.scalar(t,u,r.no,B,!0);else c===void 0?R(r.opt):this.scalar(t,u,r.no,c,o||r.opt);break;case"message":if(s){R(Array.isArray(c));for(let B of c)this.message(t,n,r.T(),r.no,B)}else this.message(t,n,r.T(),r.no,c);break;case"map":R(typeof c=="object"&&c!==null);for(let[B,w]of Object.entries(c))this.mapEntry(t,n,r,B,w);break}}let i=n.writeUnknownFields;i!==!1&&(i===!0?d.onWrite:i)(this.info.typeName,e,t)}mapEntry(e,t,n,i,r){e.tag(n.no,f.LengthDelimited),e.fork();let c=i;switch(n.K){case p.INT32:case p.FIXED32:case p.UINT32:case p.SFIXED32:case p.SINT32:c=Number.parseInt(i);break;case p.BOOL:R(i=="true"||i=="false"),c=i=="true";break}switch(this.scalar(e,n.K,1,c,!0),n.V.kind){case"scalar":this.scalar(e,n.V.T,2,r,!0);break;case"enum":this.scalar(e,p.INT32,2,r,!0);break;case"message":this.message(e,t,n.V.T(),2,r);break}e.join()}message(e,t,n,i,r){r!==void 0&&(n.internalBinaryWrite(r,e.tag(i,f.LengthDelimited).fork(),t),e.join())}scalar(e,t,n,i,r){let[c,o,s]=this.scalarInfo(t,i);(!s||r)&&(e.tag(n,c),e[o](i))}packed(e,t,n,i){if(!i.length)return;R(t!==p.BYTES&&t!==p.STRING),e.tag(n,f.LengthDelimited),e.fork();let[,r]=this.scalarInfo(t);for(let c=0;c<i.length;c++)e[r](i[c]);e.join()}scalarInfo(e,t){let n=f.Varint,i,r=t===void 0,c=t===0;switch(e){case p.INT32:i="int32";break;case p.STRING:c=r||!t.length,n=f.LengthDelimited,i="string";break;case p.BOOL:c=t===!1,i="bool";break;case p.UINT32:i="uint32";break;case p.DOUBLE:n=f.Bit64,i="double";break;case p.FLOAT:n=f.Bit32,i="float";break;case p.INT64:c=r||T.from(t).isZero(),i="int64";break;case p.UINT64:c=r||O.from(t).isZero(),i="uint64";break;case p.FIXED64:c=r||O.from(t).isZero(),n=f.Bit64,i="fixed64";break;case p.BYTES:c=r||!t.byteLength,n=f.LengthDelimited,i="bytes";break;case p.FIXED32:n=f.Bit32,i="fixed32";break;case p.SFIXED32:n=f.Bit32,i="sfixed32";break;case p.SFIXED64:c=r||T.from(t).isZero(),n=f.Bit64,i="sfixed64";break;case p.SINT32:i="sint32";break;case p.SINT64:c=r||T.from(t).isZero(),i="sint64";break}return[n,i,r||c]}};var ho=g(h());function Kr(l){let e=l.messagePrototype?Object.create(l.messagePrototype):Object.defineProperty({},Pe,{value:l});for(let t of l.fields){let n=t.localName;if(!t.opt)if(t.oneof)e[t.oneof]={oneofKind:void 0};else if(t.repeat)e[n]=[];else switch(t.kind){case"scalar":e[n]=he(t.T,t.L);break;case"enum":e[n]=0;break;case"map":e[n]={};break}}return e}var go=g(h());function y(l,e,t){let n,i=t,r;for(let c of l.fields){let o=c.localName;if(c.oneof){let s=i[c.oneof];if(s?.oneofKind==null)continue;if(n=s[o],r=e[c.oneof],r.oneofKind=s.oneofKind,n==null){delete r[o];continue}}else if(n=i[o],r=e,n==null)continue;switch(c.repeat&&(r[o].length=n.length),c.kind){case"scalar":case"enum":if(c.repeat)for(let a=0;a<n.length;a++)r[o][a]=n[a];else r[o]=n;break;case"message":let s=c.T();if(c.repeat)for(let a=0;a<n.length;a++)r[o][a]=s.create(n[a]);else r[o]===void 0?r[o]=s.create(n):s.mergePartial(r[o],n);break;case"map":switch(c.V.kind){case"scalar":case"enum":Object.assign(r[o],n);break;case"message":let a=c.V.T();for(let u of Object.keys(n))r[o][u]=a.create(n[u]);break}break}}}var Ro=g(h());function Jr(l,e,t){if(e===t)return!0;if(!e||!t)return!1;for(let n of l.fields){let i=n.localName,r=n.oneof?e[n.oneof][i]:e[i],c=n.oneof?t[n.oneof][i]:t[i];switch(n.kind){case"enum":case"scalar":let o=n.kind=="enum"?p.INT32:n.T;if(!(n.repeat?Hr(o,r,c):Xr(o,r,c)))return!1;break;case"map":if(!(n.V.kind=="message"?_r(n.V.T(),De(r),De(c)):Hr(n.V.kind=="enum"?p.INT32:n.V.T,De(r),De(c))))return!1;break;case"message":let s=n.T();if(!(n.repeat?_r(s,r,c):s.equals(r,c)))return!1;break}}return!0}var De=Object.values;function Xr(l,e,t){if(e===t)return!0;if(l!==p.BYTES)return!1;let n=e,i=t;if(n.length!==i.length)return!1;for(let r=0;r<n.length;r++)if(n[r]!=i[r])return!1;return!0}function Hr(l,e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!Xr(l,e[n],t[n]))return!1;return!0}function _r(l,e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!l.equals(e[n],t[n]))return!1;return!0}var Ci=Object.getOwnPropertyDescriptors(Object.getPrototypeOf({})),m=class{constructor(e,t,n){this.defaultCheckDepth=16,this.typeName=e,this.fields=t.map(vr),this.options=n??{},this.messagePrototype=Object.create(null,Object.assign(Object.assign({},Ci),{[Pe]:{value:this}})),this.refTypeCheck=new Ue(this),this.refJsonReader=new Ee(this),this.refJsonWriter=new Fe(this),this.refBinReader=new Le(this),this.refBinWriter=new Ae(this)}create(e){let t=Kr(this);return e!==void 0&&y(this,t,e),t}clone(e){let t=this.create();return y(this,t,e),t}equals(e,t){return Jr(this,e,t)}is(e,t=this.defaultCheckDepth){return this.refTypeCheck.is(e,t,!1)}isAssignable(e,t=this.defaultCheckDepth){return this.refTypeCheck.is(e,t,!0)}mergePartial(e,t){y(this,e,t)}fromBinary(e,t){let n=Lr(t);return this.internalBinaryRead(n.readerFactory(e),e.byteLength,n)}fromJson(e,t){return this.internalJsonRead(e,Vr(t))}fromJsonString(e,t){let n=JSON.parse(e);return this.fromJson(n,t)}toJson(e,t){return this.internalJsonWrite(e,Mr(t))}toJsonString(e,t){var n;let i=this.toJson(e,t);return JSON.stringify(i,null,(n=t?.prettySpaces)!==null&&n!==void 0?n:0)}toBinary(e,t){let n=Dr(t);return this.internalBinaryWrite(e,n.writerFactory(),n).finish()}internalJsonRead(e,t,n){if(e!==null&&typeof e=="object"&&!Array.isArray(e)){let i=n??this.create();return this.refJsonReader.read(e,i,t),i}throw new Error(`Unable to parse message ${this.typeName} from JSON ${Be(e)}.`)}internalJsonWrite(e,t){return this.refJsonWriter.write(e,t)}internalBinaryWrite(e,t,n){return this.refBinWriter.write(e,t,n),t}internalBinaryRead(e,t,n,i){let r=i??this.create();return this.refBinReader.read(e,r,n,t),r}};var us=g(h(),1);var qo=g(h(),1);var Je=class extends m{constructor(){super("youtube.component.Label",[{no:1,name:"runs",kind:"message",repeat:1,T:()=>q}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.runs=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.runs.push(q.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.runs.length;r++)q.internalBinaryWrite(e.runs[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},W=new Je,Xe=class extends m{constructor(){super("youtube.component.Run",[{no:1,name:"text",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.text="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.text=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.text!==""&&t.tag(1,f.LengthDelimited).string(e.text);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},q=new Xe;var ts=g(h(),1);var ze=class extends m{constructor(){super("youtube.component.ResponseContext",[{no:6,name:"serviceTrackingParams",kind:"message",repeat:1,T:()=>qe}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.serviceTrackingParams=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 6:r.serviceTrackingParams.push(qe.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.serviceTrackingParams.length;r++)qe.internalBinaryWrite(e.serviceTrackingParams[r],t.tag(6,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},$e=new ze,Ze=class extends m{constructor(){super("youtube.component.ServiceTrackingParam",[{no:1,name:"service",kind:"scalar",T:5},{no:2,name:"params",kind:"message",repeat:1,T:()=>Ye}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.service=0,t.params=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.service=e.int32();break;case 2:r.params.push(Ye.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.service!==0&&t.tag(1,f.Varint).int32(e.service);for(let r=0;r<e.params.length;r++)Ye.internalBinaryWrite(e.params[r],t.tag(2,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},qe=new Ze,Qe=class extends m{constructor(){super("youtube.component.Param",[{no:1,name:"key",kind:"scalar",T:9},{no:2,name:"value",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.key="",t.value="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.key=e.string();break;case 2:r.value=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.key!==""&&t.tag(1,f.LengthDelimited).string(e.key),e.value!==""&&t.tag(2,f.LengthDelimited).string(e.value);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Ye=new Qe;var mt=class extends m{constructor(){super("youtube.response.browse.Browse",[{no:1,name:"responseContext",kind:"message",T:()=>$e},{no:9,name:"content",kind:"message",T:()=>E},{no:10,name:"onResponseReceivedAction",kind:"message",T:()=>E}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.responseContext=$e.internalBinaryRead(e,e.uint32(),n,r.responseContext);break;case 9:r.content=E.internalBinaryRead(e,e.uint32(),n,r.content);break;case 10:r.onResponseReceivedAction=E.internalBinaryRead(e,e.uint32(),n,r.onResponseReceivedAction);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.responseContext&&$e.internalBinaryWrite(e.responseContext,t.tag(1,f.LengthDelimited).fork(),n).join(),e.content&&E.internalBinaryWrite(e.content,t.tag(9,f.LengthDelimited).fork(),n).join(),e.onResponseReceivedAction&&E.internalBinaryWrite(e.onResponseReceivedAction,t.tag(10,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},qr=new mt,gt=class extends m{constructor(){super("youtube.response.browse.Content",[{no:58173949,name:"singleColumnResultsRenderer",kind:"message",T:()=>et},{no:153515154,name:"elementRenderer",kind:"message",T:()=>ne},{no:49399797,name:"sectionListRenderer",kind:"message",T:()=>Y},{no:50195462,name:"itemSectionRenderer",kind:"message",T:()=>z}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 58173949:r.singleColumnResultsRenderer=et.internalBinaryRead(e,e.uint32(),n,r.singleColumnResultsRenderer);break;case 153515154:r.elementRenderer=ne.internalBinaryRead(e,e.uint32(),n,r.elementRenderer);break;case 49399797:r.sectionListRenderer=Y.internalBinaryRead(e,e.uint32(),n,r.sectionListRenderer);break;case 50195462:r.itemSectionRenderer=z.internalBinaryRead(e,e.uint32(),n,r.itemSectionRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.singleColumnResultsRenderer&&et.internalBinaryWrite(e.singleColumnResultsRenderer,t.tag(58173949,f.LengthDelimited).fork(),n).join(),e.elementRenderer&&ne.internalBinaryWrite(e.elementRenderer,t.tag(153515154,f.LengthDelimited).fork(),n).join(),e.sectionListRenderer&&Y.internalBinaryWrite(e.sectionListRenderer,t.tag(49399797,f.LengthDelimited).fork(),n).join(),e.itemSectionRenderer&&z.internalBinaryWrite(e.itemSectionRenderer,t.tag(50195462,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},E=new gt,bt=class extends m{constructor(){super("youtube.response.browse.SingleColumnResultsRenderer",[{no:1,name:"tabs",kind:"message",repeat:1,T:()=>tt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.tabs=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.tabs.push(tt.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.tabs.length;r++)tt.internalBinaryWrite(e.tabs[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},et=new bt,kt=class extends m{constructor(){super("youtube.response.browse.BrowseTabSupportedRenderer",[{no:58174010,name:"tabRenderer",kind:"message",T:()=>nt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 58174010:r.tabRenderer=nt.internalBinaryRead(e,e.uint32(),n,r.tabRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.tabRenderer&&nt.internalBinaryWrite(e.tabRenderer,t.tag(58174010,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},tt=new kt,Rt=class extends m{constructor(){super("youtube.response.browse.TabRenderer",[{no:4,name:"content",kind:"message",T:()=>E}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 4:r.content=E.internalBinaryRead(e,e.uint32(),n,r.content);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.content&&E.internalBinaryWrite(e.content,t.tag(4,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},nt=new Rt,wt=class extends m{constructor(){super("youtube.response.browse.SectionListRenderer",[{no:1,name:"sectionListSupportedRenderers",kind:"message",repeat:1,T:()=>rt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.sectionListSupportedRenderers=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.sectionListSupportedRenderers.push(rt.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.sectionListSupportedRenderers.length;r++)rt.internalBinaryWrite(e.sectionListSupportedRenderers[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Y=new wt,Bt=class extends m{constructor(){super("youtube.response.browse.SectionListSupportedRenderer",[{no:50195462,name:"itemSectionRenderer",kind:"message",T:()=>z},{no:51845067,name:"shelfRenderer",kind:"message",T:()=>dt},{no:221496734,name:"musicDescriptionShelfRenderer",kind:"message",T:()=>ht},{no:153515154,name:"elementRenderer",kind:"message",T:()=>ne}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 50195462:r.itemSectionRenderer=z.internalBinaryRead(e,e.uint32(),n,r.itemSectionRenderer);break;case 51845067:r.shelfRenderer=dt.internalBinaryRead(e,e.uint32(),n,r.shelfRenderer);break;case 221496734:r.musicDescriptionShelfRenderer=ht.internalBinaryRead(e,e.uint32(),n,r.musicDescriptionShelfRenderer);break;case 153515154:r.elementRenderer=ne.internalBinaryRead(e,e.uint32(),n,r.elementRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.itemSectionRenderer&&z.internalBinaryWrite(e.itemSectionRenderer,t.tag(50195462,f.LengthDelimited).fork(),n).join(),e.shelfRenderer&&dt.internalBinaryWrite(e.shelfRenderer,t.tag(51845067,f.LengthDelimited).fork(),n).join(),e.musicDescriptionShelfRenderer&&ht.internalBinaryWrite(e.musicDescriptionShelfRenderer,t.tag(221496734,f.LengthDelimited).fork(),n).join(),e.elementRenderer&&ne.internalBinaryWrite(e.elementRenderer,t.tag(153515154,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},rt=new Bt,It=class extends m{constructor(){super("youtube.response.browse.ItemSectionRenderer",[{no:1,name:"richItemContents",kind:"message",repeat:1,T:()=>te}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.richItemContents=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.richItemContents.push(te.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.richItemContents.length;r++)te.internalBinaryWrite(e.richItemContents[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},z=new It,Tt=class extends m{constructor(){super("youtube.response.browse.RichItemContent",[{no:153515154,name:"videoWithContextRenderer",kind:"message",T:()=>ne}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 153515154:r.videoWithContextRenderer=ne.internalBinaryRead(e,e.uint32(),n,r.videoWithContextRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.videoWithContextRenderer&&ne.internalBinaryWrite(e.videoWithContextRenderer,t.tag(153515154,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},te=new Tt,Ct=class extends m{constructor(){super("youtube.response.browse.ElementRenderer",[{no:172660663,name:"videoRendererContent",kind:"message",T:()=>it}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 172660663:r.videoRendererContent=it.internalBinaryRead(e,e.uint32(),n,r.videoRendererContent);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.videoRendererContent&&it.internalBinaryWrite(e.videoRendererContent,t.tag(172660663,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ne=new Ct,xt=class extends m{constructor(){super("youtube.response.browse.VideoRendererContent",[{no:1,name:"videoInfo",kind:"message",T:()=>at},{no:2,name:"renderInfo",kind:"message",T:()=>ut}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.videoInfo=at.internalBinaryRead(e,e.uint32(),n,r.videoInfo);break;case 2:r.renderInfo=ut.internalBinaryRead(e,e.uint32(),n,r.renderInfo);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.videoInfo&&at.internalBinaryWrite(e.videoInfo,t.tag(1,f.LengthDelimited).fork(),n).join(),e.renderInfo&&ut.internalBinaryWrite(e.renderInfo,t.tag(2,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},it=new xt,Wt=class extends m{constructor(){super("youtube.response.browse.VideoInfo",[{no:168777401,name:"videoContext",kind:"message",T:()=>ot}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 168777401:r.videoContext=ot.internalBinaryRead(e,e.uint32(),n,r.videoContext);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.videoContext&&ot.internalBinaryWrite(e.videoContext,t.tag(168777401,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},at=new Wt,Nt=class extends m{constructor(){super("youtube.response.browse.VideoContext",[{no:5,name:"videoContent",kind:"message",T:()=>st}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 5:r.videoContent=st.internalBinaryRead(e,e.uint32(),n,r.videoContent);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.videoContent&&st.internalBinaryWrite(e.videoContent,t.tag(5,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ot=new Nt,St=class extends m{constructor(){super("youtube.response.browse.VideoContent",[{no:465160965,name:"timedLyricsRender",kind:"message",T:()=>lt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 465160965:r.timedLyricsRender=lt.internalBinaryRead(e,e.uint32(),n,r.timedLyricsRender);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.timedLyricsRender&&lt.internalBinaryWrite(e.timedLyricsRender,t.tag(465160965,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},st=new St,Ot=class extends m{constructor(){super("youtube.response.browse.TimedLyricsRender",[{no:4,name:"timedLyricsContent",kind:"message",T:()=>ct}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 4:r.timedLyricsContent=ct.internalBinaryRead(e,e.uint32(),n,r.timedLyricsContent);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.timedLyricsContent&&ct.internalBinaryWrite(e.timedLyricsContent,t.tag(4,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},lt=new Ot,Pt=class extends m{constructor(){super("youtube.response.browse.TimedLyricsContent",[{no:1,name:"runs",kind:"message",repeat:1,T:()=>q},{no:2,name:"footerLabel",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.runs=[],t.footerLabel="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.runs.push(q.internalBinaryRead(e,e.uint32(),n));break;case 2:r.footerLabel=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.runs.length;r++)q.internalBinaryWrite(e.runs[r],t.tag(1,f.LengthDelimited).fork(),n).join();e.footerLabel!==""&&t.tag(2,f.LengthDelimited).string(e.footerLabel);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ct=new Pt,Ut=class extends m{constructor(){super("youtube.response.browse.RenderInfo",[{no:183314536,name:"layoutRender",kind:"message",T:()=>ft}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 183314536:r.layoutRender=ft.internalBinaryRead(e,e.uint32(),n,r.layoutRender);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.layoutRender&&ft.internalBinaryWrite(e.layoutRender,t.tag(183314536,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ut=new Ut,Et=class extends m{constructor(){super("youtube.response.browse.LayoutRender",[{no:1,name:"eml",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.eml="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.eml=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.eml!==""&&t.tag(1,f.LengthDelimited).string(e.eml);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ft=new Et,Ft=class extends m{constructor(){super("youtube.response.browse.ShelfRenderer",[{no:5,name:"richSectionContent",kind:"message",T:()=>pt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 5:r.richSectionContent=pt.internalBinaryRead(e,e.uint32(),n,r.richSectionContent);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.richSectionContent&&pt.internalBinaryWrite(e.richSectionContent,t.tag(5,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},dt=new Ft,Lt=class extends m{constructor(){super("youtube.response.browse.RichSectionContent",[{no:51431404,name:"reelShelfRenderer",kind:"message",T:()=>yt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 51431404:r.reelShelfRenderer=yt.internalBinaryRead(e,e.uint32(),n,r.reelShelfRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.reelShelfRenderer&&yt.internalBinaryWrite(e.reelShelfRenderer,t.tag(51431404,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},pt=new Lt,At=class extends m{constructor(){super("youtube.response.browse.ReelShelfRenderer",[{no:1,name:"richItemContents",kind:"message",repeat:1,T:()=>te}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.richItemContents=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.richItemContents.push(te.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.richItemContents.length;r++)te.internalBinaryWrite(e.richItemContents[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},yt=new At,Dt=class extends m{constructor(){super("youtube.response.browse.MusicDescriptionShelfRenderer",[{no:3,name:"description",kind:"message",T:()=>W},{no:10,name:"footer",kind:"message",T:()=>W}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 3:r.description=W.internalBinaryRead(e,e.uint32(),n,r.description);break;case 10:r.footer=W.internalBinaryRead(e,e.uint32(),n,r.footer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.description&&W.internalBinaryWrite(e.description,t.tag(3,f.LengthDelimited).fork(),n).join(),e.footer&&W.internalBinaryWrite(e.footer,t.tag(10,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ht=new Dt;var gs=g(h(),1);var Vt=class extends m{constructor(){super("youtube.response.next.Next",[{no:7,name:"content",kind:"message",T:()=>$t},{no:8,name:"onResponseReceivedAction",kind:"message",T:()=>E}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 7:r.content=$t.internalBinaryRead(e,e.uint32(),n,r.content);break;case 8:r.onResponseReceivedAction=E.internalBinaryRead(e,e.uint32(),n,r.onResponseReceivedAction);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.content&&$t.internalBinaryWrite(e.content,t.tag(7,f.LengthDelimited).fork(),n).join(),e.onResponseReceivedAction&&E.internalBinaryWrite(e.onResponseReceivedAction,t.tag(8,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},re=new Vt,Mt=class extends m{constructor(){super("youtube.response.next.Content",[{no:51779735,name:"nextResult",kind:"message",T:()=>jt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 51779735:r.nextResult=jt.internalBinaryRead(e,e.uint32(),n,r.nextResult);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.nextResult&&jt.internalBinaryWrite(e.nextResult,t.tag(51779735,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},$t=new Mt,vt=class extends m{constructor(){super("youtube.response.next.NextResult",[{no:1,name:"content",kind:"message",T:()=>E}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.content=E.internalBinaryRead(e,e.uint32(),n,r.content);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.content&&E.internalBinaryWrite(e.content,t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},jt=new vt;var xs=g(h(),1);var Kt=class extends m{constructor(){super("youtube.response.search.Search",[{no:4,name:"content",kind:"message",T:()=>E},{no:7,name:"onResponseReceivedCommand",kind:"message",T:()=>Gt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 4:r.content=E.internalBinaryRead(e,e.uint32(),n,r.content);break;case 7:r.onResponseReceivedCommand=Gt.internalBinaryRead(e,e.uint32(),n,r.onResponseReceivedCommand);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.content&&E.internalBinaryWrite(e.content,t.tag(4,f.LengthDelimited).fork(),n).join(),e.onResponseReceivedCommand&&Gt.internalBinaryWrite(e.onResponseReceivedCommand,t.tag(7,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Yr=new Kt,Ht=class extends m{constructor(){super("youtube.response.search.OnResponseReceivedCommand",[{no:50195462,name:"itemSectionRenderer",kind:"message",T:()=>z},{no:49399797,name:"appendContinuationItemsAction",kind:"message",T:()=>Y}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 50195462:r.itemSectionRenderer=z.internalBinaryRead(e,e.uint32(),n,r.itemSectionRenderer);break;case 49399797:r.appendContinuationItemsAction=Y.internalBinaryRead(e,e.uint32(),n,r.appendContinuationItemsAction);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.itemSectionRenderer&&z.internalBinaryWrite(e.itemSectionRenderer,t.tag(50195462,f.LengthDelimited).fork(),n).join(),e.appendContinuationItemsAction&&Y.internalBinaryWrite(e.appendContinuationItemsAction,t.tag(49399797,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Gt=new Ht;var Us=g(h(),1);var Zt=class extends m{constructor(){super("youtube.response.shorts.Shorts",[{no:2,name:"entries",kind:"message",repeat:2,T:()=>_t}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.entries=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 2:r.entries.push(_t.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.entries.length;r++)_t.internalBinaryWrite(e.entries[r],t.tag(2,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},zr=new Zt,Qt=class extends m{constructor(){super("youtube.response.shorts.Entry",[{no:1,name:"command",kind:"message",T:()=>Jt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.command=Jt.internalBinaryRead(e,e.uint32(),n,r.command);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.command&&Jt.internalBinaryWrite(e.command,t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},_t=new Qt,en=class extends m{constructor(){super("youtube.response.shorts.Command",[{no:139608561,name:"reelWatchEndpoint",kind:"message",T:()=>Xt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 139608561:r.reelWatchEndpoint=Xt.internalBinaryRead(e,e.uint32(),n,r.reelWatchEndpoint);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.reelWatchEndpoint&&Xt.internalBinaryWrite(e.reelWatchEndpoint,t.tag(139608561,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Jt=new en,tn=class extends m{constructor(){super("youtube.response.shorts.ReelWatchEndpoint",[{no:8,name:"overlay",kind:"message",T:()=>Yt},{no:16,name:"adClientParams",kind:"message",T:()=>qt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 8:r.overlay=Yt.internalBinaryRead(e,e.uint32(),n,r.overlay);break;case 16:r.adClientParams=qt.internalBinaryRead(e,e.uint32(),n,r.adClientParams);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.overlay&&Yt.internalBinaryWrite(e.overlay,t.tag(8,f.LengthDelimited).fork(),n).join(),e.adClientParams&&qt.internalBinaryWrite(e.adClientParams,t.tag(16,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Xt=new tn,nn=class extends m{constructor(){super("youtube.response.shorts.AdClientParams",[{no:1,name:"isAd",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.isAd=!1,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.isAd=e.bool();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.isAd!==!1&&t.tag(1,f.Varint).bool(e.isAd);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},qt=new nn,rn=class extends m{constructor(){super("youtube.response.shorts.Overlay",[{no:139970731,name:"reelPlayerOverlayRenderer",kind:"message",T:()=>zt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 139970731:r.reelPlayerOverlayRenderer=zt.internalBinaryRead(e,e.uint32(),n,r.reelPlayerOverlayRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.reelPlayerOverlayRenderer&&zt.internalBinaryWrite(e.reelPlayerOverlayRenderer,t.tag(139970731,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Yt=new rn,an=class extends m{constructor(){super("youtube.response.shorts.ReelPlayerOverlayRenderer",[{no:12,name:"style",kind:"scalar",T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.style=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 12:r.style=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.style!==0&&t.tag(12,f.Varint).int32(e.style);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},zt=new an;var $s=g(h(),1);var ln=class extends m{constructor(){super("youtube.response.guide.Guide",[{no:4,name:"labelItems",kind:"message",repeat:1,T:()=>ie},{no:6,name:"iconItems",kind:"message",repeat:1,T:()=>ie}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.labelItems=[],t.iconItems=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 4:r.labelItems.push(ie.internalBinaryRead(e,e.uint32(),n));break;case 6:r.iconItems.push(ie.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.labelItems.length;r++)ie.internalBinaryWrite(e.labelItems[r],t.tag(4,f.LengthDelimited).fork(),n).join();for(let r=0;r<e.iconItems.length;r++)ie.internalBinaryWrite(e.iconItems[r],t.tag(6,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Zr=new ln,cn=class extends m{constructor(){super("youtube.response.guide.Item",[{no:117866661,name:"guideSectionRenderer",kind:"message",T:()=>on}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 117866661:r.guideSectionRenderer=on.internalBinaryRead(e,e.uint32(),n,r.guideSectionRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.guideSectionRenderer&&on.internalBinaryWrite(e.guideSectionRenderer,t.tag(117866661,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ie=new cn,un=class extends m{constructor(){super("youtube.response.guide.GuideSectionRenderer",[{no:1,name:"rendererItems",kind:"message",repeat:1,T:()=>sn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.rendererItems=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.rendererItems.push(sn.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.rendererItems.length;r++)sn.internalBinaryWrite(e.rendererItems[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},on=new un,fn=class extends m{constructor(){super("youtube.response.guide.RendererItem",[{no:318370163,name:"iconRender",kind:"message",T:()=>ae},{no:117501096,name:"labelRender",kind:"message",T:()=>ae}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 318370163:r.iconRender=ae.internalBinaryRead(e,e.uint32(),n,r.iconRender);break;case 117501096:r.labelRender=ae.internalBinaryRead(e,e.uint32(),n,r.labelRender);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.iconRender&&ae.internalBinaryWrite(e.iconRender,t.tag(318370163,f.LengthDelimited).fork(),n).join(),e.labelRender&&ae.internalBinaryWrite(e.labelRender,t.tag(117501096,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},sn=new fn,dn=class extends m{constructor(){super("youtube.response.guide.guideEntryRenderer",[{no:1,name:"browseId",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.browseId="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.browseId=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.browseId!==""&&t.tag(1,f.LengthDelimited).string(e.browseId);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ae=new dn;var Hs=g(h(),1);var Tn=class extends m{constructor(){super("youtube.response.player.Player",[{no:7,name:"adPlacements",kind:"message",repeat:1,T:()=>pn},{no:2,name:"playabilityStatus",kind:"message",T:()=>hn},{no:9,name:"playbackTracking",kind:"message",T:()=>bn},{no:10,name:"captions",kind:"message",T:()=>kn},{no:68,name:"adSlots",kind:"message",repeat:1,T:()=>Bn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.adPlacements=[],t.adSlots=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 7:r.adPlacements.push(pn.internalBinaryRead(e,e.uint32(),n));break;case 2:r.playabilityStatus=hn.internalBinaryRead(e,e.uint32(),n,r.playabilityStatus);break;case 9:r.playbackTracking=bn.internalBinaryRead(e,e.uint32(),n,r.playbackTracking);break;case 10:r.captions=kn.internalBinaryRead(e,e.uint32(),n,r.captions);break;case 68:r.adSlots.push(Bn.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.adPlacements.length;r++)pn.internalBinaryWrite(e.adPlacements[r],t.tag(7,f.LengthDelimited).fork(),n).join();e.playabilityStatus&&hn.internalBinaryWrite(e.playabilityStatus,t.tag(2,f.LengthDelimited).fork(),n).join(),e.playbackTracking&&bn.internalBinaryWrite(e.playbackTracking,t.tag(9,f.LengthDelimited).fork(),n).join(),e.captions&&kn.internalBinaryWrite(e.captions,t.tag(10,f.LengthDelimited).fork(),n).join();for(let r=0;r<e.adSlots.length;r++)Bn.internalBinaryWrite(e.adSlots[r],t.tag(68,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},oe=new Tn,Cn=class extends m{constructor(){super("youtube.response.player.AdPlacement",[{no:84813246,name:"adPlacementRenderer",kind:"message",T:()=>yn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 84813246:r.adPlacementRenderer=yn.internalBinaryRead(e,e.uint32(),n,r.adPlacementRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.adPlacementRenderer&&yn.internalBinaryWrite(e.adPlacementRenderer,t.tag(84813246,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},pn=new Cn,xn=class extends m{constructor(){super("youtube.response.player.AdPlacementRenderer",[{no:4,name:"params",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.params="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 4:r.params=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.params!==""&&t.tag(4,f.LengthDelimited).string(e.params);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},yn=new xn,Wn=class extends m{constructor(){super("youtube.response.player.PlayabilityStatus",[{no:21,name:"pictureInPictureRender",kind:"message",T:()=>me},{no:11,name:"backgroundPlayerRender",kind:"message",T:()=>ge}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 21:r.pictureInPictureRender=me.internalBinaryRead(e,e.uint32(),n,r.pictureInPictureRender);break;case 11:r.backgroundPlayerRender=ge.internalBinaryRead(e,e.uint32(),n,r.backgroundPlayerRender);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.pictureInPictureRender&&me.internalBinaryWrite(e.pictureInPictureRender,t.tag(21,f.LengthDelimited).fork(),n).join(),e.backgroundPlayerRender&&ge.internalBinaryWrite(e.backgroundPlayerRender,t.tag(11,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},hn=new Wn,Nn=class extends m{constructor(){super("youtube.response.player.PictureInPictureSupportedRenderer",[{no:151635310,name:"pictureInPictureAbility",kind:"message",T:()=>mn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 151635310:r.pictureInPictureAbility=mn.internalBinaryRead(e,e.uint32(),n,r.pictureInPictureAbility);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.pictureInPictureAbility&&mn.internalBinaryWrite(e.pictureInPictureAbility,t.tag(151635310,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},me=new Nn,Sn=class extends m{constructor(){super("youtube.response.player.BackgroundSupportedRenderer",[{no:64657230,name:"backgroundAbility",kind:"message",T:()=>gn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 64657230:r.backgroundAbility=gn.internalBinaryRead(e,e.uint32(),n,r.backgroundAbility);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.backgroundAbility&&gn.internalBinaryWrite(e.backgroundAbility,t.tag(64657230,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ge=new Sn,On=class extends m{constructor(){super("youtube.response.player.PictureInPictureAbility",[{no:1,name:"active",kind:"scalar",T:8},{no:4,name:"f4",kind:"scalar",T:5},{no:6,name:"f6",kind:"scalar",T:5},{no:8,name:"f8",kind:"scalar",T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.active=!1,t.f4=0,t.f6=0,t.f8=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.active=e.bool();break;case 4:r.f4=e.int32();break;case 6:r.f6=e.int32();break;case 8:r.f8=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.active!==!1&&t.tag(1,f.Varint).bool(e.active),e.f4!==0&&t.tag(4,f.Varint).int32(e.f4),e.f6!==0&&t.tag(6,f.Varint).int32(e.f6),e.f8!==0&&t.tag(8,f.Varint).int32(e.f8);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},mn=new On,Pn=class extends m{constructor(){super("youtube.response.player.BackgroundAbility",[{no:1,name:"active",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.active=!1,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.active=e.bool();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.active!==!1&&t.tag(1,f.Varint).bool(e.active);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},gn=new Pn,Un=class extends m{constructor(){super("youtube.response.player.PlaybackTracking",[{no:1,name:"videostatsPlaybackUrl",kind:"message",T:()=>P},{no:2,name:"videostatsDelayplayUrl",kind:"message",T:()=>P},{no:3,name:"videostatsWatchtimeUrl",kind:"message",T:()=>P},{no:4,name:"ptrackingUrl",kind:"message",T:()=>P},{no:5,name:"qoeUrl",kind:"message",T:()=>P},{no:13,name:"atrUrl",kind:"message",T:()=>P},{no:15,name:"videostatsEngageUrl",kind:"message",T:()=>P},{no:18,name:"pageadViewthroughconversion",kind:"message",T:()=>P}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.videostatsPlaybackUrl=P.internalBinaryRead(e,e.uint32(),n,r.videostatsPlaybackUrl);break;case 2:r.videostatsDelayplayUrl=P.internalBinaryRead(e,e.uint32(),n,r.videostatsDelayplayUrl);break;case 3:r.videostatsWatchtimeUrl=P.internalBinaryRead(e,e.uint32(),n,r.videostatsWatchtimeUrl);break;case 4:r.ptrackingUrl=P.internalBinaryRead(e,e.uint32(),n,r.ptrackingUrl);break;case 5:r.qoeUrl=P.internalBinaryRead(e,e.uint32(),n,r.qoeUrl);break;case 13:r.atrUrl=P.internalBinaryRead(e,e.uint32(),n,r.atrUrl);break;case 15:r.videostatsEngageUrl=P.internalBinaryRead(e,e.uint32(),n,r.videostatsEngageUrl);break;case 18:r.pageadViewthroughconversion=P.internalBinaryRead(e,e.uint32(),n,r.pageadViewthroughconversion);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.videostatsPlaybackUrl&&P.internalBinaryWrite(e.videostatsPlaybackUrl,t.tag(1,f.LengthDelimited).fork(),n).join(),e.videostatsDelayplayUrl&&P.internalBinaryWrite(e.videostatsDelayplayUrl,t.tag(2,f.LengthDelimited).fork(),n).join(),e.videostatsWatchtimeUrl&&P.internalBinaryWrite(e.videostatsWatchtimeUrl,t.tag(3,f.LengthDelimited).fork(),n).join(),e.ptrackingUrl&&P.internalBinaryWrite(e.ptrackingUrl,t.tag(4,f.LengthDelimited).fork(),n).join(),e.qoeUrl&&P.internalBinaryWrite(e.qoeUrl,t.tag(5,f.LengthDelimited).fork(),n).join(),e.atrUrl&&P.internalBinaryWrite(e.atrUrl,t.tag(13,f.LengthDelimited).fork(),n).join(),e.videostatsEngageUrl&&P.internalBinaryWrite(e.videostatsEngageUrl,t.tag(15,f.LengthDelimited).fork(),n).join(),e.pageadViewthroughconversion&&P.internalBinaryWrite(e.pageadViewthroughconversion,t.tag(18,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},bn=new Un,En=class extends m{constructor(){super("youtube.response.player.Tracking",[{no:1,name:"baseUrl",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.baseUrl="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.baseUrl=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.baseUrl!==""&&t.tag(1,f.LengthDelimited).string(e.baseUrl);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},P=new En,Fn=class extends m{constructor(){super("youtube.response.player.Captions",[{no:51621377,name:"playerCaptionsTrackListRenderer",kind:"message",jsonName:"playerCaptionsTracklistRenderer",T:()=>Rn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 51621377:r.playerCaptionsTrackListRenderer=Rn.internalBinaryRead(e,e.uint32(),n,r.playerCaptionsTrackListRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.playerCaptionsTrackListRenderer&&Rn.internalBinaryWrite(e.playerCaptionsTrackListRenderer,t.tag(51621377,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},kn=new Fn,Ln=class extends m{constructor(){super("youtube.response.player.PlayerCaptionsTrackListRenderer",[{no:1,name:"captionTracks",kind:"message",repeat:1,T:()=>be},{no:2,name:"audioTracks",kind:"message",repeat:1,T:()=>wn},{no:3,name:"translationLanguages",kind:"message",repeat:1,T:()=>ke},{no:4,name:"defaultAudioTrackIndex",kind:"scalar",opt:!0,T:5},{no:6,name:"defaultCaptionTrackIndex",kind:"scalar",opt:!0,T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.captionTracks=[],t.audioTracks=[],t.translationLanguages=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.captionTracks.push(be.internalBinaryRead(e,e.uint32(),n));break;case 2:r.audioTracks.push(wn.internalBinaryRead(e,e.uint32(),n));break;case 3:r.translationLanguages.push(ke.internalBinaryRead(e,e.uint32(),n));break;case 4:r.defaultAudioTrackIndex=e.int32();break;case 6:r.defaultCaptionTrackIndex=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.captionTracks.length;r++)be.internalBinaryWrite(e.captionTracks[r],t.tag(1,f.LengthDelimited).fork(),n).join();for(let r=0;r<e.audioTracks.length;r++)wn.internalBinaryWrite(e.audioTracks[r],t.tag(2,f.LengthDelimited).fork(),n).join();for(let r=0;r<e.translationLanguages.length;r++)ke.internalBinaryWrite(e.translationLanguages[r],t.tag(3,f.LengthDelimited).fork(),n).join();e.defaultAudioTrackIndex!==void 0&&t.tag(4,f.Varint).int32(e.defaultAudioTrackIndex),e.defaultCaptionTrackIndex!==void 0&&t.tag(6,f.Varint).int32(e.defaultCaptionTrackIndex);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Rn=new Ln,An=class extends m{constructor(){super("youtube.response.player.CaptionTrack",[{no:1,name:"baseUrl",kind:"scalar",T:9},{no:2,name:"name",kind:"message",T:()=>W},{no:3,name:"vssId",kind:"scalar",T:9},{no:4,name:"languageCode",kind:"scalar",T:9},{no:5,name:"kind",kind:"scalar",opt:!0,T:9},{no:6,name:"rtl",kind:"scalar",opt:!0,T:8},{no:7,name:"isTranslatable",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.baseUrl="",t.vssId="",t.languageCode="",t.isTranslatable=!1,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.baseUrl=e.string();break;case 2:r.name=W.internalBinaryRead(e,e.uint32(),n,r.name);break;case 3:r.vssId=e.string();break;case 4:r.languageCode=e.string();break;case 5:r.kind=e.string();break;case 6:r.rtl=e.bool();break;case 7:r.isTranslatable=e.bool();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.baseUrl!==""&&t.tag(1,f.LengthDelimited).string(e.baseUrl),e.name&&W.internalBinaryWrite(e.name,t.tag(2,f.LengthDelimited).fork(),n).join(),e.vssId!==""&&t.tag(3,f.LengthDelimited).string(e.vssId),e.languageCode!==""&&t.tag(4,f.LengthDelimited).string(e.languageCode),e.kind!==void 0&&t.tag(5,f.LengthDelimited).string(e.kind),e.rtl!==void 0&&t.tag(6,f.Varint).bool(e.rtl),e.isTranslatable!==!1&&t.tag(7,f.Varint).bool(e.isTranslatable);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},be=new An,Dn=class extends m{constructor(){super("youtube.response.player.AudioTrack",[{no:2,name:"captionTrackIndices",kind:"scalar",repeat:2,T:5},{no:3,name:"defaultCaptionTrackIndex",kind:"scalar",opt:!0,T:5},{no:4,name:"forcedCaptionTrackIndex",kind:"scalar",opt:!0,T:5},{no:5,name:"visibility",kind:"scalar",opt:!0,T:5},{no:6,name:"hasDefaultTrack",kind:"scalar",opt:!0,T:8},{no:7,name:"hasForcedTrack",kind:"scalar",opt:!0,T:8},{no:8,name:"audioTrackId",kind:"scalar",opt:!0,T:9},{no:11,name:"captionsInitialState",kind:"scalar",opt:!0,T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.captionTrackIndices=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 2:if(s===f.LengthDelimited)for(let B=e.int32()+e.pos;e.pos<B;)r.captionTrackIndices.push(e.int32());else r.captionTrackIndices.push(e.int32());break;case 3:r.defaultCaptionTrackIndex=e.int32();break;case 4:r.forcedCaptionTrackIndex=e.int32();break;case 5:r.visibility=e.int32();break;case 6:r.hasDefaultTrack=e.bool();break;case 7:r.hasForcedTrack=e.bool();break;case 8:r.audioTrackId=e.string();break;case 11:r.captionsInitialState=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.captionTrackIndices.length;r++)t.tag(2,f.Varint).int32(e.captionTrackIndices[r]);e.defaultCaptionTrackIndex!==void 0&&t.tag(3,f.Varint).int32(e.defaultCaptionTrackIndex),e.forcedCaptionTrackIndex!==void 0&&t.tag(4,f.Varint).int32(e.forcedCaptionTrackIndex),e.visibility!==void 0&&t.tag(5,f.Varint).int32(e.visibility),e.hasDefaultTrack!==void 0&&t.tag(6,f.Varint).bool(e.hasDefaultTrack),e.hasForcedTrack!==void 0&&t.tag(7,f.Varint).bool(e.hasForcedTrack),e.audioTrackId!==void 0&&t.tag(8,f.LengthDelimited).string(e.audioTrackId),e.captionsInitialState!==void 0&&t.tag(11,f.Varint).int32(e.captionsInitialState);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},wn=new Dn,$n=class extends m{constructor(){super("youtube.response.player.TranslationLanguage",[{no:1,name:"languageCode",kind:"scalar",T:9},{no:2,name:"languageName",kind:"message",T:()=>W}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.languageCode="",e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.languageCode=e.string();break;case 2:r.languageName=W.internalBinaryRead(e,e.uint32(),n,r.languageName);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.languageCode!==""&&t.tag(1,f.LengthDelimited).string(e.languageCode),e.languageName&&W.internalBinaryWrite(e.languageName,t.tag(2,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ke=new $n,jn=class extends m{constructor(){super("youtube.response.player.AdSlot",[{no:424701016,name:"render",kind:"message",T:()=>In}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 424701016:r.render=In.internalBinaryRead(e,e.uint32(),n,r.render);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.render&&In.internalBinaryWrite(e.render,t.tag(424701016,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Bn=new jn,Vn=class extends m{constructor(){super("youtube.response.player.AdSlot.Render",[])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}return r}internalBinaryWrite(e,t,n){let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},In=new Vn;var Zs=g(h(),1);var Jn=class extends m{constructor(){super("youtube.response.setting.Setting",[{no:6,name:"settingItems",kind:"message",repeat:1,T:()=>_},{no:7,name:"CollectionItems",kind:"message",jsonName:"CollectionItems",repeat:1,T:()=>_}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.settingItems=[],t.collectionItems=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 6:r.settingItems.push(_.internalBinaryRead(e,e.uint32(),n));break;case 7:r.collectionItems.push(_.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.settingItems.length;r++)_.internalBinaryWrite(e.settingItems[r],t.tag(6,f.LengthDelimited).fork(),n).join();for(let r=0;r<e.collectionItems.length;r++)_.internalBinaryWrite(e.collectionItems[r],t.tag(7,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Qr=new Jn,Xn=class extends m{constructor(){super("youtube.response.setting.SettingItem",[{no:88478200,name:"backgroundPlayBackSettingRenderer",kind:"message",T:()=>Mn},{no:66930374,name:"settingCategoryCollectionRenderer",kind:"message",T:()=>vn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 88478200:r.backgroundPlayBackSettingRenderer=Mn.internalBinaryRead(e,e.uint32(),n,r.backgroundPlayBackSettingRenderer);break;case 66930374:r.settingCategoryCollectionRenderer=vn.internalBinaryRead(e,e.uint32(),n,r.settingCategoryCollectionRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.backgroundPlayBackSettingRenderer&&Mn.internalBinaryWrite(e.backgroundPlayBackSettingRenderer,t.tag(88478200,f.LengthDelimited).fork(),n).join(),e.settingCategoryCollectionRenderer&&vn.internalBinaryWrite(e.settingCategoryCollectionRenderer,t.tag(66930374,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},_=new Xn,qn=class extends m{constructor(){super("youtube.response.setting.BackgroundPlayBackSettingRenderer",[{no:1,name:"name",kind:"message",T:()=>W},{no:2,name:"backgroundPlayback",kind:"scalar",T:8},{no:3,name:"download",kind:"scalar",T:8},{no:5,name:"trackingParams",kind:"scalar",T:12},{no:9,name:"downloadQualitySelection",kind:"scalar",T:8},{no:10,name:"smartDownload",kind:"scalar",T:8},{no:14,name:"icon",kind:"message",T:()=>le}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.backgroundPlayback=!1,t.download=!1,t.trackingParams=new Uint8Array(0),t.downloadQualitySelection=!1,t.smartDownload=!1,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.name=W.internalBinaryRead(e,e.uint32(),n,r.name);break;case 2:r.backgroundPlayback=e.bool();break;case 3:r.download=e.bool();break;case 5:r.trackingParams=e.bytes();break;case 9:r.downloadQualitySelection=e.bool();break;case 10:r.smartDownload=e.bool();break;case 14:r.icon=le.internalBinaryRead(e,e.uint32(),n,r.icon);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.name&&W.internalBinaryWrite(e.name,t.tag(1,f.LengthDelimited).fork(),n).join(),e.backgroundPlayback!==!1&&t.tag(2,f.Varint).bool(e.backgroundPlayback),e.download!==!1&&t.tag(3,f.Varint).bool(e.download),e.trackingParams.length&&t.tag(5,f.LengthDelimited).bytes(e.trackingParams),e.downloadQualitySelection!==!1&&t.tag(9,f.Varint).bool(e.downloadQualitySelection),e.smartDownload!==!1&&t.tag(10,f.Varint).bool(e.smartDownload),e.icon&&le.internalBinaryWrite(e.icon,t.tag(14,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Mn=new qn,Yn=class extends m{constructor(){super("youtube.response.setting.SettingCategoryCollectionRenderer",[{no:2,name:"name",kind:"message",T:()=>W},{no:3,name:"subSettings",kind:"message",repeat:1,T:()=>Re},{no:4,name:"categoryId",kind:"scalar",T:5},{no:5,name:"icon",kind:"message",T:()=>le}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.subSettings=[],t.categoryId=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 2:r.name=W.internalBinaryRead(e,e.uint32(),n,r.name);break;case 3:r.subSettings.push(Re.internalBinaryRead(e,e.uint32(),n));break;case 4:r.categoryId=e.int32();break;case 5:r.icon=le.internalBinaryRead(e,e.uint32(),n,r.icon);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.name&&W.internalBinaryWrite(e.name,t.tag(2,f.LengthDelimited).fork(),n).join();for(let r=0;r<e.subSettings.length;r++)Re.internalBinaryWrite(e.subSettings[r],t.tag(3,f.LengthDelimited).fork(),n).join();e.categoryId!==0&&t.tag(4,f.Varint).int32(e.categoryId),e.icon&&le.internalBinaryWrite(e.icon,t.tag(5,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},vn=new Yn,zn=class extends m{constructor(){super("youtube.response.setting.Icon",[{no:1,name:"iconType",kind:"scalar",T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.iconType=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.iconType=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.iconType!==0&&t.tag(1,f.Varint).int32(e.iconType);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},le=new zn,Zn=class extends m{constructor(){super("youtube.response.setting.SubSetting",[{no:61331416,name:"settingBooleanRenderer",kind:"message",T:()=>Gn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 61331416:r.settingBooleanRenderer=Gn.internalBinaryRead(e,e.uint32(),n,r.settingBooleanRenderer);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.settingBooleanRenderer&&Gn.internalBinaryWrite(e.settingBooleanRenderer,t.tag(61331416,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Re=new Zn,Qn=class extends m{constructor(){super("youtube.response.setting.SettingBooleanRenderer",[{no:2,name:"title",kind:"message",T:()=>W},{no:3,name:"description",kind:"message",T:()=>W},{no:5,name:"enableServiceEndpoint",kind:"message",T:()=>se},{no:6,name:"disableServiceEndpoint",kind:"message",T:()=>se},{no:15,name:"itemId",kind:"scalar",T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.itemId=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 2:r.title=W.internalBinaryRead(e,e.uint32(),n,r.title);break;case 3:r.description=W.internalBinaryRead(e,e.uint32(),n,r.description);break;case 5:r.enableServiceEndpoint=se.internalBinaryRead(e,e.uint32(),n,r.enableServiceEndpoint);break;case 6:r.disableServiceEndpoint=se.internalBinaryRead(e,e.uint32(),n,r.disableServiceEndpoint);break;case 15:r.itemId=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.title&&W.internalBinaryWrite(e.title,t.tag(2,f.LengthDelimited).fork(),n).join(),e.description&&W.internalBinaryWrite(e.description,t.tag(3,f.LengthDelimited).fork(),n).join(),e.enableServiceEndpoint&&se.internalBinaryWrite(e.enableServiceEndpoint,t.tag(5,f.LengthDelimited).fork(),n).join(),e.disableServiceEndpoint&&se.internalBinaryWrite(e.disableServiceEndpoint,t.tag(6,f.LengthDelimited).fork(),n).join(),e.itemId!==0&&t.tag(15,f.Varint).int32(e.itemId);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Gn=new Qn,er=class extends m{constructor(){super("youtube.response.setting.ServiceEndpoint",[{no:81212182,name:"setClientSettingEndpoint",kind:"message",T:()=>Kn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 81212182:r.setClientSettingEndpoint=Kn.internalBinaryRead(e,e.uint32(),n,r.setClientSettingEndpoint);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.setClientSettingEndpoint&&Kn.internalBinaryWrite(e.setClientSettingEndpoint,t.tag(81212182,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},se=new er,tr=class extends m{constructor(){super("youtube.response.setting.SetClientSettingEndpoint",[{no:1,name:"settingData",kind:"message",T:()=>Hn}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.settingData=Hn.internalBinaryRead(e,e.uint32(),n,r.settingData);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.settingData&&Hn.internalBinaryWrite(e.settingData,t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Kn=new tr,nr=class extends m{constructor(){super("youtube.response.setting.SettingData",[{no:1,name:"clientSettingEnum",kind:"message",T:()=>_n},{no:3,name:"boolValue",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.boolValue=!1,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.clientSettingEnum=_n.internalBinaryRead(e,e.uint32(),n,r.clientSettingEnum);break;case 3:r.boolValue=e.bool();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.clientSettingEnum&&_n.internalBinaryWrite(e.clientSettingEnum,t.tag(1,f.LengthDelimited).fork(),n).join(),e.boolValue!==!1&&t.tag(3,f.Varint).bool(e.boolValue);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Hn=new nr,rr=class extends m{constructor(){super("youtube.response.setting.ClientSettingEnum",[{no:1,name:"item",kind:"scalar",T:5}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.item=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.item=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.item!==0&&t.tag(1,f.Varint).int32(e.item);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},_n=new rr;var ol=g(h(),1);var ir=class extends m{constructor(){super("youtube.response.watch.Watch",[{no:1,name:"contents",kind:"message",repeat:1,T:()=>Z}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.contents=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.contents.push(Z.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.contents.length;r++)Z.internalBinaryWrite(e.contents[r],t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ei=new ir,ar=class extends m{constructor(){super("youtube.response.watch.Content",[{no:2,name:"player",kind:"message",T:()=>oe},{no:3,name:"next",kind:"message",T:()=>re}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 2:r.player=oe.internalBinaryRead(e,e.uint32(),n,r.player);break;case 3:r.next=re.internalBinaryRead(e,e.uint32(),n,r.next);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.player&&oe.internalBinaryWrite(e.player,t.tag(2,f.LengthDelimited).fork(),n).join(),e.next&&re.internalBinaryWrite(e.next,t.tag(3,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Z=new ar;var dl=g(h(),1);var dr=class extends m{constructor(){super("youtube.response.config.Config",[{no:1,name:"response_context",kind:"message",T:()=>or}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.responseContext=or.internalBinaryRead(e,e.uint32(),n,r.responseContext);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.responseContext&&or.internalBinaryWrite(e.responseContext,t.tag(1,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},kr=new dr,pr=class extends m{constructor(){super("youtube.response.config.ResponseContext",[{no:16,name:"globalConfigGroup",kind:"message",T:()=>sr}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 16:r.globalConfigGroup=sr.internalBinaryRead(e,e.uint32(),n,r.globalConfigGroup);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.globalConfigGroup&&sr.internalBinaryWrite(e.globalConfigGroup,t.tag(16,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},or=new pr,yr=class extends m{constructor(){super("youtube.response.config.GlobalConfigGroup",[{no:6,name:"coldConfigGroup",kind:"message",T:()=>lr},{no:7,name:"hotConfigGroup",kind:"message",T:()=>cr},{no:4,name:"hot_hash_data",kind:"scalar",opt:!0,T:9},{no:5,name:"cold_hash_data",kind:"scalar",opt:!0,T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 6:r.coldConfigGroup=lr.internalBinaryRead(e,e.uint32(),n,r.coldConfigGroup);break;case 7:r.hotConfigGroup=cr.internalBinaryRead(e,e.uint32(),n,r.hotConfigGroup);break;case 4:r.hotHashData=e.string();break;case 5:r.coldHashData=e.string();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.coldConfigGroup&&lr.internalBinaryWrite(e.coldConfigGroup,t.tag(6,f.LengthDelimited).fork(),n).join(),e.hotConfigGroup&&cr.internalBinaryWrite(e.hotConfigGroup,t.tag(7,f.LengthDelimited).fork(),n).join(),e.hotHashData!==void 0&&t.tag(4,f.LengthDelimited).string(e.hotHashData),e.coldHashData!==void 0&&t.tag(5,f.LengthDelimited).string(e.coldHashData);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},sr=new yr,hr=class extends m{constructor(){super("youtube.response.config.ColdConfigGroup",[])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}return r}internalBinaryWrite(e,t,n){let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},lr=new hr,mr=class extends m{constructor(){super("youtube.response.config.HotConfigGroup",[{no:138536474,name:"mediaHotConfig",kind:"message",T:()=>ur}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 138536474:r.mediaHotConfig=ur.internalBinaryRead(e,e.uint32(),n,r.mediaHotConfig);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.mediaHotConfig&&ur.internalBinaryWrite(e.mediaHotConfig,t.tag(138536474,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},cr=new mr,gr=class extends m{constructor(){super("youtube.response.config.MediaHotConfig",[{no:146311580,name:"onesieHotConfig",kind:"message",T:()=>fr}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 146311580:r.onesieHotConfig=fr.internalBinaryRead(e,e.uint32(),n,r.onesieHotConfig);break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.onesieHotConfig&&fr.internalBinaryWrite(e.onesieHotConfig,t.tag(146311580,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},ur=new gr,br=class extends m{constructor(){super("youtube.response.config.OnesieHotConfig",[{no:1,name:"clientKey",kind:"scalar",T:12},{no:2,name:"encryptKey",kind:"scalar",T:12},{no:3,name:"keyExpiresInSeconds",kind:"scalar",T:3},{no:30,name:"useHotConfigToCreateOnesieRequest",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.clientKey=new Uint8Array(0),t.encryptKey=new Uint8Array(0),t.keyExpiresInSeconds="0",t.useHotConfigToCreateOnesieRequest=!1,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.clientKey=e.bytes();break;case 2:r.encryptKey=e.bytes();break;case 3:r.keyExpiresInSeconds=e.int64().toString();break;case 30:r.useHotConfigToCreateOnesieRequest=e.bool();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.clientKey.length&&t.tag(1,f.LengthDelimited).bytes(e.clientKey),e.encryptKey.length&&t.tag(2,f.LengthDelimited).bytes(e.encryptKey),e.keyExpiresInSeconds!=="0"&&t.tag(3,f.Varint).int64(e.keyExpiresInSeconds),e.useHotConfigToCreateOnesieRequest!==!1&&t.tag(30,f.Varint).bool(e.useHotConfigToCreateOnesieRequest);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},fr=new br;var Ml=g(h(),1);var yl=g(h(),1);var ml=g(h(),1);var Bl=g(h(),1);var ti=(n=>(n[n.NONE=0]="NONE",n[n.GZIP=1]="GZIP",n[n.BROTLI=2]="BROTLI",n))(ti||{}),Rr=class extends m{constructor(){super("youtube.ump.encrypted.EncryptedInnertubeResponsePart",[{no:1,name:"encryptedContent",kind:"scalar",T:12},{no:2,name:"hmac",kind:"scalar",T:12},{no:3,name:"iv",kind:"scalar",T:12},{no:4,name:"compressionAlgorithm",kind:"enum",T:()=>["youtube.ump.encrypted.CompressionAlgorithm",ti]}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.encryptedContent=new Uint8Array(0),t.hmac=new Uint8Array(0),t.iv=new Uint8Array(0),t.compressionAlgorithm=0,e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 1:r.encryptedContent=e.bytes();break;case 2:r.hmac=e.bytes();break;case 3:r.iv=e.bytes();break;case 4:r.compressionAlgorithm=e.int32();break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){e.encryptedContent.length&&t.tag(1,f.LengthDelimited).bytes(e.encryptedContent),e.hmac.length&&t.tag(2,f.LengthDelimited).bytes(e.hmac),e.iv.length&&t.tag(3,f.LengthDelimited).bytes(e.iv),e.compressionAlgorithm!==0&&t.tag(4,f.Varint).int32(e.compressionAlgorithm);let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},xi=new Rr;var Sl=g(h(),1);var wr=class extends m{constructor(){super("youtube.ump.encrypted.OnesieInnertubeResponse",[{no:4,name:"contents",kind:"message",repeat:1,T:()=>Z}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.contents=[],e!==void 0&&y(this,t,e),t}internalBinaryRead(e,t,n,i){let r=i??this.create(),c=e.pos+t;for(;e.pos<c;){let[o,s]=e.tag();switch(o){case 4:r.contents.push(Z.internalBinaryRead(e,e.uint32(),n));break;default:let a=n.readUnknownField;if(a==="throw")throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);let u=e.skip(s);a!==!1&&(a===!0?d.onRead:a)(this.typeName,r,o,s,u)}}return r}internalBinaryWrite(e,t,n){for(let r=0;r<e.contents.length;r++)Z.internalBinaryWrite(e.contents[r],t.tag(4,f.LengthDelimited).fork(),n).join();let i=n.writeUnknownFields;return i!==!1&&(i==!0?d.onWrite:i)(this.typeName,e,t),t}},Wi=new wr;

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

const ReelItemWatch = new (class extends m {
  constructor() {
    super("youtube.response.shorts.ReelItemWatch", [
      { no: 4, name: "playerResponse", kind: "message", T: () => oe }
    ]);
  }
  create(e) {
    let t = globalThis.Object.create(this.messagePrototype);
    return e !== void 0 && y(this, t, e), t;
  }
  internalBinaryRead(e, t, n, i) {
    let r = i ?? this.create(), c = e.pos + t;
    for (; e.pos < c;) {
      let [o, s] = e.tag();
      if (o === 4 && s === f.LengthDelimited) {
        r.playerResponse = oe.internalBinaryRead(e, e.uint32(), n, r.playerResponse);
      } else {
        let a = n.readUnknownField;
        if (a === "throw") throw new globalThis.Error(`Unknown field ${o} (wire type ${s}) for ${this.typeName}`);
        let u = e.skip(s);
        a !== !1 && (a === !0 ? d.onRead : a)(this.typeName, r, o, s, u);
      }
    }
    return r;
  }
  internalBinaryWrite(e, t, n) {
    if (e.playerResponse) {
      oe.internalBinaryWrite(e.playerResponse, t.tag(4, f.LengthDelimited).fork(), n).join();
    }
    let i = n.writeUnknownFields;
    return i !== !1 && (i == !0 ? d.onWrite : i)(this.typeName, e, t), t;
  }
})();

function getBrowseId(msg) {
  let browseId = "";
  iterateObj(msg?.responseContext, "key", (node) => {
    if (node.key === "browse_id") {
      browseId = node.value || "";
      return true;
    }
    return false;
  });
  return browseId;
}

const LYRIC_MAX_RAW_CHARS = 3000;
const LYRIC_MAX_ENCODED_BYTES = 4500;
const LYRIC_TIMEOUT_MS = 6000;

async function postTranslateLines(client, tl, lines) {
  const sanitized = lines.map((s) => String(s || "").replace(/[\r\n]+/g, " ").trim());
  const nonEmptyIdx = [];
  for (let i = 0; i < sanitized.length; i++) {
    if (sanitized[i]) nonEmptyIdx.push(i);
  }
  if (nonEmptyIdx.length === 0) return null;

  const chunks = [];
  let cur = [];
  let curRaw = 0;
  let curEnc = 0;
  for (const idx of nonEmptyIdx) {
    const line = sanitized[idx];
    const encLen = encodeURIComponent(line).length + 3;
    if (cur.length > 0 && (curRaw + line.length + 1 > LYRIC_MAX_RAW_CHARS || curEnc + encLen > LYRIC_MAX_ENCODED_BYTES)) {
      chunks.push(cur);
      cur = [];
      curRaw = 0;
      curEnc = 0;
    }
    cur.push(idx);
    curRaw += line.length + 1;
    curEnc += encLen;
  }
  if (cur.length > 0) chunks.push(cur);

  const translated = sanitized.slice();
  const baseLang = tl.split("-")[0].toLowerCase();
  let detectedSameLang = false;
  let anySuccess = false;

  const translateSlice = async (indices, depth) => {
    const queryText = indices.map((i) => sanitized[i]).join("\n");
    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=auto&tl=" + encodeURIComponent(tl);
    const resp = await client.fetch({
      method: "POST",
      url,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body: "q=" + encodeURIComponent(queryText),
      timeout: LYRIC_TIMEOUT_MS
    });
    if (resp.status !== 200 || !resp.body) {
      client.debug("lyric POST failed status=" + resp.status + " lines=" + indices.length);
      return false;
    }
    const data = JSON.parse(resp.body);
    if (!Array.isArray(data) || !Array.isArray(data[0])) return false;

    const detected = typeof data[2] === "string" ? data[2].toLowerCase() : "";
    if (baseLang && detected && detected.includes(baseLang)) detectedSameLang = true;

    const joined = data[0].map((seg) => (seg && seg[0]) ? String(seg[0]) : "").join("");
    const parts = joined.split(/\r?\n/);
    if (parts.length === indices.length) {
      for (let k = 0; k < indices.length; k++) {
        translated[indices[k]] = parts[k].trim();
      }
      return true;
    }
    if (indices.length > 1 && depth < 2) {
      const mid = Math.ceil(indices.length / 2);
      const ok1 = await translateSlice(indices.slice(0, mid), depth + 1);
      const ok2 = await translateSlice(indices.slice(mid), depth + 1);
      return ok1 || ok2;
    }
    if (indices.length === 1) {
      translated[indices[0]] = joined.replace(/[\r\n]+/g, " ").trim();
      return true;
    }
    client.debug("lyric line mismatch expected=" + indices.length + " got=" + parts.length);
    return false;
  };

  for (const indices of chunks) {
    try {
      if (await translateSlice(indices, 0)) anySuccess = true;
    } catch (err) {
      client.debug("lyric chunk error: " + String(err));
    }
  }

  return anySuccess ? { translated, sameLang: detectedSameLang } : null;
}

async function translateLyricsIfNeeded(client, msg, lyricLang) {
  const tl = toGoogleTranslateLang(lyricLang);
  if (!tl || tl === "off") return false;
  if (!getBrowseId(msg).startsWith("MPLYt")) return false;

  let timedTarget = null;
  let plainTarget = null;

  iterateObj(msg, "timedLyricsContent", (node) => {
    const tlc = node.timedLyricsContent;
    if (tlc && Array.isArray(tlc.runs) && tlc.runs.length > 0) {
      timedTarget = tlc;
      return true;
    }
    return false;
  });

  if (!timedTarget) {
    iterateObj(msg, "description", (node) => {
      const desc = node.description;
      if (desc && Array.isArray(desc.runs) && desc.runs[0] && desc.runs[0].text) {
        plainTarget = desc.runs[0];
        return true;
      }
      return false;
    });
  }

  const suffix = " & Translated by Google";

  try {
    if (timedTarget) {
      const origLines = timedTarget.runs.map((r) => (r && r.text) ? String(r.text) : "");
      const res = await postTranslateLines(client, tl, origLines);
      if (!res) return false;
      timedTarget.runs.forEach((run, idx) => {
        if (!run) return;
        const orig = origLines[idx].trim();
        const trans = res.translated[idx] || "";
        if (!orig || !trans) return;
        run.text = res.sameLang ? trans : (orig + "\n" + trans);
      });
      timedTarget.footerLabel = (timedTarget.footerLabel || "") + suffix;
      return true;
    }

    if (plainTarget) {
      const origLines = String(plainTarget.text).split(/\r?\n/);
      const res = await postTranslateLines(client, tl, origLines);
      if (!res) return false;
      plainTarget.text = origLines.map((orig, idx) => {
        const cleanOrig = orig.trim();
        const trans = res.translated[idx] || "";
        if (!cleanOrig) return "";
        if (!trans || res.sameLang) return trans || orig;
        return cleanOrig + "\n" + trans;
      }).join("\r\n");
      iterateObj(msg, "footer", (node) => {
        if (node.footer?.runs?.[0]) {
          node.footer.runs[0].text = (node.footer.runs[0].text || "") + suffix;
          return true;
        }
        return false;
      });
      return true;
    }
  } catch (err) {
    client.debug("lyric translate skipped: " + String(err));
  }
  return false;
}

function processPlayer(player, captionLang, client) {
  if (!player || typeof player !== "object") return false;
  let changed = false;

  const adRes = stripPlayerAdFields(player, d);
  if (adRes.changed) changed = true;

  let pipBgChanged = false;
  if (player.playabilityStatus && typeof player.playabilityStatus === "object") {
    const pipActive = player.playabilityStatus.pictureInPictureRender?.pictureInPictureAbility?.active === true;
    const bgActive = player.playabilityStatus.backgroundPlayerRender?.backgroundAbility?.active === true;
    if (!pipActive) {
      player.playabilityStatus.pictureInPictureRender = me.create({
        pictureInPictureAbility: { active: true, f4: 0, f6: 0, f8: 1 }
      });
      pipBgChanged = true;
    }
    if (!bgActive) {
      player.playabilityStatus.backgroundPlayerRender = ge.create({
        backgroundAbility: { active: true }
      });
      pipBgChanged = true;
    }
    if (pipBgChanged) changed = true;
  }

  const capChanged = applyPlayerCaptions(player, captionLang, be, ke, client);
  if (capChanged) changed = true;

  if (client) {
    client.debug(
      "player: changed=" + changed +
      " adPlacements=" + adRes.adPlacements +
      " adSlots=" + adRes.adSlots +
      " tracking=" + adRes.tracking +
      " unknownAds=" + adRes.unknownAds +
      " pipBg=" + pipBgChanged +
      " cap=" + capChanged
    );
  }
  return changed;
}

function extractOnesieFromGlobalConfigGroup(gcg, client) {
  if (!gcg || typeof gcg !== "object") return null;
  const direct = gcg.hotConfigGroup?.mediaHotConfig?.onesieHotConfig;
  if (direct && direct.clientKey?.length && direct.encryptKey?.length) {
    return direct;
  }
  // Fallback: GlobalConfigGroup field 2 (rawHotConfigGroup bytes)
  const rawList = d.list(gcg, 2);
  for (let i = 0; i < rawList.length; i++) {
    const entry = rawList[i];
    if (!entry || entry.wireType !== 2) continue;
    const payload = unwrapUnknownLd(entry.data);
    if (!payload || payload.length === 0) continue;
    try {
      const parsedHot = cr.fromBinary(payload);
      const hot = parsedHot?.mediaHotConfig?.onesieHotConfig;
      if (hot && hot.clientKey?.length && hot.encryptKey?.length) {
        if (client) client.debug("onesieHotConfig extracted via GlobalConfigGroup field 2 (rawHotConfigGroup)");
        return hot;
      }
    } catch (_) {}
  }
  return null;
}

function tryStoreOnesieKey(hot, ctxObj, sourceLabel) {
  if (!hot || !hot.clientKey?.length || !hot.encryptKey?.length) return false;
  if (hot.clientKey.length < 32) {
    ctxObj.client.debug(sourceLabel + ": ignoring short clientKey len=" + hot.clientKey.length);
    return false;
  }
  const changed = pushPlatformKey(ctxObj.state.config, ctxObj.platform, Q(hot.clientKey), Q(hot.encryptKey));
  ctxObj.client.debug(
    sourceLabel + ": onesieHotConfig captured platform=" + ctxObj.platform +
    " clientKeyLen=" + hot.clientKey.length +
    " encryptKeyLen=" + hot.encryptKey.length +
    " storedChanged=" + changed
  );
  return changed;
}

function extractOnesieKey(msg, ctxObj) {
  const rc = msg?.responseContext;
  const gcg = rc?.globalConfigGroup;
  let hot = extractOnesieFromGlobalConfigGroup(gcg, ctxObj.client);

  // Fallback: top-level Config field 2 (globalConfigGroup)
  if (!hot) {
    const topGcgList = d.list(msg, 2);
    for (let i = 0; i < topGcgList.length; i++) {
      const entry = topGcgList[i];
      if (!entry || entry.wireType !== 2) continue;
      const payload = unwrapUnknownLd(entry.data);
      if (!payload || payload.length === 0) continue;
      try {
        const parsedGcg = sr.fromBinary(payload);
        hot = extractOnesieFromGlobalConfigGroup(parsedGcg, ctxObj.client);
        if (hot) {
          ctxObj.client.debug("onesieHotConfig extracted via top-level Config field 2");
          break;
        }
      } catch (_) {}
    }
  }

  if (hot) {
    const changed = tryStoreOnesieKey(hot, ctxObj, ctxObj.routeName);
    return { bodyChanged: false, stateChanged: changed };
  }

  const topNos = d.list(msg).map((u) => u.no).slice(0, 12).join(",");
  const gcgNos = gcg ? d.list(gcg).map((u) => u.no).slice(0, 12).join(",") : "";
  ctxObj.client.debug(
    ctxObj.routeName + ": no onesieHotConfig" +
    " hasRc=" + Boolean(rc) +
    " hasGcg=" + Boolean(gcg) +
    " hasHcg=" + Boolean(gcg?.hotConfigGroup) +
    " topUnknowns=[" + topNos + "]" +
    " gcgUnknowns=[" + gcgNos + "]"
  );
  return { bodyChanged: false, stateChanged: false };
}

function tryCaptureOpportunisticKey(msg, ctxObj) {
  if (!msg || typeof msg !== "object") return false;
  // Case 1: msg.responseContext already decoded (e.g. Browse); field 16 is in its unknowns
  if (msg.responseContext) {
    const gcgEntries = d.list(msg.responseContext, 16);
    for (let i = 0; i < gcgEntries.length; i++) {
      const entry = gcgEntries[i];
      if (!entry || entry.wireType !== 2) continue;
      const payload = unwrapUnknownLd(entry.data);
      if (!payload || payload.length === 0) continue;
      try {
        const parsedGcg = sr.fromBinary(payload);
        const hot = extractOnesieFromGlobalConfigGroup(parsedGcg, ctxObj.client);
        if (hot) return tryStoreOnesieKey(hot, ctxObj, ctxObj.routeName + "(rc.16)");
      } catch (_) {}
    }
  }
  // Case 2: field 1 (responseContext) sitting in root unknowns on other routes
  const rcEntries = d.list(msg, 1);
  for (let i = 0; i < rcEntries.length; i++) {
    const entry = rcEntries[i];
    if (!entry || entry.wireType !== 2) continue;
    const payload = unwrapUnknownLd(entry.data);
    if (!payload || payload.length === 0) continue;
    try {
      const parsedRc = or.fromBinary(payload);
      const hot = extractOnesieFromGlobalConfigGroup(parsedRc?.globalConfigGroup, ctxObj.client);
      if (hot) return tryStoreOnesieKey(hot, ctxObj, ctxObj.routeName + "(f1.16)");
    } catch (_) {}
  }
  return false;
}

function logFeedStats(client, routeName, stats, changed) {
  client.debug(
    routeName + ": changed=" + changed +
    " rich=" + stats.richRemoved +
    " sec=" + stats.sectionRemoved +
    " emptySec=" + stats.emptySectionPruned +
    " tlv=" + stats.tlvPruned +
    (stats.seenEmls.length ? " emls=[" + stats.seenEmls.slice(0, 6).join(",") + "]" : "")
  );
}

const ROUTES = [
  {
    name: "browse",
    path: "browse",
    msgType: qr,
    async handle(msg, ctxObj) {
      const stats = { richRemoved: 0, sectionRemoved: 0, emptySectionPruned: 0, tlvPruned: 0, seenEmls: [] };
      const adChanged = stripFeedAds(msg, d, { blockShorts: ctxObj.params.blockShorts, stats });
      const lyricChanged = await translateLyricsIfNeeded(ctxObj.client, msg, ctxObj.params.lyricLang);
      logFeedStats(ctxObj.client, "browse", stats, adChanged || lyricChanged);
      return { bodyChanged: adChanged || lyricChanged, stateChanged: false };
    }
  },
  {
    name: "next",
    path: "next",
    msgType: re,
    handle(msg, ctxObj) {
      const stats = { richRemoved: 0, sectionRemoved: 0, emptySectionPruned: 0, tlvPruned: 0, seenEmls: [] };
      const adChanged = stripFeedAds(msg, d, { blockShorts: ctxObj.params.blockShorts, stats });
      logFeedStats(ctxObj.client, "next", stats, adChanged);
      return { bodyChanged: adChanged, stateChanged: false };
    }
  },
  {
    name: "player",
    path: "player",
    msgType: oe,
    handle(msg, ctxObj) {
      return { bodyChanged: processPlayer(msg, ctxObj.params.captionLang, ctxObj.client), stateChanged: false };
    }
  },
  {
    name: "search",
    path: "search",
    msgType: Yr,
    handle(msg, ctxObj) {
      const stats = { richRemoved: 0, sectionRemoved: 0, emptySectionPruned: 0, tlvPruned: 0, seenEmls: [] };
      const adChanged = stripFeedAds(msg, d, { blockShorts: ctxObj.params.blockShorts, stats });
      logFeedStats(ctxObj.client, "search", stats, adChanged);
      return { bodyChanged: adChanged, stateChanged: false };
    }
  },
  {
    name: "reel_watch_sequence",
    path: "reel/reel_watch_sequence",
    msgType: zr,
    handle(msg, ctxObj) {
      let changed = false;
      let removed = 0;
      const entries = msg.entries;
      if (Array.isArray(entries)) {
        for (let i = entries.length - 1; i >= 0; i--) {
          const entry = entries[i];
          if (
            entry?.command?.reelWatchEndpoint?.adClientParams?.isAd === true ||
            isFeedItemAd(entry, d, { blockShorts: false })
          ) {
            entries.splice(i, 1);
            removed++;
            changed = true;
          }
        }
      }
      const stats = { tlvPruned: 0 };
      if (pruneAdSlotsInUnknowns(msg, d, stats)) changed = true;
      ctxObj.client.debug("reel_watch_sequence: removed=" + removed + " tlv=" + stats.tlvPruned);
      return { bodyChanged: changed, stateChanged: false };
    }
  },
  {
    name: "reel_item_watch",
    path: "reel/reel_item_watch",
    msgType: ReelItemWatch,
    handle(msg, ctxObj) {
      let changed = false;
      if (msg.playerResponse && processPlayer(msg.playerResponse, ctxObj.params.captionLang, ctxObj.client)) {
        changed = true;
      }
      const stats = { tlvPruned: 0 };
      if (pruneAdSlotsInUnknowns(msg, d, stats)) changed = true;
      ctxObj.client.debug("reel_item_watch: hasPlayer=" + Boolean(msg.playerResponse) + " changed=" + changed + " tlv=" + stats.tlvPruned);
      return { bodyChanged: changed, stateChanged: false };
    }
  },
  {
    name: "guide",
    path: "guide",
    msgType: Zr,
    handle(msg, ctxObj) {
      const blocked = ["SPunlimited"];
      if (ctxObj.params.blockUpload) blocked.push("FEuploads");
      if (ctxObj.params.blockImmersive) blocked.push("FEmusic_immersive");
      if (ctxObj.params.blockShorts) blocked.push("FEshorts");
      let changed = false;
      iterateObj(msg, "rendererItems", (node) => {
        if (!Array.isArray(node.rendererItems)) return;
        for (let i = node.rendererItems.length - 1; i >= 0; i--) {
          const item = node.rendererItems[i];
          const browseId = item?.iconRender?.browseId ?? item?.labelRender?.browseId;
          if (browseId && blocked.includes(browseId)) {
            node.rendererItems.splice(i, 1);
            changed = true;
          }
        }
      });
      return { bodyChanged: changed, stateChanged: false };
    }
  },
  {
    name: "get_setting",
    path: "account/get_setting",
    msgType: Qr,
    handle(msg, ctxObj) {
      let changed = false;
      if (!Array.isArray(msg.settingItems)) msg.settingItems = [];
      const addItem151 = (root) => {
        iterateObj(root, "categoryId", (node) => {
          if (node.categoryId === 10135 && Array.isArray(node.subSettings)) {
            const hasItem151 = node.subSettings.some(
              (s) => s?.settingBooleanRenderer?.enableServiceEndpoint?.setClientSettingEndpoint?.settingData?.clientSettingEnum?.item === 151
            );
            if (!hasItem151) {
              node.subSettings.push(Re.create({
                settingBooleanRenderer: {
                  itemId: 0,
                  enableServiceEndpoint: {
                    setClientSettingEndpoint: { settingData: { clientSettingEnum: { item: 151 }, boolValue: true } }
                  },
                  disableServiceEndpoint: {
                    setClientSettingEndpoint: { settingData: { clientSettingEnum: { item: 151 }, boolValue: false } }
                  }
                }
              }));
              changed = true;
            }
          }
        });
      };
      addItem151(msg.settingItems);
      if (Array.isArray(msg.collectionItems) && msg.collectionItems.length > 0) {
        addItem151(msg.collectionItems);
      }
      const hasBgSetting = msg.settingItems.some((item) => Boolean(item?.backgroundPlayBackSettingRenderer));
      if (!hasBgSetting) {
        msg.settingItems.push(_.create({
          backgroundPlayBackSettingRenderer: {
            backgroundPlayback: true,
            download: true,
            downloadQualitySelection: true,
            smartDownload: true,
            icon: { iconType: 1093 }
          }
        }));
        changed = true;
      }
      ctxObj.client.debug("get_setting: changed=" + changed);
      return { bodyChanged: changed, stateChanged: false };
    }
  },
  {
    name: "get_watch",
    path: "get_watch",
    msgType: ei,
    handle(msg, ctxObj) {
      let changed = false;
      const stats = { richRemoved: 0, sectionRemoved: 0, emptySectionPruned: 0, tlvPruned: 0, seenEmls: [] };
      if (Array.isArray(msg.contents)) {
        for (const content of msg.contents) {
          if (content?.player && processPlayer(content.player, ctxObj.params.captionLang, ctxObj.client)) changed = true;
          if (content?.next && stripFeedAds(content.next, d, { blockShorts: ctxObj.params.blockShorts, stats })) changed = true;
        }
      }
      if (pruneAdSlotsInUnknowns(msg, d, stats)) changed = true;
      logFeedStats(ctxObj.client, "get_watch", stats, changed);
      return { bodyChanged: changed, stateChanged: false };
    }
  },
  { name: "config", path: "config", msgType: kr, handle: extractOnesieKey },
  { name: "log_event", path: "log_event", msgType: kr, handle: extractOnesieKey }
];

(async () => {
  const client = createClient("YouTubeResponse");
  try {
    const params = client.decodeParams({
      captionLang: "off",
      lyricLang: "off",
      blockUpload: true,
      blockImmersive: true,
      blockShorts: false,
      debug: false
    });

    const url = client.getUrl();
    const endpointPath = extractEndpointPath(url);
    const status = client.getStatus();
    const contentType = client.getHeader("content-type", client.rawResp);
    const platform = client.getPlatform();

    if (endpointPath === "player/ad_break") {
      client.debug("player/ad_break: returning 0-byte body");
      client.done({ bodyBytes: new Uint8Array(0) });
      return;
    }

    const route = ROUTES.find((r) => r.path === endpointPath);
    if (!route) {
      client.debug("skip unmatched endpoint=" + (endpointPath || shortUrlForLog(url)));
      client.exit();
      return;
    }

    if (status >= 300) {
      client.debug(route.name + ": skip status=" + status);
      client.exit();
      return;
    }

    if (contentType && /\bjson\b|\bhtml\b|\btext\/plain\b/i.test(contentType)) {
      client.debug(route.name + ": skip non-protobuf content-type=" + contentType);
      client.exit();
      return;
    }

    const bodyBytes = client.getBodyBytes(client.rawResp);
    if (!bodyBytes || bodyBytes.length === 0) {
      client.debug(route.name + ": skip empty body (" + client.getBodyInfo(client.rawResp) + ")");
      client.exit();
      return;
    }

    client.debug(
      route.name + ": entry status=" + status +
      " platform=" + platform +
      " ct=" + (contentType || "none") +
      " bytes=" + bodyBytes.length
    );

    const state = { config: loadConfig(client) };
    const ctxObj = { client, params, state, platform, routeName: route.name };
    const message = route.msgType.fromBinary(bodyBytes);
    const result = await route.handle(message, ctxObj);

    let configChanged = Boolean(result.stateChanged && route.handle === extractOnesieKey);
    if (route.handle !== extractOnesieKey && tryCaptureOpportunisticKey(message, ctxObj)) {
      configChanged = true;
    }
    if (configChanged) {
      saveConfig(client, state.config);
    }

    if (result.bodyChanged) {
      const outBytes = route.msgType.toBinary(message);
      client.debug(route.name + ": modified (" + bodyBytes.length + "B -> " + outBytes.length + "B)");
      client.done({ bodyBytes: outBytes });
    } else {
      client.debug(route.name + ": unchanged");
      client.exit();
    }
  } catch (err) {
    client.log("error: " + String(err));
    client.exit();
  }
})();
})();
