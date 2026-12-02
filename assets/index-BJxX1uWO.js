(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Xc(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const fe={},qn=[],Ft=()=>{},Bf=()=>!1,Po=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Mo=t=>t.startsWith("onUpdate:"),xe=Object.assign,Zc=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},by=Object.prototype.hasOwnProperty,ne=(t,e)=>by.call(t,e),V=Array.isArray,Sn=t=>$s(t)==="[object Map]",eo=t=>$s(t)==="[object Set]",xu=t=>$s(t)==="[object Date]",z=t=>typeof t=="function",Te=t=>typeof t=="string",ut=t=>typeof t=="symbol",le=t=>t!==null&&typeof t=="object",jf=t=>(le(t)||z(t))&&z(t.then)&&z(t.catch),qf=Object.prototype.toString,$s=t=>qf.call(t),Cy=t=>$s(t).slice(8,-1),Hf=t=>$s(t)==="[object Object]",Lo=t=>Te(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,pr=Xc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ay=1e4,Fo=t=>{let e=Object.create(null),n=0;return(s=>{const r=e[s];return r!==void 0?r:(++n>Ay&&(e=Object.create(null),n=1),e[s]=t(s))})},ky=/-\w/g,Et=Fo(t=>t.replace(ky,e=>e.slice(1).toUpperCase())),Ry=/\B([A-Z])/g,os=Fo(t=>t.replace(Ry,"-$1").toLowerCase()),Kf=Fo(t=>t.charAt(0).toUpperCase()+t.slice(1)),Aa=Fo(t=>t?`on${Kf(t)}`:""),xt=(t,e)=>!Object.is(t,e),ji=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},zf=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},el=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let Pu;const Uo=()=>Pu||(Pu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Bs(t){if(V(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],r=Te(s)?xy(s):Bs(s);if(r)for(const i in r)e[i]=r[i]}return e}else if(Te(t)||le(t))return t}const Ny=/;(?![^(]*\))/g,Dy=/:([^]+)/,Oy=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function xy(t){const e={};return t.replace(Oy,n=>n.startsWith("/*")?"":n).split(Ny).forEach(n=>{if(n){const s=n.split(Dy);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function tl(t){let e="";if(Te(t))e=t;else if(V(t))for(let n=0;n<t.length;n++){const s=tl(t[n]);s&&(e+=s+" ")}else if(le(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Py="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",My=Xc(Py);function Wf(t){return!!t||t===""}function Ly(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let r=0;s&&r<t.length;r++)s=ks(t[r],e[r],n);return s}function Mu(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),r=new Uint8Array(s.length);for(const i of t){let o=-1;for(let a=0;a<s.length;a++)if(!r[a]&&ks(i,s[a],n)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Fy(t,e,n){let s=Sn(t),r=Sn(e);if(s||r||(s=eo(t),r=eo(e),s||r))return s&&r?Mu(t,e,n):!1;const i=Object.keys(t).length,o=Object.keys(e).length;if(i!==o)return!1;for(const a in t){const c=ne(t,a),l=ne(e,a);if(c&&!l||!c&&l||!ks(t[a],e[a],n))return!1}return Fu(t)===Fu(e)}function Lu(t,e,n,s){n||(n=[new Map,new Map]);const[r,i]=n;if(r.has(t)||i.has(e))return r.get(t)===e&&i.get(e)===t;r.set(t,e),i.set(e,t);const o=s(t,e,n);return r.delete(t),i.delete(e),o}function ks(t,e,n){if(t===e)return!0;let s=xu(t),r=xu(e);return s||r?s&&r?t.getTime()===e.getTime():!1:(s=ut(t),r=ut(e),s||r?t===e:(s=V(t),r=V(e),s||r?s&&r?Lu(t,e,n,Ly):!1:(s=le(t),r=le(e),s||r?!s||!r?!1:Lu(t,e,n,Fy):String(t)===String(e))))}function Fu(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?$s(t):String(t)}const Gf=t=>!!(t&&t.__v_isRef===!0),gn=t=>Te(t)?t:t==null?"":V(t)||le(t)&&(t.toString===qf||!z(t.toString))?Gf(t)?gn(t.value):JSON.stringify(t,Qf,2):String(t),Qf=(t,e)=>Gf(e)?Qf(t,e.value):Sn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,r],i)=>(n[ka(s,i)+" =>"]=r,n),{})}:eo(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>ka(n))}:ut(e)?ka(e):le(e)&&!V(e)&&!Hf(e)?String(e):e,ka=(t,e="")=>{var n;return ut(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Re;class Yf{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Re&&(Re.active?(this.parent=Re,this.index=(Re.scopes||(Re.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const r=this.scopes.slice();for(e=0,n=r.length;e<n;e++)r[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Re;try{return Re=this,e()}finally{Re=n}}}on(){++this._on===1&&(this.prevScope=Re,Re=this)}off(){if(this._on>0&&--this._on===0){if(Re===this)Re=this.prevScope;else{let e=Re;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(n=0,s=r.length;n<s;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function Jf(t){return new Yf(t)}function Xf(){return Re}function Uy(t,e=!1){Re&&(Re.active?Re.cleanups.push(t):t())}let pe;const Ra=new WeakSet;class Zf{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Re&&(Re.active?Re.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ra.has(this)&&(Ra.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||td(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Uu(this),nd(this);const e=pe,n=It;pe=this,It=!0;try{return this.fn()}finally{sd(this),pe=e,It=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)rl(e);this.deps=this.depsTail=void 0,Uu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ra.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ac(this)&&this.run()}get dirty(){return ac(this)}}let ed=0,gr,mr;function td(t,e=!1){if(t.flags|=8,e){t.next=mr,mr=t;return}t.next=gr,gr=t}function nl(){ed++}function sl(){if(--ed>0)return;if(mr){let e=mr;for(mr=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;gr;){let e=gr;for(gr=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function nd(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function sd(t){let e,n=t.depsTail,s=n;for(;s;){const r=s.prevDep;s.version===-1?(s===n&&(n=r),rl(s),Vy(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r}t.deps=e,t.depsTail=n}function ac(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(rd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function rd(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Rr)||(t.globalVersion=Rr,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!ac(t))))return;t.flags|=2;const e=t.dep,n=pe,s=It;pe=t,It=!0;try{nd(t);const r=t.fn(t._value);(e.version===0||xt(r,t._value))&&(t.flags|=128,t._value=r,e.version++)}catch(r){throw e.version++,r}finally{pe=n,It=s,sd(t),t.flags&=-3}}function rl(t,e=!1){const{dep:n,prevSub:s,nextSub:r}=t;if(s&&(s.nextSub=r,t.prevSub=void 0),r&&(r.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)rl(i,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Vy(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let It=!0;const id=[];function jt(){id.push(It),It=!1}function qt(){const t=id.pop();It=t===void 0?!0:t}function Uu(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=pe;pe=void 0;try{e()}finally{pe=n}}}let Rr=0;class $y{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class il{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!pe||!It||pe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==pe)n=this.activeLink=new $y(pe,this),pe.deps?(n.prevDep=pe.depsTail,pe.depsTail.nextDep=n,pe.depsTail=n):pe.deps=pe.depsTail=n,od(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=pe.depsTail,n.nextDep=void 0,pe.depsTail.nextDep=n,pe.depsTail=n,pe.deps===n&&(pe.deps=s)}return n}trigger(e){this.version++,Rr++,this.notify(e)}notify(e){nl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{sl()}}}function od(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)od(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const to=new WeakMap,Qn=Symbol(""),cc=Symbol(""),Nr=Symbol("");function He(t,e,n){if(It&&pe){let s=to.get(t);s||to.set(t,s=new Map);let r=s.get(n);r||(s.set(n,r=new il),r.map=s,r.key=n),r.track()}}function Jt(t,e,n,s,r,i){const o=to.get(t);if(!o){Rr++;return}const a=c=>{c&&c.trigger()};if(nl(),e==="clear")o.forEach(a);else{const c=V(t),l=c&&Lo(n);if(c&&n==="length"){const u=Number(s);o.forEach((h,p)=>{(p==="length"||p===Nr||!ut(p)&&p>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(Nr)),e){case"add":c?l&&a(o.get("length")):(a(o.get(Qn)),Sn(t)&&a(o.get(cc)));break;case"delete":c||(a(o.get(Qn)),Sn(t)&&a(o.get(cc)));break;case"set":Sn(t)&&a(o.get(Qn));break}}sl()}function By(t,e){const n=to.get(t);return n&&n.get(e)}function fs(t){const e=se(t);return e===t||(He(e,"iterate",Nr),at(t))?e:Ht(t)?Ut(t)?e.map(n=>Nn(gt(n))):e.map(Nn):e.map(gt)}function Vo(t){return He(t=se(t),"iterate",Nr),t}function Nt(t,e){return Ht(t)?Nn(Ut(t)?gt(e):e):gt(e)}const jy={__proto__:null,[Symbol.iterator](){return Na(this,Symbol.iterator,t=>Nt(this,t))},concat(...t){return fs(this).concat(...t.map(e=>V(e)?fs(e):e))},entries(){return Na(this,"entries",t=>(t[1]=Nt(this,t[1]),t))},every(t,e){return Gt(this,"every",t,e,void 0,arguments)},filter(t,e){return Gt(this,"filter",t,e,n=>n.map(s=>Nt(this,s)),arguments)},find(t,e){return Gt(this,"find",t,e,n=>Nt(this,n),arguments)},findIndex(t,e){return Gt(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Gt(this,"findLast",t,e,n=>Nt(this,n),arguments)},findLastIndex(t,e){return Gt(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Gt(this,"forEach",t,e,void 0,arguments)},includes(...t){return Da(this,"includes",t)},indexOf(...t){return Da(this,"indexOf",t)},join(t){return fs(this).join(t)},lastIndexOf(...t){return Da(this,"lastIndexOf",t)},map(t,e){return Gt(this,"map",t,e,void 0,arguments)},pop(){return Zs(this,"pop")},push(...t){return Zs(this,"push",t)},reduce(t,...e){return $u(this,"reduce",t,e)},reduceRight(t,...e){return $u(this,"reduceRight",t,e)},shift(){return Zs(this,"shift")},some(t,e){return Gt(this,"some",t,e,void 0,arguments)},splice(...t){return Zs(this,"splice",t)},toReversed(){return fs(this).toReversed()},toSorted(t){return fs(this).toSorted(t)},toSpliced(...t){return fs(this).toSpliced(...t)},unshift(...t){return Zs(this,"unshift",t)},values(){return Na(this,"values",t=>Nt(this,t))}};function Na(t,e,n){const s=Vo(t),r=s[e],i=r.call(s);if(s!==t&&!at(t)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>Vu(i.next(),n),r!==ad[e]&&Object.defineProperties(o,{return:{get(){const a=i.return;return typeof a=="function"?a.bind(i):a}},throw:{get(){const a=i.throw;return typeof a=="function"?a.bind(i):a}}}),o}i._next=i.next,i.next=()=>Vu(i._next(),n)}return i}function Vu(t,e){return t.done||(t.value=e(t.value)),t}const ad=Array.prototype;function Gt(t,e,n,s,r,i){const o=Vo(t),a=o!==t&&!at(t),c=o[e];if(c!==ad[e]){const h=c.apply(t,i);return a?gt(h):h}let l=n;o!==t&&(a?l=function(h,p){return n.call(this,Nt(t,h),p,t)}:n.length>2&&(l=function(h,p){return n.call(this,h,p,t)}));const u=c.call(o,l,s);return a&&r?r(u):u}function $u(t,e,n,s){const r=Vo(t),i=r!==t&&!at(t);let o=n,a=!1;r!==t&&(i?(a=s.length===0,o=function(l,u,h){return a&&(a=!1,l=Nt(t,l)),n.call(this,l,Nt(t,u),h,t)}):n.length>3&&(o=function(l,u,h){return n.call(this,l,u,h,t)}));const c=r[e](o,...s);return a?Nt(t,c):c}function Da(t,e,n){const s=se(t);He(s,"iterate",Nr);const r=s[e](...n);return(r===-1||r===!1)&&Bo(n[0])?(n[0]=se(n[0]),s[e](...n)):r}function Zs(t,e,n=[]){jt(),nl();const s=se(t)[e].apply(t,n);return sl(),qt(),s}const qy=Xc("__proto__,__v_isRef,__isVue"),cd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(ut));function Hy(t){ut(t)||(t=String(t));const e=se(this);return He(e,"has",t),e.hasOwnProperty(t)}class ld{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const r=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(r?i?ev:dd:i?fd:hd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=V(e);if(!r){let c;if(o&&(c=jy[n]))return c;if(n==="hasOwnProperty")return Hy}const a=Reflect.get(e,n,Se(e)?e:s);if((ut(n)?cd.has(n):qy(n))||(r||He(e,"get",n),i))return a;if(Se(a)){const c=o&&Lo(n)?a:a.value;return r&&le(c)?uc(c):c}return le(a)?r?uc(a):$o(a):a}}class ud extends ld{constructor(e=!1){super(!1,e)}set(e,n,s,r){let i=e[n];const o=V(e)&&Lo(n);if(!this._isShallow){const l=Ht(i);if(!at(s)&&!Ht(s)&&(i=se(i),s=se(s)),!o&&Se(i)&&!Se(s))return l||(i.value=s),!0}const a=o?Number(n)<e.length:ne(e,n),c=Reflect.set(e,n,s,Se(e)?e:r);return e===se(r)&&c&&(a?xt(s,i)&&Jt(e,"set",n,s):Jt(e,"add",n,s)),c}deleteProperty(e,n){const s=ne(e,n);e[n];const r=Reflect.deleteProperty(e,n);return r&&s&&Jt(e,"delete",n,void 0),r}has(e,n){const s=Reflect.has(e,n);return(!ut(n)||!cd.has(n))&&He(e,"has",n),s}ownKeys(e){return He(e,"iterate",V(e)?"length":Qn),Reflect.ownKeys(e)}}class Ky extends ld{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const zy=new ud,Wy=new Ky,Gy=new ud(!0);const lc=t=>t,Ai=t=>Reflect.getPrototypeOf(t);function Qy(t,e,n){return function(...s){const r=this.__v_raw,i=se(r),o=Sn(i),a=t==="entries"||t===Symbol.iterator&&o,c=t==="keys"&&o,l=r[t](...s),u=n?lc:e?Nn:gt;return!e&&He(i,"iterate",c?cc:Qn),xe(Object.create(l),{next(){const{value:h,done:p}=l.next();return p?{value:h,done:p}:{value:a?[u(h[0]),u(h[1])]:u(h),done:p}}})}}function ki(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Yy(t,e){const n={get(r){const i=this.__v_raw,o=se(i),a=se(r);t||(xt(r,a)&&He(o,"get",r),He(o,"get",a));const{has:c}=Ai(o),l=e?lc:t?Nn:gt;if(c.call(o,r))return l(i.get(r));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(r)},get size(){const r=this.__v_raw;return!t&&He(se(r),"iterate",Qn),r.size},has(r){const i=this.__v_raw,o=se(i),a=se(r);return t||(xt(r,a)&&He(o,"has",r),He(o,"has",a)),r===a?i.has(r):i.has(r)||i.has(a)},forEach(r,i){const o=this,a=o.__v_raw,c=se(a),l=e?lc:t?Nn:gt;return!t&&He(c,"iterate",Qn),a.forEach((u,h)=>r.call(i,l(u),l(h),o))}};return xe(n,t?{add:ki("add"),set:ki("set"),delete:ki("delete"),clear:ki("clear")}:{add(r){const i=se(this),o=Ai(i),a=se(r),c=!e&&!at(r)&&!Ht(r)?a:r;return o.has.call(i,c)||xt(r,c)&&o.has.call(i,r)||xt(a,c)&&o.has.call(i,a)||(i.add(c),Jt(i,"add",c,c)),this},set(r,i){!e&&!at(i)&&!Ht(i)&&(i=se(i));const o=se(this),{has:a,get:c}=Ai(o);let l=a.call(o,r);l||(r=se(r),l=a.call(o,r));const u=c.call(o,r);return o.set(r,i),l?xt(i,u)&&Jt(o,"set",r,i):Jt(o,"add",r,i),this},delete(r){const i=se(this),{has:o,get:a}=Ai(i);let c=o.call(i,r);c||(r=se(r),c=o.call(i,r)),a&&a.call(i,r);const l=i.delete(r);return c&&Jt(i,"delete",r,void 0),l},clear(){const r=se(this),i=r.size!==0,o=r.clear();return i&&Jt(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Qy(r,t,e)}),n}function ol(t,e){const n=Yy(t,e);return(s,r,i)=>r==="__v_isReactive"?!t:r==="__v_isReadonly"?t:r==="__v_isShallow"?e:r==="__v_raw"?s:Reflect.get(ne(n,r)&&r in s?n:s,r,i)}const Jy={get:ol(!1,!1)},Xy={get:ol(!1,!0)},Zy={get:ol(!0,!1)};const hd=new WeakMap,fd=new WeakMap,dd=new WeakMap,ev=new WeakMap;function tv(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function $o(t){return Ht(t)?t:al(t,!1,zy,Jy,hd)}function nv(t){return al(t,!1,Gy,Xy,fd)}function uc(t){return al(t,!0,Wy,Zy,dd)}function al(t,e,n,s,r){if(!le(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const i=r.get(t);if(i)return i;const o=tv(Cy(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return r.set(t,a),a}function Ut(t){return Ht(t)?Ut(t.__v_raw):!!(t&&t.__v_isReactive)}function Ht(t){return!!(t&&t.__v_isReadonly)}function at(t){return!!(t&&t.__v_isShallow)}function Bo(t){return t?!!t.__v_raw:!1}function se(t){const e=t&&t.__v_raw;return e?se(e):t}function cl(t){return!ne(t,"__v_skip")&&Object.isExtensible(t)&&zf(t,"__v_skip",!0),t}const gt=t=>le(t)?$o(t):t,Nn=t=>le(t)?uc(t):t;function Se(t){return t?t.__v_isRef===!0:!1}function pd(t){return sv(t,!1)}function sv(t,e){return Se(t)?t:new rv(t,e)}class rv{constructor(e,n){this.dep=new il,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:se(e),this._value=n?e:gt(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||at(e)||Ht(e);e=s?e:se(e),xt(e,n)&&(this._rawValue=e,this._value=s?e:gt(e),this.dep.trigger())}}function ie(t){return Se(t)?t.value:t}const iv={get:(t,e,n)=>e==="__v_raw"?t:ie(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const r=t[e];return Se(r)&&!Se(n)?(r.value=n,!0):Reflect.set(t,e,n,s)}};function gd(t){return Ut(t)?t:new Proxy(t,iv)}function ov(t){const e=V(t)?new Array(t.length):{};for(const n in t)e[n]=cv(t,n);return e}class av{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=ut(n)?n:String(n),this._raw=se(e);let r=!0,i=e;if(!V(e)||ut(this._key)||!Lo(this._key))do r=!Bo(i)||at(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=ie(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&Se(this._raw[this._key])){const n=this._object[this._key];if(Se(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return By(this._raw,this._key)}}function cv(t,e,n){return new av(t,e,n)}class lv{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new il(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Rr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&pe!==this)return td(this,!0),!0}get value(){const e=this.dep.track();return rd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function uv(t,e,n=!1){let s,r;return z(t)?s=t:(s=t.get,r=t.set),new lv(s,r,n)}const Ri={},no=new WeakMap;let $n;function hv(t,e=!1,n=$n){if(n){let s=no.get(n);s||no.set(n,s=[]),s.push(t)}}function fv(t,e,n=fe){const{immediate:s,deep:r,once:i,scheduler:o,augmentJob:a,call:c}=n,l=D=>r?D:at(D)||r===!1||r===0?Xt(D,1):Xt(D);let u,h,p,g,S=!1,I=!1;if(Se(t)?(h=()=>t.value,S=at(t)):Ut(t)?(h=()=>l(t),S=!0):V(t)?(I=!0,S=t.some(D=>Ut(D)||at(D)),h=()=>t.map(D=>{if(Se(D))return D.value;if(Ut(D))return l(D);if(z(D))return c?c(D,2):D()})):z(t)?e?h=c?()=>c(t,2):t:h=()=>{if(p){jt();try{p()}finally{qt()}}const D=$n;$n=u;try{return c?c(t,3,[g]):t(g)}finally{$n=D}}:h=Ft,e&&r){const D=h,Q=r===!0?1/0:r;h=()=>Xt(D(),Q)}const N=Xf(),$=()=>{u.stop(),N&&N.active&&Zc(N.effects,u)};if(i&&e){const D=e;e=(...Q)=>{try{return D(...Q)}finally{$()}}}let M=I?new Array(t.length).fill(Ri):Ri;const U=D=>{if(!(!(u.flags&1)||!u.dirty&&!D))if(e){const Q=u.run();if(D||r||S||(I?Q.some((Fe,we)=>xt(Fe,M[we])):xt(Q,M))){const Fe=$n;jt();try{p&&p(),$n=u;const we=[Q,M===Ri?void 0:I&&M[0]===Ri?[]:M,g];M=Q,c?c(e,3,we):e(...we)}finally{$n=Fe,qt()}}}else u.run()};return a&&a(U),u=new Zf(h),u.scheduler=o?()=>o(U,!1):U,g=D=>hv(D,!1,u),p=u.onStop=()=>{const D=no.get(u);if(D){if(c)c(D,4);else for(const Q of D)Q();no.delete(u)}},e?s?U(!0):M=u.run():o?o(U.bind(null,!0),!0):u.run(),$.pause=u.pause.bind(u),$.resume=u.resume.bind(u),$.stop=$,$}function Xt(t,e=1/0,n){if(e<=0||!le(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Se(t))Xt(t.value,e,n);else if(V(t))for(let s=0;s<t.length;s++)Xt(t[s],e,n);else if(eo(t)||Sn(t))t.forEach(s=>{Xt(s,e,n)});else if(Hf(t)){for(const s in t)Xt(t[s],e,n);for(const s of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,s)&&Xt(t[s],e,n)}return t}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ei(t,e,n,s){try{return s?t(...s):t()}catch(r){jo(r,e,n)}}function Tt(t,e,n,s){if(z(t)){const r=ei(t,e,n,s);return r&&jf(r)&&r.catch(i=>{jo(i,e,n,void 0,!0)}),r}if(V(t)){const r=[];for(let i=0;i<t.length;i++)r.push(Tt(t[i],e,n,s));return r}}function jo(t,e,n,s=!0,r=!1){const i=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||fe;if(e){let c=e.parent;const l=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;c;){const h=c.ec;if(h&&!c.isUnmounted&&(!r||c.scope.active)){for(let p=0;p<h.length;p++)if(h[p](t,l,u)===!1)return}c=c.parent}if(o){jt(),ei(o,null,10,[t,l,u]),qt();return}}dv(t,n,i,s,a)}function dv(t,e,n,s=!0,r=!1){if(r)throw t;console.error(t)}const tt=[];let _t=-1;const Dt=[];let yn=null,ms=0;const md=Promise.resolve();let so=null;function yd(t){const e=so||md;return t?e.then(this?t.bind(this):t):e}function pv(t){let e=_t+1,n=tt.length;for(;e<n;){const s=e+n>>>1,r=tt[s],i=Dr(r);i<t||i===t&&r.flags&2?e=s+1:n=s}return e}function ll(t){if(!(t.flags&1)){const e=Dr(t),n=tt[tt.length-1];!n||!(t.flags&2)&&e>=Dr(n)?tt.push(t):tt.splice(pv(e),0,t),t.flags|=1,vd()}}function vd(){so||(so=md.then(Ed))}function gv(t){if(!V(t))yn&&t.id===-1?yn.splice(ms+1,0,t):t.flags&1||(Dt.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Dt.push(t[e]);vd()}function _d(t,e,n,s=_t+1){for(;s<tt.length;s++){const r=tt[s];if(r&&r.flags&2){if(t&&r.id!==t.uid||e!==void 0&&!(r.id>=e))continue;tt.splice(s,1),s=t?s-1:_t,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function wd(t,e,n=0){if(Dt.length){let s=Dt,r=0;if(e){s=[];for(let o=0;o<Dt.length;o++){const a=Dt[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Dt[r++]=a:s.push(a)}}const i=[...new Set(s)].sort((o,a)=>Dr(o)-Dr(a));if(Dt.length=r,yn){for(let o=0;o<i.length;o++)yn.push(i[o]);return}for(yn=i,ms=0;ms<yn.length;ms++){const o=yn[ms];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}yn=null,ms=0}}let Oa=!1;function mv(t,e){if(Oa){t();return}const n=e===void 0?void 0:new Set(Dt);t(),Oa=!0;try{_d(void 0,e),wd(void 0,n,e)}finally{Oa=!1}}const Dr=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Ed(t){try{for(_t=0;_t<tt.length;_t++){const e=tt[_t];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ei(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;_t<tt.length;_t++){const e=tt[_t];e&&(e.flags&=-2)}_t=-1,tt.length=0,wd(),so=null,(tt.length||Dt.length)&&Ed()}}let We=null,Id=null;function ro(t){const e=We;return We=t,Id=t&&t.type.__scopeId||null,e}function or(t,e=We,n){if(!e||t._n)return t;const s=(...r)=>{s._d&&Ju(-1);const i=ro(e),o=sn.length;let a;try{a=t(...r)}finally{for(let c=sn.length;c>o;c--)dl();ro(i),s._d&&Ju(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function ds(t,e){if(We===null)return t;const n=Wo(We),s=t.dirs||(t.dirs=[]);for(let r=0;r<e.length;r++){let[i,o,a,c=fe]=e[r];i&&(z(i)&&(i={mounted:i,updated:i}),i.deep&&Xt(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:a,modifiers:c}))}return t}function Un(t,e,n,s){let r=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(r=a,a._mount=void 0)}const i=r.dirs,o=e&&e.dirs;for(let a=0;a<i.length;a++){let c=i[a];o?c.oldValue=o[a].value:s==="mounted"&&c.oldValue!==void 0&&(c=xe({},c,{oldValue:void 0}));let l=c.dir[s];l&&(jt(),Tt(l,n,8,[t.el,c,r,e]),qt())}}function yv(t,e){if(nt){let n=nt.provides;const s=nt.parent&&nt.parent.provides;s===n&&(n=nt.provides=Object.create(s)),n[t]=e}}function yr(t,e,n=!1){const s=Jd();if(s||Yn){let r=Yn?Yn._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(r&&t in r)return r[t];if(arguments.length>1)return n&&z(e)?e.call(s&&s.proxy):e}}function vv(){return!!(Jd()||Yn)}const _v=Symbol.for("v-scx"),wv=()=>yr(_v);function qi(t,e,n){return Td(t,e,n)}function Td(t,e,n=fe){const{immediate:s,deep:r,flush:i,once:o}=n,a=xe({},n),c=e&&s||!e&&i!=="post";let l;if(Mr){if(i==="sync"){const g=wv();l=g.__watcherHandles||(g.__watcherHandles=[])}else if(!c){const g=()=>{};return g.stop=Ft,g.resume=Ft,g.pause=Ft,g}}const u=nt;a.call=(g,S,I)=>Tt(g,u,S,I);let h=!1;i==="post"?a.scheduler=g=>{g.i=u,et(g,u&&u.suspense)}:i!=="sync"&&(h=!0,a.scheduler=(g,S)=>{S?g():ll(g)}),a.augmentJob=g=>{e&&(g.flags|=4),h&&(g.flags|=2,u&&(g.id=u.uid,g.i=u))};const p=fv(t,e,a);return Mr&&(l?l.push(p):c&&p()),p}function Ev(t,e,n){const s=this.proxy,r=Te(t)?t.includes(".")?Sd(s,t):()=>s[t]:t.bind(s,s);let i;z(e)?i=e:(i=e.handler,n=e);const o=ni(this),a=Td(r,i.bind(s),n);return o(),a}function Sd(t,e){const n=e.split(".");return()=>{let s=t;for(let r=0;r<n.length&&s;r++)s=s[n[r]];return s}}const Iv=Symbol("_vte"),qo=t=>t.__isTeleport,xa=Symbol("_leaveCb");function Tv(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==mt){e=n;break}}return e}function bd(t){if(!ul(t))return qo(t.type)&&t.children?Tv(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&z(n.default))return n.default()}}function vr(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;vr(qo(n.type)&&bd(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&vr(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===Ie&&V(t.children)){const n=Md(t.children,!1);n&&vr(n,e)}}function hc(t){if(t.component)return hc(t.component.subTree);if(t.type===Ie){const e=V(t.children)&&Md(t.children,!1);return e?hc(e):void 0}if(t.type!==mt)return t}function ti(t,e){return z(t)?xe({name:t.name},e,{setup:t}):t}function Cd(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function Bu(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const io=new WeakMap;function _r(t,e,n,s,r=!1){if(V(t)){t.forEach((I,N)=>_r(I,e&&(V(e)?e[N]:e),n,s,r));return}if(Es(s)&&!r){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&_r(t,e,n,s.component.subTree);return}const i=s.shapeFlag&4?Wo(s.component):s.el,o=r?null:i,{i:a,r:c}=t,l=e&&e.r,u=a.refs===fe?a.refs={}:a.refs,h=a.setupState,p=se(h),g=h===fe?Bf:I=>Bu(u,I)?!1:ne(p,I),S=(I,N)=>!(N&&Bu(u,N));if(l!=null&&l!==c){if(ju(e),Te(l))u[l]=null,g(l)&&(h[l]=null);else if(Se(l)){const I=e;S(l,I.k)&&(l.value=null),I.k&&(u[I.k]=null)}}if(z(c))ei(c,a,12,[o,u]);else{const I=Te(c),N=Se(c);if(I||N){const $=()=>{if(t.f){const M=I?g(c)?h[c]:u[c]:S()||!t.k?c.value:u[t.k];if(r)V(M)&&Zc(M,i);else if(V(M))M.includes(i)||M.push(i);else if(I)u[c]=[i],g(c)&&(h[c]=u[c]);else{const U=[i];S(c,t.k)&&(c.value=U),t.k&&(u[t.k]=U)}}else I?(u[c]=o,g(c)&&(h[c]=o)):N&&(S(c,t.k)&&(c.value=o),t.k&&(u[t.k]=o))};if(o){const M=()=>{$(),io.delete(t)};M.id=-1,io.set(t,M),et(M,n)}else ju(t),$()}}}function ju(t){const e=io.get(t);e&&(e.flags|=8,io.delete(t))}Uo().requestIdleCallback;Uo().cancelIdleCallback;const Es=t=>!!t.type.__asyncLoader,ul=t=>t.type.__isKeepAlive;function Sv(t,e){Ad(t,"a",e)}function bv(t,e){Ad(t,"da",e)}function Ad(t,e,n=nt){const s=t.__wdc||(t.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return t()});if(Or(e,s,n),n){let r=n.parent;for(;r&&r.parent;)ul(r.parent.vnode)&&Cv(s,e,n,r),r=r.parent}}function Cv(t,e,n,s){const r=Or(e,t,s,!0),i=Or("um",()=>Zc(s[e],r),n);i.flags=16}function Or(t,e,n=nt,s=!1){if(n){const r=n[t]||(n[t]=[]),i=e.__weh||(e.__weh=(...o)=>{jt();const a=ni(n),c=Tt(e,n,t,o);return a(),qt(),c});return s?r.unshift(i):r.push(i),i}}const hn=t=>(e,n=nt)=>{(!Mr||t==="sp")&&Or(t,(...s)=>e(...s),n)},Av=hn("bm"),kd=hn("m"),kv=hn("bu"),Rv=hn("u"),Nv=hn("bum"),Rd=hn("um"),Dv=hn("sp"),Ov=hn("rtg"),xv=hn("rtc");function Pv(t,e=nt){Or("ec",t,e)}const Mv=Symbol.for("v-ndc");function vn(t,e,n,s){let r;const i=n,o=V(t);if(o||Te(t)){const a=o&&Ut(t);let c=!1,l=!1;a&&(c=!at(t),l=Ht(t),t=Vo(t)),r=new Array(t.length);for(let u=0,h=t.length;u<h;u++)r[u]=e(c?l?Nn(gt(t[u])):gt(t[u]):t[u],u,void 0,i)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)r=[];else{r=new Array(t);for(let a=0;a<t;a++)r[a]=e(a+1,a,void 0,i)}else if(le(t))if(t[Symbol.iterator])r=Array.from(t,(a,c)=>e(a,c,void 0,i));else{const a=Object.keys(t);r=new Array(a.length);for(let c=0,l=a.length;c<l;c++){const u=a[c];r[c]=e(t[u],u,c,i)}}else r=[];return r}function Hi(t,e,n,s,r,i){if(n==null&&(n={}),We.ce||We.parent&&Es(We.parent)&&We.parent.ce){const l=n,u=Object.keys(l).length>0;return e!=="default"&&(l.name=e),te(),_n(Ie,null,[ct("slot",l,s)],u?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=sn.length;te();let c;try{const l=o&&Nd(o(n)),u=n.key||i||l&&l.key;c=_n(Ie,{key:(u&&!ut(u)?u:`_${e}`)+(!l&&s?"_fb":"")},l||(s?s():[]),l&&t._===1?64:-2)}catch(l){for(let u=sn.length;u>a;u--)dl();throw l}finally{o&&o._c&&(o._d=!0)}return!r&&c.scopeId&&(c.slotScopeIds=[c.scopeId+"-s"]),c}function Nd(t){return t.some(e=>zo(e)?!(e.type===mt||e.type===Ie&&!Nd(e.children)):!0)?t:null}const fc=t=>t?Xd(t)?Wo(t):fc(t.parent):null,wr=xe(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>fc(t.parent),$root:t=>fc(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Od(t),$forceUpdate:t=>t.f||(t.f=()=>{ll(t.update)}),$nextTick:t=>t.n||(t.n=yd.bind(t.proxy)),$watch:t=>Ev.bind(t)}),Pa=(t,e)=>t!==fe&&!t.__isScriptSetup&&ne(t,e),Lv={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:r,props:i,accessCache:o,type:a,appContext:c}=t;if(e[0]!=="$"){const p=o[e];if(p!==void 0)switch(p){case 1:return s[e];case 2:return r[e];case 4:return n[e];case 3:return i[e]}else{if(Pa(s,e))return o[e]=1,s[e];if(r!==fe&&ne(r,e))return o[e]=2,r[e];if(ne(i,e))return o[e]=3,i[e];if(n!==fe&&ne(n,e))return o[e]=4,n[e];dc&&(o[e]=0)}}const l=wr[e];let u,h;if(l)return e==="$attrs"&&He(t.attrs,"get",""),l(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==fe&&ne(n,e))return o[e]=4,n[e];if(h=c.config.globalProperties,ne(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:r,ctx:i}=t;return Pa(r,e)?(r[e]=n,!0):s!==fe&&ne(s,e)?(s[e]=n,!0):ne(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(i[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:r,props:i,type:o}},a){let c;return!!(n[a]||t!==fe&&a[0]!=="$"&&ne(t,a)||Pa(e,a)||ne(i,a)||ne(s,a)||ne(wr,a)||ne(r.config.globalProperties,a)||(c=o.__cssModules)&&c[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:ne(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function qu(t){return V(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let dc=!0;function Fv(t){const e=Od(t),n=t.proxy,s=t.ctx;dc=!1,e.beforeCreate&&Hu(e.beforeCreate,t,"bc");const{data:r,computed:i,methods:o,watch:a,provide:c,inject:l,created:u,beforeMount:h,mounted:p,beforeUpdate:g,updated:S,activated:I,deactivated:N,beforeDestroy:$,beforeUnmount:M,destroyed:U,unmounted:D,render:Q,renderTracked:Fe,renderTriggered:we,errorCaptured:Y,serverPrefetch:G,expose:Ee,inheritAttrs:ft,components:Ct,directives:dn,filters:Ys}=e;if(l&&Uv(l,s,null),o)for(const J in o){const de=o[J];z(de)&&(s[J]=de.bind(n))}if(r){const J=r.call(n,n);le(J)&&(t.data=$o(J))}if(dc=!0,i)for(const J in i){const de=i[J],Ln=z(de)?de.bind(n,n):z(de.get)?de.get.bind(n,n):Ft,bi=!z(de)&&z(de.set)?de.set.bind(n):Ft,Fn=tp({get:Ln,set:bi});Object.defineProperty(s,J,{enumerable:!0,configurable:!0,get:()=>Fn.value,set:yt=>Fn.value=yt})}if(a)for(const J in a)Dd(a[J],s,n,J);if(c){const J=z(c)?c.call(n):c;Reflect.ownKeys(J).forEach(de=>{yv(de,J[de])})}u&&Hu(u,t,"c");function Ce(J,de){V(de)?de.forEach(Ln=>J(Ln.bind(n))):de&&J(de.bind(n))}if(Ce(Av,h),Ce(kd,p),Ce(kv,g),Ce(Rv,S),Ce(Sv,I),Ce(bv,N),Ce(Pv,Y),Ce(xv,Fe),Ce(Ov,we),Ce(Nv,M),Ce(Rd,D),Ce(Dv,G),V(Ee))if(Ee.length){const J=t.exposed||(t.exposed={});Ee.forEach(de=>{Object.defineProperty(J,de,{get:()=>n[de],set:Ln=>n[de]=Ln,enumerable:!0})})}else t.exposed||(t.exposed={});Q&&t.render===Ft&&(t.render=Q),ft!=null&&(t.inheritAttrs=ft),Ct&&(t.components=Ct),dn&&(t.directives=dn),G&&Cd(t)}function Uv(t,e,n=Ft){V(t)&&(t=pc(t));for(const s in t){const r=t[s];let i;le(r)?"default"in r?i=yr(r.from||s,r.default,!0):i=yr(r.from||s):i=yr(r),Se(i)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):e[s]=i}}function Hu(t,e,n){Tt(V(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Dd(t,e,n,s){let r=s.includes(".")?Sd(n,s):()=>n[s];if(Te(t)){const i=e[t];z(i)&&qi(r,i)}else if(z(t))qi(r,t.bind(n));else if(le(t))if(V(t))t.forEach(i=>Dd(i,e,n,s));else{const i=z(t.handler)?t.handler.bind(n):e[t.handler];z(i)&&qi(r,i,t)}}function Od(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:r,optionsCache:i,config:{optionMergeStrategies:o}}=t.appContext,a=i.get(e);let c;return a?c=a:!r.length&&!n&&!s?c=e:(c={},r.length&&r.forEach(l=>oo(c,l,o,!0)),oo(c,e,o)),le(e)&&i.set(e,c),c}function oo(t,e,n,s=!1){const{mixins:r,extends:i}=e;i&&oo(t,i,n,!0),r&&r.forEach(o=>oo(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=Vv[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Vv={data:Ku,props:zu,emits:zu,methods:ar,computed:ar,beforeCreate:Ze,created:Ze,beforeMount:Ze,mounted:Ze,beforeUpdate:Ze,updated:Ze,beforeDestroy:Ze,beforeUnmount:Ze,destroyed:Ze,unmounted:Ze,activated:Ze,deactivated:Ze,errorCaptured:Ze,serverPrefetch:Ze,components:ar,directives:ar,watch:Bv,provide:Ku,inject:$v};function Ku(t,e){return e?t?function(){return xe(z(t)?t.call(this,this):t,z(e)?e.call(this,this):e)}:e:t}function $v(t,e){return ar(pc(t),pc(e))}function pc(t){if(V(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function Ze(t,e){return t?[...new Set([].concat(t,e))]:e}function ar(t,e){return t?xe(Object.create(null),t,e):e}function zu(t,e){return t?V(t)&&V(e)?[...new Set([...t,...e])]:xe(Object.create(null),qu(t),qu(e??{})):e}function Bv(t,e){if(!t)return e;if(!e)return t;const n=xe(Object.create(null),t);for(const s in e)n[s]=Ze(t[s],e[s]);return n}function xd(){return{app:null,config:{isNativeTag:Bf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let jv=0;function qv(t,e){return function(s,r=null){z(s)||(s=xe({},s)),r!=null&&!le(r)&&(r=null);const i=xd(),o=new WeakSet,a=[];let c=!1;const l=i.app={_uid:jv++,_component:s,_props:r,_container:null,_context:i,_instance:null,version:w_,get config(){return i.config},set config(u){},use(u,...h){return o.has(u)||(u&&z(u.install)?(o.add(u),u.install(l,...h)):z(u)&&(o.add(u),u(l,...h))),l},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),l},component(u,h){return h?(i.components[u]=h,l):i.components[u]},directive(u,h){return h?(i.directives[u]=h,l):i.directives[u]},mount(u,h,p){if(!c){const g=l._ceVNode||ct(s,r);return g.appContext=i,p===!0?p="svg":p===!1&&(p=void 0),t(g,u,p),c=!0,l._container=u,u.__vue_app__=l,Wo(g.component)}},onUnmount(u){a.push(u)},unmount(){c&&(Tt(a,l._instance,16),t(null,l._container),delete l._container.__vue_app__)},provide(u,h){return i.provides[u]=h,l},runWithContext(u){const h=Yn;Yn=l;try{return u()}finally{Yn=h}}};return l}}let Yn=null;const Hv=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${Et(e)}Modifiers`]||t[`${os(e)}Modifiers`];function Kv(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||fe;let r=n;const i=e.startsWith("update:"),o=i&&Hv(s,e.slice(7));o&&(o.trim&&(r=n.map(u=>Te(u)?u.trim():u)),o.number&&(r=r.map(el)));let a,c=s[a=Aa(e)]||s[a=Aa(Et(e))];!c&&i&&(c=s[a=Aa(os(e))]),c&&Tt(c,t,6,r);const l=s[a+"Once"];if(l){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Tt(l,t,6,r)}}const zv=new WeakMap;function Pd(t,e,n=!1){const s=n?zv:e.emitsCache,r=s.get(t);if(r!==void 0)return r;const i=t.emits;let o={},a=!1;if(!z(t)){const c=l=>{const u=Pd(l,e,!0);u&&(a=!0,xe(o,u))};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}return!i&&!a?(le(t)&&s.set(t,null),null):(V(i)?i.forEach(c=>o[c]=null):xe(o,i),le(t)&&s.set(t,o),o)}function Ho(t,e){return!t||!Po(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),ne(t,e[0].toLowerCase()+e.slice(1))||ne(t,os(e))||ne(t,e))}function Wu(t){const{type:e,vnode:n,proxy:s,withProxy:r,propsOptions:[i],slots:o,attrs:a,emit:c,render:l,renderCache:u,props:h,data:p,setupState:g,ctx:S,inheritAttrs:I}=t,N=ro(t);let $,M;try{if(n.shapeFlag&4){const D=r||s,Q=D;$=Ot(l.call(Q,D,u,h,g,p,S)),M=a}else{const D=e;$=Ot(D.length>1?D(h,{attrs:a,slots:o,emit:c}):D(h,null)),M=e.props?a:Wv(a)}}catch(D){sn.length=0,jo(D,t,1),$=ct(mt)}let U=$;if(M&&I!==!1){const D=Object.keys(M),{shapeFlag:Q}=U;D.length&&Q&7&&(i&&D.some(Mo)&&(M=Gv(M,i)),U=Rs(U,M,!1,!0))}if(n.dirs&&(U=Rs(U,null,!1,!0),U.dirs=U.dirs?U.dirs.concat(n.dirs):n.dirs),n.transition){const D=qo(U.type)&&bd(U)||U;vr(D,n.transition)}return $=U,ro(N),$}function Md(t,e=!0){let n;for(let s=0;s<t.length;s++){const r=t[s];if(zo(r)){if(r.type!==mt||r.children==="v-if"){if(n)return;n=r}}else return}return n}const Wv=t=>{let e;for(const n in t)(n==="class"||n==="style"||Po(n))&&((e||(e={}))[n]=t[n]);return e},Gv=(t,e)=>{const n={};for(const s in t)(!Mo(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function Qv(t,e,n){const{props:s,children:r,component:i}=t,{props:o,children:a,patchFlag:c}=e,l=i.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return s?Gu(s,o,l):!!o;if(c&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const p=u[h];if(Ld(o,s,p)&&!Ho(l,p))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?Gu(s,o,l):!0:!!o;return!1}function Gu(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let r=0;r<s.length;r++){const i=s[r];if(!ne(t,i)||Ld(e,t,i)&&!Ho(n,i))return!0}return!1}function Ld(t,e,n){const s=t[n],r=e[n];return n==="style"&&le(s)&&le(r)?!ks(s,r):s!==r}function Yv({vnode:t,parent:e,suspense:n},s){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===t&&(r.suspense.vnode.el=r.el=s,t=r),r===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const Fd={},Ud=()=>Object.create(Fd),Vd=t=>Object.getPrototypeOf(t)===Fd;function Jv(t,e,n,s=!1){const r={},i=Ud();t.propsDefaults=Object.create(null),$d(t,e,r,i);for(const o in t.propsOptions[0])o in r||(r[o]=void 0);n?t.props=s?r:nv(r):t.type.props?t.props=r:t.props=i,t.attrs=i}function Xv(t,e,n,s){const{props:r,attrs:i,vnode:{patchFlag:o}}=t,a=se(r),[c]=t.propsOptions;let l=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let p=u[h];if(Ho(t.emitsOptions,p))continue;const g=e[p];if(c)if(ne(i,p))g!==i[p]&&(i[p]=g,l=!0);else{const S=Et(p);r[S]=gc(c,a,S,g,t,!1)}else g!==i[p]&&(i[p]=g,l=!0)}}}else{$d(t,e,r,i)&&(l=!0);let u;for(const h in a)(!e||!ne(e,h)&&((u=os(h))===h||!ne(e,u)))&&(c?n&&(n[h]!==void 0||n[u]!==void 0)&&(r[h]=gc(c,a,h,void 0,t,!0)):delete r[h]);if(i!==a)for(const h in i)(!e||!ne(e,h))&&(delete i[h],l=!0)}l&&Jt(t.attrs,"set","")}function $d(t,e,n,s){const[r,i]=t.propsOptions;let o=!1,a;if(e)for(let c in e){if(pr(c))continue;const l=e[c];let u;r&&ne(r,u=Et(c))?!i||!i.includes(u)?n[u]=l:(a||(a={}))[u]=l:Ho(t.emitsOptions,c)||(!(c in s)||l!==s[c])&&(s[c]=l,o=!0)}if(i){const c=se(n),l=a||fe;for(let u=0;u<i.length;u++){const h=i[u];n[h]=gc(r,c,h,l[h],t,!ne(l,h))}}return o}function gc(t,e,n,s,r,i){const o=t[n];if(o!=null){const a=ne(o,"default");if(a&&s===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&z(c)){const{propsDefaults:l}=r;if(n in l)s=l[n];else{const u=ni(r);s=l[n]=c.call(null,e),u()}}else s=c;r.ce&&r.ce._setProp(n,s)}o[0]&&(i&&!a?s=!1:o[1]&&(s===""||s===os(n))&&(s=!0))}return s}const Zv=new WeakMap;function Bd(t,e,n=!1){const s=n?Zv:e.propsCache,r=s.get(t);if(r)return r;const i=t.props,o={},a=[];let c=!1;if(!z(t)){const u=h=>{c=!0;const[p,g]=Bd(h,e,!0);xe(o,p),g&&a.push(...g)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!i&&!c)return le(t)&&s.set(t,qn),qn;if(V(i))for(let u=0;u<i.length;u++){const h=Et(i[u]);Qu(h)&&(o[h]=fe)}else if(i)for(const u in i){const h=Et(u);if(Qu(h)){const p=i[u],g=o[h]=V(p)||z(p)?{type:p}:xe({},p),S=g.type;let I=!1,N=!0;if(V(S))for(let $=0;$<S.length;++$){const M=S[$],U=z(M)&&M.name;if(U==="Boolean"){I=!0;break}else U==="String"&&(N=!1)}else I=z(S)&&S.name==="Boolean";g[0]=I,g[1]=N,(I||ne(g,"default"))&&a.push(h)}}const l=[o,a];return le(t)&&s.set(t,l),l}function Qu(t){return t[0]!=="$"&&!pr(t)}const hl=t=>t==="_"||t==="_ctx"||t==="$stable",fl=t=>V(t)?t.map(Ot):[Ot(t)],e_=(t,e,n)=>{if(e._n)return e;const s=or((...r)=>fl(e(...r)),n);return s._c=!1,s},jd=(t,e,n)=>{const s=t._ctx;for(const r in t){if(hl(r))continue;const i=t[r];if(z(i))e[r]=e_(r,i,s);else if(i!=null){const o=fl(i);e[r]=()=>o}}},qd=(t,e)=>{const n=fl(e);t.slots.default=()=>n},Hd=(t,e,n)=>{for(const s in e)(n||!hl(s))&&(t[s]=e[s])},t_=(t,e,n)=>{const s=t.slots=Ud();if(t.vnode.shapeFlag&32){const r=e._;r?(Hd(s,e,n),n&&zf(s,"_",r,!0)):jd(e,s)}else e&&qd(t,e)},n_=(t,e,n)=>{const{vnode:s,slots:r}=t;let i=!0,o=fe;if(s.shapeFlag&32){const a=e._;a?n&&a===1?i=!1:Hd(r,e,n):(i=!e.$stable,jd(e,r)),o=e}else e&&(qd(t,e),o={default:1});if(i)for(const a in r)!hl(a)&&o[a]==null&&delete r[a]},et=c_;function s_(t){return r_(t)}function r_(t,e){const n=Uo();n.__VUE__=!0;const{insert:s,remove:r,patchProp:i,createElement:o,createText:a,createComment:c,setText:l,setElementText:u,parentNode:h,nextSibling:p,setScopeId:g=Ft,insertStaticContent:S}=t,I=(f,d,m,E=null,y=null,w=null,A=void 0,C=null,b=!!d.dynamicChildren)=>{if(f===d)return;f&&!er(f,d)&&(E=Ci(f),yt(f,y,w,!0),f=null),d.patchFlag===-2&&(b=!1,d.dynamicChildren=null),d.dynamicChildren&&f&&f.dynamicChildren&&f.dynamicChildren.hasOnce&&(d.dynamicChildren===qn&&(d.dynamicChildren=[]),d.dynamicChildren.hasOnce=!0);const{type:_,ref:P,shapeFlag:R}=d;switch(_){case Ko:N(f,d,m,E);break;case mt:$(f,d,m,E);break;case La:f==null&&M(d,m,E,A);break;case Ie:Ct(f,d,m,E,y,w,A,C,b);break;default:R&1?Q(f,d,m,E,y,w,A,C,b):R&6?dn(f,d,m,E,y,w,A,C,b):(R&64||R&128)&&_.process(f,d,m,E,y,w,A,C,b,Xs)}P!=null&&y?_r(P,f&&f.ref,w,d||f,!d):P==null&&f&&f.ref!=null&&_r(f.ref,null,w,f,!0)},N=(f,d,m,E)=>{if(f==null)s(d.el=a(d.children),m,E);else{const y=d.el=f.el;d.children!==f.children&&l(y,d.children)}},$=(f,d,m,E)=>{f==null?s(d.el=c(d.children||""),m,E):d.el=f.el},M=(f,d,m,E)=>{[f.el,f.anchor]=S(f.children,d,m,E,f.el,f.anchor)},U=({el:f,anchor:d},m,E)=>{let y;for(;f&&f!==d;)y=p(f),s(f,m,E),f=y;s(d,m,E)},D=({el:f,anchor:d})=>{let m;for(;f&&f!==d;)m=p(f),r(f),f=m;r(d)},Q=(f,d,m,E,y,w,A,C,b)=>{if(d.type==="svg"?A="svg":d.type==="math"&&(A="mathml"),f==null)Fe(d,m,E,y,w,A,C,b);else{const _=f.el&&f.el._isVueCE?f.el:null;try{_&&_._beginPatch(),G(f,d,y,w,A,C,b)}finally{_&&_._endPatch()}}},Fe=(f,d,m,E,y,w,A,C)=>{let b,_;const{props:P,shapeFlag:R,transition:L,dirs:B}=f;if(b=f.el=o(f.type,w,P&&P.is,P),R&8?u(b,f.children):R&16&&Y(f.children,b,null,E,y,Ma(f,w),A,C),B&&Un(f,null,E,"created"),we(b,f,f.scopeId,A,E),P){for(const ue in P)ue!=="value"&&!pr(ue)&&i(b,ue,null,P[ue],w,E);"value"in P&&i(b,"value",null,P.value,w),(_=P.onVnodeBeforeMount)&&Rt(_,E,f)}B&&Un(f,null,E,"beforeMount");const ee=i_(y,L);ee?L.beforeEnter(b):L&&!L.persisted&&(b[a_]=!0),s(b,d,m),((_=P&&P.onVnodeMounted)||ee||B)&&et(()=>{try{_&&Rt(_,E,f),ee&&L.enter(b),B&&Un(f,null,E,"mounted")}finally{}},y)},we=(f,d,m,E,y)=>{if(m&&g(f,m),E)for(let w=0;w<E.length;w++)g(f,E[w]);if(y){let w=y.subTree;if(d===w||Wd(w.type)&&(w.ssContent===d||w.ssFallback===d)){const A=y.vnode;we(f,A,A.scopeId,A.slotScopeIds,y.parent)}}},Y=(f,d,m,E,y,w,A,C,b=0)=>{for(let _=b;_<f.length;_++){const P=f[_]=C?Yt(f[_]):Ot(f[_]);I(null,P,d,m,E,y,w,A,C)}},G=(f,d,m,E,y,w,A)=>{const C=d.el=f.el;let{patchFlag:b,dynamicChildren:_,dirs:P}=d;b|=f.patchFlag&16;const R=f.props||fe,L=d.props||fe;let B;if(m&&Vn(m,!1),(B=L.onVnodeBeforeUpdate)&&Rt(B,m,d,f),P&&Un(d,f,m,"beforeUpdate"),m&&Vn(m,!0),_&&(!f.dynamicChildren||f.dynamicChildren.length!==_.length)&&(b=0,A=!1,_=null),(R.innerHTML&&L.innerHTML==null||R.textContent&&L.textContent==null)&&u(C,""),_?Ee(f.dynamicChildren,_,C,m,E,Ma(d,y),w):A||de(f,d,C,null,m,E,Ma(d,y),w,!1),b>0){if(b&16)ft(C,R,L,m,y);else if(b&2&&R.class!==L.class&&i(C,"class",null,L.class,y),b&4&&i(C,"style",R.style,L.style,y),b&8){const ee=d.dynamicProps;for(let ue=0;ue<ee.length;ue++){const ce=ee[ue],Ae=R[ce],Ue=L[ce];(Ue!==Ae||ce==="value")&&i(C,ce,Ae,Ue,y,m)}}b&1&&f.children!==d.children&&u(C,d.children)}else!A&&_==null&&ft(C,R,L,m,y);((B=L.onVnodeUpdated)||P)&&et(()=>{B&&Rt(B,m,d,f),P&&Un(d,f,m,"updated")},E)},Ee=(f,d,m,E,y,w,A)=>{for(let C=0;C<d.length;C++){const b=f[C],_=d[C],P=b.el||Er(b),R=P&&(b.type===Ie||!er(b,_)||b.shapeFlag&198)?h(P):m;I(b,_,R,null,E,y,w,A,!0)}},ft=(f,d,m,E,y)=>{if(d!==m){if(d!==fe)for(const w in d)!pr(w)&&!(w in m)&&i(f,w,d[w],null,y,E);for(const w in m){if(pr(w))continue;const A=m[w],C=d[w];A!==C&&w!=="value"&&i(f,w,C,A,y,E)}"value"in m&&i(f,"value",d.value,m.value,y)}},Ct=(f,d,m,E,y,w,A,C,b)=>{const _=d.el=f?f.el:a(""),P=d.anchor=f?f.anchor:a("");let{patchFlag:R,dynamicChildren:L,slotScopeIds:B}=d;B&&(C=C?C.concat(B):B),f==null?(s(_,m,E),s(P,m,E),Y(d.children||[],m,P,y,w,A,C,b)):R>0&&R&64&&L&&f.dynamicChildren&&f.dynamicChildren.length===L.length?(Ee(f.dynamicChildren,L,m,y,w,A,C),(d.key!=null||y&&d===y.subTree)&&Kd(f,d,!0)):de(f,d,m,P,y,w,A,C,b)},dn=(f,d,m,E,y,w,A,C,b)=>{d.slotScopeIds=C,f==null?d.shapeFlag&512?y.ctx.activate(d,m,E,A,b):Ys(d,m,E,y,w,A,b):Si(f,d,b)},Ys=(f,d,m,E,y,w,A)=>{const C=f.component=p_(f,E,y);if(ul(f)&&(C.ctx.renderer=Xs),g_(C,!1,A),C.asyncDep){if(y&&y.registerDep(C,Ce,A,w),!f.el){const b=C.subTree=ct(mt);$(null,b,d,m),f.placeholder=b.el}}else Ce(C,f,d,m,y,w,A)},Si=(f,d,m)=>{const E=d.component=f.component;if(Qv(f,d,m))if(E.asyncDep&&!E.asyncResolved){d.el=f.el,d.placeholder=f.placeholder,J(E,d,m);return}else E.next=d,E.update();else d.el=f.el,d.placeholder=f.placeholder,E.vnode=d},Ce=(f,d,m,E,y,w,A)=>{const C=()=>{if(f.isMounted){let{next:R,bu:L,u:B,parent:ee,vnode:ue}=f;{const At=zd(f);if(At){R&&(R.el=ue.el,J(f,R,A)),At.asyncDep.then(()=>{const Wt=()=>{f.job.flags&8||(y&&y.pendingBranch?et(Wt,y):_())};Wt.flags=48,et(Wt,y)});return}}let ce=R,Ae;Vn(f,!1),R?(R.el=ue.el,J(f,R,A)):R=ue,L&&ji(L),(Ae=R.props&&R.props.onVnodeBeforeUpdate)&&Rt(Ae,ee,R,ue),Vn(f,!0);const Ue=Wu(f),vt=f.subTree;f.subTree=Ue,I(vt,Ue,h(vt.el||Er(vt)),Ci(vt),f,y,w),R.el=Ue.el,ce===null&&Yv(f,Ue.el),B&&et(B,y),(Ae=R.props&&R.props.onVnodeUpdated)&&et(()=>Rt(Ae,ee,R,ue),y)}else{let R;const{el:L,props:B}=d,{bm:ee,m:ue,parent:ce,root:Ae,type:Ue}=f,vt=Es(d);Vn(f,!1),ee&&ji(ee),!vt&&(R=B&&B.onVnodeBeforeMount)&&Rt(R,ce,d),Vn(f,!0);{Ae.ce&&Ae.ce._hasShadowRoot()&&Ae.ce._injectChildStyle(Ue,f.parent?f.parent.type:void 0);const At=f.subTree=Wu(f);I(null,At,m,E,f,y,w),d.el=At.el}if(ue&&et(ue,y),!vt&&(R=B&&B.onVnodeMounted)){const At=d;et(()=>Rt(R,ce,At),y)}(d.shapeFlag&256||ce&&Es(ce.vnode)&&ce.vnode.shapeFlag&256)&&f.a&&et(f.a,y),f.isMounted=!0,d=m=E=null}};f.scope.on();const b=f.effect=new Zf(C);f.scope.off();const _=f.update=b.run.bind(b),P=f.job=b.runIfDirty.bind(b);P.i=f,P.id=f.uid,b.scheduler=()=>ll(P),Vn(f,!0),_()},J=(f,d,m)=>{d.component=f;const E=f.vnode.props;f.vnode=d,f.next=null,Xv(f,d.props,E,m),n_(f,d.children,m),jt(),_d(f),qt()},de=(f,d,m,E,y,w,A,C,b=!1)=>{const _=f&&f.children,P=f?f.shapeFlag:0,R=d.children,{patchFlag:L,shapeFlag:B}=d;if(L>0){if(L&128){bi(_,R,m,E,y,w,A,C,b);return}else if(L&256){Ln(_,R,m,E,y,w,A,C,b);return}}B&8?(P&16&&Js(_,y,w),R!==_&&u(m,R)):P&16?B&16?bi(_,R,m,E,y,w,A,C,b):Js(_,y,w,!0):(P&8&&u(m,""),B&16&&Y(R,m,E,y,w,A,C,b))},Ln=(f,d,m,E,y,w,A,C,b)=>{f=f||qn,d=d||qn;const _=f.length,P=d.length,R=Math.min(_,P);let L;for(L=0;L<R;L++){const B=d[L]=b?Yt(d[L]):Ot(d[L]);I(f[L],B,m,null,y,w,A,C,b)}_>P?Js(f,y,w,!0,!1,R):Y(d,m,E,y,w,A,C,b,R)},bi=(f,d,m,E,y,w,A,C,b)=>{let _=0;const P=d.length;let R=f.length-1,L=P-1;for(;_<=R&&_<=L;){const B=f[_],ee=d[_]=b?Yt(d[_]):Ot(d[_]);if(er(B,ee))I(B,ee,m,null,y,w,A,C,b);else break;_++}for(;_<=R&&_<=L;){const B=f[R],ee=d[L]=b?Yt(d[L]):Ot(d[L]);if(er(B,ee))I(B,ee,m,null,y,w,A,C,b);else break;R--,L--}if(_>R){if(_<=L){const B=L+1,ee=B<P?d[B].el:E;for(;_<=L;)I(null,d[_]=b?Yt(d[_]):Ot(d[_]),m,ee,y,w,A,C,b),_++}}else if(_>L)for(;_<=R;)yt(f[_],y,w,!0),_++;else{const B=_,ee=_,ue=new Map;for(_=ee;_<=L;_++){const it=d[_]=b?Yt(d[_]):Ot(d[_]);it.key!=null&&ue.set(it.key,_)}let ce,Ae=0;const Ue=L-ee+1;let vt=!1,At=0;const Wt=new Array(Ue);for(_=0;_<Ue;_++)Wt[_]=0;for(_=B;_<=R;_++){const it=f[_];if(Ae>=Ue){yt(it,y,w,!0);continue}let kt;if(it.key!=null)kt=ue.get(it.key);else for(ce=ee;ce<=L;ce++)if(Wt[ce-ee]===0&&er(it,d[ce])){kt=ce;break}kt===void 0?yt(it,y,w,!0):(Wt[kt-ee]=_+1,kt>=At?At=kt:vt=!0,I(it,d[kt],m,null,y,w,A,C,b),Ae++)}const Nu=vt?o_(Wt):qn;for(ce=Nu.length-1,_=Ue-1;_>=0;_--){const it=ee+_,kt=d[it],Du=d[it+1],Ou=it+1<P?Du.el||Er(Du):E;Wt[_]===0?I(null,kt,m,Ou,y,w,A,C,b):vt&&(ce<0||_!==Nu[ce]?Fn(kt,m,Ou,2):ce--)}}},Fn=(f,d,m,E,y=null)=>{const{el:w,type:A,transition:C,children:b,shapeFlag:_}=f;if(_&6){Fn(f.component.subTree,d,m,E);return}if(_&128){f.suspense.move(d,m,E);return}if(_&64){A.move(f,d,m,Xs);return}if(A===Ie){s(w,d,m);for(let R=0;R<b.length;R++)Fn(b[R],d,m,E);s(f.anchor,d,m);return}if(A===La){U(f,d,m);return}if(E!==2&&_&1&&C)if(E===0)C.persisted&&!w[xa]?s(w,d,m):(C.beforeEnter(w),s(w,d,m),et(()=>C.enter(w),y));else{const{leave:R,delayLeave:L,afterLeave:B}=C,ee=()=>{f.ctx.isUnmounted?r(w):s(w,d,m)},ue=()=>{const ce=w._isLeaving||!!w[xa];w._isLeaving&&w[xa](!0),C.persisted&&!ce?ee():R(w,()=>{ee(),B&&B()})};L?L(w,ee,ue):ue()}else s(w,d,m)},yt=(f,d,m,E=!1,y=!1)=>{const{type:w,props:A,ref:C,children:b,dynamicChildren:_,shapeFlag:P,patchFlag:R,dirs:L,cacheIndex:B,memo:ee}=f;if((R===-2||_&&_.hasOnce)&&(y=!1),C!=null&&(jt(),_r(C,null,m,f,!0),qt()),B!=null&&(!f.ctx||f.ctx===d)&&(d.renderCache[B]=void 0),P&256&&d.ctx.deactivate(f))return;const ue=P&1&&L,ce=!Es(f);let Ae;if(ce&&(Ae=A&&A.onVnodeBeforeUnmount)&&Rt(Ae,d,f),P&6)Sy(f.component,m,E);else{if(P&128){f.suspense.unmount(m,E);return}ue&&Un(f,null,d,"beforeUnmount"),P&64?f.type.remove(f,d,m,Xs,E):_&&!_.hasOnce&&(w!==Ie||R>0&&R&64)?Js(_,d,m,!1,!0):(w===Ie&&R&384||!y&&P&16)&&Js(b,d,m),E&&Au(f)}const Ue=ee!=null&&B==null;(ce&&(Ae=A&&A.onVnodeUnmounted)||ue||Ue)&&et(()=>{Ae&&Rt(Ae,d,f),ue&&Un(f,null,d,"unmounted"),Ue&&(f.el=null)},m)},Au=f=>{const{type:d,el:m,anchor:E,transition:y}=f,w=d===Ie;if(w&&!y){ku(m,E);return}if(d===La){D(f),y&&!y.persisted&&y.afterLeave&&y.afterLeave();return}const A=w?hc(f):f,C=()=>{w?h(m)&&ku(m,E):r(m),y&&!y.persisted&&y.afterLeave&&y.afterLeave()};if(A&&A.shapeFlag&1&&y&&!y.persisted){const{leave:b,delayLeave:_}=y,P=A.el,R=()=>b(P,C);_?_(P,C,R):R()}else C()},ku=(f,d)=>{let m;for(;f!==d;)m=p(f),r(f),f=m;r(d)},Sy=(f,d,m)=>{const{bum:E,scope:y,job:w,subTree:A,um:C,m:b,a:_}=f;Yu(b),Yu(_),E&&ji(E),y.stop(),w?(w.flags|=8,yt(A,f,d,m)):A&&(A.transition=f.vnode.transition,yt(A,f,d,m)),C&&et(C,d);const P=()=>{f.isUnmounted=!0};P.flags=16,et(P,d)},Js=(f,d,m,E=!1,y=!1,w=0)=>{for(let A=w;A<f.length;A++)yt(f[A],d,m,E,y)},Ci=f=>{if(f.shapeFlag&6)return Ci(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const d=p(f.anchor||f.el),m=d&&d[Iv];return m?p(m):d},Ru=(f,d,m)=>{const E=f&&d._vnode?void 0:f&&f.component?f.component.uid:d_();mv(()=>{f==null?d._vnode&&yt(d._vnode,null,null,!0):I(d._vnode||null,f,d,null,null,null,m),d._vnode=f},E)},Xs={p:I,um:yt,m:Fn,r:Au,mt:Ys,mc:Y,pc:de,pbc:Ee,n:Ci,o:t};return{render:Ru,hydrate:void 0,createApp:qv(Ru)}}function Ma({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Vn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function i_(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Kd(t,e,n=!1){const s=t.children,r=e.children;if(V(s)&&V(r))for(let i=0;i<s.length;i++){const o=s[i];let a=r[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[i]=Yt(r[i]),a.el=o.el),!n&&a.patchFlag!==-2&&Kd(o,a)),a.type===Ko&&(a.patchFlag===-1&&(a=r[i]=Yt(a)),a.el=o.el),a.type===mt&&!a.el&&(a.el=o.el)}}function o_(t){const e=t.slice(),n=[0];let s,r,i,o,a;const c=t.length;for(s=0;s<c;s++){const l=t[s];if(l!==0){if(r=n[n.length-1],t[r]<l){e[s]=r,n.push(s);continue}for(i=0,o=n.length-1;i<o;)a=i+o>>1,t[n[a]]<l?i=a+1:o=a;l<t[n[i]]&&(i>0&&(e[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=e[o];return n}function zd(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:zd(e)}function Yu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Er(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return Er(e.subTree);const n=t.suspense;return n&&n.activeBranch?Er(n.activeBranch):null}const Wd=t=>t.__isSuspense,a_=Symbol("_deferredEnter");function c_(t,e){e&&e.pendingBranch?V(t)?e.effects.push(...t):e.effects.push(t):gv(t)}const Ie=Symbol.for("v-fgt"),Ko=Symbol.for("v-txt"),mt=Symbol.for("v-cmt"),La=Symbol.for("v-stc"),sn=[];let ot=null;function te(t=!1){sn.push(ot=t?null:[])}function dl(){sn.pop(),ot=sn[sn.length-1]||null}let xr=1;function Ju(t,e=!1){xr+=t,t<0&&ot&&e&&(ot.hasOnce=!0)}function Gd(t){return t.dynamicChildren=xr>0?ot||qn:null,dl(),xr>0&&ot&&ot.push(t),t}function ge(t,e,n,s,r,i){return Gd(he(t,e,n,s,r,i,!0))}function _n(t,e,n,s,r){return Gd(ct(t,e,n,s,r,!0))}function zo(t){return t?t.__v_isVNode===!0:!1}function er(t,e){return t.type===e.type&&t.key===e.key}const Qd=({key:t})=>t??null,Ki=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Te(t)||Se(t)||z(t)?{i:We,r:t,k:e,f:!!n}:t:null);function he(t,e=null,n=null,s=0,r=null,i=t===Ie?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Qd(e),ref:e&&Ki(e),scopeId:Id,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:We};return a?(co(c,n),i&128&&t.normalize(c)):n&&(c.shapeFlag|=Te(n)?8:16),xr>0&&!o&&ot&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&ot.push(c),c}const ct=l_;function l_(t,e=null,n=null,s=0,r=null,i=!1){if((!t||t===Mv)&&(t=mt),zo(t)){const a=Rs(t,e,!0);return n&&co(a,n),xr>0&&!i&&ot&&(a.shapeFlag&6?ot[ot.indexOf(t)]=a:ot.push(a)),a.patchFlag=-2,a}if(__(t)&&(t=t.__vccOpts),e){e=u_(e);let{class:a,style:c}=e;a&&!Te(a)&&(e.class=tl(a)),le(c)&&(Bo(c)&&!V(c)&&(c=xe({},c)),e.style=Bs(c))}const o=Te(t)?1:Wd(t)?128:qo(t)?64:le(t)?4:z(t)?2:0;return he(t,e,n,s,r,o,i,!0)}function u_(t){return t?Bo(t)?xe({},t):Vd(t)?xe({},t[ep]||t):t:null}function Rs(t,e,n=!1,s=!1){const{props:r,ref:i,patchFlag:o,children:a,transition:c}=t,l=e?h_(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:l,key:l&&Qd(l),ref:e&&e.ref?n&&i?V(i)?i.concat(Ki(e)):[i,Ki(e)]:Ki(e):i,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==Ie?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:c,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Rs(t.ssContent),ssFallback:t.ssFallback&&Rs(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return c&&s&&vr(u,c.clone(u)),u}function ys(t=" ",e=0){return ct(Ko,null,t,e)}function ao(t="",e=!1){return e?(te(),_n(mt,null,t)):ct(mt,null,t)}function Ot(t){return t==null||typeof t=="boolean"?ct(mt):V(t)?ct(Ie,null,t.slice()):zo(t)?Yt(t):ct(Ko,null,String(t))}function Yt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Rs(t)}function co(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(V(e))n=16;else if(typeof e=="object")if(s&65){const r=e.default;r&&(r._c&&(r._d=!1),co(t,r()),r._c&&(r._d=!0));return}else{n=32;const r=e._;!r&&!Vd(e)?e._ctx=We:r===3&&We&&(We.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(z(e)){if(s&65){co(t,{default:e});return}e={default:e,_ctx:We},n=32}else e=String(e),s&64?(n=16,e=[ys(e)]):n=8;t.children=e,t.shapeFlag|=n}function h_(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const r in s)if(r==="class")e.class!==s.class&&(e.class=tl([e.class,s.class]));else if(r==="style")e.style=Bs([e.style,s.style]);else if(Po(r)){const i=e[r],o=s[r];o&&i!==o&&!(V(i)&&i.includes(o))?e[r]=i?[].concat(i,o):o:o==null&&i==null&&!Mo(r)&&(e[r]=o)}else r!==""&&(e[r]=s[r])}return e}function Rt(t,e,n,s=null){Tt(t,e,7,[n,s])}const f_=xd();let Yd=0;function d_(){return Yd}function p_(t,e,n){const s=t.type,r=(e?e.appContext:t.appContext)||f_,i={uid:Yd++,vnode:t,type:s,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Yf(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Bd(s,r),emitsOptions:Pd(s,r),emit:null,emitted:null,propsDefaults:fe,inheritAttrs:s.inheritAttrs,ctx:fe,data:fe,props:fe,attrs:fe,slots:fe,refs:fe,setupState:fe,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=e?e.root:i,i.emit=Kv.bind(null,i),t.ce&&t.ce(i),i}let nt=null;const Jd=()=>nt||We;let lo,Pr;{const t=Uo(),e=(n,s)=>{let r;return(r=t[n])||(r=t[n]=[]),r.push(s),i=>{r.length>1?r.forEach(o=>o(i)):r[0](i)}};lo=e("__VUE_INSTANCE_SETTERS__",n=>nt=n),Pr=e("__VUE_SSR_SETTERS__",n=>Mr=n)}const ni=t=>{const e=nt;return lo(t),t.scope.on(),()=>{t.scope.off(),lo(e)}},Xu=()=>{nt&&nt.scope.off(),lo(null)};function Xd(t){return t.vnode.shapeFlag&4}let Mr=!1;function g_(t,e=!1,n=!1){e&&Pr(e);const{props:s,children:r}=t.vnode,i=Xd(t);Jv(t,s,i,e),t_(t,r,n||e);const o=i?m_(t,e):void 0;return e&&Pr(!1),o}function m_(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Lv);const{setup:s}=n;if(s){jt();const r=t.setupContext=s.length>1?v_(t):null,i=ni(t),o=ei(s,t,0,[t.props,r]),a=jf(o);if(qt(),i(),(a||t.sp)&&!Es(t)&&Cd(t),a){if(o.then(Xu,Xu),e)return o.then(c=>{Pr(!0);try{Zu(t,c,e)}finally{Pr(!1)}}).catch(c=>{jo(c,t,0,void 0,!0),t.ssrRender=(l,u)=>u("<!---->")});t.asyncDep=o}else Zu(t,o)}else Zd(t)}function Zu(t,e,n){z(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:le(e)&&(t.setupState=gd(e)),Zd(t)}function Zd(t,e,n){const s=t.type;t.render||(t.render=s.render||Ft);{const r=ni(t);jt();try{Fv(t)}finally{qt(),r()}}}const ep=Symbol(),y_={get(t,e){return He(t,"get",""),e===ep?t:t[e]}};function v_(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,y_),slots:t.slots,emit:t.emit,expose:e}}function Wo(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(gd(cl(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in wr)return wr[n](t)},has(e,n){return n in e||n in wr}})):t.proxy}function __(t){return z(t)&&"__vccOpts"in t}const tp=(t,e)=>uv(t,e,Mr),w_="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let mc;const eh=typeof window<"u"&&window.trustedTypes;if(eh)try{mc=eh.createPolicy("vue",{createHTML:t=>t})}catch{}const np=mc?t=>mc.createHTML(t):t=>t,E_="http://www.w3.org/2000/svg",I_="http://www.w3.org/1998/Math/MathML",Qt=typeof document<"u"?document:null,th=Qt&&Qt.createElement("template"),T_={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const r=e==="svg"?Qt.createElementNS(E_,t):e==="mathml"?Qt.createElementNS(I_,t):n?Qt.createElement(t,{is:n}):Qt.createElement(t);return t==="select"&&s&&s.multiple!=null&&r.setAttribute("multiple",s.multiple),r},createText:t=>Qt.createTextNode(t),createComment:t=>Qt.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Qt.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,r,i){const o=n?n.previousSibling:e.lastChild;if(r&&(r===i||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),n),!(r===i||!(r=r.nextSibling)););else{th.innerHTML=np(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=th.content;if(s==="svg"||s==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},S_=Symbol("_vtc");function b_(t,e,n){const s=t[S_];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const nh=Symbol("_vod"),C_=Symbol("_vsh"),A_=Symbol(""),k_=/(?:^|;)\s*display\s*:/;function R_(t,e,n){const s=t.style,r=Te(n);let i=!1;if(n&&!r){if(e)if(Te(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&cr(s,a,"")}else for(const o in e)n[o]==null&&cr(s,o,"");for(const o in n){o==="display"&&(i=!0);const a=n[o];a!=null?D_(t,o,!Te(e)&&e?e[o]:void 0,a)||cr(s,o,a):cr(s,o,"")}}else if(r){if(e!==n){const o=s[A_];o&&(n+=";"+o),s.cssText=n,i=k_.test(n)}}else e&&t.removeAttribute("style");nh in t&&((!r||e!==n)&&(t[nh]=i?s.display:""),t[C_]&&(s.display="none"))}const Ni=/\s*!important$/;function cr(t,e,n){if(V(n))n.forEach(s=>cr(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))Ni.test(n)?t.setProperty(e,n.replace(Ni,""),"important"):t.setProperty(e,n);else{const s=N_(t,e);Ni.test(n)?t.setProperty(os(s),n.replace(Ni,""),"important"):t[s]=n}}const sh=["Webkit","Moz","ms"],Fa={};function N_(t,e){const n=Fa[e];if(n)return n;let s=Et(e);if(s!=="filter"&&s in t)return Fa[e]=s;s=Kf(s);for(let r=0;r<sh.length;r++){const i=sh[r]+s;if(i in t)return Fa[e]=i}return e}function D_(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Te(s)&&n===s}const rh="http://www.w3.org/1999/xlink";function ih(t,e,n,s,r,i=My(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(rh,e.slice(6,e.length)):t.setAttributeNS(rh,e,n):n==null||i&&!Wf(n)?t.removeAttribute(e):t.setAttribute(e,i?"":ut(n)?String(n):n)}function oh(t,e,n,s,r){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?np(n):n);return}const i=t.tagName;if(e==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?t.getAttribute("value")||"":t.value,c=n==null?t.type==="checkbox"?"on":"":String(n);(a!==c||!("_value"in t))&&(t.value=c),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=Wf(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(r||e)}function jn(t,e,n,s){t.addEventListener(e,n,s)}function O_(t,e,n,s){t.removeEventListener(e,n,s)}const ah=Symbol("_vei");function x_(t,e,n,s,r=null){const i=t[ah]||(t[ah]={}),o=i[e];if(s&&o)o.value=s;else{const[a,c]=L_(e);if(s){const l=i[e]=V_(s,r);jn(t,a,l,c)}else o&&(O_(t,a,o,c),i[e]=void 0)}}const P_=/(Once|Passive|Capture)$/,M_=/^on:?(?:Once|Passive|Capture)$/;function L_(t){let e,n;for(;(n=t.match(P_))&&!M_.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):os(t.slice(2)),e]}let Ua=0;const F_=Promise.resolve(),U_=()=>Ua||(F_.then(()=>Ua=0),Ua=Date.now());function V_(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const r=n.value;if(V(r)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=r.slice(),a=[s];for(let c=0;c<o.length&&!s._stopped;c++){const l=o[c];l&&Tt(l,e,5,a)}}else Tt(r,e,5,[s])};return n.value=t,n.attached=U_(),n}const ch=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,$_=(t,e,n,s,r,i)=>{const o=r==="svg";e==="class"?b_(t,s,o):e==="style"?R_(t,n,s):Po(e)?Mo(e)||x_(t,e,n,s,i):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):B_(t,e,s,o))?(oh(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&ih(t,e,s,o,i,e!=="value")):t._isVueCE&&(j_(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Te(s)))?oh(t,Et(e),s,i,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),ih(t,e,s,o))};function B_(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&ch(e)&&z(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=t.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return ch(e)&&Te(n)?!1:e in t}function j_(t,e){const n=t._def.props;if(!n)return!1;const s=Et(e);return Array.isArray(n)?n.some(r=>Et(r)===s):Object.keys(n).some(r=>Et(r)===s)}const uo=t=>{const e=t.props["onUpdate:modelValue"]||!1;return V(e)?n=>ji(e,n):e};function q_(t){t.target.composing=!0}function lh(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Hn=Symbol("_assign"),Di=Symbol("_initialValue");function Va(t,e,n){return e&&(t=t.trim()),n&&(t=el(t)),t}const H_={created(t,{modifiers:{lazy:e,trim:n,number:s}},r){t.parentNode&&(t.type==="text"?t[Di]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Di]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Hn]=uo(r);const i=s||r.props&&r.props.type==="number";jn(t,e?"change":"input",o=>{o.target.composing||t[Hn](Va(t.value,n,i))}),(n||i)&&jn(t,"change",()=>{t.value=Va(t.value,n,i)}),e||(jn(t,"compositionstart",q_),jn(t,"compositionend",lh),jn(t,"change",lh))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const r=e??"",i=t[Di];delete t[Di],i!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==i?t[Hn](Va(t.value,n,s)):t.value=r},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:r,number:i}},o){if(t[Hn]=uo(o),t.composing)return;const a=(i||t.type==="number")&&!/^0\d/.test(t.value)?el(t.value):t.value,c=e??"";if(a===c)return;const l=t.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===t&&t.type!=="range"&&(s&&e===n||r&&t.value.trim()===c)||(t.value=c)}},tr={created(t,{value:e},n){t.checked=ks(e,n.props.value),t[Hn]=uo(n),jn(t,"change",()=>{t[Hn](K_(t))})},beforeUpdate(t,{value:e,oldValue:n},s){t[Hn]=uo(s),e!==n&&(t.checked=ks(e,s.props.value))}};function K_(t){return"_value"in t?t._value:t.value}const z_=xe({patchProp:$_},T_);let uh;function W_(){return uh||(uh=s_(z_))}const G_=((...t)=>{const e=W_().createApp(...t),{mount:n}=e;return e.mount=s=>{const r=Y_(s);if(!r)return;const i=e._component;!z(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=n(r,!1,Q_(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function Q_(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Y_(t){return Te(t)?document.querySelector(t):t}/*!
 * pinia v3.0.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let sp;const Go=t=>sp=t,rp=Symbol();function yc(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Ir;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Ir||(Ir={}));function J_(){const t=Jf(!0),e=t.run(()=>pd({}));let n=[],s=[];const r=cl({install(i){Go(r),r._a=i,i.provide(rp,r),i.config.globalProperties.$pinia=r,s.forEach(o=>n.push(o)),s=[]},use(i){return this._a?n.push(i):s.push(i),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return r}const ip=()=>{};function hh(t,e,n,s=ip){t.add(e);const r=()=>{t.delete(e)&&s()};return!n&&Xf()&&Uy(r),r}function ps(t,...e){t.forEach(n=>{n(...e)})}const X_=t=>t(),fh=Symbol(),$a=Symbol();function vc(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],r=t[n];yc(r)&&yc(s)&&t.hasOwnProperty(n)&&!Se(s)&&!Ut(s)?t[n]=vc(r,s):t[n]=s}return t}const Z_=Symbol();function ew(t){return!yc(t)||!Object.prototype.hasOwnProperty.call(t,Z_)}const{assign:mn}=Object;function tw(t){return!!(Se(t)&&t.effect)}function nw(t,e,n,s){const{state:r,actions:i,getters:o}=e,a=n.state.value[t];let c;function l(){a||(n.state.value[t]=r?r():{});const u=ov(n.state.value[t]);return mn(u,i,Object.keys(o||{}).reduce((h,p)=>(h[p]=cl(tp(()=>{Go(n);const g=n._s.get(t);return o[p].call(g,g)})),h),{}))}return c=op(t,l,e,n,s,!0),c}function op(t,e,n={},s,r,i){let o;const a=mn({actions:{}},n),c={deep:!0};let l,u,h=new Set,p=new Set,g;const S=s.state.value[t];!i&&!S&&(s.state.value[t]={});let I;function N(Y){let G;l=u=!1,typeof Y=="function"?(Y(s.state.value[t]),G={type:Ir.patchFunction,storeId:t,events:g}):(vc(s.state.value[t],Y),G={type:Ir.patchObject,payload:Y,storeId:t,events:g});const Ee=I=Symbol();yd().then(()=>{I===Ee&&(l=!0)}),u=!0,ps(h,G,s.state.value[t])}const $=i?function(){const{state:G}=n,Ee=G?G():{};this.$patch(ft=>{mn(ft,Ee)})}:ip;function M(){o.stop(),h.clear(),p.clear(),s._s.delete(t)}const U=(Y,G="")=>{if(fh in Y)return Y[$a]=G,Y;const Ee=function(){Go(s);const ft=Array.from(arguments),Ct=new Set,dn=new Set;function Ys(J){Ct.add(J)}function Si(J){dn.add(J)}ps(p,{args:ft,name:Ee[$a],store:Q,after:Ys,onError:Si});let Ce;try{Ce=Y.apply(this&&this.$id===t?this:Q,ft)}catch(J){throw ps(dn,J),J}return Ce instanceof Promise?Ce.then(J=>(ps(Ct,J),J)).catch(J=>(ps(dn,J),Promise.reject(J))):(ps(Ct,Ce),Ce)};return Ee[fh]=!0,Ee[$a]=G,Ee},D={_p:s,$id:t,$onAction:hh.bind(null,p),$patch:N,$reset:$,$subscribe(Y,G={}){const Ee=hh(h,Y,G.detached,()=>ft()),ft=o.run(()=>qi(()=>s.state.value[t],Ct=>{(G.flush==="sync"?u:l)&&Y({storeId:t,type:Ir.direct,events:g},Ct)},mn({},c,G)));return Ee},$dispose:M},Q=$o(D);s._s.set(t,Q);const we=(s._a&&s._a.runWithContext||X_)(()=>s._e.run(()=>(o=Jf()).run(()=>e({action:U}))));for(const Y in we){const G=we[Y];if(Se(G)&&!tw(G)||Ut(G))i||(S&&ew(G)&&(Se(G)?G.value=S[Y]:vc(G,S[Y])),s.state.value[t][Y]=G);else if(typeof G=="function"){const Ee=U(G,Y);we[Y]=Ee,a.actions[Y]=G}}return mn(Q,we),mn(se(Q),we),Object.defineProperty(Q,"$state",{get:()=>s.state.value[t],set:Y=>{N(G=>{mn(G,Y)})}}),s._p.forEach(Y=>{mn(Q,o.run(()=>Y({store:Q,app:s._a,pinia:s,options:a})))}),S&&i&&n.hydrate&&n.hydrate(Q.$state,S),l=!0,u=!0,Q}/*! #__NO_SIDE_EFFECTS__ */function sw(t,e,n){let s;const r=typeof e=="function";s=r?n:e;function i(o,a){const c=vv();return o=o||(c?yr(rp,null):null),o&&Go(o),o=sp,o._s.has(t)||(r?op(t,e,s,o):nw(t,s,o)),o._s.get(t)}return i.$id=t,i}function rw(t,e){if(t==null)return;let n=t;for(let s=0;s<e.length;s++){if(n===void 0||n[e[s]]===void 0)return;if(n===null||n[e[s]]===null)return null;n=n[e[s]]}return n}function pl(t,e,n){if(n.length===0)return e;const s=n[0];return n.length>1&&(e=pl(typeof t!="object"||t===null||!Object.prototype.hasOwnProperty.call(t,s)?Number.isInteger(Number(n[1]))?[]:{}:t[s],e,Array.prototype.slice.call(n,1))),Number.isInteger(Number(s))&&Array.isArray(t)?t.slice()[s]:Object.assign({},t,{[s]:e})}function ap(t,e){if(t==null||e.length===0)return t;if(e.length===1){if(t==null)return t;if(Number.isInteger(e[0])&&Array.isArray(t))return Array.prototype.slice.call(t,0).splice(e[0],1);const n={};for(const s in t)n[s]=t[s];return delete n[e[0]],n}if(t[e[0]]==null){if(Number.isInteger(e[0])&&Array.isArray(t))return Array.prototype.concat.call([],t);const n={};for(const s in t)n[s]=t[s];return n}return pl(t,ap(t[e[0]],Array.prototype.slice.call(e,1)),[e[0]])}function cp(t,e){return e.map(n=>n.split(".")).map(n=>[n,rw(t,n)]).filter(n=>n[1]!==void 0).reduce((n,s)=>pl(n,s[1],s[0]),{})}function lp(t,e){return e.map(n=>n.split(".")).reduce((n,s)=>ap(n,s),t)}function dh(t,{storage:e,serializer:n,key:s,debug:r,pick:i,omit:o,beforeHydrate:a,afterHydrate:c},l,u=!0){try{u&&(a==null||a(l));const h=e.getItem(s);if(h){const p=n.deserialize(h),g=i?cp(p,i):p,S=o?lp(g,o):g;t.$patch(S)}u&&(c==null||c(l))}catch(h){r&&console.error("[pinia-plugin-persistedstate]",h)}}function ph(t,{storage:e,serializer:n,key:s,debug:r,pick:i,omit:o}){try{const a=i?cp(t,i):t,c=o?lp(a,o):a,l=n.serialize(c);e.setItem(s,l)}catch(a){r&&console.error("[pinia-plugin-persistedstate]",a)}}function iw(t,e){return typeof t=="function"?t(e):typeof t=="string"?t:e}function ow(t,e,n){const{pinia:s,store:r,options:{persist:i=n}}=t;if(!i)return;// v8 ignore if -- @preserve
if(!(r.$id in s.state.value)){const a=s._s.get(r.$id.replace("__hot:",""));a&&Promise.resolve().then(()=>a.$persist());return}const o=(Array.isArray(i)?i:i===!0?[{}]:[i]).map(e);r.$hydrate=({runHooks:a=!0}={})=>{o.forEach(c=>{dh(r,c,t,a)})},r.$persist=()=>{o.forEach(a=>{ph(r.$state,a)})},o.forEach(a=>{dh(r,a,t),r.$subscribe((c,l)=>ph(l,a),{detached:!0})})}function aw(t={}){return function(e){ow(e,n=>{const s=iw(n.key,e.store.$id);return{key:(t.key?t.key:r=>r)(s),debug:n.debug??t.debug??!1,serializer:n.serializer??t.serializer??{serialize:r=>JSON.stringify(r),deserialize:r=>JSON.parse(r)},storage:n.storage??t.storage??window.localStorage,beforeHydrate:n.beforeHydrate??t.beforeHydrate,afterHydrate:n.afterHydrate??t.afterHydrate,pick:n.pick,omit:n.omit}},t.auto??!1)}}var cw=aw();const gh=["Hot","Cold"];var mh={};/**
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
 */const up=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let r=t.charCodeAt(s);r<128?e[n++]=r:r<2048?(e[n++]=r>>6|192,e[n++]=r&63|128):(r&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=r>>18|240,e[n++]=r>>12&63|128,e[n++]=r>>6&63|128,e[n++]=r&63|128):(e[n++]=r>>12|224,e[n++]=r>>6&63|128,e[n++]=r&63|128)}return e},lw=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const r=t[n++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=t[n++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=t[n++],o=t[n++],a=t[n++],c=((r&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},hp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<t.length;r+=3){const i=t[r],o=r+1<t.length,a=o?t[r+1]:0,c=r+2<t.length,l=c?t[r+2]:0,u=i>>2,h=(i&3)<<4|a>>4;let p=(a&15)<<2|l>>6,g=l&63;c||(g=64,o||(p=64)),s.push(n[u],n[h],n[p],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(up(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):lw(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<t.length;){const i=n[t.charAt(r++)],a=r<t.length?n[t.charAt(r)]:0;++r;const l=r<t.length?n[t.charAt(r)]:64;++r;const h=r<t.length?n[t.charAt(r)]:64;if(++r,i==null||a==null||l==null||h==null)throw new uw;const p=i<<2|a>>4;if(s.push(p),l!==64){const g=a<<4&240|l>>2;if(s.push(g),h!==64){const S=l<<6&192|h;s.push(S)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class uw extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const hw=function(t){const e=up(t);return hp.encodeByteArray(e,!0)},ho=function(t){return hw(t).replace(/\./g,"")},fp=function(t){try{return hp.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function fw(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const dw=()=>fw().__FIREBASE_DEFAULTS__,pw=()=>{if(typeof process>"u"||typeof mh>"u")return;const t=mh.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},gw=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&fp(t[1]);return e&&JSON.parse(e)},gl=()=>{try{return dw()||pw()||gw()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},dp=t=>{var e,n;return(n=(e=gl())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},mw=t=>{const e=dp(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},pp=()=>{var t;return(t=gl())===null||t===void 0?void 0:t.config},gp=t=>{var e;return(e=gl())===null||e===void 0?void 0:e[`_${t}`]};/**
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
 */class yw{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function vw(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",r=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},t);return[ho(JSON.stringify(n)),ho(JSON.stringify(o)),""].join(".")}/**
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
 */function Je(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function _w(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Je())}function ww(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Ew(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Iw(){const t=Je();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Tw(){try{return typeof indexedDB=="object"}catch{return!1}}function Sw(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},r.onupgradeneeded=()=>{n=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){e(n)}})}/**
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
 */const bw="FirebaseError";class fn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=bw,Object.setPrototypeOf(this,fn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,si.prototype.create)}}class si{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?Cw(i,s):"Error",a=`${this.serviceName}: ${o} (${r}).`;return new fn(r,a,s)}}function Cw(t,e){return t.replace(Aw,(n,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const Aw=/\{\$([^}]+)}/g;function kw(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function fo(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const r of n){if(!s.includes(r))return!1;const i=t[r],o=e[r];if(yh(i)&&yh(o)){if(!fo(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!n.includes(r))return!1;return!0}function yh(t){return t!==null&&typeof t=="object"}/**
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
 */function ri(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Rw(t,e){const n=new Nw(t,e);return n.subscribe.bind(n)}class Nw{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let r;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");Dw(e,["next","error","complete"])?r=e:r={next:e,error:n,complete:s},r.next===void 0&&(r.next=Ba),r.error===void 0&&(r.error=Ba),r.complete===void 0&&(r.complete=Ba);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Dw(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Ba(){}/**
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
 */function rt(t){return t&&t._delegate?t._delegate:t}class es{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Bn="[DEFAULT]";/**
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
 */class Ow{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new yw;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:n});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Pw(e))try{this.getOrInitializeService({instanceIdentifier:Bn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Bn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Bn){return this.instances.has(e)}getOptions(e=Bn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);s===a&&o.resolve(r)}return r}onInit(e,n){var s;const r=this.normalizeInstanceIdentifier(n),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const r of s)try{r(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:xw(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Bn){return this.component?this.component.multipleInstances?e:Bn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function xw(t){return t===Bn?void 0:t}function Pw(t){return t.instantiationMode==="EAGER"}/**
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
 */class Mw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Ow(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var re;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(re||(re={}));const Lw={debug:re.DEBUG,verbose:re.VERBOSE,info:re.INFO,warn:re.WARN,error:re.ERROR,silent:re.SILENT},Fw=re.INFO,Uw={[re.DEBUG]:"log",[re.VERBOSE]:"log",[re.INFO]:"info",[re.WARN]:"warn",[re.ERROR]:"error"},Vw=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),r=Uw[e];if(r)console[r](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ml{constructor(e){this.name=e,this._logLevel=Fw,this._logHandler=Vw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in re))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Lw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,re.DEBUG,...e),this._logHandler(this,re.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,re.VERBOSE,...e),this._logHandler(this,re.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,re.INFO,...e),this._logHandler(this,re.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,re.WARN,...e),this._logHandler(this,re.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,re.ERROR,...e),this._logHandler(this,re.ERROR,...e)}}const $w=(t,e)=>e.some(n=>t instanceof n);let vh,_h;function Bw(){return vh||(vh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function jw(){return _h||(_h=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const mp=new WeakMap,_c=new WeakMap,yp=new WeakMap,ja=new WeakMap,yl=new WeakMap;function qw(t){const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(bn(t.result)),r()},o=()=>{s(t.error),r()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&mp.set(n,t)}).catch(()=>{}),yl.set(e,t),e}function Hw(t){if(_c.has(t))return;const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),r()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});_c.set(t,e)}let wc={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return _c.get(t);if(e==="objectStoreNames")return t.objectStoreNames||yp.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return bn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Kw(t){wc=t(wc)}function zw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(qa(this),e,...n);return yp.set(s,e.sort?e.sort():[e]),bn(s)}:jw().includes(t)?function(...e){return t.apply(qa(this),e),bn(mp.get(this))}:function(...e){return bn(t.apply(qa(this),e))}}function Ww(t){return typeof t=="function"?zw(t):(t instanceof IDBTransaction&&Hw(t),$w(t,Bw())?new Proxy(t,wc):t)}function bn(t){if(t instanceof IDBRequest)return qw(t);if(ja.has(t))return ja.get(t);const e=Ww(t);return e!==t&&(ja.set(t,e),yl.set(e,t)),e}const qa=t=>yl.get(t);function Gw(t,e,{blocked:n,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(t,e),a=bn(o);return s&&o.addEventListener("upgradeneeded",c=>{s(bn(o.result),c.oldVersion,c.newVersion,bn(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),r&&c.addEventListener("versionchange",l=>r(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}const Qw=["get","getKey","getAll","getAllKeys","count"],Yw=["put","add","delete","clear"],Ha=new Map;function wh(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ha.get(e))return Ha.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,r=Yw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Qw.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,r?"readwrite":"readonly");let l=c.store;return s&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),r&&c.done]))[0]};return Ha.set(e,i),i}Kw(t=>({...t,get:(e,n,s)=>wh(e,n)||t.get(e,n,s),has:(e,n)=>!!wh(e,n)||t.has(e,n)}));/**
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
 */class Jw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Xw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Xw(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ec="@firebase/app",Eh="0.9.13";/**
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
 */const ts=new ml("@firebase/app"),Zw="@firebase/app-compat",eE="@firebase/analytics-compat",tE="@firebase/analytics",nE="@firebase/app-check-compat",sE="@firebase/app-check",rE="@firebase/auth",iE="@firebase/auth-compat",oE="@firebase/database",aE="@firebase/database-compat",cE="@firebase/functions",lE="@firebase/functions-compat",uE="@firebase/installations",hE="@firebase/installations-compat",fE="@firebase/messaging",dE="@firebase/messaging-compat",pE="@firebase/performance",gE="@firebase/performance-compat",mE="@firebase/remote-config",yE="@firebase/remote-config-compat",vE="@firebase/storage",_E="@firebase/storage-compat",wE="@firebase/firestore",EE="@firebase/firestore-compat",IE="firebase",TE="9.23.0";/**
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
 */const Ic="[DEFAULT]",SE={[Ec]:"fire-core",[Zw]:"fire-core-compat",[tE]:"fire-analytics",[eE]:"fire-analytics-compat",[sE]:"fire-app-check",[nE]:"fire-app-check-compat",[rE]:"fire-auth",[iE]:"fire-auth-compat",[oE]:"fire-rtdb",[aE]:"fire-rtdb-compat",[cE]:"fire-fn",[lE]:"fire-fn-compat",[uE]:"fire-iid",[hE]:"fire-iid-compat",[fE]:"fire-fcm",[dE]:"fire-fcm-compat",[pE]:"fire-perf",[gE]:"fire-perf-compat",[mE]:"fire-rc",[yE]:"fire-rc-compat",[vE]:"fire-gcs",[_E]:"fire-gcs-compat",[wE]:"fire-fst",[EE]:"fire-fst-compat","fire-js":"fire-js",[IE]:"fire-js-all"};/**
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
 */const po=new Map,Tc=new Map;function bE(t,e){try{t.container.addComponent(e)}catch(n){ts.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ns(t){const e=t.name;if(Tc.has(e))return ts.debug(`There were multiple attempts to register component ${e}.`),!1;Tc.set(e,t);for(const n of po.values())bE(n,t);return!0}function vl(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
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
 */const CE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},Cn=new si("app","Firebase",CE);/**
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
 */class AE{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new es("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Cn.create("app-deleted",{appName:this._name})}}/**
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
 */const js=TE;function vp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Ic,automaticDataCollectionEnabled:!1},e),r=s.name;if(typeof r!="string"||!r)throw Cn.create("bad-app-name",{appName:String(r)});if(n||(n=pp()),!n)throw Cn.create("no-options");const i=po.get(r);if(i){if(fo(n,i.options)&&fo(s,i.config))return i;throw Cn.create("duplicate-app",{appName:r})}const o=new Mw(r);for(const c of Tc.values())o.addComponent(c);const a=new AE(n,s,o);return po.set(r,a),a}function _p(t=Ic){const e=po.get(t);if(!e&&t===Ic&&pp())return vp();if(!e)throw Cn.create("no-app",{appName:t});return e}function An(t,e,n){var s;let r=(s=SE[t])!==null&&s!==void 0?s:t;n&&(r+=`-${n}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ts.warn(a.join(" "));return}Ns(new es(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const kE="firebase-heartbeat-database",RE=1,Lr="firebase-heartbeat-store";let Ka=null;function wp(){return Ka||(Ka=Gw(kE,RE,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Lr)}}}).catch(t=>{throw Cn.create("idb-open",{originalErrorMessage:t.message})})),Ka}async function NE(t){try{return await(await wp()).transaction(Lr).objectStore(Lr).get(Ep(t))}catch(e){if(e instanceof fn)ts.warn(e.message);else{const n=Cn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ts.warn(n.message)}}}async function Ih(t,e){try{const s=(await wp()).transaction(Lr,"readwrite");await s.objectStore(Lr).put(e,Ep(t)),await s.done}catch(n){if(n instanceof fn)ts.warn(n.message);else{const s=Cn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});ts.warn(s.message)}}}function Ep(t){return`${t.name}!${t.options.appId}`}/**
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
 */const DE=1024,OE=720*60*60*1e3;class xE{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new ME(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Th();if(this._heartbeatsCache===null&&(this._heartbeatsCache=await this._heartbeatsCachePromise),!(this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(r=>r.date===s)))return this._heartbeatsCache.heartbeats.push({date:s,agent:n}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(r=>{const i=new Date(r.date).valueOf();return Date.now()-i<=OE}),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache===null||this._heartbeatsCache.heartbeats.length===0)return"";const e=Th(),{heartbeatsToSend:n,unsentEntries:s}=PE(this._heartbeatsCache.heartbeats),r=ho(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}}function Th(){return new Date().toISOString().substring(0,10)}function PE(t,e=DE){const n=[];let s=t.slice();for(const r of t){const i=n.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),Sh(n)>e){i.dates.pop();break}}else if(n.push({agent:r.agent,dates:[r.date]}),Sh(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class ME{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Tw()?Sw().then(()=>!0).catch(()=>!1):!1}async read(){return await this._canUseIndexedDBPromise?await NE(this.app)||{heartbeats:[]}:{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const r=await this.read();return Ih(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const r=await this.read();return Ih(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Sh(t){return ho(JSON.stringify({version:2,heartbeats:t})).length}/**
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
 */function LE(t){Ns(new es("platform-logger",e=>new Jw(e),"PRIVATE")),Ns(new es("heartbeat",e=>new xE(e),"PRIVATE")),An(Ec,Eh,t),An(Ec,Eh,"esm2017"),An("fire-js","")}LE("");var FE=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},k,_l=_l||{},q=FE||self;function Qo(t){var e=typeof t;return e=e!="object"?e:t?Array.isArray(t)?"array":e:"null",e=="array"||e=="object"&&typeof t.length=="number"}function Yo(t){var e=typeof t;return e=="object"&&t!=null||e=="function"}function UE(t,e,n){return t.call.apply(t.bind,arguments)}function VE(t,e,n){if(!t)throw Error();if(2<arguments.length){var s=Array.prototype.slice.call(arguments,2);return function(){var r=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(r,s),t.apply(e,r)}}return function(){return t.apply(e,arguments)}}function Ge(t,e,n){return Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?Ge=UE:Ge=VE,Ge.apply(null,arguments)}function Oi(t,e){var n=Array.prototype.slice.call(arguments,1);return function(){var s=n.slice();return s.push.apply(s,arguments),t.apply(this,s)}}function Le(t,e){function n(){}n.prototype=e.prototype,t.$=e.prototype,t.prototype=new n,t.prototype.constructor=t,t.ac=function(s,r,i){for(var o=Array(arguments.length-2),a=2;a<arguments.length;a++)o[a-2]=arguments[a];return e.prototype[r].apply(s,o)}}function Pn(){this.s=this.s,this.o=this.o}var $E=0;Pn.prototype.s=!1;Pn.prototype.sa=function(){!this.s&&(this.s=!0,this.N(),$E!=0)};Pn.prototype.N=function(){if(this.o)for(;this.o.length;)this.o.shift()()};const Ip=Array.prototype.indexOf?function(t,e){return Array.prototype.indexOf.call(t,e,void 0)}:function(t,e){if(typeof t=="string")return typeof e!="string"||e.length!=1?-1:t.indexOf(e,0);for(let n=0;n<t.length;n++)if(n in t&&t[n]===e)return n;return-1};function wl(t){const e=t.length;if(0<e){const n=Array(e);for(let s=0;s<e;s++)n[s]=t[s];return n}return[]}function bh(t,e){for(let n=1;n<arguments.length;n++){const s=arguments[n];if(Qo(s)){const r=t.length||0,i=s.length||0;t.length=r+i;for(let o=0;o<i;o++)t[r+o]=s[o]}else t.push(s)}}function Qe(t,e){this.type=t,this.g=this.target=e,this.defaultPrevented=!1}Qe.prototype.h=function(){this.defaultPrevented=!0};var BE=(function(){if(!q.addEventListener||!Object.defineProperty)return!1;var t=!1,e=Object.defineProperty({},"passive",{get:function(){t=!0}});try{q.addEventListener("test",()=>{},e),q.removeEventListener("test",()=>{},e)}catch{}return t})();function Fr(t){return/^[\s\xa0]*$/.test(t)}function Jo(){var t=q.navigator;return t&&(t=t.userAgent)?t:""}function Pt(t){return Jo().indexOf(t)!=-1}function El(t){return El[" "](t),t}El[" "]=function(){};function jE(t,e){var n=M0;return Object.prototype.hasOwnProperty.call(n,t)?n[t]:n[t]=e(t)}var qE=Pt("Opera"),Ds=Pt("Trident")||Pt("MSIE"),Tp=Pt("Edge"),Sc=Tp||Ds,Sp=Pt("Gecko")&&!(Jo().toLowerCase().indexOf("webkit")!=-1&&!Pt("Edge"))&&!(Pt("Trident")||Pt("MSIE"))&&!Pt("Edge"),HE=Jo().toLowerCase().indexOf("webkit")!=-1&&!Pt("Edge");function bp(){var t=q.document;return t?t.documentMode:void 0}var bc;e:{var za="",Wa=(function(){var t=Jo();if(Sp)return/rv:([^\);]+)(\)|;)/.exec(t);if(Tp)return/Edge\/([\d\.]+)/.exec(t);if(Ds)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(t);if(HE)return/WebKit\/(\S+)/.exec(t);if(qE)return/(?:Version)[ \/]?(\S+)/.exec(t)})();if(Wa&&(za=Wa?Wa[1]:""),Ds){var Ga=bp();if(Ga!=null&&Ga>parseFloat(za)){bc=String(Ga);break e}}bc=za}var Cc;if(q.document&&Ds){var Ch=bp();Cc=Ch||parseInt(bc,10)||void 0}else Cc=void 0;var KE=Cc;function Ur(t,e){if(Qe.call(this,t?t.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,t){var n=this.type=t.type,s=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:null;if(this.target=t.target||t.srcElement,this.g=e,e=t.relatedTarget){if(Sp){e:{try{El(e.nodeName);var r=!0;break e}catch{}r=!1}r||(e=null)}}else n=="mouseover"?e=t.fromElement:n=="mouseout"&&(e=t.toElement);this.relatedTarget=e,s?(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0):(this.clientX=t.clientX!==void 0?t.clientX:t.pageX,this.clientY=t.clientY!==void 0?t.clientY:t.pageY,this.screenX=t.screenX||0,this.screenY=t.screenY||0),this.button=t.button,this.key=t.key||"",this.ctrlKey=t.ctrlKey,this.altKey=t.altKey,this.shiftKey=t.shiftKey,this.metaKey=t.metaKey,this.pointerId=t.pointerId||0,this.pointerType=typeof t.pointerType=="string"?t.pointerType:zE[t.pointerType]||"",this.state=t.state,this.i=t,t.defaultPrevented&&Ur.$.h.call(this)}}Le(Ur,Qe);var zE={2:"touch",3:"pen",4:"mouse"};Ur.prototype.h=function(){Ur.$.h.call(this);var t=this.i;t.preventDefault?t.preventDefault():t.returnValue=!1};var Xo="closure_listenable_"+(1e6*Math.random()|0),WE=0;function GE(t,e,n,s,r){this.listener=t,this.proxy=null,this.src=e,this.type=n,this.capture=!!s,this.la=r,this.key=++WE,this.fa=this.ia=!1}function Zo(t){t.fa=!0,t.listener=null,t.proxy=null,t.src=null,t.la=null}function Il(t,e,n){for(const s in t)e.call(n,t[s],s,t)}function QE(t,e){for(const n in t)e.call(void 0,t[n],n,t)}function Cp(t){const e={};for(const n in t)e[n]=t[n];return e}const Ah="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ap(t,e){let n,s;for(let r=1;r<arguments.length;r++){s=arguments[r];for(n in s)t[n]=s[n];for(let i=0;i<Ah.length;i++)n=Ah[i],Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n])}}function ea(t){this.src=t,this.g={},this.h=0}ea.prototype.add=function(t,e,n,s,r){var i=t.toString();t=this.g[i],t||(t=this.g[i]=[],this.h++);var o=kc(t,e,s,r);return-1<o?(e=t[o],n||(e.ia=!1)):(e=new GE(e,this.src,i,!!s,r),e.ia=n,t.push(e)),e};function Ac(t,e){var n=e.type;if(n in t.g){var s=t.g[n],r=Ip(s,e),i;(i=0<=r)&&Array.prototype.splice.call(s,r,1),i&&(Zo(e),t.g[n].length==0&&(delete t.g[n],t.h--))}}function kc(t,e,n,s){for(var r=0;r<t.length;++r){var i=t[r];if(!i.fa&&i.listener==e&&i.capture==!!n&&i.la==s)return r}return-1}var Tl="closure_lm_"+(1e6*Math.random()|0),Qa={};function kp(t,e,n,s,r){if(Array.isArray(e)){for(var i=0;i<e.length;i++)kp(t,e[i],n,s,r);return null}return n=Dp(n),t&&t[Xo]?t.O(e,n,Yo(s)?!!s.capture:!1,r):YE(t,e,n,!1,s,r)}function YE(t,e,n,s,r,i){if(!e)throw Error("Invalid event type");var o=Yo(r)?!!r.capture:!!r,a=bl(t);if(a||(t[Tl]=a=new ea(t)),n=a.add(e,n,s,o,i),n.proxy)return n;if(s=JE(),n.proxy=s,s.src=t,s.listener=n,t.addEventListener)BE||(r=o),r===void 0&&(r=!1),t.addEventListener(e.toString(),s,r);else if(t.attachEvent)t.attachEvent(Np(e.toString()),s);else if(t.addListener&&t.removeListener)t.addListener(s);else throw Error("addEventListener and attachEvent are unavailable.");return n}function JE(){function t(n){return e.call(t.src,t.listener,n)}const e=XE;return t}function Rp(t,e,n,s,r){if(Array.isArray(e))for(var i=0;i<e.length;i++)Rp(t,e[i],n,s,r);else s=Yo(s)?!!s.capture:!!s,n=Dp(n),t&&t[Xo]?(t=t.i,e=String(e).toString(),e in t.g&&(i=t.g[e],n=kc(i,n,s,r),-1<n&&(Zo(i[n]),Array.prototype.splice.call(i,n,1),i.length==0&&(delete t.g[e],t.h--)))):t&&(t=bl(t))&&(e=t.g[e.toString()],t=-1,e&&(t=kc(e,n,s,r)),(n=-1<t?e[t]:null)&&Sl(n))}function Sl(t){if(typeof t!="number"&&t&&!t.fa){var e=t.src;if(e&&e[Xo])Ac(e.i,t);else{var n=t.type,s=t.proxy;e.removeEventListener?e.removeEventListener(n,s,t.capture):e.detachEvent?e.detachEvent(Np(n),s):e.addListener&&e.removeListener&&e.removeListener(s),(n=bl(e))?(Ac(n,t),n.h==0&&(n.src=null,e[Tl]=null)):Zo(t)}}}function Np(t){return t in Qa?Qa[t]:Qa[t]="on"+t}function XE(t,e){if(t.fa)t=!0;else{e=new Ur(e,this);var n=t.listener,s=t.la||t.src;t.ia&&Sl(t),t=n.call(s,e)}return t}function bl(t){return t=t[Tl],t instanceof ea?t:null}var Ya="__closure_events_fn_"+(1e9*Math.random()>>>0);function Dp(t){return typeof t=="function"?t:(t[Ya]||(t[Ya]=function(e){return t.handleEvent(e)}),t[Ya])}function Me(){Pn.call(this),this.i=new ea(this),this.S=this,this.J=null}Le(Me,Pn);Me.prototype[Xo]=!0;Me.prototype.removeEventListener=function(t,e,n,s){Rp(this,t,e,n,s)};function Be(t,e){var n,s=t.J;if(s)for(n=[];s;s=s.J)n.push(s);if(t=t.S,s=e.type||e,typeof e=="string")e=new Qe(e,t);else if(e instanceof Qe)e.target=e.target||t;else{var r=e;e=new Qe(s,t),Ap(e,r)}if(r=!0,n)for(var i=n.length-1;0<=i;i--){var o=e.g=n[i];r=xi(o,s,!0,e)&&r}if(o=e.g=t,r=xi(o,s,!0,e)&&r,r=xi(o,s,!1,e)&&r,n)for(i=0;i<n.length;i++)o=e.g=n[i],r=xi(o,s,!1,e)&&r}Me.prototype.N=function(){if(Me.$.N.call(this),this.i){var t=this.i,e;for(e in t.g){for(var n=t.g[e],s=0;s<n.length;s++)Zo(n[s]);delete t.g[e],t.h--}}this.J=null};Me.prototype.O=function(t,e,n,s){return this.i.add(String(t),e,!1,n,s)};Me.prototype.P=function(t,e,n,s){return this.i.add(String(t),e,!0,n,s)};function xi(t,e,n,s){if(e=t.i.g[String(e)],!e)return!0;e=e.concat();for(var r=!0,i=0;i<e.length;++i){var o=e[i];if(o&&!o.fa&&o.capture==n){var a=o.listener,c=o.la||o.src;o.ia&&Ac(t.i,o),r=a.call(c,s)!==!1&&r}}return r&&!s.defaultPrevented}var Cl=q.JSON.stringify;class ZE{constructor(e,n){this.i=e,this.j=n,this.h=0,this.g=null}get(){let e;return 0<this.h?(this.h--,e=this.g,this.g=e.next,e.next=null):e=this.i(),e}}function e0(){var t=Al;let e=null;return t.g&&(e=t.g,t.g=t.g.next,t.g||(t.h=null),e.next=null),e}class t0{constructor(){this.h=this.g=null}add(e,n){const s=Op.get();s.set(e,n),this.h?this.h.next=s:this.g=s,this.h=s}}var Op=new ZE(()=>new n0,t=>t.reset());class n0{constructor(){this.next=this.g=this.h=null}set(e,n){this.h=e,this.g=n,this.next=null}reset(){this.next=this.g=this.h=null}}function s0(t){var e=1;t=t.split(":");const n=[];for(;0<e&&t.length;)n.push(t.shift()),e--;return t.length&&n.push(t.join(":")),n}function r0(t){q.setTimeout(()=>{throw t},0)}let Vr,$r=!1,Al=new t0,xp=()=>{const t=q.Promise.resolve(void 0);Vr=()=>{t.then(i0)}};var i0=()=>{for(var t;t=e0();){try{t.h.call(t.g)}catch(n){r0(n)}var e=Op;e.j(t),100>e.h&&(e.h++,t.next=e.g,e.g=t)}$r=!1};function ta(t,e){Me.call(this),this.h=t||1,this.g=e||q,this.j=Ge(this.qb,this),this.l=Date.now()}Le(ta,Me);k=ta.prototype;k.ga=!1;k.T=null;k.qb=function(){if(this.ga){var t=Date.now()-this.l;0<t&&t<.8*this.h?this.T=this.g.setTimeout(this.j,this.h-t):(this.T&&(this.g.clearTimeout(this.T),this.T=null),Be(this,"tick"),this.ga&&(kl(this),this.start()))}};k.start=function(){this.ga=!0,this.T||(this.T=this.g.setTimeout(this.j,this.h),this.l=Date.now())};function kl(t){t.ga=!1,t.T&&(t.g.clearTimeout(t.T),t.T=null)}k.N=function(){ta.$.N.call(this),kl(this),delete this.g};function Rl(t,e,n){if(typeof t=="function")n&&(t=Ge(t,n));else if(t&&typeof t.handleEvent=="function")t=Ge(t.handleEvent,t);else throw Error("Invalid listener argument");return 2147483647<Number(e)?-1:q.setTimeout(t,e||0)}function Pp(t){t.g=Rl(()=>{t.g=null,t.i&&(t.i=!1,Pp(t))},t.j);const e=t.h;t.h=null,t.m.apply(null,e)}class o0 extends Pn{constructor(e,n){super(),this.m=e,this.j=n,this.h=null,this.i=!1,this.g=null}l(e){this.h=arguments,this.g?this.i=!0:Pp(this)}N(){super.N(),this.g&&(q.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Br(t){Pn.call(this),this.h=t,this.g={}}Le(Br,Pn);var kh=[];function Mp(t,e,n,s){Array.isArray(n)||(n&&(kh[0]=n.toString()),n=kh);for(var r=0;r<n.length;r++){var i=kp(e,n[r],s||t.handleEvent,!1,t.h||t);if(!i)break;t.g[i.key]=i}}function Lp(t){Il(t.g,function(e,n){this.g.hasOwnProperty(n)&&Sl(e)},t),t.g={}}Br.prototype.N=function(){Br.$.N.call(this),Lp(this)};Br.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};function na(){this.g=!0}na.prototype.Ea=function(){this.g=!1};function a0(t,e,n,s,r,i){t.info(function(){if(t.g)if(i)for(var o="",a=i.split("&"),c=0;c<a.length;c++){var l=a[c].split("=");if(1<l.length){var u=l[0];l=l[1];var h=u.split("_");o=2<=h.length&&h[1]=="type"?o+(u+"="+l+"&"):o+(u+"=redacted&")}}else o=null;else o=i;return"XMLHTTP REQ ("+s+") [attempt "+r+"]: "+e+`
`+n+`
`+o})}function c0(t,e,n,s,r,i,o){t.info(function(){return"XMLHTTP RESP ("+s+") [ attempt "+r+"]: "+e+`
`+n+`
`+i+" "+o})}function ws(t,e,n,s){t.info(function(){return"XMLHTTP TEXT ("+e+"): "+u0(t,n)+(s?" "+s:"")})}function l0(t,e){t.info(function(){return"TIMEOUT: "+e})}na.prototype.info=function(){};function u0(t,e){if(!t.g)return e;if(!e)return null;try{var n=JSON.parse(e);if(n){for(t=0;t<n.length;t++)if(Array.isArray(n[t])){var s=n[t];if(!(2>s.length)){var r=s[1];if(Array.isArray(r)&&!(1>r.length)){var i=r[0];if(i!="noop"&&i!="stop"&&i!="close")for(var o=1;o<r.length;o++)r[o]=""}}}}return Cl(n)}catch{return e}}var as={},Rh=null;function sa(){return Rh=Rh||new Me}as.Ta="serverreachability";function Fp(t){Qe.call(this,as.Ta,t)}Le(Fp,Qe);function jr(t){const e=sa();Be(e,new Fp(e))}as.STAT_EVENT="statevent";function Up(t,e){Qe.call(this,as.STAT_EVENT,t),this.stat=e}Le(Up,Qe);function st(t){const e=sa();Be(e,new Up(e,t))}as.Ua="timingevent";function Vp(t,e){Qe.call(this,as.Ua,t),this.size=e}Le(Vp,Qe);function ii(t,e){if(typeof t!="function")throw Error("Fn must not be null and must be a function");return q.setTimeout(function(){t()},e)}var ra={NO_ERROR:0,rb:1,Eb:2,Db:3,yb:4,Cb:5,Fb:6,Qa:7,TIMEOUT:8,Ib:9},$p={wb:"complete",Sb:"success",Ra:"error",Qa:"abort",Kb:"ready",Lb:"readystatechange",TIMEOUT:"timeout",Gb:"incrementaldata",Jb:"progress",zb:"downloadprogress",$b:"uploadprogress"};function Nl(){}Nl.prototype.h=null;function Nh(t){return t.h||(t.h=t.i())}function Bp(){}var oi={OPEN:"a",vb:"b",Ra:"c",Hb:"d"};function Dl(){Qe.call(this,"d")}Le(Dl,Qe);function Ol(){Qe.call(this,"c")}Le(Ol,Qe);var Rc;function ia(){}Le(ia,Nl);ia.prototype.g=function(){return new XMLHttpRequest};ia.prototype.i=function(){return{}};Rc=new ia;function ai(t,e,n,s){this.l=t,this.j=e,this.m=n,this.W=s||1,this.U=new Br(this),this.P=h0,t=Sc?125:void 0,this.V=new ta(t),this.I=null,this.i=!1,this.s=this.A=this.v=this.L=this.G=this.Y=this.B=null,this.F=[],this.g=null,this.C=0,this.o=this.u=null,this.ca=-1,this.J=!1,this.O=0,this.M=null,this.ba=this.K=this.aa=this.S=!1,this.h=new jp}function jp(){this.i=null,this.g="",this.h=!1}var h0=45e3,Nc={},go={};k=ai.prototype;k.setTimeout=function(t){this.P=t};function Dc(t,e,n){t.L=1,t.v=aa(on(e)),t.s=n,t.S=!0,qp(t,null)}function qp(t,e){t.G=Date.now(),ci(t),t.A=on(t.v);var n=t.A,s=t.W;Array.isArray(s)||(s=[String(s)]),Jp(n.i,"t",s),t.C=0,n=t.l.J,t.h=new jp,t.g=vg(t.l,n?e:null,!t.s),0<t.O&&(t.M=new o0(Ge(t.Pa,t,t.g),t.O)),Mp(t.U,t.g,"readystatechange",t.nb),e=t.I?Cp(t.I):{},t.s?(t.u||(t.u="POST"),e["Content-Type"]="application/x-www-form-urlencoded",t.g.ha(t.A,t.u,t.s,e)):(t.u="GET",t.g.ha(t.A,t.u,null,e)),jr(),a0(t.j,t.u,t.A,t.m,t.W,t.s)}k.nb=function(t){t=t.target;const e=this.M;e&&Mt(t)==3?e.l():this.Pa(t)};k.Pa=function(t){try{if(t==this.g)e:{const u=Mt(this.g);var e=this.g.Ia();const h=this.g.da();if(!(3>u)&&(u!=3||Sc||this.g&&(this.h.h||this.g.ja()||Ph(this.g)))){this.J||u!=4||e==7||(e==8||0>=h?jr(3):jr(2)),oa(this);var n=this.g.da();this.ca=n;t:if(Hp(this)){var s=Ph(this.g);t="";var r=s.length,i=Mt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Kn(this),Tr(this);var o="";break t}this.h.i=new q.TextDecoder}for(e=0;e<r;e++)this.h.h=!0,t+=this.h.i.decode(s[e],{stream:i&&e==r-1});s.splice(0,r),this.h.g+=t,this.C=0,o=this.h.g}else o=this.g.ja();if(this.i=n==200,c0(this.j,this.u,this.A,this.m,this.W,u,n),this.i){if(this.aa&&!this.K){t:{if(this.g){var a,c=this.g;if((a=c.g?c.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!Fr(a)){var l=a;break t}}l=null}if(n=l)ws(this.j,this.m,n,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Oc(this,n);else{this.i=!1,this.o=3,st(12),Kn(this),Tr(this);break e}}this.S?(Kp(this,u,o),Sc&&this.i&&u==3&&(Mp(this.U,this.V,"tick",this.mb),this.V.start())):(ws(this.j,this.m,o,null),Oc(this,o)),u==4&&Kn(this),this.i&&!this.J&&(u==4?pg(this.l,this):(this.i=!1,ci(this)))}else O0(this.g),n==400&&0<o.indexOf("Unknown SID")?(this.o=3,st(12)):(this.o=0,st(13)),Kn(this),Tr(this)}}}catch{}finally{}};function Hp(t){return t.g?t.u=="GET"&&t.L!=2&&t.l.Ha:!1}function Kp(t,e,n){let s=!0,r;for(;!t.J&&t.C<n.length;)if(r=f0(t,n),r==go){e==4&&(t.o=4,st(14),s=!1),ws(t.j,t.m,null,"[Incomplete Response]");break}else if(r==Nc){t.o=4,st(15),ws(t.j,t.m,n,"[Invalid Chunk]"),s=!1;break}else ws(t.j,t.m,r,null),Oc(t,r);Hp(t)&&r!=go&&r!=Nc&&(t.h.g="",t.C=0),e!=4||n.length!=0||t.h.h||(t.o=1,st(16),s=!1),t.i=t.i&&s,s?0<n.length&&!t.ba&&(t.ba=!0,e=t.l,e.g==t&&e.ca&&!e.M&&(e.l.info("Great, no buffering proxy detected. Bytes received: "+n.length),Ul(e),e.M=!0,st(11))):(ws(t.j,t.m,n,"[Invalid Chunked Response]"),Kn(t),Tr(t))}k.mb=function(){if(this.g){var t=Mt(this.g),e=this.g.ja();this.C<e.length&&(oa(this),Kp(this,t,e),this.i&&t!=4&&ci(this))}};function f0(t,e){var n=t.C,s=e.indexOf(`
`,n);return s==-1?go:(n=Number(e.substring(n,s)),isNaN(n)?Nc:(s+=1,s+n>e.length?go:(e=e.slice(s,s+n),t.C=s+n,e)))}k.cancel=function(){this.J=!0,Kn(this)};function ci(t){t.Y=Date.now()+t.P,zp(t,t.P)}function zp(t,e){if(t.B!=null)throw Error("WatchDog timer not null");t.B=ii(Ge(t.lb,t),e)}function oa(t){t.B&&(q.clearTimeout(t.B),t.B=null)}k.lb=function(){this.B=null;const t=Date.now();0<=t-this.Y?(l0(this.j,this.A),this.L!=2&&(jr(),st(17)),Kn(this),this.o=2,Tr(this)):zp(this,this.Y-t)};function Tr(t){t.l.H==0||t.J||pg(t.l,t)}function Kn(t){oa(t);var e=t.M;e&&typeof e.sa=="function"&&e.sa(),t.M=null,kl(t.V),Lp(t.U),t.g&&(e=t.g,t.g=null,e.abort(),e.sa())}function Oc(t,e){try{var n=t.l;if(n.H!=0&&(n.g==t||xc(n.i,t))){if(!t.K&&xc(n.i,t)&&n.H==3){try{var s=n.Ja.g.parse(e)}catch{s=null}if(Array.isArray(s)&&s.length==3){var r=s;if(r[0]==0){e:if(!n.u){if(n.g)if(n.g.G+3e3<t.G)vo(n),ua(n);else break e;Fl(n),st(18)}}else n.Fa=r[1],0<n.Fa-n.V&&37500>r[2]&&n.G&&n.A==0&&!n.v&&(n.v=ii(Ge(n.ib,n),6e3));if(1>=eg(n.i)&&n.oa){try{n.oa()}catch{}n.oa=void 0}}else zn(n,11)}else if((t.K||n.g==t)&&vo(n),!Fr(e))for(r=n.Ja.g.parse(e),e=0;e<r.length;e++){let l=r[e];if(n.V=l[0],l=l[1],n.H==2)if(l[0]=="c"){n.K=l[1],n.pa=l[2];const u=l[3];u!=null&&(n.ra=u,n.l.info("VER="+n.ra));const h=l[4];h!=null&&(n.Ga=h,n.l.info("SVER="+n.Ga));const p=l[5];p!=null&&typeof p=="number"&&0<p&&(s=1.5*p,n.L=s,n.l.info("backChannelRequestTimeoutMs_="+s)),s=n;const g=t.g;if(g){const S=g.g?g.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(S){var i=s.i;i.g||S.indexOf("spdy")==-1&&S.indexOf("quic")==-1&&S.indexOf("h2")==-1||(i.j=i.l,i.g=new Set,i.h&&(xl(i,i.h),i.h=null))}if(s.F){const I=g.g?g.g.getResponseHeader("X-HTTP-Session-Id"):null;I&&(s.Da=I,me(s.I,s.F,I))}}n.H=3,n.h&&n.h.Ba(),n.ca&&(n.S=Date.now()-t.G,n.l.info("Handshake RTT: "+n.S+"ms")),s=n;var o=t;if(s.wa=yg(s,s.J?s.pa:null,s.Y),o.K){tg(s.i,o);var a=o,c=s.L;c&&a.setTimeout(c),a.B&&(oa(a),ci(a)),s.g=o}else fg(s);0<n.j.length&&ha(n)}else l[0]!="stop"&&l[0]!="close"||zn(n,7);else n.H==3&&(l[0]=="stop"||l[0]=="close"?l[0]=="stop"?zn(n,7):Ll(n):l[0]!="noop"&&n.h&&n.h.Aa(l),n.A=0)}}jr(4)}catch{}}function d0(t){if(t.Z&&typeof t.Z=="function")return t.Z();if(typeof Map<"u"&&t instanceof Map||typeof Set<"u"&&t instanceof Set)return Array.from(t.values());if(typeof t=="string")return t.split("");if(Qo(t)){for(var e=[],n=t.length,s=0;s<n;s++)e.push(t[s]);return e}e=[],n=0;for(s in t)e[n++]=t[s];return e}function p0(t){if(t.ta&&typeof t.ta=="function")return t.ta();if(!t.Z||typeof t.Z!="function"){if(typeof Map<"u"&&t instanceof Map)return Array.from(t.keys());if(!(typeof Set<"u"&&t instanceof Set)){if(Qo(t)||typeof t=="string"){var e=[];t=t.length;for(var n=0;n<t;n++)e.push(n);return e}e=[],n=0;for(const s in t)e[n++]=s;return e}}}function Wp(t,e){if(t.forEach&&typeof t.forEach=="function")t.forEach(e,void 0);else if(Qo(t)||typeof t=="string")Array.prototype.forEach.call(t,e,void 0);else for(var n=p0(t),s=d0(t),r=s.length,i=0;i<r;i++)e.call(void 0,s[i],n&&n[i],t)}var Gp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function g0(t,e){if(t){t=t.split("&");for(var n=0;n<t.length;n++){var s=t[n].indexOf("="),r=null;if(0<=s){var i=t[n].substring(0,s);r=t[n].substring(s+1)}else i=t[n];e(i,r?decodeURIComponent(r.replace(/\+/g," ")):"")}}}function Jn(t){if(this.g=this.s=this.j="",this.m=null,this.o=this.l="",this.h=!1,t instanceof Jn){this.h=t.h,mo(this,t.j),this.s=t.s,this.g=t.g,yo(this,t.m),this.l=t.l;var e=t.i,n=new qr;n.i=e.i,e.g&&(n.g=new Map(e.g),n.h=e.h),Dh(this,n),this.o=t.o}else t&&(e=String(t).match(Gp))?(this.h=!1,mo(this,e[1]||"",!0),this.s=lr(e[2]||""),this.g=lr(e[3]||"",!0),yo(this,e[4]),this.l=lr(e[5]||"",!0),Dh(this,e[6]||"",!0),this.o=lr(e[7]||"")):(this.h=!1,this.i=new qr(null,this.h))}Jn.prototype.toString=function(){var t=[],e=this.j;e&&t.push(ur(e,Oh,!0),":");var n=this.g;return(n||e=="file")&&(t.push("//"),(e=this.s)&&t.push(ur(e,Oh,!0),"@"),t.push(encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n=this.m,n!=null&&t.push(":",String(n))),(n=this.l)&&(this.g&&n.charAt(0)!="/"&&t.push("/"),t.push(ur(n,n.charAt(0)=="/"?v0:y0,!0))),(n=this.i.toString())&&t.push("?",n),(n=this.o)&&t.push("#",ur(n,w0)),t.join("")};function on(t){return new Jn(t)}function mo(t,e,n){t.j=n?lr(e,!0):e,t.j&&(t.j=t.j.replace(/:$/,""))}function yo(t,e){if(e){if(e=Number(e),isNaN(e)||0>e)throw Error("Bad port number "+e);t.m=e}else t.m=null}function Dh(t,e,n){e instanceof qr?(t.i=e,E0(t.i,t.h)):(n||(e=ur(e,_0)),t.i=new qr(e,t.h))}function me(t,e,n){t.i.set(e,n)}function aa(t){return me(t,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),t}function lr(t,e){return t?e?decodeURI(t.replace(/%25/g,"%2525")):decodeURIComponent(t):""}function ur(t,e,n){return typeof t=="string"?(t=encodeURI(t).replace(e,m0),n&&(t=t.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),t):null}function m0(t){return t=t.charCodeAt(0),"%"+(t>>4&15).toString(16)+(t&15).toString(16)}var Oh=/[#\/\?@]/g,y0=/[#\?:]/g,v0=/[#\?]/g,_0=/[#\?@]/g,w0=/#/g;function qr(t,e){this.h=this.g=null,this.i=t||null,this.j=!!e}function Mn(t){t.g||(t.g=new Map,t.h=0,t.i&&g0(t.i,function(e,n){t.add(decodeURIComponent(e.replace(/\+/g," ")),n)}))}k=qr.prototype;k.add=function(t,e){Mn(this),this.i=null,t=qs(this,t);var n=this.g.get(t);return n||this.g.set(t,n=[]),n.push(e),this.h+=1,this};function Qp(t,e){Mn(t),e=qs(t,e),t.g.has(e)&&(t.i=null,t.h-=t.g.get(e).length,t.g.delete(e))}function Yp(t,e){return Mn(t),e=qs(t,e),t.g.has(e)}k.forEach=function(t,e){Mn(this),this.g.forEach(function(n,s){n.forEach(function(r){t.call(e,r,s,this)},this)},this)};k.ta=function(){Mn(this);const t=Array.from(this.g.values()),e=Array.from(this.g.keys()),n=[];for(let s=0;s<e.length;s++){const r=t[s];for(let i=0;i<r.length;i++)n.push(e[s])}return n};k.Z=function(t){Mn(this);let e=[];if(typeof t=="string")Yp(this,t)&&(e=e.concat(this.g.get(qs(this,t))));else{t=Array.from(this.g.values());for(let n=0;n<t.length;n++)e=e.concat(t[n])}return e};k.set=function(t,e){return Mn(this),this.i=null,t=qs(this,t),Yp(this,t)&&(this.h-=this.g.get(t).length),this.g.set(t,[e]),this.h+=1,this};k.get=function(t,e){return t?(t=this.Z(t),0<t.length?String(t[0]):e):e};function Jp(t,e,n){Qp(t,e),0<n.length&&(t.i=null,t.g.set(qs(t,e),wl(n)),t.h+=n.length)}k.toString=function(){if(this.i)return this.i;if(!this.g)return"";const t=[],e=Array.from(this.g.keys());for(var n=0;n<e.length;n++){var s=e[n];const i=encodeURIComponent(String(s)),o=this.Z(s);for(s=0;s<o.length;s++){var r=i;o[s]!==""&&(r+="="+encodeURIComponent(String(o[s]))),t.push(r)}}return this.i=t.join("&")};function qs(t,e){return e=String(e),t.j&&(e=e.toLowerCase()),e}function E0(t,e){e&&!t.j&&(Mn(t),t.i=null,t.g.forEach(function(n,s){var r=s.toLowerCase();s!=r&&(Qp(this,s),Jp(this,r,n))},t)),t.j=e}var I0=class{constructor(t,e){this.g=t,this.map=e}};function Xp(t){this.l=t||T0,q.PerformanceNavigationTiming?(t=q.performance.getEntriesByType("navigation"),t=0<t.length&&(t[0].nextHopProtocol=="hq"||t[0].nextHopProtocol=="h2")):t=!!(q.g&&q.g.Ka&&q.g.Ka()&&q.g.Ka().ec),this.j=t?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}var T0=10;function Zp(t){return t.h?!0:t.g?t.g.size>=t.j:!1}function eg(t){return t.h?1:t.g?t.g.size:0}function xc(t,e){return t.h?t.h==e:t.g?t.g.has(e):!1}function xl(t,e){t.g?t.g.add(e):t.h=e}function tg(t,e){t.h&&t.h==e?t.h=null:t.g&&t.g.has(e)&&t.g.delete(e)}Xp.prototype.cancel=function(){if(this.i=ng(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const t of this.g.values())t.cancel();this.g.clear()}};function ng(t){if(t.h!=null)return t.i.concat(t.h.F);if(t.g!=null&&t.g.size!==0){let e=t.i;for(const n of t.g.values())e=e.concat(n.F);return e}return wl(t.i)}var S0=class{stringify(t){return q.JSON.stringify(t,void 0)}parse(t){return q.JSON.parse(t,void 0)}};function b0(){this.g=new S0}function C0(t,e,n){const s=n||"";try{Wp(t,function(r,i){let o=r;Yo(r)&&(o=Cl(r)),e.push(s+i+"="+encodeURIComponent(o))})}catch(r){throw e.push(s+"type="+encodeURIComponent("_badmap")),r}}function A0(t,e){const n=new na;if(q.Image){const s=new Image;s.onload=Oi(Pi,n,s,"TestLoadImage: loaded",!0,e),s.onerror=Oi(Pi,n,s,"TestLoadImage: error",!1,e),s.onabort=Oi(Pi,n,s,"TestLoadImage: abort",!1,e),s.ontimeout=Oi(Pi,n,s,"TestLoadImage: timeout",!1,e),q.setTimeout(function(){s.ontimeout&&s.ontimeout()},1e4),s.src=t}else e(!1)}function Pi(t,e,n,s,r){try{e.onload=null,e.onerror=null,e.onabort=null,e.ontimeout=null,r(s)}catch{}}function li(t){this.l=t.fc||null,this.j=t.ob||!1}Le(li,Nl);li.prototype.g=function(){return new ca(this.l,this.j)};li.prototype.i=(function(t){return function(){return t}})({});function ca(t,e){Me.call(this),this.F=t,this.u=e,this.m=void 0,this.readyState=Pl,this.status=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.v=new Headers,this.h=null,this.C="GET",this.B="",this.g=!1,this.A=this.j=this.l=null}Le(ca,Me);var Pl=0;k=ca.prototype;k.open=function(t,e){if(this.readyState!=Pl)throw this.abort(),Error("Error reopening a connection");this.C=t,this.B=e,this.readyState=1,Hr(this)};k.send=function(t){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const e={headers:this.v,method:this.C,credentials:this.m,cache:void 0};t&&(e.body=t),(this.F||q).fetch(new Request(this.B,e)).then(this.$a.bind(this),this.ka.bind(this))};k.abort=function(){this.response=this.responseText="",this.v=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ui(this)),this.readyState=Pl};k.$a=function(t){if(this.g&&(this.l=t,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=t.headers,this.readyState=2,Hr(this)),this.g&&(this.readyState=3,Hr(this),this.g)))if(this.responseType==="arraybuffer")t.arrayBuffer().then(this.Ya.bind(this),this.ka.bind(this));else if(typeof q.ReadableStream<"u"&&"body"in t){if(this.j=t.body.getReader(),this.u){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.A=new TextDecoder;sg(this)}else t.text().then(this.Za.bind(this),this.ka.bind(this))};function sg(t){t.j.read().then(t.Xa.bind(t)).catch(t.ka.bind(t))}k.Xa=function(t){if(this.g){if(this.u&&t.value)this.response.push(t.value);else if(!this.u){var e=t.value?t.value:new Uint8Array(0);(e=this.A.decode(e,{stream:!t.done}))&&(this.response=this.responseText+=e)}t.done?ui(this):Hr(this),this.readyState==3&&sg(this)}};k.Za=function(t){this.g&&(this.response=this.responseText=t,ui(this))};k.Ya=function(t){this.g&&(this.response=t,ui(this))};k.ka=function(){this.g&&ui(this)};function ui(t){t.readyState=4,t.l=null,t.j=null,t.A=null,Hr(t)}k.setRequestHeader=function(t,e){this.v.append(t,e)};k.getResponseHeader=function(t){return this.h&&this.h.get(t.toLowerCase())||""};k.getAllResponseHeaders=function(){if(!this.h)return"";const t=[],e=this.h.entries();for(var n=e.next();!n.done;)n=n.value,t.push(n[0]+": "+n[1]),n=e.next();return t.join(`\r
`)};function Hr(t){t.onreadystatechange&&t.onreadystatechange.call(t)}Object.defineProperty(ca.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(t){this.m=t?"include":"same-origin"}});var k0=q.JSON.parse;function be(t){Me.call(this),this.headers=new Map,this.u=t||null,this.h=!1,this.C=this.g=null,this.I="",this.m=0,this.j="",this.l=this.G=this.v=this.F=!1,this.B=0,this.A=null,this.K=rg,this.L=this.M=!1}Le(be,Me);var rg="",R0=/^https?$/i,N0=["POST","PUT"];k=be.prototype;k.Oa=function(t){this.M=t};k.ha=function(t,e,n,s){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.I+"; newUri="+t);e=e?e.toUpperCase():"GET",this.I=t,this.j="",this.m=0,this.F=!1,this.h=!0,this.g=this.u?this.u.g():Rc.g(),this.C=this.u?Nh(this.u):Nh(Rc),this.g.onreadystatechange=Ge(this.La,this);try{this.G=!0,this.g.open(e,String(t),!0),this.G=!1}catch(i){xh(this,i);return}if(t=n||"",n=new Map(this.headers),s)if(Object.getPrototypeOf(s)===Object.prototype)for(var r in s)n.set(r,s[r]);else if(typeof s.keys=="function"&&typeof s.get=="function")for(const i of s.keys())n.set(i,s.get(i));else throw Error("Unknown input type for opt_headers: "+String(s));s=Array.from(n.keys()).find(i=>i.toLowerCase()=="content-type"),r=q.FormData&&t instanceof q.FormData,!(0<=Ip(N0,e))||s||r||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[i,o]of n)this.g.setRequestHeader(i,o);this.K&&(this.g.responseType=this.K),"withCredentials"in this.g&&this.g.withCredentials!==this.M&&(this.g.withCredentials=this.M);try{ag(this),0<this.B&&((this.L=D0(this.g))?(this.g.timeout=this.B,this.g.ontimeout=Ge(this.ua,this)):this.A=Rl(this.ua,this.B,this)),this.v=!0,this.g.send(t),this.v=!1}catch(i){xh(this,i)}};function D0(t){return Ds&&typeof t.timeout=="number"&&t.ontimeout!==void 0}k.ua=function(){typeof _l<"u"&&this.g&&(this.j="Timed out after "+this.B+"ms, aborting",this.m=8,Be(this,"timeout"),this.abort(8))};function xh(t,e){t.h=!1,t.g&&(t.l=!0,t.g.abort(),t.l=!1),t.j=e,t.m=5,ig(t),la(t)}function ig(t){t.F||(t.F=!0,Be(t,"complete"),Be(t,"error"))}k.abort=function(t){this.g&&this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1,this.m=t||7,Be(this,"complete"),Be(this,"abort"),la(this))};k.N=function(){this.g&&(this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1),la(this,!0)),be.$.N.call(this)};k.La=function(){this.s||(this.G||this.v||this.l?og(this):this.kb())};k.kb=function(){og(this)};function og(t){if(t.h&&typeof _l<"u"&&(!t.C[1]||Mt(t)!=4||t.da()!=2)){if(t.v&&Mt(t)==4)Rl(t.La,0,t);else if(Be(t,"readystatechange"),Mt(t)==4){t.h=!1;try{const o=t.da();e:switch(o){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var e=!0;break e;default:e=!1}var n;if(!(n=e)){var s;if(s=o===0){var r=String(t.I).match(Gp)[1]||null;!r&&q.self&&q.self.location&&(r=q.self.location.protocol.slice(0,-1)),s=!R0.test(r?r.toLowerCase():"")}n=s}if(n)Be(t,"complete"),Be(t,"success");else{t.m=6;try{var i=2<Mt(t)?t.g.statusText:""}catch{i=""}t.j=i+" ["+t.da()+"]",ig(t)}}finally{la(t)}}}}function la(t,e){if(t.g){ag(t);const n=t.g,s=t.C[0]?()=>{}:null;t.g=null,t.C=null,e||Be(t,"ready");try{n.onreadystatechange=s}catch{}}}function ag(t){t.g&&t.L&&(t.g.ontimeout=null),t.A&&(q.clearTimeout(t.A),t.A=null)}k.isActive=function(){return!!this.g};function Mt(t){return t.g?t.g.readyState:0}k.da=function(){try{return 2<Mt(this)?this.g.status:-1}catch{return-1}};k.ja=function(){try{return this.g?this.g.responseText:""}catch{return""}};k.Wa=function(t){if(this.g){var e=this.g.responseText;return t&&e.indexOf(t)==0&&(e=e.substring(t.length)),k0(e)}};function Ph(t){try{if(!t.g)return null;if("response"in t.g)return t.g.response;switch(t.K){case rg:case"text":return t.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in t.g)return t.g.mozResponseArrayBuffer}return null}catch{return null}}function O0(t){const e={};t=(t.g&&2<=Mt(t)&&t.g.getAllResponseHeaders()||"").split(`\r
`);for(let s=0;s<t.length;s++){if(Fr(t[s]))continue;var n=s0(t[s]);const r=n[0];if(n=n[1],typeof n!="string")continue;n=n.trim();const i=e[r]||[];e[r]=i,i.push(n)}QE(e,function(s){return s.join(", ")})}k.Ia=function(){return this.m};k.Sa=function(){return typeof this.j=="string"?this.j:String(this.j)};function cg(t){let e="";return Il(t,function(n,s){e+=s,e+=":",e+=n,e+=`\r
`}),e}function Ml(t,e,n){e:{for(s in n){var s=!1;break e}s=!0}s||(n=cg(n),typeof t=="string"?n!=null&&encodeURIComponent(String(n)):me(t,e,n))}function nr(t,e,n){return n&&n.internalChannelParams&&n.internalChannelParams[t]||e}function lg(t){this.Ga=0,this.j=[],this.l=new na,this.pa=this.wa=this.I=this.Y=this.g=this.Da=this.F=this.na=this.o=this.U=this.s=null,this.fb=this.W=0,this.cb=nr("failFast",!1,t),this.G=this.v=this.u=this.m=this.h=null,this.aa=!0,this.Fa=this.V=-1,this.ba=this.A=this.C=0,this.ab=nr("baseRetryDelayMs",5e3,t),this.hb=nr("retryDelaySeedMs",1e4,t),this.eb=nr("forwardChannelMaxRetries",2,t),this.xa=nr("forwardChannelRequestTimeoutMs",2e4,t),this.va=t&&t.xmlHttpFactory||void 0,this.Ha=t&&t.dc||!1,this.L=void 0,this.J=t&&t.supportsCrossDomainXhr||!1,this.K="",this.i=new Xp(t&&t.concurrentRequestLimit),this.Ja=new b0,this.P=t&&t.fastHandshake||!1,this.O=t&&t.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.bb=t&&t.bc||!1,t&&t.Ea&&this.l.Ea(),t&&t.forceLongPolling&&(this.aa=!1),this.ca=!this.P&&this.aa&&t&&t.detectBufferingProxy||!1,this.qa=void 0,t&&t.longPollingTimeout&&0<t.longPollingTimeout&&(this.qa=t.longPollingTimeout),this.oa=void 0,this.S=0,this.M=!1,this.ma=this.B=null}k=lg.prototype;k.ra=8;k.H=1;function Ll(t){if(ug(t),t.H==3){var e=t.W++,n=on(t.I);if(me(n,"SID",t.K),me(n,"RID",e),me(n,"TYPE","terminate"),hi(t,n),e=new ai(t,t.l,e),e.L=2,e.v=aa(on(n)),n=!1,q.navigator&&q.navigator.sendBeacon)try{n=q.navigator.sendBeacon(e.v.toString(),"")}catch{}!n&&q.Image&&(new Image().src=e.v,n=!0),n||(e.g=vg(e.l,null),e.g.ha(e.v)),e.G=Date.now(),ci(e)}mg(t)}function ua(t){t.g&&(Ul(t),t.g.cancel(),t.g=null)}function ug(t){ua(t),t.u&&(q.clearTimeout(t.u),t.u=null),vo(t),t.i.cancel(),t.m&&(typeof t.m=="number"&&q.clearTimeout(t.m),t.m=null)}function ha(t){if(!Zp(t.i)&&!t.m){t.m=!0;var e=t.Na;Vr||xp(),$r||(Vr(),$r=!0),Al.add(e,t),t.C=0}}function x0(t,e){return eg(t.i)>=t.i.j-(t.m?1:0)?!1:t.m?(t.j=e.F.concat(t.j),!0):t.H==1||t.H==2||t.C>=(t.cb?0:t.eb)?!1:(t.m=ii(Ge(t.Na,t,e),gg(t,t.C)),t.C++,!0)}k.Na=function(t){if(this.m)if(this.m=null,this.H==1){if(!t){this.W=Math.floor(1e5*Math.random()),t=this.W++;const r=new ai(this,this.l,t);let i=this.s;if(this.U&&(i?(i=Cp(i),Ap(i,this.U)):i=this.U),this.o!==null||this.O||(r.I=i,i=null),this.P)e:{for(var e=0,n=0;n<this.j.length;n++){t:{var s=this.j[n];if("__data__"in s.map&&(s=s.map.__data__,typeof s=="string")){s=s.length;break t}s=void 0}if(s===void 0)break;if(e+=s,4096<e){e=n;break e}if(e===4096||n===this.j.length-1){e=n+1;break e}}e=1e3}else e=1e3;e=hg(this,r,e),n=on(this.I),me(n,"RID",t),me(n,"CVER",22),this.F&&me(n,"X-HTTP-Session-Id",this.F),hi(this,n),i&&(this.O?e="headers="+encodeURIComponent(String(cg(i)))+"&"+e:this.o&&Ml(n,this.o,i)),xl(this.i,r),this.bb&&me(n,"TYPE","init"),this.P?(me(n,"$req",e),me(n,"SID","null"),r.aa=!0,Dc(r,n,null)):Dc(r,n,e),this.H=2}}else this.H==3&&(t?Mh(this,t):this.j.length==0||Zp(this.i)||Mh(this))};function Mh(t,e){var n;e?n=e.m:n=t.W++;const s=on(t.I);me(s,"SID",t.K),me(s,"RID",n),me(s,"AID",t.V),hi(t,s),t.o&&t.s&&Ml(s,t.o,t.s),n=new ai(t,t.l,n,t.C+1),t.o===null&&(n.I=t.s),e&&(t.j=e.F.concat(t.j)),e=hg(t,n,1e3),n.setTimeout(Math.round(.5*t.xa)+Math.round(.5*t.xa*Math.random())),xl(t.i,n),Dc(n,s,e)}function hi(t,e){t.na&&Il(t.na,function(n,s){me(e,s,n)}),t.h&&Wp({},function(n,s){me(e,s,n)})}function hg(t,e,n){n=Math.min(t.j.length,n);var s=t.h?Ge(t.h.Va,t.h,t):null;e:{var r=t.j;let i=-1;for(;;){const o=["count="+n];i==-1?0<n?(i=r[0].g,o.push("ofs="+i)):i=0:o.push("ofs="+i);let a=!0;for(let c=0;c<n;c++){let l=r[c].g;const u=r[c].map;if(l-=i,0>l)i=Math.max(0,r[c].g-100),a=!1;else try{C0(u,o,"req"+l+"_")}catch{s&&s(u)}}if(a){s=o.join("&");break e}}}return t=t.j.splice(0,n),e.F=t,s}function fg(t){if(!t.g&&!t.u){t.ba=1;var e=t.Ma;Vr||xp(),$r||(Vr(),$r=!0),Al.add(e,t),t.A=0}}function Fl(t){return t.g||t.u||3<=t.A?!1:(t.ba++,t.u=ii(Ge(t.Ma,t),gg(t,t.A)),t.A++,!0)}k.Ma=function(){if(this.u=null,dg(this),this.ca&&!(this.M||this.g==null||0>=this.S)){var t=2*this.S;this.l.info("BP detection timer enabled: "+t),this.B=ii(Ge(this.jb,this),t)}};k.jb=function(){this.B&&(this.B=null,this.l.info("BP detection timeout reached."),this.l.info("Buffering proxy detected and switch to long-polling!"),this.G=!1,this.M=!0,st(10),ua(this),dg(this))};function Ul(t){t.B!=null&&(q.clearTimeout(t.B),t.B=null)}function dg(t){t.g=new ai(t,t.l,"rpc",t.ba),t.o===null&&(t.g.I=t.s),t.g.O=0;var e=on(t.wa);me(e,"RID","rpc"),me(e,"SID",t.K),me(e,"AID",t.V),me(e,"CI",t.G?"0":"1"),!t.G&&t.qa&&me(e,"TO",t.qa),me(e,"TYPE","xmlhttp"),hi(t,e),t.o&&t.s&&Ml(e,t.o,t.s),t.L&&t.g.setTimeout(t.L);var n=t.g;t=t.pa,n.L=1,n.v=aa(on(e)),n.s=null,n.S=!0,qp(n,t)}k.ib=function(){this.v!=null&&(this.v=null,ua(this),Fl(this),st(19))};function vo(t){t.v!=null&&(q.clearTimeout(t.v),t.v=null)}function pg(t,e){var n=null;if(t.g==e){vo(t),Ul(t),t.g=null;var s=2}else if(xc(t.i,e))n=e.F,tg(t.i,e),s=1;else return;if(t.H!=0){if(e.i)if(s==1){n=e.s?e.s.length:0,e=Date.now()-e.G;var r=t.C;s=sa(),Be(s,new Vp(s,n)),ha(t)}else fg(t);else if(r=e.o,r==3||r==0&&0<e.ca||!(s==1&&x0(t,e)||s==2&&Fl(t)))switch(n&&0<n.length&&(e=t.i,e.i=e.i.concat(n)),r){case 1:zn(t,5);break;case 4:zn(t,10);break;case 3:zn(t,6);break;default:zn(t,2)}}}function gg(t,e){let n=t.ab+Math.floor(Math.random()*t.hb);return t.isActive()||(n*=2),n*e}function zn(t,e){if(t.l.info("Error code "+e),e==2){var n=null;t.h&&(n=null);var s=Ge(t.pb,t);n||(n=new Jn("//www.google.com/images/cleardot.gif"),q.location&&q.location.protocol=="http"||mo(n,"https"),aa(n)),A0(n.toString(),s)}else st(2);t.H=0,t.h&&t.h.za(e),mg(t),ug(t)}k.pb=function(t){t?(this.l.info("Successfully pinged google.com"),st(2)):(this.l.info("Failed to ping google.com"),st(1))};function mg(t){if(t.H=0,t.ma=[],t.h){const e=ng(t.i);(e.length!=0||t.j.length!=0)&&(bh(t.ma,e),bh(t.ma,t.j),t.i.i.length=0,wl(t.j),t.j.length=0),t.h.ya()}}function yg(t,e,n){var s=n instanceof Jn?on(n):new Jn(n);if(s.g!="")e&&(s.g=e+"."+s.g),yo(s,s.m);else{var r=q.location;s=r.protocol,e=e?e+"."+r.hostname:r.hostname,r=+r.port;var i=new Jn(null);s&&mo(i,s),e&&(i.g=e),r&&yo(i,r),n&&(i.l=n),s=i}return n=t.F,e=t.Da,n&&e&&me(s,n,e),me(s,"VER",t.ra),hi(t,s),s}function vg(t,e,n){if(e&&!t.J)throw Error("Can't create secondary domain capable XhrIo object.");return e=n&&t.Ha&&!t.va?new be(new li({ob:!0})):new be(t.va),e.Oa(t.J),e}k.isActive=function(){return!!this.h&&this.h.isActive(this)};function _g(){}k=_g.prototype;k.Ba=function(){};k.Aa=function(){};k.za=function(){};k.ya=function(){};k.isActive=function(){return!0};k.Va=function(){};function _o(){if(Ds&&!(10<=Number(KE)))throw Error("Environmental error: no available transport.")}_o.prototype.g=function(t,e){return new ht(t,e)};function ht(t,e){Me.call(this),this.g=new lg(e),this.l=t,this.h=e&&e.messageUrlParams||null,t=e&&e.messageHeaders||null,e&&e.clientProtocolHeaderRequired&&(t?t["X-Client-Protocol"]="webchannel":t={"X-Client-Protocol":"webchannel"}),this.g.s=t,t=e&&e.initMessageHeaders||null,e&&e.messageContentType&&(t?t["X-WebChannel-Content-Type"]=e.messageContentType:t={"X-WebChannel-Content-Type":e.messageContentType}),e&&e.Ca&&(t?t["X-WebChannel-Client-Profile"]=e.Ca:t={"X-WebChannel-Client-Profile":e.Ca}),this.g.U=t,(t=e&&e.cc)&&!Fr(t)&&(this.g.o=t),this.A=e&&e.supportsCrossDomainXhr||!1,this.v=e&&e.sendRawJson||!1,(e=e&&e.httpSessionIdParam)&&!Fr(e)&&(this.g.F=e,t=this.h,t!==null&&e in t&&(t=this.h,e in t&&delete t[e])),this.j=new Hs(this)}Le(ht,Me);ht.prototype.m=function(){this.g.h=this.j,this.A&&(this.g.J=!0);var t=this.g,e=this.l,n=this.h||void 0;st(0),t.Y=e,t.na=n||{},t.G=t.aa,t.I=yg(t,null,t.Y),ha(t)};ht.prototype.close=function(){Ll(this.g)};ht.prototype.u=function(t){var e=this.g;if(typeof t=="string"){var n={};n.__data__=t,t=n}else this.v&&(n={},n.__data__=Cl(t),t=n);e.j.push(new I0(e.fb++,t)),e.H==3&&ha(e)};ht.prototype.N=function(){this.g.h=null,delete this.j,Ll(this.g),delete this.g,ht.$.N.call(this)};function wg(t){Dl.call(this),t.__headers__&&(this.headers=t.__headers__,this.statusCode=t.__status__,delete t.__headers__,delete t.__status__);var e=t.__sm__;if(e){e:{for(const n in e){t=n;break e}t=void 0}(this.i=t)&&(t=this.i,e=e!==null&&t in e?e[t]:void 0),this.data=e}else this.data=t}Le(wg,Dl);function Eg(){Ol.call(this),this.status=1}Le(Eg,Ol);function Hs(t){this.g=t}Le(Hs,_g);Hs.prototype.Ba=function(){Be(this.g,"a")};Hs.prototype.Aa=function(t){Be(this.g,new wg(t))};Hs.prototype.za=function(t){Be(this.g,new Eg)};Hs.prototype.ya=function(){Be(this.g,"b")};function P0(){this.blockSize=-1}function St(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.m=Array(this.blockSize),this.i=this.h=0,this.reset()}Le(St,P0);St.prototype.reset=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.i=this.h=0};function Ja(t,e,n){n||(n=0);var s=Array(16);if(typeof e=="string")for(var r=0;16>r;++r)s[r]=e.charCodeAt(n++)|e.charCodeAt(n++)<<8|e.charCodeAt(n++)<<16|e.charCodeAt(n++)<<24;else for(r=0;16>r;++r)s[r]=e[n++]|e[n++]<<8|e[n++]<<16|e[n++]<<24;e=t.g[0],n=t.g[1],r=t.g[2];var i=t.g[3],o=e+(i^n&(r^i))+s[0]+3614090360&4294967295;e=n+(o<<7&4294967295|o>>>25),o=i+(r^e&(n^r))+s[1]+3905402710&4294967295,i=e+(o<<12&4294967295|o>>>20),o=r+(n^i&(e^n))+s[2]+606105819&4294967295,r=i+(o<<17&4294967295|o>>>15),o=n+(e^r&(i^e))+s[3]+3250441966&4294967295,n=r+(o<<22&4294967295|o>>>10),o=e+(i^n&(r^i))+s[4]+4118548399&4294967295,e=n+(o<<7&4294967295|o>>>25),o=i+(r^e&(n^r))+s[5]+1200080426&4294967295,i=e+(o<<12&4294967295|o>>>20),o=r+(n^i&(e^n))+s[6]+2821735955&4294967295,r=i+(o<<17&4294967295|o>>>15),o=n+(e^r&(i^e))+s[7]+4249261313&4294967295,n=r+(o<<22&4294967295|o>>>10),o=e+(i^n&(r^i))+s[8]+1770035416&4294967295,e=n+(o<<7&4294967295|o>>>25),o=i+(r^e&(n^r))+s[9]+2336552879&4294967295,i=e+(o<<12&4294967295|o>>>20),o=r+(n^i&(e^n))+s[10]+4294925233&4294967295,r=i+(o<<17&4294967295|o>>>15),o=n+(e^r&(i^e))+s[11]+2304563134&4294967295,n=r+(o<<22&4294967295|o>>>10),o=e+(i^n&(r^i))+s[12]+1804603682&4294967295,e=n+(o<<7&4294967295|o>>>25),o=i+(r^e&(n^r))+s[13]+4254626195&4294967295,i=e+(o<<12&4294967295|o>>>20),o=r+(n^i&(e^n))+s[14]+2792965006&4294967295,r=i+(o<<17&4294967295|o>>>15),o=n+(e^r&(i^e))+s[15]+1236535329&4294967295,n=r+(o<<22&4294967295|o>>>10),o=e+(r^i&(n^r))+s[1]+4129170786&4294967295,e=n+(o<<5&4294967295|o>>>27),o=i+(n^r&(e^n))+s[6]+3225465664&4294967295,i=e+(o<<9&4294967295|o>>>23),o=r+(e^n&(i^e))+s[11]+643717713&4294967295,r=i+(o<<14&4294967295|o>>>18),o=n+(i^e&(r^i))+s[0]+3921069994&4294967295,n=r+(o<<20&4294967295|o>>>12),o=e+(r^i&(n^r))+s[5]+3593408605&4294967295,e=n+(o<<5&4294967295|o>>>27),o=i+(n^r&(e^n))+s[10]+38016083&4294967295,i=e+(o<<9&4294967295|o>>>23),o=r+(e^n&(i^e))+s[15]+3634488961&4294967295,r=i+(o<<14&4294967295|o>>>18),o=n+(i^e&(r^i))+s[4]+3889429448&4294967295,n=r+(o<<20&4294967295|o>>>12),o=e+(r^i&(n^r))+s[9]+568446438&4294967295,e=n+(o<<5&4294967295|o>>>27),o=i+(n^r&(e^n))+s[14]+3275163606&4294967295,i=e+(o<<9&4294967295|o>>>23),o=r+(e^n&(i^e))+s[3]+4107603335&4294967295,r=i+(o<<14&4294967295|o>>>18),o=n+(i^e&(r^i))+s[8]+1163531501&4294967295,n=r+(o<<20&4294967295|o>>>12),o=e+(r^i&(n^r))+s[13]+2850285829&4294967295,e=n+(o<<5&4294967295|o>>>27),o=i+(n^r&(e^n))+s[2]+4243563512&4294967295,i=e+(o<<9&4294967295|o>>>23),o=r+(e^n&(i^e))+s[7]+1735328473&4294967295,r=i+(o<<14&4294967295|o>>>18),o=n+(i^e&(r^i))+s[12]+2368359562&4294967295,n=r+(o<<20&4294967295|o>>>12),o=e+(n^r^i)+s[5]+4294588738&4294967295,e=n+(o<<4&4294967295|o>>>28),o=i+(e^n^r)+s[8]+2272392833&4294967295,i=e+(o<<11&4294967295|o>>>21),o=r+(i^e^n)+s[11]+1839030562&4294967295,r=i+(o<<16&4294967295|o>>>16),o=n+(r^i^e)+s[14]+4259657740&4294967295,n=r+(o<<23&4294967295|o>>>9),o=e+(n^r^i)+s[1]+2763975236&4294967295,e=n+(o<<4&4294967295|o>>>28),o=i+(e^n^r)+s[4]+1272893353&4294967295,i=e+(o<<11&4294967295|o>>>21),o=r+(i^e^n)+s[7]+4139469664&4294967295,r=i+(o<<16&4294967295|o>>>16),o=n+(r^i^e)+s[10]+3200236656&4294967295,n=r+(o<<23&4294967295|o>>>9),o=e+(n^r^i)+s[13]+681279174&4294967295,e=n+(o<<4&4294967295|o>>>28),o=i+(e^n^r)+s[0]+3936430074&4294967295,i=e+(o<<11&4294967295|o>>>21),o=r+(i^e^n)+s[3]+3572445317&4294967295,r=i+(o<<16&4294967295|o>>>16),o=n+(r^i^e)+s[6]+76029189&4294967295,n=r+(o<<23&4294967295|o>>>9),o=e+(n^r^i)+s[9]+3654602809&4294967295,e=n+(o<<4&4294967295|o>>>28),o=i+(e^n^r)+s[12]+3873151461&4294967295,i=e+(o<<11&4294967295|o>>>21),o=r+(i^e^n)+s[15]+530742520&4294967295,r=i+(o<<16&4294967295|o>>>16),o=n+(r^i^e)+s[2]+3299628645&4294967295,n=r+(o<<23&4294967295|o>>>9),o=e+(r^(n|~i))+s[0]+4096336452&4294967295,e=n+(o<<6&4294967295|o>>>26),o=i+(n^(e|~r))+s[7]+1126891415&4294967295,i=e+(o<<10&4294967295|o>>>22),o=r+(e^(i|~n))+s[14]+2878612391&4294967295,r=i+(o<<15&4294967295|o>>>17),o=n+(i^(r|~e))+s[5]+4237533241&4294967295,n=r+(o<<21&4294967295|o>>>11),o=e+(r^(n|~i))+s[12]+1700485571&4294967295,e=n+(o<<6&4294967295|o>>>26),o=i+(n^(e|~r))+s[3]+2399980690&4294967295,i=e+(o<<10&4294967295|o>>>22),o=r+(e^(i|~n))+s[10]+4293915773&4294967295,r=i+(o<<15&4294967295|o>>>17),o=n+(i^(r|~e))+s[1]+2240044497&4294967295,n=r+(o<<21&4294967295|o>>>11),o=e+(r^(n|~i))+s[8]+1873313359&4294967295,e=n+(o<<6&4294967295|o>>>26),o=i+(n^(e|~r))+s[15]+4264355552&4294967295,i=e+(o<<10&4294967295|o>>>22),o=r+(e^(i|~n))+s[6]+2734768916&4294967295,r=i+(o<<15&4294967295|o>>>17),o=n+(i^(r|~e))+s[13]+1309151649&4294967295,n=r+(o<<21&4294967295|o>>>11),o=e+(r^(n|~i))+s[4]+4149444226&4294967295,e=n+(o<<6&4294967295|o>>>26),o=i+(n^(e|~r))+s[11]+3174756917&4294967295,i=e+(o<<10&4294967295|o>>>22),o=r+(e^(i|~n))+s[2]+718787259&4294967295,r=i+(o<<15&4294967295|o>>>17),o=n+(i^(r|~e))+s[9]+3951481745&4294967295,t.g[0]=t.g[0]+e&4294967295,t.g[1]=t.g[1]+(r+(o<<21&4294967295|o>>>11))&4294967295,t.g[2]=t.g[2]+r&4294967295,t.g[3]=t.g[3]+i&4294967295}St.prototype.j=function(t,e){e===void 0&&(e=t.length);for(var n=e-this.blockSize,s=this.m,r=this.h,i=0;i<e;){if(r==0)for(;i<=n;)Ja(this,t,i),i+=this.blockSize;if(typeof t=="string"){for(;i<e;)if(s[r++]=t.charCodeAt(i++),r==this.blockSize){Ja(this,s),r=0;break}}else for(;i<e;)if(s[r++]=t[i++],r==this.blockSize){Ja(this,s),r=0;break}}this.h=r,this.i+=e};St.prototype.l=function(){var t=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);t[0]=128;for(var e=1;e<t.length-8;++e)t[e]=0;var n=8*this.i;for(e=t.length-8;e<t.length;++e)t[e]=n&255,n/=256;for(this.j(t),t=Array(16),e=n=0;4>e;++e)for(var s=0;32>s;s+=8)t[n++]=this.g[e]>>>s&255;return t};function ae(t,e){this.h=e;for(var n=[],s=!0,r=t.length-1;0<=r;r--){var i=t[r]|0;s&&i==e||(n[r]=i,s=!1)}this.g=n}var M0={};function Vl(t){return-128<=t&&128>t?jE(t,function(e){return new ae([e|0],0>e?-1:0)}):new ae([t|0],0>t?-1:0)}function Lt(t){if(isNaN(t)||!isFinite(t))return Is;if(0>t)return $e(Lt(-t));for(var e=[],n=1,s=0;t>=n;s++)e[s]=t/n|0,n*=Pc;return new ae(e,0)}function Ig(t,e){if(t.length==0)throw Error("number format error: empty string");if(e=e||10,2>e||36<e)throw Error("radix out of range: "+e);if(t.charAt(0)=="-")return $e(Ig(t.substring(1),e));if(0<=t.indexOf("-"))throw Error('number format error: interior "-" character');for(var n=Lt(Math.pow(e,8)),s=Is,r=0;r<t.length;r+=8){var i=Math.min(8,t.length-r),o=parseInt(t.substring(r,r+i),e);8>i?(i=Lt(Math.pow(e,i)),s=s.R(i).add(Lt(o))):(s=s.R(n),s=s.add(Lt(o)))}return s}var Pc=4294967296,Is=Vl(0),Mc=Vl(1),Lh=Vl(16777216);k=ae.prototype;k.ea=function(){if(dt(this))return-$e(this).ea();for(var t=0,e=1,n=0;n<this.g.length;n++){var s=this.D(n);t+=(0<=s?s:Pc+s)*e,e*=Pc}return t};k.toString=function(t){if(t=t||10,2>t||36<t)throw Error("radix out of range: "+t);if(en(this))return"0";if(dt(this))return"-"+$e(this).toString(t);for(var e=Lt(Math.pow(t,6)),n=this,s="";;){var r=Eo(n,e).g;n=wo(n,r.R(e));var i=((0<n.g.length?n.g[0]:n.h)>>>0).toString(t);if(n=r,en(n))return i+s;for(;6>i.length;)i="0"+i;s=i+s}};k.D=function(t){return 0>t?0:t<this.g.length?this.g[t]:this.h};function en(t){if(t.h!=0)return!1;for(var e=0;e<t.g.length;e++)if(t.g[e]!=0)return!1;return!0}function dt(t){return t.h==-1}k.X=function(t){return t=wo(this,t),dt(t)?-1:en(t)?0:1};function $e(t){for(var e=t.g.length,n=[],s=0;s<e;s++)n[s]=~t.g[s];return new ae(n,~t.h).add(Mc)}k.abs=function(){return dt(this)?$e(this):this};k.add=function(t){for(var e=Math.max(this.g.length,t.g.length),n=[],s=0,r=0;r<=e;r++){var i=s+(this.D(r)&65535)+(t.D(r)&65535),o=(i>>>16)+(this.D(r)>>>16)+(t.D(r)>>>16);s=o>>>16,i&=65535,o&=65535,n[r]=o<<16|i}return new ae(n,n[n.length-1]&-2147483648?-1:0)};function wo(t,e){return t.add($e(e))}k.R=function(t){if(en(this)||en(t))return Is;if(dt(this))return dt(t)?$e(this).R($e(t)):$e($e(this).R(t));if(dt(t))return $e(this.R($e(t)));if(0>this.X(Lh)&&0>t.X(Lh))return Lt(this.ea()*t.ea());for(var e=this.g.length+t.g.length,n=[],s=0;s<2*e;s++)n[s]=0;for(s=0;s<this.g.length;s++)for(var r=0;r<t.g.length;r++){var i=this.D(s)>>>16,o=this.D(s)&65535,a=t.D(r)>>>16,c=t.D(r)&65535;n[2*s+2*r]+=o*c,Mi(n,2*s+2*r),n[2*s+2*r+1]+=i*c,Mi(n,2*s+2*r+1),n[2*s+2*r+1]+=o*a,Mi(n,2*s+2*r+1),n[2*s+2*r+2]+=i*a,Mi(n,2*s+2*r+2)}for(s=0;s<e;s++)n[s]=n[2*s+1]<<16|n[2*s];for(s=e;s<2*e;s++)n[s]=0;return new ae(n,0)};function Mi(t,e){for(;(t[e]&65535)!=t[e];)t[e+1]+=t[e]>>>16,t[e]&=65535,e++}function sr(t,e){this.g=t,this.h=e}function Eo(t,e){if(en(e))throw Error("division by zero");if(en(t))return new sr(Is,Is);if(dt(t))return e=Eo($e(t),e),new sr($e(e.g),$e(e.h));if(dt(e))return e=Eo(t,$e(e)),new sr($e(e.g),e.h);if(30<t.g.length){if(dt(t)||dt(e))throw Error("slowDivide_ only works with positive integers.");for(var n=Mc,s=e;0>=s.X(t);)n=Fh(n),s=Fh(s);var r=gs(n,1),i=gs(s,1);for(s=gs(s,2),n=gs(n,2);!en(s);){var o=i.add(s);0>=o.X(t)&&(r=r.add(n),i=o),s=gs(s,1),n=gs(n,1)}return e=wo(t,r.R(e)),new sr(r,e)}for(r=Is;0<=t.X(e);){for(n=Math.max(1,Math.floor(t.ea()/e.ea())),s=Math.ceil(Math.log(n)/Math.LN2),s=48>=s?1:Math.pow(2,s-48),i=Lt(n),o=i.R(e);dt(o)||0<o.X(t);)n-=s,i=Lt(n),o=i.R(e);en(i)&&(i=Mc),r=r.add(i),t=wo(t,o)}return new sr(r,t)}k.gb=function(t){return Eo(this,t).h};k.and=function(t){for(var e=Math.max(this.g.length,t.g.length),n=[],s=0;s<e;s++)n[s]=this.D(s)&t.D(s);return new ae(n,this.h&t.h)};k.or=function(t){for(var e=Math.max(this.g.length,t.g.length),n=[],s=0;s<e;s++)n[s]=this.D(s)|t.D(s);return new ae(n,this.h|t.h)};k.xor=function(t){for(var e=Math.max(this.g.length,t.g.length),n=[],s=0;s<e;s++)n[s]=this.D(s)^t.D(s);return new ae(n,this.h^t.h)};function Fh(t){for(var e=t.g.length+1,n=[],s=0;s<e;s++)n[s]=t.D(s)<<1|t.D(s-1)>>>31;return new ae(n,t.h)}function gs(t,e){var n=e>>5;e%=32;for(var s=t.g.length-n,r=[],i=0;i<s;i++)r[i]=0<e?t.D(i+n)>>>e|t.D(i+n+1)<<32-e:t.D(i+n);return new ae(r,t.h)}_o.prototype.createWebChannel=_o.prototype.g;ht.prototype.send=ht.prototype.u;ht.prototype.open=ht.prototype.m;ht.prototype.close=ht.prototype.close;ra.NO_ERROR=0;ra.TIMEOUT=8;ra.HTTP_ERROR=6;$p.COMPLETE="complete";Bp.EventType=oi;oi.OPEN="a";oi.CLOSE="b";oi.ERROR="c";oi.MESSAGE="d";Me.prototype.listen=Me.prototype.O;be.prototype.listenOnce=be.prototype.P;be.prototype.getLastError=be.prototype.Sa;be.prototype.getLastErrorCode=be.prototype.Ia;be.prototype.getStatus=be.prototype.da;be.prototype.getResponseJson=be.prototype.Wa;be.prototype.getResponseText=be.prototype.ja;be.prototype.send=be.prototype.ha;be.prototype.setWithCredentials=be.prototype.Oa;St.prototype.digest=St.prototype.l;St.prototype.reset=St.prototype.reset;St.prototype.update=St.prototype.j;ae.prototype.add=ae.prototype.add;ae.prototype.multiply=ae.prototype.R;ae.prototype.modulo=ae.prototype.gb;ae.prototype.compare=ae.prototype.X;ae.prototype.toNumber=ae.prototype.ea;ae.prototype.toString=ae.prototype.toString;ae.prototype.getBits=ae.prototype.D;ae.fromNumber=Lt;ae.fromString=Ig;var L0=function(){return new _o},F0=function(){return sa()},Xa=ra,U0=$p,V0=as,Uh={xb:0,Ab:1,Bb:2,Ub:3,Zb:4,Wb:5,Xb:6,Vb:7,Tb:8,Yb:9,PROXY:10,NOPROXY:11,Rb:12,Nb:13,Ob:14,Mb:15,Pb:16,Qb:17,tb:18,sb:19,ub:20},$0=li,Li=Bp,B0=be,j0=St,Ts=ae;const Vh="@firebase/firestore";/**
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
 */class qe{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}qe.UNAUTHENTICATED=new qe(null),qe.GOOGLE_CREDENTIALS=new qe("google-credentials-uid"),qe.FIRST_PARTY=new qe("first-party-uid"),qe.MOCK_USER=new qe("mock-user");/**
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
 */let Ks="9.23.0";/**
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
 */const ns=new ml("@firebase/firestore");function $h(){return ns.logLevel}function x(t,...e){if(ns.logLevel<=re.DEBUG){const n=e.map($l);ns.debug(`Firestore (${Ks}): ${t}`,...n)}}function an(t,...e){if(ns.logLevel<=re.ERROR){const n=e.map($l);ns.error(`Firestore (${Ks}): ${t}`,...n)}}function Os(t,...e){if(ns.logLevel<=re.WARN){const n=e.map($l);ns.warn(`Firestore (${Ks}): ${t}`,...n)}}function $l(t){if(typeof t=="string")return t;try{return e=t,JSON.stringify(e)}catch{return t}/**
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
*/var e}/**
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
 */function j(t="Unexpected state"){const e=`FIRESTORE (${Ks}) INTERNAL ASSERTION FAILED: `+t;throw an(e),new Error(e)}function ve(t,e){t||j()}function W(t,e){return t}/**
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
 */const v={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class O extends fn{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class kn{constructor(){this.promise=new Promise(((e,n)=>{this.resolve=e,this.reject=n}))}}/**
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
 */class Tg{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class q0{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable((()=>n(qe.UNAUTHENTICATED)))}shutdown(){}}class H0{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable((()=>n(this.token.user)))}shutdown(){this.changeListener=null}}class K0{constructor(e){this.t=e,this.currentUser=qe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){let s=this.i;const r=c=>this.i!==s?(s=this.i,n(c)):Promise.resolve();let i=new kn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new kn,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const c=i;e.enqueueRetryable((async()=>{await c.promise,await r(this.currentUser)}))},a=c=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.auth.addAuthTokenListener(this.o),o()};this.t.onInit((c=>a(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new kn)}}),0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then((s=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ve(typeof s.accessToken=="string"),new Tg(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const e=this.auth&&this.auth.getUid();return ve(e===null||typeof e=="string"),new qe(e)}}class z0{constructor(e,n,s){this.h=e,this.l=n,this.m=s,this.type="FirstParty",this.user=qe.FIRST_PARTY,this.g=new Map}p(){return this.m?this.m():null}get headers(){this.g.set("X-Goog-AuthUser",this.h);const e=this.p();return e&&this.g.set("Authorization",e),this.l&&this.g.set("X-Goog-Iam-Authorization-Token",this.l),this.g}}class W0{constructor(e,n,s){this.h=e,this.l=n,this.m=s}getToken(){return Promise.resolve(new z0(this.h,this.l,this.m))}start(e,n){e.enqueueRetryable((()=>n(qe.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class G0{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Q0{constructor(e){this.I=e,this.forceRefresh=!1,this.appCheck=null,this.T=null}start(e,n){const s=i=>{i.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.T;return this.T=i.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.appCheck.addTokenListener(this.o)};this.I.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.I.getImmediate({optional:!0});i?r(i):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((n=>n?(ve(typeof n.token=="string"),this.T=n.token,new G0(n.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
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
 */function Y0(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let s=0;s<t;s++)n[s]=Math.floor(256*Math.random());return n}/**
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
 */class Sg{static A(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/e.length)*e.length;let s="";for(;s.length<20;){const r=Y0(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<n&&(s+=e.charAt(r[i]%e.length))}return s}}function oe(t,e){return t<e?-1:t>e?1:0}function xs(t,e,n){return t.length===e.length&&t.every(((s,r)=>n(s,e[r])))}/**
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
 */class Oe{constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new O(v.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new O(v.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<-62135596800)throw new O(v.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new O(v.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Oe.fromMillis(Date.now())}static fromDate(e){return Oe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),s=Math.floor(1e6*(e-1e3*n));return new Oe(n,s)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?oe(this.nanoseconds,e.nanoseconds):oe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class H{constructor(e){this.timestamp=e}static fromTimestamp(e){return new H(e)}static min(){return new H(new Oe(0,0))}static max(){return new H(new Oe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class Kr{constructor(e,n,s){n===void 0?n=0:n>e.length&&j(),s===void 0?s=e.length-n:s>e.length-n&&j(),this.segments=e,this.offset=n,this.len=s}get length(){return this.len}isEqual(e){return Kr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Kr?e.forEach((s=>{n.push(s)})):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,s=this.limit();n<s;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const s=Math.min(e.length,n.length);for(let r=0;r<s;r++){const i=e.get(r),o=n.get(r);if(i<o)return-1;if(i>o)return 1}return e.length<n.length?-1:e.length>n.length?1:0}}class ye extends Kr{construct(e,n,s){return new ye(e,n,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}static fromString(...e){const n=[];for(const s of e){if(s.indexOf("//")>=0)throw new O(v.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);n.push(...s.split("/").filter((r=>r.length>0)))}return new ye(n)}static emptyPath(){return new ye([])}}const J0=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ze extends Kr{construct(e,n,s){return new ze(e,n,s)}static isValidIdentifier(e){return J0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ze.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new ze(["__name__"])}static fromServerFormat(e){const n=[];let s="",r=0;const i=()=>{if(s.length===0)throw new O(v.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(s),s=""};let o=!1;for(;r<e.length;){const a=e[r];if(a==="\\"){if(r+1===e.length)throw new O(v.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[r+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new O(v.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=c,r+=2}else a==="`"?(o=!o,r++):a!=="."||o?(s+=a,r++):(i(),r++)}if(i(),o)throw new O(v.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ze(n)}static emptyPath(){return new ze([])}}/**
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
 */class F{constructor(e){this.path=e}static fromPath(e){return new F(ye.fromString(e))}static fromName(e){return new F(ye.fromString(e).popFirst(5))}static empty(){return new F(ye.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ye.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return ye.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new F(new ye(e.slice()))}}function X0(t,e){const n=t.toTimestamp().seconds,s=t.toTimestamp().nanoseconds+1,r=H.fromTimestamp(s===1e9?new Oe(n+1,0):new Oe(n,s));return new Dn(r,F.empty(),e)}function Z0(t){return new Dn(t.readTime,t.key,-1)}class Dn{constructor(e,n,s){this.readTime=e,this.documentKey=n,this.largestBatchId=s}static min(){return new Dn(H.min(),F.empty(),-1)}static max(){return new Dn(H.max(),F.empty(),-1)}}function eI(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=F.comparator(t.documentKey,e.documentKey),n!==0?n:oe(t.largestBatchId,e.largestBatchId))}/**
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
 */const tI="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class nI{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function fi(t){if(t.code!==v.FAILED_PRECONDITION||t.message!==tI)throw t;x("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class T{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)}),(n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)}))}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&j(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new T(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(n,i).next(s,r)}}))}toPromise(){return new Promise(((e,n)=>{this.next(e,n)}))}wrapUserFunction(e){try{const n=e();return n instanceof T?n:T.resolve(n)}catch(n){return T.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction((()=>e(n))):T.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction((()=>e(n))):T.reject(n)}static resolve(e){return new T(((n,s)=>{n(e)}))}static reject(e){return new T(((n,s)=>{s(e)}))}static waitFor(e){return new T(((n,s)=>{let r=0,i=0,o=!1;e.forEach((a=>{++r,a.next((()=>{++i,o&&i===r&&n()}),(c=>s(c)))})),o=!0,i===r&&n()}))}static or(e){let n=T.resolve(!1);for(const s of e)n=n.next((r=>r?T.resolve(r):s()));return n}static forEach(e,n){const s=[];return e.forEach(((r,i)=>{s.push(n.call(this,r,i))})),this.waitFor(s)}static mapArray(e,n){return new T(((s,r)=>{const i=e.length,o=new Array(i);let a=0;for(let c=0;c<i;c++){const l=c;n(e[l]).next((u=>{o[l]=u,++a,a===i&&s(o)}),(u=>r(u)))}}))}static doWhile(e,n){return new T(((s,r)=>{const i=()=>{e()===!0?n().next((()=>{i()}),r):s()};i()}))}}function di(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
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
 */class Bl{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=s=>this.ot(s),this.ut=s=>n.writeSequenceNumber(s))}ot(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ut&&this.ut(e),e}}Bl.ct=-1;function fa(t){return t==null}function Io(t){return t===0&&1/t==-1/0}function sI(t){return typeof t=="number"&&Number.isInteger(t)&&!Io(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */function Bh(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function zs(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function bg(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class _e{constructor(e,n){this.comparator=e,this.root=n||Ve.EMPTY}insert(e,n){return new _e(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Ve.BLACK,null,null))}remove(e){return new _e(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ve.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return n.value;s<0?n=n.left:s>0&&(n=n.right)}return null}indexOf(e){let n=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return n+s.left.size;r<0?s=s.left:(n+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((n,s)=>(e(n,s),!1)))}toString(){const e=[];return this.inorderTraversal(((n,s)=>(e.push(`${n}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Fi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Fi(this.root,e,this.comparator,!1)}getReverseIterator(){return new Fi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Fi(this.root,e,this.comparator,!0)}}class Fi{constructor(e,n,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?s(e.key,n):1,n&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ve{constructor(e,n,s,r,i){this.key=e,this.value=n,this.color=s??Ve.RED,this.left=r??Ve.EMPTY,this.right=i??Ve.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,s,r,i){return new Ve(e??this.key,n??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,n,s),null):i===0?r.copy(null,n,null,null,null):r.copy(null,null,null,null,r.right.insert(e,n,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return Ve.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let s,r=this;if(n(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,n),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),n(e,r.key)===0){if(r.right.isEmpty())return Ve.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,n))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ve.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ve.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw j();const e=this.left.check();if(e!==this.right.check())throw j();return e+(this.isRed()?0:1)}}Ve.EMPTY=null,Ve.RED=!0,Ve.BLACK=!1;Ve.EMPTY=new class{constructor(){this.size=0}get key(){throw j()}get value(){throw j()}get color(){throw j()}get left(){throw j()}get right(){throw j()}copy(t,e,n,s,r){return this}insert(t,e,n){return new Ve(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Ye{constructor(e){this.comparator=e,this.data=new _e(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((n,s)=>(e(n),!1)))}forEachInRange(e,n){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;n(r.key)}}forEachWhile(e,n){let s;for(s=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new jh(this.data.getIterator())}getIteratorFrom(e){return new jh(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach((s=>{n=n.add(s)})),n}isEqual(e){if(!(e instanceof Ye)||this.size!==e.size)return!1;const n=this.data.getIterator(),s=e.data.getIterator();for(;n.hasNext();){const r=n.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((n=>{e.push(n)})),e}toString(){const e=[];return this.forEach((n=>e.push(n))),"SortedSet("+e.toString()+")"}copy(e){const n=new Ye(this.comparator);return n.data=e,n}}class jh{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class wt{constructor(e){this.fields=e,e.sort(ze.comparator)}static empty(){return new wt([])}unionWith(e){let n=new Ye(ze.comparator);for(const s of this.fields)n=n.add(s);for(const s of e)n=n.add(s);return new wt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return xs(this.fields,e.fields,((n,s)=>n.isEqual(s)))}}/**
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
 */class Cg extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Xe{constructor(e){this.binaryString=e}static fromBase64String(e){const n=(function(s){try{return atob(s)}catch(r){throw typeof DOMException<"u"&&r instanceof DOMException?new Cg("Invalid base64 string: "+r):r}})(e);return new Xe(n)}static fromUint8Array(e){const n=(function(s){let r="";for(let i=0;i<s.length;++i)r+=String.fromCharCode(s[i]);return r})(e);return new Xe(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return e=this.binaryString,btoa(e);var e}toUint8Array(){return(function(e){const n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return oe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Xe.EMPTY_BYTE_STRING=new Xe("");const rI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function On(t){if(ve(!!t),typeof t=="string"){let e=0;const n=rI.exec(t);if(ve(!!n),n[1]){let r=n[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(t);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:Ne(t.seconds),nanos:Ne(t.nanos)}}function Ne(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ss(t){return typeof t=="string"?Xe.fromBase64String(t):Xe.fromUint8Array(t)}/**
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
 */function jl(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function ql(t){const e=t.mapValue.fields.__previous_value__;return jl(e)?ql(e):e}function zr(t){const e=On(t.mapValue.fields.__local_write_time__.timestampValue);return new Oe(e.seconds,e.nanos)}/**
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
 */class iI{constructor(e,n,s,r,i,o,a,c,l){this.databaseId=e,this.appId=n,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=l}}class Wr{constructor(e,n){this.projectId=e,this.database=n||"(default)"}static empty(){return new Wr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Wr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Ui={mapValue:{}};function rs(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?jl(t)?4:oI(t)?9007199254740991:10:j()}function Kt(t,e){if(t===e)return!0;const n=rs(t);if(n!==rs(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return zr(t).isEqual(zr(e));case 3:return(function(s,r){if(typeof s.timestampValue=="string"&&typeof r.timestampValue=="string"&&s.timestampValue.length===r.timestampValue.length)return s.timestampValue===r.timestampValue;const i=On(s.timestampValue),o=On(r.timestampValue);return i.seconds===o.seconds&&i.nanos===o.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(s,r){return ss(s.bytesValue).isEqual(ss(r.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(s,r){return Ne(s.geoPointValue.latitude)===Ne(r.geoPointValue.latitude)&&Ne(s.geoPointValue.longitude)===Ne(r.geoPointValue.longitude)})(t,e);case 2:return(function(s,r){if("integerValue"in s&&"integerValue"in r)return Ne(s.integerValue)===Ne(r.integerValue);if("doubleValue"in s&&"doubleValue"in r){const i=Ne(s.doubleValue),o=Ne(r.doubleValue);return i===o?Io(i)===Io(o):isNaN(i)&&isNaN(o)}return!1})(t,e);case 9:return xs(t.arrayValue.values||[],e.arrayValue.values||[],Kt);case 10:return(function(s,r){const i=s.mapValue.fields||{},o=r.mapValue.fields||{};if(Bh(i)!==Bh(o))return!1;for(const a in i)if(i.hasOwnProperty(a)&&(o[a]===void 0||!Kt(i[a],o[a])))return!1;return!0})(t,e);default:return j()}}function Gr(t,e){return(t.values||[]).find((n=>Kt(n,e)))!==void 0}function Ps(t,e){if(t===e)return 0;const n=rs(t),s=rs(e);if(n!==s)return oe(n,s);switch(n){case 0:case 9007199254740991:return 0;case 1:return oe(t.booleanValue,e.booleanValue);case 2:return(function(r,i){const o=Ne(r.integerValue||r.doubleValue),a=Ne(i.integerValue||i.doubleValue);return o<a?-1:o>a?1:o===a?0:isNaN(o)?isNaN(a)?0:-1:1})(t,e);case 3:return qh(t.timestampValue,e.timestampValue);case 4:return qh(zr(t),zr(e));case 5:return oe(t.stringValue,e.stringValue);case 6:return(function(r,i){const o=ss(r),a=ss(i);return o.compareTo(a)})(t.bytesValue,e.bytesValue);case 7:return(function(r,i){const o=r.split("/"),a=i.split("/");for(let c=0;c<o.length&&c<a.length;c++){const l=oe(o[c],a[c]);if(l!==0)return l}return oe(o.length,a.length)})(t.referenceValue,e.referenceValue);case 8:return(function(r,i){const o=oe(Ne(r.latitude),Ne(i.latitude));return o!==0?o:oe(Ne(r.longitude),Ne(i.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return(function(r,i){const o=r.values||[],a=i.values||[];for(let c=0;c<o.length&&c<a.length;++c){const l=Ps(o[c],a[c]);if(l)return l}return oe(o.length,a.length)})(t.arrayValue,e.arrayValue);case 10:return(function(r,i){if(r===Ui.mapValue&&i===Ui.mapValue)return 0;if(r===Ui.mapValue)return 1;if(i===Ui.mapValue)return-1;const o=r.fields||{},a=Object.keys(o),c=i.fields||{},l=Object.keys(c);a.sort(),l.sort();for(let u=0;u<a.length&&u<l.length;++u){const h=oe(a[u],l[u]);if(h!==0)return h;const p=Ps(o[a[u]],c[l[u]]);if(p!==0)return p}return oe(a.length,l.length)})(t.mapValue,e.mapValue);default:throw j()}}function qh(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return oe(t,e);const n=On(t),s=On(e),r=oe(n.seconds,s.seconds);return r!==0?r:oe(n.nanos,s.nanos)}function Ms(t){return Lc(t)}function Lc(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?(function(s){const r=On(s);return`time(${r.seconds},${r.nanos})`})(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?ss(t.bytesValue).toBase64():"referenceValue"in t?(n=t.referenceValue,F.fromName(n).toString()):"geoPointValue"in t?`geo(${(e=t.geoPointValue).latitude},${e.longitude})`:"arrayValue"in t?(function(s){let r="[",i=!0;for(const o of s.values||[])i?i=!1:r+=",",r+=Lc(o);return r+"]"})(t.arrayValue):"mapValue"in t?(function(s){const r=Object.keys(s.fields||{}).sort();let i="{",o=!0;for(const a of r)o?o=!1:i+=",",i+=`${a}:${Lc(s.fields[a])}`;return i+"}"})(t.mapValue):j();var e,n}function Hh(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Fc(t){return!!t&&"integerValue"in t}function Hl(t){return!!t&&"arrayValue"in t}function Kh(t){return!!t&&"nullValue"in t}function zh(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function zi(t){return!!t&&"mapValue"in t}function Sr(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return zs(t.mapValue.fields,((n,s)=>e.mapValue.fields[n]=Sr(s))),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Sr(t.arrayValue.values[n]);return e}return Object.assign({},t)}function oI(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class pt{constructor(e){this.value=e}static empty(){return new pt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let s=0;s<e.length-1;++s)if(n=(n.mapValue.fields||{})[e.get(s)],!zi(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Sr(n)}setAll(e){let n=ze.emptyPath(),s={},r=[];e.forEach(((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,s,r),s={},r=[],n=a.popLast()}o?s[a.lastSegment()]=Sr(o):r.push(a.lastSegment())}));const i=this.getFieldsMap(n);this.applyChanges(i,s,r)}delete(e){const n=this.field(e.popLast());zi(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Kt(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=n.mapValue.fields[e.get(s)];zi(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},n.mapValue.fields[e.get(s)]=r),n=r}return n.mapValue.fields}applyChanges(e,n,s){zs(n,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new pt(Sr(this.value))}}function Ag(t){const e=[];return zs(t.fields,((n,s)=>{const r=new ze([n]);if(zi(s)){const i=Ag(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new wt(e)}/**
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
 */class Ke{constructor(e,n,s,r,i,o,a){this.key=e,this.documentType=n,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new Ke(e,0,H.min(),H.min(),H.min(),pt.empty(),0)}static newFoundDocument(e,n,s,r){return new Ke(e,1,n,H.min(),s,r,0)}static newNoDocument(e,n){return new Ke(e,2,n,H.min(),H.min(),pt.empty(),0)}static newUnknownDocument(e,n){return new Ke(e,3,n,H.min(),H.min(),pt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(H.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=pt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=pt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=H.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Ke&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Ke(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class To{constructor(e,n){this.position=e,this.inclusive=n}}function Wh(t,e,n){let s=0;for(let r=0;r<t.position.length;r++){const i=e[r],o=t.position[r];if(i.field.isKeyField()?s=F.comparator(F.fromName(o.referenceValue),n.key):s=Ps(o,n.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function Gh(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Kt(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class br{constructor(e,n="asc"){this.field=e,this.dir=n}}function aI(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class kg{}class De extends kg{constructor(e,n,s){super(),this.field=e,this.op=n,this.value=s}static create(e,n,s){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,s):new lI(e,n,s):n==="array-contains"?new fI(e,s):n==="in"?new dI(e,s):n==="not-in"?new pI(e,s):n==="array-contains-any"?new gI(e,s):new De(e,n,s)}static createKeyFieldInFilter(e,n,s){return n==="in"?new uI(e,s):new hI(e,s)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&this.matchesComparison(Ps(n,this.value)):n!==null&&rs(this.value)===rs(n)&&this.matchesComparison(Ps(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return j()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}getFirstInequalityField(){return this.isInequality()?this.field:null}}class bt extends kg{constructor(e,n){super(),this.filters=e,this.op=n,this.lt=null}static create(e,n){return new bt(e,n)}matches(e){return Rg(this)?this.filters.find((n=>!n.matches(e)))===void 0:this.filters.find((n=>n.matches(e)))!==void 0}getFlattenedFilters(){return this.lt!==null||(this.lt=this.filters.reduce(((e,n)=>e.concat(n.getFlattenedFilters())),[])),this.lt}getFilters(){return Object.assign([],this.filters)}getFirstInequalityField(){const e=this.ft((n=>n.isInequality()));return e!==null?e.field:null}ft(e){for(const n of this.getFlattenedFilters())if(e(n))return n;return null}}function Rg(t){return t.op==="and"}function Ng(t){return cI(t)&&Rg(t)}function cI(t){for(const e of t.filters)if(e instanceof bt)return!1;return!0}function Uc(t){if(t instanceof De)return t.field.canonicalString()+t.op.toString()+Ms(t.value);if(Ng(t))return t.filters.map((e=>Uc(e))).join(",");{const e=t.filters.map((n=>Uc(n))).join(",");return`${t.op}(${e})`}}function Dg(t,e){return t instanceof De?(function(n,s){return s instanceof De&&n.op===s.op&&n.field.isEqual(s.field)&&Kt(n.value,s.value)})(t,e):t instanceof bt?(function(n,s){return s instanceof bt&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce(((r,i,o)=>r&&Dg(i,s.filters[o])),!0):!1})(t,e):void j()}function Og(t){return t instanceof De?(function(e){return`${e.field.canonicalString()} ${e.op} ${Ms(e.value)}`})(t):t instanceof bt?(function(e){return e.op.toString()+" {"+e.getFilters().map(Og).join(" ,")+"}"})(t):"Filter"}class lI extends De{constructor(e,n,s){super(e,n,s),this.key=F.fromName(s.referenceValue)}matches(e){const n=F.comparator(e.key,this.key);return this.matchesComparison(n)}}class uI extends De{constructor(e,n){super(e,"in",n),this.keys=xg("in",n)}matches(e){return this.keys.some((n=>n.isEqual(e.key)))}}class hI extends De{constructor(e,n){super(e,"not-in",n),this.keys=xg("not-in",n)}matches(e){return!this.keys.some((n=>n.isEqual(e.key)))}}function xg(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map((s=>F.fromName(s.referenceValue)))}class fI extends De{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Hl(n)&&Gr(n.arrayValue,this.value)}}class dI extends De{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Gr(this.value.arrayValue,n)}}class pI extends De{constructor(e,n){super(e,"not-in",n)}matches(e){if(Gr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&!Gr(this.value.arrayValue,n)}}class gI extends De{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Hl(n)||!n.arrayValue.values)&&n.arrayValue.values.some((s=>Gr(this.value.arrayValue,s)))}}/**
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
 */class mI{constructor(e,n=null,s=[],r=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=a,this.dt=null}}function Qh(t,e=null,n=[],s=[],r=null,i=null,o=null){return new mI(t,e,n,s,r,i,o)}function Kl(t){const e=W(t);if(e.dt===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map((s=>Uc(s))).join(","),n+="|ob:",n+=e.orderBy.map((s=>(function(r){return r.field.canonicalString()+r.dir})(s))).join(","),fa(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map((s=>Ms(s))).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map((s=>Ms(s))).join(",")),e.dt=n}return e.dt}function zl(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!aI(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Dg(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Gh(t.startAt,e.startAt)&&Gh(t.endAt,e.endAt)}function Vc(t){return F.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */class pi{constructor(e,n=null,s=[],r=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.wt=null,this._t=null,this.startAt,this.endAt}}function yI(t,e,n,s,r,i,o,a){return new pi(t,e,n,s,r,i,o,a)}function Wl(t){return new pi(t)}function Yh(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function Pg(t){return t.explicitOrderBy.length>0?t.explicitOrderBy[0].field:null}function Gl(t){for(const e of t.filters){const n=e.getFirstInequalityField();if(n!==null)return n}return null}function Mg(t){return t.collectionGroup!==null}function Ss(t){const e=W(t);if(e.wt===null){e.wt=[];const n=Gl(e),s=Pg(e);if(n!==null&&s===null)n.isKeyField()||e.wt.push(new br(n)),e.wt.push(new br(ze.keyField(),"asc"));else{let r=!1;for(const i of e.explicitOrderBy)e.wt.push(i),i.field.isKeyField()&&(r=!0);if(!r){const i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";e.wt.push(new br(ze.keyField(),i))}}}return e.wt}function cn(t){const e=W(t);if(!e._t)if(e.limitType==="F")e._t=Qh(e.path,e.collectionGroup,Ss(e),e.filters,e.limit,e.startAt,e.endAt);else{const n=[];for(const i of Ss(e)){const o=i.dir==="desc"?"asc":"desc";n.push(new br(i.field,o))}const s=e.endAt?new To(e.endAt.position,e.endAt.inclusive):null,r=e.startAt?new To(e.startAt.position,e.startAt.inclusive):null;e._t=Qh(e.path,e.collectionGroup,n,e.filters,e.limit,s,r)}return e._t}function $c(t,e){e.getFirstInequalityField(),Gl(t);const n=t.filters.concat([e]);return new pi(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function Bc(t,e,n){return new pi(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function da(t,e){return zl(cn(t),cn(e))&&t.limitType===e.limitType}function Lg(t){return`${Kl(cn(t))}|lt:${t.limitType}`}function jc(t){return`Query(target=${(function(e){let n=e.path.canonicalString();return e.collectionGroup!==null&&(n+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(n+=`, filters: [${e.filters.map((s=>Og(s))).join(", ")}]`),fa(e.limit)||(n+=", limit: "+e.limit),e.orderBy.length>0&&(n+=`, orderBy: [${e.orderBy.map((s=>(function(r){return`${r.field.canonicalString()} (${r.dir})`})(s))).join(", ")}]`),e.startAt&&(n+=", startAt: ",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map((s=>Ms(s))).join(",")),e.endAt&&(n+=", endAt: ",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map((s=>Ms(s))).join(",")),`Target(${n})`})(cn(t))}; limitType=${t.limitType})`}function pa(t,e){return e.isFoundDocument()&&(function(n,s){const r=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(r):F.isDocumentKey(n.path)?n.path.isEqual(r):n.path.isImmediateParentOf(r)})(t,e)&&(function(n,s){for(const r of Ss(n))if(!r.field.isKeyField()&&s.data.field(r.field)===null)return!1;return!0})(t,e)&&(function(n,s){for(const r of n.filters)if(!r.matches(s))return!1;return!0})(t,e)&&(function(n,s){return!(n.startAt&&!(function(r,i,o){const a=Wh(r,i,o);return r.inclusive?a<=0:a<0})(n.startAt,Ss(n),s)||n.endAt&&!(function(r,i,o){const a=Wh(r,i,o);return r.inclusive?a>=0:a>0})(n.endAt,Ss(n),s))})(t,e)}function vI(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Fg(t){return(e,n)=>{let s=!1;for(const r of Ss(t)){const i=_I(r,e,n);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function _I(t,e,n){const s=t.field.isKeyField()?F.comparator(e.key,n.key):(function(r,i,o){const a=i.data.field(r),c=o.data.field(r);return a!==null&&c!==null?Ps(a,c):j()})(t.field,e,n);switch(t.dir){case"asc":return s;case"desc":return-1*s;default:return j()}}/**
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
 */class Ws{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,n]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,n]);r.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[n]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){zs(this.inner,((n,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return bg(this.inner)}size(){return this.innerSize}}/**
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
 */const wI=new _e(F.comparator);function ln(){return wI}const Ug=new _e(F.comparator);function hr(...t){let e=Ug;for(const n of t)e=e.insert(n.key,n);return e}function Vg(t){let e=Ug;return t.forEach(((n,s)=>e=e.insert(n,s.overlayedDocument))),e}function Wn(){return Cr()}function $g(){return Cr()}function Cr(){return new Ws((t=>t.toString()),((t,e)=>t.isEqual(e)))}const EI=new _e(F.comparator),II=new Ye(F.comparator);function X(...t){let e=II;for(const n of t)e=e.add(n);return e}const TI=new Ye(oe);function SI(){return TI}/**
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
 */function Bg(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Io(e)?"-0":e}}function jg(t){return{integerValue:""+t}}function bI(t,e){return sI(e)?jg(e):Bg(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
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
 */class ga{constructor(){this._=void 0}}function CI(t,e,n){return t instanceof So?(function(s,r){const i={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return r&&jl(r)&&(r=ql(r)),r&&(i.fields.__previous_value__=r),{mapValue:i}})(n,e):t instanceof Qr?Hg(t,e):t instanceof Yr?Kg(t,e):(function(s,r){const i=qg(s,r),o=Jh(i)+Jh(s.gt);return Fc(i)&&Fc(s.gt)?jg(o):Bg(s.serializer,o)})(t,e)}function AI(t,e,n){return t instanceof Qr?Hg(t,e):t instanceof Yr?Kg(t,e):n}function qg(t,e){return t instanceof bo?Fc(n=e)||(function(s){return!!s&&"doubleValue"in s})(n)?e:{integerValue:0}:null;var n}class So extends ga{}class Qr extends ga{constructor(e){super(),this.elements=e}}function Hg(t,e){const n=zg(e);for(const s of t.elements)n.some((r=>Kt(r,s)))||n.push(s);return{arrayValue:{values:n}}}class Yr extends ga{constructor(e){super(),this.elements=e}}function Kg(t,e){let n=zg(e);for(const s of t.elements)n=n.filter((r=>!Kt(r,s)));return{arrayValue:{values:n}}}class bo extends ga{constructor(e,n){super(),this.serializer=e,this.gt=n}}function Jh(t){return Ne(t.integerValue||t.doubleValue)}function zg(t){return Hl(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function kI(t,e){return t.field.isEqual(e.field)&&(function(n,s){return n instanceof Qr&&s instanceof Qr||n instanceof Yr&&s instanceof Yr?xs(n.elements,s.elements,Kt):n instanceof bo&&s instanceof bo?Kt(n.gt,s.gt):n instanceof So&&s instanceof So})(t.transform,e.transform)}class RI{constructor(e,n){this.version=e,this.transformResults=n}}class rn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new rn}static exists(e){return new rn(void 0,e)}static updateTime(e){return new rn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Wi(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class ma{}function Wg(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Qg(t.key,rn.none()):new gi(t.key,t.data,rn.none());{const n=t.data,s=pt.empty();let r=new Ye(ze.comparator);for(let i of e.fields)if(!r.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new cs(t.key,s,new wt(r.toArray()),rn.none())}}function NI(t,e,n){t instanceof gi?(function(s,r,i){const o=s.value.clone(),a=Zh(s.fieldTransforms,r,i.transformResults);o.setAll(a),r.convertToFoundDocument(i.version,o).setHasCommittedMutations()})(t,e,n):t instanceof cs?(function(s,r,i){if(!Wi(s.precondition,r))return void r.convertToUnknownDocument(i.version);const o=Zh(s.fieldTransforms,r,i.transformResults),a=r.data;a.setAll(Gg(s)),a.setAll(o),r.convertToFoundDocument(i.version,a).setHasCommittedMutations()})(t,e,n):(function(s,r,i){r.convertToNoDocument(i.version).setHasCommittedMutations()})(0,e,n)}function Ar(t,e,n,s){return t instanceof gi?(function(r,i,o,a){if(!Wi(r.precondition,i))return o;const c=r.value.clone(),l=ef(r.fieldTransforms,a,i);return c.setAll(l),i.convertToFoundDocument(i.version,c).setHasLocalMutations(),null})(t,e,n,s):t instanceof cs?(function(r,i,o,a){if(!Wi(r.precondition,i))return o;const c=ef(r.fieldTransforms,a,i),l=i.data;return l.setAll(Gg(r)),l.setAll(c),i.convertToFoundDocument(i.version,l).setHasLocalMutations(),o===null?null:o.unionWith(r.fieldMask.fields).unionWith(r.fieldTransforms.map((u=>u.field)))})(t,e,n,s):(function(r,i,o){return Wi(r.precondition,i)?(i.convertToNoDocument(i.version).setHasLocalMutations(),null):o})(t,e,n)}function DI(t,e){let n=null;for(const s of t.fieldTransforms){const r=e.data.field(s.field),i=qg(s.transform,r||null);i!=null&&(n===null&&(n=pt.empty()),n.set(s.field,i))}return n||null}function Xh(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&xs(n,s,((r,i)=>kI(r,i)))})(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class gi extends ma{constructor(e,n,s,r=[]){super(),this.key=e,this.value=n,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class cs extends ma{constructor(e,n,s,r,i=[]){super(),this.key=e,this.data=n,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Gg(t){const e=new Map;return t.fieldMask.fields.forEach((n=>{if(!n.isEmpty()){const s=t.data.field(n);e.set(n,s)}})),e}function Zh(t,e,n){const s=new Map;ve(t.length===n.length);for(let r=0;r<n.length;r++){const i=t[r],o=i.transform,a=e.data.field(i.field);s.set(i.field,AI(o,a,n[r]))}return s}function ef(t,e,n){const s=new Map;for(const r of t){const i=r.transform,o=n.data.field(r.field);s.set(r.field,CI(i,o,e))}return s}class Qg extends ma{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class OI extends ma{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class xI{constructor(e,n,s,r){this.batchId=e,this.localWriteTime=n,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,n){const s=n.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&NI(i,e,s[r])}}applyToLocalView(e,n){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(n=Ar(s,e,n,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(n=Ar(s,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const s=$g();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(r.key)?null:a;const c=Wg(o,a);c!==null&&s.set(r.key,c),o.isValidDocument()||o.convertToNoDocument(H.min())})),s}keys(){return this.mutations.reduce(((e,n)=>e.add(n.key)),X())}isEqual(e){return this.batchId===e.batchId&&xs(this.mutations,e.mutations,((n,s)=>Xh(n,s)))&&xs(this.baseMutations,e.baseMutations,((n,s)=>Xh(n,s)))}}class Ql{constructor(e,n,s,r){this.batch=e,this.commitVersion=n,this.mutationResults=s,this.docVersions=r}static from(e,n,s){ve(e.mutations.length===s.length);let r=EI;const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new Ql(e,n,s,r)}}/**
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
 */class PI{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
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
 */class MI{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var ke,Z;function LI(t){switch(t){default:return j();case v.CANCELLED:case v.UNKNOWN:case v.DEADLINE_EXCEEDED:case v.RESOURCE_EXHAUSTED:case v.INTERNAL:case v.UNAVAILABLE:case v.UNAUTHENTICATED:return!1;case v.INVALID_ARGUMENT:case v.NOT_FOUND:case v.ALREADY_EXISTS:case v.PERMISSION_DENIED:case v.FAILED_PRECONDITION:case v.ABORTED:case v.OUT_OF_RANGE:case v.UNIMPLEMENTED:case v.DATA_LOSS:return!0}}function Yg(t){if(t===void 0)return an("GRPC error has no .code"),v.UNKNOWN;switch(t){case ke.OK:return v.OK;case ke.CANCELLED:return v.CANCELLED;case ke.UNKNOWN:return v.UNKNOWN;case ke.DEADLINE_EXCEEDED:return v.DEADLINE_EXCEEDED;case ke.RESOURCE_EXHAUSTED:return v.RESOURCE_EXHAUSTED;case ke.INTERNAL:return v.INTERNAL;case ke.UNAVAILABLE:return v.UNAVAILABLE;case ke.UNAUTHENTICATED:return v.UNAUTHENTICATED;case ke.INVALID_ARGUMENT:return v.INVALID_ARGUMENT;case ke.NOT_FOUND:return v.NOT_FOUND;case ke.ALREADY_EXISTS:return v.ALREADY_EXISTS;case ke.PERMISSION_DENIED:return v.PERMISSION_DENIED;case ke.FAILED_PRECONDITION:return v.FAILED_PRECONDITION;case ke.ABORTED:return v.ABORTED;case ke.OUT_OF_RANGE:return v.OUT_OF_RANGE;case ke.UNIMPLEMENTED:return v.UNIMPLEMENTED;case ke.DATA_LOSS:return v.DATA_LOSS;default:return j()}}(Z=ke||(ke={}))[Z.OK=0]="OK",Z[Z.CANCELLED=1]="CANCELLED",Z[Z.UNKNOWN=2]="UNKNOWN",Z[Z.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Z[Z.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Z[Z.NOT_FOUND=5]="NOT_FOUND",Z[Z.ALREADY_EXISTS=6]="ALREADY_EXISTS",Z[Z.PERMISSION_DENIED=7]="PERMISSION_DENIED",Z[Z.UNAUTHENTICATED=16]="UNAUTHENTICATED",Z[Z.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Z[Z.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Z[Z.ABORTED=10]="ABORTED",Z[Z.OUT_OF_RANGE=11]="OUT_OF_RANGE",Z[Z.UNIMPLEMENTED=12]="UNIMPLEMENTED",Z[Z.INTERNAL=13]="INTERNAL",Z[Z.UNAVAILABLE=14]="UNAVAILABLE",Z[Z.DATA_LOSS=15]="DATA_LOSS";/**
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
 */class Yl{constructor(){this.onExistenceFilterMismatchCallbacks=new Map}static get instance(){return Vi}static getOrCreateInstance(){return Vi===null&&(Vi=new Yl),Vi}onExistenceFilterMismatch(e){const n=Symbol();return this.onExistenceFilterMismatchCallbacks.set(n,e),()=>this.onExistenceFilterMismatchCallbacks.delete(n)}notifyOnExistenceFilterMismatch(e){this.onExistenceFilterMismatchCallbacks.forEach((n=>n(e)))}}let Vi=null;/**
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
 */function FI(){return new TextEncoder}/**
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
 */const UI=new Ts([4294967295,4294967295],0);function tf(t){const e=FI().encode(t),n=new j0;return n.update(e),new Uint8Array(n.digest())}function nf(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Ts([n,s],0),new Ts([r,i],0)]}class Jl{constructor(e,n,s){if(this.bitmap=e,this.padding=n,this.hashCount=s,n<0||n>=8)throw new fr(`Invalid padding: ${n}`);if(s<0)throw new fr(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new fr(`Invalid hash count: ${s}`);if(e.length===0&&n!==0)throw new fr(`Invalid padding when bitmap length is 0: ${n}`);this.It=8*e.length-n,this.Tt=Ts.fromNumber(this.It)}Et(e,n,s){let r=e.add(n.multiply(Ts.fromNumber(s)));return r.compare(UI)===1&&(r=new Ts([r.getBits(0),r.getBits(1)],0)),r.modulo(this.Tt).toNumber()}At(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}vt(e){if(this.It===0)return!1;const n=tf(e),[s,r]=nf(n);for(let i=0;i<this.hashCount;i++){const o=this.Et(s,r,i);if(!this.At(o))return!1}return!0}static create(e,n,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Jl(i,r,n);return s.forEach((a=>o.insert(a))),o}insert(e){if(this.It===0)return;const n=tf(e),[s,r]=nf(n);for(let i=0;i<this.hashCount;i++){const o=this.Et(s,r,i);this.Rt(o)}}Rt(e){const n=Math.floor(e/8),s=e%8;this.bitmap[n]|=1<<s}}class fr extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class ya{constructor(e,n,s,r,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,s){const r=new Map;return r.set(e,mi.createSynthesizedTargetChangeForCurrentChange(e,n,s)),new ya(H.min(),r,new _e(oe),ln(),X())}}class mi{constructor(e,n,s,r,i){this.resumeToken=e,this.current=n,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,s){return new mi(s,n,X(),X(),X())}}/**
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
 */class Gi{constructor(e,n,s,r){this.Pt=e,this.removedTargetIds=n,this.key=s,this.bt=r}}class Jg{constructor(e,n){this.targetId=e,this.Vt=n}}class Xg{constructor(e,n,s=Xe.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=n,this.resumeToken=s,this.cause=r}}class sf{constructor(){this.St=0,this.Dt=of(),this.Ct=Xe.EMPTY_BYTE_STRING,this.xt=!1,this.Nt=!0}get current(){return this.xt}get resumeToken(){return this.Ct}get kt(){return this.St!==0}get Mt(){return this.Nt}$t(e){e.approximateByteSize()>0&&(this.Nt=!0,this.Ct=e)}Ot(){let e=X(),n=X(),s=X();return this.Dt.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:n=n.add(r);break;case 1:s=s.add(r);break;default:j()}})),new mi(this.Ct,this.xt,e,n,s)}Ft(){this.Nt=!1,this.Dt=of()}Bt(e,n){this.Nt=!0,this.Dt=this.Dt.insert(e,n)}Lt(e){this.Nt=!0,this.Dt=this.Dt.remove(e)}qt(){this.St+=1}Ut(){this.St-=1}Kt(){this.Nt=!0,this.xt=!0}}class VI{constructor(e){this.Gt=e,this.Qt=new Map,this.jt=ln(),this.zt=rf(),this.Wt=new _e(oe)}Ht(e){for(const n of e.Pt)e.bt&&e.bt.isFoundDocument()?this.Jt(n,e.bt):this.Yt(n,e.key,e.bt);for(const n of e.removedTargetIds)this.Yt(n,e.key,e.bt)}Xt(e){this.forEachTarget(e,(n=>{const s=this.Zt(n);switch(e.state){case 0:this.te(n)&&s.$t(e.resumeToken);break;case 1:s.Ut(),s.kt||s.Ft(),s.$t(e.resumeToken);break;case 2:s.Ut(),s.kt||this.removeTarget(n);break;case 3:this.te(n)&&(s.Kt(),s.$t(e.resumeToken));break;case 4:this.te(n)&&(this.ee(n),s.$t(e.resumeToken));break;default:j()}}))}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Qt.forEach(((s,r)=>{this.te(r)&&n(r)}))}ne(e){var n;const s=e.targetId,r=e.Vt.count,i=this.se(s);if(i){const o=i.target;if(Vc(o))if(r===0){const a=new F(o.path);this.Yt(s,a,Ke.newNoDocument(a,H.min()))}else ve(r===1);else{const a=this.ie(s);if(a!==r){const c=this.re(e,a);if(c!==0){this.ee(s);const l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Wt=this.Wt.insert(s,l)}(n=Yl.instance)===null||n===void 0||n.notifyOnExistenceFilterMismatch((function(l,u,h){var p,g,S,I,N,$;const M={localCacheCount:u,existenceFilterCount:h.count},U=h.unchangedNames;return U&&(M.bloomFilter={applied:l===0,hashCount:(p=U==null?void 0:U.hashCount)!==null&&p!==void 0?p:0,bitmapLength:(I=(S=(g=U==null?void 0:U.bits)===null||g===void 0?void 0:g.bitmap)===null||S===void 0?void 0:S.length)!==null&&I!==void 0?I:0,padding:($=(N=U==null?void 0:U.bits)===null||N===void 0?void 0:N.padding)!==null&&$!==void 0?$:0}),M})(c,a,e.Vt))}}}}re(e,n){const{unchangedNames:s,count:r}=e.Vt;if(!s||!s.bits)return 1;const{bits:{bitmap:i="",padding:o=0},hashCount:a=0}=s;let c,l;try{c=ss(i).toUint8Array()}catch(u){if(u instanceof Cg)return Os("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),1;throw u}try{l=new Jl(c,o,a)}catch(u){return Os(u instanceof fr?"BloomFilter error: ":"Applying bloom filter failed: ",u),1}return l.It===0?1:r!==n-this.oe(e.targetId,l)?2:0}oe(e,n){const s=this.Gt.getRemoteKeysForTarget(e);let r=0;return s.forEach((i=>{const o=this.Gt.ue(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;n.vt(a)||(this.Yt(e,i,null),r++)})),r}ce(e){const n=new Map;this.Qt.forEach(((i,o)=>{const a=this.se(o);if(a){if(i.current&&Vc(a.target)){const c=new F(a.target.path);this.jt.get(c)!==null||this.ae(o,c)||this.Yt(o,c,Ke.newNoDocument(c,e))}i.Mt&&(n.set(o,i.Ot()),i.Ft())}}));let s=X();this.zt.forEach(((i,o)=>{let a=!0;o.forEachWhile((c=>{const l=this.se(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)})),a&&(s=s.add(i))})),this.jt.forEach(((i,o)=>o.setReadTime(e)));const r=new ya(e,n,this.Wt,this.jt,s);return this.jt=ln(),this.zt=rf(),this.Wt=new _e(oe),r}Jt(e,n){if(!this.te(e))return;const s=this.ae(e,n.key)?2:0;this.Zt(e).Bt(n.key,s),this.jt=this.jt.insert(n.key,n),this.zt=this.zt.insert(n.key,this.he(n.key).add(e))}Yt(e,n,s){if(!this.te(e))return;const r=this.Zt(e);this.ae(e,n)?r.Bt(n,1):r.Lt(n),this.zt=this.zt.insert(n,this.he(n).delete(e)),s&&(this.jt=this.jt.insert(n,s))}removeTarget(e){this.Qt.delete(e)}ie(e){const n=this.Zt(e).Ot();return this.Gt.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}qt(e){this.Zt(e).qt()}Zt(e){let n=this.Qt.get(e);return n||(n=new sf,this.Qt.set(e,n)),n}he(e){let n=this.zt.get(e);return n||(n=new Ye(oe),this.zt=this.zt.insert(e,n)),n}te(e){const n=this.se(e)!==null;return n||x("WatchChangeAggregator","Detected inactive target",e),n}se(e){const n=this.Qt.get(e);return n&&n.kt?null:this.Gt.le(e)}ee(e){this.Qt.set(e,new sf),this.Gt.getRemoteKeysForTarget(e).forEach((n=>{this.Yt(e,n,null)}))}ae(e,n){return this.Gt.getRemoteKeysForTarget(e).has(n)}}function rf(){return new _e(F.comparator)}function of(){return new _e(F.comparator)}const $I={asc:"ASCENDING",desc:"DESCENDING"},BI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},jI={and:"AND",or:"OR"};class qI{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function qc(t,e){return t.useProto3Json||fa(e)?e:{value:e}}function Co(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Zg(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function HI(t,e){return Co(t,e.toTimestamp())}function Vt(t){return ve(!!t),H.fromTimestamp((function(e){const n=On(e);return new Oe(n.seconds,n.nanos)})(t))}function Xl(t,e){return(function(n){return new ye(["projects",n.projectId,"databases",n.database])})(t).child("documents").child(e).canonicalString()}function em(t){const e=ye.fromString(t);return ve(rm(e)),e}function Hc(t,e){return Xl(t.databaseId,e.path)}function Za(t,e){const n=em(e);if(n.get(1)!==t.databaseId.projectId)throw new O(v.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new O(v.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new F(tm(n))}function Kc(t,e){return Xl(t.databaseId,e)}function KI(t){const e=em(t);return e.length===4?ye.emptyPath():tm(e)}function zc(t){return new ye(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function tm(t){return ve(t.length>4&&t.get(4)==="documents"),t.popFirst(5)}function af(t,e,n){return{name:Hc(t,e),fields:n.value.mapValue.fields}}function zI(t,e){let n;if("targetChange"in e){e.targetChange;const s=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:j()})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,l){return c.useProto3Json?(ve(l===void 0||typeof l=="string"),Xe.fromBase64String(l||"")):(ve(l===void 0||l instanceof Uint8Array),Xe.fromUint8Array(l||new Uint8Array))})(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&(function(c){const l=c.code===void 0?v.UNKNOWN:Yg(c.code);return new O(l,c.message||"")})(o);n=new Xg(s,r,i,a||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=Za(t,s.document.name),i=Vt(s.document.updateTime),o=s.document.createTime?Vt(s.document.createTime):H.min(),a=new pt({mapValue:{fields:s.document.fields}}),c=Ke.newFoundDocument(r,i,o,a),l=s.targetIds||[],u=s.removedTargetIds||[];n=new Gi(l,u,c.key,c)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=Za(t,s.document),i=s.readTime?Vt(s.readTime):H.min(),o=Ke.newNoDocument(r,i),a=s.removedTargetIds||[];n=new Gi([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=Za(t,s.document),i=s.removedTargetIds||[];n=new Gi([],i,r,null)}else{if(!("filter"in e))return j();{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,o=new MI(r,i),a=s.targetId;n=new Jg(a,o)}}return n}function WI(t,e){let n;if(e instanceof gi)n={update:af(t,e.key,e.value)};else if(e instanceof Qg)n={delete:Hc(t,e.key)};else if(e instanceof cs)n={update:af(t,e.key,e.data),updateMask:nT(e.fieldMask)};else{if(!(e instanceof OI))return j();n={verify:Hc(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map((s=>(function(r,i){const o=i.transform;if(o instanceof So)return{fieldPath:i.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Qr)return{fieldPath:i.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Yr)return{fieldPath:i.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof bo)return{fieldPath:i.field.canonicalString(),increment:o.gt};throw j()})(0,s)))),e.precondition.isNone||(n.currentDocument=(function(s,r){return r.updateTime!==void 0?{updateTime:HI(s,r.updateTime)}:r.exists!==void 0?{exists:r.exists}:j()})(t,e.precondition)),n}function GI(t,e){return t&&t.length>0?(ve(e!==void 0),t.map((n=>(function(s,r){let i=s.updateTime?Vt(s.updateTime):Vt(r);return i.isEqual(H.min())&&(i=Vt(r)),new RI(i,s.transformResults||[])})(n,e)))):[]}function QI(t,e){return{documents:[Kc(t,e.path)]}}function YI(t,e){const n={structuredQuery:{}},s=e.path;e.collectionGroup!==null?(n.parent=Kc(t,s),n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(n.parent=Kc(t,s.popLast()),n.structuredQuery.from=[{collectionId:s.lastSegment()}]);const r=(function(c){if(c.length!==0)return sm(bt.create(c,"and"))})(e.filters);r&&(n.structuredQuery.where=r);const i=(function(c){if(c.length!==0)return c.map((l=>(function(u){return{field:vs(u.field),direction:ZI(u.dir)}})(l)))})(e.orderBy);i&&(n.structuredQuery.orderBy=i);const o=qc(t,e.limit);var a;return o!==null&&(n.structuredQuery.limit=o),e.startAt&&(n.structuredQuery.startAt={before:(a=e.startAt).inclusive,values:a.position}),e.endAt&&(n.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),n}function JI(t){let e=KI(t.parent);const n=t.structuredQuery,s=n.from?n.from.length:0;let r=null;if(s>0){ve(s===1);const u=n.from[0];u.allDescendants?r=u.collectionId:e=e.child(u.collectionId)}let i=[];n.where&&(i=(function(u){const h=nm(u);return h instanceof bt&&Ng(h)?h.getFilters():[h]})(n.where));let o=[];n.orderBy&&(o=n.orderBy.map((u=>(function(h){return new br(_s(h.field),(function(p){switch(p){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(h.direction))})(u))));let a=null;n.limit&&(a=(function(u){let h;return h=typeof u=="object"?u.value:u,fa(h)?null:h})(n.limit));let c=null;n.startAt&&(c=(function(u){const h=!!u.before,p=u.values||[];return new To(p,h)})(n.startAt));let l=null;return n.endAt&&(l=(function(u){const h=!u.before,p=u.values||[];return new To(p,h)})(n.endAt)),yI(e,r,o,i,a,"F",c,l)}function XI(t,e){const n=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return j()}})(e.purpose);return n==null?null:{"goog-listen-tags":n}}function nm(t){return t.unaryFilter!==void 0?(function(e){switch(e.unaryFilter.op){case"IS_NAN":const n=_s(e.unaryFilter.field);return De.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=_s(e.unaryFilter.field);return De.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const r=_s(e.unaryFilter.field);return De.create(r,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const i=_s(e.unaryFilter.field);return De.create(i,"!=",{nullValue:"NULL_VALUE"});default:return j()}})(t):t.fieldFilter!==void 0?(function(e){return De.create(_s(e.fieldFilter.field),(function(n){switch(n){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return j()}})(e.fieldFilter.op),e.fieldFilter.value)})(t):t.compositeFilter!==void 0?(function(e){return bt.create(e.compositeFilter.filters.map((n=>nm(n))),(function(n){switch(n){case"AND":return"and";case"OR":return"or";default:return j()}})(e.compositeFilter.op))})(t):j()}function ZI(t){return $I[t]}function eT(t){return BI[t]}function tT(t){return jI[t]}function vs(t){return{fieldPath:t.canonicalString()}}function _s(t){return ze.fromServerFormat(t.fieldPath)}function sm(t){return t instanceof De?(function(e){if(e.op==="=="){if(zh(e.value))return{unaryFilter:{field:vs(e.field),op:"IS_NAN"}};if(Kh(e.value))return{unaryFilter:{field:vs(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(zh(e.value))return{unaryFilter:{field:vs(e.field),op:"IS_NOT_NAN"}};if(Kh(e.value))return{unaryFilter:{field:vs(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:vs(e.field),op:eT(e.op),value:e.value}}})(t):t instanceof bt?(function(e){const n=e.getFilters().map((s=>sm(s)));return n.length===1?n[0]:{compositeFilter:{op:tT(e.op),filters:n}}})(t):j()}function nT(t){const e=[];return t.fields.forEach((n=>e.push(n.canonicalString()))),{fieldPaths:e}}function rm(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class Tn{constructor(e,n,s,r,i=H.min(),o=H.min(),a=Xe.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new Tn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Tn(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Tn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Tn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class sT{constructor(e){this.fe=e}}function rT(t){const e=JI({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Bc(e,e.limit,"L"):e}/**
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
 */class iT{constructor(){this.rn=new oT}addToCollectionParentIndex(e,n){return this.rn.add(n),T.resolve()}getCollectionParents(e,n){return T.resolve(this.rn.getEntries(n))}addFieldIndex(e,n){return T.resolve()}deleteFieldIndex(e,n){return T.resolve()}getDocumentsMatchingTarget(e,n){return T.resolve(null)}getIndexType(e,n){return T.resolve(0)}getFieldIndexes(e,n){return T.resolve([])}getNextCollectionGroupToUpdate(e){return T.resolve(null)}getMinOffset(e,n){return T.resolve(Dn.min())}getMinOffsetFromCollectionGroup(e,n){return T.resolve(Dn.min())}updateCollectionGroup(e,n,s){return T.resolve()}updateIndexEntries(e,n){return T.resolve()}}class oT{constructor(){this.index={}}add(e){const n=e.lastSegment(),s=e.popLast(),r=this.index[n]||new Ye(ye.comparator),i=!r.has(s);return this.index[n]=r.add(s),i}has(e){const n=e.lastSegment(),s=e.popLast(),r=this.index[n];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ye(ye.comparator)).toArray()}}/**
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
 */class Ls{constructor(e){this.Nn=e}next(){return this.Nn+=2,this.Nn}static kn(){return new Ls(0)}static Mn(){return new Ls(-1)}}/**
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
 */class aT{constructor(){this.changes=new Ws((e=>e.toString()),((e,n)=>e.isEqual(n))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,Ke.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const s=this.changes.get(n);return s!==void 0?T.resolve(s):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 *//**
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
 */class cT{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class lT{constructor(e,n,s,r){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,n){let s=null;return this.documentOverlayCache.getOverlay(e,n).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,n)))).next((r=>(s!==null&&Ar(s.mutation,r,wt.empty(),Oe.now()),r)))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next((s=>this.getLocalViewOfDocuments(e,s,X()).next((()=>s))))}getLocalViewOfDocuments(e,n,s=X()){const r=Wn();return this.populateOverlays(e,r,n).next((()=>this.computeViews(e,n,r,s).next((i=>{let o=hr();return i.forEach(((a,c)=>{o=o.insert(a,c.overlayedDocument)})),o}))))}getOverlayedDocuments(e,n){const s=Wn();return this.populateOverlays(e,s,n).next((()=>this.computeViews(e,n,s,X())))}populateOverlays(e,n,s){const r=[];return s.forEach((i=>{n.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,a)=>{n.set(o,a)}))}))}computeViews(e,n,s,r){let i=ln();const o=Cr(),a=Cr();return n.forEach(((c,l)=>{const u=s.get(l.key);r.has(l.key)&&(u===void 0||u.mutation instanceof cs)?i=i.insert(l.key,l):u!==void 0?(o.set(l.key,u.mutation.getFieldMask()),Ar(u.mutation,l,u.mutation.getFieldMask(),Oe.now())):o.set(l.key,wt.empty())})),this.recalculateAndSaveOverlays(e,i).next((c=>(c.forEach(((l,u)=>o.set(l,u))),n.forEach(((l,u)=>{var h;return a.set(l,new cT(u,(h=o.get(l))!==null&&h!==void 0?h:null))})),a)))}recalculateAndSaveOverlays(e,n){const s=Cr();let r=new _e(((o,a)=>o-a)),i=X();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next((o=>{for(const a of o)a.keys().forEach((c=>{const l=n.get(c);if(l===null)return;let u=s.get(c)||wt.empty();u=a.applyToLocalView(l,u),s.set(c,u);const h=(r.get(a.batchId)||X()).add(c);r=r.insert(a.batchId,h)}))})).next((()=>{const o=[],a=r.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),l=c.key,u=c.value,h=$g();u.forEach((p=>{if(!i.has(p)){const g=Wg(n.get(p),s.get(p));g!==null&&h.set(p,g),i=i.add(p)}})),o.push(this.documentOverlayCache.saveOverlays(e,l,h))}return T.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,n,s){return(function(r){return F.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0})(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):Mg(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,s):this.getDocumentsMatchingCollectionQuery(e,n,s)}getNextDocuments(e,n,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,s.largestBatchId,r-i.size):T.resolve(Wn());let a=-1,c=i;return o.next((l=>T.forEach(l,((u,h)=>(a<h.largestBatchId&&(a=h.largestBatchId),i.get(u)?T.resolve():this.remoteDocumentCache.getEntry(e,u).next((p=>{c=c.insert(u,p)}))))).next((()=>this.populateOverlays(e,l,i))).next((()=>this.computeViews(e,c,l,X()))).next((u=>({batchId:a,changes:Vg(u)})))))}))}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new F(n)).next((s=>{let r=hr();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,n,s){const r=n.collectionGroup;let i=hr();return this.indexManager.getCollectionParents(e,r).next((o=>T.forEach(o,(a=>{const c=(function(l,u){return new pi(u,null,l.explicitOrderBy.slice(),l.filters.slice(),l.limit,l.limitType,l.startAt,l.endAt)})(n,a.child(r));return this.getDocumentsMatchingCollectionQuery(e,c,s).next((l=>{l.forEach(((u,h)=>{i=i.insert(u,h)}))}))})).next((()=>i))))}getDocumentsMatchingCollectionQuery(e,n,s){let r;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,s.largestBatchId).next((i=>(r=i,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,s,r)))).next((i=>{r.forEach(((a,c)=>{const l=c.getKey();i.get(l)===null&&(i=i.insert(l,Ke.newInvalidDocument(l)))}));let o=hr();return i.forEach(((a,c)=>{const l=r.get(a);l!==void 0&&Ar(l.mutation,c,wt.empty(),Oe.now()),pa(n,c)&&(o=o.insert(a,c))})),o}))}}/**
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
 */class uT{constructor(e){this.serializer=e,this.cs=new Map,this.hs=new Map}getBundleMetadata(e,n){return T.resolve(this.cs.get(n))}saveBundleMetadata(e,n){var s;return this.cs.set(n.id,{id:(s=n).id,version:s.version,createTime:Vt(s.createTime)}),T.resolve()}getNamedQuery(e,n){return T.resolve(this.hs.get(n))}saveNamedQuery(e,n){return this.hs.set(n.name,(function(s){return{name:s.name,query:rT(s.bundledQuery),readTime:Vt(s.readTime)}})(n)),T.resolve()}}/**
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
 */class hT{constructor(){this.overlays=new _e(F.comparator),this.ls=new Map}getOverlay(e,n){return T.resolve(this.overlays.get(n))}getOverlays(e,n){const s=Wn();return T.forEach(n,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,n,s){return s.forEach(((r,i)=>{this.we(e,n,i)})),T.resolve()}removeOverlaysForBatchId(e,n,s){const r=this.ls.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.ls.delete(s)),T.resolve()}getOverlaysForCollection(e,n,s){const r=Wn(),i=n.length+1,o=new F(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,l=c.getKey();if(!n.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>s&&r.set(c.getKey(),c)}return T.resolve(r)}getOverlaysForCollectionGroup(e,n,s,r){let i=new _e(((l,u)=>l-u));const o=this.overlays.getIterator();for(;o.hasNext();){const l=o.getNext().value;if(l.getKey().getCollectionGroup()===n&&l.largestBatchId>s){let u=i.get(l.largestBatchId);u===null&&(u=Wn(),i=i.insert(l.largestBatchId,u)),u.set(l.getKey(),l)}}const a=Wn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((l,u)=>a.set(l,u))),!(a.size()>=r)););return T.resolve(a)}we(e,n,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.ls.get(r.largestBatchId).delete(s.key);this.ls.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new PI(n,s));let i=this.ls.get(n);i===void 0&&(i=X(),this.ls.set(n,i)),this.ls.set(n,i.add(s.key))}}/**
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
 */class Zl{constructor(){this.fs=new Ye(Pe.ds),this.ws=new Ye(Pe._s)}isEmpty(){return this.fs.isEmpty()}addReference(e,n){const s=new Pe(e,n);this.fs=this.fs.add(s),this.ws=this.ws.add(s)}gs(e,n){e.forEach((s=>this.addReference(s,n)))}removeReference(e,n){this.ys(new Pe(e,n))}ps(e,n){e.forEach((s=>this.removeReference(s,n)))}Is(e){const n=new F(new ye([])),s=new Pe(n,e),r=new Pe(n,e+1),i=[];return this.ws.forEachInRange([s,r],(o=>{this.ys(o),i.push(o.key)})),i}Ts(){this.fs.forEach((e=>this.ys(e)))}ys(e){this.fs=this.fs.delete(e),this.ws=this.ws.delete(e)}Es(e){const n=new F(new ye([])),s=new Pe(n,e),r=new Pe(n,e+1);let i=X();return this.ws.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const n=new Pe(e,0),s=this.fs.firstAfterOrEqual(n);return s!==null&&e.isEqual(s.key)}}class Pe{constructor(e,n){this.key=e,this.As=n}static ds(e,n){return F.comparator(e.key,n.key)||oe(e.As,n.As)}static _s(e,n){return oe(e.As,n.As)||F.comparator(e.key,n.key)}}/**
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
 */class fT{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.vs=1,this.Rs=new Ye(Pe.ds)}checkEmpty(e){return T.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,s,r){const i=this.vs;this.vs++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new xI(i,n,s,r);this.mutationQueue.push(o);for(const a of r)this.Rs=this.Rs.add(new Pe(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return T.resolve(o)}lookupMutationBatch(e,n){return T.resolve(this.Ps(n))}getNextMutationBatchAfterBatchId(e,n){const s=n+1,r=this.bs(s),i=r<0?0:r;return T.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return T.resolve(this.mutationQueue.length===0?-1:this.vs-1)}getAllMutationBatches(e){return T.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const s=new Pe(n,0),r=new Pe(n,Number.POSITIVE_INFINITY),i=[];return this.Rs.forEachInRange([s,r],(o=>{const a=this.Ps(o.As);i.push(a)})),T.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let s=new Ye(oe);return n.forEach((r=>{const i=new Pe(r,0),o=new Pe(r,Number.POSITIVE_INFINITY);this.Rs.forEachInRange([i,o],(a=>{s=s.add(a.As)}))})),T.resolve(this.Vs(s))}getAllMutationBatchesAffectingQuery(e,n){const s=n.path,r=s.length+1;let i=s;F.isDocumentKey(i)||(i=i.child(""));const o=new Pe(new F(i),0);let a=new Ye(oe);return this.Rs.forEachWhile((c=>{const l=c.key.path;return!!s.isPrefixOf(l)&&(l.length===r&&(a=a.add(c.As)),!0)}),o),T.resolve(this.Vs(a))}Vs(e){const n=[];return e.forEach((s=>{const r=this.Ps(s);r!==null&&n.push(r)})),n}removeMutationBatch(e,n){ve(this.Ss(n.batchId,"removed")===0),this.mutationQueue.shift();let s=this.Rs;return T.forEach(n.mutations,(r=>{const i=new Pe(r.key,n.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Rs=s}))}Cn(e){}containsKey(e,n){const s=new Pe(n,0),r=this.Rs.firstAfterOrEqual(s);return T.resolve(n.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,T.resolve()}Ss(e,n){return this.bs(e)}bs(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Ps(e){const n=this.bs(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class dT{constructor(e){this.Ds=e,this.docs=new _e(F.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const s=n.key,r=this.docs.get(s),i=r?r.size:0,o=this.Ds(n);return this.docs=this.docs.insert(s,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const s=this.docs.get(n);return T.resolve(s?s.document.mutableCopy():Ke.newInvalidDocument(n))}getEntries(e,n){let s=ln();return n.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Ke.newInvalidDocument(r))})),T.resolve(s)}getDocumentsMatchingQuery(e,n,s,r){let i=ln();const o=n.path,a=new F(o.child("")),c=this.docs.getIteratorFrom(a);for(;c.hasNext();){const{key:l,value:{document:u}}=c.getNext();if(!o.isPrefixOf(l.path))break;l.path.length>o.length+1||eI(Z0(u),s)<=0||(r.has(u.key)||pa(n,u))&&(i=i.insert(u.key,u.mutableCopy()))}return T.resolve(i)}getAllFromCollectionGroup(e,n,s,r){j()}Cs(e,n){return T.forEach(this.docs,(s=>n(s)))}newChangeBuffer(e){return new pT(this)}getSize(e){return T.resolve(this.size)}}class pT extends aT{constructor(e){super(),this.os=e}applyChanges(e){const n=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?n.push(this.os.addEntry(e,r)):this.os.removeEntry(s)})),T.waitFor(n)}getFromCache(e,n){return this.os.getEntry(e,n)}getAllFromCache(e,n){return this.os.getEntries(e,n)}}/**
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
 */class gT{constructor(e){this.persistence=e,this.xs=new Ws((n=>Kl(n)),zl),this.lastRemoteSnapshotVersion=H.min(),this.highestTargetId=0,this.Ns=0,this.ks=new Zl,this.targetCount=0,this.Ms=Ls.kn()}forEachTarget(e,n){return this.xs.forEach(((s,r)=>n(r))),T.resolve()}getLastRemoteSnapshotVersion(e){return T.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return T.resolve(this.Ns)}allocateTargetId(e){return this.highestTargetId=this.Ms.next(),T.resolve(this.highestTargetId)}setTargetsMetadata(e,n,s){return s&&(this.lastRemoteSnapshotVersion=s),n>this.Ns&&(this.Ns=n),T.resolve()}Fn(e){this.xs.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.Ms=new Ls(n),this.highestTargetId=n),e.sequenceNumber>this.Ns&&(this.Ns=e.sequenceNumber)}addTargetData(e,n){return this.Fn(n),this.targetCount+=1,T.resolve()}updateTargetData(e,n){return this.Fn(n),T.resolve()}removeTargetData(e,n){return this.xs.delete(n.target),this.ks.Is(n.targetId),this.targetCount-=1,T.resolve()}removeTargets(e,n,s){let r=0;const i=[];return this.xs.forEach(((o,a)=>{a.sequenceNumber<=n&&s.get(a.targetId)===null&&(this.xs.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),r++)})),T.waitFor(i).next((()=>r))}getTargetCount(e){return T.resolve(this.targetCount)}getTargetData(e,n){const s=this.xs.get(n)||null;return T.resolve(s)}addMatchingKeys(e,n,s){return this.ks.gs(n,s),T.resolve()}removeMatchingKeys(e,n,s){this.ks.ps(n,s);const r=this.persistence.referenceDelegate,i=[];return r&&n.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),T.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this.ks.Is(n),T.resolve()}getMatchingKeysForTargetId(e,n){const s=this.ks.Es(n);return T.resolve(s)}containsKey(e,n){return T.resolve(this.ks.containsKey(n))}}/**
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
 */class mT{constructor(e,n){this.$s={},this.overlays={},this.Os=new Bl(0),this.Fs=!1,this.Fs=!0,this.referenceDelegate=e(this),this.Bs=new gT(this),this.indexManager=new iT,this.remoteDocumentCache=(function(s){return new dT(s)})((s=>this.referenceDelegate.Ls(s))),this.serializer=new sT(n),this.qs=new uT(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Fs=!1,Promise.resolve()}get started(){return this.Fs}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new hT,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let s=this.$s[e.toKey()];return s||(s=new fT(n,this.referenceDelegate),this.$s[e.toKey()]=s),s}getTargetCache(){return this.Bs}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.qs}runTransaction(e,n,s){x("MemoryPersistence","Starting transaction:",e);const r=new yT(this.Os.next());return this.referenceDelegate.Us(),s(r).next((i=>this.referenceDelegate.Ks(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Gs(e,n){return T.or(Object.values(this.$s).map((s=>()=>s.containsKey(e,n))))}}class yT extends nI{constructor(e){super(),this.currentSequenceNumber=e}}class eu{constructor(e){this.persistence=e,this.Qs=new Zl,this.js=null}static zs(e){return new eu(e)}get Ws(){if(this.js)return this.js;throw j()}addReference(e,n,s){return this.Qs.addReference(s,n),this.Ws.delete(s.toString()),T.resolve()}removeReference(e,n,s){return this.Qs.removeReference(s,n),this.Ws.add(s.toString()),T.resolve()}markPotentiallyOrphaned(e,n){return this.Ws.add(n.toString()),T.resolve()}removeTarget(e,n){this.Qs.Is(n.targetId).forEach((r=>this.Ws.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,n.targetId).next((r=>{r.forEach((i=>this.Ws.add(i.toString())))})).next((()=>s.removeTargetData(e,n)))}Us(){this.js=new Set}Ks(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return T.forEach(this.Ws,(s=>{const r=F.fromPath(s);return this.Hs(e,r).next((i=>{i||n.removeEntry(r,H.min())}))})).next((()=>(this.js=null,n.apply(e))))}updateLimboDocument(e,n){return this.Hs(e,n).next((s=>{s?this.Ws.delete(n.toString()):this.Ws.add(n.toString())}))}Ls(e){return 0}Hs(e,n){return T.or([()=>T.resolve(this.Qs.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Gs(e,n)])}}/**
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
 */class tu{constructor(e,n,s,r){this.targetId=e,this.fromCache=n,this.Fi=s,this.Bi=r}static Li(e,n){let s=X(),r=X();for(const i of n.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new tu(e,n.fromCache,s,r)}}/**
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
 */class vT{constructor(){this.qi=!1}initialize(e,n){this.Ui=e,this.indexManager=n,this.qi=!0}getDocumentsMatchingQuery(e,n,s,r){return this.Ki(e,n).next((i=>i||this.Gi(e,n,r,s))).next((i=>i||this.Qi(e,n)))}Ki(e,n){if(Yh(n))return T.resolve(null);let s=cn(n);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(n.limit!==null&&r===1&&(n=Bc(n,null,"F"),s=cn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=X(...i);return this.Ui.getDocuments(e,o).next((a=>this.indexManager.getMinOffset(e,s).next((c=>{const l=this.ji(n,a);return this.zi(n,l,o,c.readTime)?this.Ki(e,Bc(n,null,"F")):this.Wi(e,l,n,c)}))))})))))}Gi(e,n,s,r){return Yh(n)||r.isEqual(H.min())?this.Qi(e,n):this.Ui.getDocuments(e,s).next((i=>{const o=this.ji(n,i);return this.zi(n,o,s,r)?this.Qi(e,n):($h()<=re.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),jc(n)),this.Wi(e,o,n,X0(r,-1)))}))}ji(e,n){let s=new Ye(Fg(e));return n.forEach(((r,i)=>{pa(e,i)&&(s=s.add(i))})),s}zi(e,n,s,r){if(e.limit===null)return!1;if(s.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Qi(e,n){return $h()<=re.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",jc(n)),this.Ui.getDocumentsMatchingQuery(e,n,Dn.min())}Wi(e,n,s,r){return this.Ui.getDocumentsMatchingQuery(e,s,r).next((i=>(n.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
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
 */class _T{constructor(e,n,s,r){this.persistence=e,this.Hi=n,this.serializer=r,this.Ji=new _e(oe),this.Yi=new Ws((i=>Kl(i)),zl),this.Xi=new Map,this.Zi=e.getRemoteDocumentCache(),this.Bs=e.getTargetCache(),this.qs=e.getBundleCache(),this.tr(s)}tr(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new lT(this.Zi,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Zi.setIndexManager(this.indexManager),this.Hi.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(n=>e.collect(n,this.Ji)))}}function wT(t,e,n,s){return new _T(t,e,n,s)}async function im(t,e){const n=W(t);return await n.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return n.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,n.tr(e),n.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],a=[];let c=X();for(const l of r){o.push(l.batchId);for(const u of l.mutations)c=c.add(u.key)}for(const l of i){a.push(l.batchId);for(const u of l.mutations)c=c.add(u.key)}return n.localDocuments.getDocuments(s,c).next((l=>({er:l,removedBatchIds:o,addedBatchIds:a})))}))}))}function ET(t,e){const n=W(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=n.Zi.newChangeBuffer({trackRemovals:!0});return(function(o,a,c,l){const u=c.batch,h=u.keys();let p=T.resolve();return h.forEach((g=>{p=p.next((()=>l.getEntry(a,g))).next((S=>{const I=c.docVersions.get(g);ve(I!==null),S.version.compareTo(I)<0&&(u.applyToRemoteDocument(S,c),S.isValidDocument()&&(S.setReadTime(c.commitVersion),l.addEntry(S)))}))})),p.next((()=>o.mutationQueue.removeMutationBatch(a,u)))})(n,s,e,i).next((()=>i.apply(s))).next((()=>n.mutationQueue.performConsistencyCheck(s))).next((()=>n.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(o){let a=X();for(let c=0;c<o.mutationResults.length;++c)o.mutationResults[c].transformResults.length>0&&(a=a.add(o.batch.mutations[c].key));return a})(e)))).next((()=>n.localDocuments.getDocuments(s,r)))}))}function om(t){const e=W(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(n=>e.Bs.getLastRemoteSnapshotVersion(n)))}function IT(t,e){const n=W(t),s=e.snapshotVersion;let r=n.Ji;return n.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=n.Zi.newChangeBuffer({trackRemovals:!0});r=n.Ji;const a=[];e.targetChanges.forEach(((u,h)=>{const p=r.get(h);if(!p)return;a.push(n.Bs.removeMatchingKeys(i,u.removedDocuments,h).next((()=>n.Bs.addMatchingKeys(i,u.addedDocuments,h))));let g=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(h)!==null?g=g.withResumeToken(Xe.EMPTY_BYTE_STRING,H.min()).withLastLimboFreeSnapshotVersion(H.min()):u.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(u.resumeToken,s)),r=r.insert(h,g),(function(S,I,N){return S.resumeToken.approximateByteSize()===0||I.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=3e8?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0})(p,g,u)&&a.push(n.Bs.updateTargetData(i,g))}));let c=ln(),l=X();if(e.documentUpdates.forEach((u=>{e.resolvedLimboDocuments.has(u)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,u))})),a.push(TT(i,o,e.documentUpdates).next((u=>{c=u.nr,l=u.sr}))),!s.isEqual(H.min())){const u=n.Bs.getLastRemoteSnapshotVersion(i).next((h=>n.Bs.setTargetsMetadata(i,i.currentSequenceNumber,s)));a.push(u)}return T.waitFor(a).next((()=>o.apply(i))).next((()=>n.localDocuments.getLocalViewOfDocuments(i,c,l))).next((()=>c))})).then((i=>(n.Ji=r,i)))}function TT(t,e,n){let s=X(),r=X();return n.forEach((i=>s=s.add(i))),e.getEntries(t,s).next((i=>{let o=ln();return n.forEach(((a,c)=>{const l=i.get(a);c.isFoundDocument()!==l.isFoundDocument()&&(r=r.add(a)),c.isNoDocument()&&c.version.isEqual(H.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):x("LocalStore","Ignoring outdated watch update for ",a,". Current version:",l.version," Watch version:",c.version)})),{nr:o,sr:r}}))}function ST(t,e){const n=W(t);return n.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function bT(t,e){const n=W(t);return n.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return n.Bs.getTargetData(s,e).next((i=>i?(r=i,T.resolve(r)):n.Bs.allocateTargetId(s).next((o=>(r=new Tn(e,o,"TargetPurposeListen",s.currentSequenceNumber),n.Bs.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=n.Ji.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(n.Ji=n.Ji.insert(s.targetId,s),n.Yi.set(e,s.targetId)),s}))}async function Wc(t,e,n){const s=W(t),r=s.Ji.get(e),i=n?"readwrite":"readwrite-primary";try{n||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!di(o))throw o;x("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}s.Ji=s.Ji.remove(e),s.Yi.delete(r.target)}function cf(t,e,n){const s=W(t);let r=H.min(),i=X();return s.persistence.runTransaction("Execute query","readonly",(o=>(function(a,c,l){const u=W(a),h=u.Yi.get(l);return h!==void 0?T.resolve(u.Ji.get(h)):u.Bs.getTargetData(c,l)})(s,o,cn(e)).next((a=>{if(a)return r=a.lastLimboFreeSnapshotVersion,s.Bs.getMatchingKeysForTargetId(o,a.targetId).next((c=>{i=c}))})).next((()=>s.Hi.getDocumentsMatchingQuery(o,e,n?r:H.min(),n?i:X()))).next((a=>(CT(s,vI(e),a),{documents:a,ir:i})))))}function CT(t,e,n){let s=t.Xi.get(e)||H.min();n.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),t.Xi.set(e,s)}class lf{constructor(){this.activeTargetIds=SI()}lr(e){this.activeTargetIds=this.activeTargetIds.add(e)}dr(e){this.activeTargetIds=this.activeTargetIds.delete(e)}hr(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class AT{constructor(){this.Hr=new lf,this.Jr={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,s){}addLocalQueryTarget(e){return this.Hr.lr(e),this.Jr[e]||"not-current"}updateQueryState(e,n,s){this.Jr[e]=n}removeLocalQueryTarget(e){this.Hr.dr(e)}isLocalQueryTarget(e){return this.Hr.activeTargetIds.has(e)}clearQueryState(e){delete this.Jr[e]}getAllActiveQueryTargets(){return this.Hr.activeTargetIds}isActiveQueryTarget(e){return this.Hr.activeTargetIds.has(e)}start(){return this.Hr=new lf,Promise.resolve()}handleUserChange(e,n,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class kT{Yr(e){}shutdown(){}}/**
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
 */class uf{constructor(){this.Xr=()=>this.Zr(),this.eo=()=>this.no(),this.so=[],this.io()}Yr(e){this.so.push(e)}shutdown(){window.removeEventListener("online",this.Xr),window.removeEventListener("offline",this.eo)}io(){window.addEventListener("online",this.Xr),window.addEventListener("offline",this.eo)}Zr(){x("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.so)e(0)}no(){x("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.so)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let $i=null;function ec(){return $i===null?$i=268435456+Math.round(2147483648*Math.random()):$i++,"0x"+$i.toString(16)}/**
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
 */const RT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class NT{constructor(e){this.ro=e.ro,this.oo=e.oo}uo(e){this.co=e}ao(e){this.ho=e}onMessage(e){this.lo=e}close(){this.oo()}send(e){this.ro(e)}fo(){this.co()}wo(e){this.ho(e)}_o(e){this.lo(e)}}/**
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
 */const je="WebChannelConnection";class DT extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http";this.mo=n+"://"+e.host,this.yo="projects/"+this.databaseId.projectId+"/databases/"+this.databaseId.database+"/documents"}get po(){return!1}Io(e,n,s,r,i){const o=ec(),a=this.To(e,n);x("RestConnection",`Sending RPC '${e}' ${o}:`,a,s);const c={};return this.Eo(c,r,i),this.Ao(e,a,c,s).then((l=>(x("RestConnection",`Received RPC '${e}' ${o}: `,l),l)),(l=>{throw Os("RestConnection",`RPC '${e}' ${o} failed with error: `,l,"url: ",a,"request:",s),l}))}vo(e,n,s,r,i,o){return this.Io(e,n,s,r,i)}Eo(e,n,s){e["X-Goog-Api-Client"]="gl-js/ fire/"+Ks,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}To(e,n){const s=RT[e];return`${this.mo}/v1/${n}:${s}`}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Ao(e,n,s,r){const i=ec();return new Promise(((o,a)=>{const c=new B0;c.setWithCredentials(!0),c.listenOnce(U0.COMPLETE,(()=>{try{switch(c.getLastErrorCode()){case Xa.NO_ERROR:const u=c.getResponseJson();x(je,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(u)),o(u);break;case Xa.TIMEOUT:x(je,`RPC '${e}' ${i} timed out`),a(new O(v.DEADLINE_EXCEEDED,"Request time out"));break;case Xa.HTTP_ERROR:const h=c.getStatus();if(x(je,`RPC '${e}' ${i} failed with status:`,h,"response text:",c.getResponseText()),h>0){let p=c.getResponseJson();Array.isArray(p)&&(p=p[0]);const g=p==null?void 0:p.error;if(g&&g.status&&g.message){const S=(function(I){const N=I.toLowerCase().replace(/_/g,"-");return Object.values(v).indexOf(N)>=0?N:v.UNKNOWN})(g.status);a(new O(S,g.message))}else a(new O(v.UNKNOWN,"Server responded with status "+c.getStatus()))}else a(new O(v.UNAVAILABLE,"Connection failed."));break;default:j()}}finally{x(je,`RPC '${e}' ${i} completed.`)}}));const l=JSON.stringify(r);x(je,`RPC '${e}' ${i} sending request:`,r),c.send(n,"POST",l,s,15)}))}Ro(e,n,s){const r=ec(),i=[this.mo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=L0(),a=F0(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},l=this.longPollingOptions.timeoutSeconds;l!==void 0&&(c.longPollingTimeout=Math.round(1e3*l)),this.useFetchStreams&&(c.xmlHttpFactory=new $0({})),this.Eo(c.initMessageHeaders,n,s),c.encodeInitMessageHeaders=!0;const u=i.join("");x(je,`Creating RPC '${e}' stream ${r}: ${u}`,c);const h=o.createWebChannel(u,c);let p=!1,g=!1;const S=new NT({ro:N=>{g?x(je,`Not sending because RPC '${e}' stream ${r} is closed:`,N):(p||(x(je,`Opening RPC '${e}' stream ${r} transport.`),h.open(),p=!0),x(je,`RPC '${e}' stream ${r} sending:`,N),h.send(N))},oo:()=>h.close()}),I=(N,$,M)=>{N.listen($,(U=>{try{M(U)}catch(D){setTimeout((()=>{throw D}),0)}}))};return I(h,Li.EventType.OPEN,(()=>{g||x(je,`RPC '${e}' stream ${r} transport opened.`)})),I(h,Li.EventType.CLOSE,(()=>{g||(g=!0,x(je,`RPC '${e}' stream ${r} transport closed`),S.wo())})),I(h,Li.EventType.ERROR,(N=>{g||(g=!0,Os(je,`RPC '${e}' stream ${r} transport errored:`,N),S.wo(new O(v.UNAVAILABLE,"The operation could not be completed")))})),I(h,Li.EventType.MESSAGE,(N=>{var $;if(!g){const M=N.data[0];ve(!!M);const U=M,D=U.error||(($=U[0])===null||$===void 0?void 0:$.error);if(D){x(je,`RPC '${e}' stream ${r} received error:`,D);const Q=D.status;let Fe=(function(Y){const G=ke[Y];if(G!==void 0)return Yg(G)})(Q),we=D.message;Fe===void 0&&(Fe=v.INTERNAL,we="Unknown error status: "+Q+" with message "+D.message),g=!0,S.wo(new O(Fe,we)),h.close()}else x(je,`RPC '${e}' stream ${r} received:`,M),S._o(M)}})),I(a,V0.STAT_EVENT,(N=>{N.stat===Uh.PROXY?x(je,`RPC '${e}' stream ${r} detected buffering proxy`):N.stat===Uh.NOPROXY&&x(je,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{S.fo()}),0),S}}function tc(){return typeof document<"u"?document:null}/**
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
 */function va(t){return new qI(t,!0)}/**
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
 */class am{constructor(e,n,s=1e3,r=1.5,i=6e4){this.ii=e,this.timerId=n,this.Po=s,this.bo=r,this.Vo=i,this.So=0,this.Do=null,this.Co=Date.now(),this.reset()}reset(){this.So=0}xo(){this.So=this.Vo}No(e){this.cancel();const n=Math.floor(this.So+this.ko()),s=Math.max(0,Date.now()-this.Co),r=Math.max(0,n-s);r>0&&x("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.So} ms, delay with jitter: ${n} ms, last attempt: ${s} ms ago)`),this.Do=this.ii.enqueueAfterDelay(this.timerId,r,(()=>(this.Co=Date.now(),e()))),this.So*=this.bo,this.So<this.Po&&(this.So=this.Po),this.So>this.Vo&&(this.So=this.Vo)}Mo(){this.Do!==null&&(this.Do.skipDelay(),this.Do=null)}cancel(){this.Do!==null&&(this.Do.cancel(),this.Do=null)}ko(){return(Math.random()-.5)*this.So}}/**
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
 */class cm{constructor(e,n,s,r,i,o,a,c){this.ii=e,this.$o=s,this.Oo=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.Fo=0,this.Bo=null,this.Lo=null,this.stream=null,this.qo=new am(e,n)}Uo(){return this.state===1||this.state===5||this.Ko()}Ko(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.Go()}async stop(){this.Uo()&&await this.close(0)}Qo(){this.state=0,this.qo.reset()}jo(){this.Ko()&&this.Bo===null&&(this.Bo=this.ii.enqueueAfterDelay(this.$o,6e4,(()=>this.zo())))}Wo(e){this.Ho(),this.stream.send(e)}async zo(){if(this.Ko())return this.close(0)}Ho(){this.Bo&&(this.Bo.cancel(),this.Bo=null)}Jo(){this.Lo&&(this.Lo.cancel(),this.Lo=null)}async close(e,n){this.Ho(),this.Jo(),this.qo.cancel(),this.Fo++,e!==4?this.qo.reset():n&&n.code===v.RESOURCE_EXHAUSTED?(an(n.toString()),an("Using maximum backoff delay to prevent overloading the backend."),this.qo.xo()):n&&n.code===v.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Yo(),this.stream.close(),this.stream=null),this.state=e,await this.listener.ao(n)}Yo(){}auth(){this.state=1;const e=this.Xo(this.Fo),n=this.Fo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.Fo===n&&this.Zo(s,r)}),(s=>{e((()=>{const r=new O(v.UNKNOWN,"Fetching auth token failed: "+s.message);return this.tu(r)}))}))}Zo(e,n){const s=this.Xo(this.Fo);this.stream=this.eu(e,n),this.stream.uo((()=>{s((()=>(this.state=2,this.Lo=this.ii.enqueueAfterDelay(this.Oo,1e4,(()=>(this.Ko()&&(this.state=3),Promise.resolve()))),this.listener.uo())))})),this.stream.ao((r=>{s((()=>this.tu(r)))})),this.stream.onMessage((r=>{s((()=>this.onMessage(r)))}))}Go(){this.state=5,this.qo.No((async()=>{this.state=0,this.start()}))}tu(e){return x("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}Xo(e){return n=>{this.ii.enqueueAndForget((()=>this.Fo===e?n():(x("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class OT extends cm{constructor(e,n,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,s,r,o),this.serializer=i}eu(e,n){return this.connection.Ro("Listen",e,n)}onMessage(e){this.qo.reset();const n=zI(this.serializer,e),s=(function(r){if(!("targetChange"in r))return H.min();const i=r.targetChange;return i.targetIds&&i.targetIds.length?H.min():i.readTime?Vt(i.readTime):H.min()})(e);return this.listener.nu(n,s)}su(e){const n={};n.database=zc(this.serializer),n.addTarget=(function(r,i){let o;const a=i.target;if(o=Vc(a)?{documents:QI(r,a)}:{query:YI(r,a)},o.targetId=i.targetId,i.resumeToken.approximateByteSize()>0){o.resumeToken=Zg(r,i.resumeToken);const c=qc(r,i.expectedCount);c!==null&&(o.expectedCount=c)}else if(i.snapshotVersion.compareTo(H.min())>0){o.readTime=Co(r,i.snapshotVersion.toTimestamp());const c=qc(r,i.expectedCount);c!==null&&(o.expectedCount=c)}return o})(this.serializer,e);const s=XI(this.serializer,e);s&&(n.labels=s),this.Wo(n)}iu(e){const n={};n.database=zc(this.serializer),n.removeTarget=e,this.Wo(n)}}class xT extends cm{constructor(e,n,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,s,r,o),this.serializer=i,this.ru=!1}get ou(){return this.ru}start(){this.ru=!1,this.lastStreamToken=void 0,super.start()}Yo(){this.ru&&this.uu([])}eu(e,n){return this.connection.Ro("Write",e,n)}onMessage(e){if(ve(!!e.streamToken),this.lastStreamToken=e.streamToken,this.ru){this.qo.reset();const n=GI(e.writeResults,e.commitTime),s=Vt(e.commitTime);return this.listener.cu(s,n)}return ve(!e.writeResults||e.writeResults.length===0),this.ru=!0,this.listener.au()}hu(){const e={};e.database=zc(this.serializer),this.Wo(e)}uu(e){const n={streamToken:this.lastStreamToken,writes:e.map((s=>WI(this.serializer,s)))};this.Wo(n)}}/**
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
 */class PT extends class{}{constructor(e,n,s,r){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=s,this.serializer=r,this.lu=!1}fu(){if(this.lu)throw new O(v.FAILED_PRECONDITION,"The client has already been terminated.")}Io(e,n,s){return this.fu(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,i])=>this.connection.Io(e,n,s,r,i))).catch((r=>{throw r.name==="FirebaseError"?(r.code===v.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new O(v.UNKNOWN,r.toString())}))}vo(e,n,s,r){return this.fu(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.vo(e,n,s,i,o,r))).catch((i=>{throw i.name==="FirebaseError"?(i.code===v.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new O(v.UNKNOWN,i.toString())}))}terminate(){this.lu=!0}}class MT{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.wu=0,this._u=null,this.mu=!0}gu(){this.wu===0&&(this.yu("Unknown"),this._u=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._u=null,this.pu("Backend didn't respond within 10 seconds."),this.yu("Offline"),Promise.resolve()))))}Iu(e){this.state==="Online"?this.yu("Unknown"):(this.wu++,this.wu>=1&&(this.Tu(),this.pu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.yu("Offline")))}set(e){this.Tu(),this.wu=0,e==="Online"&&(this.mu=!1),this.yu(e)}yu(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}pu(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.mu?(an(n),this.mu=!1):x("OnlineStateTracker",n)}Tu(){this._u!==null&&(this._u.cancel(),this._u=null)}}/**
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
 */class LT{constructor(e,n,s,r,i){this.localStore=e,this.datastore=n,this.asyncQueue=s,this.remoteSyncer={},this.Eu=[],this.Au=new Map,this.vu=new Set,this.Ru=[],this.Pu=i,this.Pu.Yr((o=>{s.enqueueAndForget((async()=>{ls(this)&&(x("RemoteStore","Restarting streams for network reachability change."),await(async function(a){const c=W(a);c.vu.add(4),await yi(c),c.bu.set("Unknown"),c.vu.delete(4),await _a(c)})(this))}))})),this.bu=new MT(s,r)}}async function _a(t){if(ls(t))for(const e of t.Ru)await e(!0)}async function yi(t){for(const e of t.Ru)await e(!1)}function lm(t,e){const n=W(t);n.Au.has(e.targetId)||(n.Au.set(e.targetId,e),ru(n)?su(n):Gs(n).Ko()&&nu(n,e))}function um(t,e){const n=W(t),s=Gs(n);n.Au.delete(e),s.Ko()&&hm(n,e),n.Au.size===0&&(s.Ko()?s.jo():ls(n)&&n.bu.set("Unknown"))}function nu(t,e){if(t.Vu.qt(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(H.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Gs(t).su(e)}function hm(t,e){t.Vu.qt(e),Gs(t).iu(e)}function su(t){t.Vu=new VI({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),le:e=>t.Au.get(e)||null,ue:()=>t.datastore.serializer.databaseId}),Gs(t).start(),t.bu.gu()}function ru(t){return ls(t)&&!Gs(t).Uo()&&t.Au.size>0}function ls(t){return W(t).vu.size===0}function fm(t){t.Vu=void 0}async function FT(t){t.Au.forEach(((e,n)=>{nu(t,e)}))}async function UT(t,e){fm(t),ru(t)?(t.bu.Iu(e),su(t)):t.bu.set("Unknown")}async function VT(t,e,n){if(t.bu.set("Online"),e instanceof Xg&&e.state===2&&e.cause)try{await(async function(s,r){const i=r.cause;for(const o of r.targetIds)s.Au.has(o)&&(await s.remoteSyncer.rejectListen(o,i),s.Au.delete(o),s.Vu.removeTarget(o))})(t,e)}catch(s){x("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Ao(t,s)}else if(e instanceof Gi?t.Vu.Ht(e):e instanceof Jg?t.Vu.ne(e):t.Vu.Xt(e),!n.isEqual(H.min()))try{const s=await om(t.localStore);n.compareTo(s)>=0&&await(function(r,i){const o=r.Vu.ce(i);return o.targetChanges.forEach(((a,c)=>{if(a.resumeToken.approximateByteSize()>0){const l=r.Au.get(c);l&&r.Au.set(c,l.withResumeToken(a.resumeToken,i))}})),o.targetMismatches.forEach(((a,c)=>{const l=r.Au.get(a);if(!l)return;r.Au.set(a,l.withResumeToken(Xe.EMPTY_BYTE_STRING,l.snapshotVersion)),hm(r,a);const u=new Tn(l.target,a,c,l.sequenceNumber);nu(r,u)})),r.remoteSyncer.applyRemoteEvent(o)})(t,n)}catch(s){x("RemoteStore","Failed to raise snapshot:",s),await Ao(t,s)}}async function Ao(t,e,n){if(!di(e))throw e;t.vu.add(1),await yi(t),t.bu.set("Offline"),n||(n=()=>om(t.localStore)),t.asyncQueue.enqueueRetryable((async()=>{x("RemoteStore","Retrying IndexedDB access"),await n(),t.vu.delete(1),await _a(t)}))}function dm(t,e){return e().catch((n=>Ao(t,n,e)))}async function wa(t){const e=W(t),n=xn(e);let s=e.Eu.length>0?e.Eu[e.Eu.length-1].batchId:-1;for(;$T(e);)try{const r=await ST(e.localStore,s);if(r===null){e.Eu.length===0&&n.jo();break}s=r.batchId,BT(e,r)}catch(r){await Ao(e,r)}pm(e)&&gm(e)}function $T(t){return ls(t)&&t.Eu.length<10}function BT(t,e){t.Eu.push(e);const n=xn(t);n.Ko()&&n.ou&&n.uu(e.mutations)}function pm(t){return ls(t)&&!xn(t).Uo()&&t.Eu.length>0}function gm(t){xn(t).start()}async function jT(t){xn(t).hu()}async function qT(t){const e=xn(t);for(const n of t.Eu)e.uu(n.mutations)}async function HT(t,e,n){const s=t.Eu.shift(),r=Ql.from(s,e,n);await dm(t,(()=>t.remoteSyncer.applySuccessfulWrite(r))),await wa(t)}async function KT(t,e){e&&xn(t).ou&&await(async function(n,s){if(r=s.code,LI(r)&&r!==v.ABORTED){const i=n.Eu.shift();xn(n).Qo(),await dm(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s))),await wa(n)}var r})(t,e),pm(t)&&gm(t)}async function hf(t,e){const n=W(t);n.asyncQueue.verifyOperationInProgress(),x("RemoteStore","RemoteStore received new credentials");const s=ls(n);n.vu.add(3),await yi(n),s&&n.bu.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.vu.delete(3),await _a(n)}async function zT(t,e){const n=W(t);e?(n.vu.delete(2),await _a(n)):e||(n.vu.add(2),await yi(n),n.bu.set("Unknown"))}function Gs(t){return t.Su||(t.Su=(function(e,n,s){const r=W(e);return r.fu(),new OT(n,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,s)})(t.datastore,t.asyncQueue,{uo:FT.bind(null,t),ao:UT.bind(null,t),nu:VT.bind(null,t)}),t.Ru.push((async e=>{e?(t.Su.Qo(),ru(t)?su(t):t.bu.set("Unknown")):(await t.Su.stop(),fm(t))}))),t.Su}function xn(t){return t.Du||(t.Du=(function(e,n,s){const r=W(e);return r.fu(),new xT(n,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,s)})(t.datastore,t.asyncQueue,{uo:jT.bind(null,t),ao:KT.bind(null,t),au:qT.bind(null,t),cu:HT.bind(null,t)}),t.Ru.push((async e=>{e?(t.Du.Qo(),await wa(t)):(await t.Du.stop(),t.Eu.length>0&&(x("RemoteStore",`Stopping write stream with ${t.Eu.length} pending writes`),t.Eu=[]))}))),t.Du}/**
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
 */class iu{constructor(e,n,s,r,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new kn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}static createAndSchedule(e,n,s,r,i){const o=Date.now()+s,a=new iu(e,n,o,r,i);return a.start(s),a}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new O(v.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function ou(t,e){if(an("AsyncQueue",`${e}: ${t}`),di(t))return new O(v.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class bs{constructor(e){this.comparator=e?(n,s)=>e(n,s)||F.comparator(n.key,s.key):(n,s)=>F.comparator(n.key,s.key),this.keyedMap=hr(),this.sortedSet=new _e(this.comparator)}static emptySet(e){return new bs(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((n,s)=>(e(n),!1)))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof bs)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;n.hasNext();){const r=n.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((n=>{e.push(n.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const s=new bs;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=n,s}}/**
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
 */class ff{constructor(){this.Cu=new _e(F.comparator)}track(e){const n=e.doc.key,s=this.Cu.get(n);s?e.type!==0&&s.type===3?this.Cu=this.Cu.insert(n,e):e.type===3&&s.type!==1?this.Cu=this.Cu.insert(n,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.Cu=this.Cu.insert(n,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.Cu=this.Cu.insert(n,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.Cu=this.Cu.remove(n):e.type===1&&s.type===2?this.Cu=this.Cu.insert(n,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.Cu=this.Cu.insert(n,{type:2,doc:e.doc}):j():this.Cu=this.Cu.insert(n,e)}xu(){const e=[];return this.Cu.inorderTraversal(((n,s)=>{e.push(s)})),e}}class Fs{constructor(e,n,s,r,i,o,a,c,l){this.query=e,this.docs=n,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,n,s,r,i){const o=[];return n.forEach((a=>{o.push({type:0,doc:a})})),new Fs(e,n,bs.emptySet(n),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&da(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,s=e.docChanges;if(n.length!==s.length)return!1;for(let r=0;r<n.length;r++)if(n[r].type!==s[r].type||!n[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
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
 */class WT{constructor(){this.Nu=void 0,this.listeners=[]}}class GT{constructor(){this.queries=new Ws((e=>Lg(e)),da),this.onlineState="Unknown",this.ku=new Set}}async function mm(t,e){const n=W(t),s=e.query;let r=!1,i=n.queries.get(s);if(i||(r=!0,i=new WT),r)try{i.Nu=await n.onListen(s)}catch(o){const a=ou(o,`Initialization of query '${jc(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.listeners.push(e),e.Mu(n.onlineState),i.Nu&&e.$u(i.Nu)&&au(n)}async function ym(t,e){const n=W(t),s=e.query;let r=!1;const i=n.queries.get(s);if(i){const o=i.listeners.indexOf(e);o>=0&&(i.listeners.splice(o,1),r=i.listeners.length===0)}if(r)return n.queries.delete(s),n.onUnlisten(s)}function QT(t,e){const n=W(t);let s=!1;for(const r of e){const i=r.query,o=n.queries.get(i);if(o){for(const a of o.listeners)a.$u(r)&&(s=!0);o.Nu=r}}s&&au(n)}function YT(t,e,n){const s=W(t),r=s.queries.get(e);if(r)for(const i of r.listeners)i.onError(n);s.queries.delete(e)}function au(t){t.ku.forEach((e=>{e.next()}))}class vm{constructor(e,n,s){this.query=e,this.Ou=n,this.Fu=!1,this.Bu=null,this.onlineState="Unknown",this.options=s||{}}$u(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new Fs(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Fu?this.Lu(e)&&(this.Ou.next(e),n=!0):this.qu(e,this.onlineState)&&(this.Uu(e),n=!0),this.Bu=e,n}onError(e){this.Ou.error(e)}Mu(e){this.onlineState=e;let n=!1;return this.Bu&&!this.Fu&&this.qu(this.Bu,e)&&(this.Uu(this.Bu),n=!0),n}qu(e,n){if(!e.fromCache)return!0;const s=n!=="Offline";return(!this.options.Ku||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Lu(e){if(e.docChanges.length>0)return!0;const n=this.Bu&&this.Bu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}Uu(e){e=Fs.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Fu=!0,this.Ou.next(e)}}/**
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
 */class _m{constructor(e){this.key=e}}class wm{constructor(e){this.key=e}}class JT{constructor(e,n){this.query=e,this.Yu=n,this.Xu=null,this.hasCachedResults=!1,this.current=!1,this.Zu=X(),this.mutatedKeys=X(),this.tc=Fg(e),this.ec=new bs(this.tc)}get nc(){return this.Yu}sc(e,n){const s=n?n.ic:new ff,r=n?n.ec:this.ec;let i=n?n.mutatedKeys:this.mutatedKeys,o=r,a=!1;const c=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,l=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((u,h)=>{const p=r.get(u),g=pa(this.query,h)?h:null,S=!!p&&this.mutatedKeys.has(p.key),I=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations);let N=!1;p&&g?p.data.isEqual(g.data)?S!==I&&(s.track({type:3,doc:g}),N=!0):this.rc(p,g)||(s.track({type:2,doc:g}),N=!0,(c&&this.tc(g,c)>0||l&&this.tc(g,l)<0)&&(a=!0)):!p&&g?(s.track({type:0,doc:g}),N=!0):p&&!g&&(s.track({type:1,doc:p}),N=!0,(c||l)&&(a=!0)),N&&(g?(o=o.add(g),i=I?i.add(u):i.delete(u)):(o=o.delete(u),i=i.delete(u)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const u=this.query.limitType==="F"?o.last():o.first();o=o.delete(u.key),i=i.delete(u.key),s.track({type:1,doc:u})}return{ec:o,ic:s,zi:a,mutatedKeys:i}}rc(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,s){const r=this.ec;this.ec=e.ec,this.mutatedKeys=e.mutatedKeys;const i=e.ic.xu();i.sort(((l,u)=>(function(h,p){const g=S=>{switch(S){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return j()}};return g(h)-g(p)})(l.type,u.type)||this.tc(l.doc,u.doc))),this.oc(s);const o=n?this.uc():[],a=this.Zu.size===0&&this.current?1:0,c=a!==this.Xu;return this.Xu=a,i.length!==0||c?{snapshot:new Fs(this.query,e.ec,r,i,e.mutatedKeys,a===0,c,!1,!!s&&s.resumeToken.approximateByteSize()>0),cc:o}:{cc:o}}Mu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({ec:this.ec,ic:new ff,mutatedKeys:this.mutatedKeys,zi:!1},!1)):{cc:[]}}ac(e){return!this.Yu.has(e)&&!!this.ec.has(e)&&!this.ec.get(e).hasLocalMutations}oc(e){e&&(e.addedDocuments.forEach((n=>this.Yu=this.Yu.add(n))),e.modifiedDocuments.forEach((n=>{})),e.removedDocuments.forEach((n=>this.Yu=this.Yu.delete(n))),this.current=e.current)}uc(){if(!this.current)return[];const e=this.Zu;this.Zu=X(),this.ec.forEach((s=>{this.ac(s.key)&&(this.Zu=this.Zu.add(s.key))}));const n=[];return e.forEach((s=>{this.Zu.has(s)||n.push(new wm(s))})),this.Zu.forEach((s=>{e.has(s)||n.push(new _m(s))})),n}hc(e){this.Yu=e.ir,this.Zu=X();const n=this.sc(e.documents);return this.applyChanges(n,!0)}lc(){return Fs.fromInitialDocuments(this.query,this.ec,this.mutatedKeys,this.Xu===0,this.hasCachedResults)}}class XT{constructor(e,n,s){this.query=e,this.targetId=n,this.view=s}}class ZT{constructor(e){this.key=e,this.fc=!1}}class eS{constructor(e,n,s,r,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.dc={},this.wc=new Ws((a=>Lg(a)),da),this._c=new Map,this.mc=new Set,this.gc=new _e(F.comparator),this.yc=new Map,this.Ic=new Zl,this.Tc={},this.Ec=new Map,this.Ac=Ls.Mn(),this.onlineState="Unknown",this.vc=void 0}get isPrimaryClient(){return this.vc===!0}}async function tS(t,e){const n=hS(t);let s,r;const i=n.wc.get(e);if(i)s=i.targetId,n.sharedClientState.addLocalQueryTarget(s),r=i.view.lc();else{const o=await bT(n.localStore,cn(e)),a=n.sharedClientState.addLocalQueryTarget(o.targetId);s=o.targetId,r=await nS(n,e,s,a==="current",o.resumeToken),n.isPrimaryClient&&lm(n.remoteStore,o)}return r}async function nS(t,e,n,s,r){t.Rc=(h,p,g)=>(async function(S,I,N,$){let M=I.view.sc(N);M.zi&&(M=await cf(S.localStore,I.query,!1).then((({documents:Q})=>I.view.sc(Q,M))));const U=$&&$.targetChanges.get(I.targetId),D=I.view.applyChanges(M,S.isPrimaryClient,U);return pf(S,I.targetId,D.cc),D.snapshot})(t,h,p,g);const i=await cf(t.localStore,e,!0),o=new JT(e,i.ir),a=o.sc(i.documents),c=mi.createSynthesizedTargetChangeForCurrentChange(n,s&&t.onlineState!=="Offline",r),l=o.applyChanges(a,t.isPrimaryClient,c);pf(t,n,l.cc);const u=new XT(e,n,o);return t.wc.set(e,u),t._c.has(n)?t._c.get(n).push(e):t._c.set(n,[e]),l.snapshot}async function sS(t,e){const n=W(t),s=n.wc.get(e),r=n._c.get(s.targetId);if(r.length>1)return n._c.set(s.targetId,r.filter((i=>!da(i,e)))),void n.wc.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Wc(n.localStore,s.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(s.targetId),um(n.remoteStore,s.targetId),Gc(n,s.targetId)})).catch(fi)):(Gc(n,s.targetId),await Wc(n.localStore,s.targetId,!0))}async function rS(t,e,n){const s=fS(t);try{const r=await(function(i,o){const a=W(i),c=Oe.now(),l=o.reduce(((p,g)=>p.add(g.key)),X());let u,h;return a.persistence.runTransaction("Locally write mutations","readwrite",(p=>{let g=ln(),S=X();return a.Zi.getEntries(p,l).next((I=>{g=I,g.forEach(((N,$)=>{$.isValidDocument()||(S=S.add(N))}))})).next((()=>a.localDocuments.getOverlayedDocuments(p,g))).next((I=>{u=I;const N=[];for(const $ of o){const M=DI($,u.get($.key).overlayedDocument);M!=null&&N.push(new cs($.key,M,Ag(M.value.mapValue),rn.exists(!0)))}return a.mutationQueue.addMutationBatch(p,c,N,o)})).next((I=>{h=I;const N=I.applyToLocalDocumentSet(u,S);return a.documentOverlayCache.saveOverlays(p,I.batchId,N)}))})).then((()=>({batchId:h.batchId,changes:Vg(u)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(i,o,a){let c=i.Tc[i.currentUser.toKey()];c||(c=new _e(oe)),c=c.insert(o,a),i.Tc[i.currentUser.toKey()]=c})(s,r.batchId,n),await vi(s,r.changes),await wa(s.remoteStore)}catch(r){const i=ou(r,"Failed to persist write");n.reject(i)}}async function Em(t,e){const n=W(t);try{const s=await IT(n.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=n.yc.get(i);o&&(ve(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1),r.addedDocuments.size>0?o.fc=!0:r.modifiedDocuments.size>0?ve(o.fc):r.removedDocuments.size>0&&(ve(o.fc),o.fc=!1))})),await vi(n,s,e)}catch(s){await fi(s)}}function df(t,e,n){const s=W(t);if(s.isPrimaryClient&&n===0||!s.isPrimaryClient&&n===1){const r=[];s.wc.forEach(((i,o)=>{const a=o.view.Mu(e);a.snapshot&&r.push(a.snapshot)})),(function(i,o){const a=W(i);a.onlineState=o;let c=!1;a.queries.forEach(((l,u)=>{for(const h of u.listeners)h.Mu(o)&&(c=!0)})),c&&au(a)})(s.eventManager,e),r.length&&s.dc.nu(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function iS(t,e,n){const s=W(t);s.sharedClientState.updateQueryState(e,"rejected",n);const r=s.yc.get(e),i=r&&r.key;if(i){let o=new _e(F.comparator);o=o.insert(i,Ke.newNoDocument(i,H.min()));const a=X().add(i),c=new ya(H.min(),new Map,new _e(oe),o,a);await Em(s,c),s.gc=s.gc.remove(i),s.yc.delete(e),cu(s)}else await Wc(s.localStore,e,!1).then((()=>Gc(s,e,n))).catch(fi)}async function oS(t,e){const n=W(t),s=e.batch.batchId;try{const r=await ET(n.localStore,e);Tm(n,s,null),Im(n,s),n.sharedClientState.updateMutationState(s,"acknowledged"),await vi(n,r)}catch(r){await fi(r)}}async function aS(t,e,n){const s=W(t);try{const r=await(function(i,o){const a=W(i);return a.persistence.runTransaction("Reject batch","readwrite-primary",(c=>{let l;return a.mutationQueue.lookupMutationBatch(c,o).next((u=>(ve(u!==null),l=u.keys(),a.mutationQueue.removeMutationBatch(c,u)))).next((()=>a.mutationQueue.performConsistencyCheck(c))).next((()=>a.documentOverlayCache.removeOverlaysForBatchId(c,l,o))).next((()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,l))).next((()=>a.localDocuments.getDocuments(c,l)))}))})(s.localStore,e);Tm(s,e,n),Im(s,e),s.sharedClientState.updateMutationState(e,"rejected",n),await vi(s,r)}catch(r){await fi(r)}}function Im(t,e){(t.Ec.get(e)||[]).forEach((n=>{n.resolve()})),t.Ec.delete(e)}function Tm(t,e,n){const s=W(t);let r=s.Tc[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(n?i.reject(n):i.resolve(),r=r.remove(e)),s.Tc[s.currentUser.toKey()]=r}}function Gc(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const s of t._c.get(e))t.wc.delete(s),n&&t.dc.Pc(s,n);t._c.delete(e),t.isPrimaryClient&&t.Ic.Is(e).forEach((s=>{t.Ic.containsKey(s)||Sm(t,s)}))}function Sm(t,e){t.mc.delete(e.path.canonicalString());const n=t.gc.get(e);n!==null&&(um(t.remoteStore,n),t.gc=t.gc.remove(e),t.yc.delete(n),cu(t))}function pf(t,e,n){for(const s of n)s instanceof _m?(t.Ic.addReference(s.key,e),cS(t,s)):s instanceof wm?(x("SyncEngine","Document no longer in limbo: "+s.key),t.Ic.removeReference(s.key,e),t.Ic.containsKey(s.key)||Sm(t,s.key)):j()}function cS(t,e){const n=e.key,s=n.path.canonicalString();t.gc.get(n)||t.mc.has(s)||(x("SyncEngine","New document in limbo: "+n),t.mc.add(s),cu(t))}function cu(t){for(;t.mc.size>0&&t.gc.size<t.maxConcurrentLimboResolutions;){const e=t.mc.values().next().value;t.mc.delete(e);const n=new F(ye.fromString(e)),s=t.Ac.next();t.yc.set(s,new ZT(n)),t.gc=t.gc.insert(n,s),lm(t.remoteStore,new Tn(cn(Wl(n.path)),s,"TargetPurposeLimboResolution",Bl.ct))}}async function vi(t,e,n){const s=W(t),r=[],i=[],o=[];s.wc.isEmpty()||(s.wc.forEach(((a,c)=>{o.push(s.Rc(c,e,n).then((l=>{if((l||n)&&s.isPrimaryClient&&s.sharedClientState.updateQueryState(c.targetId,l!=null&&l.fromCache?"not-current":"current"),l){r.push(l);const u=tu.Li(c.targetId,l);i.push(u)}})))})),await Promise.all(o),s.dc.nu(r),await(async function(a,c){const l=W(a);try{await l.persistence.runTransaction("notifyLocalViewChanges","readwrite",(u=>T.forEach(c,(h=>T.forEach(h.Fi,(p=>l.persistence.referenceDelegate.addReference(u,h.targetId,p))).next((()=>T.forEach(h.Bi,(p=>l.persistence.referenceDelegate.removeReference(u,h.targetId,p)))))))))}catch(u){if(!di(u))throw u;x("LocalStore","Failed to update sequence numbers: "+u)}for(const u of c){const h=u.targetId;if(!u.fromCache){const p=l.Ji.get(h),g=p.snapshotVersion,S=p.withLastLimboFreeSnapshotVersion(g);l.Ji=l.Ji.insert(h,S)}}})(s.localStore,i))}async function lS(t,e){const n=W(t);if(!n.currentUser.isEqual(e)){x("SyncEngine","User change. New user:",e.toKey());const s=await im(n.localStore,e);n.currentUser=e,(function(r,i){r.Ec.forEach((o=>{o.forEach((a=>{a.reject(new O(v.CANCELLED,i))}))})),r.Ec.clear()})(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await vi(n,s.er)}}function uS(t,e){const n=W(t),s=n.yc.get(e);if(s&&s.fc)return X().add(s.key);{let r=X();const i=n._c.get(e);if(!i)return r;for(const o of i){const a=n.wc.get(o);r=r.unionWith(a.view.nc)}return r}}function hS(t){const e=W(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=Em.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=uS.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=iS.bind(null,e),e.dc.nu=QT.bind(null,e.eventManager),e.dc.Pc=YT.bind(null,e.eventManager),e}function fS(t){const e=W(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=oS.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=aS.bind(null,e),e}class gf{constructor(){this.synchronizeTabs=!1}async initialize(e){this.serializer=va(e.databaseInfo.databaseId),this.sharedClientState=this.createSharedClientState(e),this.persistence=this.createPersistence(e),await this.persistence.start(),this.localStore=this.createLocalStore(e),this.gcScheduler=this.createGarbageCollectionScheduler(e,this.localStore),this.indexBackfillerScheduler=this.createIndexBackfillerScheduler(e,this.localStore)}createGarbageCollectionScheduler(e,n){return null}createIndexBackfillerScheduler(e,n){return null}createLocalStore(e){return wT(this.persistence,new vT,e.initialUser,this.serializer)}createPersistence(e){return new mT(eu.zs,this.serializer)}createSharedClientState(e){return new AT}async terminate(){this.gcScheduler&&this.gcScheduler.stop(),await this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class dS{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>df(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=lS.bind(null,this.syncEngine),await zT(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new GT}createDatastore(e){const n=va(e.databaseInfo.databaseId),s=(r=e.databaseInfo,new DT(r));var r;return(function(i,o,a,c){return new PT(i,o,a,c)})(e.authCredentials,e.appCheckCredentials,s,n)}createRemoteStore(e){return n=this.localStore,s=this.datastore,r=e.asyncQueue,i=a=>df(this.syncEngine,a,0),o=uf.D()?new uf:new kT,new LT(n,s,r,i,o);var n,s,r,i,o}createSyncEngine(e,n){return(function(s,r,i,o,a,c,l){const u=new eS(s,r,i,o,a,c);return l&&(u.vc=!0),u})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}terminate(){return(async function(e){const n=W(e);x("RemoteStore","RemoteStore shutting down."),n.vu.add(5),await yi(n),n.Pu.shutdown(),n.bu.set("Unknown")})(this.remoteStore)}}/**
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
 *//**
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
 */class bm{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.Sc(this.observer.next,e)}error(e){this.observer.error?this.Sc(this.observer.error,e):an("Uncaught Error in snapshot listener:",e.toString())}Dc(){this.muted=!0}Sc(e,n){this.muted||setTimeout((()=>{this.muted||e(n)}),0)}}/**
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
 */class pS{constructor(e,n,s,r){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=s,this.databaseInfo=r,this.user=qe.UNAUTHENTICATED,this.clientId=Sg.A(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(s,(async i=>{x("FirestoreClient","Received user=",i.uid),await this.authCredentialListener(i),this.user=i})),this.appCheckCredentials.start(s,(i=>(x("FirestoreClient","Received new app check token=",i),this.appCheckCredentialListener(i,this.user))))}async getConfiguration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new O(v.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const e=new kn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const s=ou(n,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function nc(t,e){t.asyncQueue.verifyOperationInProgress(),x("FirestoreClient","Initializing OfflineComponentProvider");const n=await t.getConfiguration();await e.initialize(n);let s=n.initialUser;t.setCredentialChangeListener((async r=>{s.isEqual(r)||(await im(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>t.terminate())),t._offlineComponents=e}async function mf(t,e){t.asyncQueue.verifyOperationInProgress();const n=await mS(t);x("FirestoreClient","Initializing OnlineComponentProvider");const s=await t.getConfiguration();await e.initialize(n,s),t.setCredentialChangeListener((r=>hf(e.remoteStore,r))),t.setAppCheckTokenChangeListener(((r,i)=>hf(e.remoteStore,i))),t._onlineComponents=e}function gS(t){return t.name==="FirebaseError"?t.code===v.FAILED_PRECONDITION||t.code===v.UNIMPLEMENTED:!(typeof DOMException<"u"&&t instanceof DOMException)||t.code===22||t.code===20||t.code===11}async function mS(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){x("FirestoreClient","Using user provided OfflineComponentProvider");try{await nc(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!gS(n))throw n;Os("Error using user provided cache. Falling back to memory cache: "+n),await nc(t,new gf)}}else x("FirestoreClient","Using default OfflineComponentProvider"),await nc(t,new gf);return t._offlineComponents}async function Cm(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(x("FirestoreClient","Using user provided OnlineComponentProvider"),await mf(t,t._uninitializedComponentsProvider._online)):(x("FirestoreClient","Using default OnlineComponentProvider"),await mf(t,new dS))),t._onlineComponents}function yS(t){return Cm(t).then((e=>e.syncEngine))}async function Qc(t){const e=await Cm(t),n=e.eventManager;return n.onListen=tS.bind(null,e.syncEngine),n.onUnlisten=sS.bind(null,e.syncEngine),n}function vS(t,e,n={}){const s=new kn;return t.asyncQueue.enqueueAndForget((async()=>(function(r,i,o,a,c){const l=new bm({next:h=>{i.enqueueAndForget((()=>ym(r,u))),h.fromCache&&a.source==="server"?c.reject(new O(v.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(h)},error:h=>c.reject(h)}),u=new vm(o,l,{includeMetadataChanges:!0,Ku:!0});return mm(r,u)})(await Qc(t),t.asyncQueue,e,n,s))),s.promise}/**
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
 */function Am(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */const yf=new Map;/**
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
 */function km(t,e,n){if(!n)throw new O(v.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function _S(t,e,n,s){if(e===!0&&s===!0)throw new O(v.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function vf(t){if(!F.isDocumentKey(t))throw new O(v.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function _f(t){if(F.isDocumentKey(t))throw new O(v.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Ea(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=(function(n){return n.constructor?n.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":j()}function Xn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new O(v.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Ea(t);throw new O(v.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */class wf{constructor(e){var n,s;if(e.host===void 0){if(e.ssl!==void 0)throw new O(v.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(n=e.ssl)===null||n===void 0||n;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.cache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new O(v.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}_S("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Am((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new O(v.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new O(v.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new O(v.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(n=this.experimentalLongPollingOptions,s=e.experimentalLongPollingOptions,n.timeoutSeconds===s.timeoutSeconds)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams;var n,s}}class Ia{constructor(e,n,s,r){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new wf({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new O(v.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(e){if(this._settingsFrozen)throw new O(v.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new wf(e),e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new q0;switch(n.type){case"firstParty":return new W0(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new O(v.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const n=yf.get(e);n&&(x("ComponentProvider","Removing Datastore"),yf.delete(e),n.terminate())})(this),Promise.resolve()}}function wS(t,e,n,s={}){var r;const i=(t=Xn(t,Ia))._getSettings(),o=`${e}:${n}`;if(i.host!=="firestore.googleapis.com"&&i.host!==o&&Os("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),t._setSettings(Object.assign(Object.assign({},i),{host:o,ssl:!1})),s.mockUserToken){let a,c;if(typeof s.mockUserToken=="string")a=s.mockUserToken,c=qe.MOCK_USER;else{a=vw(s.mockUserToken,(r=t._app)===null||r===void 0?void 0:r.options.projectId);const l=s.mockUserToken.sub||s.mockUserToken.user_id;if(!l)throw new O(v.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");c=new qe(l)}t._authCredentials=new H0(new Tg(a,c))}}/**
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
 */class lt{constructor(e,n,s){this.converter=n,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Rn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new lt(this.firestore,e,this._key)}}class us{constructor(e,n,s){this.converter=n,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new us(this.firestore,e,this._query)}}class Rn extends us{constructor(e,n,s){super(e,n,Wl(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new lt(this.firestore,null,new F(e))}withConverter(e){return new Rn(this.firestore,e,this._path)}}function rr(t,e,...n){if(t=rt(t),km("collection","path",e),t instanceof Ia){const s=ye.fromString(e,...n);return _f(s),new Rn(t,null,s)}{if(!(t instanceof lt||t instanceof Rn))throw new O(v.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(ye.fromString(e,...n));return _f(s),new Rn(t.firestore,null,s)}}function ES(t,e,...n){if(t=rt(t),arguments.length===1&&(e=Sg.A()),km("doc","path",e),t instanceof Ia){const s=ye.fromString(e,...n);return vf(s),new lt(t,null,new F(s))}{if(!(t instanceof lt||t instanceof Rn))throw new O(v.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(ye.fromString(e,...n));return vf(s),new lt(t.firestore,t instanceof Rn?t.converter:null,new F(s))}}/**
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
 */class IS{constructor(){this.Gc=Promise.resolve(),this.Qc=[],this.jc=!1,this.zc=[],this.Wc=null,this.Hc=!1,this.Jc=!1,this.Yc=[],this.qo=new am(this,"async_queue_retry"),this.Xc=()=>{const n=tc();n&&x("AsyncQueue","Visibility state changed to "+n.visibilityState),this.qo.Mo()};const e=tc();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Xc)}get isShuttingDown(){return this.jc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Zc(),this.ta(e)}enterRestrictedMode(e){if(!this.jc){this.jc=!0,this.Jc=e||!1;const n=tc();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Xc)}}enqueue(e){if(this.Zc(),this.jc)return new Promise((()=>{}));const n=new kn;return this.ta((()=>this.jc&&this.Jc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise))).then((()=>n.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Qc.push(e),this.ea())))}async ea(){if(this.Qc.length!==0){try{await this.Qc[0](),this.Qc.shift(),this.qo.reset()}catch(e){if(!di(e))throw e;x("AsyncQueue","Operation failed with retryable error: "+e)}this.Qc.length>0&&this.qo.No((()=>this.ea()))}}ta(e){const n=this.Gc.then((()=>(this.Hc=!0,e().catch((s=>{this.Wc=s,this.Hc=!1;const r=(function(i){let o=i.message||"";return i.stack&&(o=i.stack.includes(i.message)?i.stack:i.message+`
`+i.stack),o})(s);throw an("INTERNAL UNHANDLED ERROR: ",r),s})).then((s=>(this.Hc=!1,s))))));return this.Gc=n,n}enqueueAfterDelay(e,n,s){this.Zc(),this.Yc.indexOf(e)>-1&&(n=0);const r=iu.createAndSchedule(this,e,n,s,(i=>this.na(i)));return this.zc.push(r),r}Zc(){this.Wc&&j()}verifyOperationInProgress(){}async sa(){let e;do e=this.Gc,await e;while(e!==this.Gc)}ia(e){for(const n of this.zc)if(n.timerId===e)return!0;return!1}ra(e){return this.sa().then((()=>{this.zc.sort(((n,s)=>n.targetTimeMs-s.targetTimeMs));for(const n of this.zc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.sa()}))}oa(e){this.Yc.push(e)}na(e){const n=this.zc.indexOf(e);this.zc.splice(n,1)}}function Ef(t){return(function(e,n){if(typeof e!="object"||e===null)return!1;const s=e;for(const r of n)if(r in s&&typeof s[r]=="function")return!0;return!1})(t,["next","error","complete"])}class Jr extends Ia{constructor(e,n,s,r){super(e,n,s,r),this.type="firestore",this._queue=new IS,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Rm(this),this._firestoreClient.terminate()}}function TS(t,e){const n=typeof t=="object"?t:_p(),s=typeof t=="string"?t:"(default)",r=vl(n,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=mw("firestore");i&&wS(r,...i)}return r}function lu(t){return t._firestoreClient||Rm(t),t._firestoreClient.verifyNotTerminated(),t._firestoreClient}function Rm(t){var e,n,s;const r=t._freezeSettings(),i=(function(o,a,c,l){return new iI(o,a,c,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,Am(l.experimentalLongPollingOptions),l.useFetchStreams)})(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,r);t._firestoreClient=new pS(t._authCredentials,t._appCheckCredentials,t._queue,i),!((n=r.cache)===null||n===void 0)&&n._offlineComponentProvider&&(!((s=r.cache)===null||s===void 0)&&s._onlineComponentProvider)&&(t._firestoreClient._uninitializedComponentsProvider={_offlineKind:r.cache.kind,_offline:r.cache._offlineComponentProvider,_online:r.cache._onlineComponentProvider})}/**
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
 */class Us{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Us(Xe.fromBase64String(e))}catch(n){throw new O(v.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Us(Xe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class uu{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new O(v.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ze(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Nm{constructor(e){this._methodName=e}}/**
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
 */class hu{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new O(v.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new O(v.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return oe(this._lat,e._lat)||oe(this._long,e._long)}}/**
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
 */const SS=/^__.*__$/;class bS{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return this.fieldMask!==null?new cs(e,this.data,this.fieldMask,n,this.fieldTransforms):new gi(e,this.data,n,this.fieldTransforms)}}function Dm(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw j()}}class fu{constructor(e,n,s,r,i,o){this.settings=e,this.databaseId=n,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.ua(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get ca(){return this.settings.ca}aa(e){return new fu(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ha(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),r=this.aa({path:s,la:!1});return r.fa(e),r}da(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),r=this.aa({path:s,la:!1});return r.ua(),r}wa(e){return this.aa({path:void 0,la:!0})}_a(e){return ko(e,this.settings.methodName,this.settings.ma||!1,this.path,this.settings.ga)}contains(e){return this.fieldMask.find((n=>e.isPrefixOf(n)))!==void 0||this.fieldTransforms.find((n=>e.isPrefixOf(n.field)))!==void 0}ua(){if(this.path)for(let e=0;e<this.path.length;e++)this.fa(this.path.get(e))}fa(e){if(e.length===0)throw this._a("Document fields must not be empty");if(Dm(this.ca)&&SS.test(e))throw this._a('Document fields cannot begin and end with "__"')}}class CS{constructor(e,n,s){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=s||va(e)}ya(e,n,s,r=!1){return new fu({ca:e,methodName:n,ga:s,path:ze.emptyPath(),la:!1,ma:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Om(t){const e=t._freezeSettings(),n=va(t._databaseId);return new CS(t._databaseId,!!e.ignoreUndefinedProperties,n)}function AS(t,e,n,s,r,i={}){const o=t.ya(i.merge||i.mergeFields?2:0,e,n,r);Mm("Data must be an object, but it was:",o,s);const a=xm(s,o);let c,l;if(i.merge)c=new wt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){const u=[];for(const h of i.mergeFields){const p=RS(e,h,n);if(!o.contains(p))throw new O(v.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);DS(u,p)||u.push(p)}c=new wt(u),l=o.fieldTransforms.filter((h=>c.covers(h.field)))}else c=null,l=o.fieldTransforms;return new bS(new pt(a),c,l)}function kS(t,e,n,s=!1){return du(n,t.ya(s?4:3,e))}function du(t,e){if(Pm(t=rt(t)))return Mm("Unsupported field value:",e,t),xm(t,e);if(t instanceof Nm)return(function(n,s){if(!Dm(s.ca))throw s._a(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s._a(`${n._methodName}() is not currently supported inside arrays`);const r=n._toFieldTransform(s);r&&s.fieldTransforms.push(r)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.la&&e.ca!==4)throw e._a("Nested arrays are not supported");return(function(n,s){const r=[];let i=0;for(const o of n){let a=du(o,s.wa(i));a==null&&(a={nullValue:"NULL_VALUE"}),r.push(a),i++}return{arrayValue:{values:r}}})(t,e)}return(function(n,s){if((n=rt(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return bI(s.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const r=Oe.fromDate(n);return{timestampValue:Co(s.serializer,r)}}if(n instanceof Oe){const r=new Oe(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Co(s.serializer,r)}}if(n instanceof hu)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof Us)return{bytesValue:Zg(s.serializer,n._byteString)};if(n instanceof lt){const r=s.databaseId,i=n.firestore._databaseId;if(!i.isEqual(r))throw s._a(`Document reference is for database ${i.projectId}/${i.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:Xl(n.firestore._databaseId||s.databaseId,n._key.path)}}throw s._a(`Unsupported field value: ${Ea(n)}`)})(t,e)}function xm(t,e){const n={};return bg(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):zs(t,((s,r)=>{const i=du(r,e.ha(s));i!=null&&(n[s]=i)})),{mapValue:{fields:n}}}function Pm(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Oe||t instanceof hu||t instanceof Us||t instanceof lt||t instanceof Nm)}function Mm(t,e,n){if(!Pm(n)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(n)){const s=Ea(n);throw s==="an object"?e._a(t+" a custom object"):e._a(t+" "+s)}}function RS(t,e,n){if((e=rt(e))instanceof uu)return e._internalPath;if(typeof e=="string")return Lm(t,e);throw ko("Field path arguments must be of type string or ",t,!1,void 0,n)}const NS=new RegExp("[~\\*/\\[\\]]");function Lm(t,e,n){if(e.search(NS)>=0)throw ko(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new uu(...e.split("."))._internalPath}catch{throw ko(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function ko(t,e,n,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${s}`),o&&(c+=` in document ${r}`),c+=")"),new O(v.INVALID_ARGUMENT,a+t+c)}function DS(t,e){return t.some((n=>n.isEqual(e)))}/**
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
 */class Fm{constructor(e,n,s,r,i){this._firestore=e,this._userDataWriter=n,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new lt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new OS(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(pu("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class OS extends Fm{data(){return super.data()}}function pu(t,e){return typeof e=="string"?Lm(t,e):e instanceof uu?e._internalPath:e._delegate._internalPath}/**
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
 */function Um(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new O(v.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class gu{}class xS extends gu{}function PS(t,e,...n){let s=[];e instanceof gu&&s.push(e),s=s.concat(n),(function(r){const i=r.filter((a=>a instanceof mu)).length,o=r.filter((a=>a instanceof Ta)).length;if(i>1||i>0&&o>0)throw new O(v.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(const r of s)t=r._apply(t);return t}class Ta extends xS{constructor(e,n,s){super(),this._field=e,this._op=n,this._value=s,this.type="where"}static _create(e,n,s){return new Ta(e,n,s)}_apply(e){const n=this._parse(e);return Vm(e._query,n),new us(e.firestore,e.converter,$c(e._query,n))}_parse(e){const n=Om(e.firestore);return(function(r,i,o,a,c,l,u){let h;if(c.isKeyField()){if(l==="array-contains"||l==="array-contains-any")throw new O(v.INVALID_ARGUMENT,`Invalid Query. You can't perform '${l}' queries on documentId().`);if(l==="in"||l==="not-in"){Tf(u,l);const p=[];for(const g of u)p.push(If(a,r,g));h={arrayValue:{values:p}}}else h=If(a,r,u)}else l!=="in"&&l!=="not-in"&&l!=="array-contains-any"||Tf(u,l),h=kS(o,i,u,l==="in"||l==="not-in");return De.create(c,l,h)})(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}function MS(t,e,n){const s=e,r=pu("where",t);return Ta._create(r,s,n)}class mu extends gu{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new mu(e,n)}_parse(e){const n=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return n.length===1?n[0]:bt.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:((function(s,r){let i=s;const o=r.getFlattenedFilters();for(const a of o)Vm(i,a),i=$c(i,a)})(e._query,n),new us(e.firestore,e.converter,$c(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}function If(t,e,n){if(typeof(n=rt(n))=="string"){if(n==="")throw new O(v.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Mg(e)&&n.indexOf("/")!==-1)throw new O(v.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const s=e.path.child(ye.fromString(n));if(!F.isDocumentKey(s))throw new O(v.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Hh(t,new F(s))}if(n instanceof lt)return Hh(t,n._key);throw new O(v.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ea(n)}.`)}function Tf(t,e){if(!Array.isArray(t)||t.length===0)throw new O(v.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Vm(t,e){if(e.isInequality()){const s=Gl(t),r=e.field;if(s!==null&&!s.isEqual(r))throw new O(v.INVALID_ARGUMENT,`Invalid query. All where filters with an inequality (<, <=, !=, not-in, >, or >=) must be on the same field. But you have inequality filters on '${s.toString()}' and '${r.toString()}'`);const i=Pg(t);i!==null&&LS(t,r,i)}const n=(function(s,r){for(const i of s)for(const o of i.getFlattenedFilters())if(r.indexOf(o.op)>=0)return o.op;return null})(t.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(n!==null)throw n===e.op?new O(v.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new O(v.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}function LS(t,e,n){if(!n.isEqual(e))throw new O(v.INVALID_ARGUMENT,`Invalid query. You have a where filter with an inequality (<, <=, !=, not-in, >, or >=) on field '${e.toString()}' and so you must also use '${e.toString()}' as your first argument to orderBy(), but your first orderBy() is on field '${n.toString()}' instead.`)}class FS{convertValue(e,n="none"){switch(rs(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ne(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ss(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 10:return this.convertObject(e.mapValue,n);default:throw j()}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const s={};return zs(e,((r,i)=>{s[r]=this.convertValue(i,n)})),s}convertGeoPoint(e){return new hu(Ne(e.latitude),Ne(e.longitude))}convertArray(e,n){return(e.values||[]).map((s=>this.convertValue(s,n)))}convertServerTimestamp(e,n){switch(n){case"previous":const s=ql(e);return s==null?null:this.convertValue(s,n);case"estimate":return this.convertTimestamp(zr(e));default:return null}}convertTimestamp(e){const n=On(e);return new Oe(n.seconds,n.nanos)}convertDocumentKey(e,n){const s=ye.fromString(e);ve(rm(s));const r=new Wr(s.get(1),s.get(3)),i=new F(s.popFirst(5));return r.isEqual(n)||an(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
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
 */function US(t,e,n){let s;return s=t?t.toFirestore(e):e,s}/**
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
 */class dr{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class $m extends Fm{constructor(e,n,s,r,i,o){super(e,n,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Qi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const s=this._document.data.field(pu("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,n.serverTimestamps)}}}class Qi extends $m{data(e={}){return super.data(e)}}class Bm{constructor(e,n,s,r){this._firestore=e,this._userDataWriter=n,this._snapshot=r,this.metadata=new dr(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((n=>e.push(n))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach((s=>{e.call(n,new Qi(this._firestore,this._userDataWriter,s.key,s,new dr(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new O(v.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=(function(s,r){if(s._snapshot.oldDocs.isEmpty()){let i=0;return s._snapshot.docChanges.map((o=>{const a=new Qi(s._firestore,s._userDataWriter,o.doc.key,o.doc,new dr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:a,oldIndex:-1,newIndex:i++}}))}{let i=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((o=>r||o.type!==3)).map((o=>{const a=new Qi(s._firestore,s._userDataWriter,o.doc.key,o.doc,new dr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);let c=-1,l=-1;return o.type!==0&&(c=i.indexOf(o.doc.key),i=i.delete(o.doc.key)),o.type!==1&&(i=i.add(o.doc),l=i.indexOf(o.doc.key)),{type:VS(o.type),doc:a,oldIndex:c,newIndex:l}}))}})(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function VS(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return j()}}class yu extends FS{constructor(e){super(),this.firestore=e}convertBytes(e){return new Us(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new lt(this.firestore,null,n)}}function sc(t){t=Xn(t,us);const e=Xn(t.firestore,Jr),n=lu(e),s=new yu(e);return Um(t._query),vS(n,t._query).then((r=>new Bm(e,s,t,r)))}function $S(t,e){const n=Xn(t.firestore,Jr),s=ES(t),r=US(t.converter,e);return jS(n,[AS(Om(t.firestore),"addDoc",s._key,r,t.converter!==null,{}).toMutation(s._key,rn.exists(!1))]).then((()=>s))}function BS(t,...e){var n,s,r;t=rt(t);let i={includeMetadataChanges:!1},o=0;typeof e[o]!="object"||Ef(e[o])||(i=e[o],o++);const a={includeMetadataChanges:i.includeMetadataChanges};if(Ef(e[o])){const h=e[o];e[o]=(n=h.next)===null||n===void 0?void 0:n.bind(h),e[o+1]=(s=h.error)===null||s===void 0?void 0:s.bind(h),e[o+2]=(r=h.complete)===null||r===void 0?void 0:r.bind(h)}let c,l,u;if(t instanceof lt)l=Xn(t.firestore,Jr),u=Wl(t._key.path),c={next:h=>{e[o]&&e[o](qS(l,t,h))},error:e[o+1],complete:e[o+2]};else{const h=Xn(t,us);l=Xn(h.firestore,Jr),u=h._query;const p=new yu(l);c={next:g=>{e[o]&&e[o](new Bm(l,p,h,g))},error:e[o+1],complete:e[o+2]},Um(t._query)}return(function(h,p,g,S){const I=new bm(S),N=new vm(p,I,g);return h.asyncQueue.enqueueAndForget((async()=>mm(await Qc(h),N))),()=>{I.Dc(),h.asyncQueue.enqueueAndForget((async()=>ym(await Qc(h),N)))}})(lu(l),u,a,c)}function jS(t,e){return(function(n,s){const r=new kn;return n.asyncQueue.enqueueAndForget((async()=>rS(await yS(n),s,r))),r.promise})(lu(t),e)}function qS(t,e,n){const s=n.docs.get(e._key),r=new yu(t);return new $m(t,r,e._key,s,new dr(n.hasPendingWrites,n.fromCache),e.converter)}(function(t,e=!0){(function(n){Ks=n})(js),Ns(new es("firestore",((n,{instanceIdentifier:s,options:r})=>{const i=n.getProvider("app").getImmediate(),o=new Jr(new K0(n.getProvider("auth-internal")),new Q0(n.getProvider("app-check-internal")),(function(a,c){if(!Object.prototype.hasOwnProperty.apply(a.options,["projectId"]))throw new O(v.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Wr(a.options.projectId,c)})(i,s),i);return r=Object.assign({useFetchStreams:e},r),o._setSettings(r),o}),"PUBLIC").setMultipleInstances(!0)),An(Vh,"3.13.0",t),An(Vh,"3.13.0","esm2017")})();var HS="firebase",KS="9.23.0";/**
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
 */An(HS,KS,"app");function vu(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(t);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(t,s[r])&&(n[s[r]]=t[s[r]]);return n}function jm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const zS=jm,qm=new si("auth","Firebase",jm());/**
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
 */const Ro=new ml("@firebase/auth");function WS(t,...e){Ro.logLevel<=re.WARN&&Ro.warn(`Auth (${js}): ${t}`,...e)}function Yi(t,...e){Ro.logLevel<=re.ERROR&&Ro.error(`Auth (${js}): ${t}`,...e)}/**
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
 */function zt(t,...e){throw _u(t,...e)}function $t(t,...e){return _u(t,...e)}function Hm(t,e,n){const s=Object.assign(Object.assign({},zS()),{[e]:n});return new si("auth","Firebase",s).create(e,{appName:t.name})}function GS(t,e,n){const s=n;if(!(e instanceof s))throw s.name!==e.constructor.name&&zt(t,"argument-error"),Hm(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function _u(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return qm.create(t,...e)}function K(t,e,...n){if(!t)throw _u(e,...n)}function tn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Yi(e),new Error(e)}function un(t,e){t||tn(e)}/**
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
 */function Yc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function QS(){return Sf()==="http:"||Sf()==="https:"}function Sf(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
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
 */function YS(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(QS()||ww()||"connection"in navigator)?navigator.onLine:!0}function JS(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class _i{constructor(e,n){this.shortDelay=e,this.longDelay=n,un(n>e,"Short delay should be less than long delay!"),this.isMobile=_w()||Ew()}get(){return YS()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function wu(t,e){un(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class Km{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;tn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;tn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;tn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const XS={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const ZS=new _i(3e4,6e4);function zm(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function wi(t,e,n,s,r={}){return Wm(t,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const a=ri(Object.assign({key:t.config.apiKey},o)).slice(1),c=await t._getAdditionalHeaders();return c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode),Km.fetch()(Gm(t,t.config.apiHost,n,a),Object.assign({method:e,headers:c,referrerPolicy:"no-referrer"},i))})}async function Wm(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},XS),e);try{const r=new tb(t),i=await Promise.race([n(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Bi(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Bi(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Bi(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Bi(t,"user-disabled",o);const u=s[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Hm(t,u,l);zt(t,u)}}catch(r){if(r instanceof fn)throw r;zt(t,"network-request-failed",{message:String(r)})}}async function eb(t,e,n,s,r={}){const i=await wi(t,e,n,s,r);return"mfaPendingCredential"in i&&zt(t,"multi-factor-auth-required",{_serverResponse:i}),i}function Gm(t,e,n,s){const r=`${e}${n}?${s}`;return t.config.emulator?wu(t.config,r):`${t.config.apiScheme}://${r}`}class tb{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s($t(this.auth,"network-request-failed")),ZS.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Bi(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const r=$t(t,e,s);return r.customData._tokenResponse=n,r}/**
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
 */async function nb(t,e){return wi(t,"POST","/v1/accounts:delete",e)}async function sb(t,e){return wi(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function kr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function rb(t,e=!1){const n=rt(t),s=await n.getIdToken(e),r=Eu(s);K(r&&r.exp&&r.auth_time&&r.iat,n.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:kr(rc(r.auth_time)),issuedAtTime:kr(rc(r.iat)),expirationTime:kr(rc(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function rc(t){return Number(t)*1e3}function Eu(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Yi("JWT malformed, contained fewer than 3 sections"),null;try{const r=fp(n);return r?JSON.parse(r):(Yi("Failed to decode base64 JWT payload"),null)}catch(r){return Yi("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function ib(t){const e=Eu(t);return K(e,"internal-error"),K(typeof e.exp<"u","internal-error"),K(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Xr(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof fn&&ob(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function ob({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class ab{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Qm{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=kr(this.lastLoginAt),this.creationTime=kr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function No(t){var e;const n=t.auth,s=await t.getIdToken(),r=await Xr(t,sb(n,{idToken:s}));K(r==null?void 0:r.users.length,n,"internal-error");const i=r.users[0];t._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?ub(i.providerUserInfo):[],a=lb(t.providerData,o),c=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(a!=null&&a.length),u=c?l:!1,h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Qm(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(t,h)}async function cb(t){const e=rt(t);await No(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function lb(t,e){return[...t.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function ub(t){return t.map(e=>{var{providerId:n}=e,s=vu(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function hb(t,e){const n=await Wm(t,{},async()=>{const s=ri({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=t.config,o=Gm(t,r,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",Km.fetch()(o,{method:"POST",headers:a,body:s})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}/**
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
 */class Zr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){K(e.idToken,"internal-error"),K(typeof e.idToken<"u","internal-error"),K(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ib(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}async getToken(e,n=!1){return K(!this.accessToken||this.refreshToken,e,"user-token-expired"),!n&&this.accessToken&&!this.isExpired?this.accessToken:this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:r,expiresIn:i}=await hb(e,n);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:r,expirationTime:i}=n,o=new Zr;return s&&(K(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(K(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(K(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Zr,this.toJSON())}_performRefresh(){return tn("not implemented")}}/**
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
 */function pn(t,e){K(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Zn{constructor(e){var{uid:n,auth:s,stsTokenManager:r}=e,i=vu(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new ab(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Qm(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Xr(this,this.stsTokenManager.getToken(this.auth,e));return K(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return rb(this,e)}reload(){return cb(this)}_assign(e){this!==e&&(K(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Zn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){K(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await No(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){const e=await this.getIdToken();return await Xr(this,nb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,r,i,o,a,c,l,u;const h=(s=n.displayName)!==null&&s!==void 0?s:void 0,p=(r=n.email)!==null&&r!==void 0?r:void 0,g=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,S=(o=n.photoURL)!==null&&o!==void 0?o:void 0,I=(a=n.tenantId)!==null&&a!==void 0?a:void 0,N=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,$=(l=n.createdAt)!==null&&l!==void 0?l:void 0,M=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:U,emailVerified:D,isAnonymous:Q,providerData:Fe,stsTokenManager:we}=n;K(U&&we,e,"internal-error");const Y=Zr.fromJSON(this.name,we);K(typeof U=="string",e,"internal-error"),pn(h,e.name),pn(p,e.name),K(typeof D=="boolean",e,"internal-error"),K(typeof Q=="boolean",e,"internal-error"),pn(g,e.name),pn(S,e.name),pn(I,e.name),pn(N,e.name),pn($,e.name),pn(M,e.name);const G=new Zn({uid:U,auth:e,email:p,emailVerified:D,displayName:h,isAnonymous:Q,photoURL:S,phoneNumber:g,tenantId:I,stsTokenManager:Y,createdAt:$,lastLoginAt:M});return Fe&&Array.isArray(Fe)&&(G.providerData=Fe.map(Ee=>Object.assign({},Ee))),N&&(G._redirectEventId=N),G}static async _fromIdTokenResponse(e,n,s=!1){const r=new Zr;r.updateFromServerResponse(n);const i=new Zn({uid:n.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await No(i),i}}/**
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
 */const bf=new Map;function nn(t){un(t instanceof Function,"Expected a class definition");let e=bf.get(t);return e?(un(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,bf.set(t,e),e)}/**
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
 */class Ym{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Ym.type="NONE";const Cf=Ym;/**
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
 */function Ji(t,e,n){return`firebase:${t}:${e}:${n}`}class Cs{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=Ji(this.userKey,r.apiKey,i),this.fullPersistenceKey=Ji("persistence",r.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Zn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Cs(nn(Cf),e,s);const r=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=r[0]||nn(Cf);const o=Ji(s,e.config.apiKey,e.name);let a=null;for(const l of n)try{const u=await l._get(o);if(u){const h=Zn._fromJSON(e,u);l!==i&&(a=h),i=l;break}}catch{}const c=r.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Cs(i,e,s):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new Cs(i,e,s))}}/**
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
 */function Af(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Zm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Jm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ty(e))return"Blackberry";if(ny(e))return"Webos";if(Iu(e))return"Safari";if((e.includes("chrome/")||Xm(e))&&!e.includes("edge/"))return"Chrome";if(ey(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Jm(t=Je()){return/firefox\//i.test(t)}function Iu(t=Je()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Xm(t=Je()){return/crios\//i.test(t)}function Zm(t=Je()){return/iemobile/i.test(t)}function ey(t=Je()){return/android/i.test(t)}function ty(t=Je()){return/blackberry/i.test(t)}function ny(t=Je()){return/webos/i.test(t)}function Sa(t=Je()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function fb(t=Je()){var e;return Sa(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function db(){return Iw()&&document.documentMode===10}function sy(t=Je()){return Sa(t)||ey(t)||ny(t)||ty(t)||/windows phone/i.test(t)||Zm(t)}function pb(){try{return!!(window&&window!==window.top)}catch{return!1}}/**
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
 */function ry(t,e=[]){let n;switch(t){case"Browser":n=Af(Je());break;case"Worker":n=`${Af(Je())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${js}/${s}`}async function iy(t,e){return wi(t,"GET","/v2/recaptchaConfig",zm(t,e))}function kf(t){return t!==void 0&&t.enterprise!==void 0}class oy{constructor(e){if(this.siteKey="",this.emailPasswordEnabled=!1,e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.emailPasswordEnabled=e.recaptchaEnforcementState.some(n=>n.provider==="EMAIL_PASSWORD_PROVIDER"&&n.enforcementState!=="OFF")}}/**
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
 */function gb(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}function ay(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=r=>{const i=$t("internal-error");i.customData=r,n(i)},s.type="text/javascript",s.charset="UTF-8",gb().appendChild(s)})}function mb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}const yb="https://www.google.com/recaptcha/enterprise.js?render=",vb="recaptcha-enterprise",_b="NO_RECAPTCHA";class wb{constructor(e){this.type=vb,this.auth=Ei(e)}async verify(e="verify",n=!1){async function s(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{iy(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const l=new oy(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function r(i,o,a){const c=window.grecaptcha;kf(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(_b)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{s(this.auth).then(a=>{if(!n&&kf(window.grecaptcha))r(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}ay(yb+a).then(()=>{r(a,i,o)}).catch(c=>{o(c)})}}).catch(a=>{o(a)})})}}/**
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
 */class Eb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});s.onAbort=n,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const r of n)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */class Ib{constructor(e,n,s,r){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Rf(this),this.idTokenSubscription=new Rf(this),this.beforeStateQueue=new Eb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=qm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=nn(n)),this._initializationPromise=this.queue(async()=>{var s,r;if(!this._deleted&&(this.persistenceManager=await Cs.create(this,e),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUser(e){var n;const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return K(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await No(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=JS()}async _delete(){this._deleted=!0}async updateCurrentUser(e){const n=e?rt(e):null;return n&&K(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&K(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0)}setPersistence(e){return this.queue(async()=>{await this.assertedPersistence.setPersistence(nn(e))})}async initializeRecaptchaConfig(){const e=await iy(this,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new oy(e);this.tenantId==null?this._agentRecaptchaConfig=n:this._tenantRecaptchaConfigs[this.tenantId]=n,n.emailPasswordEnabled&&new wb(this).verify()}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new si("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&nn(e)||this._popupRedirectResolver;K(n,this,"argument-error"),this.redirectPersistenceManager=await Cs.create(this,[nn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,r){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n),o=this._isInitialized?Promise.resolve():this._initializationPromise;return K(o,this,"internal-error"),o.then(()=>i(this.currentUser)),typeof n=="function"?e.addObserver(n,s,r):e.addObserver(n)}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return K(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ry(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const r=await this._getAppCheckToken();return r&&(n["X-Firebase-AppCheck"]=r),n}async _getAppCheckToken(){var e;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&WS(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Ei(t){return rt(t)}class Rf{constructor(e){this.auth=e,this.observer=null,this.addObserver=Rw(n=>this.observer=n)}get next(){return K(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */function Tb(t,e){const n=vl(t,"auth");if(n.isInitialized()){const r=n.getImmediate(),i=n.getOptions();if(fo(i,e??{}))return r;zt(r,"already-initialized")}return n.initialize({options:e})}function Sb(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(nn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function bb(t,e,n){const s=Ei(t);K(s._canInitEmulator,s,"emulator-config-failed"),K(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=cy(e),{host:o,port:a}=Cb(e),c=a===null?"":`:${a}`;s.config.emulator={url:`${i}//${o}${c}/`},s.settings.appVerificationDisabledForTesting=!0,s.emulatorConfig=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})}),Ab()}function cy(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Cb(t){const e=cy(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:Nf(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:Nf(o)}}}function Nf(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Ab(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class ly{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return tn("not implemented")}_getIdTokenResponse(e){return tn("not implemented")}_linkToIdToken(e,n){return tn("not implemented")}_getReauthenticationResolver(e){return tn("not implemented")}}/**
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
 */async function As(t,e){return eb(t,"POST","/v1/accounts:signInWithIdp",zm(t,e))}/**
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
 */const kb="http://localhost";class is extends ly{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new is(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):zt("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=n,i=vu(n,["providerId","signInMethod"]);if(!s||!r)return null;const o=new is(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return As(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,As(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,As(e,n)}buildRequest(){const e={requestUri:kb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ri(n)}return e}}/**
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
 */class Tu{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Ii extends Tu{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class wn extends Ii{constructor(){super("facebook.com")}static credential(e){return is._fromParams({providerId:wn.PROVIDER_ID,signInMethod:wn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return wn.credentialFromTaggedObject(e)}static credentialFromError(e){return wn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return wn.credential(e.oauthAccessToken)}catch{return null}}}wn.FACEBOOK_SIGN_IN_METHOD="facebook.com";wn.PROVIDER_ID="facebook.com";/**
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
 */class Zt extends Ii{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return is._fromParams({providerId:Zt.PROVIDER_ID,signInMethod:Zt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Zt.credentialFromTaggedObject(e)}static credentialFromError(e){return Zt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Zt.credential(n,s)}catch{return null}}}Zt.GOOGLE_SIGN_IN_METHOD="google.com";Zt.PROVIDER_ID="google.com";/**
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
 */class En extends Ii{constructor(){super("github.com")}static credential(e){return is._fromParams({providerId:En.PROVIDER_ID,signInMethod:En.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return En.credentialFromTaggedObject(e)}static credentialFromError(e){return En.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return En.credential(e.oauthAccessToken)}catch{return null}}}En.GITHUB_SIGN_IN_METHOD="github.com";En.PROVIDER_ID="github.com";/**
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
 */class In extends Ii{constructor(){super("twitter.com")}static credential(e,n){return is._fromParams({providerId:In.PROVIDER_ID,signInMethod:In.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return In.credentialFromTaggedObject(e)}static credentialFromError(e){return In.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return In.credential(n,s)}catch{return null}}}In.TWITTER_SIGN_IN_METHOD="twitter.com";In.PROVIDER_ID="twitter.com";/**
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
 */class Vs{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,r=!1){const i=await Zn._fromIdTokenResponse(e,s,r),o=Df(s);return new Vs({user:i,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const r=Df(s);return new Vs({user:e,providerId:r,_tokenResponse:s,operationType:n})}}function Df(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class Do extends fn{constructor(e,n,s,r){var i;super(n.code,n.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,Do.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,r){return new Do(e,n,s,r)}}function uy(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Do._fromErrorAndOperation(t,i,e,s):i})}async function Rb(t,e,n=!1){const s=await Xr(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Vs._forOperation(t,"link",s)}/**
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
 */async function Nb(t,e,n=!1){const{auth:s}=t,r="reauthenticate";try{const i=await Xr(t,uy(s,r,e,t),n);K(i.idToken,s,"internal-error");const o=Eu(i.idToken);K(o,s,"internal-error");const{sub:a}=o;return K(t.uid===a,s,"user-mismatch"),Vs._forOperation(t,r,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&zt(s,"user-mismatch"),i}}/**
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
 */async function Db(t,e,n=!1){const s="signIn",r=await uy(t,s,e),i=await Vs._fromIdTokenResponse(t,s,r);return n||await t._updateCurrentUser(i.user),i}function Ob(t,e,n,s){return rt(t).onIdTokenChanged(e,n,s)}function xb(t,e,n){return rt(t).beforeAuthStateChanged(e,n)}function Pb(t,e,n,s){return rt(t).onAuthStateChanged(e,n,s)}function Mb(t){return rt(t).signOut()}const Oo="__sak";/**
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
 */class hy{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Oo,"1"),this.storage.removeItem(Oo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */function Lb(){const t=Je();return Iu(t)||Sa(t)}const Fb=1e3,Ub=10;class fy extends hy{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=Lb()&&pb(),this.fallbackToPolling=sy(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),r=this.localCache[n];s!==r&&e(n,r,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const s=e.key;if(n?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){const o=this.storage.getItem(s);if(e.newValue!==o)e.newValue!==null?this.storage.setItem(s,e.newValue):this.storage.removeItem(s);else if(this.localCache[s]===e.newValue&&!n)return}const r=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);db()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Ub):r()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},Fb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}fy.type="LOCAL";const Vb=fy;/**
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
 */class dy extends hy{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}dy.type="SESSION";const py=dy;/**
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
 */function $b(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class ba{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(r=>r.isListeningto(e));if(n)return n;const s=new ba(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:r,data:i}=n.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const a=Array.from(o).map(async l=>l(n.origin,i)),c=await $b(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ba.receivers=[];/**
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
 */function Su(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class Bb{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const l=Su("",20);r.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(h){const p=h;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(p.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:n},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Bt(){return window}function jb(t){Bt().location.href=t}/**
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
 */function gy(){return typeof Bt().WorkerGlobalScope<"u"&&typeof Bt().importScripts=="function"}async function qb(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Hb(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function Kb(){return gy()?self:null}/**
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
 */const my="firebaseLocalStorageDb",zb=1,xo="firebaseLocalStorage",yy="fbase_key";class Ti{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Ca(t,e){return t.transaction([xo],e?"readwrite":"readonly").objectStore(xo)}function Wb(){const t=indexedDB.deleteDatabase(my);return new Ti(t).toPromise()}function Jc(){const t=indexedDB.open(my,zb);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(xo,{keyPath:yy})}catch(r){n(r)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(xo)?e(s):(s.close(),await Wb(),e(await Jc()))})})}async function Of(t,e,n){const s=Ca(t,!0).put({[yy]:e,value:n});return new Ti(s).toPromise()}async function Gb(t,e){const n=Ca(t,!1).get(e),s=await new Ti(n).toPromise();return s===void 0?null:s.value}function xf(t,e){const n=Ca(t,!0).delete(e);return new Ti(n).toPromise()}const Qb=800,Yb=3;class vy{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Jc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>Yb)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return gy()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ba._getInstance(Kb()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await qb(),!this.activeServiceWorker)return;this.sender=new Bb(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Hb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Jc();return await Of(e,Oo,"1"),await xf(e,Oo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>Of(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>Gb(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>xf(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=Ca(r,!1).getAll();return new Ti(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),n.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),n.push(r));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Qb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}vy.type="LOCAL";const Jb=vy;new _i(3e4,6e4);/**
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
 */function _y(t,e){return e?nn(e):(K(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class bu extends ly{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return As(e,this._buildIdpRequest())}_linkToIdToken(e,n){return As(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return As(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Xb(t){return Db(t.auth,new bu(t),t.bypassAuthState)}function Zb(t){const{auth:e,user:n}=t;return K(n,e,"internal-error"),Nb(n,new bu(t),t.bypassAuthState)}async function eC(t){const{auth:e,user:n}=t;return K(n,e,"internal-error"),Rb(n,new bu(t),t.bypassAuthState)}/**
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
 */class wy{constructor(e,n,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:r,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Xb;case"linkViaPopup":case"linkViaRedirect":return eC;case"reauthViaPopup":case"reauthViaRedirect":return Zb;default:zt(this.auth,"internal-error")}}resolve(e){un(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){un(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const tC=new _i(2e3,1e4);async function nC(t,e,n){const s=Ei(t);GS(t,e,Tu);const r=_y(s,n);return new Gn(s,"signInViaPopup",e,r).executeNotNull()}class Gn extends wy{constructor(e,n,s,r,i){super(e,n,r,i),this.provider=s,this.authWindow=null,this.pollId=null,Gn.currentPopupAction&&Gn.currentPopupAction.cancel(),Gn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return K(e,this.auth,"internal-error"),e}async onExecution(){un(this.filter.length===1,"Popup operations only handle one event");const e=Su();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject($t(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject($t(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Gn.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject($t(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,tC.get())};e()}}Gn.currentPopupAction=null;/**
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
 */const sC="pendingRedirect",Xi=new Map;class rC extends wy{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Xi.get(this.auth._key());if(!e){try{const s=await iC(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Xi.set(this.auth._key(),e)}return this.bypassAuthState||Xi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function iC(t,e){const n=cC(e),s=aC(t);if(!await s._isAvailable())return!1;const r=await s._get(n)==="true";return await s._remove(n),r}function oC(t,e){Xi.set(t._key(),e)}function aC(t){return nn(t._redirectPersistence)}function cC(t){return Ji(sC,t.config.apiKey,t.name)}async function lC(t,e,n=!1){const s=Ei(t),r=_y(s,e),o=await new rC(s,r,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const uC=600*1e3;class hC{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!fC(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Ey(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError($t(this.auth,r))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=uC&&this.cachedEventUids.clear(),this.cachedEventUids.has(Pf(e))}saveEventToCache(e){this.cachedEventUids.add(Pf(e)),this.lastProcessedEventTime=Date.now()}}function Pf(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Ey({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function fC(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ey(t);default:return!1}}/**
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
 */async function dC(t,e={}){return wi(t,"GET","/v1/projects",e)}/**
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
 */const pC=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,gC=/^https?/;async function mC(t){if(t.config.emulator)return;const{authorizedDomains:e}=await dC(t);for(const n of e)try{if(yC(n))return}catch{}zt(t,"unauthorized-domain")}function yC(t){const e=Yc(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!gC.test(n))return!1;if(pC.test(t))return s===t;const r=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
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
 */const vC=new _i(3e4,6e4);function Mf(){const t=Bt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function _C(t){return new Promise((e,n)=>{var s,r,i;function o(){Mf(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Mf(),n($t(t,"network-request-failed"))},timeout:vC.get()})}if(!((r=(s=Bt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=Bt().gapi)===null||i===void 0)&&i.load)o();else{const a=mb("iframefcb");return Bt()[a]=()=>{gapi.load?o():n($t(t,"network-request-failed"))},ay(`https://apis.google.com/js/api.js?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw Zi=null,e})}let Zi=null;function wC(t){return Zi=Zi||_C(t),Zi}/**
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
 */const EC=new _i(5e3,15e3),IC="__/auth/iframe",TC="emulator/auth/iframe",SC={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},bC=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function CC(t){const e=t.config;K(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?wu(e,TC):`https://${t.config.authDomain}/${IC}`,s={apiKey:e.apiKey,appName:t.name,v:js},r=bC.get(t.config.apiHost);r&&(s.eid=r);const i=t._getFrameworks();return i.length&&(s.fw=i.join(",")),`${n}?${ri(s).slice(1)}`}async function AC(t){const e=await wC(t),n=Bt().gapi;return K(n,t,"internal-error"),e.open({where:document.body,url:CC(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:SC,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=$t(t,"network-request-failed"),a=Bt().setTimeout(()=>{i(o)},EC.get());function c(){Bt().clearTimeout(a),r(s)}s.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const kC={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},RC=500,NC=600,DC="_blank",OC="http://localhost";class Lf{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function xC(t,e,n,s=RC,r=NC){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const c=Object.assign(Object.assign({},kC),{width:s.toString(),height:r.toString(),top:i,left:o}),l=Je().toLowerCase();n&&(a=Xm(l)?DC:n),Jm(l)&&(e=e||OC,c.scrollbars="yes");const u=Object.entries(c).reduce((p,[g,S])=>`${p}${g}=${S},`,"");if(fb(l)&&a!=="_self")return PC(e||"",a),new Lf(null);const h=window.open(e||"",a,u);K(h,t,"popup-blocked");try{h.focus()}catch{}return new Lf(h)}function PC(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const MC="__/auth/handler",LC="emulator/auth/handler",FC=encodeURIComponent("fac");async function Ff(t,e,n,s,r,i){K(t.config.authDomain,t,"auth-domain-config-required"),K(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:js,eventId:r};if(e instanceof Tu){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",kw(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,h]of Object.entries({}))o[u]=h}if(e instanceof Ii){const u=e.getScopes().filter(h=>h!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const c=await t._getAppCheckToken(),l=c?`#${FC}=${encodeURIComponent(c)}`:"";return`${UC(t)}?${ri(a).slice(1)}${l}`}function UC({config:t}){return t.emulator?wu(t,LC):`https://${t.authDomain}/${MC}`}/**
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
 */const ic="webStorageSupport";class VC{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=py,this._completeRedirectFn=lC,this._overrideRedirectResult=oC}async _openPopup(e,n,s,r){var i;un((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Ff(e,n,s,Yc(),r);return xC(e,o,Su())}async _openRedirect(e,n,s,r){await this._originValidation(e);const i=await Ff(e,n,s,Yc(),r);return jb(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:r,promise:i}=this.eventManagers[n];return r?Promise.resolve(r):(un(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await AC(e),s=new hC(e);return n.register("authEvent",r=>(K(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(ic,{type:ic},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[ic];o!==void 0&&n(!!o),zt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=mC(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return sy()||Iu()||Sa()}}const $C=VC;var Uf="@firebase/auth",Vf="0.23.2";/**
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
 */class BC{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){K(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function jC(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}function qC(t){Ns(new es("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;K(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ry(t)},l=new Ib(s,r,i,c);return Sb(l,n),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ns(new es("auth-internal",e=>{const n=Ei(e.getProvider("auth").getImmediate());return(s=>new BC(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),An(Uf,Vf,jC(t)),An(Uf,Vf,"esm2017")}/**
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
 */const HC=300,KC=gp("authIdTokenMaxAge")||HC;let $f=null;const zC=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>KC)return;const r=n==null?void 0:n.token;$f!==r&&($f=r,await fetch(t,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function WC(t=_p()){const e=vl(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Tb(t,{popupRedirectResolver:$C,persistence:[Jb,Vb,py]}),s=gp("authTokenSyncURL");if(s){const i=zC(s);xb(n,i,()=>i(n.currentUser)),Ob(n,o=>i(o))}const r=dp("auth");return r&&bb(n,`http://${r}`),n}qC("Browser");const GC={apiKey:"AIzaSyDQcXLi35V9UYp1Wv5iXYjIgAJgPbeGFcI",authDomain:"beverage-shop-e9c67.firebaseapp.com",projectId:"beverage-shop-e9c67",storageBucket:"beverage-shop-e9c67.firebasestorage.app",messagingSenderId:"230944746592",appId:"1:230944746592:web:94b06130c93df2d755a705"},Iy=vp(GC),ir=TS(Iy),oc=WC(Iy),Qs=sw("BeverageStore",{state:()=>({temps:gh,currentTemp:gh[0],bases:[],currentBase:null,syrups:[],currentSyrup:null,creamers:[],currentCreamer:null,beverages:[],currentBeverage:null,currentName:"",user:null,unsubscribe:null}),actions:{async init(){const t=await sc(rr(ir,"bases"));this.bases=t.docs.map(s=>s.data());const e=await sc(rr(ir,"creamers"));this.creamers=e.docs.map(s=>s.data());const n=await sc(rr(ir,"syrups"));this.syrups=n.docs.map(s=>s.data()),this.currentBase=this.bases[0]||null,this.currentCreamer=this.creamers[0]||null,this.currentSyrup=this.syrups[0]||null},setUser(t){if(this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=null),this.user=t,this.beverages=[],this.currentBeverage=null,t){const e=PS(rr(ir,"beverages"),MS("userId","==",t.uid));this.unsubscribe=BS(e,n=>{this.beverages=n.docs.map(s=>s.data()),this.currentBeverage=this.beverages[0]||null,this.currentBeverage&&this.showBeverage()})}},async makeBeverage(){if(!this.user)return"No user logged in, please sign in first.";if(!this.currentName||!this.currentBase||!this.currentCreamer||!this.currentSyrup||!this.currentTemp)return"Please complete all beverage options and the name before making a beverage.";const t={id:crypto.randomUUID(),userId:this.user.uid,name:this.currentName,temp:this.currentTemp,base:this.currentBase,syrup:this.currentSyrup,creamer:this.currentCreamer};return await $S(rr(ir,"beverages"),t),this.currentName="",`Beverage ${t.name} made successfully!`},showBeverage(){this.currentBeverage&&(this.currentName=this.currentBeverage.name,this.currentTemp=this.currentBeverage.temp,this.currentBase=this.currentBeverage.base,this.currentSyrup=this.currentBeverage.syrup,this.currentCreamer=this.currentBeverage.creamer)}}}),hs=(t,e)=>{const n=t.__vccOpts||t;for(const[s,r]of e)n[s]=r;return n},QC={},YC={class:"carafe"};function JC(t,e){return te(),ge("div",YC,[Hi(t.$slots,"top",{},void 0,!0),Hi(t.$slots,"mid",{},void 0,!0),Hi(t.$slots,"bottom",{},void 0,!0)])}const XC=hs(QC,[["render",JC],["__scopeId","data-v-b920bd4d"]]),ZC={},eA={class:"mug"};function tA(t,e){return te(),ge("div",eA,[Hi(t.$slots,"default")])}const nA=hs(ZC,[["render",tA]]),sA=ti({__name:"Syrup",setup(t){const e=Qs();return(n,s)=>{var r;return te(),ge("div",{class:"syrup",style:Bs({"--texture-color":(r=ie(e).currentSyrup)==null?void 0:r.color})},null,4)}}}),rA=hs(sA,[["__scopeId","data-v-2fa3a41a"]]),iA=ti({__name:"Base",setup(t){const e=Qs();return(n,s)=>{var r;return te(),ge("div",{class:"baseBeverage",style:Bs({backgroundColor:(r=ie(e).currentBase)==null?void 0:r.color})},null,4)}}}),oA=hs(iA,[["__scopeId","data-v-8cc1f7b4"]]),aA={class:"froth"},cA=ti({__name:"Creamer",setup(t){const e=Qs();return(n,s)=>(te(),ge("div",aA,[(te(),ge(Ie,null,vn(5,()=>{var r;return he("div",{class:"foam",style:Bs({backgroundColor:(r=ie(e).currentCreamer)==null?void 0:r.color})},null,4)}),64))]))}}),lA=hs(cA,[["__scopeId","data-v-84d3ef89"]]),uA={},hA={id:"steam"},fA={class:"stream"};function dA(t,e){return te(),ge("div",hA,[(te(),ge(Ie,null,vn(3,()=>he("div",fA)),64))])}const pA=hs(uA,[["render",dA]]),gA={},mA={id:"condensation"},yA={class:"flake"};function vA(t,e){return te(),ge("div",mA,[(te(),ge(Ie,null,vn(3,()=>he("div",yA)),64))])}const _A=hs(gA,[["render",vA]]),wA=ti({__name:"Beverage",props:{isIced:{type:Boolean}},setup(t){const e=Qs();return(n,s)=>(te(),_n(nA,null,{default:or(()=>[t.isIced?(te(),_n(_A,{key:0})):(te(),_n(pA,{key:1})),ct(XC,null,{top:or(()=>{var r;return[((r=ie(e).currentCreamer)==null?void 0:r.color)!=="transparent"?(te(),_n(lA,{key:0})):ao("",!0)]}),mid:or(()=>{var r;return[((r=ie(e).currentSyrup)==null?void 0:r.color)!=="transparent"?(te(),_n(rA,{key:0})):ao("",!0)]}),bottom:or(()=>[ct(oA)]),_:1})]),_:1}))}}),EA={class:"option-group"},IA=["value"],TA={class:"option-group"},SA=["value"],bA={class:"option-group"},CA=["value"],AA={class:"option-group"},kA=["value"],RA={class:"name-login"},NA=["disabled"],DA={key:0},OA={key:1},xA={key:0,class:"message"},PA={id:"beverage-container"},MA={key:0},LA=["value"],FA=ti({__name:"App",setup(t){const e=Qs(),n=pd("");async function s(){try{const a=new Zt;await nC(oc,a),n.value="Successfully signed in!"}catch(a){n.value="Error signing in with Google.",console.error(a)}}async function r(){try{await Mb(oc),n.value="Successfully signed out."}catch(a){n.value="Error signing out.",console.error(a)}}async function i(){try{n.value=await e.makeBeverage()}catch(a){n.value="Error saving beverage.",console.error(a)}}let o=null;return kd(()=>{o=Pb(oc,a=>{e.setUser(a)})}),Rd(()=>{o&&o()}),(a,c)=>(te(),ge("div",null,[ct(wA,{isIced:ie(e).currentTemp==="Cold"},null,8,["isIced"]),he("div",EA,[c[7]||(c[7]=he("strong",null,"Temperature:",-1)),(te(!0),ge(Ie,null,vn(ie(e).temps,l=>(te(),ge("label",{key:l},[ds(he("input",{type:"radio",name:"temperature",value:l,"onUpdate:modelValue":c[0]||(c[0]=u=>ie(e).currentTemp=u)},null,8,IA),[[tr,ie(e).currentTemp]]),ys(" "+gn(l),1)]))),128))]),he("div",TA,[c[8]||(c[8]=he("strong",null,"Base:",-1)),(te(!0),ge(Ie,null,vn(ie(e).bases,l=>(te(),ge("label",{key:l.id},[ds(he("input",{type:"radio",name:"bases",value:l,"onUpdate:modelValue":c[1]||(c[1]=u=>ie(e).currentBase=u)},null,8,SA),[[tr,ie(e).currentBase]]),ys(" "+gn(l.name),1)]))),128))]),he("div",bA,[c[9]||(c[9]=he("strong",null,"Syrup:",-1)),(te(!0),ge(Ie,null,vn(ie(e).syrups,l=>(te(),ge("label",{key:l.id},[ds(he("input",{type:"radio",name:"syrups",value:l,"onUpdate:modelValue":c[2]||(c[2]=u=>ie(e).currentSyrup=u)},null,8,CA),[[tr,ie(e).currentSyrup]]),ys(" "+gn(l.name),1)]))),128))]),he("div",AA,[c[10]||(c[10]=he("strong",null,"Creamer:",-1)),(te(!0),ge(Ie,null,vn(ie(e).creamers,l=>(te(),ge("label",{key:l.id},[ds(he("input",{type:"radio",name:"creamers",value:l,"onUpdate:modelValue":c[3]||(c[3]=u=>ie(e).currentCreamer=u)},null,8,kA),[[tr,ie(e).currentCreamer]]),ys(" "+gn(l.name),1)]))),128))]),he("div",RA,[c[11]||(c[11]=he("label",{for:"beverageName"},"Name:",-1)),ds(he("input",{id:"beverageName",type:"text",placeholder:"Beverage Name","onUpdate:modelValue":c[4]||(c[4]=l=>ie(e).currentName=l)},null,512),[[H_,ie(e).currentName]]),he("button",{onClick:i,disabled:!ie(e).user}," 🍵 Make Beverage ",8,NA),ie(e).user?(te(),ge("div",OA,[he("span",null,gn(ie(e).user.displayName||ie(e).user.email),1),he("button",{onClick:r},"Sign Out")])):(te(),ge("div",DA,[he("button",{onClick:s}," Sign in with Google ")]))]),n.value?(te(),ge("p",xA,gn(n.value),1)):ao("",!0),he("div",PA,[ie(e).beverages.length>0?(te(),ge("h3",MA," Your Saved Beverages ")):ao("",!0),he("div",null,[(te(!0),ge(Ie,null,vn(ie(e).beverages,l=>(te(),ge("label",{key:l.id},[ds(he("input",{type:"radio",name:"savedBeverages",value:l,"onUpdate:modelValue":c[5]||(c[5]=u=>ie(e).currentBeverage=u),onChange:c[6]||(c[6]=u=>ie(e).showBeverage())},null,40,LA),[[tr,ie(e).currentBeverage]]),ys(" "+gn(l.name),1)]))),128))])])]))}}),Cu=J_();Cu.use(cw);const Ty=G_(FA);Ty.use(Cu);async function UA(){await Qs(Cu).init(),Ty.mount("#app")}UA();
