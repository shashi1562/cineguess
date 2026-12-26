(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Qa(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Re={},Ts=[],jt=()=>{},ad=()=>!1,co=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),uo=t=>t.startsWith("onUpdate:"),Je=Object.assign,Xa=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Up=Object.prototype.hasOwnProperty,Ce=(t,e)=>Up.call(t,e),Q=Array.isArray,ks=t=>Qi(t)==="[object Map]",ld=t=>Qi(t)==="[object Set]",ac=t=>Qi(t)==="[object Date]",oe=t=>typeof t=="function",$e=t=>typeof t=="string",Et=t=>typeof t=="symbol",Ee=t=>t!==null&&typeof t=="object",cd=t=>(Ee(t)||oe(t))&&oe(t.then)&&oe(t.catch),ud=Object.prototype.toString,Qi=t=>ud.call(t),Wp=t=>Qi(t).slice(8,-1),dd=t=>Qi(t)==="[object Object]",ho=t=>$e(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,di=Qa(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),fo=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},Bp=/-\w/g,Pt=fo(t=>t.replace(Bp,e=>e.slice(1).toUpperCase())),Hp=/\B([A-Z])/g,Vn=fo(t=>t.replace(Hp,"-$1").toLowerCase()),hd=fo(t=>t.charAt(0).toUpperCase()+t.slice(1)),Vo=fo(t=>t?`on${hd(t)}`:""),Vt=(t,e)=>!Object.is(t,e),wr=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},fd=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Za=t=>{const e=parseFloat(t);return isNaN(e)?t:e},Vp=t=>{const e=$e(t)?Number(t):NaN;return isNaN(e)?t:e};let lc;const po=()=>lc||(lc=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function is(t){if(Q(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=$e(s)?zp(s):is(s);if(i)for(const r in i)e[r]=i[r]}return e}else if($e(t)||Ee(t))return t}const Gp=/;(?![^(]*\))/g,jp=/:([^]+)/,Kp=/\/\*[^]*?\*\//g;function zp(t){const e={};return t.replace(Kp,"").split(Gp).forEach(n=>{if(n){const s=n.split(jp);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function ye(t){let e="";if($e(t))e=t;else if(Q(t))for(let n=0;n<t.length;n++){const s=ye(t[n]);s&&(e+=s+" ")}else if(Ee(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const qp="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Yp=Qa(qp);function pd(t){return!!t||t===""}function Jp(t,e){if(t.length!==e.length)return!1;let n=!0;for(let s=0;n&&s<t.length;s++)n=el(t[s],e[s]);return n}function el(t,e){if(t===e)return!0;let n=ac(t),s=ac(e);if(n||s)return n&&s?t.getTime()===e.getTime():!1;if(n=Et(t),s=Et(e),n||s)return t===e;if(n=Q(t),s=Q(e),n||s)return n&&s?Jp(t,e):!1;if(n=Ee(t),s=Ee(e),n||s){if(!n||!s)return!1;const i=Object.keys(t).length,r=Object.keys(e).length;if(i!==r)return!1;for(const o in t){const a=t.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!el(t[o],e[o]))return!1}}return String(t)===String(e)}const gd=t=>!!(t&&t.__v_isRef===!0),I=t=>$e(t)?t:t==null?"":Q(t)||Ee(t)&&(t.toString===ud||!oe(t.toString))?gd(t)?I(t.value):JSON.stringify(t,md,2):String(t),md=(t,e)=>gd(e)?md(t,e.value):ks(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[Go(s,r)+" =>"]=i,n),{})}:ld(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>Go(n))}:Et(e)?Go(e):Ee(e)&&!Q(e)&&!dd(e)?String(e):e,Go=(t,e="")=>{var n;return Et(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ve;class _d{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ve&&(Ve.active?(this.parent=Ve,this.index=(Ve.scopes||(Ve.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=Ve;try{return Ve=this,e()}finally{Ve=n}}}on(){++this._on===1&&(this.prevScope=Ve,Ve=this)}off(){if(this._on>0&&--this._on===0){if(Ve===this)Ve=this.prevScope;else{let e=Ve;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,s=this.scopes.length;n<s;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function vd(t){return new _d(t)}function yd(){return Ve}function Qp(t,e=!1){Ve&&Ve.cleanups.push(t)}let Ne;const jo=new WeakSet;class bd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ve&&(Ve.active?Ve.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,jo.has(this)&&(jo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Cd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,cc(this),Ed(this);const e=Ne,n=Nt;Ne=this,Nt=!0;try{return this.fn()}finally{Id(this),Ne=e,Nt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)sl(e);this.deps=this.depsTail=void 0,cc(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?jo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){_a(this)&&this.run()}get dirty(){return _a(this)}}let wd=0,hi,fi;function Cd(t,e=!1){if(t.flags|=8,e){t.next=fi,fi=t;return}t.next=hi,hi=t}function tl(){wd++}function nl(){if(--wd>0)return;if(fi){let e=fi;for(fi=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;hi;){let e=hi;for(hi=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function Ed(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Id(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),sl(s),Xp(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function _a(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Sd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Sd(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Ai)||(t.globalVersion=Ai,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!_a(t))))return;t.flags|=2;const e=t.dep,n=Ne,s=Nt;Ne=t,Nt=!0;try{Ed(t);const i=t.fn(t._value);(e.version===0||Vt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{Ne=n,Nt=s,Id(t),t.flags&=-3}}function sl(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)sl(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Xp(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Nt=!0;const Td=[];function dn(){Td.push(Nt),Nt=!1}function hn(){const t=Td.pop();Nt=t===void 0?!0:t}function cc(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Ne;Ne=void 0;try{e()}finally{Ne=n}}}let Ai=0;class Zp{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class il{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Ne||!Nt||Ne===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ne)n=this.activeLink=new Zp(Ne,this),Ne.deps?(n.prevDep=Ne.depsTail,Ne.depsTail.nextDep=n,Ne.depsTail=n):Ne.deps=Ne.depsTail=n,kd(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Ne.depsTail,n.nextDep=void 0,Ne.depsTail.nextDep=n,Ne.depsTail=n,Ne.deps===n&&(Ne.deps=s)}return n}trigger(e){this.version++,Ai++,this.notify(e)}notify(e){tl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{nl()}}}function kd(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)kd(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Ar=new WeakMap,rs=Symbol(""),va=Symbol(""),Pi=Symbol("");function et(t,e,n){if(Nt&&Ne){let s=Ar.get(t);s||Ar.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new il),i.map=s,i.key=n),i.track()}}function tn(t,e,n,s,i,r){const o=Ar.get(t);if(!o){Ai++;return}const a=l=>{l&&l.trigger()};if(tl(),e==="clear")o.forEach(a);else{const l=Q(t),c=l&&ho(n);if(l&&n==="length"){const d=Number(s);o.forEach((h,p)=>{(p==="length"||p===Pi||!Et(p)&&p>=d)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(Pi)),e){case"add":l?c&&a(o.get("length")):(a(o.get(rs)),ks(t)&&a(o.get(va)));break;case"delete":l||(a(o.get(rs)),ks(t)&&a(o.get(va)));break;case"set":ks(t)&&a(o.get(rs));break}}nl()}function eg(t,e){const n=Ar.get(t);return n&&n.get(e)}function _s(t){const e=me(t);return e===t?e:(et(e,"iterate",Pi),gt(t)?e:e.map(xt))}function go(t){return et(t=me(t),"iterate",Pi),t}function Bt(t,e){return fn(t)?Ls(cn(t)?xt(e):e):xt(e)}const tg={__proto__:null,[Symbol.iterator](){return Ko(this,Symbol.iterator,t=>Bt(this,t))},concat(...t){return _s(this).concat(...t.map(e=>Q(e)?_s(e):e))},entries(){return Ko(this,"entries",t=>(t[1]=Bt(this,t[1]),t))},every(t,e){return Qt(this,"every",t,e,void 0,arguments)},filter(t,e){return Qt(this,"filter",t,e,n=>n.map(s=>Bt(this,s)),arguments)},find(t,e){return Qt(this,"find",t,e,n=>Bt(this,n),arguments)},findIndex(t,e){return Qt(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Qt(this,"findLast",t,e,n=>Bt(this,n),arguments)},findLastIndex(t,e){return Qt(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Qt(this,"forEach",t,e,void 0,arguments)},includes(...t){return zo(this,"includes",t)},indexOf(...t){return zo(this,"indexOf",t)},join(t){return _s(this).join(t)},lastIndexOf(...t){return zo(this,"lastIndexOf",t)},map(t,e){return Qt(this,"map",t,e,void 0,arguments)},pop(){return ni(this,"pop")},push(...t){return ni(this,"push",t)},reduce(t,...e){return uc(this,"reduce",t,e)},reduceRight(t,...e){return uc(this,"reduceRight",t,e)},shift(){return ni(this,"shift")},some(t,e){return Qt(this,"some",t,e,void 0,arguments)},splice(...t){return ni(this,"splice",t)},toReversed(){return _s(this).toReversed()},toSorted(t){return _s(this).toSorted(t)},toSpliced(...t){return _s(this).toSpliced(...t)},unshift(...t){return ni(this,"unshift",t)},values(){return Ko(this,"values",t=>Bt(this,t))}};function Ko(t,e,n){const s=go(t),i=s[e]();return s!==t&&!gt(t)&&(i._next=i.next,i.next=()=>{const r=i._next();return r.done||(r.value=n(r.value)),r}),i}const ng=Array.prototype;function Qt(t,e,n,s,i,r){const o=go(t),a=o!==t&&!gt(t),l=o[e];if(l!==ng[e]){const h=l.apply(t,r);return a?xt(h):h}let c=n;o!==t&&(a?c=function(h,p){return n.call(this,Bt(t,h),p,t)}:n.length>2&&(c=function(h,p){return n.call(this,h,p,t)}));const d=l.call(o,c,s);return a&&i?i(d):d}function uc(t,e,n,s){const i=go(t),r=i!==t&&!gt(t);let o=n,a=!1;i!==t&&(r?(a=s.length===0,o=function(c,d,h){return a&&(a=!1,c=Bt(t,c)),n.call(this,c,Bt(t,d),h,t)}):n.length>3&&(o=function(c,d,h){return n.call(this,c,d,h,t)}));const l=i[e](o,...s);return a?Bt(t,l):l}function zo(t,e,n){const s=me(t);et(s,"iterate",Pi);const i=s[e](...n);return(i===-1||i===!1)&&_o(n[0])?(n[0]=me(n[0]),s[e](...n)):i}function ni(t,e,n=[]){dn(),tl();const s=me(t)[e].apply(t,n);return nl(),hn(),s}const sg=Qa("__proto__,__v_isRef,__isVue"),Rd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Et));function ig(t){Et(t)||(t=String(t));const e=me(this);return et(e,"has",t),e.hasOwnProperty(t)}class Ad{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?pg:xd:r?Od:Nd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=Q(e);if(!i){let l;if(o&&(l=tg[n]))return l;if(n==="hasOwnProperty")return ig}const a=Reflect.get(e,n,Be(e)?e:s);if((Et(n)?Rd.has(n):sg(n))||(i||et(e,"get",n),r))return a;if(Be(a)){const l=o&&ho(n)?a:a.value;return i&&Ee(l)?ba(l):l}return Ee(a)?i?ba(a):mo(a):a}}class Pd extends Ad{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=Q(e)&&ho(n);if(!this._isShallow){const c=fn(r);if(!gt(s)&&!fn(s)&&(r=me(r),s=me(s)),!o&&Be(r)&&!Be(s))return c||(r.value=s),!0}const a=o?Number(n)<e.length:Ce(e,n),l=Reflect.set(e,n,s,Be(e)?e:i);return e===me(i)&&(a?Vt(s,r)&&tn(e,"set",n,s):tn(e,"add",n,s)),l}deleteProperty(e,n){const s=Ce(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&tn(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!Et(n)||!Rd.has(n))&&et(e,"has",n),s}ownKeys(e){return et(e,"iterate",Q(e)?"length":rs),Reflect.ownKeys(e)}}class rg extends Ad{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const og=new Pd,ag=new rg,lg=new Pd(!0);const ya=t=>t,dr=t=>Reflect.getPrototypeOf(t);function cg(t,e,n){return function(...s){const i=this.__v_raw,r=me(i),o=ks(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=i[t](...s),d=n?ya:e?Ls:xt;return!e&&et(r,"iterate",l?va:rs),Je(Object.create(c),{next(){const{value:h,done:p}=c.next();return p?{value:h,done:p}:{value:a?[d(h[0]),d(h[1])]:d(h),done:p}}})}}function hr(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function ug(t,e){const n={get(i){const r=this.__v_raw,o=me(r),a=me(i);t||(Vt(i,a)&&et(o,"get",i),et(o,"get",a));const{has:l}=dr(o),c=e?ya:t?Ls:xt;if(l.call(o,i))return c(r.get(i));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&et(me(i),"iterate",rs),i.size},has(i){const r=this.__v_raw,o=me(r),a=me(i);return t||(Vt(i,a)&&et(o,"has",i),et(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,l=me(a),c=e?ya:t?Ls:xt;return!t&&et(l,"iterate",rs),a.forEach((d,h)=>i.call(r,c(d),c(h),o))}};return Je(n,t?{add:hr("add"),set:hr("set"),delete:hr("delete"),clear:hr("clear")}:{add(i){const r=me(this),o=dr(r),a=me(i),l=!e&&!gt(i)&&!fn(i)?a:i;return o.has.call(r,l)||Vt(i,l)&&o.has.call(r,i)||Vt(a,l)&&o.has.call(r,a)||(r.add(l),tn(r,"add",l,l)),this},set(i,r){!e&&!gt(r)&&!fn(r)&&(r=me(r));const o=me(this),{has:a,get:l}=dr(o);let c=a.call(o,i);c||(i=me(i),c=a.call(o,i));const d=l.call(o,i);return o.set(i,r),c?Vt(r,d)&&tn(o,"set",i,r):tn(o,"add",i,r),this},delete(i){const r=me(this),{has:o,get:a}=dr(r);let l=o.call(r,i);l||(i=me(i),l=o.call(r,i)),a&&a.call(r,i);const c=r.delete(i);return l&&tn(r,"delete",i,void 0),c},clear(){const i=me(this),r=i.size!==0,o=i.clear();return r&&tn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=cg(i,t,e)}),n}function rl(t,e){const n=ug(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_raw"?s:Reflect.get(Ce(n,i)&&i in s?n:s,i,r)}const dg={get:rl(!1,!1)},hg={get:rl(!1,!0)},fg={get:rl(!0,!1)};const Nd=new WeakMap,Od=new WeakMap,xd=new WeakMap,pg=new WeakMap;function gg(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function mg(t){return t.__v_skip||!Object.isExtensible(t)?0:gg(Wp(t))}function mo(t){return fn(t)?t:ol(t,!1,og,dg,Nd)}function _g(t){return ol(t,!1,lg,hg,Od)}function ba(t){return ol(t,!0,ag,fg,xd)}function ol(t,e,n,s,i){if(!Ee(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const r=mg(t);if(r===0)return t;const o=i.get(t);if(o)return o;const a=new Proxy(t,r===2?s:n);return i.set(t,a),a}function cn(t){return fn(t)?cn(t.__v_raw):!!(t&&t.__v_isReactive)}function fn(t){return!!(t&&t.__v_isReadonly)}function gt(t){return!!(t&&t.__v_isShallow)}function _o(t){return t?!!t.__v_raw:!1}function me(t){const e=t&&t.__v_raw;return e?me(e):t}function al(t){return!Ce(t,"__v_skip")&&Object.isExtensible(t)&&fd(t,"__v_skip",!0),t}const xt=t=>Ee(t)?mo(t):t,Ls=t=>Ee(t)?ba(t):t;function Be(t){return t?t.__v_isRef===!0:!1}function K(t){return vg(t,!1)}function vg(t,e){return Be(t)?t:new yg(t,e)}class yg{constructor(e,n){this.dep=new il,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:me(e),this._value=n?e:xt(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||gt(e)||fn(e);e=s?e:me(e),Vt(e,n)&&(this._rawValue=e,this._value=s?e:xt(e),this.dep.trigger())}}function w(t){return Be(t)?t.value:t}const bg={get:(t,e,n)=>e==="__v_raw"?t:w(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return Be(i)&&!Be(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function Ld(t){return cn(t)?t:new Proxy(t,bg)}function wg(t){const e=Q(t)?new Array(t.length):{};for(const n in t)e[n]=Eg(t,n);return e}class Cg{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=Et(n)?n:String(n),this._raw=me(e);let i=!0,r=e;if(!Q(e)||Et(this._key)||!ho(this._key))do i=!_o(r)||gt(r);while(i&&(r=r.__v_raw));this._shallow=i}get value(){let e=this._object[this._key];return this._shallow&&(e=w(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&Be(this._raw[this._key])){const n=this._object[this._key];if(Be(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return eg(this._raw,this._key)}}function Eg(t,e,n){return new Cg(t,e,n)}class Ig{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new il(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ai-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Ne!==this)return Cd(this,!0),!0}get value(){const e=this.dep.track();return Sd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Sg(t,e,n=!1){let s,i;return oe(t)?s=t:(s=t.get,i=t.set),new Ig(s,i,n)}const fr={},Pr=new WeakMap;let Qn;function Tg(t,e=!1,n=Qn){if(n){let s=Pr.get(n);s||Pr.set(n,s=[]),s.push(t)}}function kg(t,e,n=Re){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:a,call:l}=n,c=F=>i?F:gt(F)||i===!1||i===0?nn(F,1):nn(F);let d,h,p,g,_=!1,k=!1;if(Be(t)?(h=()=>t.value,_=gt(t)):cn(t)?(h=()=>c(t),_=!0):Q(t)?(k=!0,_=t.some(F=>cn(F)||gt(F)),h=()=>t.map(F=>{if(Be(F))return F.value;if(cn(F))return c(F);if(oe(F))return l?l(F,2):F()})):oe(t)?e?h=l?()=>l(t,2):t:h=()=>{if(p){dn();try{p()}finally{hn()}}const F=Qn;Qn=d;try{return l?l(t,3,[g]):t(g)}finally{Qn=F}}:h=jt,e&&i){const F=h,Y=i===!0?1/0:i;h=()=>nn(F(),Y)}const x=yd(),T=()=>{d.stop(),x&&x.active&&Xa(x.effects,d)};if(r&&e){const F=e;e=(...Y)=>{F(...Y),T()}}let L=k?new Array(t.length).fill(fr):fr;const D=F=>{if(!(!(d.flags&1)||!d.dirty&&!F))if(e){const Y=d.run();if(i||_||(k?Y.some((be,z)=>Vt(be,L[z])):Vt(Y,L))){p&&p();const be=Qn;Qn=d;try{const z=[Y,L===fr?void 0:k&&L[0]===fr?[]:L,g];L=Y,l?l(e,3,z):e(...z)}finally{Qn=be}}}else d.run()};return a&&a(D),d=new bd(h),d.scheduler=o?()=>o(D,!1):D,g=F=>Tg(F,!1,d),p=d.onStop=()=>{const F=Pr.get(d);if(F){if(l)l(F,4);else for(const Y of F)Y();Pr.delete(d)}},e?s?D(!0):L=d.run():o?o(D.bind(null,!0),!0):d.run(),T.pause=d.pause.bind(d),T.resume=d.resume.bind(d),T.stop=T,T}function nn(t,e=1/0,n){if(e<=0||!Ee(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Be(t))nn(t.value,e,n);else if(Q(t))for(let s=0;s<t.length;s++)nn(t[s],e,n);else if(ld(t)||ks(t))t.forEach(s=>{nn(s,e,n)});else if(dd(t)){for(const s in t)nn(t[s],e,n);for(const s of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,s)&&nn(t[s],e,n)}return t}/**
* @vue/runtime-core v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Xi(t,e,n,s){try{return s?t(...s):t()}catch(i){vo(i,e,n)}}function Lt(t,e,n,s){if(oe(t)){const i=Xi(t,e,n,s);return i&&cd(i)&&i.catch(r=>{vo(r,e,n)}),i}if(Q(t)){const i=[];for(let r=0;r<t.length;r++)i.push(Lt(t[r],e,n,s));return i}}function vo(t,e,n,s=!0){const i=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Re;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const d=a.ec;if(d){for(let h=0;h<d.length;h++)if(d[h](t,l,c)===!1)return}a=a.parent}if(r){dn(),Xi(r,null,10,[t,l,c]),hn();return}}Rg(t,n,i,s,o)}function Rg(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const st=[];let Ut=-1;const Rs=[];let Sn=null,Cs=0;const Md=Promise.resolve();let Nr=null;function as(t){const e=Nr||Md;return t?e.then(this?t.bind(this):t):e}function Ag(t){let e=Ut+1,n=st.length;for(;e<n;){const s=e+n>>>1,i=st[s],r=Ni(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function ll(t){if(!(t.flags&1)){const e=Ni(t),n=st[st.length-1];!n||!(t.flags&2)&&e>=Ni(n)?st.push(t):st.splice(Ag(e),0,t),t.flags|=1,Dd()}}function Dd(){Nr||(Nr=Md.then($d))}function Pg(t){Q(t)?Rs.push(...t):Sn&&t.id===-1?Sn.splice(Cs+1,0,t):t.flags&1||(Rs.push(t),t.flags|=1),Dd()}function dc(t,e,n=Ut+1){for(;n<st.length;n++){const s=st[n];if(s&&s.flags&2){if(t&&s.id!==t.uid)continue;st.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Fd(t){if(Rs.length){const e=[...new Set(Rs)].sort((n,s)=>Ni(n)-Ni(s));if(Rs.length=0,Sn){Sn.push(...e);return}for(Sn=e,Cs=0;Cs<Sn.length;Cs++){const n=Sn[Cs];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Sn=null,Cs=0}}const Ni=t=>t.id==null?t.flags&2?-1:1/0:t.id;function $d(t){try{for(Ut=0;Ut<st.length;Ut++){const e=st[Ut];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Xi(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ut<st.length;Ut++){const e=st[Ut];e&&(e.flags&=-2)}Ut=-1,st.length=0,Fd(),Nr=null,(st.length||Rs.length)&&$d()}}let bt=null,Ud=null;function Or(t){const e=bt;return bt=t,Ud=t&&t.type.__scopeId||null,e}function Ms(t,e=bt,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&Mr(-1);const r=Or(e);let o;try{o=t(...i)}finally{Or(r),s._d&&Mr(1)}return o};return s._n=!0,s._c=!0,s._d=!0,s}function sn(t,e){if(bt===null)return t;const n=Io(bt),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){let[r,o,a,l=Re]=e[i];r&&(oe(r)&&(r={mounted:r,updated:r}),r.deep&&nn(o),s.push({dir:r,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return t}function jn(t,e,n,s){const i=t.dirs,r=e&&e.dirs;for(let o=0;o<i.length;o++){const a=i[o];r&&(a.oldValue=r[o].value);let l=a.dir[s];l&&(dn(),Lt(l,n,8,[t.el,a,t,e]),hn())}}function Ng(t,e){if(rt){let n=rt.provides;const s=rt.parent&&rt.parent.provides;s===n&&(n=rt.provides=Object.create(s)),n[t]=e}}function pi(t,e,n=!1){const s=hl();if(s||os){let i=os?os._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&oe(e)?e.call(s&&s.proxy):e}}function Og(){return!!(hl()||os)}const xg=Symbol.for("v-scx"),Lg=()=>pi(xg);function tt(t,e,n){return Wd(t,e,n)}function Wd(t,e,n=Re){const{immediate:s,deep:i,flush:r,once:o}=n,a=Je({},n),l=e&&s||!e&&r!=="post";let c;if(Li){if(r==="sync"){const g=Lg();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=jt,g.resume=jt,g.pause=jt,g}}const d=rt;a.call=(g,_,k)=>Lt(g,d,_,k);let h=!1;r==="post"?a.scheduler=g=>{dt(g,d&&d.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(g,_)=>{_?g():ll(g)}),a.augmentJob=g=>{e&&(g.flags|=4),h&&(g.flags|=2,d&&(g.id=d.uid,g.i=d))};const p=kg(t,e,a);return Li&&(c?c.push(p):l&&p()),p}function Mg(t,e,n){const s=this.proxy,i=$e(t)?t.includes(".")?Bd(s,t):()=>s[t]:t.bind(s,s);let r;oe(e)?r=e:(r=e.handler,n=e);const o=Zi(this),a=Wd(i,r.bind(s),n);return o(),a}function Bd(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const Dg=Symbol("_vte"),Hd=t=>t.__isTeleport,Wt=Symbol("_leaveCb"),si=Symbol("_enterCb");function Fg(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Gs(()=>{t.isMounted=!0}),Jd(()=>{t.isUnmounting=!0}),t}const _t=[Function,Array],Vd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_t,onEnter:_t,onAfterEnter:_t,onEnterCancelled:_t,onBeforeLeave:_t,onLeave:_t,onAfterLeave:_t,onLeaveCancelled:_t,onBeforeAppear:_t,onAppear:_t,onAfterAppear:_t,onAppearCancelled:_t},Gd=t=>{const e=t.subTree;return e.component?Gd(e.component):e},$g={name:"BaseTransition",props:Vd,setup(t,{slots:e}){const n=hl(),s=Fg();return()=>{const i=e.default&&zd(e.default(),!0),r=i&&i.length?jd(i):n.subTree?le():void 0;if(!r)return;const o=me(t),{mode:a}=o;if(s.isLeaving)return qo(r);const l=hc(r);if(!l)return qo(r);let c=wa(l,o,s,n,h=>c=h);l.type!==it&&Oi(l,c);let d=n.subTree&&hc(n.subTree);if(d&&d.type!==it&&!es(d,l)&&Gd(n).type!==it){let h=wa(d,o,s,n);if(Oi(d,h),a==="out-in"&&l.type!==it)return s.isLeaving=!0,h.afterLeave=()=>{s.isLeaving=!1,n.job.flags&8||n.update(),delete h.afterLeave,d=void 0},qo(r);a==="in-out"&&l.type!==it?h.delayLeave=(p,g,_)=>{const k=Kd(s,d);k[String(d.key)]=d,p[Wt]=()=>{g(),p[Wt]=void 0,delete c.delayedLeave,d=void 0},c.delayedLeave=()=>{_(),delete c.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return r}}};function jd(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==it){e=n;break}}return e}const Ug=$g;function Kd(t,e){const{leavingVNodes:n}=t;let s=n.get(e.type);return s||(s=Object.create(null),n.set(e.type,s)),s}function wa(t,e,n,s,i){const{appear:r,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:d,onEnterCancelled:h,onBeforeLeave:p,onLeave:g,onAfterLeave:_,onLeaveCancelled:k,onBeforeAppear:x,onAppear:T,onAfterAppear:L,onAppearCancelled:D}=e,F=String(t.key),Y=Kd(n,t),be=(O,X)=>{O&&Lt(O,s,9,X)},z=(O,X)=>{const pe=X[1];be(O,X),Q(O)?O.every(B=>B.length<=1)&&pe():O.length<=1&&pe()},b={mode:o,persisted:a,beforeEnter(O){let X=l;if(!n.isMounted)if(r)X=x||l;else return;O[Wt]&&O[Wt](!0);const pe=Y[F];pe&&es(t,pe)&&pe.el[Wt]&&pe.el[Wt](),be(X,[O])},enter(O){if(Y[F]===t)return;let X=c,pe=d,B=h;if(!n.isMounted)if(r)X=T||c,pe=L||d,B=D||h;else return;let ge=!1;O[si]=Ze=>{ge||(ge=!0,Ze?be(B,[O]):be(pe,[O]),b.delayedLeave&&b.delayedLeave(),O[si]=void 0)};const Ue=O[si].bind(null,!1);X?z(X,[O,Ue]):Ue()},leave(O,X){const pe=String(t.key);if(O[si]&&O[si](!0),n.isUnmounting)return X();be(p,[O]);let B=!1;O[Wt]=Ue=>{B||(B=!0,X(),Ue?be(k,[O]):be(_,[O]),O[Wt]=void 0,Y[pe]===t&&delete Y[pe])};const ge=O[Wt].bind(null,!1);Y[pe]=t,g?z(g,[O,ge]):ge()},clone(O){const X=wa(O,e,n,s,i);return i&&i(X),X}};return b}function qo(t){if(yo(t))return t=Fn(t),t.children=null,t}function hc(t){if(!yo(t))return Hd(t.type)&&t.children?jd(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&oe(n.default))return n.default()}}function Oi(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Oi(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function zd(t,e=!1,n){let s=[],i=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===ce?(o.patchFlag&128&&i++,s=s.concat(zd(o.children,e,a))):(e||o.type!==it)&&s.push(a!=null?Fn(o,{key:a}):o)}if(i>1)for(let r=0;r<s.length;r++)s[r].patchFlag=-2;return s}function qd(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function fc(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const xr=new WeakMap;function gi(t,e,n,s,i=!1){if(Q(t)){t.forEach((k,x)=>gi(k,e&&(Q(e)?e[x]:e),n,s,i));return}if(mi(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&gi(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?Io(s.component):s.el,o=i?null:r,{i:a,r:l}=t,c=e&&e.r,d=a.refs===Re?a.refs={}:a.refs,h=a.setupState,p=me(h),g=h===Re?ad:k=>fc(d,k)?!1:Ce(p,k),_=(k,x)=>!(x&&fc(d,x));if(c!=null&&c!==l){if(pc(e),$e(c))d[c]=null,g(c)&&(h[c]=null);else if(Be(c)){const k=e;_(c,k.k)&&(c.value=null),k.k&&(d[k.k]=null)}}if(oe(l))Xi(l,a,12,[o,d]);else{const k=$e(l),x=Be(l);if(k||x){const T=()=>{if(t.f){const L=k?g(l)?h[l]:d[l]:_()||!t.k?l.value:d[t.k];if(i)Q(L)&&Xa(L,r);else if(Q(L))L.includes(r)||L.push(r);else if(k)d[l]=[r],g(l)&&(h[l]=d[l]);else{const D=[r];_(l,t.k)&&(l.value=D),t.k&&(d[t.k]=D)}}else k?(d[l]=o,g(l)&&(h[l]=o)):x&&(_(l,t.k)&&(l.value=o),t.k&&(d[t.k]=o))};if(o){const L=()=>{T(),xr.delete(t)};L.id=-1,xr.set(t,L),dt(L,n)}else pc(t),T()}}}function pc(t){const e=xr.get(t);e&&(e.flags|=8,xr.delete(t))}po().requestIdleCallback;po().cancelIdleCallback;const mi=t=>!!t.type.__asyncLoader,yo=t=>t.type.__isKeepAlive;function Wg(t,e){Yd(t,"a",e)}function Bg(t,e){Yd(t,"da",e)}function Yd(t,e,n=rt){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(bo(e,s,n),n){let i=n.parent;for(;i&&i.parent;)yo(i.parent.vnode)&&Hg(s,e,n,i),i=i.parent}}function Hg(t,e,n,s){const i=bo(e,t,s,!0);wo(()=>{Xa(s[e],i)},n)}function bo(t,e,n=rt,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{dn();const a=Zi(n),l=Lt(e,n,t,o);return a(),hn(),l});return s?i.unshift(r):i.push(r),r}}const vn=t=>(e,n=rt)=>{(!Li||t==="sp")&&bo(t,(...s)=>e(...s),n)},Vg=vn("bm"),Gs=vn("m"),Gg=vn("bu"),jg=vn("u"),Jd=vn("bum"),wo=vn("um"),Kg=vn("sp"),zg=vn("rtg"),qg=vn("rtc");function Yg(t,e=rt){bo("ec",t,e)}const Jg=Symbol.for("v-ndc");function Le(t,e,n,s){let i;const r=n,o=Q(t);if(o||$e(t)){const a=o&&cn(t);let l=!1,c=!1;a&&(l=!gt(t),c=fn(t),t=go(t)),i=new Array(t.length);for(let d=0,h=t.length;d<h;d++)i[d]=e(l?c?Ls(xt(t[d])):xt(t[d]):t[d],d,void 0,r)}else if(typeof t=="number"){i=new Array(t);for(let a=0;a<t;a++)i[a]=e(a+1,a,void 0,r)}else if(Ee(t))if(t[Symbol.iterator])i=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);i=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const d=a[l];i[l]=e(t[d],d,l,r)}}else i=[];return i}const Ca=t=>t?_h(t)?Io(t):Ca(t.parent):null,_i=Je(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Ca(t.parent),$root:t=>Ca(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Xd(t),$forceUpdate:t=>t.f||(t.f=()=>{ll(t.update)}),$nextTick:t=>t.n||(t.n=as.bind(t.proxy)),$watch:t=>Mg.bind(t)}),Yo=(t,e)=>t!==Re&&!t.__isScriptSetup&&Ce(t,e),Qg={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const p=o[e];if(p!==void 0)switch(p){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(Yo(s,e))return o[e]=1,s[e];if(i!==Re&&Ce(i,e))return o[e]=2,i[e];if(Ce(r,e))return o[e]=3,r[e];if(n!==Re&&Ce(n,e))return o[e]=4,n[e];Ea&&(o[e]=0)}}const c=_i[e];let d,h;if(c)return e==="$attrs"&&et(t.attrs,"get",""),c(t);if((d=a.__cssModules)&&(d=d[e]))return d;if(n!==Re&&Ce(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,Ce(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return Yo(i,e)?(i[e]=n,!0):s!==Re&&Ce(s,e)?(s[e]=n,!0):Ce(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},a){let l;return!!(n[a]||t!==Re&&a[0]!=="$"&&Ce(t,a)||Yo(e,a)||Ce(r,a)||Ce(s,a)||Ce(_i,a)||Ce(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:Ce(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function gc(t){return Q(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Ea=!0;function Xg(t){const e=Xd(t),n=t.proxy,s=t.ctx;Ea=!1,e.beforeCreate&&mc(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:a,provide:l,inject:c,created:d,beforeMount:h,mounted:p,beforeUpdate:g,updated:_,activated:k,deactivated:x,beforeDestroy:T,beforeUnmount:L,destroyed:D,unmounted:F,render:Y,renderTracked:be,renderTriggered:z,errorCaptured:b,serverPrefetch:O,expose:X,inheritAttrs:pe,components:B,directives:ge,filters:Ue}=e;if(c&&Zg(c,s,null),o)for(const ae in o){const we=o[ae];oe(we)&&(s[ae]=we.bind(n))}if(i){const ae=i.call(n,n);Ee(ae)&&(t.data=mo(ae))}if(Ea=!0,r)for(const ae in r){const we=r[ae],mt=oe(we)?we.bind(n,n):oe(we.get)?we.get.bind(n,n):jt,Yt=!oe(we)&&oe(we.set)?we.set.bind(n):jt,St=xe({get:mt,set:Yt});Object.defineProperty(s,ae,{enumerable:!0,configurable:!0,get:()=>St.value,set:ut=>St.value=ut})}if(a)for(const ae in a)Qd(a[ae],s,n,ae);if(l){const ae=oe(l)?l.call(n):l;Reflect.ownKeys(ae).forEach(we=>{Ng(we,ae[we])})}d&&mc(d,t,"c");function Ie(ae,we){Q(we)?we.forEach(mt=>ae(mt.bind(n))):we&&ae(we.bind(n))}if(Ie(Vg,h),Ie(Gs,p),Ie(Gg,g),Ie(jg,_),Ie(Wg,k),Ie(Bg,x),Ie(Yg,b),Ie(qg,be),Ie(zg,z),Ie(Jd,L),Ie(wo,F),Ie(Kg,O),Q(X))if(X.length){const ae=t.exposed||(t.exposed={});X.forEach(we=>{Object.defineProperty(ae,we,{get:()=>n[we],set:mt=>n[we]=mt,enumerable:!0})})}else t.exposed||(t.exposed={});Y&&t.render===jt&&(t.render=Y),pe!=null&&(t.inheritAttrs=pe),B&&(t.components=B),ge&&(t.directives=ge),O&&qd(t)}function Zg(t,e,n=jt){Q(t)&&(t=Ia(t));for(const s in t){const i=t[s];let r;Ee(i)?"default"in i?r=pi(i.from||s,i.default,!0):r=pi(i.from||s):r=pi(i),Be(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function mc(t,e,n){Lt(Q(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Qd(t,e,n,s){let i=s.includes(".")?Bd(n,s):()=>n[s];if($e(t)){const r=e[t];oe(r)&&tt(i,r)}else if(oe(t))tt(i,t.bind(n));else if(Ee(t))if(Q(t))t.forEach(r=>Qd(r,e,n,s));else{const r=oe(t.handler)?t.handler.bind(n):e[t.handler];oe(r)&&tt(i,r,t)}}function Xd(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!i.length&&!n&&!s?l=e:(l={},i.length&&i.forEach(c=>Lr(l,c,o,!0)),Lr(l,e,o)),Ee(e)&&r.set(e,l),l}function Lr(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&Lr(t,r,n,!0),i&&i.forEach(o=>Lr(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=em[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const em={data:_c,props:vc,emits:vc,methods:ci,computed:ci,beforeCreate:nt,created:nt,beforeMount:nt,mounted:nt,beforeUpdate:nt,updated:nt,beforeDestroy:nt,beforeUnmount:nt,destroyed:nt,unmounted:nt,activated:nt,deactivated:nt,errorCaptured:nt,serverPrefetch:nt,components:ci,directives:ci,watch:nm,provide:_c,inject:tm};function _c(t,e){return e?t?function(){return Je(oe(t)?t.call(this,this):t,oe(e)?e.call(this,this):e)}:e:t}function tm(t,e){return ci(Ia(t),Ia(e))}function Ia(t){if(Q(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function nt(t,e){return t?[...new Set([].concat(t,e))]:e}function ci(t,e){return t?Je(Object.create(null),t,e):e}function vc(t,e){return t?Q(t)&&Q(e)?[...new Set([...t,...e])]:Je(Object.create(null),gc(t),gc(e??{})):e}function nm(t,e){if(!t)return e;if(!e)return t;const n=Je(Object.create(null),t);for(const s in e)n[s]=nt(t[s],e[s]);return n}function Zd(){return{app:null,config:{isNativeTag:ad,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let sm=0;function im(t,e){return function(s,i=null){oe(s)||(s=Je({},s)),i!=null&&!Ee(i)&&(i=null);const r=Zd(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:sm++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:Dm,get config(){return r.config},set config(d){},use(d,...h){return o.has(d)||(d&&oe(d.install)?(o.add(d),d.install(c,...h)):oe(d)&&(o.add(d),d(c,...h))),c},mixin(d){return r.mixins.includes(d)||r.mixins.push(d),c},component(d,h){return h?(r.components[d]=h,c):r.components[d]},directive(d,h){return h?(r.directives[d]=h,c):r.directives[d]},mount(d,h,p){if(!l){const g=c._ceVNode||Ye(s,i);return g.appContext=r,p===!0?p="svg":p===!1&&(p=void 0),t(g,d,p),l=!0,c._container=d,d.__vue_app__=c,Io(g.component)}},onUnmount(d){a.push(d)},unmount(){l&&(Lt(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(d,h){return r.provides[d]=h,c},runWithContext(d){const h=os;os=c;try{return d()}finally{os=h}}};return c}}let os=null;const rm=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${Pt(e)}Modifiers`]||t[`${Vn(e)}Modifiers`];function om(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Re;let i=n;const r=e.startsWith("update:"),o=r&&rm(s,e.slice(7));o&&(o.trim&&(i=n.map(d=>$e(d)?d.trim():d)),o.number&&(i=n.map(Za)));let a,l=s[a=Vo(e)]||s[a=Vo(Pt(e))];!l&&r&&(l=s[a=Vo(Vn(e))]),l&&Lt(l,t,6,i);const c=s[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Lt(c,t,6,i)}}const am=new WeakMap;function eh(t,e,n=!1){const s=n?am:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},a=!1;if(!oe(t)){const l=c=>{const d=eh(c,e,!0);d&&(a=!0,Je(o,d))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(Ee(t)&&s.set(t,null),null):(Q(r)?r.forEach(l=>o[l]=null):Je(o,r),Ee(t)&&s.set(t,o),o)}function Co(t,e){return!t||!co(e)?!1:(e=e.slice(2).replace(/Once$/,""),Ce(t,e[0].toLowerCase()+e.slice(1))||Ce(t,Vn(e))||Ce(t,e))}function yc(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:d,props:h,data:p,setupState:g,ctx:_,inheritAttrs:k}=t,x=Or(t);let T,L;try{if(n.shapeFlag&4){const F=i||s,Y=F;T=Ht(c.call(Y,F,d,h,g,p,_)),L=a}else{const F=e;T=Ht(F.length>1?F(h,{attrs:a,slots:o,emit:l}):F(h,null)),L=e.props?a:lm(a)}}catch(F){vi.length=0,vo(F,t,1),T=Ye(it)}let D=T;if(L&&k!==!1){const F=Object.keys(L),{shapeFlag:Y}=D;F.length&&Y&7&&(r&&F.some(uo)&&(L=cm(L,r)),D=Fn(D,L,!1,!0))}return n.dirs&&(D=Fn(D,null,!1,!0),D.dirs=D.dirs?D.dirs.concat(n.dirs):n.dirs),n.transition&&Oi(D,n.transition),T=D,Or(x),T}const lm=t=>{let e;for(const n in t)(n==="class"||n==="style"||co(n))&&((e||(e={}))[n]=t[n]);return e},cm=(t,e)=>{const n={};for(const s in t)(!uo(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function um(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?bc(s,o,c):!!o;if(l&8){const d=e.dynamicProps;for(let h=0;h<d.length;h++){const p=d[h];if(th(o,s,p)&&!Co(c,p))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?bc(s,o,c):!0:!!o;return!1}function bc(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(th(e,t,r)&&!Co(n,r))return!0}return!1}function th(t,e,n){const s=t[n],i=e[n];return n==="style"&&Ee(s)&&Ee(i)?!el(s,i):s!==i}function dm({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const nh={},sh=()=>Object.create(nh),ih=t=>Object.getPrototypeOf(t)===nh;function hm(t,e,n,s=!1){const i={},r=sh();t.propsDefaults=Object.create(null),rh(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:_g(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function fm(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,a=me(i),[l]=t.propsOptions;let c=!1;if((s||o>0)&&!(o&16)){if(o&8){const d=t.vnode.dynamicProps;for(let h=0;h<d.length;h++){let p=d[h];if(Co(t.emitsOptions,p))continue;const g=e[p];if(l)if(Ce(r,p))g!==r[p]&&(r[p]=g,c=!0);else{const _=Pt(p);i[_]=Sa(l,a,_,g,t,!1)}else g!==r[p]&&(r[p]=g,c=!0)}}}else{rh(t,e,i,r)&&(c=!0);let d;for(const h in a)(!e||!Ce(e,h)&&((d=Vn(h))===h||!Ce(e,d)))&&(l?n&&(n[h]!==void 0||n[d]!==void 0)&&(i[h]=Sa(l,a,h,void 0,t,!0)):delete i[h]);if(r!==a)for(const h in r)(!e||!Ce(e,h))&&(delete r[h],c=!0)}c&&tn(t.attrs,"set","")}function rh(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(di(l))continue;const c=e[l];let d;i&&Ce(i,d=Pt(l))?!r||!r.includes(d)?n[d]=c:(a||(a={}))[d]=c:Co(t.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,o=!0)}if(r){const l=me(n),c=a||Re;for(let d=0;d<r.length;d++){const h=r[d];n[h]=Sa(i,l,h,c[h],t,!Ce(c,h))}}return o}function Sa(t,e,n,s,i,r){const o=t[n];if(o!=null){const a=Ce(o,"default");if(a&&s===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&oe(l)){const{propsDefaults:c}=i;if(n in c)s=c[n];else{const d=Zi(i);s=c[n]=l.call(null,e),d()}}else s=l;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!a?s=!1:o[1]&&(s===""||s===Vn(n))&&(s=!0))}return s}const pm=new WeakMap;function oh(t,e,n=!1){const s=n?pm:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},a=[];let l=!1;if(!oe(t)){const d=h=>{l=!0;const[p,g]=oh(h,e,!0);Je(o,p),g&&a.push(...g)};!n&&e.mixins.length&&e.mixins.forEach(d),t.extends&&d(t.extends),t.mixins&&t.mixins.forEach(d)}if(!r&&!l)return Ee(t)&&s.set(t,Ts),Ts;if(Q(r))for(let d=0;d<r.length;d++){const h=Pt(r[d]);wc(h)&&(o[h]=Re)}else if(r)for(const d in r){const h=Pt(d);if(wc(h)){const p=r[d],g=o[h]=Q(p)||oe(p)?{type:p}:Je({},p),_=g.type;let k=!1,x=!0;if(Q(_))for(let T=0;T<_.length;++T){const L=_[T],D=oe(L)&&L.name;if(D==="Boolean"){k=!0;break}else D==="String"&&(x=!1)}else k=oe(_)&&_.name==="Boolean";g[0]=k,g[1]=x,(k||Ce(g,"default"))&&a.push(h)}}const c=[o,a];return Ee(t)&&s.set(t,c),c}function wc(t){return t[0]!=="$"&&!di(t)}const cl=t=>t==="_"||t==="_ctx"||t==="$stable",ul=t=>Q(t)?t.map(Ht):[Ht(t)],gm=(t,e,n)=>{if(e._n)return e;const s=Ms((...i)=>ul(e(...i)),n);return s._c=!1,s},ah=(t,e,n)=>{const s=t._ctx;for(const i in t){if(cl(i))continue;const r=t[i];if(oe(r))e[i]=gm(i,r,s);else if(r!=null){const o=ul(r);e[i]=()=>o}}},lh=(t,e)=>{const n=ul(e);t.slots.default=()=>n},ch=(t,e,n)=>{for(const s in e)(n||!cl(s))&&(t[s]=e[s])},mm=(t,e,n)=>{const s=t.slots=sh();if(t.vnode.shapeFlag&32){const i=e._;i?(ch(s,e,n),n&&fd(s,"_",i,!0)):ah(e,s)}else e&&lh(t,e)},_m=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=Re;if(s.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:ch(i,e,n):(r=!e.$stable,ah(e,i)),o=e}else e&&(lh(t,e),o={default:1});if(r)for(const a in i)!cl(a)&&o[a]==null&&delete i[a]},dt=Cm;function vm(t){return ym(t)}function ym(t,e){const n=po();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:d,parentNode:h,nextSibling:p,setScopeId:g=jt,insertStaticContent:_}=t,k=(f,m,y,A=null,R=null,P=null,U=void 0,W=null,$=!!m.dynamicChildren)=>{if(f===m)return;f&&!es(f,m)&&(A=fe(f),ut(f,R,P,!0),f=null),m.patchFlag===-2&&($=!1,m.dynamicChildren=null);const{type:N,ref:Z,shapeFlag:H}=m;switch(N){case Eo:x(f,m,y,A);break;case it:T(f,m,y,A);break;case Cr:f==null&&L(m,y,A,U);break;case ce:B(f,m,y,A,R,P,U,W,$);break;default:H&1?Y(f,m,y,A,R,P,U,W,$):H&6?ge(f,m,y,A,R,P,U,W,$):(H&64||H&128)&&N.process(f,m,y,A,R,P,U,W,$,G)}Z!=null&&R?gi(Z,f&&f.ref,P,m||f,!m):Z==null&&f&&f.ref!=null&&gi(f.ref,null,P,f,!0)},x=(f,m,y,A)=>{if(f==null)s(m.el=a(m.children),y,A);else{const R=m.el=f.el;m.children!==f.children&&c(R,m.children)}},T=(f,m,y,A)=>{f==null?s(m.el=l(m.children||""),y,A):m.el=f.el},L=(f,m,y,A)=>{[f.el,f.anchor]=_(f.children,m,y,A,f.el,f.anchor)},D=({el:f,anchor:m},y,A)=>{let R;for(;f&&f!==m;)R=p(f),s(f,y,A),f=R;s(m,y,A)},F=({el:f,anchor:m})=>{let y;for(;f&&f!==m;)y=p(f),i(f),f=y;i(m)},Y=(f,m,y,A,R,P,U,W,$)=>{if(m.type==="svg"?U="svg":m.type==="math"&&(U="mathml"),f==null)be(m,y,A,R,P,U,W,$);else{const N=f.el&&f.el._isVueCE?f.el:null;try{N&&N._beginPatch(),O(f,m,R,P,U,W,$)}finally{N&&N._endPatch()}}},be=(f,m,y,A,R,P,U,W)=>{let $,N;const{props:Z,shapeFlag:H,transition:q,dirs:se}=f;if($=f.el=o(f.type,P,Z&&Z.is,Z),H&8?d($,f.children):H&16&&b(f.children,$,null,A,R,Jo(f,P),U,W),se&&jn(f,null,A,"created"),z($,f,f.scopeId,U,A),Z){for(const ke in Z)ke!=="value"&&!di(ke)&&r($,ke,null,Z[ke],P,A);"value"in Z&&r($,"value",null,Z.value,P),(N=Z.onVnodeBeforeMount)&&$t(N,A,f)}se&&jn(f,null,A,"beforeMount");const _e=bm(R,q);_e&&q.beforeEnter($),s($,m,y),((N=Z&&Z.onVnodeMounted)||_e||se)&&dt(()=>{try{N&&$t(N,A,f),_e&&q.enter($),se&&jn(f,null,A,"mounted")}finally{}},R)},z=(f,m,y,A,R)=>{if(y&&g(f,y),A)for(let P=0;P<A.length;P++)g(f,A[P]);if(R){let P=R.subTree;if(m===P||fh(P.type)&&(P.ssContent===m||P.ssFallback===m)){const U=R.vnode;z(f,U,U.scopeId,U.slotScopeIds,R.parent)}}},b=(f,m,y,A,R,P,U,W,$=0)=>{for(let N=$;N<f.length;N++){const Z=f[N]=W?en(f[N]):Ht(f[N]);k(null,Z,m,y,A,R,P,U,W)}},O=(f,m,y,A,R,P,U)=>{const W=m.el=f.el;let{patchFlag:$,dynamicChildren:N,dirs:Z}=m;$|=f.patchFlag&16;const H=f.props||Re,q=m.props||Re;let se;if(y&&Kn(y,!1),(se=q.onVnodeBeforeUpdate)&&$t(se,y,m,f),Z&&jn(m,f,y,"beforeUpdate"),y&&Kn(y,!0),(H.innerHTML&&q.innerHTML==null||H.textContent&&q.textContent==null)&&d(W,""),N?X(f.dynamicChildren,N,W,y,A,Jo(m,R),P):U||we(f,m,W,null,y,A,Jo(m,R),P,!1),$>0){if($&16)pe(W,H,q,y,R);else if($&2&&H.class!==q.class&&r(W,"class",null,q.class,R),$&4&&r(W,"style",H.style,q.style,R),$&8){const _e=m.dynamicProps;for(let ke=0;ke<_e.length;ke++){const Pe=_e[ke],He=H[Pe],Xe=q[Pe];(Xe!==He||Pe==="value")&&r(W,Pe,He,Xe,R,y)}}$&1&&f.children!==m.children&&d(W,m.children)}else!U&&N==null&&pe(W,H,q,y,R);((se=q.onVnodeUpdated)||Z)&&dt(()=>{se&&$t(se,y,m,f),Z&&jn(m,f,y,"updated")},A)},X=(f,m,y,A,R,P,U)=>{for(let W=0;W<m.length;W++){const $=f[W],N=m[W],Z=$.el&&($.type===ce||!es($,N)||$.shapeFlag&198)?h($.el):y;k($,N,Z,null,A,R,P,U,!0)}},pe=(f,m,y,A,R)=>{if(m!==y){if(m!==Re)for(const P in m)!di(P)&&!(P in y)&&r(f,P,m[P],null,R,A);for(const P in y){if(di(P))continue;const U=y[P],W=m[P];U!==W&&P!=="value"&&r(f,P,W,U,R,A)}"value"in y&&r(f,"value",m.value,y.value,R)}},B=(f,m,y,A,R,P,U,W,$)=>{const N=m.el=f?f.el:a(""),Z=m.anchor=f?f.anchor:a("");let{patchFlag:H,dynamicChildren:q,slotScopeIds:se}=m;se&&(W=W?W.concat(se):se),f==null?(s(N,y,A),s(Z,y,A),b(m.children||[],y,Z,R,P,U,W,$)):H>0&&H&64&&q&&f.dynamicChildren&&f.dynamicChildren.length===q.length?(X(f.dynamicChildren,q,y,R,P,U,W),(m.key!=null||R&&m===R.subTree)&&uh(f,m,!0)):we(f,m,y,Z,R,P,U,W,$)},ge=(f,m,y,A,R,P,U,W,$)=>{m.slotScopeIds=W,f==null?m.shapeFlag&512?R.ctx.activate(m,y,A,U,$):Ue(m,y,A,R,P,U,$):Ze(f,m,$)},Ue=(f,m,y,A,R,P,U)=>{const W=f.component=Am(f,A,R);if(yo(f)&&(W.ctx.renderer=G),Pm(W,!1,U),W.asyncDep){if(R&&R.registerDep(W,Ie,U),!f.el){const $=W.subTree=Ye(it);T(null,$,m,y),f.placeholder=$.el}}else Ie(W,f,m,y,R,P,U)},Ze=(f,m,y)=>{const A=m.component=f.component;if(um(f,m,y))if(A.asyncDep&&!A.asyncResolved){ae(A,m,y);return}else A.next=m,A.update();else m.el=f.el,A.vnode=m},Ie=(f,m,y,A,R,P,U)=>{const W=()=>{if(f.isMounted){let{next:H,bu:q,u:se,parent:_e,vnode:ke}=f;{const Dt=dh(f);if(Dt){H&&(H.el=ke.el,ae(f,H,U)),Dt.asyncDep.then(()=>{dt(()=>{f.isUnmounted||N()},R)});return}}let Pe=H,He;Kn(f,!1),H?(H.el=ke.el,ae(f,H,U)):H=ke,q&&wr(q),(He=H.props&&H.props.onVnodeBeforeUpdate)&&$t(He,_e,H,ke),Kn(f,!0);const Xe=yc(f),Mt=f.subTree;f.subTree=Xe,k(Mt,Xe,h(Mt.el),fe(Mt),f,R,P),H.el=Xe.el,Pe===null&&dm(f,Xe.el),se&&dt(se,R),(He=H.props&&H.props.onVnodeUpdated)&&dt(()=>$t(He,_e,H,ke),R)}else{let H;const{el:q,props:se}=m,{bm:_e,m:ke,parent:Pe,root:He,type:Xe}=f,Mt=mi(m);Kn(f,!1),_e&&wr(_e),!Mt&&(H=se&&se.onVnodeBeforeMount)&&$t(H,Pe,m),Kn(f,!0);{He.ce&&He.ce._hasShadowRoot()&&He.ce._injectChildStyle(Xe,f.parent?f.parent.type:void 0);const Dt=f.subTree=yc(f);k(null,Dt,y,A,f,R,P),m.el=Dt.el}if(ke&&dt(ke,R),!Mt&&(H=se&&se.onVnodeMounted)){const Dt=m;dt(()=>$t(H,Pe,Dt),R)}(m.shapeFlag&256||Pe&&mi(Pe.vnode)&&Pe.vnode.shapeFlag&256)&&f.a&&dt(f.a,R),f.isMounted=!0,m=y=A=null}};f.scope.on();const $=f.effect=new bd(W);f.scope.off();const N=f.update=$.run.bind($),Z=f.job=$.runIfDirty.bind($);Z.i=f,Z.id=f.uid,$.scheduler=()=>ll(Z),Kn(f,!0),N()},ae=(f,m,y)=>{m.component=f;const A=f.vnode.props;f.vnode=m,f.next=null,fm(f,m.props,A,y),_m(f,m.children,y),dn(),dc(f),hn()},we=(f,m,y,A,R,P,U,W,$=!1)=>{const N=f&&f.children,Z=f?f.shapeFlag:0,H=m.children,{patchFlag:q,shapeFlag:se}=m;if(q>0){if(q&128){Yt(N,H,y,A,R,P,U,W,$);return}else if(q&256){mt(N,H,y,A,R,P,U,W,$);return}}se&8?(Z&16&&V(N,R,P),H!==N&&d(y,H)):Z&16?se&16?Yt(N,H,y,A,R,P,U,W,$):V(N,R,P,!0):(Z&8&&d(y,""),se&16&&b(H,y,A,R,P,U,W,$))},mt=(f,m,y,A,R,P,U,W,$)=>{f=f||Ts,m=m||Ts;const N=f.length,Z=m.length,H=Math.min(N,Z);let q;for(q=0;q<H;q++){const se=m[q]=$?en(m[q]):Ht(m[q]);k(f[q],se,y,null,R,P,U,W,$)}N>Z?V(f,R,P,!0,!1,H):b(m,y,A,R,P,U,W,$,H)},Yt=(f,m,y,A,R,P,U,W,$)=>{let N=0;const Z=m.length;let H=f.length-1,q=Z-1;for(;N<=H&&N<=q;){const se=f[N],_e=m[N]=$?en(m[N]):Ht(m[N]);if(es(se,_e))k(se,_e,y,null,R,P,U,W,$);else break;N++}for(;N<=H&&N<=q;){const se=f[H],_e=m[q]=$?en(m[q]):Ht(m[q]);if(es(se,_e))k(se,_e,y,null,R,P,U,W,$);else break;H--,q--}if(N>H){if(N<=q){const se=q+1,_e=se<Z?m[se].el:A;for(;N<=q;)k(null,m[N]=$?en(m[N]):Ht(m[N]),y,_e,R,P,U,W,$),N++}}else if(N>q)for(;N<=H;)ut(f[N],R,P,!0),N++;else{const se=N,_e=N,ke=new Map;for(N=_e;N<=q;N++){const ft=m[N]=$?en(m[N]):Ht(m[N]);ft.key!=null&&ke.set(ft.key,N)}let Pe,He=0;const Xe=q-_e+1;let Mt=!1,Dt=0;const ti=new Array(Xe);for(N=0;N<Xe;N++)ti[N]=0;for(N=se;N<=H;N++){const ft=f[N];if(He>=Xe){ut(ft,R,P,!0);continue}let Ft;if(ft.key!=null)Ft=ke.get(ft.key);else for(Pe=_e;Pe<=q;Pe++)if(ti[Pe-_e]===0&&es(ft,m[Pe])){Ft=Pe;break}Ft===void 0?ut(ft,R,P,!0):(ti[Ft-_e]=N+1,Ft>=Dt?Dt=Ft:Mt=!0,k(ft,m[Ft],y,null,R,P,U,W,$),He++)}const ic=Mt?wm(ti):Ts;for(Pe=ic.length-1,N=Xe-1;N>=0;N--){const ft=_e+N,Ft=m[ft],rc=m[ft+1],oc=ft+1<Z?rc.el||hh(rc):A;ti[N]===0?k(null,Ft,y,oc,R,P,U,W,$):Mt&&(Pe<0||N!==ic[Pe]?St(Ft,y,oc,2):Pe--)}}},St=(f,m,y,A,R=null)=>{const{el:P,type:U,transition:W,children:$,shapeFlag:N}=f;if(N&6){St(f.component.subTree,m,y,A);return}if(N&128){f.suspense.move(m,y,A);return}if(N&64){U.move(f,m,y,G);return}if(U===ce){s(P,m,y);for(let H=0;H<$.length;H++)St($[H],m,y,A);s(f.anchor,m,y);return}if(U===Cr){D(f,m,y);return}if(A!==2&&N&1&&W)if(A===0)W.beforeEnter(P),s(P,m,y),dt(()=>W.enter(P),R);else{const{leave:H,delayLeave:q,afterLeave:se}=W,_e=()=>{f.ctx.isUnmounted?i(P):s(P,m,y)},ke=()=>{P._isLeaving&&P[Wt](!0),H(P,()=>{_e(),se&&se()})};q?q(P,_e,ke):ke()}else s(P,m,y)},ut=(f,m,y,A=!1,R=!1)=>{const{type:P,props:U,ref:W,children:$,dynamicChildren:N,shapeFlag:Z,patchFlag:H,dirs:q,cacheIndex:se,memo:_e}=f;if(H===-2&&(R=!1),W!=null&&(dn(),gi(W,null,y,f,!0),hn()),se!=null&&(m.renderCache[se]=void 0),Z&256){m.ctx.deactivate(f);return}const ke=Z&1&&q,Pe=!mi(f);let He;if(Pe&&(He=U&&U.onVnodeBeforeUnmount)&&$t(He,m,f),Z&6)ne(f.component,y,A);else{if(Z&128){f.suspense.unmount(y,A);return}ke&&jn(f,null,m,"beforeUnmount"),Z&64?f.type.remove(f,m,y,G,A):N&&!N.hasOnce&&(P!==ce||H>0&&H&64)?V(N,m,y,!1,!0):(P===ce&&H&384||!R&&Z&16)&&V($,m,y),A&&Jt(f)}const Xe=_e!=null&&se==null;(Pe&&(He=U&&U.onVnodeUnmounted)||ke||Xe)&&dt(()=>{He&&$t(He,m,f),ke&&jn(f,null,m,"unmounted"),Xe&&(f.el=null)},y)},Jt=f=>{const{type:m,el:y,anchor:A,transition:R}=f;if(m===ce){j(y,A);return}if(m===Cr){F(f);return}const P=()=>{i(y),R&&!R.persisted&&R.afterLeave&&R.afterLeave()};if(f.shapeFlag&1&&R&&!R.persisted){const{leave:U,delayLeave:W}=R,$=()=>U(y,P);W?W(f.el,P,$):$()}else P()},j=(f,m)=>{let y;for(;f!==m;)y=p(f),i(f),f=y;i(m)},ne=(f,m,y)=>{const{bum:A,scope:R,job:P,subTree:U,um:W,m:$,a:N}=f;Cc($),Cc(N),A&&wr(A),R.stop(),P&&(P.flags|=8,ut(U,f,m,y)),W&&dt(W,m),dt(()=>{f.isUnmounted=!0},m)},V=(f,m,y,A=!1,R=!1,P=0)=>{for(let U=P;U<f.length;U++)ut(f[U],m,y,A,R)},fe=f=>{if(f.shapeFlag&6)return fe(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const m=p(f.anchor||f.el),y=m&&m[Dg];return y?p(y):m};let S=!1;const v=(f,m,y)=>{let A;f==null?m._vnode&&(ut(m._vnode,null,null,!0),A=m._vnode.component):k(m._vnode||null,f,m,null,null,null,y),m._vnode=f,S||(S=!0,dc(A),Fd(),S=!1)},G={p:k,um:ut,m:St,r:Jt,mt:Ue,mc:b,pc:we,pbc:X,n:fe,o:t};return{render:v,hydrate:void 0,createApp:im(v)}}function Jo({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Kn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function bm(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function uh(t,e,n=!1){const s=t.children,i=e.children;if(Q(s)&&Q(i))for(let r=0;r<s.length;r++){const o=s[r];let a=i[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[r]=en(i[r]),a.el=o.el),!n&&a.patchFlag!==-2&&uh(o,a)),a.type===Eo&&(a.patchFlag===-1&&(a=i[r]=en(a)),a.el=o.el),a.type===it&&!a.el&&(a.el=o.el)}}function wm(t){const e=t.slice(),n=[0];let s,i,r,o,a;const l=t.length;for(s=0;s<l;s++){const c=t[s];if(c!==0){if(i=n[n.length-1],t[i]<c){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function dh(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:dh(e)}function Cc(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function hh(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?hh(e.subTree):null}const fh=t=>t.__isSuspense;function Cm(t,e){e&&e.pendingBranch?Q(t)?e.effects.push(...t):e.effects.push(t):Pg(t)}const ce=Symbol.for("v-fgt"),Eo=Symbol.for("v-txt"),it=Symbol.for("v-cmt"),Cr=Symbol.for("v-stc"),vi=[];let pt=null;function C(t=!1){vi.push(pt=t?null:[])}function Em(){vi.pop(),pt=vi[vi.length-1]||null}let xi=1;function Mr(t,e=!1){xi+=t,t<0&&pt&&e&&(pt.hasOnce=!0)}function ph(t){return t.dynamicChildren=xi>0?pt||Ts:null,Em(),xi>0&&pt&&pt.push(t),t}function E(t,e,n,s,i,r){return ph(u(t,e,n,s,i,r,!0))}function En(t,e,n,s,i){return ph(Ye(t,e,n,s,i,!0))}function Dr(t){return t?t.__v_isVNode===!0:!1}function es(t,e){return t.type===e.type&&t.key===e.key}const gh=({key:t})=>t??null,Er=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?$e(t)||Be(t)||oe(t)?{i:bt,r:t,k:e,f:!!n}:t:null);function u(t,e=null,n=null,s=0,i=null,r=t===ce?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&gh(e),ref:e&&Er(e),scopeId:Ud,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:bt};return a?(dl(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=$e(n)?8:16),xi>0&&!o&&pt&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&pt.push(l),l}const Ye=Im;function Im(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===Jg)&&(t=it),Dr(t)){const a=Fn(t,e,!0);return n&&dl(a,n),xi>0&&!r&&pt&&(a.shapeFlag&6?pt[pt.indexOf(t)]=a:pt.push(a)),a.patchFlag=-2,a}if(Lm(t)&&(t=t.__vccOpts),e){e=Sm(e);let{class:a,style:l}=e;a&&!$e(a)&&(e.class=ye(a)),Ee(l)&&(_o(l)&&!Q(l)&&(l=Je({},l)),e.style=is(l))}const o=$e(t)?1:fh(t)?128:Hd(t)?64:Ee(t)?4:oe(t)?2:0;return u(t,e,n,s,i,o,r,!0)}function Sm(t){return t?_o(t)||ih(t)?Je({},t):t:null}function Fn(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?Tm(i||{},e):i,d={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&gh(c),ref:e&&e.ref?n&&r?Q(r)?r.concat(Er(e)):[r,Er(e)]:Er(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==ce?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Fn(t.ssContent),ssFallback:t.ssFallback&&Fn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return l&&s&&Oi(d,l.clone(d)),d}function ze(t=" ",e=0){return Ye(Eo,null,t,e)}function mh(t,e){const n=Ye(Cr,null,t);return n.staticCount=e,n}function le(t="",e=!1){return e?(C(),En(it,null,t)):Ye(it,null,t)}function Ht(t){return t==null||typeof t=="boolean"?Ye(it):Q(t)?Ye(ce,null,t.slice()):Dr(t)?en(t):Ye(Eo,null,String(t))}function en(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Fn(t)}function dl(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(Q(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),dl(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!ih(e)?e._ctx=bt:i===3&&bt&&(bt.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else oe(e)?(e={default:e,_ctx:bt},n=32):(e=String(e),s&64?(n=16,e=[ze(e)]):n=8);t.children=e,t.shapeFlag|=n}function Tm(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=ye([e.class,s.class]));else if(i==="style")e.style=is([e.style,s.style]);else if(co(i)){const r=e[i],o=s[i];o&&r!==o&&!(Q(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!uo(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function $t(t,e,n,s=null){Lt(t,e,7,[n,s])}const km=Zd();let Rm=0;function Am(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||km,r={uid:Rm++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new _d(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:oh(s,i),emitsOptions:eh(s,i),emit:null,emitted:null,propsDefaults:Re,inheritAttrs:s.inheritAttrs,ctx:Re,data:Re,props:Re,attrs:Re,slots:Re,refs:Re,setupState:Re,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=om.bind(null,r),t.ce&&t.ce(r),r}let rt=null;const hl=()=>rt||bt;let Fr,Ta;{const t=po(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};Fr=e("__VUE_INSTANCE_SETTERS__",n=>rt=n),Ta=e("__VUE_SSR_SETTERS__",n=>Li=n)}const Zi=t=>{const e=rt;return Fr(t),t.scope.on(),()=>{t.scope.off(),Fr(e)}},Ec=()=>{rt&&rt.scope.off(),Fr(null)};function _h(t){return t.vnode.shapeFlag&4}let Li=!1;function Pm(t,e=!1,n=!1){e&&Ta(e);const{props:s,children:i}=t.vnode,r=_h(t);hm(t,s,r,e),mm(t,i,n||e);const o=r?Nm(t,e):void 0;return e&&Ta(!1),o}function Nm(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Qg);const{setup:s}=n;if(s){dn();const i=t.setupContext=s.length>1?xm(t):null,r=Zi(t),o=Xi(s,t,0,[t.props,i]),a=cd(o);if(hn(),r(),(a||t.sp)&&!mi(t)&&qd(t),a){if(o.then(Ec,Ec),e)return o.then(l=>{Ic(t,l)}).catch(l=>{vo(l,t,0)});t.asyncDep=o}else Ic(t,o)}else vh(t)}function Ic(t,e,n){oe(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Ee(e)&&(t.setupState=Ld(e)),vh(t)}function vh(t,e,n){const s=t.type;t.render||(t.render=s.render||jt);{const i=Zi(t);dn();try{Xg(t)}finally{hn(),i()}}}const Om={get(t,e){return et(t,"get",""),t[e]}};function xm(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,Om),slots:t.slots,emit:t.emit,expose:e}}function Io(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Ld(al(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in _i)return _i[n](t)},has(e,n){return n in e||n in _i}})):t.proxy}function Lm(t){return oe(t)&&"__vccOpts"in t}const xe=(t,e)=>Sg(t,e,Li);function Mm(t,e,n){try{Mr(-1);const s=arguments.length;return s===2?Ee(e)&&!Q(e)?Dr(e)?Ye(t,null,[e]):Ye(t,e):Ye(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Dr(n)&&(n=[n]),Ye(t,e,n))}finally{Mr(1)}}const Dm="3.5.34";/**
* @vue/runtime-dom v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ka;const Sc=typeof window<"u"&&window.trustedTypes;if(Sc)try{ka=Sc.createPolicy("vue",{createHTML:t=>t})}catch{}const yh=ka?t=>ka.createHTML(t):t=>t,Fm="http://www.w3.org/2000/svg",$m="http://www.w3.org/1998/Math/MathML",Zt=typeof document<"u"?document:null,Tc=Zt&&Zt.createElement("template"),Um={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?Zt.createElementNS(Fm,t):e==="mathml"?Zt.createElementNS($m,t):n?Zt.createElement(t,{is:n}):Zt.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>Zt.createTextNode(t),createComment:t=>Zt.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Zt.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{Tc.innerHTML=yh(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=Tc.content;if(s==="svg"||s==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},bn="transition",ii="animation",Mi=Symbol("_vtc"),bh={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Wm=Je({},Vd,bh),Bm=t=>(t.displayName="Transition",t.props=Wm,t),Di=Bm((t,{slots:e})=>Mm(Ug,Hm(t),e)),zn=(t,e=[])=>{Q(t)?t.forEach(n=>n(...e)):t&&t(...e)},kc=t=>t?Q(t)?t.some(e=>e.length>1):t.length>1:!1;function Hm(t){const e={};for(const B in t)B in bh||(e[B]=t[B]);if(t.css===!1)return e;const{name:n="v",type:s,duration:i,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:d=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:g=`${n}-leave-to`}=t,_=Vm(i),k=_&&_[0],x=_&&_[1],{onBeforeEnter:T,onEnter:L,onEnterCancelled:D,onLeave:F,onLeaveCancelled:Y,onBeforeAppear:be=T,onAppear:z=L,onAppearCancelled:b=D}=e,O=(B,ge,Ue,Ze)=>{B._enterCancelled=Ze,qn(B,ge?d:a),qn(B,ge?c:o),Ue&&Ue()},X=(B,ge)=>{B._isLeaving=!1,qn(B,h),qn(B,g),qn(B,p),ge&&ge()},pe=B=>(ge,Ue)=>{const Ze=B?z:L,Ie=()=>O(ge,B,Ue);zn(Ze,[ge,Ie]),Rc(()=>{qn(ge,B?l:r),Xt(ge,B?d:a),kc(Ze)||Ac(ge,s,k,Ie)})};return Je(e,{onBeforeEnter(B){zn(T,[B]),Xt(B,r),Xt(B,o)},onBeforeAppear(B){zn(be,[B]),Xt(B,l),Xt(B,c)},onEnter:pe(!1),onAppear:pe(!0),onLeave(B,ge){B._isLeaving=!0;const Ue=()=>X(B,ge);Xt(B,h),B._enterCancelled?(Xt(B,p),Oc(B)):(Oc(B),Xt(B,p)),Rc(()=>{B._isLeaving&&(qn(B,h),Xt(B,g),kc(F)||Ac(B,s,x,Ue))}),zn(F,[B,Ue])},onEnterCancelled(B){O(B,!1,void 0,!0),zn(D,[B])},onAppearCancelled(B){O(B,!0,void 0,!0),zn(b,[B])},onLeaveCancelled(B){X(B),zn(Y,[B])}})}function Vm(t){if(t==null)return null;if(Ee(t))return[Qo(t.enter),Qo(t.leave)];{const e=Qo(t);return[e,e]}}function Qo(t){return Vp(t)}function Xt(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Mi]||(t[Mi]=new Set)).add(e)}function qn(t,e){e.split(/\s+/).forEach(s=>s&&t.classList.remove(s));const n=t[Mi];n&&(n.delete(e),n.size||(t[Mi]=void 0))}function Rc(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let Gm=0;function Ac(t,e,n,s){const i=t._endId=++Gm,r=()=>{i===t._endId&&s()};if(n!=null)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=jm(t,e);if(!o)return s();const c=o+"end";let d=0;const h=()=>{t.removeEventListener(c,p),r()},p=g=>{g.target===t&&++d>=l&&h()};setTimeout(()=>{d<l&&h()},a+1),t.addEventListener(c,p)}function jm(t,e){const n=window.getComputedStyle(t),s=_=>(n[_]||"").split(", "),i=s(`${bn}Delay`),r=s(`${bn}Duration`),o=Pc(i,r),a=s(`${ii}Delay`),l=s(`${ii}Duration`),c=Pc(a,l);let d=null,h=0,p=0;e===bn?o>0&&(d=bn,h=o,p=r.length):e===ii?c>0&&(d=ii,h=c,p=l.length):(h=Math.max(o,c),d=h>0?o>c?bn:ii:null,p=d?d===bn?r.length:l.length:0);const g=d===bn&&/\b(?:transform|all)(?:,|$)/.test(s(`${bn}Property`).toString());return{type:d,timeout:h,propCount:p,hasTransform:g}}function Pc(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,s)=>Nc(n)+Nc(t[s])))}function Nc(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function Oc(t){return(t?t.ownerDocument:document).body.offsetHeight}function Km(t,e,n){const s=t[Mi];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const xc=Symbol("_vod"),zm=Symbol("_vsh"),qm=Symbol(""),Ym=/(?:^|;)\s*display\s*:/;function Jm(t,e,n){const s=t.style,i=$e(n);let r=!1;if(n&&!i){if(e)if($e(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&ui(s,a,"")}else for(const o in e)n[o]==null&&ui(s,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?Xm(t,o,!$e(e)&&e?e[o]:void 0,a)||ui(s,o,a):ui(s,o,"")}}else if(i){if(e!==n){const o=s[qm];o&&(n+=";"+o),s.cssText=n,r=Ym.test(n)}}else e&&t.removeAttribute("style");xc in t&&(t[xc]=r?s.display:"",t[zm]&&(s.display="none"))}const Lc=/\s*!important$/;function ui(t,e,n){if(Q(n))n.forEach(s=>ui(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const s=Qm(t,e);Lc.test(n)?t.setProperty(Vn(s),n.replace(Lc,""),"important"):t[s]=n}}const Mc=["Webkit","Moz","ms"],Xo={};function Qm(t,e){const n=Xo[e];if(n)return n;let s=Pt(e);if(s!=="filter"&&s in t)return Xo[e]=s;s=hd(s);for(let i=0;i<Mc.length;i++){const r=Mc[i]+s;if(r in t)return Xo[e]=r}return e}function Xm(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&$e(s)&&n===s}const Dc="http://www.w3.org/1999/xlink";function Fc(t,e,n,s,i,r=Yp(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Dc,e.slice(6,e.length)):t.setAttributeNS(Dc,e,n):n==null||r&&!pd(n)?t.removeAttribute(e):t.setAttribute(e,r?"":Et(n)?String(n):n)}function $c(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?yh(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=pd(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function Es(t,e,n,s){t.addEventListener(e,n,s)}function Zm(t,e,n,s){t.removeEventListener(e,n,s)}const Uc=Symbol("_vei");function e_(t,e,n,s,i=null){const r=t[Uc]||(t[Uc]={}),o=r[e];if(s&&o)o.value=s;else{const[a,l]=t_(e);if(s){const c=r[e]=i_(s,i);Es(t,a,c,l)}else o&&(Zm(t,a,o,l),r[e]=void 0)}}const Wc=/(?:Once|Passive|Capture)$/;function t_(t){let e;if(Wc.test(t)){e={};let s;for(;s=t.match(Wc);)t=t.slice(0,t.length-s[0].length),e[s[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):Vn(t.slice(2)),e]}let Zo=0;const n_=Promise.resolve(),s_=()=>Zo||(n_.then(()=>Zo=0),Zo=Date.now());function i_(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;Lt(r_(s,n.value),e,5,[s])};return n.value=t,n.attached=s_(),n}function r_(t,e){if(Q(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(s=>i=>!i._stopped&&s&&s(i))}else return e}const Bc=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,o_=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?Km(t,s,o):e==="style"?Jm(t,n,s):co(e)?uo(e)||e_(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):a_(t,e,s,o))?($c(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Fc(t,e,s,o,r,e!=="value")):t._isVueCE&&(l_(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!$e(s)))?$c(t,Pt(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),Fc(t,e,s,o))};function a_(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&Bc(e)&&oe(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Bc(e)&&$e(n)?!1:e in t}function l_(t,e){const n=t._def.props;if(!n)return!1;const s=Pt(e);return Array.isArray(n)?n.some(i=>Pt(i)===s):Object.keys(n).some(i=>Pt(i)===s)}const Hc=t=>{const e=t.props["onUpdate:modelValue"]||!1;return Q(e)?n=>wr(e,n):e};function c_(t){t.target.composing=!0}function Vc(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const ea=Symbol("_assign");function Gc(t,e,n){return e&&(t=t.trim()),n&&(t=Za(t)),t}const rn={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t[ea]=Hc(i);const r=s||i.props&&i.props.type==="number";Es(t,e?"change":"input",o=>{o.target.composing||t[ea](Gc(t.value,n,r))}),(n||r)&&Es(t,"change",()=>{t.value=Gc(t.value,n,r)}),e||(Es(t,"compositionstart",c_),Es(t,"compositionend",Vc),Es(t,"change",Vc))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[ea]=Hc(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?Za(t.value):t.value,l=e??"";if(a===l)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===l)||(t.value=l)}},u_=["ctrl","shift","alt","meta"],d_={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>u_.some(n=>t[`${n}Key`]&&!e.includes(n))},yi=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),s=e.join(".");return n[s]||(n[s]=(i,...r)=>{for(let o=0;o<e.length;o++){const a=d_[e[o]];if(a&&a(i,e))return}return t(i,...r)})},h_={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},f_=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join(".");return n[s]||(n[s]=i=>{if(!("key"in i))return;const r=Vn(i.key);if(e.some(o=>o===r||h_[o]===r))return t(i)})},p_=Je({patchProp:o_},Um);let jc;function g_(){return jc||(jc=vm(p_))}const m_=(...t)=>{const e=g_().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=v_(s);if(!i)return;const r=e._component;!oe(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,__(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function __(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function v_(t){return $e(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let wh;const So=t=>wh=t,Ch=Symbol();function Ra(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var bi;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(bi||(bi={}));function y_(){const t=vd(!0),e=t.run(()=>K({}));let n=[],s=[];const i=al({install(r){So(i),i._a=r,r.provide(Ch,i),r.config.globalProperties.$pinia=i,s.forEach(o=>n.push(o)),s=[]},use(r){return this._a?n.push(r):s.push(r),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return i}const Eh=()=>{};function Kc(t,e,n,s=Eh){t.push(e);const i=()=>{const r=t.indexOf(e);r>-1&&(t.splice(r,1),s())};return!n&&yd()&&Qp(i),i}function vs(t,...e){t.slice().forEach(n=>{n(...e)})}const b_=t=>t(),zc=Symbol(),ta=Symbol();function Aa(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],i=t[n];Ra(i)&&Ra(s)&&t.hasOwnProperty(n)&&!Be(s)&&!cn(s)?t[n]=Aa(i,s):t[n]=s}return t}const w_=Symbol();function C_(t){return!Ra(t)||!t.hasOwnProperty(w_)}const{assign:In}=Object;function E_(t){return!!(Be(t)&&t.effect)}function I_(t,e,n,s){const{state:i,actions:r,getters:o}=e,a=n.state.value[t];let l;function c(){a||(n.state.value[t]=i?i():{});const d=wg(n.state.value[t]);return In(d,r,Object.keys(o||{}).reduce((h,p)=>(h[p]=al(xe(()=>{So(n);const g=n._s.get(t);return o[p].call(g,g)})),h),{}))}return l=Ih(t,c,e,n,s,!0),l}function Ih(t,e,n={},s,i,r){let o;const a=In({actions:{}},n),l={deep:!0};let c,d,h=[],p=[],g;const _=s.state.value[t];!r&&!_&&(s.state.value[t]={});let k;function x(b){let O;c=d=!1,typeof b=="function"?(b(s.state.value[t]),O={type:bi.patchFunction,storeId:t,events:g}):(Aa(s.state.value[t],b),O={type:bi.patchObject,payload:b,storeId:t,events:g});const X=k=Symbol();as().then(()=>{k===X&&(c=!0)}),d=!0,vs(h,O,s.state.value[t])}const T=r?function(){const{state:O}=n,X=O?O():{};this.$patch(pe=>{In(pe,X)})}:Eh;function L(){o.stop(),h=[],p=[],s._s.delete(t)}const D=(b,O="")=>{if(zc in b)return b[ta]=O,b;const X=function(){So(s);const pe=Array.from(arguments),B=[],ge=[];function Ue(ae){B.push(ae)}function Ze(ae){ge.push(ae)}vs(p,{args:pe,name:X[ta],store:Y,after:Ue,onError:Ze});let Ie;try{Ie=b.apply(this&&this.$id===t?this:Y,pe)}catch(ae){throw vs(ge,ae),ae}return Ie instanceof Promise?Ie.then(ae=>(vs(B,ae),ae)).catch(ae=>(vs(ge,ae),Promise.reject(ae))):(vs(B,Ie),Ie)};return X[zc]=!0,X[ta]=O,X},F={_p:s,$id:t,$onAction:Kc.bind(null,p),$patch:x,$reset:T,$subscribe(b,O={}){const X=Kc(h,b,O.detached,()=>pe()),pe=o.run(()=>tt(()=>s.state.value[t],B=>{(O.flush==="sync"?d:c)&&b({storeId:t,type:bi.direct,events:g},B)},In({},l,O)));return X},$dispose:L},Y=mo(F);s._s.set(t,Y);const z=(s._a&&s._a.runWithContext||b_)(()=>s._e.run(()=>(o=vd()).run(()=>e({action:D}))));for(const b in z){const O=z[b];if(Be(O)&&!E_(O)||cn(O))r||(_&&C_(O)&&(Be(O)?O.value=_[b]:Aa(O,_[b])),s.state.value[t][b]=O);else if(typeof O=="function"){const X=D(O,b);z[b]=X,a.actions[b]=O}}return In(Y,z),In(me(Y),z),Object.defineProperty(Y,"$state",{get:()=>s.state.value[t],set:b=>{x(O=>{In(O,b)})}}),s._p.forEach(b=>{In(Y,o.run(()=>b({store:Y,app:s._a,pinia:s,options:a})))}),_&&r&&n.hydrate&&n.hydrate(Y.$state,_),c=!0,d=!0,Y}/*! #__NO_SIDE_EFFECTS__ */function Sh(t,e,n){let s,i;const r=typeof e=="function";typeof t=="string"?(s=t,i=r?n:e):(i=t,s=t.id);function o(a,l){const c=Og();return a=a||(c?pi(Ch,null):null),a&&So(a),a=wh,a._s.has(s)||(r?Ih(s,e,i,a):I_(s,i,a)),a._s.get(s)}return o.$id=s,o}const Th={english:["Inception","The Dark Knight","Forrest Gump","The Godfather","Schindlers List","The Shawshank Redemption","Interstellar","Pulp Fiction","Fight Club","The Matrix","Joker","Avengers","Titanic","Gladiator","Gravity","La La Land","Parasite","Knives Out","Oppenheimer","Barbie","The Revenant","Braveheart","Jaws","Alien","Rocky","Jurassic Park","The Silence of the Lambs","Good Will Hunting","Eternal Sunshine of the Spotless Mind","Mad Max Fury Road","Get Out","Hereditary","Midsommar","Top Gun Maverick","Spider Man No Way Home","Black Panther","Guardians of the Galaxy","Everything Everywhere All at Once","The Batman"],hindi:["Sholay","3 Idiots","Dangal","Lagaan","PK","Dil Chahta Hai","Mughal E Azam","Kabir Singh","Taare Zameen Par","Queen","Barfi","Andhadhun","Gangs Of Wasseypur","Dilwale Dulhania Le Jayenge","Kuch Kuch Hota Hai","Rang De Basanti","Bajrangi Bhaijaan","Uri The Surgical Strike","Article 15","Zindagi Na Milegi Dobara","Dil Dhadakne Do","Kahaani","Piku","Tumhari Sulu","Raazi","Super 30","Stree","Bhediya","Pathaan","Jawan","Animal"],telugu:["RRR","Baahubali The Beginning","Baahubali The Conclusion","Magadheera","Arjun Reddy","Pushpa The Rise","Pushpa The Rule","Ala Vaikunthapurramuloo","Geetha Govindam","Vikram Vedha","Jersey","Sye Raa Narasimha Reddy","Pokiri","Okkadu","Gangotri","Sainikudu","Bommarillu","Julayi","Race Gurram","Athadu","Simhadri","Temper","Dookudu","Srimanthudu","Bharat Ane Nenu","Vakeel Saab","Bheemla Nayak","Karthikeya 2","Dasara","Hanu Man"],tamil:["Vikram","Enthiran","96","Mersal","Kaithi","Master","Vinnaithaandi Varuvaayaa","Soorarai Pottru","Ponniyin Selvan","Varisu","Kaaka Muttai","Pariyerum Perumal","Thani Oruvan","Thevar Magan","Baasha","Thalapathy","Anniyan","Ghilli","Sivaji The Boss","Kadal","Minnale","Vada Chennai","Peranbu","Super Deluxe","Jailer","Leo","Thunivu","Viduthalai","Kanguva"],kannada:["KGF Chapter One","KGF Chapter Two","Kantara","Mungaru Male","Mugulu Nage","Lucia","Simple Aaagi Ondu Love Story","Godhi Banna Sadharana Mykattu","Ulidavaru Kandante","Ricky","Kirik Party","Rajaratha","Tagaru","Pailwaan","Roberrt","Vikrant Rona","777 Charlie","James","Bagheera","UI"],malayalam:["Drishyam","Premam","Lucifer","Joseph","Kumbalangi Nights","Jallikattu","Minnal Murali","Bangalore Days","Maheshinte Prathikaaram","Thattathin Marayathu","Charlie","Uyare","Virus","Drishyam 2","Bheeshma Parvam","Nna Thaan Case Kodu","2018","Varathan","Moothon","Churuli","Manjummel Boys","Bramayugam","Aavesham","Marco","Kishkindha Kaandam"]},S_=Object.values(Th).flat(),T_=()=>{};var qc={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kh={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M=function(t,e){if(!t)throw js(e)},js=function(t){return new Error("Firebase Database ("+kh.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rh=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},k_=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},fl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,d=r>>2,h=(r&3)<<4|a>>4;let p=(a&15)<<2|c>>6,g=c&63;l||(g=64,o||(p=64)),s.push(n[d],n[h],n[p],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Rh(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):k_(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new R_;const p=r<<2|a>>4;if(s.push(p),c!==64){const g=a<<4&240|c>>2;if(s.push(g),h!==64){const _=c<<6&192|h;s.push(_)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class R_ extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Ah=function(t){const e=Rh(t);return fl.encodeByteArray(e,!0)},$r=function(t){return Ah(t).replace(/\./g,"")},Ur=function(t){try{return fl.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A_(t){return Ph(void 0,t)}function Ph(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!P_(n)||(t[n]=Ph(t[n],e[n]));return t}function P_(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function N_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O_=()=>N_().__FIREBASE_DEFAULTS__,x_=()=>{if(typeof process>"u"||typeof qc>"u")return;const t=qc.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},L_=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Ur(t[1]);return e&&JSON.parse(e)},pl=()=>{try{return T_()||O_()||x_()||L_()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Nh=t=>{var e,n;return(n=(e=pl())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},M_=t=>{const e=Nh(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Oh=()=>{var t;return(t=pl())==null?void 0:t.config},xh=t=>{var e;return(e=pl())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gt{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D_(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...t};return[$r(JSON.stringify(n)),$r(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function gl(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(lt())}function F_(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function $_(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Lh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function U_(){const t=lt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function W_(){return kh.NODE_ADMIN===!0}function B_(){try{return typeof indexedDB=="object"}catch{return!1}}function H_(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V_="FirebaseError";class Gn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=V_,Object.setPrototypeOf(this,Gn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,er.prototype.create)}}class er{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?G_(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Gn(i,a,s)}}function G_(t,e){return t.replace(j_,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const j_=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fi(t){return JSON.parse(t)}function Ge(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mh=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Fi(Ur(r[0])||""),n=Fi(Ur(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},K_=function(t){const e=Mh(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},z_=function(t){const e=Mh(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function Ds(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function Wr(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Br(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function ls(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(Yc(r)&&Yc(o)){if(!ls(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Yc(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ks(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q_{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)s[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const p=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(p<<1|p>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,d;for(let h=0;h<80;h++){h<40?h<20?(c=a^r&(o^a),d=1518500249):(c=r^o^a,d=1859775393):h<60?(c=r&o|a&(r|o),d=2400959708):(c=r^o^a,d=3395469782);const p=(i<<5|i>>>27)+c+l+d+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=p}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function Y_(t,e){const n=new J_(t,e);return n.subscribe.bind(n)}class J_{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");Q_(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=na),i.error===void 0&&(i.error=na),i.complete===void 0&&(i.complete=na);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Q_(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function na(){}function Fs(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X_=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,M(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},To=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ct(t){return t&&t._delegate?t._delegate:t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Dh(t){return(await fetch(t,{credentials:"include"})).ok}class cs{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z_{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Gt;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(tv(e))try{this.getOrInitializeService({instanceIdentifier:Xn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xn){return this.instances.has(e)}getOptions(e=Xn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:ev(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Xn){return this.component?this.component.multipleInstances?e:Xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ev(t){return t===Xn?void 0:t}function tv(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Z_(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Te;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Te||(Te={}));const sv={debug:Te.DEBUG,verbose:Te.VERBOSE,info:Te.INFO,warn:Te.WARN,error:Te.ERROR,silent:Te.SILENT},iv=Te.INFO,rv={[Te.DEBUG]:"log",[Te.VERBOSE]:"log",[Te.INFO]:"info",[Te.WARN]:"warn",[Te.ERROR]:"error"},ov=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=rv[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ml{constructor(e){this.name=e,this._logLevel=iv,this._logHandler=ov,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Te))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?sv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Te.DEBUG,...e),this._logHandler(this,Te.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Te.VERBOSE,...e),this._logHandler(this,Te.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Te.INFO,...e),this._logHandler(this,Te.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Te.WARN,...e),this._logHandler(this,Te.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Te.ERROR,...e),this._logHandler(this,Te.ERROR,...e)}}const av=(t,e)=>e.some(n=>t instanceof n);let Jc,Qc;function lv(){return Jc||(Jc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function cv(){return Qc||(Qc=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Fh=new WeakMap,Pa=new WeakMap,$h=new WeakMap,sa=new WeakMap,_l=new WeakMap;function uv(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Nn(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Fh.set(n,t)}).catch(()=>{}),_l.set(e,t),e}function dv(t){if(Pa.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});Pa.set(t,e)}let Na={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Pa.get(t);if(e==="objectStoreNames")return t.objectStoreNames||$h.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Nn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function hv(t){Na=t(Na)}function fv(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(ia(this),e,...n);return $h.set(s,e.sort?e.sort():[e]),Nn(s)}:cv().includes(t)?function(...e){return t.apply(ia(this),e),Nn(Fh.get(this))}:function(...e){return Nn(t.apply(ia(this),e))}}function pv(t){return typeof t=="function"?fv(t):(t instanceof IDBTransaction&&dv(t),av(t,lv())?new Proxy(t,Na):t)}function Nn(t){if(t instanceof IDBRequest)return uv(t);if(sa.has(t))return sa.get(t);const e=pv(t);return e!==t&&(sa.set(t,e),_l.set(e,t)),e}const ia=t=>_l.get(t);function gv(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Nn(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Nn(o.result),l.oldVersion,l.newVersion,Nn(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const mv=["get","getKey","getAll","getAllKeys","count"],_v=["put","add","delete","clear"],ra=new Map;function Xc(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(ra.get(e))return ra.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=_v.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||mv.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return ra.set(e,r),r}hv(t=>({...t,get:(e,n,s)=>Xc(e,n)||t.get(e,n,s),has:(e,n)=>!!Xc(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vv{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(yv(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function yv(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Oa="@firebase/app",Zc="0.14.12";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pn=new ml("@firebase/app"),bv="@firebase/app-compat",wv="@firebase/analytics-compat",Cv="@firebase/analytics",Ev="@firebase/app-check-compat",Iv="@firebase/app-check",Sv="@firebase/auth",Tv="@firebase/auth-compat",kv="@firebase/database",Rv="@firebase/data-connect",Av="@firebase/database-compat",Pv="@firebase/functions",Nv="@firebase/functions-compat",Ov="@firebase/installations",xv="@firebase/installations-compat",Lv="@firebase/messaging",Mv="@firebase/messaging-compat",Dv="@firebase/performance",Fv="@firebase/performance-compat",$v="@firebase/remote-config",Uv="@firebase/remote-config-compat",Wv="@firebase/storage",Bv="@firebase/storage-compat",Hv="@firebase/firestore",Vv="@firebase/ai",Gv="@firebase/firestore-compat",jv="firebase",Kv="12.13.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xa="[DEFAULT]",zv={[Oa]:"fire-core",[bv]:"fire-core-compat",[Cv]:"fire-analytics",[wv]:"fire-analytics-compat",[Iv]:"fire-app-check",[Ev]:"fire-app-check-compat",[Sv]:"fire-auth",[Tv]:"fire-auth-compat",[kv]:"fire-rtdb",[Rv]:"fire-data-connect",[Av]:"fire-rtdb-compat",[Pv]:"fire-fn",[Nv]:"fire-fn-compat",[Ov]:"fire-iid",[xv]:"fire-iid-compat",[Lv]:"fire-fcm",[Mv]:"fire-fcm-compat",[Dv]:"fire-perf",[Fv]:"fire-perf-compat",[$v]:"fire-rc",[Uv]:"fire-rc-compat",[Wv]:"fire-gcs",[Bv]:"fire-gcs-compat",[Hv]:"fire-fst",[Gv]:"fire-fst-compat",[Vv]:"fire-vertex","fire-js":"fire-js",[jv]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hr=new Map,qv=new Map,La=new Map;function eu(t,e){try{t.container.addComponent(e)}catch(n){pn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function $s(t){const e=t.name;if(La.has(e))return pn.debug(`There were multiple attempts to register component ${e}.`),!1;La.set(e,t);for(const n of Hr.values())eu(n,t);for(const n of qv.values())eu(n,t);return!0}function vl(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Tt(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yv={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},On=new er("app","Firebase",Yv);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jv{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new cs("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw On.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zs=Kv;function Uh(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:xa,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw On.create("bad-app-name",{appName:String(i)});if(n||(n=Oh()),!n)throw On.create("no-options");const r=Hr.get(i);if(r){if(ls(n,r.options)&&ls(s,r.config))return r;throw On.create("duplicate-app",{appName:i})}const o=new nv(i);for(const l of La.values())o.addComponent(l);const a=new Jv(n,s,o);return Hr.set(i,a),a}function Wh(t=xa){const e=Hr.get(t);if(!e&&t===xa&&Oh())return Uh();if(!e)throw On.create("no-app",{appName:t});return e}function xn(t,e,n){let s=zv[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pn.warn(o.join(" "));return}$s(new cs(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qv="firebase-heartbeat-database",Xv=1,$i="firebase-heartbeat-store";let oa=null;function Bh(){return oa||(oa=gv(Qv,Xv,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore($i)}catch(n){console.warn(n)}}}}).catch(t=>{throw On.create("idb-open",{originalErrorMessage:t.message})})),oa}async function Zv(t){try{const n=(await Bh()).transaction($i),s=await n.objectStore($i).get(Hh(t));return await n.done,s}catch(e){if(e instanceof Gn)pn.warn(e.message);else{const n=On.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});pn.warn(n.message)}}}async function tu(t,e){try{const s=(await Bh()).transaction($i,"readwrite");await s.objectStore($i).put(e,Hh(t)),await s.done}catch(n){if(n instanceof Gn)pn.warn(n.message);else{const s=On.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});pn.warn(s.message)}}}function Hh(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ey=1024,ty=30;class ny{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new iy(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=nu();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>ty){const o=ry(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){pn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=nu(),{heartbeatsToSend:s,unsentEntries:i}=sy(this._heartbeatsCache.heartbeats),r=$r(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return pn.warn(n),""}}}function nu(){return new Date().toISOString().substring(0,10)}function sy(t,e=ey){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),su(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),su(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class iy{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return B_()?H_().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Zv(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return tu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return tu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function su(t){return $r(JSON.stringify({version:2,heartbeats:t})).length}function ry(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oy(t){$s(new cs("platform-logger",e=>new vv(e),"PRIVATE")),$s(new cs("heartbeat",e=>new ny(e),"PRIVATE")),xn(Oa,Zc,t),xn(Oa,Zc,"esm2020"),xn("fire-js","")}oy("");var ay="firebase",ly="12.13.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xn(ay,ly,"app");var iu={};const ru="@firebase/database",ou="1.1.3";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Vh="";function cy(t){Vh=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uy{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Ge(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Fi(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dy{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return qt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gh=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new uy(e)}}catch{}return new dy},ts=Gh("localStorage"),hy=Gh("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const As=new ml("@firebase/database"),fy=function(){let t=1;return function(){return t++}}(),jh=function(t){const e=X_(t),n=new q_;n.update(e);const s=n.digest();return fl.encodeByteArray(s)},nr=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=nr.apply(null,s):typeof s=="object"?e+=Ge(s):e+=s,e+=" "}return e};let wi=null,au=!0;const py=function(t,e){M(!0,"Can't turn on custom loggers persistently."),As.logLevel=Te.VERBOSE,wi=As.log.bind(As)},qe=function(...t){if(au===!0&&(au=!1,wi===null&&hy.get("logging_enabled")===!0&&py()),wi){const e=nr.apply(null,t);wi(e)}},sr=function(t){return function(...e){qe(t,...e)}},Ma=function(...t){const e="FIREBASE INTERNAL ERROR: "+nr(...t);As.error(e)},gn=function(...t){const e=`FIREBASE FATAL ERROR: ${nr(...t)}`;throw As.error(e),new Error(e)},at=function(...t){const e="FIREBASE WARNING: "+nr(...t);As.warn(e)},gy=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&at("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},ko=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},my=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Us="[MIN_NAME]",us="[MAX_NAME]",ps=function(t,e){if(t===e)return 0;if(t===Us||e===us)return-1;if(e===Us||t===us)return 1;{const n=lu(t),s=lu(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},_y=function(t,e){return t===e?0:t<e?-1:1},ri=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Ge(e))},yl=function(t){if(typeof t!="object"||t===null)return Ge(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Ge(e[s]),n+=":",n+=yl(t[e[s]]);return n+="}",n},Kh=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function Qe(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const zh=function(t){M(!ko(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const c=[];for(l=n;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const d=c.join("");let h="";for(l=0;l<64;l+=8){let p=parseInt(d.substr(l,8),2).toString(16);p.length===1&&(p="0"+p),h=h+p}return h.toLowerCase()},vy=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},yy=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function by(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}const wy=new RegExp("^-?(0*)\\d{1,10}$"),Cy=-2147483648,Ey=2147483647,lu=function(t){if(wy.test(t)){const e=Number(t);if(e>=Cy&&e<=Ey)return e}return null},qs=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw at("Exception was thrown by user callback.",n),e},Math.floor(0))}},Iy=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Ci=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sy{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Tt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)==null||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){at(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ty{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(qe("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',at(e)}}class Ir{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Ir.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bl="5",qh="v",Yh="s",Jh="r",Qh="f",Xh=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Zh="ls",ef="p",Da="ac",tf="websocket",nf="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sf{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=ts.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&ts.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function ky(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function rf(t,e,n){M(typeof e=="string","typeof type must == string"),M(typeof n=="object","typeof params must == object");let s;if(e===tf)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===nf)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);ky(t)&&(n.ns=t.namespace);const i=[];return Qe(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ry{constructor(){this.counters_={}}incrementCounter(e,n=1){qt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return A_(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aa={},la={};function wl(t){const e=t.toString();return aa[e]||(aa[e]=new Ry),aa[e]}function Ay(t,e){const n=t.toString();return la[n]||(la[n]=e()),la[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Py{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&qs(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cu="start",Ny="close",Oy="pLPCommand",xy="pRTLPCB",of="id",af="pw",lf="ser",Ly="cb",My="seg",Dy="ts",Fy="d",$y="dframe",cf=1870,uf=30,Uy=cf-uf,Wy=25e3,By=3e4;class Is{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=sr(e),this.stats_=wl(n),this.urlFn=l=>(this.appCheckToken&&(l[Da]=this.appCheckToken),rf(n,nf,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new Py(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(By)),my(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Cl((...r)=>{const[o,a,l,c,d]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===cu)this.id=a,this.password=l;else if(o===Ny)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[cu]="t",s[lf]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[Ly]=this.scriptTagHolder.uniqueCallbackIdentifier),s[qh]=bl,this.transportSessionId&&(s[Yh]=this.transportSessionId),this.lastSessionId&&(s[Zh]=this.lastSessionId),this.applicationId&&(s[ef]=this.applicationId),this.appCheckToken&&(s[Da]=this.appCheckToken),typeof location<"u"&&location.hostname&&Xh.test(location.hostname)&&(s[Jh]=Qh);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Is.forceAllow_=!0}static forceDisallow(){Is.forceDisallow_=!0}static isAvailable(){return Is.forceAllow_?!0:!Is.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!vy()&&!yy()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Ge(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Ah(n),i=Kh(s,Uy);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[$y]="t",s[of]=e,s[af]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Ge(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class Cl{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=fy(),window[Oy+this.uniqueCallbackIdentifier]=e,window[xy+this.uniqueCallbackIdentifier]=n,this.myIFrame=Cl.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){qe("frame writing exception"),a.stack&&qe(a.stack),qe(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||qe("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[of]=this.myID,e[af]=this.myPW,e[lf]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+uf+s.length<=cf;){const o=this.pendingSegs.shift();s=s+"&"+My+i+"="+o.seg+"&"+Dy+i+"="+o.ts+"&"+Fy+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(Wy)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{qe("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hy=16384,Vy=45e3;let Vr=null;typeof MozWebSocket<"u"?Vr=MozWebSocket:typeof WebSocket<"u"&&(Vr=WebSocket);class kt{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=sr(this.connId),this.stats_=wl(n),this.connURL=kt.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[qh]=bl,typeof location<"u"&&location.hostname&&Xh.test(location.hostname)&&(o[Jh]=Qh),n&&(o[Yh]=n),s&&(o[Zh]=s),i&&(o[Da]=i),r&&(o[ef]=r),rf(e,tf,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,ts.set("previous_websocket_failure",!0);try{let s;W_(),this.mySock=new Vr(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){kt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Vr!==null&&!kt.forceDisallow_}static previouslyFailed(){return ts.isInMemoryStorage||ts.get("previous_websocket_failure")===!0}markConnectionHealthy(){ts.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Fi(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(M(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Ge(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Kh(n,Hy);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(Vy))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}kt.responsesRequiredToBeHealthy=2;kt.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ui{static get ALL_TRANSPORTS(){return[Is,kt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=kt&&kt.isAvailable();let s=n&&!kt.previouslyFailed();if(e.webSocketOnly&&(n||at("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[kt];else{const i=this.transports_=[];for(const r of Ui.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);Ui.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Ui.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gy=6e4,jy=5e3,Ky=10*1024,zy=100*1024,ca="t",uu="d",qy="s",du="r",Yy="e",hu="o",fu="a",pu="n",gu="p",Jy="h";class Qy{constructor(e,n,s,i,r,o,a,l,c,d){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=sr("c:"+this.id+":"),this.transportManager_=new Ui(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Ci(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>zy?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>Ky?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(ca in e){const n=e[ca];n===fu?this.upgradeIfSecondaryHealthy_():n===du?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===hu&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=ri("t",e),s=ri("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:gu,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:fu,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:pu,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=ri("t",e),s=ri("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=ri(ca,e);if(uu in e){const s=e[uu];if(n===Jy){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===pu){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===qy?this.onConnectionShutdown_(s):n===du?this.onReset_(s):n===Yy?Ma("Server Error: "+s):n===hu?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Ma("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),bl!==s&&at("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),Ci(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Gy))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Ci(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(jy))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:gu,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(ts.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class df{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hf{constructor(e){this.allowedEvents_=e,this.listeners_={},M(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){M(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gr extends hf{static getInstance(){return new Gr}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!gl()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return M(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mu=32,_u=768;class Se{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function ve(){return new Se("")}function ue(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function $n(t){return t.pieces_.length-t.pieceNum_}function Ae(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Se(t.pieces_,e)}function El(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function Xy(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function Wi(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function ff(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Se(e,0)}function De(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Se)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Se(n,0)}function de(t){return t.pieceNum_>=t.pieces_.length}function ot(t,e){const n=ue(t),s=ue(e);if(n===null)return e;if(n===s)return ot(Ae(t),Ae(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function Zy(t,e){const n=Wi(t,0),s=Wi(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=ps(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function Il(t,e){if($n(t)!==$n(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function wt(t,e){let n=t.pieceNum_,s=e.pieceNum_;if($n(t)>$n(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class eb{constructor(e,n){this.errorPrefix_=n,this.parts_=Wi(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=To(this.parts_[s]);pf(this)}}function tb(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=To(e),pf(t)}function nb(t){const e=t.parts_.pop();t.byteLength_-=To(e),t.parts_.length>0&&(t.byteLength_-=1)}function pf(t){if(t.byteLength_>_u)throw new Error(t.errorPrefix_+"has a key path longer than "+_u+" bytes ("+t.byteLength_+").");if(t.parts_.length>mu)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+mu+") or object contains a cycle "+Zn(t))}function Zn(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sl extends hf{static getInstance(){return new Sl}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return M(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oi=1e3,sb=60*5*1e3,vu=30*1e3,ib=1.3,rb=3e4,ob="server_kill",yu=3;class un extends df{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=un.nextPersistentConnectionId_++,this.log_=sr("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=oi,this.maxReconnectDelay_=sb,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");Sl.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Gr.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Ge(r)),M(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Gt,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),M(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),M(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;un.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&qt(e,"w")){const s=Ds(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();at(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||z_(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=vu)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=K_(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),M(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Ge(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):Ma("Unrecognized action received from server: "+Ge(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){M(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=oi,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=oi,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>rb&&(this.reconnectDelay_=oi),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*ib)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+un.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(h){M(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:c};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,p]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);o?qe("getToken() completed but was canceled"):(qe("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=p&&p.token,a=new Qy(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,g=>{at(g+" ("+this.repoInfo_.toString()+")"),this.interrupt(ob)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&at(h),l())}}}interrupt(e){qe("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){qe("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Wr(this.interruptReasons_)&&(this.reconnectDelay_=oi,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>yl(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Se(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){qe("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=yu&&(this.reconnectDelay_=vu,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){qe("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=yu&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Vh.replace(/\./g,"-")]=1,gl()?e["framework.cordova"]=1:Lh()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Gr.getInstance().currentlyOnline();return Wr(this.interruptReasons_)&&e}}un.nextPersistentConnectionId_=0;un.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new he(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ro{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new he(Us,e),i=new he(Us,n);return this.compare(s,i)!==0}minPost(){return he.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pr;class gf extends Ro{static get __EMPTY_NODE(){return pr}static set __EMPTY_NODE(e){pr=e}compare(e,n){return ps(e.name,n.name)}isDefinedOn(e){throw js("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return he.MIN}maxPost(){return new he(us,pr)}makePost(e,n){return M(typeof e=="string","KeyIndex indexValue must always be a string."),new he(e,pr)}toString(){return".key"}}const Ps=new gf;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gr{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Ke{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Ke.RED,this.left=i??ht.EMPTY_NODE,this.right=r??ht.EMPTY_NODE}copy(e,n,s,i,r){return new Ke(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return ht.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return ht.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Ke.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Ke.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Ke.RED=!0;Ke.BLACK=!1;class ab{copy(e,n,s,i,r){return this}insert(e,n,s){return new Ke(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class ht{constructor(e,n=ht.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new ht(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Ke.BLACK,null,null))}remove(e){return new ht(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Ke.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new gr(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new gr(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new gr(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new gr(this.root_,null,this.comparator_,!0,e)}}ht.EMPTY_NODE=new ab;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lb(t,e){return ps(t.name,e.name)}function Tl(t,e){return ps(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fa;function cb(t){Fa=t}const mf=function(t){return typeof t=="number"?"number:"+zh(t):"string:"+t},_f=function(t){if(t.isLeafNode()){const e=t.val();M(typeof e=="string"||typeof e=="number"||typeof e=="object"&&qt(e,".sv"),"Priority must be a string or number.")}else M(t===Fa||t.isEmpty(),"priority of unexpected type.");M(t===Fa||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let bu;class je{static set __childrenNodeConstructor(e){bu=e}static get __childrenNodeConstructor(){return bu}constructor(e,n=je.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,M(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),_f(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new je(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:je.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return de(e)?this:ue(e)===".priority"?this.priorityNode_:je.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:je.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=ue(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(M(s!==".priority"||$n(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,je.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ae(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+mf(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=zh(this.value_):e+=this.value_,this.lazyHash_=jh(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===je.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof je.__childrenNodeConstructor?-1:(M(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=je.VALUE_TYPE_ORDER.indexOf(n),r=je.VALUE_TYPE_ORDER.indexOf(s);return M(i>=0,"Unknown leaf type: "+n),M(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}je.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let vf,yf;function ub(t){vf=t}function db(t){yf=t}class hb extends Ro{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?ps(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return he.MIN}maxPost(){return new he(us,new je("[PRIORITY-POST]",yf))}makePost(e,n){const s=vf(e);return new he(n,new je("[PRIORITY-POST]",s))}toString(){return".priority"}}const Fe=new hb;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fb=Math.log(2);class pb{constructor(e){const n=r=>parseInt(Math.log(r)/fb,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const jr=function(t,e,n,s){t.sort(e);const i=function(l,c){const d=c-l;let h,p;if(d===0)return null;if(d===1)return h=t[l],p=n?n(h):h,new Ke(p,h.node,Ke.BLACK,null,null);{const g=parseInt(d/2,10)+l,_=i(l,g),k=i(g+1,c);return h=t[g],p=n?n(h):h,new Ke(p,h.node,Ke.BLACK,_,k)}},r=function(l){let c=null,d=null,h=t.length;const p=function(_,k){const x=h-_,T=h;h-=_;const L=i(x+1,T),D=t[x],F=n?n(D):D;g(new Ke(F,D.node,k,null,L))},g=function(_){c?(c.left=_,c=_):(d=_,c=_)};for(let _=0;_<l.count;++_){const k=l.nextBitIsOne(),x=Math.pow(2,l.count-(_+1));k?p(x,Ke.BLACK):(p(x,Ke.BLACK),p(x,Ke.RED))}return d},o=new pb(t.length),a=r(o);return new ht(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ua;const ys={};class on{static get Default(){return M(ys&&Fe,"ChildrenNode.ts has not been loaded"),ua=ua||new on({".priority":ys},{".priority":Fe}),ua}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=Ds(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof ht?n:null}hasIndex(e){return qt(this.indexSet_,e.toString())}addIndex(e,n){M(e!==Ps,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(he.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=jr(s,e.getCompare()):a=ys;const l=e.toString(),c={...this.indexSet_};c[l]=e;const d={...this.indexes_};return d[l]=a,new on(d,c)}addToIndexes(e,n){const s=Br(this.indexes_,(i,r)=>{const o=Ds(this.indexSet_,r);if(M(o,"Missing index implementation for "+r),i===ys)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(he.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),jr(a,o.getCompare())}else return ys;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new he(e.name,a))),l.insert(e,e.node)}});return new on(s,this.indexSet_)}removeFromIndexes(e,n){const s=Br(this.indexes_,i=>{if(i===ys)return i;{const r=n.get(e.name);return r?i.remove(new he(e.name,r)):i}});return new on(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ai;class ee{static get EMPTY_NODE(){return ai||(ai=new ee(new ht(Tl),null,on.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&_f(this.priorityNode_),this.children_.isEmpty()&&M(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||ai}updatePriority(e){return this.children_.isEmpty()?this:new ee(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?ai:n}}getChild(e){const n=ue(e);return n===null?this:this.getImmediateChild(n).getChild(Ae(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(M(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new he(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?ai:this.priorityNode_;return new ee(i,o,r)}}updateChild(e,n){const s=ue(e);if(s===null)return n;{M(ue(e)!==".priority"||$n(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Ae(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(Fe,(o,a)=>{n[o]=a.val(e),s++,r&&ee.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+mf(this.getPriority().val())+":"),this.forEachChild(Fe,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":jh(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new he(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new he(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new he(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,he.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,he.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===ir?-1:0}withIndex(e){if(e===Ps||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new ee(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Ps||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(Fe),i=n.getIterator(Fe);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Ps?null:this.indexMap_.get(e.toString())}}ee.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class gb extends ee{constructor(){super(new ht(Tl),ee.EMPTY_NODE,on.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ee.EMPTY_NODE}isEmpty(){return!1}}const ir=new gb;Object.defineProperties(he,{MIN:{value:new he(Us,ee.EMPTY_NODE)},MAX:{value:new he(us,ir)}});gf.__EMPTY_NODE=ee.EMPTY_NODE;je.__childrenNodeConstructor=ee;cb(ir);db(ir);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mb=!0;function We(t,e=null){if(t===null)return ee.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),M(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new je(n,We(e))}if(!(t instanceof Array)&&mb){const n=[];let s=!1;if(Qe(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=We(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new he(o,l)))}}),n.length===0)return ee.EMPTY_NODE;const r=jr(n,lb,o=>o.name,Tl);if(s){const o=jr(n,Fe.getCompare());return new ee(r,We(e),new on({".priority":o},{".priority":Fe}))}else return new ee(r,We(e),on.Default)}else{let n=ee.EMPTY_NODE;return Qe(t,(s,i)=>{if(qt(t,s)&&s.substring(0,1)!=="."){const r=We(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(We(e))}}ub(We);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _b extends Ro{constructor(e){super(),this.indexPath_=e,M(!de(e)&&ue(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?ps(e.name,n.name):r}makePost(e,n){const s=We(e),i=ee.EMPTY_NODE.updateChild(this.indexPath_,s);return new he(n,i)}maxPost(){const e=ee.EMPTY_NODE.updateChild(this.indexPath_,ir);return new he(us,e)}toString(){return Wi(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vb extends Ro{compare(e,n){const s=e.node.compareTo(n.node);return s===0?ps(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return he.MIN}maxPost(){return he.MAX}makePost(e,n){const s=We(e);return new he(n,s)}toString(){return".value"}}const yb=new vb;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bf(t){return{type:"value",snapshotNode:t}}function Ws(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Bi(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function Hi(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function bb(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){M(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(Bi(n,a)):M(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Ws(n,s)):o.trackChildChange(Hi(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(Fe,(i,r)=>{n.hasChild(i)||s.trackChildChange(Bi(i,r))}),n.isLeafNode()||n.forEachChild(Fe,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(Hi(i,r,o))}else s.trackChildChange(Ws(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?ee.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vi{constructor(e){this.indexedFilter_=new kl(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Vi.getStartPost_(e),this.endPost_=Vi.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new he(n,s))||(s=ee.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=ee.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(ee.EMPTY_NODE);const r=this;return n.forEachChild(Fe,(o,a)=>{r.matches(new he(o,a))||(i=i.updateImmediateChild(o,ee.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wb{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Vi(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new he(n,s))||(s=ee.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=ee.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=ee.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(ee.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,ee.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(p,g)=>h(g,p)}else o=this.index_.getCompare();const a=e;M(a.numChildren()===this.limit_,"");const l=new he(n,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),d=this.rangedFilter_.matches(l);if(a.hasChild(n)){const h=a.getImmediateChild(n);let p=i.getChildAfterChild(this.index_,c,this.reverse_);for(;p!=null&&(p.name===n||a.hasChild(p.name));)p=i.getChildAfterChild(this.index_,p,this.reverse_);const g=p==null?1:o(p,l);if(d&&!s.isEmpty()&&g>=0)return r!=null&&r.trackChildChange(Hi(n,s,h)),a.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(Bi(n,h));const k=a.updateImmediateChild(n,ee.EMPTY_NODE);return p!=null&&this.rangedFilter_.matches(p)?(r!=null&&r.trackChildChange(Ws(p.name,p.node)),k.updateImmediateChild(p.name,p.node)):k}}else return s.isEmpty()?e:d&&o(c,l)>=0?(r!=null&&(r.trackChildChange(Bi(c.name,c.node)),r.trackChildChange(Ws(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(c.name,ee.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rl{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Fe}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return M(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return M(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Us}hasEnd(){return this.endSet_}getIndexEndValue(){return M(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return M(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:us}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return M(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Fe}copy(){const e=new Rl;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function Cb(t){return t.loadsAllData()?new kl(t.getIndex()):t.hasLimit()?new wb(t):new Vi(t)}function wu(t){const e={};if(t.isDefault())return e;let n;if(t.index_===Fe?n="$priority":t.index_===yb?n="$value":t.index_===Ps?n="$key":(M(t.index_ instanceof _b,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Ge(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Ge(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Ge(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Ge(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Ge(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Cu(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==Fe&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr extends df{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(M(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=sr("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=Kr.getListenId_(e,s),a={};this.listens_[o]=a;const l=wu(e._queryParams);this.restRequest_(r+".json",l,(c,d)=>{let h=d;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),Ds(this.listens_,o)===a){let p;c?c===401?p="permission_denied":p="rest_error:"+c:p="ok",i(p,null)}})}unlisten(e,n){const s=Kr.getListenId_(e,n);delete this.listens_[s]}get(e){const n=wu(e._queryParams),s=e._path.toString(),i=new Gt;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Ks(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Fi(a.responseText)}catch{at("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&at("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eb{constructor(){this.rootNode_=ee.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zr(){return{value:null,children:new Map}}function Ys(t,e,n){if(de(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=ue(e);t.children.has(s)||t.children.set(s,zr());const i=t.children.get(s);e=Ae(e),Ys(i,e,n)}}function $a(t,e){if(de(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(Fe,(s,i)=>{Ys(t,new Se(s),i)}),$a(t,e)}}else if(t.children.size>0){const n=ue(e);return e=Ae(e),t.children.has(n)&&$a(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function Ua(t,e,n){t.value!==null?n(e,t.value):Ib(t,(s,i)=>{const r=new Se(e.toString()+"/"+s);Ua(i,r,n)})}function Ib(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sb{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n={...e};return this.last_&&Qe(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eu=10*1e3,Tb=30*1e3,kb=5*60*1e3;class Rb{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new Sb(e);const s=Eu+(Tb-Eu)*Math.random();Ci(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;Qe(e,(i,r)=>{r>0&&qt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),Ci(this.reportStats_.bind(this),Math.floor(Math.random()*2*kb))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rt;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Rt||(Rt={}));function Al(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Pl(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Nl(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qr{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Rt.ACK_USER_WRITE,this.source=Al()}operationForChild(e){if(de(this.path)){if(this.affectedTree.value!=null)return M(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Se(e));return new qr(ve(),n,this.revert)}}else return M(ue(this.path)===e,"operationForChild called for unrelated child."),new qr(Ae(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi{constructor(e,n){this.source=e,this.path=n,this.type=Rt.LISTEN_COMPLETE}operationForChild(e){return de(this.path)?new Gi(this.source,ve()):new Gi(this.source,Ae(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ds{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Rt.OVERWRITE}operationForChild(e){return de(this.path)?new ds(this.source,ve(),this.snap.getImmediateChild(e)):new ds(this.source,Ae(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Rt.MERGE}operationForChild(e){if(de(this.path)){const n=this.children.subtree(new Se(e));return n.isEmpty()?null:n.value?new ds(this.source,ve(),n.value):new Bs(this.source,ve(),n)}else return M(ue(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Bs(this.source,Ae(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Un{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(de(e))return this.isFullyInitialized()&&!this.filtered_;const n=ue(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ab{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function Pb(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(bb(o.childName,o.snapshotNode))}),li(t,i,"child_removed",e,s,n),li(t,i,"child_added",e,s,n),li(t,i,"child_moved",r,s,n),li(t,i,"child_changed",e,s,n),li(t,i,"value",e,s,n),i}function li(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>Ob(t,a,l)),o.forEach(a=>{const l=Nb(t,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,t.query_))})})}function Nb(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function Ob(t,e,n){if(e.childName==null||n.childName==null)throw js("Should only compare child_ events.");const s=new he(e.childName,e.snapshotNode),i=new he(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ao(t,e){return{eventCache:t,serverCache:e}}function Ei(t,e,n,s){return Ao(new Un(e,n,s),t.serverCache)}function wf(t,e,n,s){return Ao(t.eventCache,new Un(e,n,s))}function Yr(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function hs(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let da;const xb=()=>(da||(da=new ht(_y)),da);class Oe{static fromObject(e){let n=new Oe(null);return Qe(e,(s,i)=>{n=n.set(new Se(s),i)}),n}constructor(e,n=xb()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:ve(),value:this.value};if(de(e))return null;{const s=ue(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Ae(e),n);return r!=null?{path:De(new Se(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(de(e))return this;{const n=ue(e),s=this.children.get(n);return s!==null?s.subtree(Ae(e)):new Oe(null)}}set(e,n){if(de(e))return new Oe(n,this.children);{const s=ue(e),r=(this.children.get(s)||new Oe(null)).set(Ae(e),n),o=this.children.insert(s,r);return new Oe(this.value,o)}}remove(e){if(de(e))return this.children.isEmpty()?new Oe(null):new Oe(null,this.children);{const n=ue(e),s=this.children.get(n);if(s){const i=s.remove(Ae(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Oe(null):new Oe(this.value,r)}else return this}}get(e){if(de(e))return this.value;{const n=ue(e),s=this.children.get(n);return s?s.get(Ae(e)):null}}setTree(e,n){if(de(e))return n;{const s=ue(e),r=(this.children.get(s)||new Oe(null)).setTree(Ae(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Oe(this.value,o)}}fold(e){return this.fold_(ve(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(De(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,ve(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(de(e))return null;{const r=ue(e),o=this.children.get(r);return o?o.findOnPath_(Ae(e),De(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,ve(),n)}foreachOnPath_(e,n,s){if(de(e))return this;{this.value&&s(n,this.value);const i=ue(e),r=this.children.get(i);return r?r.foreachOnPath_(Ae(e),De(n,i),s):new Oe(null)}}foreach(e){this.foreach_(ve(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(De(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot{constructor(e){this.writeTree_=e}static empty(){return new Ot(new Oe(null))}}function Ii(t,e,n){if(de(e))return new Ot(new Oe(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=ot(i,e);return r=r.updateChild(o,n),new Ot(t.writeTree_.set(i,r))}else{const i=new Oe(n),r=t.writeTree_.setTree(e,i);return new Ot(r)}}}function Wa(t,e,n){let s=t;return Qe(n,(i,r)=>{s=Ii(s,De(e,i),r)}),s}function Iu(t,e){if(de(e))return Ot.empty();{const n=t.writeTree_.setTree(e,new Oe(null));return new Ot(n)}}function Ba(t,e){return gs(t,e)!=null}function gs(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(ot(n.path,e)):null}function Su(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(Fe,(s,i)=>{e.push(new he(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new he(s,i.value))}),e}function Ln(t,e){if(de(e))return t;{const n=gs(t,e);return n!=null?new Ot(new Oe(n)):new Ot(t.writeTree_.subtree(e))}}function Ha(t){return t.writeTree_.isEmpty()}function Hs(t,e){return Cf(ve(),t.writeTree_,e)}function Cf(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(M(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=Cf(De(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(De(t,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Po(t,e){return Tf(e,t)}function Lb(t,e,n,s,i){M(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Ii(t.visibleWrites,e,n)),t.lastWriteId=s}function Mb(t,e,n,s){M(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=Wa(t.visibleWrites,e,n),t.lastWriteId=s}function Db(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function Fb(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);M(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&$b(a,s.path)?i=!1:wt(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return Ub(t),!0;if(s.snap)t.visibleWrites=Iu(t.visibleWrites,s.path);else{const a=s.children;Qe(a,l=>{t.visibleWrites=Iu(t.visibleWrites,De(s.path,l))})}return!0}else return!1}function $b(t,e){if(t.snap)return wt(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&wt(De(t.path,n),e))return!0;return!1}function Ub(t){t.visibleWrites=Ef(t.allWrites,Wb,ve()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function Wb(t){return t.visible}function Ef(t,e,n){let s=Ot.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)wt(n,o)?(a=ot(n,o),s=Ii(s,a,r.snap)):wt(o,n)&&(a=ot(o,n),s=Ii(s,ve(),r.snap.getChild(a)));else if(r.children){if(wt(n,o))a=ot(n,o),s=Wa(s,a,r.children);else if(wt(o,n))if(a=ot(o,n),de(a))s=Wa(s,ve(),r.children);else{const l=Ds(r.children,ue(a));if(l){const c=l.getChild(Ae(a));s=Ii(s,ve(),c)}}}else throw js("WriteRecord should have .snap or .children")}}return s}function If(t,e,n,s,i){if(!s&&!i){const r=gs(t.visibleWrites,e);if(r!=null)return r;{const o=Ln(t.visibleWrites,e);if(Ha(o))return n;if(n==null&&!Ba(o,ve()))return null;{const a=n||ee.EMPTY_NODE;return Hs(o,a)}}}else{const r=Ln(t.visibleWrites,e);if(!i&&Ha(r))return n;if(!i&&n==null&&!Ba(r,ve()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(wt(c.path,e)||wt(e,c.path))},a=Ef(t.allWrites,o,e),l=n||ee.EMPTY_NODE;return Hs(a,l)}}}function Bb(t,e,n){let s=ee.EMPTY_NODE;const i=gs(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(Fe,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Ln(t.visibleWrites,e);return n.forEachChild(Fe,(o,a)=>{const l=Hs(Ln(r,new Se(o)),a);s=s.updateImmediateChild(o,l)}),Su(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Ln(t.visibleWrites,e);return Su(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function Hb(t,e,n,s,i){M(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=De(e,n);if(Ba(t.visibleWrites,r))return null;{const o=Ln(t.visibleWrites,r);return Ha(o)?i.getChild(n):Hs(o,i.getChild(n))}}function Vb(t,e,n,s){const i=De(e,n),r=gs(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Ln(t.visibleWrites,i);return Hs(o,s.getNode().getImmediateChild(n))}else return null}function Gb(t,e){return gs(t.visibleWrites,e)}function jb(t,e,n,s,i,r,o){let a;const l=Ln(t.visibleWrites,e),c=gs(l,ve());if(c!=null)a=c;else if(n!=null)a=Hs(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const d=[],h=o.getCompare(),p=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let g=p.getNext();for(;g&&d.length<i;)h(g,s)!==0&&d.push(g),g=p.getNext();return d}else return[]}function Kb(){return{visibleWrites:Ot.empty(),allWrites:[],lastWriteId:-1}}function Jr(t,e,n,s){return If(t.writeTree,t.treePath,e,n,s)}function Ol(t,e){return Bb(t.writeTree,t.treePath,e)}function Tu(t,e,n,s){return Hb(t.writeTree,t.treePath,e,n,s)}function Qr(t,e){return Gb(t.writeTree,De(t.treePath,e))}function zb(t,e,n,s,i,r){return jb(t.writeTree,t.treePath,e,n,s,i,r)}function xl(t,e,n){return Vb(t.writeTree,t.treePath,e,n)}function Sf(t,e){return Tf(De(t.treePath,e),t.writeTree)}function Tf(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qb{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;M(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),M(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,Hi(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,Bi(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,Ws(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,Hi(s,e.snapshotNode,i.oldSnap));else throw js("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yb{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const kf=new Yb;class Ll{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new Un(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return xl(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:hs(this.viewCache_),r=zb(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jb(t){return{filter:t}}function Qb(t,e){M(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),M(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function Xb(t,e,n,s,i){const r=new qb;let o,a;if(n.type===Rt.OVERWRITE){const c=n;c.source.fromUser?o=Va(t,e,c.path,c.snap,s,i,r):(M(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!de(c.path),o=Xr(t,e,c.path,c.snap,s,i,a,r))}else if(n.type===Rt.MERGE){const c=n;c.source.fromUser?o=ew(t,e,c.path,c.children,s,i,r):(M(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=Ga(t,e,c.path,c.children,s,i,a,r))}else if(n.type===Rt.ACK_USER_WRITE){const c=n;c.revert?o=sw(t,e,c.path,s,i,r):o=tw(t,e,c.path,c.affectedTree,s,i,r)}else if(n.type===Rt.LISTEN_COMPLETE)o=nw(t,e,n.path,s,r);else throw js("Unknown operation type: "+n.type);const l=r.getChanges();return Zb(e,o,l),{viewCache:o,changes:l}}function Zb(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=Yr(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(bf(Yr(e)))}}function Rf(t,e,n,s,i,r){const o=e.eventCache;if(Qr(s,n)!=null)return e;{let a,l;if(de(n))if(M(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=hs(e),d=c instanceof ee?c:ee.EMPTY_NODE,h=Ol(s,d);a=t.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=Jr(s,hs(e));a=t.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=ue(n);if(c===".priority"){M($n(n)===1,"Can't have a priority with additional path components");const d=o.getNode();l=e.serverCache.getNode();const h=Tu(s,n,d,l);h!=null?a=t.filter.updatePriority(d,h):a=o.getNode()}else{const d=Ae(n);let h;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const p=Tu(s,n,o.getNode(),l);p!=null?h=o.getNode().getImmediateChild(c).updateChild(d,p):h=o.getNode().getImmediateChild(c)}else h=xl(s,c,e.serverCache);h!=null?a=t.filter.updateChild(o.getNode(),c,h,d,i,r):a=o.getNode()}}return Ei(e,a,o.isFullyInitialized()||de(n),t.filter.filtersNodes())}}function Xr(t,e,n,s,i,r,o,a){const l=e.serverCache;let c;const d=o?t.filter:t.filter.getIndexedFilter();if(de(n))c=d.updateFullNode(l.getNode(),s,null);else if(d.filtersNodes()&&!l.isFiltered()){const g=l.getNode().updateChild(n,s);c=d.updateFullNode(l.getNode(),g,null)}else{const g=ue(n);if(!l.isCompleteForPath(n)&&$n(n)>1)return e;const _=Ae(n),x=l.getNode().getImmediateChild(g).updateChild(_,s);g===".priority"?c=d.updatePriority(l.getNode(),x):c=d.updateChild(l.getNode(),g,x,_,kf,null)}const h=wf(e,c,l.isFullyInitialized()||de(n),d.filtersNodes()),p=new Ll(i,h,r);return Rf(t,h,n,i,p,a)}function Va(t,e,n,s,i,r,o){const a=e.eventCache;let l,c;const d=new Ll(i,e,r);if(de(n))c=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=Ei(e,c,!0,t.filter.filtersNodes());else{const h=ue(n);if(h===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),s),l=Ei(e,c,a.isFullyInitialized(),a.isFiltered());else{const p=Ae(n),g=a.getNode().getImmediateChild(h);let _;if(de(p))_=s;else{const k=d.getCompleteChild(h);k!=null?El(p)===".priority"&&k.getChild(ff(p)).isEmpty()?_=k:_=k.updateChild(p,s):_=ee.EMPTY_NODE}if(g.equals(_))l=e;else{const k=t.filter.updateChild(a.getNode(),h,_,p,d,o);l=Ei(e,k,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function ku(t,e){return t.eventCache.isCompleteForChild(e)}function ew(t,e,n,s,i,r,o){let a=e;return s.foreach((l,c)=>{const d=De(n,l);ku(e,ue(d))&&(a=Va(t,a,d,c,i,r,o))}),s.foreach((l,c)=>{const d=De(n,l);ku(e,ue(d))||(a=Va(t,a,d,c,i,r,o))}),a}function Ru(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Ga(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;de(n)?c=s:c=new Oe(null).setTree(n,s);const d=e.serverCache.getNode();return c.children.inorderTraversal((h,p)=>{if(d.hasChild(h)){const g=e.serverCache.getNode().getImmediateChild(h),_=Ru(t,g,p);l=Xr(t,l,new Se(h),_,i,r,o,a)}}),c.children.inorderTraversal((h,p)=>{const g=!e.serverCache.isCompleteForChild(h)&&p.value===null;if(!d.hasChild(h)&&!g){const _=e.serverCache.getNode().getImmediateChild(h),k=Ru(t,_,p);l=Xr(t,l,new Se(h),k,i,r,o,a)}}),l}function tw(t,e,n,s,i,r,o){if(Qr(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(de(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return Xr(t,e,n,l.getNode().getChild(n),i,r,a,o);if(de(n)){let c=new Oe(null);return l.getNode().forEachChild(Ps,(d,h)=>{c=c.set(new Se(d),h)}),Ga(t,e,n,c,i,r,a,o)}else return e}else{let c=new Oe(null);return s.foreach((d,h)=>{const p=De(n,d);l.isCompleteForPath(p)&&(c=c.set(d,l.getNode().getChild(p)))}),Ga(t,e,n,c,i,r,a,o)}}function nw(t,e,n,s,i){const r=e.serverCache,o=wf(e,r.getNode(),r.isFullyInitialized()||de(n),r.isFiltered());return Rf(t,o,n,s,kf,i)}function sw(t,e,n,s,i,r){let o;if(Qr(s,n)!=null)return e;{const a=new Ll(s,e,i),l=e.eventCache.getNode();let c;if(de(n)||ue(n)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=Jr(s,hs(e));else{const h=e.serverCache.getNode();M(h instanceof ee,"serverChildren would be complete if leaf node"),d=Ol(s,h)}d=d,c=t.filter.updateFullNode(l,d,r)}else{const d=ue(n);let h=xl(s,d,e.serverCache);h==null&&e.serverCache.isCompleteForChild(d)&&(h=l.getImmediateChild(d)),h!=null?c=t.filter.updateChild(l,d,h,Ae(n),a,r):e.eventCache.getNode().hasChild(d)?c=t.filter.updateChild(l,d,ee.EMPTY_NODE,Ae(n),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Jr(s,hs(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||Qr(s,ve())!=null,Ei(e,c,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iw{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new kl(s.getIndex()),r=Cb(s);this.processor_=Jb(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(ee.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(ee.EMPTY_NODE,a.getNode(),null),d=new Un(l,o.isFullyInitialized(),i.filtersNodes()),h=new Un(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Ao(h,d),this.eventGenerator_=new Ab(this.query_)}get query(){return this.query_}}function rw(t){return t.viewCache_.serverCache.getNode()}function ow(t){return Yr(t.viewCache_)}function aw(t,e){const n=hs(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!de(e)&&!n.getImmediateChild(ue(e)).isEmpty())?n.getChild(e):null}function Au(t){return t.eventRegistrations_.length===0}function lw(t,e){t.eventRegistrations_.push(e)}function Pu(t,e,n){const s=[];if(n){M(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Nu(t,e,n,s){e.type===Rt.MERGE&&e.source.queryId!==null&&(M(hs(t.viewCache_),"We should always have a full cache before handling merges"),M(Yr(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=Xb(t.processor_,i,e,n,s);return Qb(t.processor_,r.viewCache),M(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,Af(t,r.changes,r.viewCache.eventCache.getNode(),null)}function cw(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(Fe,(r,o)=>{s.push(Ws(r,o))}),n.isFullyInitialized()&&s.push(bf(n.getNode())),Af(t,s,n.getNode(),e)}function Af(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return Pb(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Zr;class Pf{constructor(){this.views=new Map}}function uw(t){M(!Zr,"__referenceConstructor has already been defined"),Zr=t}function dw(){return M(Zr,"Reference.ts has not been loaded"),Zr}function hw(t){return t.views.size===0}function Ml(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return M(r!=null,"SyncTree gave us an op for an invalid query."),Nu(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Nu(o,e,n,s));return r}}function Nf(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=Jr(n,i?s:null),l=!1;a?l=!0:s instanceof ee?(a=Ol(n,s),l=!1):(a=ee.EMPTY_NODE,l=!1);const c=Ao(new Un(a,l,!1),new Un(s,i,!1));return new iw(e,c)}return o}function fw(t,e,n,s,i,r){const o=Nf(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),lw(o,n),cw(o,n)}function pw(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=Wn(t);if(i==="default")for(const[l,c]of t.views.entries())o=o.concat(Pu(c,n,s)),Au(c)&&(t.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=t.views.get(i);l&&(o=o.concat(Pu(l,n,s)),Au(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!Wn(t)&&r.push(new(dw())(e._repo,e._path)),{removed:r,events:o}}function Of(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Mn(t,e){let n=null;for(const s of t.views.values())n=n||aw(s,e);return n}function xf(t,e){if(e._queryParams.loadsAllData())return No(t);{const s=e._queryIdentifier;return t.views.get(s)}}function Lf(t,e){return xf(t,e)!=null}function Wn(t){return No(t)!=null}function No(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let eo;function gw(t){M(!eo,"__referenceConstructor has already been defined"),eo=t}function mw(){return M(eo,"Reference.ts has not been loaded"),eo}let _w=1;class Ou{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Oe(null),this.pendingWriteTree_=Kb(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Mf(t,e,n,s,i){return Lb(t.pendingWriteTree_,e,n,s,i),i?Js(t,new ds(Al(),e,n)):[]}function vw(t,e,n,s){Mb(t.pendingWriteTree_,e,n,s);const i=Oe.fromObject(n);return Js(t,new Bs(Al(),e,i))}function Pn(t,e,n=!1){const s=Db(t.pendingWriteTree_,e);if(Fb(t.pendingWriteTree_,e)){let r=new Oe(null);return s.snap!=null?r=r.set(ve(),!0):Qe(s.children,o=>{r=r.set(new Se(o),!0)}),Js(t,new qr(s.path,r,n))}else return[]}function rr(t,e,n){return Js(t,new ds(Pl(),e,n))}function yw(t,e,n){const s=Oe.fromObject(n);return Js(t,new Bs(Pl(),e,s))}function bw(t,e){return Js(t,new Gi(Pl(),e))}function ww(t,e,n){const s=Fl(t,n);if(s){const i=$l(s),r=i.path,o=i.queryId,a=ot(r,e),l=new Gi(Nl(o),a);return Ul(t,r,l)}else return[]}function to(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||Lf(o,e))){const l=pw(o,e,n,s);hw(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const d=c.findIndex(p=>p._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(r,(p,g)=>Wn(g));if(d&&!h){const p=t.syncPointTree_.subtree(r);if(!p.isEmpty()){const g=Iw(p);for(let _=0;_<g.length;++_){const k=g[_],x=k.query,T=Uf(t,k);t.listenProvider_.startListening(Si(x),ji(t,x),T.hashFn,T.onComplete)}}}!h&&c.length>0&&!s&&(d?t.listenProvider_.stopListening(Si(e),null):c.forEach(p=>{const g=t.queryToTagMap.get(Oo(p));t.listenProvider_.stopListening(Si(p),g)}))}Sw(t,c)}return a}function Df(t,e,n,s){const i=Fl(t,s);if(i!=null){const r=$l(i),o=r.path,a=r.queryId,l=ot(o,e),c=new ds(Nl(a),l,n);return Ul(t,o,c)}else return[]}function Cw(t,e,n,s){const i=Fl(t,s);if(i){const r=$l(i),o=r.path,a=r.queryId,l=ot(o,e),c=Oe.fromObject(n),d=new Bs(Nl(a),l,c);return Ul(t,o,d)}else return[]}function ja(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(p,g)=>{const _=ot(p,i);r=r||Mn(g,_),o=o||Wn(g)});let a=t.syncPointTree_.get(i);a?(o=o||Wn(a),r=r||Mn(a,ve())):(a=new Pf,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=ee.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((g,_)=>{const k=Mn(_,ve());k&&(r=r.updateImmediateChild(g,k))}));const c=Lf(a,e);if(!c&&!e._queryParams.loadsAllData()){const p=Oo(e);M(!t.queryToTagMap.has(p),"View does not exist, but we have a tag");const g=Tw();t.queryToTagMap.set(p,g),t.tagToQueryMap.set(g,p)}const d=Po(t.pendingWriteTree_,i);let h=fw(a,e,n,d,r,l);if(!c&&!o&&!s){const p=xf(a,e);h=h.concat(kw(t,e,p))}return h}function Dl(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=ot(o,e),c=Mn(a,l);if(c)return c});return If(i,e,r,n,!0)}function Ew(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(c,d)=>{const h=ot(c,n);s=s||Mn(d,h)});let i=t.syncPointTree_.get(n);i?s=s||Mn(i,ve()):(i=new Pf,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new Un(s,!0,!1):null,a=Po(t.pendingWriteTree_,e._path),l=Nf(i,e,a,r?o.getNode():ee.EMPTY_NODE,r);return ow(l)}function Js(t,e){return Ff(e,t.syncPointTree_,null,Po(t.pendingWriteTree_,ve()))}function Ff(t,e,n,s){if(de(t.path))return $f(t,e,n,s);{const i=e.get(ve());n==null&&i!=null&&(n=Mn(i,ve()));let r=[];const o=ue(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const c=n?n.getImmediateChild(o):null,d=Sf(s,o);r=r.concat(Ff(a,l,c,d))}return i&&(r=r.concat(Ml(i,t,s,n))),r}}function $f(t,e,n,s){const i=e.get(ve());n==null&&i!=null&&(n=Mn(i,ve()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,c=Sf(s,o),d=t.operationForChild(o);d&&(r=r.concat($f(d,a,l,c)))}),i&&(r=r.concat(Ml(i,t,s,n))),r}function Uf(t,e){const n=e.query,s=ji(t,n);return{hashFn:()=>(rw(e)||ee.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?ww(t,n._path,s):bw(t,n._path);{const r=by(i,n);return to(t,n,null,r)}}}}function ji(t,e){const n=Oo(e);return t.queryToTagMap.get(n)}function Oo(t){return t._path.toString()+"$"+t._queryIdentifier}function Fl(t,e){return t.tagToQueryMap.get(e)}function $l(t){const e=t.indexOf("$");return M(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Se(t.substr(0,e))}}function Ul(t,e,n){const s=t.syncPointTree_.get(e);M(s,"Missing sync point for query tag that we're tracking");const i=Po(t.pendingWriteTree_,e);return Ml(s,n,i,null)}function Iw(t){return t.fold((e,n,s)=>{if(n&&Wn(n))return[No(n)];{let i=[];return n&&(i=Of(n)),Qe(s,(r,o)=>{i=i.concat(o)}),i}})}function Si(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(mw())(t._repo,t._path):t}function Sw(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=Oo(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function Tw(){return _w++}function kw(t,e,n){const s=e._path,i=ji(t,e),r=Uf(t,n),o=t.listenProvider_.startListening(Si(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)M(!Wn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,d,h)=>{if(!de(c)&&d&&Wn(d))return[No(d).query];{let p=[];return d&&(p=p.concat(Of(d).map(g=>g.query))),Qe(h,(g,_)=>{p=p.concat(_)}),p}});for(let c=0;c<l.length;++c){const d=l[c];t.listenProvider_.stopListening(Si(d),ji(t,d))}}return o}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Wl(n)}node(){return this.node_}}class Bl{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=De(this.path_,e);return new Bl(this.syncTree_,n)}node(){return Dl(this.syncTree_,this.path_)}}const Rw=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},xu=function(t,e,n){if(!t||typeof t!="object")return t;if(M(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return Aw(t[".sv"],e,n);if(typeof t[".sv"]=="object")return Pw(t[".sv"],e);M(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},Aw=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:M(!1,"Unexpected server value: "+t)}},Pw=function(t,e,n){t.hasOwnProperty("increment")||M(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&M(!1,"Unexpected increment value: "+s);const i=e.node();if(M(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},Wf=function(t,e,n,s){return Hl(e,new Bl(n,t),s)},Bf=function(t,e,n){return Hl(t,new Wl(e),n)};function Hl(t,e,n){const s=t.getPriority().val(),i=xu(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=xu(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new je(a,We(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new je(i))),o.forEachChild(Fe,(a,l)=>{const c=Hl(l,e.getImmediateChild(a),n);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vl{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function Gl(t,e){let n=e instanceof Se?e:new Se(e),s=t,i=ue(n);for(;i!==null;){const r=Ds(s.node.children,i)||{children:{},childCount:0};s=new Vl(i,s,r),n=Ae(n),i=ue(n)}return s}function Qs(t){return t.node.value}function Hf(t,e){t.node.value=e,Ka(t)}function Vf(t){return t.node.childCount>0}function Nw(t){return Qs(t)===void 0&&!Vf(t)}function xo(t,e){Qe(t.node.children,(n,s)=>{e(new Vl(n,t,s))})}function Gf(t,e,n,s){n&&e(t),xo(t,i=>{Gf(i,e,!0)})}function Ow(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function or(t){return new Se(t.parent===null?t.name:or(t.parent)+"/"+t.name)}function Ka(t){t.parent!==null&&xw(t.parent,t.name,t)}function xw(t,e,n){const s=Nw(n),i=qt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Ka(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Ka(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lw=/[\[\].#$\/\u0000-\u001F\u007F]/,Mw=/[\[\].#$\u0000-\u001F\u007F]/,ha=10*1024*1024,jl=function(t){return typeof t=="string"&&t.length!==0&&!Lw.test(t)},jf=function(t){return typeof t=="string"&&t.length!==0&&!Mw.test(t)},Dw=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),jf(t)},Kf=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!ko(t)||t&&typeof t=="object"&&qt(t,".sv")},no=function(t,e,n,s){s&&e===void 0||Lo(Fs(t,"value"),e,n)},Lo=function(t,e,n){const s=n instanceof Se?new eb(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+Zn(s));if(typeof e=="function")throw new Error(t+"contains a function "+Zn(s)+" with contents = "+e.toString());if(ko(e))throw new Error(t+"contains "+e.toString()+" "+Zn(s));if(typeof e=="string"&&e.length>ha/3&&To(e)>ha)throw new Error(t+"contains a string greater than "+ha+" utf8 bytes "+Zn(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Qe(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!jl(o)))throw new Error(t+" contains an invalid key ("+o+") "+Zn(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);tb(s,o),Lo(t,a,s),nb(s)}),i&&r)throw new Error(t+' contains ".value" child '+Zn(s)+" in addition to actual children.")}},Fw=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=Wi(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!jl(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(Zy);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&wt(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},zf=function(t,e,n,s){const i=Fs(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Qe(e,(o,a)=>{const l=new Se(o);if(Lo(i,a,De(n,l)),El(l)===".priority"&&!Kf(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),Fw(i,r)},$w=function(t,e,n){if(ko(e))throw new Error(Fs(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Kf(e))throw new Error(Fs(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},qf=function(t,e,n,s){if(!jf(n))throw new Error(Fs(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},Uw=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),qf(t,e,n)},ns=function(t,e){if(ue(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},Ww=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!jl(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!Dw(n))throw new Error(Fs(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bw{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Mo(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!Il(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function Yf(t,e,n){Mo(t,n),Jf(t,s=>Il(s,e))}function It(t,e,n){Mo(t,n),Jf(t,s=>wt(s,e)||wt(e,s))}function Jf(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(Hw(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function Hw(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();wi&&qe("event: "+n.toString()),qs(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vw="repo_interrupt",Gw=25;class jw{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new Bw,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=zr(),this.transactionQueueTree_=new Vl,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function Kw(t,e,n){if(t.stats_=wl(t.repoInfo_),t.forceRestClient_||Iy())t.server_=new Kr(t.repoInfo_,(s,i,r,o)=>{Lu(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>Mu(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Ge(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new un(t.repoInfo_,e,(s,i,r,o)=>{Lu(t,s,i,r,o)},s=>{Mu(t,s)},s=>{zw(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=Ay(t.repoInfo_,()=>new Rb(t.stats_,t.server_)),t.infoData_=new Eb,t.infoSyncTree_=new Ou({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=rr(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Kl(t,"connected",!1),t.serverSyncTree_=new Ou({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);It(t.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function Qf(t){const n=t.infoData_.getNode(new Se(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Do(t){return Rw({timestamp:Qf(t)})}function Lu(t,e,n,s,i){t.dataUpdateCount++;const r=new Se(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=Br(n,c=>We(c));o=Cw(t.serverSyncTree_,r,l,i)}else{const l=We(n);o=Df(t.serverSyncTree_,r,l,i)}else if(s){const l=Br(n,c=>We(c));o=yw(t.serverSyncTree_,r,l)}else{const l=We(n);o=rr(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=Vs(t,r)),It(t.eventQueue_,a,o)}function Mu(t,e){Kl(t,"connected",e),e===!1&&Qw(t)}function zw(t,e){Qe(e,(n,s)=>{Kl(t,n,s)})}function Kl(t,e,n){const s=new Se("/.info/"+e),i=We(n);t.infoData_.updateSnapshot(s,i);const r=rr(t.infoSyncTree_,s,i);It(t.eventQueue_,s,r)}function zl(t){return t.nextWriteId_++}function qw(t,e,n){const s=Ew(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=We(i).withIndex(e._queryParams.getIndex());ja(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=rr(t.serverSyncTree_,e._path,r);else{const a=ji(t.serverSyncTree_,e);o=Df(t.serverSyncTree_,e._path,r,a)}return It(t.eventQueue_,e._path,o),to(t.serverSyncTree_,e,n,null,!0),r},i=>(ar(t,"get for query "+Ge(e)+" failed: "+i),Promise.reject(new Error(i))))}function Yw(t,e,n,s,i){ar(t,"set",{path:e.toString(),value:n,priority:s});const r=Do(t),o=We(n,s),a=Dl(t.serverSyncTree_,e),l=Bf(o,a,r),c=zl(t),d=Mf(t.serverSyncTree_,e,l,c,!0);Mo(t.eventQueue_,d),t.server_.put(e.toString(),o.val(!0),(p,g)=>{const _=p==="ok";_||at("set at "+e+" failed: "+p);const k=Pn(t.serverSyncTree_,c,!_);It(t.eventQueue_,e,k),Bn(t,i,p,g)});const h=Yl(t,e);Vs(t,h),It(t.eventQueue_,h,[])}function Jw(t,e,n,s){ar(t,"update",{path:e.toString(),value:n});let i=!0;const r=Do(t),o={};if(Qe(n,(a,l)=>{i=!1,o[a]=Wf(De(e,a),We(l),t.serverSyncTree_,r)}),i)qe("update() called with empty data.  Don't do anything."),Bn(t,s,"ok",void 0);else{const a=zl(t),l=vw(t.serverSyncTree_,e,o,a);Mo(t.eventQueue_,l),t.server_.merge(e.toString(),n,(c,d)=>{const h=c==="ok";h||at("update at "+e+" failed: "+c);const p=Pn(t.serverSyncTree_,a,!h),g=p.length>0?Vs(t,e):e;It(t.eventQueue_,g,p),Bn(t,s,c,d)}),Qe(n,c=>{const d=Yl(t,De(e,c));Vs(t,d)}),It(t.eventQueue_,e,[])}}function Qw(t){ar(t,"onDisconnectEvents");const e=Do(t),n=zr();Ua(t.onDisconnect_,ve(),(i,r)=>{const o=Wf(i,r,t.serverSyncTree_,e);Ys(n,i,o)});let s=[];Ua(n,ve(),(i,r)=>{s=s.concat(rr(t.serverSyncTree_,i,r));const o=Yl(t,i);Vs(t,o)}),t.onDisconnect_=zr(),It(t.eventQueue_,ve(),s)}function Xw(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&$a(t.onDisconnect_,e),Bn(t,n,s,i)})}function Du(t,e,n,s){const i=We(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&Ys(t.onDisconnect_,e,i),Bn(t,s,r,o)})}function Zw(t,e,n,s,i){const r=We(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&Ys(t.onDisconnect_,e,r),Bn(t,i,o,a)})}function eC(t,e,n,s){if(Wr(n)){qe("onDisconnect().update() called with empty data.  Don't do anything."),Bn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&Qe(n,(o,a)=>{const l=We(a);Ys(t.onDisconnect_,De(e,o),l)}),Bn(t,s,i,r)})}function tC(t,e,n){let s;ue(e._path)===".info"?s=ja(t.infoSyncTree_,e,n):s=ja(t.serverSyncTree_,e,n),Yf(t.eventQueue_,e._path,s)}function Xf(t,e,n){let s;ue(e._path)===".info"?s=to(t.infoSyncTree_,e,n):s=to(t.serverSyncTree_,e,n),Yf(t.eventQueue_,e._path,s)}function nC(t){t.persistentConnection_&&t.persistentConnection_.interrupt(Vw)}function ar(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),qe(n,...e)}function Bn(t,e,n,s){e&&qs(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function Zf(t,e,n){return Dl(t.serverSyncTree_,e,n)||ee.EMPTY_NODE}function ql(t,e=t.transactionQueueTree_){if(e||Fo(t,e),Qs(e)){const n=tp(t,e);M(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&sC(t,or(e),n)}else Vf(e)&&xo(e,n=>{ql(t,n)})}function sC(t,e,n){const s=n.map(c=>c.currentWriteId),i=Zf(t,e,s);let r=i;const o=i.hash();for(let c=0;c<n.length;c++){const d=n[c];M(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const h=ot(e,d.path);r=r.updateChild(h,d.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,c=>{ar(t,"transaction put response",{path:l.toString(),status:c});let d=[];if(c==="ok"){const h=[];for(let p=0;p<n.length;p++)n[p].status=2,d=d.concat(Pn(t.serverSyncTree_,n[p].currentWriteId)),n[p].onComplete&&h.push(()=>n[p].onComplete(null,!0,n[p].currentOutputSnapshotResolved)),n[p].unwatcher();Fo(t,Gl(t.transactionQueueTree_,e)),ql(t,t.transactionQueueTree_),It(t.eventQueue_,e,d);for(let p=0;p<h.length;p++)qs(h[p])}else{if(c==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{at("transaction at "+l.toString()+" failed: "+c);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=c}Vs(t,e)}},o)}function Vs(t,e){const n=ep(t,e),s=or(n),i=tp(t,n);return iC(t,i,s),s}function iC(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=ot(n,l.path);let d=!1,h;if(M(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)d=!0,h=l.abortReason,i=i.concat(Pn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=Gw)d=!0,h="maxretry",i=i.concat(Pn(t.serverSyncTree_,l.currentWriteId,!0));else{const p=Zf(t,l.path,o);l.currentInputSnapshot=p;const g=e[a].update(p.val());if(g!==void 0){Lo("transaction failed: Data returned ",g,l.path);let _=We(g);typeof g=="object"&&g!=null&&qt(g,".priority")||(_=_.updatePriority(p.getPriority()));const x=l.currentWriteId,T=Do(t),L=Bf(_,p,T);l.currentOutputSnapshotRaw=_,l.currentOutputSnapshotResolved=L,l.currentWriteId=zl(t),o.splice(o.indexOf(x),1),i=i.concat(Mf(t.serverSyncTree_,l.path,L,l.currentWriteId,l.applyLocally)),i=i.concat(Pn(t.serverSyncTree_,x,!0))}else d=!0,h="nodata",i=i.concat(Pn(t.serverSyncTree_,l.currentWriteId,!0))}It(t.eventQueue_,n,i),i=[],d&&(e[a].status=2,function(p){setTimeout(p,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}Fo(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)qs(s[a]);ql(t,t.transactionQueueTree_)}function ep(t,e){let n,s=t.transactionQueueTree_;for(n=ue(e);n!==null&&Qs(s)===void 0;)s=Gl(s,n),e=Ae(e),n=ue(e);return s}function tp(t,e){const n=[];return np(t,e,n),n.sort((s,i)=>s.order-i.order),n}function np(t,e,n){const s=Qs(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);xo(e,i=>{np(t,i,n)})}function Fo(t,e){const n=Qs(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,Hf(e,n.length>0?n:void 0)}xo(e,s=>{Fo(t,s)})}function Yl(t,e){const n=or(ep(t,e)),s=Gl(t.transactionQueueTree_,e);return Ow(s,i=>{fa(t,i)}),fa(t,s),Gf(s,i=>{fa(t,i)}),n}function fa(t,e){const n=Qs(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(M(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(M(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Pn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));r===-1?Hf(e,void 0):n.length=r+1,It(t.eventQueue_,or(e),i);for(let o=0;o<s.length;o++)qs(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rC(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function oC(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):at(`Invalid query segment '${n}' in query '${t}'`)}return e}const Fu=function(t,e){const n=aC(t),s=n.namespace;n.domain==="firebase.com"&&gn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&gn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||gy();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new sf(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Se(n.pathString)}},aC=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(a=t.substring(0,c-1),t=t.substring(c+2));let d=t.indexOf("/");d===-1&&(d=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(d,h)),d<h&&(i=rC(t.substring(d,h)));const p=oC(t.substring(Math.min(t.length,h)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const g=e.slice(0,c);if(g.toLowerCase()==="localhost")n="localhost";else if(g.split(".").length<=2)n=g;else{const _=e.indexOf(".");s=e.substring(0,_).toLowerCase(),n=e.substring(_+1),r=s}"ns"in p&&(r=p.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $u="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",lC=function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=$u.charAt(n%64),n=Math.floor(n/64);M(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=$u.charAt(e[i]);return M(o.length===20,"nextPushId: Length should be 20."),o}}();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cC{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Ge(this.snapshot.exportVal())}}class uC{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sp{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return M(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dC{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Gt;return Xw(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){ns("OnDisconnect.remove",this._path);const e=new Gt;return Du(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){ns("OnDisconnect.set",this._path),no("OnDisconnect.set",e,this._path,!1);const n=new Gt;return Du(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){ns("OnDisconnect.setWithPriority",this._path),no("OnDisconnect.setWithPriority",e,this._path,!1),$w("OnDisconnect.setWithPriority",n);const s=new Gt;return Zw(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){ns("OnDisconnect.update",this._path),zf("OnDisconnect.update",e,this._path);const n=new Gt;return eC(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jl{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return de(this._path)?null:El(this._path)}get ref(){return new yn(this._repo,this._path)}get _queryIdentifier(){const e=Cu(this._queryParams),n=yl(e);return n==="{}"?"default":n}get _queryObject(){return Cu(this._queryParams)}isEqual(e){if(e=ct(e),!(e instanceof Jl))return!1;const n=this._repo===e._repo,s=Il(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+Xy(this._path)}}class yn extends Jl{constructor(e,n){super(e,n,new Rl,!1)}get parent(){const e=ff(this._path);return e===null?null:new yn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Ki{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Se(e),s=zi(this.ref,e);return new Ki(this._node.getChild(n),s,Fe)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Ki(i,zi(this.ref,s),Fe)))}hasChild(e){const n=new Se(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function ie(t,e){return t=ct(t),t._checkNotDeleted("ref"),e!==void 0?zi(t._root,e):t._root}function zi(t,e){return t=ct(t),ue(t._path)===null?Uw("child","path",e):qf("child","path",e),new yn(t._repo,De(t._path,e))}function bs(t){return t=ct(t),new dC(t._repo,t._path)}function hC(t,e){t=ct(t),ns("push",t._path),no("push",e,t._path,!0);const n=Qf(t._repo),s=lC(n),i=zi(t,s),r=zi(t,s);let o;return e!=null?o=qi(r,e).then(()=>r):o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function fC(t){return ns("remove",t._path),qi(t,null)}function qi(t,e){t=ct(t),ns("set",t._path),no("set",e,t._path,!1);const n=new Gt;return Yw(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Me(t,e){zf("update",e,t._path);const n=new Gt;return Jw(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function ss(t){t=ct(t);const e=new sp(()=>{}),n=new $o(e);return qw(t._repo,t,n).then(s=>new Ki(s,new yn(t._repo,t._path),t._queryParams.getIndex()))}class $o{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new cC("value",this,new Ki(e.snapshotNode,new yn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new uC(this,e,n):null}matches(e){return e instanceof $o?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function pC(t,e,n,s,i){const r=new sp(n,void 0),o=new $o(r);return tC(t._repo,t,o),()=>Xf(t._repo,t,o)}function ip(t,e,n,s){return pC(t,"value",e)}function gC(t,e,n){Xf(t._repo,t,null)}uw(yn);gw(yn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mC="FIREBASE_DATABASE_EMULATOR_HOST",za={};let _C=!1;function vC(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=tr(r);t.repoInfo_=new sf(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function yC(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||gn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),qe("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=Fu(r,i),a=o.repoInfo,l;typeof process<"u"&&iu&&(l=iu[mC]),l?(r=`http://${l}?ns=${a.namespace}`,o=Fu(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new Ty(t.name,t.options,e);Ww("Invalid Firebase Database URL",o),de(o.path)||gn("Database URL must point to the root of a Firebase Database (not including a child path).");const d=wC(a,t,c,new Sy(t,n));return new CC(d,t)}function bC(t,e){const n=za[e];(!n||n[t.key]!==t)&&gn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),nC(t),delete n[t.key]}function wC(t,e,n,s){let i=za[e.name];i||(i={},za[e.name]=i);let r=i[t.toURLString()];return r&&gn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new jw(t,_C,n,s),i[t.toURLString()]=r,r}class CC{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(Kw(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new yn(this._repo,ve())),this._rootInternal}_delete(){return this._rootInternal!==null&&(bC(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&gn("Cannot call "+e+" on a deleted database.")}}function EC(t=Wh(),e){const n=vl(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=M_("database");s&&IC(n,...s)}return n}function IC(t,e,n,s={}){t=ct(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&ls(s,r.repoInfo_.emulatorOptions))return;gn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&gn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Ir(Ir.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:D_(s.mockUserToken,t.app.options.projectId);o=new Ir(a)}tr(e)&&Dh(e),vC(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SC(t){cy(zs),$s(new cs("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return yC(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),xn(ru,ou,t),xn(ru,ou,"esm2020")}un.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};un.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};SC();function rp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const TC=rp,op=new er("auth","Firebase",rp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const so=new ml("@firebase/auth");function kC(t,...e){so.logLevel<=Te.WARN&&so.warn(`Auth (${zs}): ${t}`,...e)}function Sr(t,...e){so.logLevel<=Te.ERROR&&so.error(`Auth (${zs}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mn(t,...e){throw Ql(t,...e)}function Kt(t,...e){return Ql(t,...e)}function ap(t,e,n){const s={...TC(),[e]:n};return new er("auth","Firebase",s).create(e,{appName:t.name})}function Dn(t){return ap(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Ql(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return op.create(t,...e)}function te(t,e,...n){if(!t)throw Ql(e,...n)}function an(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Sr(e),new Error(e)}function _n(t,e){t||an(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qa(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function RC(){return Uu()==="http:"||Uu()==="https:"}function Uu(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(RC()||$_()||"connection"in navigator)?navigator.onLine:!0}function PC(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lr{constructor(e,n){this.shortDelay=e,this.longDelay=n,_n(n>e,"Short delay should be less than long delay!"),this.isMobile=gl()||Lh()}get(){return AC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xl(t,e){_n(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lp{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;an("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;an("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;an("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OC=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],xC=new lr(3e4,6e4);function Uo(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Xs(t,e,n,s,i={}){return cp(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=Ks({key:t.config.apiKey,...o}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const c={method:e,headers:l,...r};return F_()||(c.referrerPolicy="no-referrer"),t.emulatorConfig&&tr(t.emulatorConfig.host)&&(c.credentials="include"),lp.fetch()(await dp(t,t.config.apiHost,n,a),c)})}async function cp(t,e,n){t._canInitEmulator=!1;const s={...NC,...e};try{const i=new LC(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw mr(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw mr(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw mr(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw mr(t,"user-disabled",o);const d=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw ap(t,d,c);mn(t,d)}}catch(i){if(i instanceof Gn)throw i;mn(t,"network-request-failed",{message:String(i)})}}async function up(t,e,n,s,i={}){const r=await Xs(t,e,n,s,i);return"mfaPendingCredential"in r&&mn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function dp(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?Xl(t.config,i):`${t.config.apiScheme}://${i}`;return OC.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class LC{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Kt(this.auth,"network-request-failed")),xC.get())})}}function mr(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Kt(t,e,s);return i.customData._tokenResponse=n,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function MC(t,e){return Xs(t,"POST","/v1/accounts:delete",e)}async function io(t,e){return Xs(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ti(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function DC(t,e=!1){const n=ct(t),s=await n.getIdToken(e),i=Zl(s);te(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Ti(pa(i.auth_time)),issuedAtTime:Ti(pa(i.iat)),expirationTime:Ti(pa(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function pa(t){return Number(t)*1e3}function Zl(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Sr("JWT malformed, contained fewer than 3 sections"),null;try{const i=Ur(n);return i?JSON.parse(i):(Sr("Failed to decode base64 JWT payload"),null)}catch(i){return Sr("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Wu(t){const e=Zl(t);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yi(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof Gn&&FC(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function FC({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $C{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ya{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ti(this.lastLoginAt),this.creationTime=Ti(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ro(t){var h;const e=t.auth,n=await t.getIdToken(),s=await Yi(t,io(e,{idToken:n}));te(s==null?void 0:s.users.length,e,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const r=(h=i.providerUserInfo)!=null&&h.length?hp(i.providerUserInfo):[],o=WC(t.providerData,r),a=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(o!=null&&o.length),c=a?l:!1,d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new Ya(i.createdAt,i.lastLoginAt),isAnonymous:c};Object.assign(t,d)}async function UC(t){const e=ct(t);await ro(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function WC(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function hp(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BC(t,e){const n=await cp(t,{},async()=>{const s=Ks({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await dp(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&tr(t.emulatorConfig.host)&&(l.credentials="include"),lp.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function HC(t,e){return Xs(t,"POST","/v2/accounts:revokeToken",Uo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ns{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Wu(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){te(e.length!==0,"internal-error");const n=Wu(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await BC(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Ns;return s&&(te(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(te(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(te(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ns,this.toJSON())}_performRefresh(){return an("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wn(t,e){te(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class At{constructor({uid:e,auth:n,stsTokenManager:s,...i}){this.providerId="firebase",this.proactiveRefresh=new $C(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ya(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Yi(this,this.stsTokenManager.getToken(this.auth,e));return te(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return DC(this,e)}reload(){return UC(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new At({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await ro(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Tt(this.auth.app))return Promise.reject(Dn(this.auth));const e=await this.getIdToken();return await Yi(this,MC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const s=n.displayName??void 0,i=n.email??void 0,r=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,c=n.createdAt??void 0,d=n.lastLoginAt??void 0,{uid:h,emailVerified:p,isAnonymous:g,providerData:_,stsTokenManager:k}=n;te(h&&k,e,"internal-error");const x=Ns.fromJSON(this.name,k);te(typeof h=="string",e,"internal-error"),wn(s,e.name),wn(i,e.name),te(typeof p=="boolean",e,"internal-error"),te(typeof g=="boolean",e,"internal-error"),wn(r,e.name),wn(o,e.name),wn(a,e.name),wn(l,e.name),wn(c,e.name),wn(d,e.name);const T=new At({uid:h,auth:e,email:i,emailVerified:p,displayName:s,isAnonymous:g,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:x,createdAt:c,lastLoginAt:d});return _&&Array.isArray(_)&&(T.providerData=_.map(L=>({...L}))),l&&(T._redirectEventId=l),T}static async _fromIdTokenResponse(e,n,s=!1){const i=new Ns;i.updateFromServerResponse(n);const r=new At({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await ro(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];te(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?hp(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(r!=null&&r.length),a=new Ns;a.updateFromIdToken(s);const l=new At({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),c={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new Ya(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,c),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bu=new Map;function ln(t){_n(t instanceof Function,"Expected a class definition");let e=Bu.get(t);return e?(_n(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Bu.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}fp.type="NONE";const Hu=fp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tr(t,e,n){return`firebase:${t}:${e}:${n}`}class Os{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=Tr(this.userKey,i.apiKey,r),this.fullPersistenceKey=Tr("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await io(this.auth,{idToken:e}).catch(()=>{});return n?At._fromGetAccountInfoResponse(this.auth,n,e):null}return At._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Os(ln(Hu),e,s);const i=(await Promise.all(n.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c);let r=i[0]||ln(Hu);const o=Tr(s,e.config.apiKey,e.name);let a=null;for(const c of n)try{const d=await c._get(o);if(d){let h;if(typeof d=="string"){const p=await io(e,{idToken:d}).catch(()=>{});if(!p)break;h=await At._fromGetAccountInfoResponse(e,p,d)}else h=At._fromJSON(e,d);c!==r&&(a=h),r=c;break}}catch{}const l=i.filter(c=>c._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new Os(r,e,s):(r=l[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async c=>{if(c!==r)try{await c._remove(o)}catch{}})),new Os(r,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vu(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(_p(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(pp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(yp(e))return"Blackberry";if(bp(e))return"Webos";if(gp(e))return"Safari";if((e.includes("chrome/")||mp(e))&&!e.includes("edge/"))return"Chrome";if(vp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function pp(t=lt()){return/firefox\//i.test(t)}function gp(t=lt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function mp(t=lt()){return/crios\//i.test(t)}function _p(t=lt()){return/iemobile/i.test(t)}function vp(t=lt()){return/android/i.test(t)}function yp(t=lt()){return/blackberry/i.test(t)}function bp(t=lt()){return/webos/i.test(t)}function ec(t=lt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function VC(t=lt()){var e;return ec(t)&&!!((e=window.navigator)!=null&&e.standalone)}function GC(){return U_()&&document.documentMode===10}function wp(t=lt()){return ec(t)||vp(t)||bp(t)||yp(t)||/windows phone/i.test(t)||_p(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cp(t,e=[]){let n;switch(t){case"Browser":n=Vu(lt());break;case"Worker":n=`${Vu(lt())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${zs}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jC{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function KC(t,e={}){return Xs(t,"GET","/v2/passwordPolicy",Uo(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zC=6;class qC{constructor(e){var s;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??zC,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YC{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Gu(this),this.idTokenSubscription=new Gu(this),this.beforeStateQueue=new jC(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=op,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=ln(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Os.create(this,e),(s=this._resolvePersistenceManagerAvailable)==null||s.call(this),!this._deleted)){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await io(this,{idToken:e}),s=await At._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var r;if(Tt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let s=n,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(r=this.redirectUser)==null?void 0:r._redirectEventId,a=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await ro(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=PC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Tt(this.app))return Promise.reject(Dn(this));const n=e?ct(e):null;return n&&te(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Tt(this.app)?Promise.reject(Dn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Tt(this.app)?Promise.reject(Dn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ln(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await KC(this),n=new qC(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new er("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await HC(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&ln(e)||this._popupRedirectResolver;te(n,this,"argument-error"),this.redirectPersistenceManager=await Os.create(this,[ln(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Cp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var n;if(Tt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&kC(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Wo(t){return ct(t)}class Gu{constructor(e){this.auth=e,this.observer=null,this.addObserver=Y_(n=>this.observer=n)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let tc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function JC(t){tc=t}function QC(t){return tc.loadJS(t)}function XC(){return tc.gapiScript}function ZC(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eE(t,e){const n=vl(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(ls(r,e??{}))return i;mn(i,"already-initialized")}return n.initialize({options:e})}function tE(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(ln);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function nE(t,e,n){const s=Wo(t);te(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=Ep(e),{host:o,port:a}=sE(e),l=a===null?"":`:${a}`,c={url:`${r}//${o}${l}/`},d=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){te(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),te(ls(c,s.config.emulator)&&ls(d,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=c,s.emulatorConfig=d,s.settings.appVerificationDisabledForTesting=!0,tr(o)?Dh(`${r}//${o}${l}`):iE()}function Ep(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function sE(t){const e=Ep(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:ju(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:ju(o)}}}function ju(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function iE(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ip{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return an("not implemented")}_getIdTokenResponse(e){return an("not implemented")}_linkToIdToken(e,n){return an("not implemented")}_getReauthenticationResolver(e){return an("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xs(t,e){return up(t,"POST","/v1/accounts:signInWithIdp",Uo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rE="http://localhost";class fs extends Ip{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new fs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):mn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i,...r}=n;if(!s||!i)return null;const o=new fs(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return xs(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,xs(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,xs(e,n)}buildRequest(){const e={requestUri:rE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Ks(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cr extends Sp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn extends cr{constructor(){super("facebook.com")}static credential(e){return fs._fromParams({providerId:Tn.PROVIDER_ID,signInMethod:Tn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Tn.credentialFromTaggedObject(e)}static credentialFromError(e){return Tn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Tn.credential(e.oauthAccessToken)}catch{return null}}}Tn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Tn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn extends cr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return fs._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return kn.credential(n,s)}catch{return null}}}kn.GOOGLE_SIGN_IN_METHOD="google.com";kn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rn extends cr{constructor(){super("github.com")}static credential(e){return fs._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Rn.credential(e.oauthAccessToken)}catch{return null}}}Rn.GITHUB_SIGN_IN_METHOD="github.com";Rn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class An extends cr{constructor(){super("twitter.com")}static credential(e,n){return fs._fromParams({providerId:An.PROVIDER_ID,signInMethod:An.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return An.credentialFromTaggedObject(e)}static credentialFromError(e){return An.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return An.credential(n,s)}catch{return null}}}An.TWITTER_SIGN_IN_METHOD="twitter.com";An.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oE(t,e){return up(t,"POST","/v1/accounts:signUp",Uo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await At._fromIdTokenResponse(e,s,i),o=Ku(s);return new Hn({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=Ku(s);return new Hn({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function Ku(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aE(t){var i;if(Tt(t.app))return Promise.reject(Dn(t));const e=Wo(t);if(await e._initializationPromise,(i=e.currentUser)!=null&&i.isAnonymous)return new Hn({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await oE(e,{returnSecureToken:!0}),s=await Hn._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(s.user),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oo extends Gn{constructor(e,n,s,i){super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,oo.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new oo(e,n,s,i)}}function Tp(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?oo._fromErrorAndOperation(t,r,e,s):r})}async function lE(t,e,n=!1){const s=await Yi(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Hn._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cE(t,e,n=!1){const{auth:s}=t;if(Tt(s.app))return Promise.reject(Dn(s));const i="reauthenticate";try{const r=await Yi(t,Tp(s,i,e,t),n);te(r.idToken,s,"internal-error");const o=Zl(r.idToken);te(o,s,"internal-error");const{sub:a}=o;return te(t.uid===a,s,"user-mismatch"),Hn._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&mn(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uE(t,e,n=!1){if(Tt(t.app))return Promise.reject(Dn(t));const s="signIn",i=await Tp(t,s,e),r=await Hn._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}function dE(t,e,n,s){return ct(t).onIdTokenChanged(e,n,s)}function hE(t,e,n){return ct(t).beforeAuthStateChanged(e,n)}function fE(t,e,n,s){return ct(t).onAuthStateChanged(e,n,s)}const ao="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kp{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(ao,"1"),this.storage.removeItem(ao),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pE=1e3,gE=10;class Rp extends kp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=wp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);GC()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,gE):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},pE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Rp.type="LOCAL";const mE=Rp;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ap extends kp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Ap.type="SESSION";const Pp=Ap;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _E(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new Bo(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await _E(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Bo.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nc(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=nc("",20);i.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const p=h;if(p.data.eventId===c)switch(p.data.status){case"ack":clearTimeout(d),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(p.data.response);break;default:clearTimeout(d),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zt(){return window}function yE(t){zt().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Np(){return typeof zt().WorkerGlobalScope<"u"&&typeof zt().importScripts=="function"}async function bE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function wE(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function CE(){return Np()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Op="firebaseLocalStorageDb",EE=1,lo="firebaseLocalStorage",xp="fbase_key";class ur{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Ho(t,e){return t.transaction([lo],e?"readwrite":"readonly").objectStore(lo)}function IE(){const t=indexedDB.deleteDatabase(Op);return new ur(t).toPromise()}function Ja(){const t=indexedDB.open(Op,EE);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(lo,{keyPath:xp})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(lo)?e(s):(s.close(),await IE(),e(await Ja()))})})}async function zu(t,e,n){const s=Ho(t,!0).put({[xp]:e,value:n});return new ur(s).toPromise()}async function SE(t,e){const n=Ho(t,!1).get(e),s=await new ur(n).toPromise();return s===void 0?null:s.value}function qu(t,e){const n=Ho(t,!0).delete(e);return new ur(n).toPromise()}const TE=800,kE=3;class Lp{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ja(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>kE)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Np()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Bo._getInstance(CE()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,s;if(this.activeServiceWorker=await bE(),!this.activeServiceWorker)return;this.sender=new vE(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||wE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ja();return await zu(e,ao,"1"),await qu(e,ao),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>zu(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>SE(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>qu(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=Ho(i,!1).getAll();return new ur(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),TE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Lp.type="LOCAL";const RE=Lp;new lr(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AE(t,e){return e?ln(e):(te(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sc extends Ip{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return xs(e,this._buildIdpRequest())}_linkToIdToken(e,n){return xs(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return xs(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function PE(t){return uE(t.auth,new sc(t),t.bypassAuthState)}function NE(t){const{auth:e,user:n}=t;return te(n,e,"internal-error"),cE(n,new sc(t),t.bypassAuthState)}async function OE(t){const{auth:e,user:n}=t;return te(n,e,"internal-error"),lE(n,new sc(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mp{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return PE;case"linkViaPopup":case"linkViaRedirect":return OE;case"reauthViaPopup":case"reauthViaRedirect":return NE;default:mn(this.auth,"internal-error")}}resolve(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xE=new lr(2e3,1e4);class Ss extends Mp{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,Ss.currentPopupAction&&Ss.currentPopupAction.cancel(),Ss.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){_n(this.filter.length===1,"Popup operations only handle one event");const e=nc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Kt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Kt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ss.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if((s=(n=this.authWindow)==null?void 0:n.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Kt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,xE.get())};e()}}Ss.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LE="pendingRedirect",kr=new Map;class ME extends Mp{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=kr.get(this.auth._key());if(!e){try{const s=await DE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}kr.set(this.auth._key(),e)}return this.bypassAuthState||kr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function DE(t,e){const n=UE(e),s=$E(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function FE(t,e){kr.set(t._key(),e)}function $E(t){return ln(t._redirectPersistence)}function UE(t){return Tr(LE,t.config.apiKey,t.name)}async function WE(t,e,n=!1){if(Tt(t.app))return Promise.reject(Dn(t));const s=Wo(t),i=AE(s,e),o=await new ME(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BE=10*60*1e3;class HE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!VE(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Dp(e)){const i=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";n.onError(Kt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=BE&&this.cachedEventUids.clear(),this.cachedEventUids.has(Yu(e))}saveEventToCache(e){this.cachedEventUids.add(Yu(e)),this.lastProcessedEventTime=Date.now()}}function Yu(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Dp({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function VE(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Dp(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GE(t,e={}){return Xs(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,KE=/^https?/;async function zE(t){if(t.config.emulator)return;const{authorizedDomains:e}=await GE(t);for(const n of e)try{if(qE(n))return}catch{}mn(t,"unauthorized-domain")}function qE(t){const e=qa(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!KE.test(n))return!1;if(jE.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YE=new lr(3e4,6e4);function Ju(){const t=zt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function JE(t){return new Promise((e,n)=>{var i,r,o;function s(){Ju(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ju(),n(Kt(t,"network-request-failed"))},timeout:YE.get()})}if((r=(i=zt().gapi)==null?void 0:i.iframes)!=null&&r.Iframe)e(gapi.iframes.getContext());else if((o=zt().gapi)!=null&&o.load)s();else{const a=ZC("iframefcb");return zt()[a]=()=>{gapi.load?s():n(Kt(t,"network-request-failed"))},QC(`${XC()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Rr=null,e})}let Rr=null;function QE(t){return Rr=Rr||JE(t),Rr}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XE=new lr(5e3,15e3),ZE="__/auth/iframe",eI="emulator/auth/iframe",tI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},nI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function sI(t){const e=t.config;te(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Xl(e,eI):`https://${t.config.authDomain}/${ZE}`,s={apiKey:e.apiKey,appName:t.name,v:zs},i=nI.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${Ks(s).slice(1)}`}async function iI(t){const e=await QE(t),n=zt().gapi;return te(n,t,"internal-error"),e.open({where:document.body,url:sI(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:tI,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Kt(t,"network-request-failed"),a=zt().setTimeout(()=>{r(o)},XE.get());function l(){zt().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},oI=500,aI=600,lI="_blank",cI="http://localhost";class Qu{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function uI(t,e,n,s=oI,i=aI){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l={...rI,width:s.toString(),height:i.toString(),top:r,left:o},c=lt().toLowerCase();n&&(a=mp(c)?lI:n),pp(c)&&(e=e||cI,l.scrollbars="yes");const d=Object.entries(l).reduce((p,[g,_])=>`${p}${g}=${_},`,"");if(VC(c)&&a!=="_self")return dI(e||"",a),new Qu(null);const h=window.open(e||"",a,d);te(h,t,"popup-blocked");try{h.focus()}catch{}return new Qu(h)}function dI(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hI="__/auth/handler",fI="emulator/auth/handler",pI=encodeURIComponent("fac");async function Xu(t,e,n,s,i,r){te(t.config.authDomain,t,"auth-domain-config-required"),te(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:zs,eventId:i};if(e instanceof Sp){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Wr(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,h]of Object.entries({}))o[d]=h}if(e instanceof cr){const d=e.getScopes().filter(h=>h!=="");d.length>0&&(o.scopes=d.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const d of Object.keys(a))a[d]===void 0&&delete a[d];const l=await t._getAppCheckToken(),c=l?`#${pI}=${encodeURIComponent(l)}`:"";return`${gI(t)}?${Ks(a).slice(1)}${c}`}function gI({config:t}){return t.emulator?Xl(t,fI):`https://${t.authDomain}/${hI}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ga="webStorageSupport";class mI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Pp,this._completeRedirectFn=WE,this._overrideRedirectResult=FE}async _openPopup(e,n,s,i){var o;_n((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await Xu(e,n,s,qa(),i);return uI(e,r,nc())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await Xu(e,n,s,qa(),i);return yE(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(_n(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await iI(e),s=new HE(e);return n.register("authEvent",i=>(te(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(ga,{type:ga},i=>{var o;const r=(o=i==null?void 0:i[0])==null?void 0:o[ga];r!==void 0&&n(!!r),mn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=zE(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return wp()||gp()||ec()}}const _I=mI;var Zu="@firebase/auth",ed="1.13.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yI(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function bI(t){$s(new cs("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;te(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Cp(t)},c=new YC(s,i,r,l);return tE(c,n),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),$s(new cs("auth-internal",e=>{const n=Wo(e.getProvider("auth").getImmediate());return(s=>new vI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),xn(Zu,ed,yI(t)),xn(Zu,ed,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wI=5*60,CI=xh("authIdTokenMaxAge")||wI;let td=null;const EI=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>CI)return;const i=n==null?void 0:n.token;td!==i&&(td=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function II(t=Wh()){const e=vl(t,"auth");if(e.isInitialized())return e.getImmediate();const n=eE(t,{popupRedirectResolver:_I,persistence:[RE,mE,Pp]}),s=xh("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=EI(r.toString());hE(n,o,()=>o(n.currentUser)),dE(n,a=>o(a))}}const i=Nh("auth");return i&&nE(n,`http://${i}`),n}function SI(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}JC({loadJS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=Kt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",SI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});bI("Browser");const TI={apiKey:"AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs",authDomain:"guessmynum.firebaseapp.com",databaseURL:"https://guessmynum-default-rtdb.firebaseio.com",projectId:"guessmynum",storageBucket:"guessmynum.firebasestorage.app",messagingSenderId:"738422329905",appId:"1:738422329905:web:ba1ca8b849ec4c9b6ebb10"},Fp=Uh(TI),re=EC(Fp),nd=II(Fp),ki=new Promise(t=>{let e=!1;const n=i=>{e||(e=!0,s(),t(i))},s=fE(nd,i=>i&&n(i),i=>{console.warn("[cineguess] auth state error:",(i==null?void 0:i.code)||i),n(null)});aE(nd).catch(i=>{console.warn("[cineguess] anonymous sign-in failed:",(i==null?void 0:i.code)||i),n(null)})});function Ri(t,e="Something went wrong. Try again."){const n=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.message)||""}`;return/permission[_ ]denied/i.test(n)?"Server refused the request — the game database is locked down. Try again later.":/network|unavailable|offline|timeout/i.test(n)?"Network problem reaching the game server. Check your connection.":(t==null?void 0:t.message)||e}const vt=6,yt=150,kI=2,sd=1400;let _r=null,Yn=null;function RI(){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return Array.from({length:6},()=>t[Math.floor(Math.random()*t.length)]).join("")}function Cn(t){try{localStorage.setItem("cg_session",JSON.stringify(t))}catch{}}function vr(){try{localStorage.removeItem("cg_session")}catch{}}function AI(){try{return JSON.parse(localStorage.getItem("cg_session")||"null")}catch{return null}}function PI(t){try{localStorage.setItem("cg_local",JSON.stringify(t))}catch{}}function ws(){try{localStorage.removeItem("cg_local")}catch{}}function NI(){try{const t=localStorage.getItem("cg_local");if(!t)return null;const e=JSON.parse(t);return e!=null&&e.mode&&e.mode!=="online"&&e.movieWord?e:null}catch{return null}}function OI(){var t;try{const e=localStorage.getItem("cg_session");return!!(e&&((t=JSON.parse(e))!=null&&t.roomCode))}catch{return!1}}const ms=Sh("game",{state:()=>{const t=NI(),e=!t&&OI();return{screen:t?"game":e?"loading":"home",setupVersion:0,mode:(t==null?void 0:t.mode)??null,botSubMode:(t==null?void 0:t.botSubMode)??null,selectedLanguage:(t==null?void 0:t.selectedLanguage)??null,movieWord:(t==null?void 0:t.movieWord)??"",hint:(t==null?void 0:t.hint)??"",guessedLetters:(t==null?void 0:t.guessedLetters)??[],lives:(t==null?void 0:t.lives)??vt,round:(t==null?void 0:t.round)??1,setterPlayer:(t==null?void 0:t.setterPlayer)??1,scores:(t==null?void 0:t.scores)??{p1:0,p2:0},winner:null,isFinalResult:!1,isBotGuessing:!1,lastBotGuess:"",lastBotGuessCorrect:!1,timer:(t==null?void 0:t.timer)??yt,timerActive:!1,revealUsed:(t==null?void 0:t.revealUsed)??!1,onlineRole:null,roomCode:"",isCreator:!1,opponentConnected:!1,movieLocked:!1,opponentPresent:!1,pendingOnlineStep:null}},getters:{setterName:t=>t.mode==="online"?t.onlineRole==="setter"?"You":"Friend":t.mode==="bot"?t.botSubMode==="player-guesses"?"Bot 🤖":"You":`Player ${t.setterPlayer}`,guesserName:t=>t.mode==="online"?t.onlineRole==="guesser"?"You 🎮":"Friend 🎮":t.mode==="bot"?t.botSubMode==="player-guesses"?"You 🎮":"Bot 🤖":`Player ${t.setterPlayer===1?2:1}`,guesserPlayer:t=>t.mode==="passplay"?t.setterPlayer===1?2:1:null,displayWord:t=>t.movieWord.split("").map(e=>{if(e===" ")return{char:" ",type:"space",shown:!0};if(!/[a-zA-Z]/.test(e))return{char:e,type:"special",shown:!0};const n=t.guessedLetters.includes(e.toLowerCase());return{char:e.toUpperCase(),type:"letter",shown:n}}),isGameWon:t=>{if(!t.movieWord)return!1;const e=t.movieWord.split("").filter(n=>/[a-zA-Z]/.test(n));return e.length?e.every(n=>t.guessedLetters.includes(n.toLowerCase())):!1},isGameLost:t=>t.lives<=0,isGameOver(){return this.isGameWon||this.isGameLost},wrongGuesses:t=>t.guessedLetters.filter(e=>!t.movieWord.toLowerCase().includes(e)),correctGuesses:t=>t.guessedLetters.filter(e=>t.movieWord.toLowerCase().includes(e)),letterStatus:t=>e=>(e=e.toLowerCase(),t.guessedLetters.includes(e)?t.movieWord.toLowerCase().includes(e)?"correct":"wrong":"idle"),heartsArray:t=>Array(vt).fill(null).map((e,n)=>n<t.lives),timerPercent:t=>t.timer/yt*100,playerIsGuessing:t=>t.mode==="online"?t.onlineRole==="guesser":t.mode!=="bot"||t.botSubMode==="player-guesses",languageLabel:t=>{const e={english:"English",hindi:"Hindi",telugu:"Telugu",tamil:"Tamil",kannada:"Kannada",malayalam:"Malayalam"};return t.selectedLanguage?e[t.selectedLanguage]:""},hintRevealed:t=>{if(!t.hint||!t.movieWord)return!1;const e=[...new Set(t.movieWord.toLowerCase().split("").filter(n=>/[a-z]/.test(n)))].length;return e>0&&t.correctGuesses.length>=Math.ceil(e*.5)}},actions:{selectMode(t){this.mode=t,this.botSubMode=null,this.selectedLanguage=null,this.round=1,this.setterPlayer=1,this.scores={p1:0,p2:0},this.setupVersion++,this.screen="setup"},selectBotMode(t){this.mode="bot",this.botSubMode=t,this.selectedLanguage=null,this.movieWord="",this.hint="",this.round=1,this.scores={p1:0,p2:0},this.setupVersion++,this.screen="setup"},pickBotMovie(){const t=this.selectedLanguage&&Th[this.selectedLanguage]||S_;this.movieWord=t[Math.floor(Math.random()*t.length)]},lockInMovie(t,e=""){this.movieWord=t.trim(),this.hint=e.trim()},startGame(){this.guessedLetters=[],this.lives=vt,this.winner=null,this.lastBotGuess="",this.lastBotGuessCorrect=!1,this.timer=yt,this.timerActive=this.playerIsGuessing,this.revealUsed=!1,this.screen="game",this.mode!=="online"&&this._saveLocal(),this.mode==="bot"&&this.botSubMode==="bot-guesses"&&this._startBot()},_saveLocal(){this.mode!=="online"&&PI({mode:this.mode,botSubMode:this.botSubMode,selectedLanguage:this.selectedLanguage,movieWord:this.movieWord,hint:this.hint,guessedLetters:this.guessedLetters,lives:this.lives,timer:this.timer,round:this.round,setterPlayer:this.setterPlayer,scores:{...this.scores},revealUsed:this.revealUsed})},guess(t){if(this.mode==="online")return this._guessOnline(t);const e=t.toLowerCase();if(this.guessedLetters.includes(e)||this.isGameOver)return;this.guessedLetters.push(e);const n=this.movieWord.toLowerCase().includes(e);return n||this.lives--,this.timer=yt,this._saveLocal(),this._checkEnd(),n},revealLetter(){if(this.revealUsed||this.lives<=1||this.isGameOver)return;const t=[...new Set(this.movieWord.toLowerCase().split("").filter(n=>/[a-z]/.test(n)))].filter(n=>!this.guessedLetters.includes(n));if(!t.length)return;const e=t[Math.floor(Math.random()*t.length)];this.revealUsed=!0,this.lives--,this.mode==="online"?this._guessOnlineReveal(e):(this.guessedLetters=[...this.guessedLetters,e],this.timer=yt,this._saveLocal(),this._checkEnd())},timerExpired(){if(!this.isGameOver){if(this.mode==="online"&&this.onlineRole==="guesser"){const t=this.lives-1;this.lives=t,this.timer=yt;const e={lives:t};t<=0&&(this.winner="setter",this.timerActive=!1,e.winner="setter",e.status="result"),Me(ie(re,`rooms/${this.roomCode}`),e);return}this.lives--,this.timer=yt,this._saveLocal(),this._checkEnd()}},_checkEnd(){this.isGameWon?(ws(),this._stopBot(),this.timerActive=!1,this.winner="guesser",this.mode==="passplay"&&((this.setterPlayer===1?2:1)===1?this.scores.p1++:this.scores.p2++),setTimeout(()=>{this.screen="result"},700)):this.isGameLost&&(ws(),this._stopBot(),this.timerActive=!1,this.winner="setter",this.mode==="passplay"&&(this.setterPlayer===1?this.scores.p1++:this.scores.p2++),setTimeout(()=>{this.screen="result"},700))},_startBot(){this.isBotGuessing=!0;const t="abcdefghijklmnopqrstuvwxyz".split(""),e=()=>{if(!this.isBotGuessing||this.isGameOver)return;const n=t.filter(i=>!this.guessedLetters.includes(i));if(!n.length)return;const s=n[Math.floor(Math.random()*n.length)];this.lastBotGuess=s.toUpperCase(),this.lastBotGuessCorrect=this.movieWord.toLowerCase().includes(s),this.guess(s),this.isGameOver||(_r=setTimeout(e,sd))};_r=setTimeout(e,sd+200)},_stopBot(){this.isBotGuessing=!1,clearTimeout(_r),_r=null},playAgain(){if(ws(),this._stopBot(),this.mode==="online"){const t=this.roomCode;Me(ie(re,`rooms/${t}`),{status:"joined",creatorRole:null,movieWord:"",hint:"",guessedLetters:"",lives:vt,winner:null}),this.onlineRole=null,this.movieWord="",this.hint="",this.guessedLetters=[],this.lives=vt,this.winner=null,this.movieLocked=!1,Cn({roomCode:t,isCreator:this.isCreator,onlineRole:null}),this.pendingOnlineStep=this.isCreator?"role-select":"join-waiting",this.screen="online";return}this.mode==="passplay"?this.round<kI?(this.round++,this.setterPlayer=this.setterPlayer===1?2:1,this.hint="",this.setupVersion++,this.screen="setup"):this.isFinalResult=!0:(this.selectedLanguage=null,this.hint="",this.setupVersion++,this.screen="setup")},goOnline(){this.mode="online",this.screen="online"},goGroup(){this.screen="group"},async createRoom(){await ki;let t,e;try{do t=RI(),e=await ss(ie(re,`rooms/${t}`));while(e.exists())}catch(n){throw new Error(Ri(n,"Failed to create room."))}await qi(ie(re,`rooms/${t}`),{status:"waiting",creatorRole:null,language:null,movieWord:"",hint:"",guessedLetters:"",lives:vt,winner:null,creatorPresent:!0,joinerPresent:!1,createdAt:Date.now()}),bs(ie(re,`rooms/${t}/creatorPresent`)).set(!1),this.mode="online",this.isCreator=!0,this.roomCode=t,this.opponentConnected=!1,this.movieLocked=!1,Cn({roomCode:t,isCreator:!0,onlineRole:null}),this._subscribeOnline(t)},async joinRoom(t){await ki;const e=t.toUpperCase();let n;try{n=await ss(ie(re,`rooms/${e}`))}catch(i){throw new Error(Ri(i,"Failed to join room."))}if(!n.exists())throw new Error("Room not found");if(n.val().status!=="waiting")throw new Error("Room is not available");await Me(ie(re,`rooms/${e}`),{status:"joined",joinerPresent:!0}),bs(ie(re,`rooms/${e}/joinerPresent`)).set(!1),this.mode="online",this.isCreator=!1,this.roomCode=e,Cn({roomCode:e,isCreator:!1,onlineRole:null}),this._subscribeOnline(e)},async chooseRoles(t){const e=t?"guesser":"setter";await Me(ie(re,`rooms/${this.roomCode}`),{status:"roles_set",creatorRole:e}),this.onlineRole=e,Cn({roomCode:this.roomCode,isCreator:this.isCreator,onlineRole:e})},async lockOnlineMovie(t,e,n=""){await Me(ie(re,`rooms/${this.roomCode}`),{status:"movie_ready",language:t,movieWord:e.trim(),hint:n.trim()}),this.selectedLanguage=t,this.movieWord=e.trim(),this.hint=n.trim(),this.movieLocked=!0,Cn({roomCode:this.roomCode,isCreator:this.isCreator,onlineRole:this.onlineRole,movieWord:e.trim(),selectedLanguage:t,hint:n.trim()})},async startOnlineGame(){await Me(ie(re,`rooms/${this.roomCode}`),{status:"game",guessedLetters:"",lives:vt,winner:null})},async _guessOnline(t){const e=t.toLowerCase();if(this.guessedLetters.includes(e)||this.isGameOver)return!1;const n=[...this.guessedLetters,e],s=this.movieWord.toLowerCase().includes(e),i=s?this.lives:this.lives-1;this.guessedLetters=n,this.lives=i,this.timer=yt;const o=this.movieWord.split("").filter(c=>/[a-zA-Z]/.test(c)).every(c=>n.includes(c.toLowerCase())),a=i<=0,l={guessedLetters:n.join(","),lives:i};return(o||a)&&(this.winner=o?"guesser":"setter",this.timerActive=!1,l.winner=this.winner,l.status="result"),await Me(ie(re,`rooms/${this.roomCode}`),l),s},async _guessOnlineReveal(t){const e=[...this.guessedLetters,t],n=this.lives;this.guessedLetters=e,this.timer=yt;const i=this.movieWord.split("").filter(o=>/[a-zA-Z]/.test(o)).every(o=>e.includes(o.toLowerCase())),r={guessedLetters:e.join(","),lives:n};i&&(this.winner="guesser",this.timerActive=!1,r.winner="guesser",r.status="result"),await Me(ie(re,`rooms/${this.roomCode}`),r),i&&setTimeout(()=>{this.screen="result"},700)},_subscribeOnline(t){Yn&&(Yn(),Yn=null),Yn=ip(ie(re,`rooms/${t}`),e=>{if(!e.exists()){!this.isCreator&&this.screen!=="online"&&(this.leaveRoom(),this.screen="online");return}const n=e.val(),s=this.isCreator?"joinerPresent":"creatorPresent";if(n[s]!==void 0&&(this.opponentPresent=!!n[s]),n.status==="joined"&&this.isCreator&&(this.opponentConnected=!0),["roles_set","movie_ready","game","result"].includes(n.status)&&n.creatorRole&&!this.onlineRole&&(this.onlineRole=this.isCreator?n.creatorRole:n.creatorRole==="guesser"?"setter":"guesser",Cn({roomCode:this.roomCode,isCreator:this.isCreator,onlineRole:this.onlineRole})),["movie_ready","game","result"].includes(n.status)&&(n.language&&(this.selectedLanguage=n.language),n.movieWord&&(this.movieWord=n.movieWord),n.hint!==void 0&&(this.hint=n.hint||""),this.movieLocked=!0),this.screen==="loading"){if(n.status==="result")vr(),this.screen="home";else if(n.status==="game"){n.movieWord&&(this.movieWord=n.movieWord);const r=n.guessedLetters?n.guessedLetters.split(",").filter(Boolean):[];this.guessedLetters=r,this.lives=n.lives??vt,this.winner=null,this.timer=yt,this.timerActive=this.onlineRole==="guesser",this.revealUsed=!1,this.screen="game"}else n.status==="joined"?(this.isCreator?this.pendingOnlineStep=n.joinerPresent?"role-select":"create-waiting":this.pendingOnlineStep="join-waiting",this.screen="online"):this.screen="online";return}if(n.status==="game"&&this.screen!=="game"&&(this.guessedLetters=[],this.lives=vt,this.winner=null,this.timer=yt,this.timerActive=this.onlineRole==="guesser",this.revealUsed=!1,this.screen="game"),n.status==="game"||n.status==="result"){const r=n.guessedLetters?n.guessedLetters.split(",").filter(Boolean):[];r.join(",")!==this.guessedLetters.join(",")&&(this.guessedLetters=r),n.lives!==this.lives&&(this.lives=n.lives),n.winner&&!this.winner&&(this.winner=n.winner),n.hint!==void 0&&!this.hint&&(this.hint=n.hint||"")}n.status==="result"&&this.screen==="game"&&(this.timerActive=!1,n.winner&&(this.winner=n.winner),setTimeout(()=>{this.screen="result"},700))})},leaveRoom(){Yn&&(Yn(),Yn=null),this.roomCode&&(this.isCreator?fC(ie(re,`rooms/${this.roomCode}`)):Me(ie(re,`rooms/${this.roomCode}`),{joinerPresent:!1})),vr(),this.roomCode="",this.onlineRole=null,this.isCreator=!1,this.opponentConnected=!1,this.movieLocked=!1,this.opponentPresent=!1},async rejoinRoom(t,e,n){const s=await ss(ie(re,`rooms/${t}`));if(!s.exists())throw new Error("Room not found");const i=s.val();if(i.status==="result")throw new Error("Game already ended");return this.mode="online",this.isCreator=e,this.roomCode=t,this.onlineRole=n||null,this.movieLocked=!1,this.opponentConnected=!1,this.movieWord="",this.guessedLetters=[],this.lives=vt,e?(Me(ie(re,`rooms/${t}`),{creatorPresent:!0}),bs(ie(re,`rooms/${t}/creatorPresent`)).set(!1)):(Me(ie(re,`rooms/${t}`),{joinerPresent:!0}),bs(ie(re,`rooms/${t}/joinerPresent`)).set(!1)),Cn({roomCode:t,isCreator:e,onlineRole:n}),this._subscribeOnline(t),i.status},async resumeSession(){if(this.mode&&this.mode!=="online"&&this.movieWord)return this.isGameWon||this.isGameLost?(ws(),this.screen="home",this.mode=null,this.movieWord="",this.guessedLetters=[],this.lives=vt,!1):(this.timerActive=this.playerIsGuessing,this.mode==="bot"&&this.botSubMode==="bot-guesses"&&this._startBot(),!0);if(this.screen!=="loading")return!1;const t=AI();if(!(t!=null&&t.roomCode))return this.screen="home",!1;await ki;try{const e=await ss(ie(re,`rooms/${t.roomCode}`));if(!e.exists())return vr(),this.screen="home",!1;const n=e.val();return["joined","roles_set","movie_ready","game"].includes(n.status)?(this.mode="online",this.isCreator=t.isCreator,this.roomCode=t.roomCode,t.isCreator?(Me(ie(re,`rooms/${t.roomCode}`),{creatorPresent:!0}),bs(ie(re,`rooms/${t.roomCode}/creatorPresent`)).set(!1)):(Me(ie(re,`rooms/${t.roomCode}`),{joinerPresent:!0}),bs(ie(re,`rooms/${t.roomCode}/joinerPresent`)).set(!1)),t.onlineRole?this.onlineRole=t.onlineRole:n.creatorRole&&(this.onlineRole=t.isCreator?n.creatorRole:n.creatorRole==="guesser"?"setter":"guesser",Cn({roomCode:t.roomCode,isCreator:t.isCreator,onlineRole:this.onlineRole})),this._subscribeOnline(t.roomCode),!0):(vr(),this.screen="home",!1)}catch{return this.screen="home",!1}},playAgainFresh(){ws(),this._stopBot(),this.round=1,this.setterPlayer=1,this.selectedLanguage=null,this.hint="",this.setupVersion++,this.screen="setup",setTimeout(()=>{this.scores={p1:0,p2:0},this.isFinalResult=!1},300)},goHome(){ws(),this._stopBot(),this.leaveRoom(),this.screen="home",this.mode=null,this.botSubMode=null,this.selectedLanguage=null,this.movieWord="",this.hint="",this.guessedLetters=[],this.lives=vt,this.round=1,this.setterPlayer=1,this.scores={p1:0,p2:0},this.winner=null,this.isFinalResult=!1,this.isBotGuessing=!1,this.lastBotGuess="",this.timer=yt,this.timerActive=!1,this.revealUsed=!1,this.onlineRole=null,this.roomCode="",this.opponentConnected=!1,this.opponentPresent=!1,this.pendingOnlineStep=null}}});let Jn=null;function xI(){if(!Jn)try{Jn=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return(Jn==null?void 0:Jn.state)==="suspended"&&Jn.resume(),Jn}function Ct(t,e,n,s=.22,i=0){const r=xI();if(!r)return;const o=r.currentTime,a=r.createOscillator(),l=r.createGain();a.connect(l),l.connect(r.destination),a.type=e,a.frequency.setValueAtTime(t,o+i),l.gain.setValueAtTime(s,o+i),l.gain.exponentialRampToValueAtTime(1e-4,o+i+n),a.start(o+i),a.stop(o+i+n+.05)}const Ji=K(!1);function id(){Ji.value=!Ji.value}function Zs(t){Ji.value||t()}function LI(){Zs(()=>{Ct(523.25,"sine",.14,.22,0),Ct(659.25,"sine",.14,.22,.07),Ct(783.99,"sine",.18,.22,.14)})}function MI(){Zs(()=>{Ct(200,"sawtooth",.1,.28,0),Ct(155,"sawtooth",.15,.22,.09)})}function DI(){Zs(()=>{[523,659,784,1047].forEach((e,n)=>Ct(e,"sine",.3,.26,n*.1)),Ct(1047,"sine",.7,.32,.45),Ct(784,"sine",.5,.2,.5),Ct(1047,"sine",.5,.3,.65)})}function FI(){Zs(()=>{[330,277,220,165].forEach((e,n)=>Ct(e,"sawtooth",.35,.25,n*.16))})}function $I(){Zs(()=>Ct(900,"sine",.04,.12,0))}function yr(){Zs(()=>Ct(700,"square",.04,.08,0))}const ei=(t,e)=>{const n=t.__vccOpts||t;for(const[s,i]of e)n[s]=i;return n},UI={class:"home"},WI={class:"mode-grid"},BI={key:0,class:"bot-sub-options"},HI={__name:"HomeScreen",setup(t){const e=ms(),n=K(!1);function s(a){yr(),e.selectBotMode(a)}function i(){yr(),e.goOnline()}function r(){yr(),e.goGroup()}function o(){yr(),n.value=!n.value}return(a,l)=>(C(),E("div",UI,[l[9]||(l[9]=u("header",{class:"home-header"},[u("div",{class:"logo"},"🎬"),u("h1",null,"CineGuess"),u("p",{class:"tagline"},"Guess the hidden movie name, letter by letter")],-1)),u("div",WI,[u("button",{class:"mode-card flat-card group-card",onClick:r},[...l[2]||(l[2]=[u("span",{class:"mode-icon"},"🎭",-1),u("div",{class:"mode-text"},[u("h2",null,"Group Play"),u("p",null,"Up to 6 players — everyone guesses on their own private board")],-1),u("span",{class:"mode-badge group-badge"},"New",-1)])]),u("button",{class:"mode-card flat-card online-card",onClick:i},[...l[3]||(l[3]=[u("span",{class:"mode-icon"},"🌐",-1),u("div",{class:"mode-text"},[u("h2",null,"2 Player"),u("p",null,"Play with a friend on another device using a room code")],-1),u("span",{class:"mode-badge online-badge"},"Live",-1)])]),u("div",{class:ye(["mode-card bot-card",{expanded:n.value}])},[u("button",{class:"mode-card-header",onClick:o},[l[4]||(l[4]=u("span",{class:"mode-icon"},"🤖",-1)),l[5]||(l[5]=u("div",{class:"mode-text"},[u("h2",null,"vs Bot"),u("p",null,"Challenge the bot or watch it work")],-1)),u("span",{class:ye(["chevron",{open:n.value}])},"›",2)]),Ye(Di,{name:"expand"},{default:Ms(()=>[n.value?(C(),E("div",BI,[u("button",{class:"sub-option",onClick:l[0]||(l[0]=c=>s("player-guesses"))},[...l[6]||(l[6]=[u("span",{class:"sub-icon"},"🎮",-1),u("div",{class:"sub-text"},[u("strong",null,"You Guess"),u("p",null,"Bot picks a mystery movie — you try to crack it")],-1)])]),l[8]||(l[8]=u("div",{class:"sub-divider"},null,-1)),u("button",{class:"sub-option",onClick:l[1]||(l[1]=c=>s("bot-guesses"))},[...l[7]||(l[7]=[u("span",{class:"sub-icon"},"👁️",-1),u("div",{class:"sub-text"},[u("strong",null,"Bot Guesses"),u("p",null,"You pick a movie — watch the bot try to guess it")],-1)])])])):le("",!0)]),_:1})],2)]),l[10]||(l[10]=u("div",{class:"rules"},[u("h3",null,"How to Play"),u("ul",null,[u("li",null,"🎬 One player picks a secret movie name"),u("li",null,"🔤 The guesser clicks letters one at a time"),u("li",null,"❤️ 6 lives — each wrong letter costs one"),u("li",null,"🏆 Guess the whole movie before lives run out!")])],-1))]))}},VI=ei(HI,[["__scopeId","data-v-77453a68"]]),rd=6,br=120,ma=30;function GI(){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return Array.from({length:6},()=>t[Math.floor(Math.random()*t.length)]).join("")}function od(){return Math.random().toString(36).slice(2,11)}const jI=Sh("group",()=>{const t=K(null),e=K(""),n=K(""),s=K(!1),i=K(3),r=K("idle"),o=K({}),a=K([]),l=K(0),c=K(""),d=K(""),h=K(""),p=K(null),g=K({}),_=K([]),k=K(br),x=K(ma);let T=null,L=null,D=null,F=!1,Y=!1;const be=xe(()=>c.value===t.value),z=xe(()=>g.value[t.value]??null),b=xe(()=>Object.entries(o.value).map(([j,ne])=>({id:j,...ne})).sort((j,ne)=>j.joinedAt-ne.joinedAt)),O=xe(()=>{var j;return((j=o.value[c.value])==null?void 0:j.name)??""});async function X(j,ne){await ki,t.value=od(),e.value=j;const V=GI();try{await qi(ie(re,`groupRooms/${V}`),{host:t.value,rounds:ne,status:"lobby",currentRound:0,setterOrder:[],players:{[t.value]:{name:j,totalScore:0,joinedAt:Date.now()}}})}catch(fe){throw new Error(Ri(fe,"Failed to create room."))}return n.value=V,s.value=!0,i.value=ne,B(V),V}async function pe(j,ne){await ki;let V;try{V=await ss(ie(re,`groupRooms/${j}`))}catch(S){throw new Error(Ri(S,"Failed to join room."))}if(!V.exists())throw new Error("Room not found");const fe=V.val();if(fe.status!=="lobby")throw new Error("Game already started");if(Object.keys(fe.players||{}).length>=6)throw new Error("Room is full (max 6 players)");t.value=od(),e.value=ne,n.value=j,s.value=!1,i.value=fe.rounds;try{await qi(ie(re,`groupRooms/${j}/players/${t.value}`),{name:ne,totalScore:0,joinedAt:Date.now()})}catch(S){throw new Error(Ri(S,"Failed to join room."))}B(j)}function B(j){D=j,ip(ie(re,`groupRooms/${j}`),ne=>{var fe,S,v,G;if(!ne.exists())return;const V=ne.val();if(o.value=V.players||{},r.value=V.status,i.value=V.rounds,l.value=V.currentRound||0,a.value=V.setterOrder||[],V.currentRound&&((fe=V.roundData)!=null&&fe[V.currentRound])){const J=V.roundData[V.currentRound];c.value=J.setterId||"",h.value=J.phase||"",p.value=J.startedAt||null,d.value=J.movie||"",g.value=J.boards||{},_.value=Object.values(J.notifications||{}).sort((f,m)=>f.timestamp-m.timestamp),J.phase==="active"&&!T&&J.startedAt&&ae(J.startedAt)}if(V.status==="scoreboard"&&!L&&Yt(),s.value&&V.status==="guessing"){const J=(S=V.roundData)==null?void 0:S[V.currentRound];if((J==null?void 0:J.phase)==="active"&&!F){const f=J.boards||{};Object.keys(f).length>0&&Object.values(f).every(y=>y.status!=="playing")&&mt(V.currentRound,f,J.startedAt)}}if(s.value&&V.status==="setting"&&V.currentRound&&!Y){const J=(v=V.roundData)==null?void 0:v[V.currentRound];(J==null?void 0:J.phase)==="waiting"&&J.setterId&&!((G=V.players)!=null&&G[J.setterId])&&ut(V.currentRound)}})}async function ge(){var fe;const j=b.value.map(S=>S.id),ne=j[0],V={};j.forEach(S=>{S!==ne&&(V[S]={guessedLetters:[],lives:rd,status:"playing",completedAt:null,roundScore:0})}),await Me(ie(re,`groupRooms/${n.value}`),{status:"setting",currentRound:1,setterOrder:j,"roundData/1":{setterId:ne,setterName:((fe=o.value[ne])==null?void 0:fe.name)||"",movie:"",phase:"waiting",startedAt:null,endedAt:null,boards:V,notifications:{}}})}async function Ue(j){const ne=Date.now(),V=l.value;await Me(ie(re,`groupRooms/${n.value}/roundData/${V}`),{movie:j.toUpperCase(),phase:"active",startedAt:ne}),await Me(ie(re,`groupRooms/${n.value}`),{status:"guessing"})}async function Ze(j){if(!z.value||z.value.status!=="playing")return;const ne=d.value;if(!ne)return;const V=z.value,fe=V.guessedLetters||[];if(fe.includes(j))return;const S=[...fe,j],v=ne.includes(j),G=v?V.lives:V.lives-1,J=ne.replace(/[^A-Z]/g,""),f=J.split("").every(U=>S.includes(U)),m=f?"won":G<=0?"out":"playing",y=f?Date.now():null,A=Math.round(J.split("").filter(U=>fe.includes(U)).length/J.length*100),R=Math.round(J.split("").filter(U=>S.includes(U)).length/J.length*100),P=l.value;await Me(ie(re,`groupRooms/${n.value}/roundData/${P}/boards/${t.value}`),{guessedLetters:S,lives:G,status:m,completedAt:y,roundScore:0}),await Ie(P,v,R,A,G,m)}async function Ie(j,ne,V,fe,S,v){let G=null;const J=e.value,f=Date.now();if(v==="won")G={type:"won",playerName:J,data:{},timestamp:f};else if(v==="out")G={type:"out",playerName:J,data:{},timestamp:f};else if(!ne&&S<=2)G={type:"lives",playerName:J,data:{lives:S},timestamp:f};else if(ne){const m=[25,50,75].find(y=>fe<y&&V>=y);m&&(G={type:"progress",playerName:J,data:{pct:m},timestamp:f})}G&&await hC(ie(re,`groupRooms/${n.value}/roundData/${j}/notifications`),G)}function ae(j){T&&(clearInterval(T),T=null);const ne=()=>{const V=Math.floor((Date.now()-j)/1e3);k.value=Math.max(0,br-V),k.value<=0&&s.value&&h.value==="active"&&!F&&(clearInterval(T),T=null,we())};ne(),T=setInterval(ne,1e3)}async function we(){const j=l.value,ne=await ss(ie(re,`groupRooms/${n.value}/roundData/${j}/boards`));if(!ne.exists())return;const V=ne.val(),fe={};Object.entries(V).forEach(([v,G])=>{G.status==="playing"&&(fe[`roundData/${j}/boards/${v}/status`]="out")}),Object.keys(fe).length&&await Me(ie(re,`groupRooms/${n.value}`),fe);const S={...V};Object.keys(fe).forEach(v=>{const G=v.split("/")[2];S[G]={...S[G],status:"out"}}),await mt(j,S,p.value)}async function mt(j,ne,V){if(F)return;if(F=!0,(await ss(ie(re,`groupRooms/${n.value}/roundData/${j}/phase`))).val()==="ended"){F=!1;return}const S=Date.now(),v={[`roundData/${j}/phase`]:"ended",[`roundData/${j}/endedAt`]:S,status:"scoreboard"};Object.entries(ne).forEach(([G,J])=>{var f;if(J.status==="won"&&J.completedAt&&V){const m=Math.floor((J.completedAt-V)/1e3),y=Math.max(0,br-m),A=(J.lives||0)*15,R=200+y+A;v[`roundData/${j}/boards/${G}/roundScore`]=R,v[`players/${G}/totalScore`]=(((f=o.value[G])==null?void 0:f.totalScore)||0)+R}}),T&&(clearInterval(T),T=null),await Me(ie(re,`groupRooms/${n.value}`),v),setTimeout(()=>{F=!1},6e3)}function Yt(){L&&(clearInterval(L),L=null),x.value=ma,L=setInterval(async()=>{x.value--,x.value<=0&&(clearInterval(L),L=null,s.value&&await St())},1e3)}async function St(){var S;const j=l.value+1;if(j>i.value){await Me(ie(re,`groupRooms/${n.value}`),{status:"ended"});return}const ne=(j-1)%a.value.length,V=a.value[ne],fe={};a.value.forEach(v=>{v!==V&&(fe[v]={guessedLetters:[],lives:rd,status:"playing",completedAt:null,roundScore:0})}),await Me(ie(re,`groupRooms/${n.value}`),{status:"setting",currentRound:j,[`roundData/${j}`]:{setterId:V,setterName:((S=o.value[V])==null?void 0:S.name)||"",movie:"",phase:"waiting",startedAt:null,endedAt:null,boards:fe,notifications:{}}})}async function ut(j){var ne;Y=!0;try{const V=a.value,fe=V.indexOf(c.value),S=Object.keys(o.value);let v=null;for(let J=1;J<=V.length;J++){const f=V[(fe+J)%V.length];if(S.includes(f)){v=f;break}}if(!v||S.length<2){await Me(ie(re,`groupRooms/${n.value}`),{status:"ended"});return}const G={[`roundData/${j}/setterId`]:v,[`roundData/${j}/setterName`]:((ne=o.value[v])==null?void 0:ne.name)||"",[`roundData/${j}/boards/${v}`]:null};await Me(ie(re,`groupRooms/${n.value}`),G)}finally{setTimeout(()=>{Y=!1},3e3)}}function Jt(){const j=D,ne=t.value,V=l.value,fe=r.value,S=h.value,v=z.value;if(T&&(clearInterval(T),T=null),L&&(clearInterval(L),L=null),j&&(gC(ie(re,`groupRooms/${j}`)),D=null),F=!1,Y=!1,t.value=null,e.value="",n.value="",s.value=!1,i.value=3,r.value="idle",o.value={},a.value=[],l.value=0,c.value="",d.value="",h.value="",p.value=null,g.value={},_.value=[],k.value=br,x.value=ma,j&&ne){const G={[`players/${ne}`]:null};fe==="guessing"&&S==="active"&&(v==null?void 0:v.status)==="playing"&&(G[`roundData/${V}/boards/${ne}/status`]="out"),Me(ie(re,`groupRooms/${j}`),G).catch(()=>{})}}return{myId:t,myName:e,roomCode:n,isHost:s,totalRounds:i,status:r,players:o,setterOrder:a,currentRound:l,currentSetterId:c,currentMovie:d,roundPhase:h,roundStartedAt:p,boards:g,notifications:_,roundTimer:k,scorecardTimer:x,isSetter:be,myBoard:z,playerList:b,currentSetterName:O,createRoom:X,joinRoom:pe,startGame:ge,lockMovie:Ue,guessLetter:Ze,leaveRoom:Jt}}),KI={class:"group-screen"},zI={key:0,class:"section"},qI={class:"choices"},YI={key:1,class:"section"},JI={class:"rounds-row"},QI=["disabled"],XI={class:"rounds-val"},ZI=["disabled"],eS={key:0,class:"error-msg"},tS=["disabled"],nS={key:2,class:"section"},sS={key:0,class:"error-msg"},iS=["disabled"],rS={key:3,class:"section"},oS={class:"lobby-top"},aS={class:"code-display"},lS={class:"code-chars"},cS={class:"player-list"},uS={class:"player-list-header"},dS={key:0,class:"rounds-info"},hS={class:"player-name"},fS={key:0,class:"you-badge"},pS={key:1,class:"host-badge"},gS={key:0,class:"host-actions"},mS={class:"hint-text"},_S=["disabled"],vS={key:1,class:"center-msg"},yS={key:4,class:"section"},bS={class:"round-bar"},wS={class:"round-tag"},CS={class:"input-wrapper"},ES={key:0,class:"char-dots"},IS={key:0,class:"error-msg"},SS=["disabled"],TS={key:5,class:"section center"},kS={class:"lobby-card"},RS={key:6,class:"section"},AS={class:"game-topbar"},PS={class:"round-tag"},NS={class:"watch-movie-label"},OS={class:"notif-feed"},xS={key:0,class:"notif-empty"},LS={class:"watch-boards"},MS={class:"wc-header"},DS={class:"wc-name"},FS={class:"wc-status-badge"},$S={class:"wc-hearts"},US={class:"wc-progress-bar"},WS={class:"wc-pct"},BS={key:7,class:"section guessing-section"},HS={class:"game-topbar"},VS={class:"round-tag"},GS={class:"setter-label"},jS={class:"word-area"},KS={key:0},zS={key:1},qS={key:2,class:"blank"},YS={class:"lives-row"},JS={key:0,class:"status-banner banner-won"},QS={key:1,class:"status-banner banner-out"},XS={class:"keyboard"},ZS=["disabled","onClick"],eT={key:8,class:"section"},tT={class:"sb-header"},nT={class:"sb-round"},sT={class:"sb-movie"},iT={class:"sb-setby"},rT={class:"sb-table"},oT={class:"sb-name"},aT={class:"sb-rank"},lT={key:0,class:"you-badge"},cT={class:"sb-result"},uT={class:"sb-pts"},dT={class:"sb-total"},hT={class:"sb-countdown"},fT={key:0},pT={key:1},gT={key:9,class:"section center"},mT={class:"final-card"},_T={key:0,class:"winner-banner"},vT={class:"final-table"},yT={class:"final-place"},bT={class:"final-name"},wT={key:0,class:"you-badge"},CT={class:"final-pts"},ET={__name:"GroupScreen",setup(t){const e=[["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L"],["Z","X","C","V","B","N","M"]],n=["#8b5cf6","#22c55e","#f59e0b","#ef4444","#06b6d4","#ec4899"],s=jI(),i=ms(),r=K("menu"),o=K(""),a=K(3),l=K(""),c=K(""),d=K(null),h=K(""),p=K(""),g=K(""),_=K(!1),k=K(!1),x=K(!1),T=K(!1),L=K(new Set),D=K(null),F=K([]),Y=new Set;let be=null;tt(()=>s.notifications,S=>{S.forEach(v=>{const G=v.timestamp+v.playerName+v.type;Y.has(G)||(Y.add(G),F.value.push(v))}),D.value||z()},{deep:!0});function z(){if(!F.value.length){D.value=null;return}D.value=F.value.shift(),be=setTimeout(()=>{D.value=null,z()},3500)}tt(()=>s.status,S=>{S==="setting"&&r.value==="lobby"&&(r.value=s.isSetter?"setting":"wait-movie"),S==="setting"&&r.value==="scoreboard"&&(Y.clear(),F.value=[],D.value=null,r.value=s.isSetter?"setting":"wait-movie"),S==="scoreboard"&&(r.value="scoreboard"),S==="ended"&&(r.value="final")}),tt(()=>s.roundPhase,S=>{S==="active"&&(s.isSetter?r.value="setter-watch":r.value="guessing")}),tt(()=>r.value,S=>{S==="setting"&&as(()=>{var v;return(v=d.value)==null?void 0:v.focus()})});const b=xe(()=>{var G;const S=s.currentMovie;if(!S)return[];const v=((G=s.myBoard)==null?void 0:G.guessedLetters)||[];return S.split(" ").map(J=>J.split("").map(f=>({letter:f,shown:v.includes(f),isLetter:/[A-Z]/.test(f)})))}),O=xe(()=>{var S;return((S=s.myBoard)==null?void 0:S.status)==="playing"&&s.roundPhase==="active"}),X=xe(()=>s.playerList.filter(S=>S.id!==s.myId).map(S=>{const v=s.boards[S.id]||{},G=v.guessedLetters||[],J=s.currentMovie.replace(/[^A-Z]/g,""),f=J.length?Math.round(J.split("").filter(m=>G.includes(m)).length/J.length*100):0;return{id:S.id,name:S.name,lives:v.lives??6,status:v.status||"playing",pct:f}})),pe=xe(()=>[...s.notifications].reverse().slice(0,5)),B=xe(()=>{const S=s.currentSetterId;return s.playerList.map(v=>{const G=s.boards[v.id]||{};return{id:v.id,name:v.name,isSetter:v.id===S,status:v.id===S?"setter":G.status||"out",roundScore:G.roundScore||0,totalScore:v.totalScore||0,lives:G.lives||0,completedAt:G.completedAt}}).sort((v,G)=>v.isSetter?1:G.isSetter?-1:G.roundScore-v.roundScore)}),ge=xe(()=>s.playerList.map(S=>({id:S.id,name:S.name,totalScore:S.totalScore||0})).sort((S,v)=>v.totalScore-S.totalScore));function Ue(S){const v=s.playerList.findIndex(G=>G.id===S);return n[v%n.length]}function Ze(S){return`${Math.floor(S/60)}:${String(S%60).padStart(2,"0")}`}function Ie(S){const v=S.playerName===s.myName,G=v?"You":S.playerName;switch(S.type){case"progress":return`🎯 ${G} — ${S.data.pct}% revealed`;case"lives":return`💔 ${G} — ${S.data.lives} ${S.data.lives===1?"life":"lives"} left`;case"out":return v?"💀 You are out!":`💀 ${G} is out!`;case"won":return v?"✅ You cracked it!":`✅ ${G} cracked it!`;default:return G}}function ae(S){return S==="playing"?"🟢 Playing":S==="won"?"✅ Won":S==="out"?"💀 Out":S}function we(S){return S.isSetter?"🎬 Set the movie":S.status==="won"?"✅ Guessed!":S.status==="out"?"💀 Eliminated":"⏱ Time up"}function mt(S){const v=s.myBoard;return!v||!(v.guessedLetters||[]).includes(S)?"":s.currentMovie.includes(S)?"k-correct":"k-wrong"}function Yt(S){var G;return(((G=s.myBoard)==null?void 0:G.guessedLetters)||[]).includes(S)||L.value.has(S)||!O.value}async function St(S){if(Yt(S))return;L.value=new Set([...L.value,S]),await s.guessLetter(S);const v=new Set(L.value);v.delete(S),L.value=v}function ut(){var S;(S=navigator.clipboard)==null||S.writeText(s.roomCode),T.value=!0,setTimeout(()=>T.value=!1,2e3)}function Jt(){be&&clearTimeout(be),s.leaveRoom(),i.goHome()}async function j(){if(o.value.trim()){_.value=!0,p.value="";try{await s.createRoom(o.value.trim(),a.value),r.value="lobby"}catch(S){p.value=S.message||"Failed to create room."}finally{_.value=!1}}}async function ne(){if(!(!o.value.trim()||l.value.length<6)){k.value=!0,g.value="";try{await s.joinRoom(l.value,o.value.trim()),r.value="lobby"}catch(S){g.value=S.message||"Failed to join room."}finally{k.value=!1}}}async function V(){await s.startGame()}async function fe(){const S=c.value.trim();if(!S||S.length<2){h.value="Movie name is too short";return}if(!/[a-zA-Z]/.test(S)){h.value="Must contain at least one letter";return}x.value=!0;try{await s.lockMovie(S),c.value=""}catch{h.value="Failed to lock movie. Check connection."}finally{x.value=!1}}return(S,v)=>{var G,J;return C(),E("div",KI,[r.value==="menu"?(C(),E("div",zI,[u("button",{class:"back-btn",onClick:Jt},"← Home"),v[16]||(v[16]=u("div",{class:"hero"},[u("div",{class:"hero-icon"},"🎭"),u("h2",null,"Group Play"),u("p",null,"Up to 6 players. One sets the movie — everyone guesses on their own board.")],-1)),u("div",qI,[u("button",{class:"choice-card",onClick:v[0]||(v[0]=f=>r.value="setup-create")},[...v[14]||(v[14]=[u("span",{class:"choice-icon"},"🏠",-1),u("div",{class:"choice-text"},[u("strong",null,"Create Room"),u("p",null,"Host a game and invite up to 5 friends")],-1)])]),u("button",{class:"choice-card",onClick:v[1]||(v[1]=f=>r.value="setup-join")},[...v[15]||(v[15]=[u("span",{class:"choice-icon"},"🔗",-1),u("div",{class:"choice-text"},[u("strong",null,"Join Room"),u("p",null,"Enter a room code to join a friend's game")],-1)])])])])):r.value==="setup-create"?(C(),E("div",YI,[u("button",{class:"back-btn",onClick:v[2]||(v[2]=f=>r.value="menu")},"← Back"),v[19]||(v[19]=u("div",{class:"hero"},[u("div",{class:"hero-icon"},"🏠"),u("h2",null,"Create Room")],-1)),u("form",{class:"setup-form",onSubmit:yi(j,["prevent"])},[v[17]||(v[17]=u("label",{class:"field-label"},"Your name",-1)),sn(u("input",{"onUpdate:modelValue":v[3]||(v[3]=f=>o.value=f),class:"field-input",placeholder:"Enter your name",maxlength:"20",autocomplete:"off",spellcheck:"false",onInput:v[4]||(v[4]=f=>p.value="")},null,544),[[rn,o.value]]),v[18]||(v[18]=u("label",{class:"field-label"},"Number of rounds",-1)),u("div",JI,[u("button",{type:"button",class:"round-btn",disabled:a.value<=1,onClick:v[5]||(v[5]=f=>a.value--)},"−",8,QI),u("span",XI,I(a.value),1),u("button",{type:"button",class:"round-btn",disabled:a.value>=10,onClick:v[6]||(v[6]=f=>a.value++)},"+",8,ZI)]),p.value?(C(),E("p",eS,I(p.value),1)):le("",!0),u("button",{type:"submit",class:"btn-primary",disabled:!o.value.trim()||_.value},I(_.value?"Creating…":"Create Room →"),9,tS)],32)])):r.value==="setup-join"?(C(),E("div",nS,[u("button",{class:"back-btn",onClick:v[7]||(v[7]=f=>r.value="menu")},"← Back"),v[22]||(v[22]=u("div",{class:"hero"},[u("div",{class:"hero-icon"},"🔗"),u("h2",null,"Join Room")],-1)),u("form",{class:"setup-form",onSubmit:yi(ne,["prevent"])},[v[20]||(v[20]=u("label",{class:"field-label"},"Your name",-1)),sn(u("input",{"onUpdate:modelValue":v[8]||(v[8]=f=>o.value=f),class:"field-input",placeholder:"Enter your name",maxlength:"20",autocomplete:"off",spellcheck:"false",onInput:v[9]||(v[9]=f=>g.value="")},null,544),[[rn,o.value]]),v[21]||(v[21]=u("label",{class:"field-label"},"Room code",-1)),sn(u("input",{"onUpdate:modelValue":v[10]||(v[10]=f=>l.value=f),class:"code-input",placeholder:"e.g. K7X2QP",maxlength:"6",autocomplete:"off",spellcheck:"false",onInput:v[11]||(v[11]=f=>{l.value=l.value.toUpperCase().replace(/[^A-Z0-9]/g,""),g.value=""})},null,544),[[rn,l.value]]),g.value?(C(),E("p",sS,I(g.value),1)):le("",!0),u("button",{type:"submit",class:"btn-primary",disabled:!o.value.trim()||l.value.length<6||k.value},I(k.value?"Joining…":"Join Room →"),9,iS)],32)])):r.value==="lobby"?(C(),E("div",rS,[u("button",{class:"back-btn",onClick:Jt},"← Leave"),u("div",oS,[v[24]||(v[24]=u("div",{class:"hero-icon"},"🎭",-1)),v[25]||(v[25]=u("h2",null,"Room Lobby",-1)),u("div",aS,[v[23]||(v[23]=u("span",{class:"code-label"},"Room code",-1)),u("div",lS,[(C(!0),E(ce,null,Le(w(s).roomCode,(f,m)=>(C(),E("span",{key:m,class:"code-char"},I(f),1))),128))]),u("button",{class:"copy-btn",onClick:ut},I(T.value?"✅ Copied!":"📋 Copy"),1)])]),u("div",cS,[u("div",uS,[u("span",null,"Players ("+I(w(s).playerList.length)+"/6)",1),w(s).isHost?(C(),E("span",dS,I(w(s).totalRounds)+" round"+I(w(s).totalRounds>1?"s":""),1)):le("",!0)]),(C(!0),E(ce,null,Le(w(s).playerList,f=>{var m;return C(),E("div",{key:f.id,class:"player-row"},[u("span",{class:"player-dot",style:is({background:Ue(f.id)})},null,4),u("span",hS,I(f.name),1),f.id===w(s).myId?(C(),E("span",fS,"You")):le("",!0),f.id===((m=w(s).playerList[0])==null?void 0:m.id)?(C(),E("span",pS,"Host")):le("",!0)])}),128))]),w(s).isHost?(C(),E("div",gS,[u("p",mS,I(w(s).playerList.length<2?"Waiting for at least 1 more player to join…":"Ready! Start the game when everyone is here."),1),u("button",{class:"btn-primary",disabled:w(s).playerList.length<2,onClick:V}," Start Game → ",8,_S)])):(C(),E("div",vS,[...v[26]||(v[26]=[u("div",{class:"thinking-dots"},[u("span",{class:"dot"}),u("span",{class:"dot"}),u("span",{class:"dot"})],-1),u("p",null,"Waiting for the host to start…",-1)])]))])):r.value==="setting"?(C(),E("div",yS,[u("div",bS,[u("span",wS,"Round "+I(w(s).currentRound)+" / "+I(w(s).totalRounds),1),v[27]||(v[27]=u("span",{class:"setter-tag"},"Your turn to set!",-1))]),v[28]||(v[28]=u("div",{class:"hero"},[u("div",{class:"hero-icon"},"🎬"),u("h2",null,"Pick a Movie"),u("p",null,"Others will guess it letter by letter on their own private board.")],-1)),u("form",{class:"setup-form",onSubmit:yi(fe,["prevent"])},[u("div",CS,[sn(u("input",{ref_key:"movieInputRef",ref:d,"onUpdate:modelValue":v[12]||(v[12]=f=>c.value=f),type:"password",class:"field-input movie-secret",placeholder:"Type movie name here…",autocomplete:"off",spellcheck:"false",maxlength:"60",onInput:v[13]||(v[13]=f=>h.value="")},null,544),[[rn,c.value]]),c.value?(C(),E("div",ES,[(C(!0),E(ce,null,Le(c.value,(f,m)=>(C(),E("span",{key:m,class:"char-dot"},I(f===" "?" ":"•"),1))),128))])):le("",!0)]),h.value?(C(),E("p",IS,I(h.value),1)):le("",!0),u("button",{type:"submit",class:"btn-primary",disabled:!c.value.trim()||x.value},I(x.value?"Locking…":"Lock In Movie 🔒"),9,SS)],32)])):r.value==="wait-movie"?(C(),E("div",TS,[u("div",kS,[v[30]||(v[30]=u("div",{class:"hero-icon"},"🎬",-1)),v[31]||(v[31]=u("h2",null,"Get Ready!",-1)),u("p",null,[u("strong",null,I(w(s).currentSetterName),1),v[29]||(v[29]=ze(" is picking a movie…",-1))]),v[32]||(v[32]=u("div",{class:"thinking-dots"},[u("span",{class:"dot"}),u("span",{class:"dot"}),u("span",{class:"dot"})],-1)),u("button",{class:"btn-link",onClick:Jt},"← Leave")])])):r.value==="setter-watch"?(C(),E("div",RS,[u("div",AS,[u("span",PS,"Round "+I(w(s).currentRound)+" / "+I(w(s).totalRounds),1),u("span",{class:ye(["timer-tag",w(s).roundTimer<=20?"timer-urgent":""])}," ⏱ "+I(Ze(w(s).roundTimer)),3)]),u("div",NS,[v[33]||(v[33]=ze("You set: ",-1)),u("strong",null,I(w(s).currentMovie),1)]),u("div",OS,[(C(!0),E(ce,null,Le(pe.value,f=>(C(),E("div",{key:f.timestamp,class:ye(["notif-item",`notif-${f.type}`])},I(Ie(f)),3))),128)),w(s).notifications.length?le("",!0):(C(),E("div",xS,"Waiting for guesses…"))]),u("div",LS,[(C(!0),E(ce,null,Le(X.value,f=>(C(),E("div",{key:f.id,class:ye(["watch-card",`ws-${f.status}`])},[u("div",MS,[u("span",DS,I(f.name),1),u("span",FS,I(ae(f.status)),1)]),u("div",$S,[(C(),E(ce,null,Le(6,m=>u("span",{key:m,class:"wc-heart"},I(m<=f.lives?"❤️":"🖤"),1)),64))]),u("div",US,[u("div",{class:ye(["wc-progress-fill",`wp-${f.status}`]),style:is({width:f.pct+"%"})},null,6)]),u("span",WS,I(f.pct)+"%",1)],2))),128))])])):r.value==="guessing"?(C(),E("div",BS,[Ye(Di,{name:"toast"},{default:Ms(()=>[D.value?(C(),E("div",{key:0,class:ye(["toast",`toast-${D.value.type}`])},I(Ie(D.value)),3)):le("",!0)]),_:1}),u("div",HS,[u("span",VS,"Round "+I(w(s).currentRound)+" / "+I(w(s).totalRounds),1),u("span",{class:ye(["timer-tag",w(s).roundTimer<=20?"timer-urgent":""])}," ⏱ "+I(Ze(w(s).roundTimer)),3)]),u("div",GS,[v[34]||(v[34]=ze("Movie by ",-1)),u("strong",null,I(w(s).currentSetterName),1)]),u("div",jS,[(C(!0),E(ce,null,Le(b.value,(f,m)=>(C(),E("div",{key:m,class:"word-group"},[(C(!0),E(ce,null,Le(f,(y,A)=>(C(),E("div",{key:A,class:ye(["letter-cell",y.shown&&y.isLetter?"cell-revealed":""])},[y.isLetter?y.shown?(C(),E("span",zS,I(y.letter),1)):(C(),E("span",qS,"_")):(C(),E("span",KS,I(y.letter),1))],2))),128))]))),128))]),u("div",YS,[(C(),E(ce,null,Le(6,f=>{var m;return u("span",{key:f,class:"heart"},I(f<=(((m=w(s).myBoard)==null?void 0:m.lives)??6)?"❤️":"🖤"),1)}),64))]),((G=w(s).myBoard)==null?void 0:G.status)==="won"?(C(),E("div",JS," You cracked it! Waiting for others… ")):((J=w(s).myBoard)==null?void 0:J.status)==="out"?(C(),E("div",QS," Out of lives! Watching others… ")):le("",!0),u("div",XS,[(C(),E(ce,null,Le(e,(f,m)=>u("div",{key:m,class:"key-row"},[(C(!0),E(ce,null,Le(f,y=>(C(),E("button",{key:y,class:ye(["key",mt(y)]),disabled:Yt(y),onClick:A=>St(y)},I(y),11,ZS))),128))])),64))])])):r.value==="scoreboard"?(C(),E("div",eT,[u("div",tT,[u("div",nT,"Round "+I(w(s).currentRound)+" / "+I(w(s).totalRounds),1),v[36]||(v[36]=u("h2",{class:"sb-title"},"Round Complete!",-1)),u("div",sT,[v[35]||(v[35]=ze(" The movie was: ",-1)),u("strong",null,I(w(s).currentMovie),1)]),u("div",iT,"Set by "+I(w(s).currentSetterName),1)]),u("div",rT,[v[37]||(v[37]=u("div",{class:"sb-row sb-head"},[u("span",null,"Player"),u("span",null,"Result"),u("span",null,"Pts this round"),u("span",null,"Total")],-1)),(C(!0),E(ce,null,Le(B.value,(f,m)=>(C(),E("div",{key:f.id,class:ye(["sb-row",[m===0&&f.roundScore>0?"sb-top":"",`sb-${f.status}`]])},[u("span",oT,[u("span",aT,I(m+1),1),ze(" "+I(f.name)+" ",1),f.id===w(s).myId?(C(),E("span",lT,"You")):le("",!0)]),u("span",cT,I(we(f)),1),u("span",uT,I(f.roundScore>0?"+"+f.roundScore:"—"),1),u("span",dT,I(f.totalScore),1)],2))),128))]),u("div",hT,[u("div",{class:"sb-cd-bar",style:is({width:w(s).scorecardTimer/45*100+"%"})},null,4),w(s).currentRound<w(s).totalRounds?(C(),E("span",fT," Next round in "+I(w(s).scorecardTimer)+"s… ",1)):(C(),E("span",pT,"Game ending in "+I(w(s).scorecardTimer)+"s…",1))])])):r.value==="final"?(C(),E("div",gT,[u("div",mT,[v[38]||(v[38]=u("div",{class:"hero-icon"},"🏆",-1)),v[39]||(v[39]=u("h2",null,"Game Over!",-1)),ge.value[0]?(C(),E("div",_T,I(ge.value[0].name)+" wins! ",1)):le("",!0),u("div",vT,[(C(!0),E(ce,null,Le(ge.value,(f,m)=>(C(),E("div",{key:f.id,class:ye(["final-row",m===0?"final-first":""])},[u("span",yT,I(["🥇","🥈","🥉"][m]||m+1+"."),1),u("span",bT,[ze(I(f.name)+" ",1),f.id===w(s).myId?(C(),E("span",wT,"You")):le("",!0)]),u("span",CT,I(f.totalScore)+" pts",1)],2))),128))]),u("button",{class:"btn-primary",onClick:Jt},"← Back to Home")])])):le("",!0)])}}},IT=ei(ET,[["__scopeId","data-v-3cb7c7e2"]]),ST={class:"online-screen"},TT={key:0,class:"section"},kT={class:"choices"},RT={key:1,class:"section center"},AT={key:2,class:"section center"},PT={class:"lobby-card"},NT={class:"room-code"},OT={key:3,class:"section center"},xT={class:"lobby-card"},LT={class:"code-inline"},MT={class:"role-choices"},DT={key:4,class:"section center"},FT={class:"lobby-card"},$T={key:0,class:"error-msg"},UT=["disabled"],WT={key:5,class:"section center"},BT={class:"lobby-card"},HT={class:"room-code-small"},VT={key:6,class:"section"},GT={class:"lang-grid"},jT=["onClick"],KT={class:"lang-script"},zT={class:"lang-name"},qT={key:7,class:"section"},YT={class:"section-top"},JT={class:"lang-pill"},QT={class:"hero"},XT={class:"input-wrapper"},ZT={key:0,class:"char-dots"},ek={key:0,class:"error-msg"},tk={class:"hint-field"},nk=["disabled"],sk={key:8,class:"section center"},ik={class:"lobby-card"},rk={key:0,class:"presence-pulse"},ok={key:9,class:"section center"},ak={class:"lobby-card"},lk={key:0,class:"presence-pulse"},ck={key:10,class:"section center"},uk={class:"lobby-card"},dk={key:0,class:"presence-pulse"},hk={__name:"OnlineScreen",setup(t){const e=[{key:"english",label:"English",script:"🌍"},{key:"hindi",label:"Hindi",script:"हिन्दी"},{key:"telugu",label:"Telugu",script:"తెలుగు"},{key:"tamil",label:"Tamil",script:"தமிழ்"},{key:"kannada",label:"Kannada",script:"ಕನ್ನಡ"},{key:"malayalam",label:"Malayalam",script:"മലയാളം"}],n={english:"🌍",hindi:"🇮🇳",telugu:"🟡",tamil:"🔴",kannada:"🟠",malayalam:"🟢"},s=ms(),i=K("menu"),r=K(""),o=K(""),a=K(""),l=K(!1),c=K(""),d=K(""),h=K(!1),p=K(!1),g=K(null),_=xe(()=>n[s.selectedLanguage]||"🌐");tt(()=>s.pendingOnlineStep,z=>{z&&(i.value=z,s.pendingOnlineStep=null)},{immediate:!0}),tt(()=>s.opponentConnected,z=>{z&&i.value==="create-waiting"&&(i.value="role-select")}),tt(()=>s.onlineRole,z=>{z&&["join-waiting","create-waiting","role-select"].includes(i.value)&&(i.value=z==="setter"?"language":"waiting-movie")}),tt(()=>s.movieLocked,z=>{z&&(i.value=s.onlineRole==="guesser"?"ready-to-start":"locked")});async function k(){i.value="creating";try{await s.createRoom(),i.value="create-waiting"}catch{i.value="menu"}}async function x(){if(!(c.value.length<6||h.value)){h.value=!0,d.value="";try{await s.joinRoom(c.value),i.value="join-waiting"}catch(z){d.value=z.message==="Room not found"?"Room not found. Double-check the code.":z.message}finally{h.value=!1}}}function T(z){s.selectedLanguage=z,i.value="enter-movie",as(()=>{var b;return(b=g.value)==null?void 0:b.focus()})}async function L(){const z=r.value.trim();if(!z||z.length<2){a.value="Movie name is too short";return}if(!/[a-zA-Z]/.test(z)){a.value="Must contain at least one letter";return}l.value=!0;try{await s.lockOnlineMovie(s.selectedLanguage,z,o.value)}catch{a.value="Failed to lock movie. Check your connection and try again."}finally{l.value=!1}}function D(){var z;(z=navigator.clipboard)==null||z.writeText(s.roomCode),p.value=!0,setTimeout(()=>p.value=!1,2e3)}function F(){s.startOnlineGame()}function Y(){s.leaveRoom(),i.value="menu"}function be(){s.goHome()}return(z,b)=>(C(),E("div",ST,[i.value==="menu"?(C(),E("div",TT,[u("button",{class:"back-btn",onClick:b[0]||(b[0]=O=>w(s).goHome())},"← Home"),b[13]||(b[13]=u("div",{class:"hero"},[u("div",{class:"hero-icon"},"🌐"),u("h2",null,"2 Player"),u("p",null,"Play with a friend on another device in real time")],-1)),u("div",kT,[u("button",{class:"choice-card",onClick:k},[...b[11]||(b[11]=[u("span",{class:"choice-icon"},"🏠",-1),u("div",{class:"choice-text"},[u("strong",null,"Create Room"),u("p",null,"Create a room and share the code with your friend")],-1)])]),u("button",{class:"choice-card",onClick:b[1]||(b[1]=O=>i.value="join-form")},[...b[12]||(b[12]=[u("span",{class:"choice-icon"},"🔗",-1),u("div",{class:"choice-text"},[u("strong",null,"Join Room"),u("p",null,"Enter a friend's room code to play together")],-1)])])])])):i.value==="creating"?(C(),E("div",RT,[...b[14]||(b[14]=[mh('<div class="lobby-card" data-v-ec5bbda0><div class="lobby-icon" data-v-ec5bbda0>⏳</div><h2 data-v-ec5bbda0>Creating Room…</h2><div class="thinking-dots" data-v-ec5bbda0><span class="dot" data-v-ec5bbda0></span><span class="dot" data-v-ec5bbda0></span><span class="dot" data-v-ec5bbda0></span></div></div>',1)])])):i.value==="create-waiting"?(C(),E("div",AT,[u("div",PT,[b[15]||(b[15]=u("div",{class:"lobby-icon"},"⏳",-1)),b[16]||(b[16]=u("h2",null,"Waiting for friend…",-1)),b[17]||(b[17]=u("p",{class:"share-label"},"Share this code:",-1)),u("div",NT,[(C(!0),E(ce,null,Le(w(s).roomCode,(O,X)=>(C(),E("span",{key:X,class:"code-char"},I(O),1))),128))]),u("button",{class:"copy-btn",onClick:D},I(p.value?"✅ Copied!":"📋 Copy Code"),1),b[18]||(b[18]=u("p",{class:"hint"},"Ask your friend to open the app and join with this code",-1)),u("button",{class:"btn-link",onClick:Y},"✕ Cancel")])])):i.value==="role-select"?(C(),E("div",OT,[u("div",xT,[b[22]||(b[22]=u("div",{class:"lobby-icon"},"✅",-1)),b[23]||(b[23]=u("h2",null,"Friend joined!",-1)),u("p",null,[b[19]||(b[19]=ze("Room: ",-1)),u("strong",LT,I(w(s).roomCode),1)]),b[24]||(b[24]=u("div",{class:"presence-pill online"},[u("span",{class:"presence-pulse"}),ze("Friend is here")],-1)),b[25]||(b[25]=u("p",{class:"role-q"},"Who should guess the movie?",-1)),u("div",MT,[u("button",{class:"role-card",onClick:b[2]||(b[2]=O=>w(s).chooseRoles(!0))},[...b[20]||(b[20]=[u("span",{class:"role-icon"},"🎮",-1),u("strong",null,"I'll Guess",-1),u("p",null,"You guess — friend picks the movie",-1)])]),u("button",{class:"role-card",onClick:b[3]||(b[3]=O=>w(s).chooseRoles(!1))},[...b[21]||(b[21]=[u("span",{class:"role-icon"},"🎬",-1),u("strong",null,"Friend Guesses",-1),u("p",null,"You pick the movie — friend guesses",-1)])])])])])):i.value==="join-form"?(C(),E("div",DT,[u("div",FT,[u("button",{class:"back-btn self-start",onClick:b[4]||(b[4]=O=>i.value="menu")},"← Back"),b[26]||(b[26]=u("div",{class:"lobby-icon"},"🔗",-1)),b[27]||(b[27]=u("h2",null,"Enter Room Code",-1)),b[28]||(b[28]=u("p",null,"Ask your friend for their 6-character code",-1)),sn(u("input",{"onUpdate:modelValue":b[5]||(b[5]=O=>c.value=O),class:"code-input",placeholder:"e.g. K7X2QP",maxlength:"6",spellcheck:"false",autocomplete:"off",onInput:b[6]||(b[6]=O=>{c.value=c.value.toUpperCase().replace(/[^A-Z0-9]/g,""),d.value=""}),onKeyup:f_(x,["enter"])},null,544),[[rn,c.value]]),d.value?(C(),E("p",$T,I(d.value),1)):le("",!0),u("button",{class:"btn-primary",disabled:c.value.length<6||h.value,onClick:x},I(h.value?"Joining…":"Join Room →"),9,UT)])])):i.value==="join-waiting"?(C(),E("div",WT,[u("div",BT,[b[30]||(b[30]=u("div",{class:"lobby-icon"},"🎬",-1)),b[31]||(b[31]=u("h2",null,"Joined!",-1)),u("div",HT,[b[29]||(b[29]=ze("Room: ",-1)),u("span",null,I(w(s).roomCode),1)]),b[32]||(b[32]=u("p",null,"Waiting for the host to set roles…",-1)),b[33]||(b[33]=u("div",{class:"thinking-dots"},[u("span",{class:"dot"}),u("span",{class:"dot"}),u("span",{class:"dot"})],-1)),u("button",{class:"btn-link",onClick:be},"← Leave Room")])])):i.value==="language"?(C(),E("div",VT,[b[34]||(b[34]=u("div",{class:"hero"},[u("div",{class:"hero-icon"},"🎬"),u("h2",null,"Choose Movie Language"),u("p",null,"You're the setter — pick a language for your movie")],-1)),u("div",GT,[(C(),E(ce,null,Le(e,O=>u("button",{key:O.key,class:"lang-card",onClick:X=>T(O.key)},[u("span",KT,I(O.script),1),u("span",zT,I(O.label),1)],8,jT)),64))])])):i.value==="enter-movie"?(C(),E("div",qT,[u("div",YT,[u("button",{class:"back-btn",onClick:b[7]||(b[7]=O=>i.value="language")},"← Language"),u("span",JT,I(_.value)+" "+I(w(s).languageLabel),1)]),u("div",QT,[b[35]||(b[35]=u("div",{class:"hero-icon"},"🎬",-1)),u("h2",null,"Enter a "+I(w(s).languageLabel)+" movie",1),b[36]||(b[36]=u("p",null,"Your friend will try to guess it letter by letter!",-1))]),u("form",{class:"movie-form",onSubmit:yi(L,["prevent"])},[u("div",XT,[sn(u("input",{ref_key:"inputRef",ref:g,"onUpdate:modelValue":b[8]||(b[8]=O=>r.value=O),type:"password",autocomplete:"off",autocorrect:"off",spellcheck:"false",placeholder:"Type movie name here...",class:"movie-input",maxlength:"60",onInput:b[9]||(b[9]=O=>a.value="")},null,544),[[rn,r.value]]),r.value?(C(),E("div",ZT,[(C(!0),E(ce,null,Le(r.value,(O,X)=>(C(),E("span",{key:X,class:"char-dot"},I(O===" "?" ":"•"),1))),128))])):le("",!0)]),a.value?(C(),E("p",ek,I(a.value),1)):le("",!0),u("div",tk,[sn(u("input",{"onUpdate:modelValue":b[10]||(b[10]=O=>o.value=O),type:"text",placeholder:"💡 Add a hint (optional) — revealed after 50% guessed",class:"hint-input",maxlength:"80"},null,512),[[rn,o.value]])]),u("button",{type:"submit",class:"btn-primary",disabled:!r.value.trim()||l.value},I(l.value?"Locking in…":"Lock In Movie 🔒"),9,nk)],32)])):i.value==="locked"?(C(),E("div",sk,[u("div",ik,[b[37]||(b[37]=u("div",{class:"lobby-icon"},"🔒",-1)),b[38]||(b[38]=u("h2",null,"Movie Locked!",-1)),u("div",{class:ye(["presence-pill",w(s).opponentPresent?"online":"offline"])},[w(s).opponentPresent?(C(),E("span",rk)):le("",!0),ze(" "+I(w(s).opponentPresent?"Friend online":"Friend offline"),1)],2),b[39]||(b[39]=u("p",null,"Waiting for your friend to start the game…",-1)),b[40]||(b[40]=u("div",{class:"thinking-dots"},[u("span",{class:"dot"}),u("span",{class:"dot"}),u("span",{class:"dot"})],-1)),u("button",{class:"btn-link",onClick:be},"← Leave")])])):i.value==="waiting-movie"?(C(),E("div",ok,[u("div",ak,[b[41]||(b[41]=u("div",{class:"lobby-icon"},"🎬",-1)),b[42]||(b[42]=u("h2",null,"Almost there!",-1)),u("div",{class:ye(["presence-pill",w(s).opponentPresent?"online":"offline"])},[w(s).opponentPresent?(C(),E("span",lk)):le("",!0),ze(" "+I(w(s).opponentPresent?"Friend online":"Friend offline"),1)],2),b[43]||(b[43]=u("p",null,"Waiting for your friend to pick a movie…",-1)),b[44]||(b[44]=u("div",{class:"thinking-dots"},[u("span",{class:"dot"}),u("span",{class:"dot"}),u("span",{class:"dot"})],-1)),u("button",{class:"btn-link",onClick:be},"← Leave")])])):i.value==="ready-to-start"?(C(),E("div",ck,[u("div",uk,[b[45]||(b[45]=u("div",{class:"lobby-icon"},"🎮",-1)),b[46]||(b[46]=u("h2",null,"Movie is set!",-1)),u("div",{class:ye(["presence-pill",w(s).opponentPresent?"online":"offline"])},[w(s).opponentPresent?(C(),E("span",dk)):le("",!0),ze(" "+I(w(s).opponentPresent?"Friend online":"Friend offline"),1)],2),b[47]||(b[47]=u("p",null,"Your friend picked a mystery movie. Ready to guess?",-1)),u("button",{class:"btn-primary start-btn",onClick:F}," 🚀 Start Guessing! "),u("button",{class:"btn-link",onClick:be},"← Leave")])])):le("",!0)]))}},fk=ei(hk,[["__scopeId","data-v-ec5bbda0"]]),pk={class:"setup"},gk={key:0,class:"setup-enter"},mk={class:"setup-top"},_k={class:"lang-grid"},vk=["onClick"],yk={class:"lang-script"},bk={class:"lang-name"},wk={key:1,class:"setup-handoff"},Ck={class:"handoff-card"},Ek={class:"lang-badge-big"},Ik={key:2,class:"setup-enter"},Sk={class:"setup-top"},Tk={class:"lang-pill"},kk={class:"setter-hero"},Rk={key:0},Ak={key:1},Pk={class:"input-wrapper"},Nk={key:0,class:"char-dots"},Ok={key:0,class:"error"},xk={class:"hint-field"},Lk=["disabled"],Mk={key:3,class:"setup-handoff"},Dk={class:"handoff-card"},Fk={class:"lang-badge-big"},$k={class:"handoff-sub"},Uk={__name:"SetupScreen",setup(t){const e=[{key:"english",label:"English",script:"🌍"},{key:"hindi",label:"Hindi",script:"हिन्दी"},{key:"telugu",label:"Telugu",script:"తెలుగు"},{key:"tamil",label:"Tamil",script:"தமிழ்"},{key:"kannada",label:"Kannada",script:"ಕನ್ನಡ"},{key:"malayalam",label:"Malayalam",script:"മലയാളം"}],n={english:"🌍",hindi:"🇮🇳",telugu:"🟡",tamil:"🔴",kannada:"🟠",malayalam:"🟢"},s=ms(),i=K("language"),r=K(""),o=K(""),a=K(""),l=K(null),c=xe(()=>n[s.selectedLanguage]||"🌐");Gs(()=>{s.selectedLanguage&&(s.mode==="bot"&&s.botSubMode==="player-guesses"?(s.pickBotMovie(),i.value="bot-ready"):(i.value="enter",as(()=>{var p;return(p=l.value)==null?void 0:p.focus()})))});function d(p){s.selectedLanguage=p,s.mode==="bot"&&s.botSubMode==="player-guesses"?(s.pickBotMovie(),i.value="bot-ready"):(i.value="enter",as(()=>{var g;return(g=l.value)==null?void 0:g.focus()}))}function h(){const p=r.value.trim();if(!p){a.value="Please enter a movie name";return}if(p.length<2){a.value="Movie name is too short";return}if(!/[a-zA-Z]/.test(p)){a.value="Must contain at least one letter";return}s.lockInMovie(p,o.value),i.value="handoff"}return(p,g)=>(C(),E("div",pk,[i.value==="language"?(C(),E("div",gk,[u("div",mk,[u("button",{class:"back-btn",onClick:g[0]||(g[0]=_=>w(s).goHome())},"← Home")]),g[9]||(g[9]=u("div",{class:"setter-hero"},[u("div",{class:"setter-icon"},"🌐"),u("h2",null,"Choose Movie Language"),u("p",null,"Pick the language you want to play with")],-1)),u("div",_k,[(C(),E(ce,null,Le(e,_=>u("button",{key:_.key,class:"lang-card",onClick:k=>d(_.key)},[u("span",yk,I(_.script),1),u("span",bk,I(_.label),1)],8,vk)),64))])])):i.value==="bot-ready"?(C(),E("div",wk,[u("div",Ck,[u("div",Ek,I(c.value),1),g[10]||(g[10]=u("div",{class:"lock-icon"},"🤖",-1)),u("h2",null,"Bot has picked a "+I(w(s).languageLabel)+" movie!",1),g[11]||(g[11]=u("p",null,"Can you guess it letter by letter?",-1)),g[12]||(g[12]=u("p",{class:"handoff-sub"},"6 lives · 2.5 min per letter",-1)),u("button",{class:"btn-primary",onClick:g[1]||(g[1]=_=>w(s).startGame())},"🎮 Start Guessing!"),u("button",{class:"btn-link",onClick:g[2]||(g[2]=_=>i.value="language")},"← Change Language")])])):i.value==="enter"?(C(),E("div",Ik,[u("div",Sk,[u("button",{class:"back-btn",onClick:g[3]||(g[3]=_=>i.value="language")},"← Language"),u("span",Tk,I(c.value)+" "+I(w(s).languageLabel),1)]),u("div",kk,[g[13]||(g[13]=u("div",{class:"setter-icon"},"🎬",-1)),u("h2",null,I(w(s).setterName)+", enter a "+I(w(s).languageLabel)+" movie",1),w(s).mode!=="bot"?(C(),E("p",Rk,"Type secretly — the other player won't see it!")):(C(),E("p",Ak,"Pick any "+I(w(s).languageLabel)+" movie — the bot will try to guess it!",1))]),u("form",{class:"movie-form",onSubmit:yi(h,["prevent"])},[u("div",Pk,[sn(u("input",{ref_key:"inputRef",ref:l,"onUpdate:modelValue":g[4]||(g[4]=_=>r.value=_),type:"password",autocomplete:"off",autocorrect:"off",spellcheck:"false",placeholder:"Type movie name here...",class:"movie-input",maxlength:"60",onInput:g[5]||(g[5]=_=>a.value="")},null,544),[[rn,r.value]]),r.value?(C(),E("div",Nk,[(C(!0),E(ce,null,Le(r.value,(_,k)=>(C(),E("span",{key:k,class:"char-dot"},I(_===" "?" ":"•"),1))),128))])):le("",!0)]),a.value?(C(),E("p",Ok,I(a.value),1)):le("",!0),u("div",xk,[sn(u("input",{"onUpdate:modelValue":g[6]||(g[6]=_=>o.value=_),type:"text",placeholder:"💡 Add a hint (optional) — revealed after 50% guessed",class:"hint-input",maxlength:"80"},null,512),[[rn,o.value]])]),u("button",{type:"submit",class:"btn-primary",disabled:!r.value.trim()}," Lock In 🔒 ",8,Lk)],32)])):i.value==="handoff"?(C(),E("div",Mk,[u("div",Dk,[u("div",Fk,I(c.value),1),g[20]||(g[20]=u("div",{class:"lock-icon"},"🔒",-1)),g[21]||(g[21]=u("h2",null,"Movie Locked!",-1)),w(s).mode==="bot"?(C(),E(ce,{key:0},[u("p",null,[g[14]||(g[14]=ze("The bot is ready to guess your ",-1)),u("strong",null,I(w(s).languageLabel),1),g[15]||(g[15]=ze(" movie.",-1))]),g[16]||(g[16]=u("div",{class:"bot-preview"},[u("span",{class:"bot-dots"},[u("span",null,"•"),u("span",null,"•"),u("span",null,"•")]),u("span",{class:"bot-label"},"Bot is warming up")],-1))],64)):(C(),E(ce,{key:1},[u("p",null,[g[17]||(g[17]=ze(" Pass the device to ",-1)),u("strong",null,I(w(s).guesserName),1)]),u("p",$k,[g[18]||(g[18]=ze(" They'll guess a ",-1)),u("strong",null,I(w(s).languageLabel),1),g[19]||(g[19]=ze(" movie — don't peek! 👀 ",-1))])],64)),u("button",{class:"btn-primary",onClick:g[7]||(g[7]=_=>w(s).startGame())},I(w(s).mode==="bot"?"🤖 Start Bot Guessing!":"✅ I'm ready — Start!"),1),u("button",{class:"btn-link",onClick:g[8]||(g[8]=_=>i.value="enter")},"← Change movie")])])):le("",!0)]))}},Wk=ei(Uk,[["__scopeId","data-v-bc176658"]]),Bk={class:"game-header"},Hk={class:"game-meta"},Vk={key:0,class:"lang-tag"},Gk={class:"guesser-tag"},jk=["title"],Kk=["title"],zk={key:0,class:"timer-wrap"},qk={class:"lives-label"},Yk={key:0,class:"hint-banner"},Jk={class:"hint-body"},Qk={class:"hint-text"},Xk={class:"word-display"},Zk={key:0,class:"letter-box special"},e0={class:"letter-inner"},t0={class:"word-info"},n0={class:"revealed-count"},s0={key:1,class:"wrong-row"},i0={key:2,class:"lifeline-row"},r0=["disabled"],o0={key:0,class:"reveal-cost"},a0={key:3,class:"watching-bar"},l0={key:4,class:"bot-status"},c0=["disabled","onClick"],u0={key:5,class:"keyboard-hint"},d0={key:0,class:"game-over-overlay"},h0={class:"game-over-icon"},f0={class:"game-over-text"},p0={class:"game-over-movie"},g0={__name:"GameScreen",setup(t){const e=[["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L"],["Z","X","C","V","B","N","M"]],n=ms(),s=K(!1),i=K("");let r=null;const o=K(!1),a=xe(()=>{const x=Math.floor(n.timer/60),T=n.timer%60;return x>0?`${x}:${String(T).padStart(2,"0")}`:`${T}s`}),l=xe(()=>{const x=[];let T=[];for(const L of n.displayWord)L.type==="space"?(T.length&&x.push(T),T=[]):T.push(L);return T.length&&x.push(T),x}),c=xe(()=>n.timer<=20&&n.timerActive&&!n.isGameOver&&n.playerIsGuessing),d=xe(()=>n.movieWord.split("").filter(x=>/[a-zA-Z]/.test(x)).length),h=xe(()=>n.movieWord.trim().split(/\s+/).filter(Boolean).length),p=xe(()=>n.correctGuesses.length);tt(()=>n.lives,(x,T)=>{x<T&&(s.value=!0,setTimeout(()=>s.value=!1,600))}),tt(()=>n.guessedLetters.length,(x,T)=>{if(x<=T||n.isGameOver)return;const L=n.guessedLetters[x-1];if(!L)return;n.movieWord.toLowerCase().includes(L)?(LI(),navigator.vibrate&&navigator.vibrate(50)):(MI(),navigator.vibrate&&navigator.vibrate([80,30,80]))}),tt(()=>n.isGameOver,x=>{x&&(n.isGameWon?(DI(),navigator.vibrate&&navigator.vibrate([100,50,200,50,300])):(FI(),navigator.vibrate&&navigator.vibrate(500)))});function g(x){i.value=x,setTimeout(()=>{i.value===x&&(i.value="")},130)}function _(x){if(x.repeat)return;const T=x.key.toUpperCase();/^[A-Z]$/.test(T)&&(!n.playerIsGuessing||n.isGameOver||n.letterStatus(T.toLowerCase())==="idle"&&(g(T),n.guess(T)))}Gs(()=>{var x;window.addEventListener("keydown",_),(x=window.matchMedia)!=null&&x.call(window,"(hover: hover)").matches&&(o.value=!0),n.playerIsGuessing&&(r=setInterval(()=>{!n.timerActive||n.isGameOver||(n.timer>0?(n.timer--,n.timer<=20&&n.timer>0&&$I()):n.timerExpired())},1e3))}),wo(()=>{window.removeEventListener("keydown",_),clearInterval(r)});function k(x){!n.playerIsGuessing||n.isGameOver||(g(x),n.guess(x))}return(x,T)=>(C(),E("div",{class:ye(["game-screen",{"danger-state":c.value}])},[u("div",Bk,[u("button",{class:"back-btn",onClick:T[0]||(T[0]=L=>w(n).goHome())},"← Home"),u("div",Hk,[w(n).selectedLanguage?(C(),E("span",Vk,I(w(n).languageLabel),1)):le("",!0),u("span",Gk,I(w(n).guesserName)+" Guessing",1),w(n).mode==="online"?(C(),E("span",{key:1,class:ye(["presence-dot",w(n).opponentPresent?"online":"offline"]),title:w(n).opponentPresent?"Friend online":"Friend offline"},null,10,jk)):le("",!0)]),u("button",{class:"mute-btn",title:w(Ji)?"Unmute sounds":"Mute sounds",onClick:T[1]||(T[1]=(...L)=>w(id)&&w(id)(...L))},I(w(Ji)?"🔇":"🔊"),9,Kk)]),w(n).playerIsGuessing?(C(),E("div",zk,[u("div",{class:ye(["timer-bar",{warning:w(n).timer<=45&&w(n).timer>20,danger:w(n).timer<=20}]),style:is({width:w(n).timerPercent+"%"})},null,6),u("span",{class:ye(["timer-count",{danger:w(n).timer<=20}])},I(a.value),3)])):le("",!0),u("div",{class:ye(["lives-row",{shake:s.value}])},[(C(!0),E(ce,null,Le(w(n).heartsArray,(L,D)=>(C(),E("span",{key:D,class:ye(["heart",L?"alive":"dead"])},I(L?"❤️":"🖤"),3))),128)),u("span",qk,I(w(n).lives)+" / 6",1)],2),Ye(Di,{name:"hint-slide"},{default:Ms(()=>[w(n).hintRevealed?(C(),E("div",Yk,[T[4]||(T[4]=u("span",{class:"hint-icon"},"💡",-1)),u("div",Jk,[T[3]||(T[3]=u("span",{class:"hint-label"},"Hint unlocked",-1)),u("span",Qk,I(w(n).hint),1)])])):le("",!0)]),_:1}),u("div",Xk,[(C(!0),E(ce,null,Le(l.value,(L,D)=>(C(),E("div",{key:D,class:"word-group"},[(C(!0),E(ce,null,Le(L,(F,Y)=>(C(),E(ce,{key:D+"-"+Y},[F.type==="special"?(C(),E("span",Zk,I(F.char),1)):(C(),E("span",{key:1,class:ye(["letter-box",{revealed:F.shown}])},[u("span",e0,I(F.shown?F.char:""),1)],2))],64))),128))]))),128))]),u("div",t0,[u("span",null,I(d.value)+" letters",1),T[5]||(T[5]=u("span",{class:"dot-sep"},"·",-1)),u("span",null,I(h.value)+" "+I(h.value===1?"word":"words"),1),T[6]||(T[6]=u("span",{class:"dot-sep"},"·",-1)),u("span",n0,I(p.value)+" revealed",1)]),w(n).wrongGuesses.length?(C(),E("div",s0,[T[7]||(T[7]=u("span",{class:"wrong-label"},"Wrong:",-1)),(C(!0),E(ce,null,Le(w(n).wrongGuesses,L=>(C(),E("span",{key:L,class:"wrong-chip"},I(L.toUpperCase()),1))),128))])):le("",!0),w(n).playerIsGuessing&&!w(n).isGameOver?(C(),E("div",i0,[u("button",{class:"reveal-btn",disabled:w(n).revealUsed||w(n).lives<=1,onClick:T[2]||(T[2]=L=>w(n).revealLetter())},[T[8]||(T[8]=u("span",null,"💡",-1)),u("span",null,I(w(n).revealUsed?"Lifeline used":"Reveal a letter"),1),w(n).revealUsed?le("",!0):(C(),E("span",o0,"−1 ❤️"))],8,r0)])):le("",!0),w(n).mode==="online"&&w(n).onlineRole==="setter"?(C(),E("div",a0,[...T[9]||(T[9]=[u("span",null,"👁️",-1),u("span",null,"You set the movie — watching your friend guess live",-1)])])):le("",!0),w(n).mode==="bot"&&w(n).botSubMode==="bot-guesses"?(C(),E("div",l0,[w(n).lastBotGuess&&!w(n).isGameOver?(C(),E(ce,{key:0},[T[10]||(T[10]=u("span",{class:"bot-icon"},"🤖",-1)),T[11]||(T[11]=u("span",null,"Bot guessed",-1)),u("span",{class:ye(["bot-letter",w(n).lastBotGuessCorrect?"correct":"wrong"])},I(w(n).lastBotGuess),3),u("span",{class:ye(w(n).lastBotGuessCorrect?"label-correct":"label-wrong")},I(w(n).lastBotGuessCorrect?"✅ Correct!":"❌ Wrong!"),3)],64)):w(n).isGameOver?le("",!0):(C(),E(ce,{key:1},[T[12]||(T[12]=mh('<span class="bot-icon" data-v-78c62750>🤖</span><span class="bot-thinking" data-v-78c62750> Bot is thinking <span class="dot" data-v-78c62750>.</span><span class="dot" data-v-78c62750>.</span><span class="dot" data-v-78c62750>.</span></span>',2))],64))])):le("",!0),u("div",{class:ye(["keyboard",{"is-bot":w(n).mode==="bot"&&w(n).botSubMode==="bot-guesses","is-watching":w(n).mode==="online"&&w(n).onlineRole==="setter"}])},[(C(),E(ce,null,Le(e,(L,D)=>u("div",{key:D,class:"key-row"},[(C(!0),E(ce,null,Le(L,F=>(C(),E("button",{key:F,class:ye(["key",[w(n).letterStatus(F),{pressed:i.value===F}]]),disabled:w(n).letterStatus(F)!=="idle"||w(n).isGameOver||!w(n).playerIsGuessing,onClick:Y=>k(F)},I(F),11,c0))),128))])),64))],2),o.value?(C(),E("p",u0," ⌨️ Type letters with your keyboard ")):le("",!0),Ye(Di,{name:"overlay"},{default:Ms(()=>[w(n).isGameOver?(C(),E("div",d0,[u("div",{class:ye(["game-over-box",{"win-glow":w(n).isGameWon,"lose-glow":w(n).isGameLost}])},[u("span",h0,I(w(n).isGameWon?"🎉":"💀"),1),u("span",f0,I(w(n).isGameWon?"Guessed it!":"Out of lives!"),1),u("span",p0,I(w(n).movieWord),1)],2)])):le("",!0)]),_:1})],2))}},m0=ei(g0,[["__scopeId","data-v-78c62750"]]),_0={class:"result-screen"},v0={class:"result-icon"},y0={class:"result-title"},b0={class:"result-sub"},w0={class:"movie-reveal"},C0={class:"reveal-movie"},E0={class:"stats-row"},I0={class:"stat-box"},S0={class:"stat-val correct-text"},T0={class:"stat-box"},k0={class:"stat-val wrong-text"},R0={class:"stat-box"},A0={class:"stat-val"},P0={class:"stat-box"},N0={class:"stat-val"},O0={class:"result-actions"},x0={__name:"ResultScreen",setup(t){const e=ms(),n=xe(()=>e.winner==="guesser"),s=xe(()=>e.mode==="online"?n.value?"🎉":"🏆":e.mode==="bot"?e.botSubMode==="player-guesses"?n.value?"🎉":"🤖":n.value?"🤖":"🏆":n.value?"🎉":"🏆"),i=xe(()=>e.mode==="online"?e.onlineRole==="guesser"?n.value?"You Win! 🎉":"Friend Wins! 🏆":n.value?"Friend Wins! 🎉":"You Win! 🏆":e.mode==="bot"?e.botSubMode==="player-guesses"?n.value?"You Win! 🎉":"Bot Wins! 🤖":n.value?"Bot Wins! 🤖":"You Win! 🏆":n.value?"Guesser Wins! 🎉":"Setter Wins! 🏆"),r=xe(()=>e.mode==="online"?e.onlineRole==="guesser"?n.value?"You cracked it! Great guessing! 🎬":"Your friend's movie stumped you! 🏆":n.value?"Your friend guessed your movie! 🎮":"You stumped your friend! Great pick! 🎬":e.mode==="bot"?e.botSubMode==="player-guesses"?n.value?"You cracked the bot's mystery movie! 🎬":"The bot stumped you! Try again 🤖":n.value?"The bot cracked your movie! 🤖":"You stumped the bot! Great pick! 🎬":n.value?"The guesser figured it out!":"The setter's movie held strong!"),o=xe(()=>n.value?"guesser-wins":"setter-wins"),a=xe(()=>e.mode==="online"?"Play Again 🌐":"Play Again"),l=K(null),c=K(!1);let d=null;function h(){return e.mode==="bot"&&e.botSubMode==="bot-guesses"?e.winner==="setter":e.winner==="guesser"}function p(){if(!l.value)return;const g=l.value,_=g.getContext("2d");g.width=window.innerWidth,g.height=window.innerHeight;const k=["#a78bfa","#22c55e","#f59e0b","#3b82f6","#f472b6","#34d399","#fbbf24"],x=Array.from({length:130},()=>({x:Math.random()*g.width,y:-20-Math.random()*g.height*.4,size:Math.random()*9+5,color:k[Math.floor(Math.random()*k.length)],isCircle:Math.random()>.5,vx:(Math.random()-.5)*4,vy:Math.random()*3.5+1.8,angle:Math.random()*Math.PI*2,spin:(Math.random()-.5)*.14})),T=()=>{_.clearRect(0,0,g.width,g.height);let L=!1;for(const D of x)D.x+=D.vx,D.y+=D.vy,D.vy+=.055,D.vx*=.995,D.angle+=D.spin,D.y<g.height+30&&(L=!0),!(D.y>g.height+30||D.x<-40||D.x>g.width+40)&&(_.save(),_.translate(D.x,D.y),_.rotate(D.angle),_.fillStyle=D.color,D.isCircle?(_.beginPath(),_.arc(0,0,D.size/2,0,Math.PI*2),_.fill()):_.fillRect(-D.size/2,-D.size/4,D.size,D.size/2),_.restore());L?d=requestAnimationFrame(T):c.value=!1};d=requestAnimationFrame(T)}return Gs(async()=>{h()&&(c.value=!0,await as(),setTimeout(p,350))}),wo(()=>{d&&cancelAnimationFrame(d)}),(g,_)=>(C(),E("div",_0,[c.value?(C(),E("canvas",{key:0,ref_key:"confettiCanvas",ref:l,class:"confetti-canvas"},null,512)):le("",!0),u("div",{class:ye(["result-card",o.value])},[u("div",v0,I(s.value),1),u("h2",y0,I(i.value),1),u("p",b0,I(r.value),1),u("div",w0,[_[2]||(_[2]=u("span",{class:"reveal-label"},"The movie was",-1)),u("span",C0,I(w(e).movieWord),1)]),u("div",E0,[u("div",I0,[u("span",S0,I(w(e).correctGuesses.length),1),_[3]||(_[3]=u("span",{class:"stat-lbl"},"Correct",-1))]),u("div",T0,[u("span",k0,I(w(e).wrongGuesses.length),1),_[4]||(_[4]=u("span",{class:"stat-lbl"},"Wrong",-1))]),u("div",R0,[u("span",A0,I(w(e).lives),1),_[5]||(_[5]=u("span",{class:"stat-lbl"},"Lives left",-1))]),u("div",P0,[u("span",N0,I(w(e).guessedLetters.length),1),_[6]||(_[6]=u("span",{class:"stat-lbl"},"Total guesses",-1))])]),u("div",O0,[u("button",{class:"btn-primary",onClick:_[0]||(_[0]=k=>w(e).playAgain())},I(a.value),1),u("button",{class:"btn-secondary",onClick:_[1]||(_[1]=k=>w(e).goHome())},"← Home")])],2)]))}},L0=ei(x0,[["__scopeId","data-v-3b55a39b"]]),M0={key:0,class:"loading-screen"},D0={__name:"App",setup(t){const e=ms();return tt(()=>e.screen,()=>window.scrollTo(0,0)),Gs(async()=>{await e.resumeSession()}),(n,s)=>w(e).screen==="loading"?(C(),E("div",M0,[...s[0]||(s[0]=[u("div",{class:"loading-spinner"},null,-1),u("p",null,"Reconnecting…",-1)])])):(C(),En(Di,{key:1,name:"screen",mode:"out-in"},{default:Ms(()=>[w(e).screen==="home"?(C(),En(VI,{key:"home"})):w(e).screen==="group"?(C(),En(IT,{key:"group"})):w(e).screen==="online"?(C(),En(fk,{key:"online"})):w(e).screen==="setup"?(C(),En(Wk,{key:"setup-"+w(e).setupVersion})):w(e).screen==="game"?(C(),En(m0,{key:"game"})):w(e).screen==="result"?(C(),En(L0,{key:"result"})):le("",!0)]),_:1}))}},$p=m_(D0);$p.use(y_());$p.mount("#app");
