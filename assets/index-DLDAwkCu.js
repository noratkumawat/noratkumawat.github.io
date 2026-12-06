(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var wd={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wv;function vE(){if(wv)return hl;wv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var Dv;function yE(){return Dv||(Dv=1,wd.exports=vE()),wd.exports}var Dt=yE(),Dd={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function xE(){if(Uv)return re;Uv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(U){return U===null||typeof U!="object"?null:(U=M&&U[M]||U["@@iterator"],typeof U=="function"?U:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,v={};function L(U,q,mt){this.props=U,this.context=q,this.refs=v,this.updater=mt||T}L.prototype.isReactComponent={},L.prototype.setState=function(U,q){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,q,"setState")},L.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function N(){}N.prototype=L.prototype;function R(U,q,mt){this.props=U,this.context=q,this.refs=v,this.updater=mt||T}var V=R.prototype=new N;V.constructor=R,S(V,L.prototype),V.isPureReactComponent=!0;var B=Array.isArray;function z(){}var I={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(U,q,mt){var lt=mt.ref;return{$$typeof:o,type:U,key:q,ref:lt!==void 0?lt:null,props:mt}}function F(U,q){return C(U.type,q,U.props)}function it(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function at(U){var q={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(mt){return q[mt]})}var ht=/\/+/g;function ct(U,q){return typeof U=="object"&&U!==null&&U.key!=null?at(""+U.key):q.toString(36)}function k(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(z,z):(U.status="pending",U.then(function(q){U.status==="pending"&&(U.status="fulfilled",U.value=q)},function(q){U.status==="pending"&&(U.status="rejected",U.reason=q)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function rt(U,q,mt,lt,At){var wt=typeof U;(wt==="undefined"||wt==="boolean")&&(U=null);var Ft=!1;if(U===null)Ft=!0;else switch(wt){case"bigint":case"string":case"number":Ft=!0;break;case"object":switch(U.$$typeof){case o:case e:Ft=!0;break;case y:return Ft=U._init,rt(Ft(U._payload),q,mt,lt,At)}}if(Ft)return At=At(U),Ft=lt===""?"."+ct(U,0):lt,B(At)?(mt="",Ft!=null&&(mt=Ft.replace(ht,"$&/")+"/"),rt(At,q,mt,"",function(Ae){return Ae})):At!=null&&(it(At)&&(At=F(At,mt+(At.key==null||U&&U.key===At.key?"":(""+At.key).replace(ht,"$&/")+"/")+Ft)),q.push(At)),1;Ft=0;var Tt=lt===""?".":lt+":";if(B(U))for(var Rt=0;Rt<U.length;Rt++)lt=U[Rt],wt=Tt+ct(lt,Rt),Ft+=rt(lt,q,mt,wt,At);else if(Rt=E(U),typeof Rt=="function")for(U=Rt.call(U),Rt=0;!(lt=U.next()).done;)lt=lt.value,wt=Tt+ct(lt,Rt++),Ft+=rt(lt,q,mt,wt,At);else if(wt==="object"){if(typeof U.then=="function")return rt(k(U),q,mt,lt,At);throw q=String(U),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Ft}function J(U,q,mt){if(U==null)return U;var lt=[],At=0;return rt(U,lt,"","",function(wt){return q.call(mt,wt,At++)}),lt}function yt(U){if(U._status===-1){var q=U._result,mt=q();mt.then(function(lt){(U._status===0||U._status===-1)&&(U._status=1,U._result=lt,mt.status===void 0&&(mt.status="fulfilled",mt.value=lt))},function(lt){(U._status===0||U._status===-1)&&(U._status=2,U._result=lt,mt.status===void 0&&(mt.status="rejected",mt.reason=lt))}),U._status===-1&&(U._status=0,U._result=mt)}if(U._status===1)return U._result.default;throw U._result}var St=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Ht(U){var q=I.T,mt={};mt.types=q!==null?q.types:null,I.T=mt;try{var lt=U(),At=I.S;At!==null&&At(mt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(z,St)}catch(wt){St(wt)}finally{q!==null&&mt.types!==null&&(q.types=mt.types),I.T=q}}function ee(U){var q=I.T;if(q!==null){var mt=q.types;mt===null?q.types=[U]:mt.indexOf(U)===-1&&mt.push(U)}else Ht(ee.bind(null,U))}var _e={map:J,forEach:function(U,q,mt){J(U,function(){q.apply(this,arguments)},mt)},count:function(U){var q=0;return J(U,function(){q++}),q},toArray:function(U){return J(U,function(q){return q})||[]},only:function(U){if(!it(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return re.Activity=m,re.Children=_e,re.Component=L,re.Fragment=i,re.Profiler=l,re.PureComponent=R,re.StrictMode=s,re.Suspense=p,re.ViewTransition=x,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,re.__COMPILER_RUNTIME={__proto__:null,c:function(U){return I.H.useMemoCache(U)}},re.addTransitionType=ee,re.cache=function(U){return function(){return U.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(U,q,mt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var lt=S({},U.props),At=U.key;if(q!=null)for(wt in q.key!==void 0&&(At=""+q.key),q)!D.call(q,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&q.ref===void 0||(lt[wt]=q[wt]);var wt=arguments.length-2;if(wt===1)lt.children=mt;else if(1<wt){for(var Ft=Array(wt),Tt=0;Tt<wt;Tt++)Ft[Tt]=arguments[Tt+2];lt.children=Ft}return C(U.type,At,lt)},re.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},re.createElement=function(U,q,mt){var lt,At={},wt=null;if(q!=null)for(lt in q.key!==void 0&&(wt=""+q.key),q)D.call(q,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(At[lt]=q[lt]);var Ft=arguments.length-2;if(Ft===1)At.children=mt;else if(1<Ft){for(var Tt=Array(Ft),Rt=0;Rt<Ft;Rt++)Tt[Rt]=arguments[Rt+2];At.children=Tt}if(U&&U.defaultProps)for(lt in Ft=U.defaultProps,Ft)At[lt]===void 0&&(At[lt]=Ft[lt]);return C(U,wt,At)},re.createRef=function(){return{current:null}},re.forwardRef=function(U){return{$$typeof:d,render:U}},re.isValidElement=it,re.lazy=function(U){return{$$typeof:y,_payload:{_status:-1,_result:U},_init:yt}},re.memo=function(U,q){return{$$typeof:g,type:U,compare:q===void 0?null:q}},re.startTransition=Ht,re.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},re.use=function(U){return I.H.use(U)},re.useActionState=function(U,q,mt){return I.H.useActionState(U,q,mt)},re.useCallback=function(U,q){return I.H.useCallback(U,q)},re.useContext=function(U){return I.H.useContext(U)},re.useDebugValue=function(){},re.useDeferredValue=function(U,q){return I.H.useDeferredValue(U,q)},re.useEffect=function(U,q){return I.H.useEffect(U,q)},re.useEffectEvent=function(U){return I.H.useEffectEvent(U)},re.useId=function(){return I.H.useId()},re.useImperativeHandle=function(U,q,mt){return I.H.useImperativeHandle(U,q,mt)},re.useInsertionEffect=function(U,q){return I.H.useInsertionEffect(U,q)},re.useLayoutEffect=function(U,q){return I.H.useLayoutEffect(U,q)},re.useMemo=function(U,q){return I.H.useMemo(U,q)},re.useOptimistic=function(U,q){return I.H.useOptimistic(U,q)},re.useReducer=function(U,q,mt){return I.H.useReducer(U,q,mt)},re.useRef=function(U){return I.H.useRef(U)},re.useState=function(U){return I.H.useState(U)},re.useSyncExternalStore=function(U,q,mt){return I.H.useSyncExternalStore(U,q,mt)},re.useTransition=function(){return I.H.useTransition()},re.version="19.3.1",re}var Nv;function sm(){return Nv||(Nv=1,Dd.exports=xE()),Dd.exports}var Sn=sm(),Ud={exports:{}},dl={},Nd={exports:{}},Ld={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function SE(){return Lv||(Lv=1,(function(o){function e(k,rt){var J=k.length;k.push(rt);t:for(;0<J;){var yt=J-1>>>1,St=k[yt];if(0<l(St,rt))k[yt]=rt,k[J]=St,J=yt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var rt=k[0],J=k.pop();if(J!==rt){k[0]=J;t:for(var yt=0,St=k.length,Ht=St>>>1;yt<Ht;){var ee=2*(yt+1)-1,_e=k[ee],U=ee+1,q=k[U];if(0>l(_e,J))U<St&&0>l(q,_e)?(k[yt]=q,k[U]=J,yt=U):(k[yt]=_e,k[ee]=J,yt=ee);else if(U<St&&0>l(q,J))k[yt]=q,k[U]=J,yt=U;else break t}}return rt}function l(k,rt){var J=k.sortIndex-rt.sortIndex;return J!==0?J:k.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],y=1,m=null,x=3,M=!1,E=!1,T=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function R(k){for(var rt=i(g);rt!==null;){if(rt.callback===null)s(g);else if(rt.startTime<=k)s(g),rt.sortIndex=rt.expirationTime,e(p,rt);else break;rt=i(g)}}function V(k){if(T=!1,R(k),!E)if(i(p)!==null)E=!0,B||(B=!0,it());else{var rt=i(g);rt!==null&&ct(V,rt.startTime-k)}}var B=!1,z=-1,I=5,D=-1;function C(){return S?!0:!(o.unstable_now()-D<I)}function F(){if(S=!1,B){var k=o.unstable_now();D=k;var rt=!0;try{t:{E=!1,T&&(T=!1,L(z),z=-1),M=!0;var J=x;try{e:{for(R(k),m=i(p);m!==null&&!(m.expirationTime>k&&C());){var yt=m.callback;if(typeof yt=="function"){m.callback=null,x=m.priorityLevel;var St=yt(m.expirationTime<=k);if(k=o.unstable_now(),typeof St=="function"){m.callback=St,R(k),rt=!0;break e}m===i(p)&&s(p),R(k)}else s(p);m=i(p)}if(m!==null)rt=!0;else{var Ht=i(g);Ht!==null&&ct(V,Ht.startTime-k),rt=!1}}break t}finally{m=null,x=J,M=!1}rt=void 0}}finally{rt?it():B=!1}}}var it;if(typeof N=="function")it=function(){N(F)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,ht=at.port2;at.port1.onmessage=F,it=function(){ht.postMessage(null)}}else it=function(){v(F,0)};function ct(k,rt){z=v(function(){k(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var rt=3;break;default:rt=x}var J=x;x=rt;try{return k()}finally{x=J}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,rt){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var J=x;x=k;try{return rt()}finally{x=J}},o.unstable_scheduleCallback=function(k,rt,J){var yt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?yt+J:yt):J=yt,k){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=J+St,k={id:y++,callback:rt,priorityLevel:k,startTime:J,expirationTime:St,sortIndex:-1},J>yt?(k.sortIndex=J,e(g,k),i(p)===null&&k===i(g)&&(T?(L(z),z=-1):T=!0,ct(V,J-yt))):(k.sortIndex=St,e(p,k),E||M||(E=!0,B||(B=!0,it()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var rt=x;return function(){var J=x;x=rt;try{return k.apply(this,arguments)}finally{x=J}}}})(Ld)),Ld}var Ov;function ME(){return Ov||(Ov=1,Nd.exports=SE()),Nd.exports}var Od={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function EE(){if(zv)return Rn;zv=1;var o=sm();function e(y){var m="https://react.dev/errors/"+y;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+y+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(y,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:y,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(y,m){if(y==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.browser=function(y){return{$$typeof:f,_reason:y}},Rn.createPortal=function(y,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(y,m,null,x)},Rn.flushSync=function(y){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,y)return y()}finally{p.T=m,s.p=x,s.d.f()}},Rn.preconnect=function(y,m){typeof y=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(y,m))},Rn.prefetchDNS=function(y){typeof y=="string"&&s.d.D(y)},Rn.preinit=function(y,m){if(typeof y=="string"&&m&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(y,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:T}):x==="script"&&s.d.X(y,{crossOrigin:M,integrity:E,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Rn.preinitModule=function(y,m){if(typeof y=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);s.d.M(y,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(y)},Rn.preload=function(y,m){if(typeof y=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin);s.d.L(y,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Rn.preloadModule=function(y,m){if(typeof y=="string")if(m){var x=g(m.as,m.crossOrigin);s.d.m(y,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(y)},Rn.requestFormReset=function(y){s.d.r(y)},Rn.unstable_batchedUpdates=function(y,m){return y(m)},Rn.useFormState=function(y,m,x){return p.H.useFormState(y,m,x)},Rn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Rn.version="19.3.1",Rn}var Pv;function TE(){if(Pv)return Od.exports;Pv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Od.exports=EE(),Od.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function bE(){if(Iv)return dl;Iv=1;var o=ME(),e=sm(),i=TE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,r=c;break}if(b===r){_=!0,r=u,a=c;break}b=b.sibling}if(!_){for(b=c.child;b;){if(b===a){_=!0,a=c,r=u;break}if(b===r){_=!0,r=c,a=u;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function y(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=y(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,L=null;function N(t,n,a){return t===a?!0:t===n?(v=t,!0):!1}function R(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(v=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,I=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),at=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),ee=Symbol.for("react.legacy_hidden"),_e=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),mt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case at:return"Profiler";case it:return"StrictMode";case rt:return"Suspense";case J:return"SuspenseList";case Ht:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ct:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var Ft=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Rt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae={pending:!1,data:null,method:null,action:null},Z=[],Qe=-1;function ae(t){return{current:t}}function Jt(t){0>Qe||(t.current=Z[Qe],Z[Qe]=null,Qe--)}function pt(t,n){Qe++,Z[Qe]=t.current,t.current=n}var Xt=ae(null),Mt=ae(null),O=ae(null),A=ae(null);function et(t,n){switch(pt(O,n),pt(Mt,t),pt(Xt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?B_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=B_(n),t=F_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Xt),pt(Xt,t)}function _t(){Jt(Xt),Jt(Mt),Jt(O)}function xt(t){var n=t.memoizedState;n!==null&&(Is._currentValue=n.memoizedState,pt(A,t)),n=Xt.current;var a=F_(n,t.type);n!==a&&(pt(Mt,t),pt(Xt,a))}function gt(t){Mt.current===t&&(Jt(Xt),Jt(Mt)),A.current===t&&(Jt(A),Is._currentValue=Ae)}var Zt,Nt;function Pt(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Nt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+Nt}var ye=!1;function Et(t,n){if(!t||ye)return"";ye=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(Ct){var Y=Ct}Reflect.construct(t,[],dt)}else{try{dt.call()}catch(Ct){Y=Ct}dt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new t}finally{dt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ct){Y=Ct}(dt=t())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(Ct){if(Ct&&Y&&typeof Ct.stack=="string")return[Ct.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],b=c[1];if(_&&b){var P=_.split(`
`),j=b.split(`
`);for(u=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;u<j.length&&!j[u].includes("DetermineComponentFrameRoot");)u++;if(r===P.length||u===j.length)for(r=P.length-1,u=j.length-1;1<=r&&0<=u&&P[r]!==j[u];)u--;for(;1<=r&&0<=u;r--,u--)if(P[r]!==j[u]){if(r!==1||u!==1)do if(r--,u--,0>u||P[r]!==j[u]){var nt=`
`+P[r].replace(" at new "," at ");return t.displayName&&nt.includes("<anonymous>")&&(nt=nt.replace("<anonymous>",t.displayName)),nt}while(1<=r&&0<=u);break}}}finally{ye=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function te(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ie=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,ve=o.unstable_cancelCallback,ue=o.unstable_shouldYield,Ie=o.unstable_requestPaint,X=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,se=o.unstable_IdlePriority,Ze=o.log,mn=o.unstable_setDisableYieldValue,Te=null,We=null;function gn(t){if(typeof Ze=="function"&&mn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Te,t)}catch{}}var Dn=Math.clz32?Math.clz32:So,Ol=Math.log,ea=Math.LN2;function So(t){return t>>>=0,t===0?32:31-(Ol(t)/ea|0)|0}var _r=256,vr=262144,na=4194304;function Fi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ia(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?u=Fi(r):(_&=b,_!==0?u=Fi(_):a||(a=b&~t,a!==0&&(u=Fi(a))))):(b=r&~c,b!==0?u=Fi(b):_!==0?u=Fi(_):a||(a=r&~t,a!==0&&(u=Fi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dn(a),u=1<<r;n|=t[r],a&=~u}return n}function af(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zl(){var t=na;return na<<=1,(na&62914560)===0&&(na=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function w(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function K(t,n,a,r,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,P=t.expirationTimes,j=t.hiddenUpdates;for(a=_&~a;0<a;){var nt=31-Dn(a),dt=1<<nt;b[nt]=0,P[nt]=-1;var Y=j[nt];if(Y!==null)for(j[nt]=null,nt=0;nt<Y.length;nt++){var tt=Y[nt];tt!==null&&(tt.lane&=-536870913)}a&=~dt}r!==0&&st(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function st(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ot(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:bt(a),(a&(t.suspendedLanes|n))!==0?0:a}function bt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function zt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Wt(){var t=Rt.p;return t!==0?t:(t=window.event,t===void 0?32:Mv(t.type))}function jt(t,n){var a=Rt.p;try{return Rt.p=t,n()}finally{Rt.p=a}}var $t=Math.random().toString(36).slice(2),Kt="__reactFiber$"+$t,It="__reactProps$"+$t,me="__reactContainer$"+$t,Le="__reactEvents$"+$t,Ve="__reactListeners$"+$t,Un="__reactHandles$"+$t,Ce="__reactResources$"+$t,Yt="__reactMarker$"+$t,jn="__reactLoad$"+$t;function be(t){delete t[Kt],delete t[It],delete t[Ve],delete t[Un]}function cn(t){var n;if(n=t[Kt])return n;for(var a=t.parentNode;a;){if(n=a[me]||a[Kt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=nv(t);t!==null;){if(a=t[Kt])return a;t=nv(t)}return n}t=a,a=t.parentNode}return null}function ti(t){if(t=t[Kt]||t[me]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function mi(t){var n=t[Ce];return n||(n=t[Ce]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function oe(t){t[Yt]=!0}function ei(t){t[jn]=void 0}var Da=new Set,In={};function Nn(t,n){Bn(t,n),Bn(t+"Capture",n)}function Bn(t,n){for(In[t]=n,t=0;t<n.length;t++)Da.add(n[t])}var Pl=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mm={},Em={};function Ix(t){return ie.call(Em,t)?!0:ie.call(Mm,t)?!1:Pl.test(t)?Em[t]=!0:(Mm[t]=!0,!1)}var De=!1;function Tm(){var t=De;return De=!1,t}function Il(t,n,a){if(Ix(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Bl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function bm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Bx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rf(t){if(!t._valueTracker){var n=bm(t)?"checked":"value";t._valueTracker=Bx(t,n,""+t[n])}}function Am(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=bm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Fx=/[\n"\\]/g;function gi(t){return t.replace(Fx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function sf(t,n,a,r,u,c,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?of(t,ni(t.value)):of(t,ni(n)):a!=null?of(t,ni(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function Rm(t,n,a,r,u,c,_,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){rf(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),rf(t)}function of(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function es(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Cm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function wm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ft(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),rf(t)}function ns(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Hx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Hx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Um(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Dm(t,u,r),De=!0)}else for(var c in n)n.hasOwnProperty(c)&&Dm(t,c,n[c])}function lf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Vx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fl(t){return Vx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Hi(){}var uf=null;function cf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var is=null,as=null;function Nm(t){var n=ti(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(sf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[It]||null;if(!u)throw Error(s(90));sf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Am(r)}break t;case"textarea":Cm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&es(t,!!a.multiple,n,!1)}}}var ff=!1;function Lm(t,n,a){if(ff)return t(n,a);ff=!0;try{var r=t(n);return r}finally{if(ff=!1,(is!==null||as!==null)&&(Fu(),is&&(n=is,t=as,as=is=null,Nm(n),t)))for(n=0;n<t.length;n++)Nm(t[n])}}function To(t,n){var a=t.stateNode;if(a===null)return null;var r=a[It]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hf=!1;if(ra)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){hf=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{hf=!1}var Ua=null,df=null,Hl=null;function Om(){if(Hl)return Hl;var t,n=df,a=n.length,r,u="value"in Ua?Ua.value:Ua.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[c-r];r++);return Hl=u.slice(t,1<r?1-r:void 0)}function Gl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Vl(){return!0}function zm(){return!1}function Fn(t){function n(a,r,u,c,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Vl:zm,this.isPropagationStopped=zm,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xl=Fn(Na),Ao=z({},Na,{view:0,detail:0}),Xx=Fn(Ao),pf,mf,Ro,kl=z({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(pf=t.screenX-Ro.screenX,mf=t.screenY-Ro.screenY):mf=pf=0,Ro=t),pf)},movementY:function(t){return"movementY"in t?t.movementY:mf}}),Pm=Fn(kl),kx=z({},kl,{dataTransfer:0}),qx=Fn(kx),Yx=z({},Ao,{relatedTarget:0}),gf=Fn(Yx),Wx=z({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),jx=Fn(Wx),Zx=z({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Kx=Fn(Zx),Qx=z({},Na,{data:0}),Im=Fn(Qx),Jx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$x={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function eS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=tS[t])?!!n[t]:!1}function _f(){return eS}var nS=z({},Ao,{key:function(t){if(t.key){var n=Jx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Gl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$x[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(t){return t.type==="keypress"?Gl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),iS=Fn(nS),aS=z({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bm=Fn(aS),rS=z({},Na,{submitter:0}),sS=Fn(rS),oS=z({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),lS=Fn(oS),uS=z({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),cS=Fn(uS),fS=z({},kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hS=Fn(fS),dS=z({},Na,{newState:0,oldState:0,source:0}),pS=Fn(dS),mS=[9,13,27,32],vf=ra&&"CompositionEvent"in window,Co=null;ra&&"documentMode"in document&&(Co=document.documentMode);var gS=ra&&"TextEvent"in window&&!Co,Fm=ra&&(!vf||Co&&8<Co&&11>=Co),Hm=" ",Gm=!1;function Vm(t,n){switch(t){case"keyup":return mS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rs=!1;function _S(t,n){switch(t){case"compositionend":return Xm(n);case"keypress":return n.which!==32?null:(Gm=!0,Hm);case"textInput":return t=n.data,t===Hm&&Gm?null:t;default:return null}}function vS(t,n){if(rs)return t==="compositionend"||!vf&&Vm(t,n)?(t=Om(),Hl=df=Ua=null,rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Fm&&n.locale!=="ko"?null:n.data;default:return null}}var yS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!yS[t.type]:n==="textarea"}function qm(t,n,a,r){is?as?as.push(r):as=[r]:is=r,n=qu(n,"onChange"),0<n.length&&(a=new Xl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var wo=null,Do=null;function xS(t){N_(t,0)}function ql(t){var n=fn(t);if(Am(n))return t}function Ym(t,n){if(t==="change")return n}var Wm=!1;if(ra){var yf;if(ra){var xf="oninput"in document;if(!xf){var jm=document.createElement("div");jm.setAttribute("oninput","return;"),xf=typeof jm.oninput=="function"}yf=xf}else yf=!1;Wm=yf&&(!document.documentMode||9<document.documentMode)}function Zm(){wo&&(wo.detachEvent("onpropertychange",Km),Do=wo=null)}function Km(t){if(t.propertyName==="value"&&ql(Do)){var n=[];qm(n,Do,t,cf(t)),Lm(xS,n)}}function SS(t,n,a){t==="focusin"?(Zm(),wo=n,Do=a,wo.attachEvent("onpropertychange",Km)):t==="focusout"&&Zm()}function MS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ql(Do)}function ES(t,n){if(t==="click")return ql(n)}function TS(t,n){if(t==="input"||t==="change")return ql(n)}function bS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:bS;function Uo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ie.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function Sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Jm(t,n){var a=Qm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Qm(a)}}function $m(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?$m(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function tg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Sf(t.document)}return n}function Mf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var AS=ra&&"documentMode"in document&&11>=document.documentMode,ss=null,Ef=null,No=null,Tf=!1;function eg(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tf||ss==null||ss!==Sf(r)||(r=ss,"selectionStart"in r&&Mf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Uo(No,r)||(No=r,r=qu(Ef,"onSelect"),0<r.length&&(n=new Xl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ss)))}function yr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var os={animationend:yr("Animation","AnimationEnd"),animationiteration:yr("Animation","AnimationIteration"),animationstart:yr("Animation","AnimationStart"),transitionrun:yr("Transition","TransitionRun"),transitionstart:yr("Transition","TransitionStart"),transitioncancel:yr("Transition","TransitionCancel"),transitionend:yr("Transition","TransitionEnd")},bf={},ng={};ra&&(ng=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function xr(t){if(bf[t])return bf[t];if(!os[t])return t;var n=os[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ng)return bf[t]=n[a];return t}var ig=xr("animationend"),ag=xr("animationiteration"),rg=xr("animationstart"),RS=xr("transitionrun"),CS=xr("transitionstart"),wS=xr("transitioncancel"),sg=xr("transitionend"),og=new Map,Af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Af.push("scrollEnd");function Ri(t,n){og.set(t,n),Nn(n,[t])}var DS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=DS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function lg(t){if(t==null||typeof t=="string")return t;var n=null,a=Rs;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function oa(t,n){return t=lg(t),n=lg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],ls=0,Rf=0;function Wl(){for(var t=ls,n=Rf=ls=0;n<t;){var a=_i[n];_i[n++]=null;var r=_i[n];_i[n++]=null;var u=_i[n];_i[n++]=null;var c=_i[n];if(_i[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}c!==0&&ug(a,u,c)}}function jl(t,n,a,r){_i[ls++]=t,_i[ls++]=n,_i[ls++]=a,_i[ls++]=r,Rf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Cf(t,n,a,r){return jl(t,n,a,r),Zl(t)}function Sr(t,n){return jl(t,null,null,n),Zl(t)}function ug(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Dn(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function Zl(t){if(50<tl)throw tl=0,Bu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var us={};function US(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new US(t,n,a,r)}function wf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function cg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Kl(t,n,a,r,u,c){var _=0;if(r=t,typeof r=="function")wf(r)&&(_=1);else if(typeof r=="string")_=rE(t,a,Xt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Zn(31,a,n,u),t.elementType=Ht,t.lanes=c,t;case F:return Mr(a.children,u,c,n);case it:_=8,u|=24;break;case at:return t=Zn(12,a,n,u|2),t.elementType=at,t.lanes=c,t;case rt:return t=Zn(13,a,n,u),t.elementType=rt,t.lanes=c,t;case J:return t=Zn(19,a,n,u),t.elementType=J,t.lanes=c,t;case ee:case U:return t=u|32,t=Zn(30,a,n,t),t.elementType=U,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:_=10;break t;case ht:_=9;break t;case k:_=11;break t;case yt:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Mr(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function Df(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function fg(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function Uf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var hg=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=hg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:te(n)},hg.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var cs=[],fs=0,Ql=null,Lo=0,yi=[],xi=0,La=null,Gi=1,Vi="";function ua(t,n){cs[fs++]=Lo,cs[fs++]=Ql,Ql=t,Lo=n}function dg(t,n,a){yi[xi++]=Gi,yi[xi++]=Vi,yi[xi++]=La,La=t;var r=Gi;t=Vi;var u=32-Dn(r)-1;r&=~(1<<u),a+=1;var c=32-Dn(n)+u;if(30<c){var _=u-u%5;c=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Gi=1<<32-Dn(n)+u|a<<u|r,Vi=c+t}else Gi=1<<c|a<<u|r,Vi=t}function Jl(t){t.return!==null&&(ua(t,1),dg(t,1,0))}function Nf(t){for(;t===Ql;)Ql=cs[--fs],cs[fs]=null,Lo=cs[--fs],cs[fs]=null;for(;t===La;)La=yi[--xi],yi[xi]=null,Vi=yi[--xi],yi[xi]=null,Gi=yi[--xi],yi[xi]=null}function pg(t,n){yi[xi++]=Gi,yi[xi++]=Vi,yi[xi++]=La,Gi=n.id,Vi=n.overflow,La=t}var _n=null,ke=null,ge=!1,Oa=null,Si=!1,Lf=Error(s(519));function za(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(vi(n,t)),Lf}function mg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Kt]=t,n[It]=r,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Se(nl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),Rm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),wm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||P_(n.textContent,a)?(r.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),r.onScroll!=null&&Se("scroll",n),r.onScrollEnd!=null&&Se("scrollend",n),r.onClick!=null&&(n.onclick=Hi),n=!0):n=!1,n||za(t,!0)}function $l(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:_n=_n.return}}function hs(t){if(t!==_n)return!1;if(!ge)return $l(t),ge=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ud(t.type,t.memoizedProps)),a=!a),a&&ke&&za(t),$l(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ke=ev(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ke=ev(t)}else n===27?(n=ke,Qa(t.type)?(t=vd,vd=null,ke=t):ke=n):ke=_n?Ei(t.stateNode.nextSibling):null;return!0}function Er(){ke=_n=null,ge=!1}function Of(){var t=Oa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Oa=null),t}function Oo(t){Oa===null?Oa=[t]:Oa.push(t)}var zf=ae(null),Tr=null,ca=null;function Pa(t,n,a){pt(zf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=zf.current,Jt(zf)}function tu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Pf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=u;for(var P=0;P<n.length;P++)if(b.context===n[P]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),tu(c.return,a,t),r||(_=null);break t}c=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),tu(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),tu(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function br(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===A.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Is):t=[Is])}u=u.return}return t!==null&&Pf(n,t,a,r),n.flags|=262144,t!==null}function eu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ar(t){Tr=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mn(t){return gg(Tr,t)}function nu(t,n){return Tr===null&&Ar(t),gg(t,n)}function gg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(s(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var NS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},LS=o.unstable_scheduleCallback,OS=o.unstable_NormalPriority,rn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function If(){return{controller:new NS,data:new Map,refCount:0}}function zo(t){t.refCount--,t.refCount===0&&LS(OS,function(){t.controller.abort()})}function _g(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Po=null;function zS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Bf=0,Rr=0,ds=null;function PS(t,n){if(Io===null){var a=Io=[];Bf=0,Rr=td(),ds={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Bf++,n.then(vg,vg),n}function vg(){if(--Bf===0&&(Po=null,Io!==null)){ds!==null&&(ds.status="fulfilled");var t=Io;Io=null,Rr=0,ds=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function IS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var yg=Tt.S;Tt.S=function(t,n){if(f_=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&PS(t,n),Po!==null)for(var a=Us;a!==null;)_g(a,Po),a=a.next;if(a=t.types,a!==null){for(var r=Us;r!==null;)_g(r,a),r=r.next;if(Rr!==0){r=Po,r===null&&(r=Po=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}yg!==null&&yg(t,n)};var Cr=ae(null);function Ff(){var t=Cr.current;return t!==null?t:Xe.pooledCache}function iu(t,n){n===null?pt(Cr,Cr.current):pt(Cr,n.pool)}function xg(){var t=Ff();return t===null?null:{parent:rn._currentValue,pool:t}}var ps=Error(s(460)),Hf=Error(s(474)),au=Error(s(542)),ru={then:function(){}};function Sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Mg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Hi,Hi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Tg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Hi,Hi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Tg(t),t}throw Dr=n,ps}}function wr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Dr=a,ps):a}}var Dr=null;function Eg(){if(Dr===null)throw Error(s(459));var t=Dr;return Dr=null,t}function Tg(t){if(t===ps||t===au)throw Error(s(483))}var ms=null,Bo=0;function su(t){var n=Bo;return Bo+=1,ms===null&&(ms=[]),Mg(ms,t,n)}function Ia(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ou(t,n){throw n.$$typeof===I?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function bg(t){function n(W,H){if(t){var $=W.deletions;$===null?(W.deletions=[H],W.flags|=16):$.push(H)}}function a(W,H){if(!t)return null;for(;H!==null;)n(W,H),H=H.sibling;return null}function r(W){for(var H=new Map;W!==null;)W.key===null?H.set(W.index,W):H.set(W.key,W),W=W.sibling;return H}function u(W,H){return W=la(W,H),W.index=0,W.sibling=null,W}function c(W,H,$){return W.index=$,t?($=W.alternate,$!==null?($=$.index,$<H?(W.flags|=2,H):$):(W.flags|=134217730,H)):(W.flags|=1048576,H)}function _(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function b(W,H,$,ft){return H===null||H.tag!==6?(H=Df($,W.mode,ft),H.return=W,H):(H=u(H,$),H.return=W,H)}function P(W,H,$,ft){var Gt=$.type;return Gt===F?(W=nt(W,H,$.props.children,ft,$.key),Ia(W,$),W):H!==null&&(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&wr(Gt)===H.type)?(H=u(H,$.props),Ia(H,$),H.return=W,H):(H=Kl($.type,$.key,$.props,null,W.mode,ft),Ia(H,$),H.return=W,H)}function j(W,H,$,ft){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=Uf($,W.mode,ft),H.return=W,H):(H=u(H,$.children||[]),H.return=W,H)}function nt(W,H,$,ft,Gt){return H===null||H.tag!==7?(H=Mr($,W.mode,ft,Gt),H.return=W,H):(H=u(H,$),H.return=W,H)}function dt(W,H,$){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Df(""+H,W.mode,$),H.return=W,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return $=Kl(H.type,H.key,H.props,null,W.mode,$),Ia($,H),$.return=W,$;case C:return H=Uf(H,W.mode,$),H.return=W,H;case St:return H=wr(H),dt(W,H,$)}if(Ft(H)||lt(H))return H=Mr(H,W.mode,$,null),H.return=W,H;if(typeof H.then=="function")return dt(W,su(H),$);if(H.$$typeof===ct)return dt(W,nu(W,H),$);ou(W,H)}return null}function Y(W,H,$,ft){var Gt=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Gt!==null?null:b(W,H,""+$,ft);if(typeof $=="object"&&$!==null){switch($.$$typeof){case D:return $.key===Gt?P(W,H,$,ft):null;case C:return $.key===Gt?j(W,H,$,ft):null;case St:return $=wr($),Y(W,H,$,ft)}if(Ft($)||lt($))return Gt!==null?null:nt(W,H,$,ft,null);if(typeof $.then=="function")return Y(W,H,su($),ft);if($.$$typeof===ct)return Y(W,H,nu(W,$),ft);ou(W,$)}return null}function tt(W,H,$,ft,Gt){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return W=W.get($)||null,b(H,W,""+ft,Gt);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case D:return W=W.get(ft.key===null?$:ft.key)||null,P(H,W,ft,Gt);case C:return W=W.get(ft.key===null?$:ft.key)||null,j(H,W,ft,Gt);case St:return ft=wr(ft),tt(W,H,$,ft,Gt)}if(Ft(ft)||lt(ft))return W=W.get($)||null,nt(H,W,ft,Gt,null);if(typeof ft.then=="function")return tt(W,H,$,su(ft),Gt);if(ft.$$typeof===ct)return tt(W,H,$,nu(H,ft),Gt);ou(H,ft)}return null}function Ct(W,H,$,ft){for(var Gt=null,Ee=null,Qt=H,ne=H=0,ln=null;Qt!==null&&ne<$.length;ne++){Qt.index>ne?(ln=Qt,Qt=null):ln=Qt.sibling;var Re=Y(W,Qt,$[ne],ft);if(Re===null){Qt===null&&(Qt=ln);break}t&&Qt&&Re.alternate===null&&n(W,Qt),H=c(Re,H,ne),Ee===null?Gt=Re:Ee.sibling=Re,Ee=Re,Qt=ln}if(ne===$.length)return a(W,Qt),ge&&ua(W,ne),Gt;if(Qt===null){for(;ne<$.length;ne++)Qt=dt(W,$[ne],ft),Qt!==null&&(H=c(Qt,H,ne),Ee===null?Gt=Qt:Ee.sibling=Qt,Ee=Qt);return ge&&ua(W,ne),Gt}for(Qt=r(Qt);ne<$.length;ne++)ln=tt(Qt,W,ne,$[ne],ft),ln!==null&&(t&&(Re=ln.alternate,Re!==null&&Qt.delete(Re.key===null?ne:Re.key)),H=c(ln,H,ne),Ee===null?Gt=ln:Ee.sibling=ln,Ee=ln);return t&&Qt.forEach(function(nr){return n(W,nr)}),ge&&ua(W,ne),Gt}function qt(W,H,$,ft){if($==null)throw Error(s(151));for(var Gt=null,Ee=null,Qt=H,ne=H=0,ln=null,Re=$.next();Qt!==null&&!Re.done;ne++,Re=$.next()){Qt.index>ne?(ln=Qt,Qt=null):ln=Qt.sibling;var nr=Y(W,Qt,Re.value,ft);if(nr===null){Qt===null&&(Qt=ln);break}t&&Qt&&nr.alternate===null&&n(W,Qt),H=c(nr,H,ne),Ee===null?Gt=nr:Ee.sibling=nr,Ee=nr,Qt=ln}if(Re.done)return a(W,Qt),ge&&ua(W,ne),Gt;if(Qt===null){for(;!Re.done;ne++,Re=$.next())Re=dt(W,Re.value,ft),Re!==null&&(H=c(Re,H,ne),Ee===null?Gt=Re:Ee.sibling=Re,Ee=Re);return ge&&ua(W,ne),Gt}for(Qt=r(Qt);!Re.done;ne++,Re=$.next())Re=tt(Qt,W,ne,Re.value,ft),Re!==null&&(t&&(ln=Re.alternate,ln!==null&&Qt.delete(ln.key===null?ne:ln.key)),H=c(Re,H,ne),Ee===null?Gt=Re:Ee.sibling=Re,Ee=Re);return t&&Qt.forEach(function(_E){return n(W,_E)}),ge&&ua(W,ne),Gt}function fe(W,H,$,ft){if(typeof $=="object"&&$!==null&&$.type===F&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case D:t:{for(var Gt=$.key;H!==null;){if(H.key===Gt){if(Gt=$.type,Gt===F){if(H.tag===7){a(W,H.sibling),ft=u(H,$.props.children),Ia(ft,$),ft.return=W,W=ft;break t}}else if(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&wr(Gt)===H.type){a(W,H.sibling),ft=u(H,$.props),Ia(ft,$),ft.return=W,W=ft;break t}a(W,H);break}else n(W,H);H=H.sibling}$.type===F?(ft=Mr($.props.children,W.mode,ft,$.key),Ia(ft,$),ft.return=W,W=ft):(ft=Kl($.type,$.key,$.props,null,W.mode,ft),Ia(ft,$),ft.return=W,W=ft)}return _(W);case C:t:{for(Gt=$.key;H!==null;){if(H.key===Gt)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){a(W,H.sibling),ft=u(H,$.children||[]),ft.return=W,W=ft;break t}else{a(W,H);break}else n(W,H);H=H.sibling}ft=Uf($,W.mode,ft),ft.return=W,W=ft}return _(W);case St:return $=wr($),fe(W,H,$,ft)}if(Ft($))return Ct(W,H,$,ft);if(lt($)){if(Gt=lt($),typeof Gt!="function")throw Error(s(150));return $=Gt.call($),qt(W,H,$,ft)}if(typeof $.then=="function")return fe(W,H,su($),ft);if($.$$typeof===ct)return fe(W,H,nu(W,$),ft);ou(W,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,H!==null&&H.tag===6?(a(W,H.sibling),ft=u(H,$),ft.return=W,W=ft):(a(W,H),ft=Df($,W.mode,ft),ft.return=W,W=ft),_(W)):a(W,H)}return function(W,H,$,ft){try{Bo=0;var Gt=fe(W,H,$,ft);return ms=null,Gt}catch(Qt){if(Qt===ps||Qt===au)throw Qt;var Ee=Zn(29,Qt,null,W.mode);return Ee.lanes=ft,Ee.return=W,Ee}finally{}}}var Ur=bg(!0),Ag=bg(!1),Ba=!1;function Gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ue&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Zl(t),ug(t,null,a),n}return jl(t,r,n,a),Zl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ot(t,a)}}function Xf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var kf=!1;function Ho(){if(kf){var t=ds;if(t!==null)throw t}}function Go(t,n,a,r){kf=!1;var u=t.updateQueue;Ba=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var P=b,j=P.next;P.next=null,_===null?c=j:_.next=j,_=P;var nt=t.alternate;nt!==null&&(nt=nt.updateQueue,b=nt.lastBaseUpdate,b!==_&&(b===null?nt.firstBaseUpdate=j:b.next=j,nt.lastBaseUpdate=P))}if(c!==null){var dt=u.baseState;_=0,nt=j=P=null,b=c;do{var Y=b.lane&-536870913,tt=Y!==b.lane;if(tt?(Me&Y)===Y:(r&Y)===Y){Y!==0&&Y===Rr&&(kf=!0),nt!==null&&(nt=nt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ct=t,qt=b;Y=n;var fe=a;switch(qt.tag){case 1:if(Ct=qt.payload,typeof Ct=="function"){dt=Ct.call(fe,dt,Y);break t}dt=Ct;break t;case 3:Ct.flags=Ct.flags&-65537|128;case 0:if(Ct=qt.payload,Y=typeof Ct=="function"?Ct.call(fe,dt,Y):Ct,Y==null)break t;dt=z({},dt,Y);break t;case 2:Ba=!0}}Y=b.callback,Y!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=u.callbacks,tt===null?u.callbacks=[Y]:tt.push(Y))}else tt={lane:Y,tag:b.tag,payload:b.payload,callback:b.callback,next:null},nt===null?(j=nt=tt,P=dt):nt=nt.next=tt,_|=Y;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,u.lastBaseUpdate=tt,u.shared.pending=null}}while(!0);nt===null&&(P=dt),u.baseState=P,u.firstBaseUpdate=j,u.lastBaseUpdate=nt,c===null&&(u.shared.lanes=0),Wa|=_,t.lanes=_,t.memoizedState=dt}}function Rg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Cg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Rg(a[t],n)}var Ga=ae(null),lu=ae(0);function wg(t,n){t=ga,pt(lu,t),pt(Ga,n),ga=t|n.baseLanes}function qf(){pt(lu,ga),pt(Ga,Ga.current)}function Yf(){ga=lu.current,Jt(Ga),Jt(lu)}var En=ae(null),Ln=null;function Va(t){var n=t.alternate;pt(Tn,Tn.current&1),pt(En,t),Ln===null&&(n===null||Ga.current!==null||n.memoizedState!==null)&&(Ln=t)}function Wf(t){pt(Tn,Tn.current),pt(En,t),Ln===null&&(Ln=t)}function Dg(t){t.tag===22?(pt(Tn,Tn.current),pt(En,t),Ln===null&&(Ln=t)):Xa()}function Xa(){pt(Tn,Tn.current),pt(En,En.current)}function ai(t){Jt(En),Ln===t&&(Ln=null),Jt(Tn)}var Tn=ae(0);function Vo(t,n){pt(En,En.current),pt(Tn,n)}function jf(t){Jt(Tn),Jt(En),Ln===t&&(Ln=null)}function uu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,ce=null,Be=null,sn=null,cu=!1,gs=!1,Nr=!1,fu=0,Xo=0,_s=null,BS=0;function $e(){throw Error(s(321))}function Zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Kf(t,n,a,r,u,c){return ha=c,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?d0:p0,Nr=!1,c=a(r,u),Nr=!1,gs&&(c=Ng(n,a,r,u)),Ug(t),c}function Ug(t){Tt.H=vu;var n=Be!==null&&Be.next!==null;if(ha=0,sn=Be=ce=null,cu=!1,Xo=0,_s=null,n)throw Error(s(300));t===null||on||(t=t.dependencies,t!==null&&eu(t)&&(on=!0))}function Ng(t,n,a,r){ce=t;var u=0;do{if(gs&&(_s=null),Xo=0,gs=!1,25<=u)throw Error(s(301));if(u+=1,sn=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=YS,c=n(a,r)}while(gs);return c}function FS(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(ce.flags|=1024),n}function Qf(){var t=fu!==0;return fu=0,t}function Jf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function $f(t){if(cu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}cu=!1}ha=0,sn=Be=ce=null,gs=!1,Xo=fu=0,_s=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?ce.memoizedState=sn=t:sn=sn.next=t,sn}function en(){if(Be===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var n=sn===null?ce.memoizedState:sn.next;if(n!==null)sn=n,Be=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},sn===null?ce.memoizedState=sn=t:sn=sn.next=t}return sn}function hu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Xo;return Xo+=1,_s===null&&(_s=[]),t=Mg(_s,t,n),n=ce,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?d0:p0),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===q)return;if(t.$$typeof===ct)return Mn(t)}throw Error(s(438,String(t)))}function th(t){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=hu(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=_e;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function pu(t){var n=en();return eh(n,Be,t)}function eh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var b=_=null,P=null,j=n,nt=!1;do{var dt=j.lane&-536870913;if(dt!==j.lane?(Me&dt)===dt:(ha&dt)===dt){var Y=j.revertLane;if(Y===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),dt===Rr&&(nt=!0);else if((ha&Y)===Y){j=j.next,Y===Rr&&(nt=!0);continue}else dt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},P===null?(b=P=dt,_=c):P=P.next=dt,ce.lanes|=Y,Wa|=Y;dt=j.action,Nr&&a(c,dt),c=j.hasEagerState?j.eagerState:a(c,dt)}else Y={lane:dt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},P===null?(b=P=Y,_=c):P=P.next=Y,ce.lanes|=dt,Wa|=dt;j=j.next}while(j!==null&&j!==n);if(P===null?_=c:P.next=b,!ii(c,t.memoizedState)&&(on=!0,nt&&(a=ds,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=P,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function nh(t){var n=en(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);ii(c,n.memoizedState)||(on=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Lg(t,n,a){var r=ce,u=en(),c=ge;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Be||u).memoizedState,a);if(_&&(u.memoizedState=a,on=!0),u=u.queue,rh(Pg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||sn!==null&&(sn.memoizedState.tag&1)!==0,vs(t?9:8,{destroy:void 0},zg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Xe===null)throw Error(s(349));c||(ha&127)!==0||Og(r,n,a)}return a}function Og(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=hu(),ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function zg(t,n,a,r){n.value=a,n.getSnapshot=r,Ig(n)&&Bg(t)}function Pg(t,n,a){return a(function(){Ig(n)&&Bg(t)})}function Ig(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Bg(t){var n=Sr(t,2);n!==null&&$n(n,t,2)}function ih(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Nr){gn(!0);try{a()}finally{gn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function Fg(t,n,a,r){return t.baseState=a,eh(t,Be,typeof r=="function"?r:da)}function HS(t,n,a,r,u){if(_u(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Tt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Hg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Hg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Tt.T,_={};_.types=c!==null?c.types:null,Tt.T=_;try{var b=a(u,r),P=Tt.S;P!==null&&P(_,b),Gg(t,n,b)}catch(j){ah(t,n,j)}finally{c!==null&&_.types!==null&&(c.types=_.types),Tt.T=c}}else try{c=a(u,r),Gg(t,n,c)}catch(j){ah(t,n,j)}}function Gg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Vg(t,n,r)},function(r){return ah(t,n,r)}):Vg(t,n,a)}function Vg(t,n,a){n.status="fulfilled",n.value=a,Xg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Hg(t,a)))}function ah(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Xg(n),n=n.next;while(n!==r)}t.action=null}function Xg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function kg(t,n){return n}function qg(t,n){if(ge){var a=Xe.formState;if(a!==null){t:{var r=ce;if(ge){if(ke){e:{for(var u=ke,c=Si;u.nodeType!==8;){if(!c){u=null;break e}if(u=Ei(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){ke=Ei(u.nextSibling),r=u.data==="F!";break t}}za(r)}r=!1}r&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:kg,lastRenderedState:n},a.queue=r,a=c0.bind(null,ce,r),r.dispatch=a,r=ih(!1),c=ch.bind(null,ce,!1,r.queue),r=Hn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=HS.bind(null,ce,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Yg(t){var n=en();return Wg(n,Be,t)}function Wg(t,n,a){if(n=eh(t,n,kg)[0],t=pu(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ko(n)}catch(_){throw _===ps?au:_}else r=n;n=en();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,vs(9,{destroy:void 0},GS.bind(null,u,a),null)),[r,c,t]}function GS(t,n){t.action=n}function jg(t){var n=en(),a=Be;if(a!==null)return Wg(n,a,t);en(),n=n.memoizedState,a=en();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function vs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ce.updateQueue,n===null&&(n=hu(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Zg(){return en().memoizedState}function mu(t,n,a,r){var u=Hn();ce.flags|=t,u.memoizedState=vs(1|n,{destroy:void 0},a,r===void 0?null:r)}function gu(t,n,a,r){var u=en();r=r===void 0?null:r;var c=u.memoizedState.inst;Be!==null&&r!==null&&Zf(r,Be.memoizedState.deps)?u.memoizedState=vs(n,c,a,r):(ce.flags|=t,u.memoizedState=vs(1|n,c,a,r))}function Kg(t,n){mu(8390656,8,t,n)}function rh(t,n){gu(2048,8,t,n)}function VS(t){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=hu(),ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Qg(t){var n=en().memoizedState;return VS({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Jg(t,n){return gu(4,2,t,n)}function $g(t,n){return gu(4,4,t,n)}function t0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function e0(t,n,a){a=a!=null?a.concat([t]):null,gu(4,4,t0.bind(null,n,t),a)}function sh(){}function n0(t,n){var a=en();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Zf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function i0(t,n){var a=en();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Zf(n,r[1]))return r[0];if(r=t(),Nr){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r}function oh(t,n,a){return a===void 0||(ha&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=d_(),ce.lanes|=t,Wa|=t,a)}function a0(t,n,a,r){return ii(a,n)?a:Ga.current!==null?(t=oh(t,a,r),ii(t,n)||(on=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(Me&261930)===0?(on=!0,t.memoizedState=a):(t=d_(),ce.lanes|=t,Wa|=t,n)}function r0(t,n,a,r,u){var c=Rt.p;Rt.p=c!==0&&8>c?c:8;var _=Tt.T,b={};b.types=_!==null?_.types:null,Tt.T=b,ch(t,!1,n,a);try{var P=u(),j=Tt.S;if(j!==null&&j(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var nt=IS(P,r);qo(t,n,nt,li(t))}else qo(t,n,r,li(t))}catch(dt){qo(t,n,{then:function(){},status:"rejected",reason:dt},li())}finally{Rt.p=c,_!==null&&b.types!==null&&(_.types=b.types),Tt.T=_}}function XS(){}function lh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=s0(t).queue;r0(t,u,n,Ae,a===null?XS:function(){return o0(t),a(r)})}function s0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Ae,baseState:Ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:Ae},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function o0(t){var n=s0(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},li())}function uh(){return Mn(Is)}function l0(){return en().memoizedState}function u0(){return en().memoizedState}function kS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Fa(a);var r=Ha(n,t,a);r!==null&&($n(r,n,a),Fo(r,n,a)),n={cache:If()},t.payload=n;return}n=n.return}}function qS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},_u(t)?f0(n,a):(a=Cf(t,n,a,r),a!==null&&($n(a,t,r),h0(a,n,r)))}function c0(t,n,a){var r=li();qo(t,n,a,r)}function qo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(_u(t))f0(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,b=c(_,a);if(u.hasEagerState=!0,u.eagerState=b,ii(b,_))return jl(t,n,u,0),Xe===null&&Wl(),!1}catch{}finally{}if(a=Cf(t,n,u,r),a!==null)return $n(a,t,r),h0(a,n,r),!0}return!1}function ch(t,n,a,r){if(r={lane:2,revertLane:td(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},_u(t)){if(n)throw Error(s(479))}else n=Cf(t,a,r,2),n!==null&&$n(n,t,2)}function _u(t){var n=t.alternate;return t===ce||n!==null&&n===ce}function f0(t,n){gs=cu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function h0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ot(t,a)}}var vu={readContext:Mn,use:du,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},d0={readContext:Mn,use:du,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:Mn,useEffect:Kg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,mu(4194308,4,t0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return mu(4194308,4,t,n)},useInsertionEffect:function(t,n){mu(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var r=t();if(Nr){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Hn();if(a!==void 0){var u=a(n);if(Nr){gn(!0);try{a(n)}finally{gn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=qS.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=ih(t);var n=t.queue,a=c0.bind(null,ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:sh,useDeferredValue:function(t,n){var a=Hn();return oh(a,t,n)},useTransition:function(){var t=ih(!1);return t=r0.bind(null,ce,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ce,u=Hn();if(ge){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xe===null)throw Error(s(349));(Me&127)!==0||Og(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Kg(Pg.bind(null,r,c,t),[t]),r.flags|=2048,vs(9,{destroy:void 0},zg.bind(null,r,c,a,n),null),a},useId:function(){var t=Hn(),n=Xe.identifierPrefix;if(ge){var a=Vi,r=Gi;a=(r&~(1<<32-Dn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=fu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=BS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:uh,useFormState:qg,useActionState:qg,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ch.bind(null,ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:th,useCacheRefresh:function(){return Hn().memoizedState=kS.bind(null,ce)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Ue&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},p0={readContext:Mn,use:du,useCallback:n0,useContext:Mn,useEffect:rh,useImperativeHandle:e0,useInsertionEffect:Jg,useLayoutEffect:$g,useMemo:i0,useReducer:pu,useRef:Zg,useState:function(){return pu(da)},useDebugValue:sh,useDeferredValue:function(t,n){var a=en();return a0(a,Be.memoizedState,t,n)},useTransition:function(){var t=pu(da)[0],n=en().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Lg,useId:l0,useHostTransitionStatus:uh,useFormState:Yg,useActionState:Yg,useOptimistic:function(t,n){var a=en();return Fg(a,Be,t,n)},useMemoCache:th,useCacheRefresh:u0,useEffectEvent:Qg},YS={readContext:Mn,use:du,useCallback:n0,useContext:Mn,useEffect:rh,useImperativeHandle:e0,useInsertionEffect:Jg,useLayoutEffect:$g,useMemo:i0,useReducer:nh,useRef:Zg,useState:function(){return nh(da)},useDebugValue:sh,useDeferredValue:function(t,n){var a=en();return Be===null?oh(a,t,n):a0(a,Be.memoizedState,t,n)},useTransition:function(){var t=nh(da)[0],n=en().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Lg,useId:l0,useHostTransitionStatus:uh,useFormState:jg,useActionState:jg,useOptimistic:function(t,n){var a=en();return Be!==null?Fg(a,Be,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:th,useCacheRefresh:u0,useEffectEvent:Qg};function fh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var hh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),u=Fa(r);u.payload=n,a!=null&&(u.callback=a),n=Ha(t,u,r),n!==null&&($n(n,t,r),Fo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),u=Fa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ha(t,u,r),n!==null&&($n(n,t,r),Fo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Fa(a);r.tag=2,n!=null&&(r.callback=n),n=Ha(t,r,a),n!==null&&($n(n,t,a),Fo(n,t,a))}};function m0(t,n,a,r,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,r)||!Uo(u,c):!0}function g0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&hh.enqueueReplaceState(n,n.state,null)}function Lr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function _0(t){Yl(t)}function v0(t){console.error(t)}function y0(t){Yl(t)}function yu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function x0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function dh(t,n,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){yu(t,n)},a}function S0(t){return t=Fa(t),t.tag=3,t}function M0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){x0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){x0(n,a,r),typeof u!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function WS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&br(n,a,u,!0),a=En.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Ln===null?Hu():a.alternate===null&&tn===0&&(tn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===ru?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Qh(t,r,u)),!1;case 22:return a.flags|=65536,r===ru?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Qh(t,r,u)),!1}throw Error(s(435,a.tag))}return Qh(t,r,u),Hu(),!1}if(ge)return n=En.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Lf&&(t=Error(s(422),{cause:r}),Oo(vi(t,a)))):(r!==Lf&&(n=Error(s(423),{cause:r}),Oo(vi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=vi(r,a),u=dh(t.stateNode,r,u),Xf(t,u),tn!==4&&(tn=2)),!1;var c=Error(s(520),{cause:r});if(c=vi(c,a),$o===null?$o=[c]:$o.push(c),tn!==4&&(tn=2),n===null)return!0;r=vi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=dh(a.stateNode,r,t),Xf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ja===null||!ja.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=S0(u),M0(u,t,a,r),Xf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ph=Error(s(461)),on=!1;function hn(t,n,a,r){n.child=t===null?Ag(n,null,a,r):Ur(n,t.child,a,r)}function E0(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Ar(n),r=Kf(t,n,a,_,c,u),b=Qf(),t!==null&&!on?(Jf(t,n,u),pa(t,n,u)):(ge&&b&&Jl(n),n.flags|=1,hn(t,n,r,u),n.child)}function T0(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!wf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,b0(t,n,c,r,u)):(t=Kl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Mh(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(_,r)&&t.ref===n.ref)return pa(t,n,u)}return n.flags|=1,t=la(c,r),t.ref=n.ref,t.return=n,n.child=t}function b0(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Uo(c,r)&&t.ref===n.ref)if(on=!1,n.pendingProps=r=c,Mh(t,u))(t.flags&131072)!==0&&(on=!0);else return n.lanes=t.lanes,pa(t,n,u)}return mh(t,n,a,r,u)}function A0(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return R0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&iu(n,c!==null?c.cachePool:null),c!==null?wg(n,c):qf(),Dg(n);else return r=n.lanes=536870912,R0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(iu(n,c.cachePool),wg(n,c),Xa(),n.memoizedState=null):(t!==null&&iu(n,null),qf(),Xa());return hn(t,n,u,a),n.child}function Yo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function R0(t,n,a,r,u){var c=Ff();return c=c===null?null:{parent:rn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&iu(n,null),qf(),Dg(n),t!==null&&br(t,n,r,!0),n.childLanes=u,null}function xu(t,n){return n=Su({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function C0(t,n,a){return Ur(n,t.child,null,a),t=xu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function jS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ge){if(r.mode==="hidden")return t=xu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yo(null,t);if(Wf(n),(t=ke)?(t=tv(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},a=fg(t),a.return=n,n.child=a,_n=n,ke=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return xu(n,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Wf(n),u)if(n.flags&256)n.flags&=-257,n=C0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(on||br(t,n,a,!1),u=(a&t.childLanes)!==0,on||u){if(Ga.current===null){if(r=Xe,r!==null&&(_=Q(r,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,Sr(t,_),$n(r,t,_),ph;Hu()}n=C0(t,n,a)}else t=c.treeContext,ke=Ei(_.nextSibling),_n=n,ge=!0,Oa=null,Si=!1,t!==null&&pg(n,t),n=xu(n,r),n.flags|=134221824;return n}return t=la(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function ys(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function mh(t,n,a,r,u){return Ar(n),a=Kf(t,n,a,r,void 0,u),r=Qf(),t!==null&&!on?(Jf(t,n,u),pa(t,n,u)):(ge&&r&&Jl(n),n.flags|=1,hn(t,n,a,u),n.child)}function w0(t,n,a,r,u,c){return Ar(n),n.updateQueue=null,a=Ng(n,r,a,u),Ug(t),r=Qf(),t!==null&&!on?(Jf(t,n,c),pa(t,n,c)):(ge&&r&&Jl(n),n.flags|=1,hn(t,n,a,c),n.child)}function D0(t,n,a,r,u){if(Ar(n),n.stateNode===null){var c=us,_=a.contextType;typeof _=="object"&&_!==null&&(c=Mn(_)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=hh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Gf(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?Mn(_):us,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(fh(n,a,_,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&hh.enqueueReplaceState(c,c.state,null),Go(n,r,c,u),Ho(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,P=Lr(a,b);c.props=P;var j=c.context,nt=a.contextType;_=us,typeof nt=="object"&&nt!==null&&(_=Mn(nt));var dt=a.getDerivedStateFromProps;nt=typeof dt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,nt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||j!==_)&&g0(n,c,r,_),Ba=!1;var Y=n.memoizedState;c.state=Y,Go(n,r,c,u),Ho(),j=n.memoizedState,b||Y!==j||Ba?(typeof dt=="function"&&(fh(n,a,dt,r),j=n.memoizedState),(P=Ba||m0(n,a,P,r,Y,j,_))?(nt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),c.props=r,c.state=j,c.context=_,r=P):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Vf(t,n),_=n.memoizedProps,nt=Lr(a,_),c.props=nt,dt=n.pendingProps,Y=c.context,j=a.contextType,P=us,typeof j=="object"&&j!==null&&(P=Mn(j)),b=a.getDerivedStateFromProps,(j=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==dt||Y!==P)&&g0(n,c,r,P),Ba=!1,Y=n.memoizedState,c.state=Y,Go(n,r,c,u),Ho();var tt=n.memoizedState;_!==dt||Y!==tt||Ba||t!==null&&t.dependencies!==null&&eu(t.dependencies)?(typeof b=="function"&&(fh(n,a,b,r),tt=n.memoizedState),(nt=Ba||m0(n,a,nt,r,Y,tt,P)||t!==null&&t.dependencies!==null&&eu(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,tt,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,tt,P)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=tt),c.props=r,c.state=tt,c.context=P,r=nt):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,ys(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Ur(n,t.child,null,u),n.child=Ur(n,null,a,u)):hn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=pa(t,n,u),t}function U0(t,n,a,r){return Er(),n.flags|=256,hn(t,n,a,r),n.child}var gh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(t){return{baseLanes:t,cachePool:xg()}}function vh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function N0(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Tn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ge){if(u?Va(n):Xa(),(t=ke)?(t=tv(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},a=fg(t),a.return=n,n.child=a,_n=n,ke=null)):t=null,t===null)throw za(n);return _d(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Xa(),u=n.mode,c=Su({mode:"hidden",children:c},u),r=Mr(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=_h(a),r.childLanes=vh(t,_,a),n.memoizedState=gh,Yo(null,r)):(Va(n),yh(n,c))}var b=t.memoizedState;if(b!==null){var P=b.dehydrated;if(P!==null)return ZS(t,n,c,_,r,P,b,a)}return u?(Xa(),u=r.fallback,c=n.mode,b=t.child,P=b.sibling,r=la(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,P!==null?u=la(P,u):(u=Mr(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Yo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=_h(a):(c=u.cachePool,c!==null?(b=rn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=xg(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=vh(t,_,a),n.memoizedState=gh,Yo(t.child,r)):(Va(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function yh(t,n){return n=Su({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Su(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function Mu(t,n,a){return Ur(n,t.child,null,a),t=yh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ZS(t,n,a,r,u,c,_,b){if(a)return n.flags&256?(Va(n),n.flags&=-257,Mu(t,n,b)):n.memoizedState!==null?(Xa(),n.child=t.child,n.flags|=128,null):(Xa(),c=u.fallback,_=n.mode,u=Su({mode:"visible",children:u.children},_),c=Mr(c,_,b,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Ur(n,t.child,null,b),u=n.child,u.memoizedState=_h(b),u.childLanes=vh(t,r,b),n.memoizedState=gh,Yo(null,u));if(Va(n),_d(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Oo({value:u,source:null,stack:null})),Mu(t,n,b)}if(on||br(t,n,b,!1),r=(b&t.childLanes)!==0,on||r){if(Ga.current!==null)return Mu(t,n,b);if(r=Xe,r!==null&&(u=Q(r,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,Sr(t,u),$n(r,t,u),ph;return gd(c)||Hu(),Mu(t,n,b)}return gd(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,ke=Ei(c.nextSibling),_n=n,ge=!0,Oa=null,Si=!1,t!==null&&pg(n,t),n=yh(n,u.children),n.flags|=134221824,n)}function L0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),tu(t.return,n,a)}function O0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&uu(a)===null&&(n=t),t=t.sibling}return n}function Eu(t,n,a,r,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function xh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Sh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var _=Tn.current;if(n.flags&128)return Vo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Vo(n,_),u==="backwards"&&t!==null?(xh(t),hn(t,n,r,a),xh(t)):hn(t,n,r,a),r=ge?Lo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&L0(t,a,n);else if(t.tag===19)L0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=O0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,xh(n)),Eu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&uu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Eu(n,!0,a,null,c,r);break;case"together":Eu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=O0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Eu(n,!1,u,a,c,r)}return n.child}function z0(t,n,a){var r=n.pendingProps;return Pa(n,n.type,r.value),hn(t,n,r.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(br(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Mh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&eu(t)))}function KS(t,n,a){switch(n.tag){case 3:et(n,n.stateNode.containerInfo),Pa(n,rn,t.memoizedState.cache),Er();break;case 27:case 5:xt(n);break;case 4:et(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Wf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Va(n),n.flags|=128,null;r=br(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?N0(t,n,a):(Va(n),t=pa(t,n,a),t!==null?t.sibling:null)}Va(n);break;case 19:if(n.flags&128)return Sh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(br(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Sh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Vo(n,Tn.current),r)break;return null;case 22:return n.lanes=0,A0(t,n,a,n.pendingProps);case 24:Pa(n,rn,t.memoizedState.cache)}return pa(t,n,a)}function P0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)on=!0;else{if(!Mh(t,a)&&(n.flags&128)===0)return on=!1,KS(t,n,a);on=(t.flags&131072)!==0}else on=!1,ge&&(n.flags&1048576)!==0&&dg(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=wr(n.elementType),n.type=t,typeof t=="function")wf(t)?(r=Lr(t,r),n.tag=1,n=D0(null,n,t,r,a)):(n.tag=0,n=mh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===k){n.tag=11,n=E0(null,n,t,r,a);break t}else if(u===yt){n.tag=14,n=T0(null,n,t,r,a);break t}else if(u===ct){n.tag=10,n.type=t,n=z0(null,n,a);break t}}throw n=wt(t)||t,Error(s(306,n,""))}}return n;case 0:return mh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Lr(r,n.pendingProps),D0(t,n,r,u,a);case 3:t:{if(et(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Vf(t,n),Go(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Pa(n,rn,r),r!==c.cache&&Pf(n,[rn],a,!0),Ho(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=U0(t,n,r,a);break t}else if(r!==u){u=vi(Error(s(424)),n),Oo(u),n=U0(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(ke=Ei(t.firstChild),_n=n,ge=!0,Oa=null,Si=!0,a=Ag(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Er(),r===u){n=pa(t,n,a);break t}hn(t,n,r,a)}n=n.child}return n;case 26:return ys(t,n),t===null?(a=ov(n.type,null,n.pendingProps,null))?n.memoizedState=a:ge||(n.stateNode=H_(n.type,n.pendingProps,O.current,n)):n.memoizedState=ov(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&ge&&(r=n.stateNode=iv(n.type,n.pendingProps,O.current),_n=n,Si=!0,u=ke,Qa(n.type)?(vd=u,ke=Ei(r.firstChild)):ke=u),hn(t,n,n.pendingProps.children,a),ys(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ge&&((u=r=ke)&&(r=kM(r,n.type,n.pendingProps,Si),r!==null?(n.stateNode=r,_n=n,ke=Ei(r.firstChild),Si=!1,u=!0):u=!1),u||za(n)),xt(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,ud(u,c)?r=null:_!==null&&ud(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Kf(t,n,FS,null,null,a),Is._currentValue=u),ys(t,n),hn(t,n,r,a),n.child;case 6:return t===null&&ge&&((t=a=ke)&&(a=qM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,_n=n,ke=null,t=!0):t=!1),t||za(n)),null;case 13:return N0(t,n,a);case 4:return et(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ur(n,null,r,a):hn(t,n,r,a),n.child;case 11:return E0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,ys(t,n),hn(t,n,r,a),n.child;case 8:return hn(t,n,n.pendingProps.children,a),n.child;case 12:return hn(t,n,n.pendingProps.children,a),n.child;case 10:return z0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ar(n),u=Mn(u),r=r(u),n.flags|=1,hn(t,n,r,a),n.child;case 14:return T0(t,n,n.type,n.pendingProps,a);case 15:return b0(t,n,n.type,n.pendingProps,a);case 19:return Sh(t,n,a);case 31:return jS(t,n,a);case 22:return A0(t,n,a,n.pendingProps);case 24:return Ar(n),r=Mn(rn),t===null?(u=Ff(),u===null&&(u=Xe,c=If(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Gf(n),Pa(n,rn,u)):((t.lanes&a)!==0&&(Vf(t,n),Go(n,null,null,a),Ho()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Pa(n,rn,r)):(r=c.cache,Pa(n,rn,r),r!==u.cache&&Pf(n,[rn],a,!0))),hn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ge&&Jl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:ys(t,n),hn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ma(t){t.flags|=4}function Eh(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?fv(n,r):fv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(__())t.flags|=8192;else throw Dr=ru,Hf}else t.flags&=-16777217}function I0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!hv(n))if(__())t.flags|=8192;else throw Dr=ru,Hf}function Tu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?zl():536870912,t.lanes|=n,Ts|=n)}function Wo(t,n){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function QS(t,n,a){var r=n.pendingProps;switch(Nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),fa(rn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hs(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Of())),qe(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(ma(n),c!==null?(qe(n),I0(n,c)):(qe(n),Eh(n,u,null,r,a))):c?c!==t.memoizedState?(ma(n),qe(n),I0(n,c)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ma(n),qe(n),Eh(n,u,t,r,a)),null;case 27:if(gt(n),a=O.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}t=Xt.current,hs(n)?mg(n):(t=iv(u,r,a),n.stateNode=t,ma(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}if(c=Xt.current,hs(n))mg(n);else{var _=al(O.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}c[Kt]=n,c[It]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(An(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ma(n)}}return qe(n),n.subtreeFlags&=-33554433,Eh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=O.current,hs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=_n,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Kt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||P_(t.nodeValue,a)),t||za(n,!0)}else t=al(t).createTextNode(r),t[Kt]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=hs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Kt]=n}else Er(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=Of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=hs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Kt]=n}else Er(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),u=!1}else u=Of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Tu(n,n.updateQueue),qe(n),null);case 4:return _t(),t===null&&ad(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return fa(n.type),qe(n),null;case 19:if(jf(n),r=n.memoizedState,r===null)return qe(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)Wo(r,!1);else{if(tn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=uu(t),c!==null){for(n.flags|=128,Wo(r,!1),t=c.updateQueue,n.updateQueue=t,Tu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)cg(a,t),a=a.sibling;return Vo(n,Tn.current&1|2),ge&&ua(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>Pu&&(n.flags|=128,u=!0,Wo(r,!1),n.lanes=4194304)}else{if(!u)if(t=uu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Tu(n,t),Wo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ge)return qe(n),null}else 2*X()-r.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,u=!0,Wo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,c=Tn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ge?Vo(n,c):(a=c,pt(En,n),pt(Tn,a),Ln===null&&(Ln=n)),ge&&ua(n,r.treeForkCount),t}return qe(n),null;case 22:case 23:return ai(n),Yf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&Tu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Jt(Cr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(rn),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(s(156,n.tag))}function JS(t,n){switch(Nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(rn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Er()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Er()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return jf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return fa(n.type),null;case 22:case 23:return ai(n),Yf(),t!==null&&Jt(Cr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(rn),null;case 25:return null;default:return null}}function B0(t,n){switch(Nf(n),n.tag){case 3:fa(rn),_t();break;case 26:case 27:case 5:gt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:jf(n);break;case 10:fa(n.type);break;case 22:case 23:ai(n),Yf(),t!==null&&Jt(Cr);break;case 24:fa(rn)}}function jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,_=a.inst;r=c(),_.destroy=r}a=a.next}while(a!==u)}}catch(b){ze(n,n.return,b)}}function ka(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var P=a,j=b;try{j()}catch(nt){ze(u,P,nt)}}}r=r.next}while(r!==c)}}catch(nt){ze(n,n.return,nt)}}function F0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Cg(n,a)}catch(r){ze(t,t.return,r)}}}function H0(t,n,a){a.props=Lr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ze(t,n,r)}}function Xi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=W_(c)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);m(t.child,!1,VM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){ze(t,n,b)}}function bn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function bu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)$_(t.stateNode,n[a])}function G0(t){for(var n=t.return;n!==null&&(bh(n)&&$_(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(bh(n)&&XM(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Th(t){return t.tag===5||t.tag===3||t.tag===27}function bh(t){return t&&t.tag===7&&t.stateNode!==null}function Ah(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function Rh(t,n,a){try{var r=t.stateNode;TM(r,t.type,a,n),r[It]=n}catch(u){ze(t,t.return,u)}}function V0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function Ch(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||V0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Hi)),bu(t,r),De=!0;else if(u!==4&&(u===27&&(bu(t,r),r=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(wh(t,n,a,r),t=t.sibling;t!==null;)wh(t,n,a,r),t=t.sibling}function Au(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),bu(t,r),De=!0;else if(u!==4&&(u===27&&(bu(t,r),r=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Au(t,n,a,r),t=t.sibling;t!==null;)Au(t,n,a,r),t=t.sibling}function X0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);An(n,r,a),n[Kt]=t,n[It]=a}catch(c){ze(t,t.return,c)}}var Ru=!1,ri=null;function k0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ru=!0)}var ki=null;function q0(){var t=ki;return ki=null,t}var Kn=0;function xs(t,n,a,r,u){return Kn=0,Y0(t.child,n,a,r,u)}function Y0(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=hd(_);r.push(b),b.view&&(c=!0)}else c||hd(_).view&&(c=!0);Ru=!0,q_(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Y0(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function qi(t,n){for(;t!==null;)t.tag===5?Y_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||qi(t.child,n)),t=t.sibling}function Cu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Cu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(xs(t,a,n,null,!1)||qi(t.child,!1))}t=t.sibling}}function Dh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=sa(r,a),c=oa(r.default,a.paired?r.share:r.enter);c!=="none"?xs(t,u,c,null,!1)?(Cu(t),a.paired||n||Cs(t,r.onEnter)):qi(t.child,!1):Cu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Dh(t,n),t=t.sibling;else Cu(t)}function Uh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=oa(a.default,a.share);if(c!=="none"&&(xs(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Cs(t,a.onShare)):qi(t.child,!1)),n.delete(r),n.size===0)break}}}Uh(t)}t=t.sibling}}}function Nh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=ri!==null?ri.get(a):void 0,u=oa(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(xs(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ri.delete(a),Cs(t,n.onShare)):Cs(t,n.onExit):qi(t.child,!1)),ri!==null&&Uh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nh(t),t=t.sibling;else ri!==null&&Uh(t)}function W0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&xs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&W0(t);t=t.sibling}}function Lh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,qi(t.child,!1))}Lh(t)}t=t.sibling}}function wu(t){if(t.tag===30)t.stateNode.paired=null,qi(t.child,!1),Lh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wu(t),t=t.sibling;else Lh(t)}function j0(t){for(t=t.child;t!==null;)t.tag===30?qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&j0(t),t=t.sibling}function Oh(t,n,a,r,u,c,_){for(var b=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(c!==null&&Kn<c.length){var j=c[Kn],nt=hd(P);(j.view||nt.view)&&(b=!0);var dt;if(dt=(t.flags&4)===0)if(nt.clip)dt=!0;else{dt=j.rect;var Y=nt.rect;dt=dt.y!==Y.y||dt.x!==Y.x||dt.height!==Y.height||dt.width!==Y.width}dt&&(t.flags|=4),nt.abs?nt=!j.abs:(j=j.rect,nt=nt.rect,nt=j.height!==nt.height||j.width!==nt.width),nt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&q_(P,Kn===0?a:a+"_"+Kn,u),b&&(t.flags&4)!==0||(ki===null&&(ki=[]),ki.push(P,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Oh(t,n.child,a,r,u,c,_)&&(b=!0));n=n.sibling}return b}function Z0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=sa(a,r),c=oa(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Kn=0,u=Oh(r,b,u,u,c,_,!1),(t.flags&4)!==0&&u&&Cs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Z0(t);t=t.sibling}}var vn=!1,Ne=!1,Yi=!1,zh=!1,K0=typeof WeakSet=="function"?WeakSet:Set,yn=null,Wi=!1,Ko=!1,Du=!1,Ph=!1;function $S(t,n,a){if(t=t.containerInfo,od=Bs,t=tg(t),Mf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,P=-1,j=-1,nt=0,dt=0,Y=t,tt=null;e:for(;;){for(var Ct;Y!==r||c!==0&&Y.nodeType!==3||(P=b+c),Y!==_||u!==0&&Y.nodeType!==3||(j=b+u),Y.nodeType===3&&(b+=Y.nodeValue.length),(Ct=Y.firstChild)!==null;)tt=Y,Y=Ct;for(;;){if(Y===t)break e;if(tt===r&&++nt===c&&(P=b),tt===_&&++dt===u&&(j=b),(Ct=Y.nextSibling)!==null)break;Y=tt,tt=Y.parentNode}Y=Ct}r=P===-1||j===-1?null:{start:P,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(ld={focusedElem:t,selectionRange:r},Bs=!1,a=(a&335544064)===a,yn=n,n=a?9270:1024;yn!==null;){if(t=yn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Nh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&k0(t),Uu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Nh(r),Uu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&k0(t),Uu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,yn=r):(a&&W0(t),Uu(a))}}ri=null}function Uu(t){for(;yn!==null;){var n=yn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var _=Lr(n.type,u);a=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){ze(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)md(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":md(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=oa(u.default,u.update),u!=="none"&&xs(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,yn=r;break}yn=n.return}}function Q0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ji(t,a),r&4&&jo(5,a);break;case 1:if(ji(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(a,a.return,_)}else{var u=Lr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(a,a.return,_)}}r&64&&F0(a),r&512&&Xi(a,a.return);break;case 3:if(ji(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Cg(t,n)}catch(_){ze(a,a.return,_)}}break;case 27:n===null&&r&4&&X0(a);case 26:case 5:ji(t,a),n===null&&r&4&&Ah(a),r&512&&Xi(a,a.return);break;case 12:ji(t,a);break;case 31:ji(t,a),r&4&&e_(t,a);break;case 13:ji(t,a),r&4&&n_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=fM.bind(null,a),YM(t,a))));break;case 22:if(r=a.memoizedState!==null||vn,!r){var c=n!==null&&n.memoizedState!==null||Ne;n=vn,u=Ne,vn=r,(Ne=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Di(t,a,r)):ji(t,a),vn=n,Ne=u}break;case 30:ji(t,a),r&512&&Xi(a,a.return);break;case 7:r&512&&Xi(a,a.return);default:ji(t,a)}}function Ih(t,n){for(t=t.child;t!==null;)J0(t,n),t=t.sibling}function J0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(P){ze(t,t.return,P)}Bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(P){ze(t,t.return,P)}break;case 18:try{var b=t.stateNode;n?k_(b,!0):k_(t.stateNode,!1)}catch(P){ze(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&Ih(t,n);break;default:Ih(t,n)}}function Bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:J0(a,r);break t;case 22:a.memoizedState===null&&Bh(a,r);break t;default:Bh(a,r)}}t=t.sibling}}function $0(t){var n=t.alternate;n!==null&&(t.alternate=null,$0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&be(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,Qn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)t_(t,n,a),a=a.sibling}function t_(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Te,a)}catch{}switch(a.tag){case 26:Ne||bn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ne&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ne||bn(a,n),Zo(a);var r=Ke,u=Qn;Qa(a.type)&&(Ke=a.stateNode,Qn=!1),Ci(t,n,a),av(a.stateNode,a.type,a.memoizedProps),Ke=r,Qn=u;break;case 5:Ne||bn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=Ke,u=Qn,Ke=null,Ci(t,n,a),Ke=r,Qn=u,Ke!==null)if(Qn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(a.stateNode),De=!0}catch(c){ze(a,n,c)}else try{Ke.removeChild(a.stateNode),De=!0}catch(c){ze(a,n,c)}break;case 18:Ke!==null&&(Qn?(t=Ke,X_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fs(t)):X_(Ke,a.stateNode));break;case 4:r=Ke,u=Qn,Ke=a.stateNode.containerInfo,Qn=!0,Ci(t,n,a),Ke=r,Qn=u;break;case 0:case 11:case 14:case 15:ka(2,a,n),Ne||ka(4,a,n),Ci(t,n,a);break;case 1:Ne||(bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&H0(a,n,r)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Ne=(r=Ne)||a.memoizedState!==null,Ci(t,n,a),Ne=r;break;case 30:bn(a,n),Ci(t,n,a);break;case 7:Ne||bn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function e_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fs(t)}catch(a){ze(n,n.return,a)}}}function n_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fs(t)}catch(a){ze(n,n.return,a)}}function tM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new K0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new K0),n;default:throw Error(s(435,t.tag))}}function Nu(t,n){var a=tM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=hM.bind(null,t,r);r.then(u,u)}})}function Gn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],_=t,b=n,P=b;t:for(;P!==null;){switch(P.tag){case 27:if(Qa(P.type)){Ke=P.stateNode,Qn=!1;break t}break;case 5:Ke=P.stateNode,Qn=!1;break t;case 3:case 4:Ke=P.stateNode.containerInfo,Qn=!0;break t}P=P.return}if(Ke===null)throw Error(s(160));t_(_,b,c),Ke=null,Qn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)i_(n,t,a),n=n.sibling}var wi=null;function i_(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}Gn(n,t,a),Vn(t),u&4&&(ka(3,t,t.return),jo(3,t),ka(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),u&512&&(Ne||r===null||bn(r,r.return)),u&64&&vn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=wi,Gn(n,t,a),Vn(t),u&512&&(Ne||r===null||bn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(vn)t.stateNode=H_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Yt]||r[Kt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),An(r,n,a),r[Kt]=t,oe(r),n=r;break t;case"link":if(c=cv("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}r=u.createElement(n),An(r,n,a),u.head.appendChild(r);break;case"meta":if(c=cv("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}r=u.createElement(n),An(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Kt]=t,oe(r),n=r}t.stateNode=n}else vn||Md(c,t.type,t.stateNode);else t.stateNode=uv(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ne||n.parentNode.removeChild(n)):u.count--,a===null?vn||Md(c,t.type,t.stateNode):uv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Rh(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),u&512&&(Ne||r===null||bn(r,r.return)),r!==null&&u&4&&Rh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Yi,Yi=!1,Gn(n,t,a),Yi=c,Vn(t),u&512&&(Ne||r===null||bn(r,r.return)),t.flags&32){n=t.stateNode;try{ns(n,""),De=!0}catch(nt){ze(t,t.return,nt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Rh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(zh=!0);break;case 6:if(Gn(n,t,a),Vn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(nt){ze(t,t.return,nt)}}break;case 3:if(De=!1,Wu=null,c=wi,wi=rl(n.containerInfo),Gn(n,t,a),wi=c,Vn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Fs(n.containerInfo)}catch(nt){ze(t,t.return,nt)}zh&&(zh=!1,a_(t)),De=!1;break;case 4:u=Yi,Yi=vn,r=Tm(),c=wi,wi=rl(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),wi=c,De&&Ko&&(Du=!0),De=r,Yi=u;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(zu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=vn,P=Ne,j=Yi;vn=b||c,Yi=j||c,Ne=P||_,Gn(n,t,a),Ne=P,Yi=j,vn=b,Vn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||_||vn||Ne||(n=_||Ne,a=vn,r=Ne,vn=c||vn,Ne=n,qa(t,2),vn=a,Ne=r),!c&&Yi||Ih(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Nu(t,a))));break;case 19:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 30:u&512&&(Ne||r===null||bn(r,r.return)),u=Tm(),c=Ko,_=(a&335544064)===a,b=t.memoizedProps,Ko=_&&oa(b.default,b.update)!=="none",Gn(n,t,a),Vn(t),_&&r!==null&&De&&(t.flags|=4),Ko=c,De=u;break;case 21:break;case 7:u&512&&(Ne||r===null||bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(V0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(bh(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(Th(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,P=Ch(t);Au(t,P,b,_);break;case 5:var j=a.stateNode;a.flags&32&&(ns(j,""),a.flags&=-33);var nt=Ch(t);Au(t,nt,j,_);break;case 3:case 4:var dt=a.stateNode.containerInfo,Y=Ch(t);wh(t,Y,dt,_);break;default:throw Error(s(161))}}catch(tt){ze(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function a_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;a_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Bs=!0,n.reset(),Bs=!1),t=t.sibling}}function Ss(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)r_(n,t),n=n.sibling;else Z0(n)}function r_(t,n){var a=t.alternate;if(a===null)Dh(t,!1);else switch(t.tag){case 3:if(Ph=Wi=!1,q0(),Ss(n,t),!Wi&&!Du){if(t=ki,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Y_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ph=!0}ki=null;break;case 5:Ss(n,t);break;case 4:r=Wi,Wi=!1,Ss(n,t),Wi&&(Du=!0),Wi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Dh(t,!1):Ss(n,t));break;case 30:r=Wi,u=q0(),Wi=!1,Ss(n,t),Wi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=sa(c,_),_=sa(a.memoizedProps,_);var b=oa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=Oh(t,a,n,_,b,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cs(t,t.memoizedProps.onUpdate),ki=u):u!==null&&(u.push.apply(u,ki),ki=u),Wi=(t.flags&32)!==0?!0:r;break;default:Ss(n,t)}}function ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Q0(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ka(4,a,a.return),qa(a,r);break;case 1:bn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&H0(a,a.return,u),qa(a,r);break;case 27:(r&2)!==0&&av(a.stateNode,a.type,a.memoizedProps);case 5:bn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),qa(a,r);break;case 6:Zo(a);break;case 26:bn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ne||u.parentNode.removeChild(u),qa(a,r);break;case 22:a.memoizedState===null&&qa(a,r);break;case 30:bn(a,a.return),qa(a,r);break;case 7:bn(a,a.return);default:qa(a,r)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,_=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Di(u,c,a),jo(4,c);break;case 1:if(Di(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(nt){ze(r,r.return,nt)}if(r=c,u=r.updateQueue,u!==null){var P=r.stateNode;try{var j=u.shared.hiddenCallbacks;if(j!==null)for(u.shared.hiddenCallbacks=null,u=0;u<j.length;u++)Rg(j[u],P)}catch(nt){ze(r,r.return,nt)}}b&&_&64&&F0(c),Xi(c,c.return);break;case 27:(a&2)!==0&&X0(c);case 5:c.tag!==5&&c.tag!==27||G0(c),Di(u,c,a),b&&r===null&&_&4&&Ah(c),Xi(c,c.return);break;case 6:G0(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||vn||Md(rl(P.ownerDocument),c.type,P),Di(u,c,a),b&&r===null&&_&4&&Ah(c),Xi(c,c.return);break;case 12:Di(u,c,a);break;case 31:Di(u,c,a),b&&_&4&&e_(u,c);break;case 13:Di(u,c,a),b&&_&4&&n_(u,c);break;case 22:c.memoizedState===null&&Di(u,c,a),Xi(c,c.return);break;case 30:Di(u,c,a),Xi(c,c.return);break;case 7:Xi(c,c.return);default:Di(u,c,a)}n=n.sibling}}function Fh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&zo(a))}function Hh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&zo(t))}function Mi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)s_(t,n,a,r),n=n.sibling;else u&&j0(n)}function s_(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&wu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(t,n,a,r),c&2048&&jo(9,n);break;case 1:Mi(t,n,a,r);break;case 3:Mi(t,n,a,r),u&&Ph&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&zo(c)));break;case 12:if(c&2048){Mi(t,n,a,r),c=n.stateNode;try{var _=n.memoizedProps,b=_.id,P=_.onPostCommit;typeof P=="function"&&P(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){ze(n,n.return,j)}}else Mi(t,n,a,r);break;case 31:Mi(t,n,a,r);break;case 13:Mi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&wu(b),_._visibility&2?Mi(t,n,a,r):Qo(t,n)):(u&&b!==null&&b.memoizedState!==null&&wu(n),_._visibility&2?Mi(t,n,a,r):(_._visibility|=2,Ms(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Fh(b,n);break;case 24:Mi(t,n,a,r),c&2048&&Hh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(qi(c.child,!0),qi(n.child,!0))),Mi(t,n,a,r);break;default:Mi(t,n,a,r)}}function Ms(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,b=a,P=r,j=_.flags;switch(_.tag){case 0:case 11:case 15:Ms(c,_,b,P,u),jo(8,_);break;case 23:break;case 22:var nt=_.stateNode;_.memoizedState!==null?nt._visibility&2?Ms(c,_,b,P,u):Qo(c,_):(nt._visibility|=2,Ms(c,_,b,P,u)),u&&j&2048&&Fh(_.alternate,_);break;case 24:Ms(c,_,b,P,u),u&&j&2048&&Hh(_.alternate,_);break;default:Ms(c,_,b,P,u)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Qo(a,r),u&2048&&Fh(r.alternate,r);break;case 24:Qo(a,r),u&2048&&Hh(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var Or=8192;function zr(t,n,a){if(t.subtreeFlags&Or)for(t=t.child;t!==null;)o_(t,n,a),t=t.sibling}function o_(t,n,a){switch(t.tag){case 26:zr(t,n,a),t.flags&Or&&(t.memoizedState!==null?sE(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&pv(a,t)));break;case 5:zr(t,n,a),t.flags&Or&&(t=t.stateNode,(n&335544128)===n&&pv(a,t));break;case 3:case 4:var r=wi;wi=rl(t.stateNode.containerInfo),zr(t,n,a),wi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Or,Or=16777216,zr(t,n,a),Or=r):zr(t,n,a));break;case 30:if((t.flags&Or)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ri===null&&(ri=new Map),ri.set(r,u)}zr(t,n,a);break;default:zr(t,n,a)}}function l_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];yn=r,c_(r,t)}l_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)u_(t),t=t.sibling}function u_(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&ka(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Lu(t)):Jo(t);break;default:Jo(t)}}function Lu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];yn=r,c_(r,t)}l_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ka(8,n,n.return),Lu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Lu(n));break;default:Lu(n)}t=t.sibling}}function c_(t,n){for(;yn!==null;){var a=yn;switch(a.tag){case 0:case 11:case 15:ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:zo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,yn=r;else t:for(a=t;yn!==null;){r=yn;var u=r.sibling,c=r.return;if($0(r),r===a){yn=null;break t}if(u!==null){u.return=c,yn=u;break t}yn=c}}}var eM={getCacheForType:function(t){var n=Mn(rn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Mn(rn).controller.signal}},nM=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Xe=null,xe=null,Me=0,Oe=0,si=null,Ya=!1,Es=!1,Gh=!1,ga=0,tn=0,Wa=0,Pr=0,Ou=0,oi=0,Ts=0,$o=null,Jn=null,Vh=!1,zu=0,f_=0,Pu=1/0,Iu=null,ja=null,Je=0,Ui=null,Ir=null,Zi=0,Xh=0,kh=null,h_=null,bs=null,As=null,Rs=null,tl=0,Bu=null;function li(){return(Ue&2)!==0&&Me!==0?Me&-Me:Tt.T!==null?td():Wt()}function d_(){if(oi===0)if((Me&536870912)===0||ge){var t=vr;vr<<=1,(vr&3932160)===0&&(vr=262144),oi=t}else oi=536870912;return t=En.current,t!==null&&(t.flags|=32),oi}function Cs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=W_(sa(t.memoizedProps,a))),As===null&&(As=[]),As.push(n.bind(null,r))}}function $n(t,n,a){(t===Xe&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(ws(t,0),Za(t,Me,oi,!1)),w(t,a),((Ue&2)===0||t!==Xe)&&(t===Xe&&((Ue&2)===0&&(Pr|=a),tn===4&&Za(t,Me,oi,!1)),Ki(t))}function p_(t,n,a){if((Ue&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),u=r?rM(t,n):Yh(t,n,!0),c=r;do{if(u===0){Es&&!r&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!iM(a)){u=Yh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=$o;var P=b.current.memoizedState.isDehydrated;if(P&&(ws(b,_).flags|=256),_=Yh(b,_,!1),_!==2&&_!==6){if(Gh&&!P){b.errorRecoveryDisabledLanes|=c,Pr|=c,u=4;break t}c=Jn,Jn=u,c!==null&&(Jn===null?Jn=c:Jn.push.apply(Jn,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){ws(t,0),Za(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(r,n,oi,!Ya);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=zu+300-X(),10<u)){if(Za(r,n,oi,!Ya),ia(r,0,!0)!==0)break t;Zi=n,r.timeoutHandle=fd(m_.bind(null,r,a,Jn,Iu,Vh,n,oi,Pr,Ts,Ya,c,"Throttled",-0,0),u);break t}m_(r,a,Jn,Iu,Vh,n,oi,Pr,Ts,Ya,c,null,-0,0)}}break}while(!0);Ki(t)}function m_(t,n,a,r,u,c,_,b,P,j,nt,dt,Y,tt){t.timeoutHandle=-1;var Ct=n.subtreeFlags,qt=(c&335544064)===c;if(dt=null,(qt||Ct&8192||(Ct&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hi},ri=null,o_(n,c,dt),qt&&(Ct=dt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Ct.count++,Ct.waitingForViewTransition=!0,Ct=ll.bind(Ct),qt.finished.then(Ct,Ct))),Ct=(c&62914560)===c?zu-X():(c&4194048)===c?f_-X():0,Ct=oE(dt,Ct),Ct!==null)){Zi=c,t.cancelPendingCommit=Ct(E_.bind(null,t,n,c,a,r,u,_,b,P,j,nt,dt,null,Y,tt)),Za(t,c,_,!j);return}E_(t,n,c,a,r,u,_,b,P,j,nt,dt)}function iM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ii(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,r){n=Mo(t,n),n&=~Ou,n&=~Pr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-Dn(u),_=1<<c;r[c]=-1,u&=~_}a!==0&&st(t,a,n)}function Fu(){return(Ue&6)===0?(el(0),!1):!0}function qh(){if(xe!==null){if(Oe===0)var t=xe.return;else t=xe,ca=Tr=null,$f(t),ms=null,Bo=0,t=xe;for(;t!==null;)B0(t.alternate,t),t=t.return;xe=null}}function ws(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,RM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Zi=0,qh(),Xe=t,xe=a=la(t.current,null),Me=n,Oe=0,si=null,Ya=!1,Es=wa(t,n),Gh=!1,Ts=oi=Ou=Pr=Wa=tn=0,Jn=$o=null,Vh=!1,ga=Mo(t,n),Wl(),a}function g_(t,n){ce=null,Tt.H=vu,n===ps||n===au?(n=Eg(),Oe=3):n===Hf?(n=Eg(),Oe=4):Oe=n===ph?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,xe===null&&(tn=1,yu(t,vi(n,t.current)))}function __(){var t=En.current;return t===null?!0:(Me&4194048)===Me?Ln===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Ln:!1}function v_(){var t=Tt.H;return Tt.H=vu,t===null?vu:t}function y_(){var t=Tt.A;return Tt.A=eM,t}function Hu(){tn=4,Ya||(Me&4194048)!==Me&&En.current!==null||(Es=!0),(Wa&134217727)===0&&(Pr&134217727)===0||Xe===null||Za(Xe,Me,oi,!1)}function Yh(t,n,a){var r=Ue;Ue|=2;var u=v_(),c=y_();(Xe!==t||Me!==n)&&(Iu=null,ws(t,n)),n=!1;var _=tn;t:do try{if(Oe!==0&&xe!==null){var b=xe,P=si;switch(Oe){case 8:qh(),_=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(n=!0);var j=Oe;if(Oe=0,si=null,Ds(t,b,P,j),a&&Es){_=0;break t}break;default:j=Oe,Oe=0,si=null,Ds(t,b,P,j)}}aM(),_=tn;break}catch(nt){g_(t,nt)}while(!0);return n&&t.shellSuspendCounter++,ca=Tr=null,Ue=r,Tt.H=u,Tt.A=c,xe===null&&(Xe=null,Me=0,Wl()),_}function aM(){for(;xe!==null;)x_(xe)}function rM(t,n){var a=Ue;Ue|=2;var r=v_(),u=y_();Xe!==t||Me!==n?(Iu=null,Pu=X()+500,ws(t,n)):Es=wa(t,n);t:do try{if(Oe!==0&&xe!==null){n=xe;var c=si;e:switch(Oe){case 1:Oe=0,si=null,Ds(t,n,c,1);break;case 2:case 9:if(Sg(c)){Oe=0,si=null,S_(n);break}n=function(){Oe!==2&&Oe!==9||Xe!==t||(Oe=7),Ki(t)},c.then(n,n);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:Sg(c)?(Oe=0,si=null,S_(n)):(Oe=0,si=null,Ds(t,n,c,7));break;case 5:var _=null;switch(xe.tag){case 26:_=xe.memoizedState;case 5:case 27:var b=xe;if(_?hv(_):b.stateNode.complete){Oe=0,si=null;var P=b.sibling;if(P!==null)xe=P;else{var j=b.return;j!==null?(xe=j,Gu(j)):xe=null}break e}}Oe=0,si=null,Ds(t,n,c,5);break;case 6:Oe=0,si=null,Ds(t,n,c,6);break;case 8:qh(),tn=6;break t;default:throw Error(s(462))}}sM();break}catch(nt){g_(t,nt)}while(!0);return ca=Tr=null,Tt.H=r,Tt.A=u,Ue=a,xe!==null?0:(Xe=null,Me=0,Wl(),tn)}function sM(){for(;xe!==null&&!ue();)x_(xe)}function x_(t){var n=P0(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Gu(t):xe=n}function S_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=w0(a,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=w0(a,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:$f(n);var r=n;r===_n&&(ge?($l(r),r.tag===5&&r.stateNode!=null&&(ke=r.stateNode)):($l(r),ge=!0));default:B0(a,n),n=xe=cg(n,ga),n=P0(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Gu(t):xe=n}function Ds(t,n,a,r){ca=Tr=null,$f(n),ms=null,Bo=0;var u=n.return;try{if(WS(t,u,n,a,Me)){tn=1,yu(t,vi(a,t.current)),xe=null;return}}catch(c){if(u!==null)throw xe=u,c;tn=1,yu(t,vi(a,t.current)),xe=null;return}n.flags&32768?(ge||r===1?t=!0:Es||(Me&536870912)!==0?t=!1:(Ya=t=!0,(r===2||r===9||r===3||r===6)&&(r=En.current,r!==null&&r.tag===13&&(r.flags|=16384))),M_(n,t)):Gu(n)}function Gu(t){var n=t;do{if((n.flags&32768)!==0){M_(n,Ya);return}t=n.return;var a=QS(n.alternate,n,ga);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);tn===0&&(tn=5)}function M_(t,n){do{var a=JS(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);tn=6,xe=null}function E_(t,n,a,r,u,c,_,b,P,j,nt,dt){t.cancelPendingCommit=null;do Vu();while(Je!==0);if((Ue&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Xe&&(xe=Xe=null,Me=0),Ir=n,Ui=t,Zi=a,kh=u,h_=r,oM(t,n,a,_,b,P,dt)}}function oM(t,n,a,r,u,c,_){var b=n.lanes|n.childLanes;if(Xh=b,b|=Rf,K(t,a,b,r,u,c),As=null,(a&335544064)===a?(Rs=zS(t),r=10262):(Rs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,dM(Ot,function(){return Kh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ru=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,u=Rt.p,Rt.p=2,c=Ue,Ue|=4;try{$S(t,n,a)}finally{Ue=c,Rt.p=u,Tt.T=r}}Je=1,Ru?bs=LM(_,t.containerInfo,Rs,Wh,jh,uM,Zh,Kh,lM):(Wh(),jh(),Zh())}function lM(t){if(Je!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function uM(){Je===3&&(Je=0,r_(Ir,Ui),Je=4)}function Wh(){if(Je===1){Je=0;var t=Ui,n=Ir,a=Zi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var u=Rt.p;Rt.p=2;var c=Ue;Ue|=4;try{Ko=Du=!1,i_(n,t,a),a=ld;var _=tg(t.containerInfo),b=a.focusedElem,P=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&$m(b.ownerDocument.documentElement,b)){if(P!==null&&Mf(b)){var j=P.start,nt=P.end;if(nt===void 0&&(nt=j),"selectionStart"in b)b.selectionStart=j,b.selectionEnd=Math.min(nt,b.value.length);else{var dt=b.ownerDocument||document,Y=dt&&dt.defaultView||window;if(Y.getSelection){var tt=Y.getSelection(),Ct=b.textContent.length,qt=Math.min(P.start,Ct),fe=P.end===void 0?qt:Math.min(P.end,Ct);!tt.extend&&qt>fe&&(_=fe,fe=qt,qt=_);var W=Jm(b,qt),H=Jm(b,fe);if(W&&H&&(tt.rangeCount!==1||tt.anchorNode!==W.node||tt.anchorOffset!==W.offset||tt.focusNode!==H.node||tt.focusOffset!==H.offset)){var $=dt.createRange();$.setStart(W.node,W.offset),tt.removeAllRanges(),qt>fe?(tt.addRange($),tt.extend(H.node,H.offset)):($.setEnd(H.node,H.offset),tt.addRange($))}}}}for(dt=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&dt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<dt.length;b++){var ft=dt[b];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}Bs=!!od,ld=od=null}finally{Ue=c,Rt.p=u,Tt.T=r}}t.current=n,Je=2}}function jh(){if(Je===2){Je=0;var t=Ui,n=Ir,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var r=Rt.p;Rt.p=2;var u=Ue;Ue|=4;try{Q0(t,n.alternate,n)}finally{Ue=u,Rt.p=r,Tt.T=a}}Je=3}}function Zh(){if(Je===4||Je===3){Je=0;var t=bs;bs=null,Ie();var n=Ui,a=Ir,r=Zi,u=h_,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?Je=5:(Je=0,Ir=Ui=null,T_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ja=null),zt(r),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Te,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Tt.T,c=Rt.p,Rt.p=2,Tt.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var P=u[b];_(P.value,{componentStack:P.stack})}}finally{Tt.T=a,Rt.p=c}}if(u=As,_=Rs,Rs=null,u!==null&&(As=null,_===null&&(_=[]),t!==null))for(P=0;P<u.length;P++)a=(0,u[P])(_),a!==void 0&&t.finished.finally(a);(Zi&3)!==0&&Vu(),Ki(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Bu?tl++:(tl=0,Bu=n):(tl=0,Bu=null),el(0)}}function T_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,zo(n)))}function Vu(){return bs!==null&&(bs.skipTransition(),bs=null),Wh(),jh(),Zh(),Kh()}function Kh(){if(Je!==5)return!1;var t=Ui,n=Xh;Xh=0;var a=zt(Zi),r=Tt.T,u=Rt.p;try{Rt.p=32>a?32:a,Tt.T=null,a=kh,kh=null;var c=Ui,_=Zi;if(Je=0,Ir=Ui=null,Zi=0,(Ue&6)!==0)throw Error(s(331));var b=Ue;if(Ue|=4,u_(c.current),s_(c,c.current,_,a),Ue=b,el(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Te,c)}catch{}return!0}finally{Rt.p=u,Tt.T=r,T_(t,n)}}function b_(t,n,a){n=vi(a,n),n=dh(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(w(t,2),Ki(t))}function ze(t,n,a){if(t.tag===3)b_(t,t,a);else for(;n!==null;){if(n.tag===3){b_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=vi(a,t),a=S0(2),r=Ha(n,a,2),r!==null&&(M0(a,r,n,t),w(r,2),Ki(r));break}}n=n.return}}function Qh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new nM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Gh=!0,u.add(a),t=cM.bind(null,t,n,a),n.then(t,t))}function cM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(Me&a)===a&&((tn===4||tn===3&&(Me&62914560)===Me&&300>X()-zu)&&(Ue&2)===0?ws(t,0):Ou|=a,Ts===Me&&(Ts=0)),Ki(t)}function A_(t,n){n===0&&(n=zl()),t=Sr(t,n),t!==null&&(w(t,n),Ki(t))}function fM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),A_(t,a)}function hM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),A_(t,a)}function dM(t,n){return Vt(t,n)}var Us=null,Ns=null,Jh=!1,Xu=!1,$h=!1,Ka=0;function Ki(t){t!==Ns&&t.next===null&&(Ns===null?Us=Ns=t:Ns=Ns.next=t),Xu=!0,Jh||(Jh=!0,mM())}function el(t,n){if(!$h&&Xu){$h=!0;do for(var a=!1,r=Us;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var _=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-Dn(42|t)+1)-1,c&=u&~(_&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,D_(r,c))}else c=Me,c=ia(r,r===Xe?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||wa(r,c)||(a=!0,D_(r,c));r=r.next}while(a);$h=!1}}function pM(){R_()}function R_(){Xu=Jh=!1;var t=0;Ka!==0&&AM()&&(t=Ka);for(var n=X(),a=null,r=Us;r!==null;){var u=r.next,c=C_(r,n);c===0?(r.next=null,a===null?Us=u:a.next=u,u===null&&(Ns=a)):(a=r,(t!==0||(c&3)!==0)&&(Xu=!0)),r=u}Je!==0&&Je!==5||el(t),Ka!==0&&(Ka=0)}function C_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-Dn(c),b=1<<_,P=u[_];P===-1?((b&a)===0||(b&r)!==0)&&(u[_]=af(b,n)):P<=n&&(t.expiredLanes|=b),c&=~b}if(n=Xe,a=Me,a=ia(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ve(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ve(r),zt(a)){case 2:case 8:a=vt;break;case 32:a=Ot;break;case 268435456:a=se;break;default:a=Ot}return r=w_.bind(null,t),a=Vt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ve(r),t.callbackPriority=2,t.callbackNode=null,2}function w_(t,n){if(Je!==0&&Je!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Vu()&&t.callbackNode!==a)return null;var r=Me;return r=ia(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(p_(t,r,n),C_(t,X()),t.callbackNode!=null&&t.callbackNode===a?w_.bind(null,t):null)}function D_(t,n){if(Vu())return null;p_(t,n,!0)}function mM(){CM(function(){(Ue&6)!==0?Vt(ut,pM):R_()})}function td(){if(Ka===0){var t=Rr;t===0&&(t=_r,_r<<=1,(_r&261888)===0&&(_r=256)),Ka=t}return Ka}function U_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Fl(t)}function gM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=U_((u[It]||null).action),_=r.submitter;_&&(n=(n=_[It]||null)?U_(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var b=new Xl("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ka!==0){var P=new FormData(u,_);lh(a,{pending:!0,data:P,method:u.method,action:c},null,P)}}else typeof c=="function"&&(b.preventDefault(),P=new FormData(u,_),lh(a,{pending:!0,data:P,method:u.method,action:c},c,P))},currentTarget:u}]})}}for(var ed=0;ed<Af.length;ed++){var nd=Af[ed],_M=nd.toLowerCase(),vM=nd[0].toUpperCase()+nd.slice(1);Ri(_M,"on"+vM)}Ri(ig,"onAnimationEnd"),Ri(ag,"onAnimationIteration"),Ri(rg,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(RS,"onTransitionRun"),Ri(CS,"onTransitionStart"),Ri(wS,"onTransitionCancel"),Ri(sg,"onTransitionEnd"),Bn("onMouseEnter",["mouseout","mouseover"]),Bn("onMouseLeave",["mouseout","mouseover"]),Bn("onPointerEnter",["pointerout","pointerover"]),Bn("onPointerLeave",["pointerout","pointerover"]),Nn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Nn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Nn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Nn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Nn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Nn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function N_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],P=b.instance,j=b.currentTarget;if(b=b.listener,P!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=j;try{c(u)}catch(nt){Yl(nt)}u.currentTarget=null,c=P}else for(_=0;_<r.length;_++){if(b=r[_],P=b.instance,j=b.currentTarget,b=b.listener,P!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=j;try{c(u)}catch(nt){Yl(nt)}u.currentTarget=null,c=P}}}}function Se(t,n){var a=n[Le];a===void 0&&(a=n[Le]=new Set);var r=t+"__bubble";a.has(r)||(L_(n,t,2,!1),a.add(r))}function id(t,n,a){var r=0;n&&(r|=4),L_(a,t,r,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function ad(t){if(!t[ku]){t[ku]=!0,Da.forEach(function(a){a!=="selectionchange"&&(yM.has(a)||id(a,!1,t),id(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ku]||(n[ku]=!0,id("selectionchange",!1,n))}}function L_(t,n,a,r){switch(Mv(n)){case 2:var u=fE;break;case 8:u=hE;break;default:u=Td}a=u.bind(null,n,a,t),u=void 0,!hf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function rd(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=r.return;_!==null;){var P=_.tag;if((P===3||P===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=cn(b),_===null)return;if(P=_.tag,P===5||P===6||P===26||P===27){r=c=_;continue t}b=b.parentNode}}r=r.return}Lm(function(){var j=c,nt=cf(a),dt=[];t:{var Y=og.get(t);if(Y!==void 0){var tt=Xl,Ct=t;switch(t){case"keypress":if(Gl(a)===0)break t;case"keydown":case"keyup":tt=iS;break;case"focusin":Ct="focus",tt=gf;break;case"focusout":Ct="blur",tt=gf;break;case"beforeblur":case"afterblur":tt=gf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=Pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=qx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=lS;break;case ig:case ag:case rg:tt=jx;break;case sg:tt=cS;break;case"scroll":case"scrollend":tt=Xx;break;case"wheel":tt=hS;break;case"copy":case"cut":case"paste":tt=Kx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=Bm;break;case"submit":tt=sS;break;case"toggle":case"beforetoggle":tt=pS}var qt=(n&4)!==0,fe=!qt&&(t==="scroll"||t==="scrollend"),W=qt?Y!==null?Y+"Capture":null:Y;qt=[];for(var H=j,$;H!==null;){var ft=H;if($=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||$===null||W===null||(ft=To(H,W),ft!=null&&qt.push(il(H,ft,$))),fe)break;H=H.return}0<qt.length&&(Y=new tt(Y,Ct,null,a,nt),dt.push({event:Y,listeners:qt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",tt&&a!==uf&&(Ct=a.relatedTarget||a.fromElement)&&(cn(Ct)||Ct[me]))break t;(Y||tt)&&(Ct=nt.window===nt?nt:(tt=nt.ownerDocument)?tt.defaultView||tt.parentWindow:window,Y?(tt=a.relatedTarget||a.toElement,Y=j,tt=tt?cn(tt):null,tt!==null&&(fe=f(tt),qt=tt.tag,tt!==fe||qt!==5&&qt!==27&&qt!==6)&&(tt=null)):(Y=null,tt=j),Y!==tt&&(qt=Pm,ft="onMouseLeave",W="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Bm,ft="onPointerLeave",W="onPointerEnter",H="pointer"),fe=Y==null?Ct:fn(Y),$=tt==null?Ct:fn(tt),Ct=new qt(ft,H+"leave",Y,a,nt),Ct.target=fe,Ct.relatedTarget=$,ft=null,cn(nt)===j&&(qt=new qt(W,H+"enter",tt,a,nt),qt.target=$,qt.relatedTarget=fe,ft=qt),fe=ft,qt=Y&&tt?B(Y,tt,xM):null,Y!==null&&O_(dt,Ct,Y,qt,!1),tt!==null&&fe!==null&&O_(dt,fe,tt,qt,!0)))}t:{if(Y=j?fn(j):window,tt=Y.nodeName&&Y.nodeName.toLowerCase(),tt==="select"||tt==="input"&&Y.type==="file")var Gt=Ym;else if(km(Y))if(Wm)Gt=TS;else{Gt=MS;var Ee=SS}else tt=Y.nodeName,!tt||tt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&lf(j.elementType)&&(Gt=Ym):Gt=ES;if(Gt&&(Gt=Gt(t,j))){qm(dt,Gt,a,nt);break t}Ee&&Ee(t,Y,j)}switch(Ee=j?fn(j):window,t){case"focusin":(km(Ee)||Ee.contentEditable==="true")&&(ss=Ee,Ef=j,No=null);break;case"focusout":No=Ef=ss=null;break;case"mousedown":Tf=!0;break;case"contextmenu":case"mouseup":case"dragend":Tf=!1,eg(dt,a,nt);break;case"selectionchange":if(AS)break;case"keydown":case"keyup":eg(dt,a,nt)}var Qt;if(vf)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else rs?Vm(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Fm&&a.locale!=="ko"&&(rs||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&rs&&(Qt=Om()):(Ua=nt,df="value"in Ua?Ua.value:Ua.textContent,rs=!0)),Ee=qu(j,ne),0<Ee.length&&(ne=new Im(ne,t,null,a,nt),dt.push({event:ne,listeners:Ee}),Qt?ne.data=Qt:(Qt=Xm(a),Qt!==null&&(ne.data=Qt)))),(Qt=gS?_S(t,a):vS(t,a))&&(ne=qu(j,"onBeforeInput"),0<ne.length&&(Ee=new Im("onBeforeInput","beforeinput",null,a,nt),dt.push({event:Ee,listeners:ne}),Ee.data=Qt)),gM(dt,t,j,a,nt)}N_(dt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function qu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=To(t,a),u!=null&&r.unshift(il(t,u,c)),u=To(t,n),u!=null&&r.push(il(t,u,c))),t.tag===3)return r;t=t.return}return[]}function xM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function O_(t,n,a,r,u){for(var c=n._reactName,_=[];a!==null&&a!==r;){var b=a,P=b.alternate,j=b.stateNode;if(b=b.tag,P!==null&&P===r)break;b!==5&&b!==26&&b!==27||j===null||(P=j,u?(j=To(a,c),j!=null&&_.unshift(il(a,j,P))):u||(j=To(a,c),j!=null&&_.push(il(a,j,P)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var SM=/\r\n?/g,MM=/\u0000|\uFFFD/g;function z_(t){return(typeof t=="string"?t:""+t).replace(SM,`
`).replace(MM,"")}function P_(t,n){return n=z_(n),z_(t)===n}function Pe(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ns(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ns(t,""+r);else return;break;case"className":Bl(t,"class",r);break;case"tabIndex":Bl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Bl(t,a,r);break;case"style":Um(t,r,c);return;case"data":if(n!=="object"){Bl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Fl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Pe(t,n,"name",u.name,u,null),Pe(t,n,"formEncType",u.formEncType,u,null),Pe(t,n,"formMethod",u.formMethod,u,null),Pe(t,n,"formTarget",u.formTarget,u,null)):(Pe(t,n,"encType",u.encType,u,null),Pe(t,n,"method",u.method,u,null),Pe(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Fl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Hi);return;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Fl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Se("beforetoggle",t),Se("toggle",t),Il(t,"popover",r);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Il(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Gx.get(a)||a,Il(t,a,r);else return}De=!0}function sd(t,n,a,r,u,c){switch(a){case"style":Um(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ns(t,r);else if(typeof r=="number"||typeof r=="bigint")ns(t,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Hi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!In.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}De=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Il(t,a,r)}return}De=!0}function An(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Pe(t,n,c,_,a,null)}}u&&Pe(t,n,"srcSet",a.srcSet,a,null),r&&Pe(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var b=c=_=u=null,P=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var nt=a[r];if(nt!=null)switch(r){case"name":u=nt;break;case"type":_=nt;break;case"checked":P=nt;break;case"defaultChecked":j=nt;break;case"value":c=nt;break;case"defaultValue":b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:Pe(t,n,r,nt,a,null)}}Rm(t,c,b,P,j,_,u,!1);return;case"select":Se("invalid",t),r=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":c=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:Pe(t,n,u,b,a,null)}n=c,a=_,t.multiple=!!r,n!=null?es(t,!!r,n,!1):a!=null&&es(t,!!r,a,!0);return;case"textarea":Se("invalid",t),c=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":u=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Pe(t,n,_,b,a,null)}wm(t,r,u,c);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Pe(t,n,P,r,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(r=0;r<nl.length;r++)Se(nl[r],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Pe(t,n,j,r,a,null)}return;default:if(lf(n)){for(nt in a)a.hasOwnProperty(nt)&&(r=a[nt],r!==void 0&&sd(t,n,nt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Pe(t,n,b,r,a,null))}var EM={};function TM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,b=null,P=null,j=null,nt=null;for(tt in a){var dt=a[tt];if(a.hasOwnProperty(tt)&&dt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":P=dt;default:r.hasOwnProperty(tt)||Pe(t,n,tt,null,r,dt)}}for(var Y in r){var tt=r[Y];if(dt=a[Y],r.hasOwnProperty(Y)&&(tt!=null||dt!=null))switch(Y){case"type":tt!==dt&&(De=!0),c=tt;break;case"name":tt!==dt&&(De=!0),u=tt;break;case"checked":tt!==dt&&(De=!0),j=tt;break;case"defaultChecked":tt!==dt&&(De=!0),nt=tt;break;case"value":tt!==dt&&(De=!0),_=tt;break;case"defaultValue":tt!==dt&&(De=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==dt&&Pe(t,n,Y,tt,r,dt)}}sf(t,_,b,P,j,nt,c,u);return;case"select":tt=_=b=Y=null;for(c in a)if(P=a[c],a.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":tt=P;default:r.hasOwnProperty(c)||Pe(t,n,c,null,r,P)}for(u in r)if(c=r[u],P=a[u],r.hasOwnProperty(u)&&(c!=null||P!=null))switch(u){case"value":c!==P&&(De=!0),Y=c;break;case"defaultValue":c!==P&&(De=!0),b=c;break;case"multiple":c!==P&&(De=!0),_=c;default:c!==P&&Pe(t,n,u,c,r,P)}n=b,a=_,r=tt,Y!=null?es(t,!!a,Y,!1):!!r!=!!a&&(n!=null?es(t,!!a,n,!0):es(t,!!a,a?[]:"",!1));return;case"textarea":tt=Y=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Pe(t,n,b,null,r,u)}for(_ in r)if(u=r[_],c=a[_],r.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(De=!0),Y=u;break;case"defaultValue":u!==c&&(De=!0),tt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Pe(t,n,_,u,r,c)}Cm(t,Y,tt);return;case"option":for(var Ct in a)if(Y=a[Ct],a.hasOwnProperty(Ct)&&Y!=null&&!r.hasOwnProperty(Ct))switch(Ct){case"selected":t.selected=!1;break;default:Pe(t,n,Ct,null,r,Y)}for(P in r)if(Y=r[P],tt=a[P],r.hasOwnProperty(P)&&Y!==tt&&(Y!=null||tt!=null))switch(P){case"selected":Y!==tt&&(De=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Pe(t,n,P,Y,r,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)Y=a[qt],a.hasOwnProperty(qt)&&Y!=null&&!r.hasOwnProperty(qt)&&Pe(t,n,qt,null,r,Y);for(j in r)if(Y=r[j],tt=a[j],r.hasOwnProperty(j)&&Y!==tt&&(Y!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:Pe(t,n,j,Y,r,tt)}return;default:if(lf(n)){for(var fe in a)Y=a[fe],a.hasOwnProperty(fe)&&Y!==void 0&&!r.hasOwnProperty(fe)&&sd(t,n,fe,void 0,r,Y);for(nt in r)Y=r[nt],tt=a[nt],!r.hasOwnProperty(nt)||Y===tt||Y===void 0&&tt===void 0||sd(t,n,nt,Y,r,tt);return}}for(var W in a)Y=a[W],a.hasOwnProperty(W)&&Y!=null&&!r.hasOwnProperty(W)&&Pe(t,n,W,null,r,Y);for(dt in r)Y=r[dt],tt=a[dt],!r.hasOwnProperty(dt)||Y===tt||Y==null&&tt==null||Pe(t,n,dt,Y,r,tt)}function I_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,_=u.initiatorType,b=u.duration;if(c&&b&&I_(_)){for(_=0,b=u.responseEnd,r+=1;r<a.length;r++){var P=a[r],j=P.startTime;if(j>b)break;var nt=P.transferSize,dt=P.initiatorType;nt&&I_(dt)&&(P=P.responseEnd,_+=nt*(P<b?1:(b-j)/(P-j)))}if(--r,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var od=null,ld=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function B_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function F_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function H_(t,n,a,r){return a=al(a).createElement(t),a[Kt]=r,a[It]=n,An(a,t,n),oe(a),a}function ud(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var cd=null;function AM(){var t=window.event;return t&&t.type==="popstate"?t===cd?!1:(cd=t,!0):(cd=null,!1)}var fd=typeof setTimeout=="function"?setTimeout:void 0,RM=typeof clearTimeout=="function"?clearTimeout:void 0,G_=typeof Promise=="function"?Promise:void 0,V_=typeof requestAnimationFrame=="function"?requestAnimationFrame:fd,CM=typeof queueMicrotask=="function"?queueMicrotask:typeof G_<"u"?function(t){return G_.resolve(null).then(t).catch(wM)}:fd;function wM(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function X_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Fs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")yd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,yd(a);for(var c=a.firstChild;c;){var _=c.nextSibling,b=c.nodeName;c[Yt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&yd(t.ownerDocument.body);a=u}while(a);Fs(n)}function k_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function q_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Y_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function DM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function hd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return DM(n,a,t)}function UM(t){return t.documentElement.clientHeight}function NM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function LM(t,n,a,r,u,c,_,b,P){var j=n.nodeType===9?n:n.ownerDocument;try{var nt=j.startViewTransition({update:function(){var Y=j.defaultView,tt=Y.navigation&&Y.navigation.transition,Ct=j.fonts.status;r();var qt=[];if(Ct==="loaded"&&(UM(j),j.fonts.status==="loading"&&qt.push(j.fonts.ready)),Ct=qt.length,t!==null)for(var fe=t.suspenseyImages,W=0,H=0;H<fe.length;H++){var $=fe[H];if(!$.complete){var ft=$.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<Y.innerHeight&&ft.left<Y.innerWidth){if(W+=dv($),W>ju){qt.length=Ct;break}$=new Promise(NM.bind($)),qt.push($)}}}if(0<qt.length)return Y=Promise.race([Promise.all(qt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(u,u),(tt?Promise.allSettled([tt.finished,Y]):Y).then(c,c);if(u(),tt)return tt.finished.then(c,c);c()},types:a});j.__reactViewTransition=nt;var dt=[];return nt.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<Y.length;tt++){var Ct=Y[tt],qt=Ct.effect,fe=qt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){dt.push(Ct),Ct=qt.getKeyframes();for(var W=fe=void 0,H=!0,$=0;$<Ct.length;$++){var ft=Ct[$],Gt=ft.width;if(fe===void 0)fe=Gt;else if(fe!==Gt){H=!1;break}if(Gt=ft.height,W===void 0)W=Gt;else if(W!==Gt){H=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}H&&fe!==void 0&&W!==void 0&&(qt.setKeyframes(Ct),H=getComputedStyle(qt.target,qt.pseudoElement),H.width!==fe||H.height!==W)&&(H=Ct[0],H.width=fe,H.height=W,H=Ct[Ct.length-1],H.width=fe,H.height=W,qt.setKeyframes(Ct))}}_()},function(Y){j.__reactViewTransition===nt&&(j.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&P(Y)}finally{r(),u(),_()}}),nt.finished.finally(function(){for(var Y=0;Y<dt.length;Y++)dt[Y].cancel();j.__reactViewTransition===nt&&(j.__reactViewTransition=null),b()}),nt}catch{return r(),u(),_(),null}}function Br(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Br.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Br.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},Br.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function W_(t){return{name:t,group:new Br("group",t),imagePair:new Br("image-pair",t),old:new Br("old",t),new:new Br("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Z_(c,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(P){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Ls(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),m(this._fragmentFiber.child,!1,OM,t,b,r)}this._eventListeners=c}};function OM(t,n,a,r){return S(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Z_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Ls(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,zM,t,a,u),r.splice(n,1),c!==null&&c()}};function zM(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Ls(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function j_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Z_(t,n,a,r){if(t.length===0)return-1;r=j_(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&j_(c.optionsOrUseCapture)===r)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Ls(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Ls(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,K_,t,void 0,void 0)};function K_(t,n){return t.tag===6?!1:(t=S(t),WM(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,dd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!K_(n[a],t);a--);};function dd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=al(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,PM,t,void 0,void 0))};function PM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,IM,t,void 0,void 0)};function IM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,BM,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var r=Ni[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ni[n++]=r}Ni.length=n}};function BM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ni=[],pd=!1;function FM(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),pd||(pd=!0,jM(function(){pd=!1;var r=Ni;Ni=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,HM,t,void 0,void 0),t};function HM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,dd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),P=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||P||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||GM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function GM(t,n,a,r,u){var c=cn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=B(a,c,V),n===null?n=!1:(m(n,!0,N,c,a),c=v,v=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=B(r,c,V),n===null?n=!1:(m(n,!0,R,c,r),c=v,L=v=null,n=c!==null)),n):!1}function Q_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,dd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),Q_(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=S(u),Q_(u,a)):S(u).scrollIntoView(t),r+=a?-1:1}};function VM(t,n){return t=S(t),J_(t,n),!1}function J_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function $_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,b=0;b<Ni.length;b++){var P=Ni[b];(P.fragmentInstance!==n||P.observer!==c||P.instance!==t)&&(Ni[_++]=P)}Ni.length=_,c.observe(t)}),J_(t,n))}function XM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?FM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function md(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":md(a),be(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function kM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Yt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ei(t.nextSibling),t===null)break}return null}function qM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ei(t.nextSibling),t===null))return null;return t}function tv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ei(t.nextSibling),t===null))return null;return t}function gd(t){return t.data==="$?"||t.data==="$~"}function _d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function YM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ei(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var vd=null;function ev(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function nv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function WM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function jM(t){V_(function(){V_(function(n){return t(n)})})}function iv(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function av(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Pe(t,n,r,null,EM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Hi&&(t.onclick=null),be(t)}function yd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);be(t)}var Ti=new Map,rv=new Set;function rl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var _a=Rt.d;Rt.d={f:ZM,r:KM,D:QM,C:JM,L:$M,m:tE,X:nE,S:eE,M:iE};function ZM(){var t=_a.f(),n=Fu();return t||n}function KM(t){var n=ti(t);n!==null&&n.tag===5&&n.type==="form"?o0(n):_a.r(t)}var Os=typeof document>"u"?null:document;function sv(t,n,a){var r=Os;if(r&&typeof n=="string"&&n){var u=gi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),rv.has(u)||(rv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),An(n,"link",t),oe(n),r.head.appendChild(n)))}}function QM(t){_a.D(t),sv("dns-prefetch",t,null)}function JM(t,n){_a.C(t,n),sv("preconnect",t,n)}function $M(t,n,a){_a.L(t,n,a);var r=Os;if(r&&t&&n){var u='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+gi(a.imageSizes)+'"]')):u+='[href="'+gi(t)+'"]';var c=u;switch(n){case"style":c=zs(t);break;case"script":c=Ps(t)}if(!(Ti.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(sl(c))||n==="script"&&r.querySelector(ol(c))))){var _=r.createElement("link");An(_,"link",t),n==="style"&&(_[jn]=!0,_.onload=_.onerror=function(){ei(_)}),oe(_),r.head.appendChild(_)}}}function tE(t,n){_a.m(t,n);var a=Os;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+gi(r)+'"][href="'+gi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ps(t)}if(!Ti.has(c)&&(t=z({rel:"modulepreload",href:t},n),Ti.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(c)))return}r=a.createElement("link"),An(r,"link",t),oe(r),a.head.appendChild(r)}}}function eE(t,n,a){_a.S(t,n,a);var r=Os;if(r&&t){var u=mi(r).hoistableStyles,c=zs(t);n=n||"default";var _=u.get(c);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(sl(c)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(c))&&xd(t,a);var P=_=r.createElement("link");oe(P),An(P,"link",t),P._p=new Promise(function(j,nt){P.onload=j,P.onerror=nt}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Yu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(c,_)}}}function nE(t,n){_a.X(t,n);var a=Os;if(a&&t){var r=mi(a).hoistableScripts,u=Ps(t),c=r.get(u);c||(c=a.querySelector(ol(u)),c||(t=z({src:t,async:!0},n),(n=Ti.get(u))&&Sd(t,n),c=a.createElement("script"),oe(c),An(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function iE(t,n){_a.M(t,n);var a=Os;if(a&&t){var r=mi(a).hoistableScripts,u=Ps(t),c=r.get(u);c||(c=a.querySelector(ol(u)),c||(t=z({src:t,async:!0,type:"module"},n),(n=Ti.get(u))&&Sd(t,n),c=a.createElement("script"),oe(c),An(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function ov(t,n,a,r){var u=(u=O.current)?rl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zs(a.href),n=mi(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zs(a.href);var c=mi(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(sl(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Ti.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,c)),aE(u,t,c,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ps(a),n=mi(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function zs(t){return'href="'+gi(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function lv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function aE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[jn]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[jn]=!0,n.onload=n.onerror=ei.bind(null,n),An(n,"link",a),oe(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ps(t){return'[src="'+gi(t)+'"]'}function ol(t){return"script[async]"+t}function uv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+gi(a.href)+'"]');if(r)return n.instance=r,oe(r),r;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),oe(r),An(r,"style",u),Yu(r,a.precedence,t),n.instance=r;case"stylesheet":u=zs(a.href);var c=t.querySelector(sl(u));if(c)return n.state.loading|=4,n.instance=c,oe(c),c;r=lv(a),(u=Ti.get(u))&&xd(r,u),c=(t.ownerDocument||t).createElement("link"),oe(c);var _=c;return _._p=new Promise(function(b,P){_.onload=b,_.onerror=P}),An(c,"link",r),n.state.loading|=4,Yu(c,a.precedence,t),n.instance=c;case"script":return c=Ps(a.src),(u=t.querySelector(ol(c)))?(n.instance=u,oe(u),u):(r=a,(u=Ti.get(c))&&(r=z({},a),Sd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),oe(u),An(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yu(r,a.precedence,t));return n.instance}function Yu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)c=b;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function xd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Wu=null;function cv(t,n,a){if(Wu===null){var r=new Map,u=Wu=new Map;u.set(a,r)}else u=Wu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Yt]||c[Kt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(c):r.set(_,[c])}}return r}function Md(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function rE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function fv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function hv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function dv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function pv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=dv(n),t.suspenseyImages.push(n)),t=lE.bind(t),n.decode().then(t,t))}function sE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=zs(r.href),c=n.querySelector(sl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,oe(c);return}c=n.ownerDocument||n,r=lv(r),(u=Ti.get(u))&&xd(r,u),c=c.createElement("link"),oe(c);var _=c;_._p=new Promise(function(b,P){_.onload=b,_.onerror=P}),An(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ju=0;function oE(t,n){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&ju===0&&(ju=62500*bM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ju?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function mv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,mv(this)}function lE(){this.imgCount--,mv(this)}var Zu=null;function Ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,n.forEach(uE,t),Zu=null,ll.call(t))}function uE(t,n){if(!(n.state.loading&4)){var a=Zu.get(t);if(a)var r=a.get(null);else{a=new Map,Zu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||r,c===r&&a.set(null,u),a.set(_,u),this.count++,r=ll.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Is={$$typeof:ct,Provider:null,Consumer:null,_currentValue:Ae,_currentValue2:Ae,_threadCount:0};function cE(t,n,a,r,u,c,_,b,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function gv(t,n,a,r,u,c,_,b,P,j,nt,dt){return t=new cE(t,n,a,_,P,j,nt,dt,b),n=1,c===!0&&(n|=24),c=Zn(3,null,null,n),t.current=c,c.stateNode=t,n=If(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Gf(c),t}function _v(t){return t?(t=us,t):us}function vv(t,n,a,r,u,c){u=_v(u),r.context===null?r.context=u:r.pendingContext=u,r=Fa(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Ha(t,r,n),a!==null&&($n(a,t,n),Fo(a,t,n))}function yv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ed(t,n){yv(t,n),(t=t.alternate)&&yv(t,n)}function xv(t){if(t.tag===13||t.tag===31){var n=Sr(t,67108864);n!==null&&$n(n,t,67108864),Ed(t,67108864)}}function Sv(t){if(t.tag===13||t.tag===31){var n=li();n=bt(n);var a=Sr(t,n);a!==null&&$n(a,t,n),Ed(t,n)}}var Bs=!0;function fE(t,n,a,r){var u=Tt.T;Tt.T=null;var c=Rt.p;try{Rt.p=2,Td(t,n,a,r)}finally{Rt.p=c,Tt.T=u}}function hE(t,n,a,r){var u=Tt.T;Tt.T=null;var c=Rt.p;try{Rt.p=8,Td(t,n,a,r)}finally{Rt.p=c,Tt.T=u}}function Td(t,n,a,r){if(Bs){var u=bd(r);if(u===null)rd(t,n,r,Qu,a),Ev(t,r);else if(pE(u,t,n,a,r))r.stopPropagation();else if(Ev(t,r),n&4&&-1<dE.indexOf(t)){for(;u!==null;){var c=ti(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Fi(c.pendingLanes);if(_!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var P=1<<31-Dn(_);b.entanglements[1]|=P,_&=~P}Ki(c),(Ue&6)===0&&(Pu=X()+500,el(0))}}break;case 31:case 13:b=Sr(c,2),b!==null&&$n(b,c,2),Fu(),Ed(c,2)}if(c=bd(r),c===null&&rd(t,n,r,Qu,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else rd(t,n,r,null,a)}}function bd(t){return t=cf(t),Ad(t)}var Qu=null;function Ad(t){if(Qu=null,t=cn(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function Mv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case ut:return 2;case vt:return 8;case Ot:case Bt:return 32;case se:return 268435456;default:return 32}default:return 32}}var Rd=!1,Ja=null,$a=null,tr=null,ul=new Map,cl=new Map,er=[],dE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ev(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function fl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=ti(n),n!==null&&xv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function pE(t,n,a,r,u){switch(n){case"focusin":return Ja=fl(Ja,t,n,a,r,u),!0;case"dragenter":return $a=fl($a,t,n,a,r,u),!0;case"mouseover":return tr=fl(tr,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return ul.set(c,fl(ul.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,cl.set(c,fl(cl.get(c)||null,t,n,a,r,u)),!0}return!1}function Tv(t){var n=cn(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,jt(t.priority,function(){Sv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,jt(t.priority,function(){Sv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=bd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);uf=r,a.target.dispatchEvent(r),uf=null}else return n=ti(a),n!==null&&xv(n),t.blockedOn=a,!1;n.shift()}return!0}function bv(t,n,a){Ju(t)&&a.delete(n)}function mE(){Rd=!1,Ja!==null&&Ju(Ja)&&(Ja=null),$a!==null&&Ju($a)&&($a=null),tr!==null&&Ju(tr)&&(tr=null),ul.forEach(bv),cl.forEach(bv)}function $u(t,n){t.blockedOn===n&&(t.blockedOn=null,Rd||(Rd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,mE)))}var tc=null;function Av(t){tc!==t&&(tc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){tc===t&&(tc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Ad(r||a)===null)continue;break}var c=ti(a);c!==null&&(t.splice(n,3),n-=3,lh(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Fs(t){function n(P){return $u(P,t)}Ja!==null&&$u(Ja,t),$a!==null&&$u($a,t),tr!==null&&$u(tr,t),ul.forEach(n),cl.forEach(n);for(var a=0;a<er.length;a++){var r=er[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<er.length&&(a=er[0],a.blockedOn===null);)Tv(a),a.blockedOn===null&&er.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],_=u[It]||null;if(typeof c=="function")_||Av(a);else if(_){var b=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[It]||null)b=_.formAction;else if(Ad(u)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),Av(a)}}}function Rv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Cd(t){this._internalRoot=t}ec.prototype.render=Cd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();vv(a,r,t,n,null,null)},ec.prototype.unmount=Cd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;vv(t.current,2,null,t,null,null),Fu(),n[me]=null}};function ec(t){this._internalRoot=t}ec.prototype.unstable_scheduleHydration=function(t){if(t){var n=Wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<er.length&&n!==0&&n<er[a].priority;a++);er.splice(a,0,t),a===0&&Tv(t)}};var Cv=e.version;if(Cv!=="19.3.1")throw Error(s(527,Cv,"19.3.1"));Rt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?y(t):null,t=t===null?null:t.stateNode,t};var gE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Te=nc.inject(gE),We=nc}catch{}}return dl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=_0,c=v0,_=y0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=gv(t,1,!1,null,null,a,r,null,u,c,_,Rv),t[me]=n.current,ad(t),new Cd(n)},dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=_0,_=v0,b=y0,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=gv(t,1,!0,n,a??null,r,u,P,c,_,b,Rv),n.context=_v(null),a=n.current,r=li(),r=bt(r),u=Fa(r),u.callback=null,Ha(a,u,r),a=r,n.current.lanes=a,w(n,a),Ki(n),t[me]=n.current,ad(t),new ec(n)},dl.version="19.3.1",dl}var Bv;function AE(){if(Bv)return Ud.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ud.exports=bE(),Ud.exports}var RE=AE();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const om="170",CE=0,Fv=1,wE=2,$y=1,DE=2,Ea=3,pr=0,Pn=1,Pi=2,fr=0,oo=1,Yc=2,Hv=3,Gv=4,UE=5,jr=100,NE=101,LE=102,OE=103,zE=104,PE=200,IE=201,BE=202,FE=203,gp=204,_p=205,HE=206,GE=207,VE=208,XE=209,kE=210,qE=211,YE=212,WE=213,jE=214,vp=0,yp=1,xp=2,fo=3,Sp=4,Mp=5,Ep=6,Tp=7,tx=0,ZE=1,KE=2,hr=0,QE=1,JE=2,$E=3,tT=4,eT=5,nT=6,iT=7,ex=300,ho=301,po=302,bp=303,Ap=304,$c=306,Rp=1e3,Kr=1001,Cp=1002,Bi=1003,aT=1004,ic=1005,$i=1006,zd=1007,Qr=1008,Ra=1009,nx=1010,ix=1011,Cl=1012,lm=1013,$r=1014,Ta=1015,wl=1016,um=1017,cm=1018,mo=1020,ax=35902,rx=1021,sx=1022,Ii=1023,ox=1024,lx=1025,lo=1026,go=1027,ux=1028,fm=1029,cx=1030,hm=1031,dm=1033,Pc=33776,Ic=33777,Bc=33778,Fc=33779,wp=35840,Dp=35841,Up=35842,Np=35843,Lp=36196,Op=37492,zp=37496,Pp=37808,Ip=37809,Bp=37810,Fp=37811,Hp=37812,Gp=37813,Vp=37814,Xp=37815,kp=37816,qp=37817,Yp=37818,Wp=37819,jp=37820,Zp=37821,Hc=36492,Kp=36494,Qp=36495,fx=36283,Jp=36284,$p=36285,tm=36286,rT=3200,sT=3201,hx=0,oT=1,ur="",hi="srgb",vo="srgb-linear",tf="linear",Fe="srgb",Hs=7680,Vv=519,lT=512,uT=513,cT=514,dx=515,fT=516,hT=517,dT=518,pT=519,em=35044,Xv="300 es",ba=2e3,Wc=2001;class yo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gc=Math.PI/180,nm=180/Math.PI;function dr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(On[o&255]+On[o>>8&255]+On[o>>16&255]+On[o>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[i&63|128]+On[i>>8&255]+"-"+On[i>>16&255]+On[i>>24&255]+On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]).toLowerCase()}function qn(o,e,i){return Math.max(e,Math.min(i,o))}function mT(o,e){return(o%e+e)%e}function Pd(o,e,i){return(1-i)*o+i*e}function Ji(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class le{constructor(e=0,i=0){le.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(qn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,s,l,f,h,d,p,g){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g)}set(e,i,s,l,f,h,d,p,g){const y=this.elements;return y[0]=e,y[1]=l,y[2]=d,y[3]=i,y[4]=f,y[5]=p,y[6]=s,y[7]=h,y[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],y=s[4],m=s[7],x=s[2],M=s[5],E=s[8],T=l[0],S=l[3],v=l[6],L=l[1],N=l[4],R=l[7],V=l[2],B=l[5],z=l[8];return f[0]=h*T+d*L+p*V,f[3]=h*S+d*N+p*B,f[6]=h*v+d*R+p*z,f[1]=g*T+y*L+m*V,f[4]=g*S+y*N+m*B,f[7]=g*v+y*R+m*z,f[2]=x*T+M*L+E*V,f[5]=x*S+M*N+E*B,f[8]=x*v+M*R+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],y=e[8];return i*h*y-i*d*g-s*f*y+s*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],y=e[8],m=y*h-d*g,x=d*p-y*f,M=g*f-h*p,E=i*m+s*x+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=m*T,e[1]=(l*g-y*s)*T,e[2]=(d*s-l*h)*T,e[3]=x*T,e[4]=(y*i-l*p)*T,e[5]=(l*f-d*i)*T,e[6]=M*T,e[7]=(s*p-g*i)*T,e[8]=(h*i-s*f)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Id.makeScale(e,i)),this}rotate(e){return this.premultiply(Id.makeRotation(-e)),this}translate(e,i){return this.premultiply(Id.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Id=new he;function px(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function jc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gT(){const o=jc("canvas");return o.style.display="block",o}const kv={};function Tl(o){o in kv||(kv[o]=!0,console.warn(o))}function _T(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function vT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const we={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Fe&&(o.r=Aa(o.r),o.g=Aa(o.g),o.b=Aa(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ur?tf:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Aa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const qv=[.64,.33,.3,.6,.15,.06],Yv=[.2126,.7152,.0722],Wv=[.3127,.329],jv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[vo]:{primaries:qv,whitePoint:Wv,transfer:tf,toXYZ:jv,fromXYZ:Zv,luminanceCoefficients:Yv,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:qv,whitePoint:Wv,transfer:Fe,toXYZ:jv,fromXYZ:Zv,luminanceCoefficients:Yv,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}});let Gs;class xT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=jc("canvas")),Gs.width=e.width,Gs.height=e.height;const s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=jc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Aa(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Aa(i[s]/255)*255):i[s]=Aa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ST=0;class mx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Bd(l[h].image)):f.push(Bd(l[h]))}else f=Bd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?xT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let MT=0;class Wn extends yo{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Kr,l=Kr,f=$i,h=Qr,d=Ii,p=Ra,g=Wn.DEFAULT_ANISOTROPY,y=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=dr(),this.name="",this.source=new mx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rp:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case Cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rp:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case Cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ex;Wn.DEFAULT_ANISOTROPY=1;class Ge{constructor(e=0,i=0,s=0,l=1){Ge.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,g=p[0],y=p[4],m=p[8],x=p[1],M=p[5],E=p[9],T=p[2],S=p[6],v=p[10];if(Math.abs(y-x)<.01&&Math.abs(m-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(y+x)<.1&&Math.abs(m+T)<.1&&Math.abs(E+S)<.1&&Math.abs(g+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(g+1)/2,R=(M+1)/2,V=(v+1)/2,B=(y+x)/4,z=(m+T)/4,I=(E+S)/4;return N>R&&N>V?N<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(N),l=B/s,f=z/s):R>V?R<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(R),s=B/l,f=I/l):V<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(V),s=z/f,l=I/f),this.set(s,l,f,i),this}let L=Math.sqrt((S-E)*(S-E)+(m-T)*(m-T)+(x-y)*(x-y));return Math.abs(L)<.001&&(L=1),this.x=(S-E)/L,this.y=(m-T)/L,this.z=(x-y)/L,this.w=Math.acos((g+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ET extends yo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Ge(0,0,e,i),this.scissorTest=!1,this.viewport=new Ge(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new mx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends ET{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class gx extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class TT extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],g=s[l+1],y=s[l+2],m=s[l+3];const x=f[h+0],M=f[h+1],E=f[h+2],T=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=y,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=E,e[i+3]=T;return}if(m!==T||p!==x||g!==M||y!==E){let S=1-d;const v=p*x+g*M+y*E+m*T,L=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const V=Math.sqrt(N),B=Math.atan2(V,v*L);S=Math.sin(S*B)/V,d=Math.sin(d*B)/V}const R=d*L;if(p=p*S+x*R,g=g*S+M*R,y=y*S+E*R,m=m*S+T*R,S===1-d){const V=1/Math.sqrt(p*p+g*g+y*y+m*m);p*=V,g*=V,y*=V,m*=V}}e[i]=p,e[i+1]=g,e[i+2]=y,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],g=s[l+2],y=s[l+3],m=f[h],x=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+y*m+p*M-g*x,e[i+1]=p*E+y*x+g*m-d*M,e[i+2]=g*E+y*M+d*x-p*m,e[i+3]=y*E-d*m-p*x-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),y=d(l/2),m=d(f/2),x=p(s/2),M=p(l/2),E=p(f/2);switch(h){case"XYZ":this._x=x*y*m+g*M*E,this._y=g*M*m-x*y*E,this._z=g*y*E+x*M*m,this._w=g*y*m-x*M*E;break;case"YXZ":this._x=x*y*m+g*M*E,this._y=g*M*m-x*y*E,this._z=g*y*E-x*M*m,this._w=g*y*m+x*M*E;break;case"ZXY":this._x=x*y*m-g*M*E,this._y=g*M*m+x*y*E,this._z=g*y*E+x*M*m,this._w=g*y*m-x*M*E;break;case"ZYX":this._x=x*y*m-g*M*E,this._y=g*M*m+x*y*E,this._z=g*y*E-x*M*m,this._w=g*y*m+x*M*E;break;case"YZX":this._x=x*y*m+g*M*E,this._y=g*M*m+x*y*E,this._z=g*y*E-x*M*m,this._w=g*y*m-x*M*E;break;case"XZY":this._x=x*y*m-g*M*E,this._y=g*M*m-x*y*E,this._z=g*y*E+x*M*m,this._w=g*y*m+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],y=i[6],m=i[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(y-p)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(y-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+y)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(p+y)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,y=i._w;return this._x=s*y+h*d+l*g-f*p,this._y=l*y+h*p+f*d-s*g,this._z=f*y+h*g+s*p-l*d,this._w=h*y-s*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),y=Math.atan2(g,d),m=Math.sin((1-i)*y)/g,x=Math.sin(i*y)/g;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=l*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,i=0,s=0){G.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Kv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Kv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*s),y=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*g+h*m-d*y,this.y=s+p*y+d*g-f*m,this.z=l+p*m+f*y-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Fd.copy(this).projectOnVector(e),this.sub(Fd)}reflect(e){return this.sub(Fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(qn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fd=new G,Kv=new Dl;class Ul{constructor(e=new G(1/0,1/0,1/0),i=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ac.copy(s.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),rc.subVectors(this.max,pl),Vs.subVectors(e.a,pl),Xs.subVectors(e.b,pl),ks.subVectors(e.c,pl),ir.subVectors(Xs,Vs),ar.subVectors(ks,Xs),Fr.subVectors(Vs,ks);let i=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-Fr.z,Fr.y,ir.z,0,-ir.x,ar.z,0,-ar.x,Fr.z,0,-Fr.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-Fr.y,Fr.x,0];return!Hd(i,Vs,Xs,ks,rc)||(i=[1,0,0,0,1,0,0,0,1],!Hd(i,Vs,Xs,ks,rc))?!1:(sc.crossVectors(ir,ar),i=[sc.x,sc.y,sc.z],Hd(i,Vs,Xs,ks,rc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new G,new G,new G,new G,new G,new G,new G,new G],Li=new G,ac=new Ul,Vs=new G,Xs=new G,ks=new G,ir=new G,ar=new G,Fr=new G,pl=new G,rc=new G,sc=new G,Hr=new G;function Hd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Hr.fromArray(o,f);const d=l.x*Math.abs(Hr.x)+l.y*Math.abs(Hr.y)+l.z*Math.abs(Hr.z),p=e.dot(Hr),g=i.dot(Hr),y=s.dot(Hr);if(Math.max(-Math.max(p,g,y),Math.min(p,g,y))>d)return!1}return!0}const bT=new Ul,ml=new G,Gd=new G;class Nl{constructor(e=new G,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):bT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Gd)),this.expandByPoint(ml.copy(e.center).sub(Gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ya=new G,Vd=new G,oc=new G,rr=new G,Xd=new G,lc=new G,kd=new G;class pm{constructor(e=new G,i=new G(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Vd.copy(e).add(i).multiplyScalar(.5),oc.copy(i).sub(e).normalize(),rr.copy(this.origin).sub(Vd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(oc),d=rr.dot(this.direction),p=-rr.dot(oc),g=rr.lengthSq(),y=Math.abs(1-h*h);let m,x,M,E;if(y>0)if(m=h*p-d,x=h*d-p,E=f*y,m>=0)if(x>=-E)if(x<=E){const T=1/y;m*=T,x*=T,M=m*(m+h*x+2*d)+x*(h*m+x+2*p)+g}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;else x<=-E?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+g):x<=E?(m=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+g):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+g);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Vd).addScaledVector(oc,x),M}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const s=ya.dot(this.direction),l=ya.dot(ya)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const g=1/this.direction.x,y=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),y>=0?(f=(e.min.y-x.y)*y,h=(e.max.y-x.y)*y):(f=(e.max.y-x.y)*y,h=(e.min.y-x.y)*y),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,s,l,f){Xd.subVectors(i,e),lc.subVectors(s,e),kd.crossVectors(Xd,lc);let h=this.direction.dot(kd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;rr.subVectors(this.origin,e);const p=d*this.direction.dot(lc.crossVectors(rr,lc));if(p<0)return null;const g=d*this.direction.dot(Xd.cross(rr));if(g<0||p+g>h)return null;const y=-d*rr.dot(kd);return y<0?null:this.at(y/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,i,s,l,f,h,d,p,g,y,m,x,M,E,T,S){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,g,y,m,x,M,E,T,S)}set(e,i,s,l,f,h,d,p,g,y,m,x,M,E,T,S){const v=this.elements;return v[0]=e,v[4]=i,v[8]=s,v[12]=l,v[1]=f,v[5]=h,v[9]=d,v[13]=p,v[2]=g,v[6]=y,v[10]=m,v[14]=x,v[3]=M,v[7]=E,v[11]=T,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/qs.setFromMatrixColumn(e,0).length(),f=1/qs.setFromMatrixColumn(e,1).length(),h=1/qs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),g=Math.sin(l),y=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=h*y,M=h*m,E=d*y,T=d*m;i[0]=p*y,i[4]=-p*m,i[8]=g,i[1]=M+E*g,i[5]=x-T*g,i[9]=-d*p,i[2]=T-x*g,i[6]=E+M*g,i[10]=h*p}else if(e.order==="YXZ"){const x=p*y,M=p*m,E=g*y,T=g*m;i[0]=x+T*d,i[4]=E*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*y,i[9]=-d,i[2]=M*d-E,i[6]=T+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*y,M=p*m,E=g*y,T=g*m;i[0]=x-T*d,i[4]=-h*m,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*y,i[9]=T-x*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*y,M=h*m,E=d*y,T=d*m;i[0]=p*y,i[4]=E*g-M,i[8]=x*g+T,i[1]=p*m,i[5]=T*g+x,i[9]=M*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*g,E=d*p,T=d*g;i[0]=p*y,i[4]=T-x*m,i[8]=E*m+M,i[1]=m,i[5]=h*y,i[9]=-d*y,i[2]=-g*y,i[6]=M*m+E,i[10]=x-T*m}else if(e.order==="XZY"){const x=h*p,M=h*g,E=d*p,T=d*g;i[0]=p*y,i[4]=-m,i[8]=g*y,i[1]=x*m+T,i[5]=h*y,i[9]=M*m-E,i[2]=E*m-M,i[6]=d*y,i[10]=T*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AT,e,RT)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),sr.crossVectors(s,ci),sr.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),sr.crossVectors(s,ci)),sr.normalize(),uc.crossVectors(ci,sr),l[0]=sr.x,l[4]=uc.x,l[8]=ci.x,l[1]=sr.y,l[5]=uc.y,l[9]=ci.y,l[2]=sr.z,l[6]=uc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],y=s[1],m=s[5],x=s[9],M=s[13],E=s[2],T=s[6],S=s[10],v=s[14],L=s[3],N=s[7],R=s[11],V=s[15],B=l[0],z=l[4],I=l[8],D=l[12],C=l[1],F=l[5],it=l[9],at=l[13],ht=l[2],ct=l[6],k=l[10],rt=l[14],J=l[3],yt=l[7],St=l[11],Ht=l[15];return f[0]=h*B+d*C+p*ht+g*J,f[4]=h*z+d*F+p*ct+g*yt,f[8]=h*I+d*it+p*k+g*St,f[12]=h*D+d*at+p*rt+g*Ht,f[1]=y*B+m*C+x*ht+M*J,f[5]=y*z+m*F+x*ct+M*yt,f[9]=y*I+m*it+x*k+M*St,f[13]=y*D+m*at+x*rt+M*Ht,f[2]=E*B+T*C+S*ht+v*J,f[6]=E*z+T*F+S*ct+v*yt,f[10]=E*I+T*it+S*k+v*St,f[14]=E*D+T*at+S*rt+v*Ht,f[3]=L*B+N*C+R*ht+V*J,f[7]=L*z+N*F+R*ct+V*yt,f[11]=L*I+N*it+R*k+V*St,f[15]=L*D+N*at+R*rt+V*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],y=e[2],m=e[6],x=e[10],M=e[14],E=e[3],T=e[7],S=e[11],v=e[15];return E*(+f*p*m-l*g*m-f*d*x+s*g*x+l*d*M-s*p*M)+T*(+i*p*M-i*g*x+f*h*x-l*h*M+l*g*y-f*p*y)+S*(+i*g*m-i*d*M-f*h*m+s*h*M+f*d*y-s*g*y)+v*(-l*d*y-i*p*m+i*d*x+l*h*m-s*h*x+s*p*y)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],y=e[8],m=e[9],x=e[10],M=e[11],E=e[12],T=e[13],S=e[14],v=e[15],L=m*S*g-T*x*g+T*p*M-d*S*M-m*p*v+d*x*v,N=E*x*g-y*S*g-E*p*M+h*S*M+y*p*v-h*x*v,R=y*T*g-E*m*g+E*d*M-h*T*M-y*d*v+h*m*v,V=E*m*p-y*T*p-E*d*x+h*T*x+y*d*S-h*m*S,B=i*L+s*N+l*R+f*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return e[0]=L*z,e[1]=(T*x*f-m*S*f-T*l*M+s*S*M+m*l*v-s*x*v)*z,e[2]=(d*S*f-T*p*f+T*l*g-s*S*g-d*l*v+s*p*v)*z,e[3]=(m*p*f-d*x*f-m*l*g+s*x*g+d*l*M-s*p*M)*z,e[4]=N*z,e[5]=(y*S*f-E*x*f+E*l*M-i*S*M-y*l*v+i*x*v)*z,e[6]=(E*p*f-h*S*f-E*l*g+i*S*g+h*l*v-i*p*v)*z,e[7]=(h*x*f-y*p*f+y*l*g-i*x*g-h*l*M+i*p*M)*z,e[8]=R*z,e[9]=(E*m*f-y*T*f-E*s*M+i*T*M+y*s*v-i*m*v)*z,e[10]=(h*T*f-E*d*f+E*s*g-i*T*g-h*s*v+i*d*v)*z,e[11]=(y*d*f-h*m*f-y*s*g+i*m*g+h*s*M-i*d*M)*z,e[12]=V*z,e[13]=(y*T*l-E*m*l+E*s*x-i*T*x-y*s*S+i*m*S)*z,e[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*S-i*d*S)*z,e[15]=(h*m*l-y*d*l+y*s*p-i*m*p-h*s*x+i*d*x)*z,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,g=f*h,y=f*d;return this.set(g*h+s,g*d-l*p,g*p+l*d,0,g*d+l*p,y*d+s,y*p-l*h,0,g*p-l*d,y*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,y=h+h,m=d+d,x=f*g,M=f*y,E=f*m,T=h*y,S=h*m,v=d*m,L=p*g,N=p*y,R=p*m,V=s.x,B=s.y,z=s.z;return l[0]=(1-(T+v))*V,l[1]=(M+R)*V,l[2]=(E-N)*V,l[3]=0,l[4]=(M-R)*B,l[5]=(1-(x+v))*B,l[6]=(S+L)*B,l[7]=0,l[8]=(E+N)*z,l[9]=(S-L)*z,l[10]=(1-(x+T))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=qs.set(l[0],l[1],l[2]).length();const h=qs.set(l[4],l[5],l[6]).length(),d=qs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Oi.copy(this);const g=1/f,y=1/h,m=1/d;return Oi.elements[0]*=g,Oi.elements[1]*=g,Oi.elements[2]*=g,Oi.elements[4]*=y,Oi.elements[5]*=y,Oi.elements[6]*=y,Oi.elements[8]*=m,Oi.elements[9]*=m,Oi.elements[10]*=m,i.setFromRotationMatrix(Oi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=ba){const p=this.elements,g=2*f/(i-e),y=2*f/(s-l),m=(i+e)/(i-e),x=(s+l)/(s-l);let M,E;if(d===ba)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Wc)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=y,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=ba){const p=this.elements,g=1/(i-e),y=1/(s-l),m=1/(h-f),x=(i+e)*g,M=(s+l)*y;let E,T;if(d===ba)E=(h+f)*m,T=-2*m;else if(d===Wc)E=f*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*y,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qs=new G,Oi=new Ye,AT=new G(0,0,0),RT=new G(1,1,1),sr=new G,uc=new G,ci=new G,Qv=new Ye,Jv=new Dl;class ta{constructor(e=0,i=0,s=0,l=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],y=l[9],m=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(qn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-y,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(qn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-qn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(qn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-qn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-y,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Qv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Jv.setFromEuler(this),this.setFromQuaternion(Jv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class _x{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let CT=0;const $v=new G,Ys=new Dl,xa=new Ye,cc=new G,gl=new G,wT=new G,DT=new Dl,ty=new G(1,0,0),ey=new G(0,1,0),ny=new G(0,0,1),iy={type:"added"},UT={type:"removed"},Ws={type:"childadded",child:null},qd={type:"childremoved",child:null};class Cn extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new G,i=new ta,s=new Dl,l=new G(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ye},normalMatrix:{value:new he}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _x,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ys.setFromAxisAngle(e,i),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,i){return Ys.setFromAxisAngle(e,i),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(ty,e)}rotateY(e){return this.rotateOnAxis(ey,e)}rotateZ(e){return this.rotateOnAxis(ny,e)}translateOnAxis(e,i){return $v.copy(e).applyQuaternion(this.quaternion),this.position.add($v.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(ty,e)}translateY(e){return this.translateOnAxis(ey,e)}translateZ(e){return this.translateOnAxis(ny,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cc.copy(e):cc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(gl,cc,this.up):xa.lookAt(cc,gl,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Ys.setFromRotationMatrix(xa),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iy),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(UT),qd.child=e,this.dispatchEvent(qd),qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iy),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,wT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,DT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,y=p.length;g<y;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),y=h(e.images),m=h(e.shapes),x=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),y.length>0&&(s.images=y),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const g in d){const y=d[g];delete y.metadata,p.push(y)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Cn.DEFAULT_UP=new G(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new G,Sa=new G,Yd=new G,Ma=new G,js=new G,Zs=new G,ay=new G,Wd=new G,jd=new G,Zd=new G,Kd=new Ge,Qd=new Ge,Jd=new Ge;class pi{constructor(e=new G,i=new G,s=new G){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),zi.subVectors(e,i),l.cross(zi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){zi.subVectors(l,i),Sa.subVectors(s,i),Yd.subVectors(e,i);const h=zi.dot(zi),d=zi.dot(Sa),p=zi.dot(Yd),g=Sa.dot(Sa),y=Sa.dot(Yd),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(g*p-d*y)*x,E=(h*y-d*p)*x;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Ma)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ma.x),p.addScaledVector(h,Ma.y),p.addScaledVector(d,Ma.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return Kd.setScalar(0),Qd.setScalar(0),Jd.setScalar(0),Kd.fromBufferAttribute(e,i),Qd.fromBufferAttribute(e,s),Jd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Kd,f.x),h.addScaledVector(Qd,f.y),h.addScaledVector(Jd,f.z),h}static isFrontFacing(e,i,s,l){return zi.subVectors(s,i),Sa.subVectors(e,i),zi.cross(Sa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),zi.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return pi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;js.subVectors(l,s),Zs.subVectors(f,s),Wd.subVectors(e,s);const p=js.dot(Wd),g=Zs.dot(Wd);if(p<=0&&g<=0)return i.copy(s);jd.subVectors(e,l);const y=js.dot(jd),m=Zs.dot(jd);if(y>=0&&m<=y)return i.copy(l);const x=p*m-y*g;if(x<=0&&p>=0&&y<=0)return h=p/(p-y),i.copy(s).addScaledVector(js,h);Zd.subVectors(e,f);const M=js.dot(Zd),E=Zs.dot(Zd);if(E>=0&&M<=E)return i.copy(f);const T=M*g-p*E;if(T<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(s).addScaledVector(Zs,d);const S=y*E-M*m;if(S<=0&&m-y>=0&&M-E>=0)return ay.subVectors(f,l),d=(m-y)/(m-y+(M-E)),i.copy(l).addScaledVector(ay,d);const v=1/(S+T+x);return h=T*v,d=x*v,i.copy(s).addScaledVector(js,h).addScaledVector(Zs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},fc={h:0,s:0,l:0};function $d(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class de{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=we.workingColorSpace){return this.r=e,this.g=i,this.b=s,we.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=we.workingColorSpace){if(e=mT(e,1),i=qn(i,0,1),s=qn(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=$d(h,f,e+1/3),this.g=$d(h,f,e),this.b=$d(h,f,e-1/3)}return we.toWorkingColorSpace(this,l),this}setStyle(e,i=hi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const s=vx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return we.fromWorkingColorSpace(zn.copy(this),e),Math.round(qn(zn.r*255,0,255))*65536+Math.round(qn(zn.g*255,0,255))*256+Math.round(qn(zn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=we.workingColorSpace){we.fromWorkingColorSpace(zn.copy(this),i);const s=zn.r,l=zn.g,f=zn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,g;const y=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=y<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=y,e}getRGB(e,i=we.workingColorSpace){return we.fromWorkingColorSpace(zn.copy(this),i),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=hi){we.fromWorkingColorSpace(zn.copy(this),e);const i=zn.r,s=zn.g,l=zn.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(or),this.setHSL(or.h+e,or.s+i,or.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(or),e.getHSL(fc);const s=Pd(or.h,fc.h,i),l=Pd(or.s,fc.s,i),f=Pd(or.l,fc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new de;de.NAMES=vx;let NT=0;class gr extends yo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=dr(),this.name="",this.blending=oo,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gp,this.blendDst=_p,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(s.blending=this.blending),this.side!==pr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==gp&&(s.blendSrc=this.blendSrc),this.blendDst!==_p&&(s.blendDst=this.blendDst),this.blendEquation!==jr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jr extends gr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=tx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const un=new G,hc=new le;class Yn{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=em,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)hc.fromBufferAttribute(this,i),hc.applyMatrix3(e),this.setXY(i,hc.x,hc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyMatrix3(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyMatrix4(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyNormalMatrix(e),this.setXYZ(i,un.x,un.y,un.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.transformDirection(e),this.setXYZ(i,un.x,un.y,un.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Ji(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=He(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Ji(i,this.array)),i}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Ji(i,this.array)),i}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Ji(i,this.array)),i}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Ji(i,this.array)),i}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array),f=He(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==em&&(e.usage=this.usage),e}}class yx extends Yn{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class xx extends Yn{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class je extends Yn{constructor(e,i,s){super(new Float32Array(e),i,s)}}let LT=0;const bi=new Ye,tp=new Cn,Ks=new G,fi=new Ul,_l=new Ul,xn=new G;class wn extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(px(e)?xx:yx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new he().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,s){return bi.makeTranslation(e,i,s),this.applyMatrix4(bi),this}scale(e,i,s){return bi.makeScale(e,i,s),this.applyMatrix4(bi),this}lookAt(e){return tp.lookAt(e),tp.updateMatrix(),this.applyMatrix4(tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new je(s,3))}else{for(let s=0,l=i.count;s<l;s++){const f=e[s];i.setXYZ(s,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(fi.min,_l.min),fi.expandByPoint(xn),xn.addVectors(fi.max,_l.max),fi.expandByPoint(xn)):(fi.expandByPoint(_l.min),fi.expandByPoint(_l.max))}fi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)xn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(xn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,y=d.count;g<y;g++)xn.fromBufferAttribute(d,g),p&&(Ks.fromBufferAttribute(e,g),xn.add(Ks)),l=Math.max(l,s.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<s.count;I++)d[I]=new G,p[I]=new G;const g=new G,y=new G,m=new G,x=new le,M=new le,E=new le,T=new G,S=new G;function v(I,D,C){g.fromBufferAttribute(s,I),y.fromBufferAttribute(s,D),m.fromBufferAttribute(s,C),x.fromBufferAttribute(f,I),M.fromBufferAttribute(f,D),E.fromBufferAttribute(f,C),y.sub(g),m.sub(g),M.sub(x),E.sub(x);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(T.copy(y).multiplyScalar(E.y).addScaledVector(m,-M.y).multiplyScalar(F),S.copy(m).multiplyScalar(M.x).addScaledVector(y,-E.x).multiplyScalar(F),d[I].add(T),d[D].add(T),d[C].add(T),p[I].add(S),p[D].add(S),p[C].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let I=0,D=L.length;I<D;++I){const C=L[I],F=C.start,it=C.count;for(let at=F,ht=F+it;at<ht;at+=3)v(e.getX(at+0),e.getX(at+1),e.getX(at+2))}const N=new G,R=new G,V=new G,B=new G;function z(I){V.fromBufferAttribute(l,I),B.copy(V);const D=d[I];N.copy(D),N.sub(V.multiplyScalar(V.dot(D))).normalize(),R.crossVectors(B,D);const F=R.dot(p[I])<0?-1:1;h.setXYZW(I,N.x,N.y,N.z,F)}for(let I=0,D=L.length;I<D;++I){const C=L[I],F=C.start,it=C.count;for(let at=F,ht=F+it;at<ht;at+=3)z(e.getX(at+0)),z(e.getX(at+1)),z(e.getX(at+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Yn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new G,f=new G,h=new G,d=new G,p=new G,g=new G,y=new G,m=new G;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),T=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),y.subVectors(h,f),m.subVectors(l,f),y.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,S),d.add(y),p.add(y),g.add(y),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(S,g.x,g.y,g.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),y.subVectors(h,f),m.subVectors(l,f),y.cross(m),s.setXYZ(x+0,y.x,y.y,y.z),s.setXYZ(x+1,y.x,y.y,y.z),s.setXYZ(x+2,y.x,y.y,y.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)xn.fromBufferAttribute(e,i),xn.normalize(),e.setXYZ(i,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,p){const g=d.array,y=d.itemSize,m=d.normalized,x=new g.constructor(p.length*y);let M=0,E=0;for(let T=0,S=p.length;T<S;T++){d.isInterleavedBufferAttribute?M=p[T]*d.data.stride+d.offset:M=p[T]*y;for(let v=0;v<y;v++)x[E++]=g[M++]}return new Yn(x,y,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new wn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,s);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let y=0,m=g.length;y<m;y++){const x=g[y],M=e(x,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],y=[];for(let m=0,x=g.length;m<x;m++){const M=g[m];y.push(M.toJSON(e.data))}y.length>0&&(l[p]=y,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const g in l){const y=l[g];this.setAttribute(g,y.clone(i))}const f=e.morphAttributes;for(const g in f){const y=[],m=f[g];for(let x=0,M=m.length;x<M;x++)y.push(m[x].clone(i));this.morphAttributes[g]=y}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,y=h.length;g<y;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ry=new Ye,Gr=new pm,dc=new Nl,sy=new G,pc=new G,mc=new G,gc=new G,ep=new G,_c=new G,oy=new G,vc=new G;class an extends Cn{constructor(e=new wn,i=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){_c.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const y=d[p],m=f[p];y!==0&&(ep.fromBufferAttribute(m,e),h?_c.addScaledVector(ep,y):_c.addScaledVector(ep.sub(i),y))}i.add(_c)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(f),Gr.copy(e.ray).recast(e.near),!(dc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(dc,sy)===null||Gr.origin.distanceToSquared(sy)>(e.far-e.near)**2))&&(ry.copy(f).invert(),Gr.copy(e.ray).applyMatrix4(ry),!(s.boundingBox!==null&&Gr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Gr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,y=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=x.length;E<T;E++){const S=x[E],v=h[S.materialIndex],L=Math.max(S.start,M.start),N=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let R=L,V=N;R<V;R+=3){const B=d.getX(R),z=d.getX(R+1),I=d.getX(R+2);l=yc(this,v,e,s,g,y,m,B,z,I),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let S=E,v=T;S<v;S+=3){const L=d.getX(S),N=d.getX(S+1),R=d.getX(S+2);l=yc(this,h,e,s,g,y,m,L,N,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=x.length;E<T;E++){const S=x[E],v=h[S.materialIndex],L=Math.max(S.start,M.start),N=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let R=L,V=N;R<V;R+=3){const B=R,z=R+1,I=R+2;l=yc(this,v,e,s,g,y,m,B,z,I),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let S=E,v=T;S<v;S+=3){const L=S,N=S+1,R=S+2;l=yc(this,h,e,s,g,y,m,L,N,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function OT(o,e,i,s,l,f,h,d){let p;if(e.side===Pn?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===pr,d),p===null)return null;vc.copy(d),vc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(vc);return g<i.near||g>i.far?null:{distance:g,point:vc.clone(),object:o}}function yc(o,e,i,s,l,f,h,d,p,g){o.getVertexPosition(d,pc),o.getVertexPosition(p,mc),o.getVertexPosition(g,gc);const y=OT(o,e,i,s,pc,mc,gc,oy);if(y){const m=new G;pi.getBarycoord(oy,pc,mc,gc,m),l&&(y.uv=pi.getInterpolatedAttribute(l,d,p,g,m,new le)),f&&(y.uv1=pi.getInterpolatedAttribute(f,d,p,g,m,new le)),h&&(y.normal=pi.getInterpolatedAttribute(h,d,p,g,m,new G),y.normal.dot(s.direction)>0&&y.normal.multiplyScalar(-1));const x={a:d,b:p,c:g,normal:new G,materialIndex:0};pi.getNormal(pc,mc,gc,x.normal),y.face=x,y.barycoord=m}return y}class mr extends wn{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],y=[],m=[];let x=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(m,2));function E(T,S,v,L,N,R,V,B,z,I,D){const C=R/z,F=V/I,it=R/2,at=V/2,ht=B/2,ct=z+1,k=I+1;let rt=0,J=0;const yt=new G;for(let St=0;St<k;St++){const Ht=St*F-at;for(let ee=0;ee<ct;ee++){const _e=ee*C-it;yt[T]=_e*L,yt[S]=Ht*N,yt[v]=ht,g.push(yt.x,yt.y,yt.z),yt[T]=0,yt[S]=0,yt[v]=B>0?1:-1,y.push(yt.x,yt.y,yt.z),m.push(ee/z),m.push(1-St/I),rt+=1}}for(let St=0;St<I;St++)for(let Ht=0;Ht<z;Ht++){const ee=x+Ht+ct*St,_e=x+Ht+ct*(St+1),U=x+(Ht+1)+ct*(St+1),q=x+(Ht+1)+ct*St;p.push(ee,_e,q),p.push(_e,U,q),J+=6}d.addGroup(M,J,D),M+=J,x+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const s=_o(o[i]);for(const l in s)e[l]=s[l]}return e}function zT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Sx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:we.workingColorSpace}const PT={clone:_o,merge:kn};var IT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ca extends gr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IT,this.fragmentShader=BT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=zT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Mx extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ba}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new G,ly=new le,uy=new le;class di extends Mx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=nm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nm*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,i){return this.getViewBounds(e,ly,uy),i.subVectors(uy,ly)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Gc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qs=-90,Js=1;class FT extends Cn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new di(Qs,Js,e,i);l.layers=this.layers,this.add(l);const f=new di(Qs,Js,e,i);f.layers=this.layers,this.add(f);const h=new di(Qs,Js,e,i);h.layers=this.layers,this.add(h);const d=new di(Qs,Js,e,i);d.layers=this.layers,this.add(d);const p=new di(Qs,Js,e,i);p.layers=this.layers,this.add(p);const g=new di(Qs,Js,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===ba)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Wc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,y]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,y),e.setRenderTarget(m,x,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Ex extends Wn{constructor(e,i,s,l,f,h,d,p,g,y){e=e!==void 0?e:[],i=i!==void 0?i:ho,super(e,i,s,l,f,h,d,p,g,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class HT extends ts{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Ex(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:$i}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new mr(5,5,5),f=new Ca({name:"CubemapFromEquirect",uniforms:_o(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Pn,blending:fr});f.uniforms.tEquirect.value=i;const h=new an(l,f),d=i.minFilter;return i.minFilter===Qr&&(i.minFilter=$i),new FT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const np=new G,GT=new G,VT=new he;class qr{constructor(e=new G(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=np.subVectors(s,i).cross(GT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(np),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||VT.getNormalMatrix(e),l=this.coplanarPoint(np).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vr=new Nl,xc=new G;class mm{constructor(e=new qr,i=new qr,s=new qr,l=new qr,f=new qr,h=new qr){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ba){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],y=l[5],m=l[6],x=l[7],M=l[8],E=l[9],T=l[10],S=l[11],v=l[12],L=l[13],N=l[14],R=l[15];if(s[0].setComponents(p-f,x-g,S-M,R-v).normalize(),s[1].setComponents(p+f,x+g,S+M,R+v).normalize(),s[2].setComponents(p+h,x+y,S+E,R+L).normalize(),s[3].setComponents(p-h,x-y,S-E,R-L).normalize(),s[4].setComponents(p-d,x-m,S-T,R-N).normalize(),i===ba)s[5].setComponents(p+d,x+m,S+T,R+N).normalize();else if(i===Wc)s[5].setComponents(d,m,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(xc.x=l.normal.x>0?e.max.x:e.min.x,xc.y=l.normal.y>0?e.max.y:e.min.y,xc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tx(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function XT(o){const e=new WeakMap;function i(d,p){const g=d.array,y=d.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,y),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,g){const y=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,y);else{m.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<m.length;M++){const E=m[x],T=m[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,m[x]=T)}m.length=x+1;for(let M=0,E=m.length;M<E;M++){const T=m[M];o.bufferSubData(g,T.start*y.BYTES_PER_ELEMENT,y,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const y=e.get(d);(!y||y.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}class Ll extends wn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),g=d+1,y=p+1,m=e/d,x=i/p,M=[],E=[],T=[],S=[];for(let v=0;v<y;v++){const L=v*x-h;for(let N=0;N<g;N++){const R=N*m-f;E.push(R,-L,0),T.push(0,0,1),S.push(N/d),S.push(1-v/p)}}for(let v=0;v<p;v++)for(let L=0;L<d;L++){const N=L+g*v,R=L+g*(v+1),V=L+1+g*(v+1),B=L+1+g*v;M.push(N,R,B),M.push(R,V,B)}this.setIndex(M),this.setAttribute("position",new je(E,3)),this.setAttribute("normal",new je(T,3)),this.setAttribute("uv",new je(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.widthSegments,e.heightSegments)}}var kT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qT=`#ifdef USE_ALPHAHASH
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
#endif`,YT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KT=`#ifdef USE_AOMAP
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
#endif`,QT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,JT=`#ifdef USE_BATCHING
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
#endif`,$T=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,p1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m1=`vec3 transformedNormal = objectNormal;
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
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,N1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,tb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ab=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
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
#endif`,sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hb=`#ifdef USE_NORMALMAP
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
#endif`,db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_b=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cb=`float getShadowMask() {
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
}`,wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Db=`#ifdef USE_SKINNING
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
#endif`,Ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nb=`#ifdef USE_SKINNING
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
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ob=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ib=`#ifdef USE_TRANSMISSION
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
#endif`,Bb=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kb=`uniform sampler2D t2D;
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
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`#include <common>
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
}`,Kb=`#if DEPTH_PACKING == 3200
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
}`,Qb=`#define DISTANCE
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
}`,Jb=`#define DISTANCE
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eA=`uniform float scale;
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
}`,nA=`uniform vec3 diffuse;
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
}`,iA=`#include <common>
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
}`,aA=`uniform vec3 diffuse;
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
}`,rA=`#define LAMBERT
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
}`,sA=`#define LAMBERT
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
}`,oA=`#define MATCAP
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
}`,lA=`#define MATCAP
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
}`,uA=`#define NORMAL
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
}`,cA=`#define NORMAL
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
}`,fA=`#define PHONG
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
}`,hA=`#define PHONG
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
}`,dA=`#define STANDARD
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
}`,pA=`#define STANDARD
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
}`,mA=`#define TOON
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
}`,gA=`#define TOON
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
}`,_A=`uniform float size;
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
}`,vA=`uniform vec3 diffuse;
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
}`,yA=`#include <common>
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
}`,xA=`uniform vec3 color;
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
}`,SA=`uniform float rotation;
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
}`,MA=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:kT,alphahash_pars_fragment:qT,alphamap_fragment:YT,alphamap_pars_fragment:WT,alphatest_fragment:jT,alphatest_pars_fragment:ZT,aomap_fragment:KT,aomap_pars_fragment:QT,batching_pars_vertex:JT,batching_vertex:$T,begin_vertex:t1,beginnormal_vertex:e1,bsdfs:n1,iridescence_fragment:i1,bumpmap_pars_fragment:a1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:l1,color_fragment:u1,color_pars_fragment:c1,color_pars_vertex:f1,color_vertex:h1,common:d1,cube_uv_reflection_fragment:p1,defaultnormal_vertex:m1,displacementmap_pars_vertex:g1,displacementmap_vertex:_1,emissivemap_fragment:v1,emissivemap_pars_fragment:y1,colorspace_fragment:x1,colorspace_pars_fragment:S1,envmap_fragment:M1,envmap_common_pars_fragment:E1,envmap_pars_fragment:T1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:P1,envmap_vertex:A1,fog_vertex:R1,fog_pars_vertex:C1,fog_fragment:w1,fog_pars_fragment:D1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:N1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:O1,lights_pars_begin:z1,lights_toon_fragment:I1,lights_toon_pars_fragment:B1,lights_phong_fragment:F1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:V1,lights_fragment_begin:X1,lights_fragment_maps:k1,lights_fragment_end:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Z1,map_fragment:K1,map_pars_fragment:Q1,map_particle_fragment:J1,map_particle_pars_fragment:$1,metalnessmap_fragment:tb,metalnessmap_pars_fragment:eb,morphinstance_vertex:nb,morphcolor_vertex:ib,morphnormal_vertex:ab,morphtarget_pars_vertex:rb,morphtarget_vertex:sb,normal_fragment_begin:ob,normal_fragment_maps:lb,normal_pars_fragment:ub,normal_pars_vertex:cb,normal_vertex:fb,normalmap_pars_fragment:hb,clearcoat_normal_fragment_begin:db,clearcoat_normal_fragment_maps:pb,clearcoat_pars_fragment:mb,iridescence_pars_fragment:gb,opaque_fragment:_b,packing:vb,premultiplied_alpha_fragment:yb,project_vertex:xb,dithering_fragment:Sb,dithering_pars_fragment:Mb,roughnessmap_fragment:Eb,roughnessmap_pars_fragment:Tb,shadowmap_pars_fragment:bb,shadowmap_pars_vertex:Ab,shadowmap_vertex:Rb,shadowmask_pars_fragment:Cb,skinbase_vertex:wb,skinning_pars_vertex:Db,skinning_vertex:Ub,skinnormal_vertex:Nb,specularmap_fragment:Lb,specularmap_pars_fragment:Ob,tonemapping_fragment:zb,tonemapping_pars_fragment:Pb,transmission_fragment:Ib,transmission_pars_fragment:Bb,uv_pars_fragment:Fb,uv_pars_vertex:Hb,uv_vertex:Gb,worldpos_vertex:Vb,background_vert:Xb,background_frag:kb,backgroundCube_vert:qb,backgroundCube_frag:Yb,cube_vert:Wb,cube_frag:jb,depth_vert:Zb,depth_frag:Kb,distanceRGBA_vert:Qb,distanceRGBA_frag:Jb,equirect_vert:$b,equirect_frag:tA,linedashed_vert:eA,linedashed_frag:nA,meshbasic_vert:iA,meshbasic_frag:aA,meshlambert_vert:rA,meshlambert_frag:sA,meshmatcap_vert:oA,meshmatcap_frag:lA,meshnormal_vert:uA,meshnormal_frag:cA,meshphong_vert:fA,meshphong_frag:hA,meshphysical_vert:dA,meshphysical_frag:pA,meshtoon_vert:mA,meshtoon_frag:gA,points_vert:_A,points_frag:vA,shadow_vert:yA,shadow_frag:xA,sprite_vert:SA,sprite_frag:MA},Ut={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:kn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:kn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:kn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:kn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:kn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:kn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:kn([Ut.common,Ut.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:kn([Ut.lights,Ut.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Sc={r:0,b:0,g:0},Xr=new ta,EA=new Ye;function TA(o,e,i,s,l,f,h){const d=new de(0);let p=f===!0?0:1,g,y,m=null,x=0,M=null;function E(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?i:e).get(N)),N}function T(L){let N=!1;const R=E(L);R===null?v(d,p):R&&R.isColor&&(v(R,1),N=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?s.buffers.color.setClear(0,0,0,1,h):V==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,N){const R=E(N);R&&(R.isCubeTexture||R.mapping===$c)?(y===void 0&&(y=new an(new mr(1,1,1),new Ca({name:"BackgroundCubeMaterial",uniforms:_o(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(V,B,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(y)),Xr.copy(N.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),y.material.uniforms.envMap.value=R,y.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(EA.makeRotationFromEuler(Xr)),y.material.toneMapped=we.getTransfer(R.colorSpace)!==Fe,(m!==R||x!==R.version||M!==o.toneMapping)&&(y.material.needsUpdate=!0,m=R,x=R.version,M=o.toneMapping),y.layers.enableAll(),L.unshift(y,y.geometry,y.material,0,0,null)):R&&R.isTexture&&(g===void 0&&(g=new an(new Ll(2,2),new Ca({name:"BackgroundMaterial",uniforms:_o(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=R,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=we.getTransfer(R.colorSpace)!==Fe,R.matrixAutoUpdate===!0&&R.updateMatrix(),g.material.uniforms.uvTransform.value.copy(R.matrix),(m!==R||x!==R.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=R,x=R.version,M=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function v(L,N){L.getRGB(Sc,Sx(o)),s.buffers.color.setClear(Sc.r,Sc.g,Sc.b,N,h)}return{getClearColor:function(){return d},setClearColor:function(L,N=1){d.set(L),p=N,v(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,v(d,p)},render:T,addToRenderList:S}}function bA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let f=l,h=!1;function d(C,F,it,at,ht){let ct=!1;const k=m(at,it,F);f!==k&&(f=k,g(f.object)),ct=M(C,at,it,ht),ct&&E(C,at,it,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,R(C,F,it,at),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function p(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function y(C){return o.deleteVertexArray(C)}function m(C,F,it){const at=it.wireframe===!0;let ht=s[C.id];ht===void 0&&(ht={},s[C.id]=ht);let ct=ht[F.id];ct===void 0&&(ct={},ht[F.id]=ct);let k=ct[at];return k===void 0&&(k=x(p()),ct[at]=k),k}function x(C){const F=[],it=[],at=[];for(let ht=0;ht<i;ht++)F[ht]=0,it[ht]=0,at[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:it,attributeDivisors:at,object:C,attributes:{},index:null}}function M(C,F,it,at){const ht=f.attributes,ct=F.attributes;let k=0;const rt=it.getAttributes();for(const J in rt)if(rt[J].location>=0){const St=ht[J];let Ht=ct[J];if(Ht===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Ht=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Ht=C.instanceColor)),St===void 0||St.attribute!==Ht||Ht&&St.data!==Ht.data)return!0;k++}return f.attributesNum!==k||f.index!==at}function E(C,F,it,at){const ht={},ct=F.attributes;let k=0;const rt=it.getAttributes();for(const J in rt)if(rt[J].location>=0){let St=ct[J];St===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Ht={};Ht.attribute=St,St&&St.data&&(Ht.data=St.data),ht[J]=Ht,k++}f.attributes=ht,f.attributesNum=k,f.index=at}function T(){const C=f.newAttributes;for(let F=0,it=C.length;F<it;F++)C[F]=0}function S(C){v(C,0)}function v(C,F){const it=f.newAttributes,at=f.enabledAttributes,ht=f.attributeDivisors;it[C]=1,at[C]===0&&(o.enableVertexAttribArray(C),at[C]=1),ht[C]!==F&&(o.vertexAttribDivisor(C,F),ht[C]=F)}function L(){const C=f.newAttributes,F=f.enabledAttributes;for(let it=0,at=F.length;it<at;it++)F[it]!==C[it]&&(o.disableVertexAttribArray(it),F[it]=0)}function N(C,F,it,at,ht,ct,k){k===!0?o.vertexAttribIPointer(C,F,it,ht,ct):o.vertexAttribPointer(C,F,it,at,ht,ct)}function R(C,F,it,at){T();const ht=at.attributes,ct=it.getAttributes(),k=F.defaultAttributeValues;for(const rt in ct){const J=ct[rt];if(J.location>=0){let yt=ht[rt];if(yt===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),yt!==void 0){const St=yt.normalized,Ht=yt.itemSize,ee=e.get(yt);if(ee===void 0)continue;const _e=ee.buffer,U=ee.type,q=ee.bytesPerElement,mt=U===o.INT||U===o.UNSIGNED_INT||yt.gpuType===lm;if(yt.isInterleavedBufferAttribute){const lt=yt.data,At=lt.stride,wt=yt.offset;if(lt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<J.locationSize;Ft++)v(J.location+Ft,lt.meshPerAttribute);C.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ft=0;Ft<J.locationSize;Ft++)S(J.location+Ft);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let Ft=0;Ft<J.locationSize;Ft++)N(J.location+Ft,Ht/J.locationSize,U,St,At*q,(wt+Ht/J.locationSize*Ft)*q,mt)}else{if(yt.isInstancedBufferAttribute){for(let lt=0;lt<J.locationSize;lt++)v(J.location+lt,yt.meshPerAttribute);C.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let lt=0;lt<J.locationSize;lt++)S(J.location+lt);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let lt=0;lt<J.locationSize;lt++)N(J.location+lt,Ht/J.locationSize,U,St,Ht*q,Ht/J.locationSize*lt*q,mt)}}else if(k!==void 0){const St=k[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(J.location,St);break;case 3:o.vertexAttrib3fv(J.location,St);break;case 4:o.vertexAttrib4fv(J.location,St);break;default:o.vertexAttrib1fv(J.location,St)}}}}L()}function V(){I();for(const C in s){const F=s[C];for(const it in F){const at=F[it];for(const ht in at)y(at[ht].object),delete at[ht];delete F[it]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const F=s[C.id];for(const it in F){const at=F[it];for(const ht in at)y(at[ht].object),delete at[ht];delete F[it]}delete s[C.id]}function z(C){for(const F in s){const it=s[F];if(it[C.id]===void 0)continue;const at=it[C.id];for(const ht in at)y(at[ht].object),delete at[ht];delete it[C.id]}}function I(){D(),h=!0,f!==l&&(f=l,g(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:D,dispose:V,releaseStatesOfGeometry:B,releaseStatesOfProgram:z,initAttributes:T,enableAttribute:S,disableUnusedAttributes:L}}function AA(o,e,i){let s;function l(g){s=g}function f(g,y){o.drawArrays(s,g,y),i.update(y,s,1)}function h(g,y,m){m!==0&&(o.drawArraysInstanced(s,g,y,m),i.update(y,s,m))}function d(g,y,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,y,0,m);let M=0;for(let E=0;E<m;E++)M+=y[E];i.update(M,s,1)}function p(g,y,m,x){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)h(g[E],y[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,y,0,x,0,m);let E=0;for(let T=0;T<m;T++)E+=y[T]*x[T];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function RA(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Ii&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const I=z===wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ra&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ta&&!I)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const y=p(g);y!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",y,"instead."),g=y);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),R=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:V,maxSamples:B}}function CA(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new qr,d=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||l;return l=x,s=m.length,M},this.beginShadows=function(){f=!0,y(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){i=y(m,x,0)},this.setState=function(m,x,M){const E=m.clippingPlanes,T=m.clipIntersection,S=m.clipShadows,v=o.get(m);if(!l||E===null||E.length===0||f&&!S)f?y(null):g();else{const L=f?0:s,N=L*4;let R=v.clippingState||null;p.value=R,R=y(E,x,N,M);for(let V=0;V!==N;++V)R[V]=i[V];v.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function y(m,x,M,E){const T=m!==null?m.length:0;let S=null;if(T!==0){if(S=p.value,E!==!0||S===null){const v=M+T*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<v)&&(S=new Float32Array(v));for(let N=0,R=M;N!==T;++N,R+=4)h.copy(m[N]).applyMatrix4(L,d),h.normal.toArray(S,R),S[R+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function wA(o){let e=new WeakMap;function i(h,d){return d===bp?h.mapping=ho:d===Ap&&(h.mapping=po),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===bp||d===Ap)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new HT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}class DA extends Mx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=y*this.view.offsetY,p=d-y*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ao=4,cy=[.125,.215,.35,.446,.526,.582],Zr=20,ip=new DA,fy=new de;let ap=null,rp=0,sp=0,op=!1;const Yr=(1+Math.sqrt(5))/2,$s=1/Yr,hy=[new G(-Yr,$s,0),new G(Yr,$s,0),new G(-$s,0,Yr),new G($s,0,Yr),new G(0,Yr,-$s),new G(0,Yr,$s),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class im{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){ap=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),sp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,l,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=my(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=py(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ap,rp,sp),this._renderer.xr.enabled=op,e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ap=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),sp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:wl,format:Ii,colorSpace:vo,depthBuffer:!1},l=dy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dy(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UA(f)),this._blurMaterial=NA(f,e,i)}return l}_compileMaterial(e){const i=new an(this._lodPlanes[0],e);this._renderer.compile(i,ip)}_sceneToCubeUV(e,i,s,l){const d=new di(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],y=this._renderer,m=y.autoClear,x=y.toneMapping;y.getClearColor(fy),y.toneMapping=hr,y.autoClear=!1;const M=new Jr({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),E=new an(new mr,M);let T=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,T=!0):(M.color.copy(fy),T=!0);for(let v=0;v<6;v++){const L=v%3;L===0?(d.up.set(0,p[v],0),d.lookAt(g[v],0,0)):L===1?(d.up.set(0,0,p[v]),d.lookAt(0,g[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,g[v]));const N=this._cubeSize;Mc(l,L*N,v>2?N:0,N,N),y.setRenderTarget(l),T&&y.render(E,d),y.render(e,d)}E.geometry.dispose(),E.material.dispose(),y.toneMapping=x,y.autoClear=m,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===ho||e.mapping===po;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=my()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=py());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new an(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;Mc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,ip)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=hy[(l-f-1)%hy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const y=3,m=new an(this._lodPlanes[l],g),x=g.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),T=f/E,S=isFinite(f)?1+Math.floor(y*T):Zr;S>Zr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Zr}`);const v=[];let L=0;for(let z=0;z<Zr;++z){const I=z/T,D=Math.exp(-I*I/2);v.push(D),z===0?L+=D:z<S&&(L+=2*D)}for(let z=0;z<v.length;z++)v[z]=v[z]/L;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=v,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=E,x.mipInt.value=N-s;const R=this._sizeLods[l],V=3*R*(l>N-ao?l-N+ao:0),B=4*(this._cubeSize-R);Mc(i,V,B,3*R,2*R),p.setRenderTarget(i),p.render(m,ip)}}function UA(o){const e=[],i=[],s=[];let l=o;const f=o-ao+1+cy.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ao?p=cy[h-o+ao-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),y=-g,m=1+g,x=[y,y,m,y,m,m,y,y,m,m,y,m],M=6,E=6,T=3,S=2,v=1,L=new Float32Array(T*E*M),N=new Float32Array(S*E*M),R=new Float32Array(v*E*M);for(let B=0;B<M;B++){const z=B%3*2/3-1,I=B>2?0:-1,D=[z,I,0,z+2/3,I,0,z+2/3,I+1,0,z,I,0,z+2/3,I+1,0,z,I+1,0];L.set(D,T*E*B),N.set(x,S*E*B);const C=[B,B,B,B,B,B];R.set(C,v*E*B)}const V=new wn;V.setAttribute("position",new Yn(L,T)),V.setAttribute("uv",new Yn(N,S)),V.setAttribute("faceIndex",new Yn(R,v)),e.push(V),l>ao&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function dy(o,e,i){const s=new ts(o,e,i);return s.texture.mapping=$c,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function NA(o,e,i){const s=new Float32Array(Zr),l=new G(0,1,0);return new Ca({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:gm(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function py(){return new Ca({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gm(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function my(){return new Ca({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function gm(){return`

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
	`}function LA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===bp||p===Ap,y=p===ho||p===po;if(g||y){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new im(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new im(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let y=0;y<g;y++)d[y]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function OA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Tl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function zA(o,e,i,s){const l={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);for(const E in x.morphAttributes){const T=x.morphAttributes[E];for(let S=0,v=T.length;S<v;S++)e.remove(T[S])}x.removeEventListener("dispose",h),delete l[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const E in x)e.update(x[E],o.ARRAY_BUFFER);const M=m.morphAttributes;for(const E in M){const T=M[E];for(let S=0,v=T.length;S<v;S++)e.update(T[S],o.ARRAY_BUFFER)}}function g(m){const x=[],M=m.index,E=m.attributes.position;let T=0;if(M!==null){const L=M.array;T=M.version;for(let N=0,R=L.length;N<R;N+=3){const V=L[N+0],B=L[N+1],z=L[N+2];x.push(V,B,B,z,z,V)}}else if(E!==void 0){const L=E.array;T=E.version;for(let N=0,R=L.length/3-1;N<R;N+=3){const V=N+0,B=N+1,z=N+2;x.push(V,B,B,z,z,V)}}else return;const S=new(px(x)?xx:yx)(x,1);S.version=T;const v=f.get(m);v&&e.remove(v),f.set(m,S)}function y(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:y}}function PA(o,e,i){let s;function l(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function g(x,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,x*h,E),i.update(M,s,E))}function y(x,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,E);let S=0;for(let v=0;v<E;v++)S+=M[v];i.update(S,s,1)}function m(x,M,E,T){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<x.length;v++)g(x[v]/h,M[v],T[v]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,T,0,E);let v=0;for(let L=0;L<E;L++)v+=M[L]*T[L];i.update(v,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=y,this.renderMultiDrawInstances=m}function IA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function BA(o,e,i){const s=new WeakMap,l=new Ge;function f(h,d,p){const g=h.morphTargetInfluences,y=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=y!==void 0?y.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let C=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let R=0;E===!0&&(R=1),T===!0&&(R=2),S===!0&&(R=3);let V=d.attributes.position.count*R,B=1;V>e.maxTextureSize&&(B=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const z=new Float32Array(V*B*4*m),I=new gx(z,V,B,m);I.type=Ta,I.needsUpdate=!0;const D=R*4;for(let F=0;F<m;F++){const it=v[F],at=L[F],ht=N[F],ct=V*B*4*F;for(let k=0;k<it.count;k++){const rt=k*D;E===!0&&(l.fromBufferAttribute(it,k),z[ct+rt+0]=l.x,z[ct+rt+1]=l.y,z[ct+rt+2]=l.z,z[ct+rt+3]=0),T===!0&&(l.fromBufferAttribute(at,k),z[ct+rt+4]=l.x,z[ct+rt+5]=l.y,z[ct+rt+6]=l.z,z[ct+rt+7]=0),S===!0&&(l.fromBufferAttribute(ht,k),z[ct+rt+8]=l.x,z[ct+rt+9]=l.y,z[ct+rt+10]=l.z,z[ct+rt+11]=ht.itemSize===4?l.w:1)}}x={count:m,texture:I,size:new le(V,B)},s.set(d,x),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let S=0;S<g.length;S++)E+=g[S];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function FA(o,e,i,s){let l=new WeakMap;function f(p){const g=s.render.frame,y=p.geometry,m=e.get(p,y);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==g&&(x.update(),l.set(x,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}class bx extends Wn{constructor(e,i,s,l,f,h,d,p,g,y=lo){if(y!==lo&&y!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&y===lo&&(s=$r),s===void 0&&y===go&&(s=mo),super(null,l,f,h,d,p,y,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Bi,this.minFilter=p!==void 0?p:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Ax=new Wn,gy=new bx(1,1),Rx=new gx,Cx=new TT,wx=new Ex,_y=[],vy=[],yy=new Float32Array(16),xy=new Float32Array(9),Sy=new Float32Array(4);function xo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=_y[l];if(f===void 0&&(f=new Float32Array(l),_y[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function dn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function pn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function ef(o,e){let i=vy[e];i===void 0&&(i=new Int32Array(e),vy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function HA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function GA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(dn(i,e))return;o.uniform2fv(this.addr,e),pn(i,e)}}function VA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(dn(i,e))return;o.uniform3fv(this.addr,e),pn(i,e)}}function XA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(dn(i,e))return;o.uniform4fv(this.addr,e),pn(i,e)}}function kA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(dn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),pn(i,e)}else{if(dn(i,s))return;Sy.set(s),o.uniformMatrix2fv(this.addr,!1,Sy),pn(i,s)}}function qA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(dn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),pn(i,e)}else{if(dn(i,s))return;xy.set(s),o.uniformMatrix3fv(this.addr,!1,xy),pn(i,s)}}function YA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(dn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),pn(i,e)}else{if(dn(i,s))return;yy.set(s),o.uniformMatrix4fv(this.addr,!1,yy),pn(i,s)}}function WA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function jA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(dn(i,e))return;o.uniform2iv(this.addr,e),pn(i,e)}}function ZA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(dn(i,e))return;o.uniform3iv(this.addr,e),pn(i,e)}}function KA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(dn(i,e))return;o.uniform4iv(this.addr,e),pn(i,e)}}function QA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function JA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(dn(i,e))return;o.uniform2uiv(this.addr,e),pn(i,e)}}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(dn(i,e))return;o.uniform3uiv(this.addr,e),pn(i,e)}}function tR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(dn(i,e))return;o.uniform4uiv(this.addr,e),pn(i,e)}}function eR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(gy.compareFunction=dx,f=gy):f=Ax,i.setTexture2D(e||f,l)}function nR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Cx,l)}function iR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||wx,l)}function aR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Rx,l)}function rR(o){switch(o){case 5126:return HA;case 35664:return GA;case 35665:return VA;case 35666:return XA;case 35674:return kA;case 35675:return qA;case 35676:return YA;case 5124:case 35670:return WA;case 35667:case 35671:return jA;case 35668:case 35672:return ZA;case 35669:case 35673:return KA;case 5125:return QA;case 36294:return JA;case 36295:return $A;case 36296:return tR;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return nR;case 35680:case 36300:case 36308:case 36293:return iR;case 36289:case 36303:case 36311:case 36292:return aR}}function sR(o,e){o.uniform1fv(this.addr,e)}function oR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function lR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function uR(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function cR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function fR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function hR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function dR(o,e){o.uniform1iv(this.addr,e)}function pR(o,e){o.uniform2iv(this.addr,e)}function mR(o,e){o.uniform3iv(this.addr,e)}function gR(o,e){o.uniform4iv(this.addr,e)}function _R(o,e){o.uniform1uiv(this.addr,e)}function vR(o,e){o.uniform2uiv(this.addr,e)}function yR(o,e){o.uniform3uiv(this.addr,e)}function xR(o,e){o.uniform4uiv(this.addr,e)}function SR(o,e,i){const s=this.cache,l=e.length,f=ef(i,l);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Ax,f[h])}function MR(o,e,i){const s=this.cache,l=e.length,f=ef(i,l);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Cx,f[h])}function ER(o,e,i){const s=this.cache,l=e.length,f=ef(i,l);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||wx,f[h])}function TR(o,e,i){const s=this.cache,l=e.length,f=ef(i,l);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Rx,f[h])}function bR(o){switch(o){case 5126:return sR;case 35664:return oR;case 35665:return lR;case 35666:return uR;case 35674:return cR;case 35675:return fR;case 35676:return hR;case 5124:case 35670:return dR;case 35667:case 35671:return pR;case 35668:case 35672:return mR;case 35669:case 35673:return gR;case 5125:return _R;case 36294:return vR;case 36295:return yR;case 36296:return xR;case 35678:case 36198:case 36298:case 36306:case 35682:return SR;case 35679:case 36299:case 36307:return MR;case 35680:case 36300:case 36308:case 36293:return ER;case 36289:case 36303:case 36311:case 36292:return TR}}class AR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=rR(i.type)}}class RR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=bR(i.type)}}class CR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const lp=/(\w+)(\])?(\[|\.)?/g;function My(o,e){o.seq.push(e),o.map[e.id]=e}function wR(o,e,i){const s=o.name,l=s.length;for(lp.lastIndex=0;;){const f=lp.exec(s),h=lp.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){My(i,g===void 0?new AR(d,o,e):new RR(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new CR(d),My(i,m)),i=m}}}class Vc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);wR(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Ey(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const DR=37297;let UR=0;function NR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Ty=new he;function LR(o){we._getMatrix(Ty,we.workingColorSpace,o);const e=`mat3( ${Ty.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case tf:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function by(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+NR(o.getShaderSource(e),h)}else return l}function OR(o,e){const i=LR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function zR(o,e){let i;switch(e){case QE:i="Linear";break;case JE:i="Reinhard";break;case $E:i="Cineon";break;case tT:i="ACESFilmic";break;case nT:i="AgX";break;case iT:i="Neutral";break;case eT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ec=new G;function PR(){we.getLuminanceCoefficients(Ec);const o=Ec.x.toFixed(4),e=Ec.y.toFixed(4),i=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function BR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function FR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function bl(o){return o!==""}function Ay(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ry(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HR=/^[ \t]*#include +<([\w\d./]+)>/gm;function am(o){return o.replace(HR,VR)}const GR=new Map;function VR(o,e){let i=pe[e];if(i===void 0){const s=GR.get(e);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return am(i)}const XR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cy(o){return o.replace(XR,kR)}function kR(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function wy(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===$y?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===DE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function YR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case $c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function jR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case tx:e="ENVMAP_BLENDING_MULTIPLY";break;case ZE:e="ENVMAP_BLENDING_MIX";break;case KE:e="ENVMAP_BLENDING_ADD";break}return e}function ZR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function KR(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=qR(i),g=YR(i),y=WR(i),m=jR(i),x=ZR(i),M=IR(i),E=BR(f),T=l.createProgram();let S,v,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),v.length>0&&(v+=`
`)):(S=[wy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+y:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),v=[wy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+y:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hr?"#define TONE_MAPPING":"",i.toneMapping!==hr?pe.tonemapping_pars_fragment:"",i.toneMapping!==hr?zR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,OR("linearToOutputTexel",i.outputColorSpace),PR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),h=am(h),h=Ay(h,i),h=Ry(h,i),d=am(d),d=Ay(d,i),d=Ry(d,i),h=Cy(h),d=Cy(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",i.glslVersion===Xv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Xv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=L+S+h,R=L+v+d,V=Ey(l,l.VERTEX_SHADER,N),B=Ey(l,l.FRAGMENT_SHADER,R);l.attachShader(T,V),l.attachShader(T,B),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function z(F){if(o.debug.checkShaderErrors){const it=l.getProgramInfoLog(T).trim(),at=l.getShaderInfoLog(V).trim(),ht=l.getShaderInfoLog(B).trim();let ct=!0,k=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,V,B);else{const rt=by(l,V,"vertex"),J=by(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+it+`
`+rt+`
`+J)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(at===""||ht==="")&&(k=!1);k&&(F.diagnostics={runnable:ct,programLog:it,vertexShader:{log:at,prefix:S},fragmentShader:{log:ht,prefix:v}})}l.deleteShader(V),l.deleteShader(B),I=new Vc(l,T),D=FR(l,T)}let I;this.getUniforms=function(){return I===void 0&&z(this),I};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,DR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=UR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=B,this}let QR=0;class JR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new $R(e),i.set(e,s)),s}}class $R{constructor(e){this.id=QR++,this.code=e,this.usedTimes=0}}function t2(o,e,i,s,l,f,h){const d=new _x,p=new JR,g=new Set,y=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(D){return g.add(D),D===0?"uv":`uv${D}`}function S(D,C,F,it,at){const ht=it.fog,ct=at.geometry,k=D.isMeshStandardMaterial?it.environment:null,rt=(D.isMeshStandardMaterial?i:e).get(D.envMap||k),J=rt&&rt.mapping===$c?rt.image.height:null,yt=E[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ht=St!==void 0?St.length:0;let ee=0;ct.morphAttributes.position!==void 0&&(ee=1),ct.morphAttributes.normal!==void 0&&(ee=2),ct.morphAttributes.color!==void 0&&(ee=3);let _e,U,q,mt;if(yt){const Te=Qi[yt];_e=Te.vertexShader,U=Te.fragmentShader}else _e=D.vertexShader,U=D.fragmentShader,p.update(D),q=p.getVertexShaderID(D),mt=p.getFragmentShaderID(D);const lt=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),wt=at.isInstancedMesh===!0,Ft=at.isBatchedMesh===!0,Tt=!!D.map,Rt=!!D.matcap,Ae=!!rt,Z=!!D.aoMap,Qe=!!D.lightMap,ae=!!D.bumpMap,Jt=!!D.normalMap,pt=!!D.displacementMap,Xt=!!D.emissiveMap,Mt=!!D.metalnessMap,O=!!D.roughnessMap,A=D.anisotropy>0,et=D.clearcoat>0,_t=D.dispersion>0,xt=D.iridescence>0,gt=D.sheen>0,Zt=D.transmission>0,Nt=A&&!!D.anisotropyMap,Pt=et&&!!D.clearcoatMap,ye=et&&!!D.clearcoatNormalMap,Et=et&&!!D.clearcoatRoughnessMap,kt=xt&&!!D.iridescenceMap,te=xt&&!!D.iridescenceThicknessMap,ie=gt&&!!D.sheenColorMap,Vt=gt&&!!D.sheenRoughnessMap,ve=!!D.specularMap,ue=!!D.specularColorMap,Ie=!!D.specularIntensityMap,X=Zt&&!!D.transmissionMap,Lt=Zt&&!!D.thicknessMap,ut=!!D.gradientMap,vt=!!D.alphaMap,Ot=D.alphaTest>0,Bt=!!D.alphaHash,se=!!D.extensions;let Ze=hr;D.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ze=o.toneMapping);const mn={shaderID:yt,shaderType:D.type,shaderName:D.name,vertexShader:_e,fragmentShader:U,defines:D.defines,customVertexShaderID:q,customFragmentShaderID:mt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Ft,batchingColor:Ft&&at._colorsTexture!==null,instancing:wt,instancingColor:wt&&at.instanceColor!==null,instancingMorph:wt&&at.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:vo,alphaToCoverage:!!D.alphaToCoverage,map:Tt,matcap:Rt,envMap:Ae,envMapMode:Ae&&rt.mapping,envMapCubeUVHeight:J,aoMap:Z,lightMap:Qe,bumpMap:ae,normalMap:Jt,displacementMap:x&&pt,emissiveMap:Xt,normalMapObjectSpace:Jt&&D.normalMapType===oT,normalMapTangentSpace:Jt&&D.normalMapType===hx,metalnessMap:Mt,roughnessMap:O,anisotropy:A,anisotropyMap:Nt,clearcoat:et,clearcoatMap:Pt,clearcoatNormalMap:ye,clearcoatRoughnessMap:Et,dispersion:_t,iridescence:xt,iridescenceMap:kt,iridescenceThicknessMap:te,sheen:gt,sheenColorMap:ie,sheenRoughnessMap:Vt,specularMap:ve,specularColorMap:ue,specularIntensityMap:Ie,transmission:Zt,transmissionMap:X,thicknessMap:Lt,gradientMap:ut,opaque:D.transparent===!1&&D.blending===oo&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:Bt,combine:D.combine,mapUv:Tt&&T(D.map.channel),aoMapUv:Z&&T(D.aoMap.channel),lightMapUv:Qe&&T(D.lightMap.channel),bumpMapUv:ae&&T(D.bumpMap.channel),normalMapUv:Jt&&T(D.normalMap.channel),displacementMapUv:pt&&T(D.displacementMap.channel),emissiveMapUv:Xt&&T(D.emissiveMap.channel),metalnessMapUv:Mt&&T(D.metalnessMap.channel),roughnessMapUv:O&&T(D.roughnessMap.channel),anisotropyMapUv:Nt&&T(D.anisotropyMap.channel),clearcoatMapUv:Pt&&T(D.clearcoatMap.channel),clearcoatNormalMapUv:ye&&T(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&T(D.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&T(D.iridescenceMap.channel),iridescenceThicknessMapUv:te&&T(D.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&T(D.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&T(D.sheenRoughnessMap.channel),specularMapUv:ve&&T(D.specularMap.channel),specularColorMapUv:ue&&T(D.specularColorMap.channel),specularIntensityMapUv:Ie&&T(D.specularIntensityMap.channel),transmissionMapUv:X&&T(D.transmissionMap.channel),thicknessMapUv:Lt&&T(D.thicknessMap.channel),alphaMapUv:vt&&T(D.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Jt||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:at.isPoints===!0&&!!ct.attributes.uv&&(Tt||vt),fog:!!ht,useFog:D.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:At,skinning:at.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ee,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Tt&&D.map.isVideoTexture===!0&&we.getTransfer(D.map.colorSpace)===Fe,decodeVideoTextureEmissive:Xt&&D.emissiveMap.isVideoTexture===!0&&we.getTransfer(D.emissiveMap.colorSpace)===Fe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Pi,flipSided:D.side===Pn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:se&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&D.extensions.multiDraw===!0||Ft)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return mn.vertexUv1s=g.has(1),mn.vertexUv2s=g.has(2),mn.vertexUv3s=g.has(3),g.clear(),mn}function v(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const F in D.defines)C.push(F),C.push(D.defines[F]);return D.isRawShaderMaterial===!1&&(L(C,D),N(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function L(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function N(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function R(D){const C=E[D.type];let F;if(C){const it=Qi[C];F=PT.clone(it.uniforms)}else F=D.uniforms;return F}function V(D,C){let F;for(let it=0,at=y.length;it<at;it++){const ht=y[it];if(ht.cacheKey===C){F=ht,++F.usedTimes;break}}return F===void 0&&(F=new KR(o,C,D,f),y.push(F)),F}function B(D){if(--D.usedTimes===0){const C=y.indexOf(D);y[C]=y[y.length-1],y.pop(),D.destroy()}}function z(D){p.remove(D)}function I(){p.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:R,acquireProgram:V,releaseProgram:B,releaseShaderCache:z,programs:y,dispose:I}}function e2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function n2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Dy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Uy(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,x,M,E,T,S){let v=o[e];return v===void 0?(v={id:m.id,object:m,geometry:x,material:M,groupOrder:E,renderOrder:m.renderOrder,z:T,group:S},o[e]=v):(v.id=m.id,v.object=m,v.geometry=x,v.material=M,v.groupOrder=E,v.renderOrder=m.renderOrder,v.z=T,v.group=S),e++,v}function d(m,x,M,E,T,S){const v=h(m,x,M,E,T,S);M.transmission>0?s.push(v):M.transparent===!0?l.push(v):i.push(v)}function p(m,x,M,E,T,S){const v=h(m,x,M,E,T,S);M.transmission>0?s.unshift(v):M.transparent===!0?l.unshift(v):i.unshift(v)}function g(m,x){i.length>1&&i.sort(m||n2),s.length>1&&s.sort(x||Dy),l.length>1&&l.sort(x||Dy)}function y(){for(let m=e,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:y,sort:g}}function i2(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new Uy,o.set(s,[h])):l>=f.length?(h=new Uy,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function a2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new G,color:new de};break;case"SpotLight":i={position:new G,direction:new G,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new G,color:new de,distance:0,decay:0};break;case"HemisphereLight":i={direction:new G,skyColor:new de,groundColor:new de};break;case"RectAreaLight":i={color:new de,position:new G,halfWidth:new G,halfHeight:new G};break}return o[e.id]=i,i}}}function r2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let s2=0;function o2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function l2(o){const e=new a2,i=r2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new G);const l=new G,f=new Ye,h=new Ye;function d(g){let y=0,m=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,E=0,T=0,S=0,v=0,L=0,N=0,R=0,V=0,B=0,z=0;g.sort(o2);for(let D=0,C=g.length;D<C;D++){const F=g[D],it=F.color,at=F.intensity,ht=F.distance,ct=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)y+=it.r*at,m+=it.g*at,x+=it.b*at;else if(F.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(F.sh.coefficients[k],at);z++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,J=i.get(F);J.shadowIntensity=rt.intensity,J.shadowBias=rt.bias,J.shadowNormalBias=rt.normalBias,J.shadowRadius=rt.radius,J.shadowMapSize=rt.mapSize,s.directionalShadow[M]=J,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=F.shadow.matrix,L++}s.directional[M]=k,M++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(it).multiplyScalar(at),k.distance=ht,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,s.spot[T]=k;const rt=F.shadow;if(F.map&&(s.spotLightMap[V]=F.map,V++,rt.updateMatrices(F),F.castShadow&&B++),s.spotLightMatrix[T]=rt.matrix,F.castShadow){const J=i.get(F);J.shadowIntensity=rt.intensity,J.shadowBias=rt.bias,J.shadowNormalBias=rt.normalBias,J.shadowRadius=rt.radius,J.shadowMapSize=rt.mapSize,s.spotShadow[T]=J,s.spotShadowMap[T]=ct,R++}T++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(it).multiplyScalar(at),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),s.rectArea[S]=k,S++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const rt=F.shadow,J=i.get(F);J.shadowIntensity=rt.intensity,J.shadowBias=rt.bias,J.shadowNormalBias=rt.normalBias,J.shadowRadius=rt.radius,J.shadowMapSize=rt.mapSize,J.shadowCameraNear=rt.camera.near,J.shadowCameraFar=rt.camera.far,s.pointShadow[E]=J,s.pointShadowMap[E]=ct,s.pointShadowMatrix[E]=F.shadow.matrix,N++}s.point[E]=k,E++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(at),k.groundColor.copy(F.groundColor).multiplyScalar(at),s.hemi[v]=k,v++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2)),s.ambient[0]=y,s.ambient[1]=m,s.ambient[2]=x;const I=s.hash;(I.directionalLength!==M||I.pointLength!==E||I.spotLength!==T||I.rectAreaLength!==S||I.hemiLength!==v||I.numDirectionalShadows!==L||I.numPointShadows!==N||I.numSpotShadows!==R||I.numSpotMaps!==V||I.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=E,s.hemi.length=v,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+V-B,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=z,I.directionalLength=M,I.pointLength=E,I.spotLength=T,I.rectAreaLength=S,I.hemiLength=v,I.numDirectionalShadows=L,I.numPointShadows=N,I.numSpotShadows=R,I.numSpotMaps=V,I.numLightProbes=z,s.version=s2++)}function p(g,y){let m=0,x=0,M=0,E=0,T=0;const S=y.matrixWorldInverse;for(let v=0,L=g.length;v<L;v++){const N=g[v];if(N.isDirectionalLight){const R=s.directional[m];R.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(S),m++}else if(N.isSpotLight){const R=s.spot[M];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(S),R.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const R=s.rectArea[E];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(S),h.identity(),f.copy(N.matrixWorld),f.premultiply(S),h.extractRotation(f),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(h),R.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const R=s.point[x];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(S),x++}else if(N.isHemisphereLight){const R=s.hemi[T];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(S),T++}}}return{setup:d,setupView:p,state:s}}function Ny(o){const e=new l2(o),i=[],s=[];function l(y){g.camera=y,i.length=0,s.length=0}function f(y){i.push(y)}function h(y){s.push(y)}function d(){e.setup(i)}function p(y){e.setupView(i,y)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function u2(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Ny(o),e.set(l,[d])):f>=h.length?(d=new Ny(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class c2 extends gr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f2 extends gr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d2=`uniform sampler2D shadow_pass;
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
}`;function p2(o,e,i){let s=new mm;const l=new le,f=new le,h=new Ge,d=new c2({depthPacking:sT}),p=new f2,g={},y=i.maxTextureSize,m={[pr]:Pn,[Pn]:pr,[Pi]:Pi},x=new Ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:h2,fragmentShader:d2}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new wn;E.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new an(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$y;let v=this.type;this.render=function(B,z,I){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),it=o.state;it.setBlending(fr),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const at=v!==Ea&&this.type===Ea,ht=v===Ea&&this.type!==Ea;for(let ct=0,k=B.length;ct<k;ct++){const rt=B[ct],J=rt.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const yt=J.getFrameExtents();if(l.multiply(yt),f.copy(J.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(f.x=Math.floor(y/yt.x),l.x=f.x*yt.x,J.mapSize.x=f.x),l.y>y&&(f.y=Math.floor(y/yt.y),l.y=f.y*yt.y,J.mapSize.y=f.y)),J.map===null||at===!0||ht===!0){const Ht=this.type!==Ea?{minFilter:Bi,magFilter:Bi}:{};J.map!==null&&J.map.dispose(),J.map=new ts(l.x,l.y,Ht),J.map.texture.name=rt.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const St=J.getViewportCount();for(let Ht=0;Ht<St;Ht++){const ee=J.getViewport(Ht);h.set(f.x*ee.x,f.y*ee.y,f.x*ee.z,f.y*ee.w),it.viewport(h),J.updateMatrices(rt,Ht),s=J.getFrustum(),R(z,I,J.camera,rt,this.type)}J.isPointLightShadow!==!0&&this.type===Ea&&L(J,I),J.needsUpdate=!1}v=this.type,S.needsUpdate=!1,o.setRenderTarget(D,C,F)};function L(B,z){const I=e.update(T);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ts(l.x,l.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(z,null,I,x,T,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(z,null,I,M,T,null)}function N(B,z,I,D){let C=null;const F=I.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(F!==void 0)C=F;else if(C=I.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const it=C.uuid,at=z.uuid;let ht=g[it];ht===void 0&&(ht={},g[it]=ht);let ct=ht[at];ct===void 0&&(ct=C.clone(),ht[at]=ct,z.addEventListener("dispose",V)),C=ct}if(C.visible=z.visible,C.wireframe=z.wireframe,D===Ea?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:m[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const it=o.properties.get(C);it.light=I}return C}function R(B,z,I,D,C){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Ea)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,B.matrixWorld);const at=e.update(B),ht=B.material;if(Array.isArray(ht)){const ct=at.groups;for(let k=0,rt=ct.length;k<rt;k++){const J=ct[k],yt=ht[J.materialIndex];if(yt&&yt.visible){const St=N(B,yt,D,C);B.onBeforeShadow(o,B,z,I,at,St,J),o.renderBufferDirect(I,null,at,St,B,J),B.onAfterShadow(o,B,z,I,at,St,J)}}}else if(ht.visible){const ct=N(B,ht,D,C);B.onBeforeShadow(o,B,z,I,at,ct,null),o.renderBufferDirect(I,null,at,ct,B,null),B.onAfterShadow(o,B,z,I,at,ct,null)}}const it=B.children;for(let at=0,ht=it.length;at<ht;at++)R(it[at],z,I,D,C)}function V(B){B.target.removeEventListener("dispose",V);for(const I in g){const D=g[I],C=B.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const m2={[vp]:yp,[xp]:Ep,[Sp]:Tp,[fo]:Mp,[yp]:vp,[Ep]:xp,[Tp]:Sp,[Mp]:fo};function g2(o,e){function i(){let X=!1;const Lt=new Ge;let ut=null;const vt=new Ge(0,0,0,0);return{setMask:function(Ot){ut!==Ot&&!X&&(o.colorMask(Ot,Ot,Ot,Ot),ut=Ot)},setLocked:function(Ot){X=Ot},setClear:function(Ot,Bt,se,Ze,mn){mn===!0&&(Ot*=Ze,Bt*=Ze,se*=Ze),Lt.set(Ot,Bt,se,Ze),vt.equals(Lt)===!1&&(o.clearColor(Ot,Bt,se,Ze),vt.copy(Lt))},reset:function(){X=!1,ut=null,vt.set(-1,0,0,0)}}}function s(){let X=!1,Lt=!1,ut=null,vt=null,Ot=null;return{setReversed:function(Bt){if(Lt!==Bt){const se=e.get("EXT_clip_control");Lt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Ze=Ot;Ot=null,this.setClear(Ze)}Lt=Bt},getReversed:function(){return Lt},setTest:function(Bt){Bt?lt(o.DEPTH_TEST):At(o.DEPTH_TEST)},setMask:function(Bt){ut!==Bt&&!X&&(o.depthMask(Bt),ut=Bt)},setFunc:function(Bt){if(Lt&&(Bt=m2[Bt]),vt!==Bt){switch(Bt){case vp:o.depthFunc(o.NEVER);break;case yp:o.depthFunc(o.ALWAYS);break;case xp:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case Sp:o.depthFunc(o.EQUAL);break;case Mp:o.depthFunc(o.GEQUAL);break;case Ep:o.depthFunc(o.GREATER);break;case Tp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Bt}},setLocked:function(Bt){X=Bt},setClear:function(Bt){Ot!==Bt&&(Lt&&(Bt=1-Bt),o.clearDepth(Bt),Ot=Bt)},reset:function(){X=!1,ut=null,vt=null,Ot=null,Lt=!1}}}function l(){let X=!1,Lt=null,ut=null,vt=null,Ot=null,Bt=null,se=null,Ze=null,mn=null;return{setTest:function(Te){X||(Te?lt(o.STENCIL_TEST):At(o.STENCIL_TEST))},setMask:function(Te){Lt!==Te&&!X&&(o.stencilMask(Te),Lt=Te)},setFunc:function(Te,We,gn){(ut!==Te||vt!==We||Ot!==gn)&&(o.stencilFunc(Te,We,gn),ut=Te,vt=We,Ot=gn)},setOp:function(Te,We,gn){(Bt!==Te||se!==We||Ze!==gn)&&(o.stencilOp(Te,We,gn),Bt=Te,se=We,Ze=gn)},setLocked:function(Te){X=Te},setClear:function(Te){mn!==Te&&(o.clearStencil(Te),mn=Te)},reset:function(){X=!1,Lt=null,ut=null,vt=null,Ot=null,Bt=null,se=null,Ze=null,mn=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,g=new WeakMap;let y={},m={},x=new WeakMap,M=[],E=null,T=!1,S=null,v=null,L=null,N=null,R=null,V=null,B=null,z=new de(0,0,0),I=0,D=!1,C=null,F=null,it=null,at=null,ht=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,rt=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=rt>=1):J.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=rt>=2);let yt=null,St={};const Ht=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),_e=new Ge().fromArray(Ht),U=new Ge().fromArray(ee);function q(X,Lt,ut,vt){const Ot=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(X,Bt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ut;se++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Lt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Bt}const mt={};mt[o.TEXTURE_2D]=q(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=q(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=q(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=q(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(o.DEPTH_TEST),h.setFunc(fo),ae(!1),Jt(Fv),lt(o.CULL_FACE),Z(fr);function lt(X){y[X]!==!0&&(o.enable(X),y[X]=!0)}function At(X){y[X]!==!1&&(o.disable(X),y[X]=!1)}function wt(X,Lt){return m[X]!==Lt?(o.bindFramebuffer(X,Lt),m[X]=Lt,X===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Lt),X===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Ft(X,Lt){let ut=M,vt=!1;if(X){ut=x.get(Lt),ut===void 0&&(ut=[],x.set(Lt,ut));const Ot=X.textures;if(ut.length!==Ot.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,se=Ot.length;Bt<se;Bt++)ut[Bt]=o.COLOR_ATTACHMENT0+Bt;ut.length=Ot.length,vt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ut)}function Tt(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const Rt={[jr]:o.FUNC_ADD,[NE]:o.FUNC_SUBTRACT,[LE]:o.FUNC_REVERSE_SUBTRACT};Rt[OE]=o.MIN,Rt[zE]=o.MAX;const Ae={[PE]:o.ZERO,[IE]:o.ONE,[BE]:o.SRC_COLOR,[gp]:o.SRC_ALPHA,[kE]:o.SRC_ALPHA_SATURATE,[VE]:o.DST_COLOR,[HE]:o.DST_ALPHA,[FE]:o.ONE_MINUS_SRC_COLOR,[_p]:o.ONE_MINUS_SRC_ALPHA,[XE]:o.ONE_MINUS_DST_COLOR,[GE]:o.ONE_MINUS_DST_ALPHA,[qE]:o.CONSTANT_COLOR,[YE]:o.ONE_MINUS_CONSTANT_COLOR,[WE]:o.CONSTANT_ALPHA,[jE]:o.ONE_MINUS_CONSTANT_ALPHA};function Z(X,Lt,ut,vt,Ot,Bt,se,Ze,mn,Te){if(X===fr){T===!0&&(At(o.BLEND),T=!1);return}if(T===!1&&(lt(o.BLEND),T=!0),X!==UE){if(X!==S||Te!==D){if((v!==jr||R!==jr)&&(o.blendEquation(o.FUNC_ADD),v=jr,R=jr),Te)switch(X){case oo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yc:o.blendFunc(o.ONE,o.ONE);break;case Hv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Gv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case oo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yc:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Hv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Gv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,N=null,V=null,B=null,z.set(0,0,0),I=0,S=X,D=Te}return}Ot=Ot||Lt,Bt=Bt||ut,se=se||vt,(Lt!==v||Ot!==R)&&(o.blendEquationSeparate(Rt[Lt],Rt[Ot]),v=Lt,R=Ot),(ut!==L||vt!==N||Bt!==V||se!==B)&&(o.blendFuncSeparate(Ae[ut],Ae[vt],Ae[Bt],Ae[se]),L=ut,N=vt,V=Bt,B=se),(Ze.equals(z)===!1||mn!==I)&&(o.blendColor(Ze.r,Ze.g,Ze.b,mn),z.copy(Ze),I=mn),S=X,D=!1}function Qe(X,Lt){X.side===Pi?At(o.CULL_FACE):lt(o.CULL_FACE);let ut=X.side===Pn;Lt&&(ut=!ut),ae(ut),X.blending===oo&&X.transparent===!1?Z(fr):Z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),f.setMask(X.colorWrite);const vt=X.stencilWrite;d.setTest(vt),vt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Xt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):At(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Jt(X){X!==CE?(lt(o.CULL_FACE),X!==F&&(X===Fv?o.cullFace(o.BACK):X===wE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):At(o.CULL_FACE),F=X}function pt(X){X!==it&&(k&&o.lineWidth(X),it=X)}function Xt(X,Lt,ut){X?(lt(o.POLYGON_OFFSET_FILL),(at!==Lt||ht!==ut)&&(o.polygonOffset(Lt,ut),at=Lt,ht=ut)):At(o.POLYGON_OFFSET_FILL)}function Mt(X){X?lt(o.SCISSOR_TEST):At(o.SCISSOR_TEST)}function O(X){X===void 0&&(X=o.TEXTURE0+ct-1),yt!==X&&(o.activeTexture(X),yt=X)}function A(X,Lt,ut){ut===void 0&&(yt===null?ut=o.TEXTURE0+ct-1:ut=yt);let vt=St[ut];vt===void 0&&(vt={type:void 0,texture:void 0},St[ut]=vt),(vt.type!==X||vt.texture!==Lt)&&(yt!==ut&&(o.activeTexture(ut),yt=ut),o.bindTexture(X,Lt||mt[X]),vt.type=X,vt.texture=Lt)}function et(){const X=St[yt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{o.texSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{o.texStorage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{o.texStorage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.texImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{o.texImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(X){_e.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),_e.copy(X))}function Vt(X){U.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),U.copy(X))}function ve(X,Lt){let ut=g.get(Lt);ut===void 0&&(ut=new WeakMap,g.set(Lt,ut));let vt=ut.get(X);vt===void 0&&(vt=o.getUniformBlockIndex(Lt,X.name),ut.set(X,vt))}function ue(X,Lt){const vt=g.get(Lt).get(X);p.get(Lt)!==vt&&(o.uniformBlockBinding(Lt,vt,X.__bindingPointIndex),p.set(Lt,vt))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),y={},yt=null,St={},m={},x=new WeakMap,M=[],E=null,T=!1,S=null,v=null,L=null,N=null,R=null,V=null,B=null,z=new de(0,0,0),I=0,D=!1,C=null,F=null,it=null,at=null,ht=null,_e.set(0,0,o.canvas.width,o.canvas.height),U.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:lt,disable:At,bindFramebuffer:wt,drawBuffers:Ft,useProgram:Tt,setBlending:Z,setMaterial:Qe,setFlipSided:ae,setCullFace:Jt,setLineWidth:pt,setPolygonOffset:Xt,setScissorTest:Mt,activeTexture:O,bindTexture:A,unbindTexture:et,compressedTexImage2D:_t,compressedTexImage3D:xt,texImage2D:kt,texImage3D:te,updateUBOMapping:ve,uniformBlockBinding:ue,texStorage2D:ye,texStorage3D:Et,texSubImage2D:gt,texSubImage3D:Zt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Pt,scissor:ie,viewport:Vt,reset:Ie}}function Ly(o,e,i,s){const l=_2(s);switch(i){case rx:return o*e;case ox:return o*e;case lx:return o*e*2;case ux:return o*e/l.components*l.byteLength;case fm:return o*e/l.components*l.byteLength;case cx:return o*e*2/l.components*l.byteLength;case hm:return o*e*2/l.components*l.byteLength;case sx:return o*e*3/l.components*l.byteLength;case Ii:return o*e*4/l.components*l.byteLength;case dm:return o*e*4/l.components*l.byteLength;case Pc:case Ic:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Fc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Dp:case Np:return Math.max(o,16)*Math.max(e,8)/4;case wp:case Up:return Math.max(o,8)*Math.max(e,8)/2;case Lp:case Op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ip:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Fp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case kp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case jp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Zp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Kp:case Qp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case fx:case Jp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case $p:case tm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function _2(o){switch(o){case Ra:case nx:return{byteLength:1,components:1};case Cl:case ix:case wl:return{byteLength:2,components:1};case um:case cm:return{byteLength:2,components:4};case $r:case lm:case Ta:return{byteLength:4,components:1};case ax:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function v2(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new le,y=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return M?new OffscreenCanvas(O,A):jc("canvas")}function T(O,A,et){let _t=1;const xt=Mt(O);if((xt.width>et||xt.height>et)&&(_t=et/Math.max(xt.width,xt.height)),_t<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const gt=Math.floor(_t*xt.width),Zt=Math.floor(_t*xt.height);m===void 0&&(m=E(gt,Zt));const Nt=A?E(gt,Zt):m;return Nt.width=gt,Nt.height=Zt,Nt.getContext("2d").drawImage(O,0,0,gt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+gt+"x"+Zt+")."),Nt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),O;return O}function S(O){return O.generateMipmaps}function v(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,A,et,_t,xt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let gt=A;if(A===o.RED&&(et===o.FLOAT&&(gt=o.R32F),et===o.HALF_FLOAT&&(gt=o.R16F),et===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.R8UI),et===o.UNSIGNED_SHORT&&(gt=o.R16UI),et===o.UNSIGNED_INT&&(gt=o.R32UI),et===o.BYTE&&(gt=o.R8I),et===o.SHORT&&(gt=o.R16I),et===o.INT&&(gt=o.R32I)),A===o.RG&&(et===o.FLOAT&&(gt=o.RG32F),et===o.HALF_FLOAT&&(gt=o.RG16F),et===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RG8UI),et===o.UNSIGNED_SHORT&&(gt=o.RG16UI),et===o.UNSIGNED_INT&&(gt=o.RG32UI),et===o.BYTE&&(gt=o.RG8I),et===o.SHORT&&(gt=o.RG16I),et===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),et===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),et===o.UNSIGNED_INT&&(gt=o.RGB32UI),et===o.BYTE&&(gt=o.RGB8I),et===o.SHORT&&(gt=o.RGB16I),et===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),et===o.UNSIGNED_INT&&(gt=o.RGBA32UI),et===o.BYTE&&(gt=o.RGBA8I),et===o.SHORT&&(gt=o.RGBA16I),et===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&et===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const Zt=xt?tf:we.getTransfer(_t);et===o.FLOAT&&(gt=o.RGBA32F),et===o.HALF_FLOAT&&(gt=o.RGBA16F),et===o.UNSIGNED_BYTE&&(gt=Zt===Fe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function R(O,A){let et;return O?A===null||A===$r||A===mo?et=o.DEPTH24_STENCIL8:A===Ta?et=o.DEPTH32F_STENCIL8:A===Cl&&(et=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$r||A===mo?et=o.DEPTH_COMPONENT24:A===Ta?et=o.DEPTH_COMPONENT32F:A===Cl&&(et=o.DEPTH_COMPONENT16),et}function V(O,A){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bi&&O.minFilter!==$i?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function B(O){const A=O.target;A.removeEventListener("dispose",B),I(A),A.isVideoTexture&&y.delete(A)}function z(O){const A=O.target;A.removeEventListener("dispose",z),C(A)}function I(O){const A=s.get(O);if(A.__webglInit===void 0)return;const et=O.source,_t=x.get(et);if(_t){const xt=_t[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&D(O),Object.keys(_t).length===0&&x.delete(et)}s.remove(O)}function D(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const et=O.source,_t=x.get(et);delete _t[A.__cacheKey],h.memory.textures--}function C(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let xt=0;xt<A.__webglFramebuffer[_t].length;xt++)o.deleteFramebuffer(A.__webglFramebuffer[_t][xt]);else o.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[_t]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const et=O.textures;for(let _t=0,xt=et.length;_t<xt;_t++){const gt=s.get(et[_t]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(et[_t])}s.remove(O)}let F=0;function it(){F=0}function at(){const O=F;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),F+=1,O}function ht(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ct(O,A){const et=s.get(O);if(O.isVideoTexture&&pt(O),O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){const _t=O.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(et,O,A);return}}i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+A)}function k(O,A){const et=s.get(O);if(O.version>0&&et.__version!==O.version){U(et,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+A)}function rt(O,A){const et=s.get(O);if(O.version>0&&et.__version!==O.version){U(et,O,A);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+A)}function J(O,A){const et=s.get(O);if(O.version>0&&et.__version!==O.version){q(et,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+A)}const yt={[Rp]:o.REPEAT,[Kr]:o.CLAMP_TO_EDGE,[Cp]:o.MIRRORED_REPEAT},St={[Bi]:o.NEAREST,[aT]:o.NEAREST_MIPMAP_NEAREST,[ic]:o.NEAREST_MIPMAP_LINEAR,[$i]:o.LINEAR,[zd]:o.LINEAR_MIPMAP_NEAREST,[Qr]:o.LINEAR_MIPMAP_LINEAR},Ht={[lT]:o.NEVER,[pT]:o.ALWAYS,[uT]:o.LESS,[dx]:o.LEQUAL,[cT]:o.EQUAL,[dT]:o.GEQUAL,[fT]:o.GREATER,[hT]:o.NOTEQUAL};function ee(O,A){if(A.type===Ta&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$i||A.magFilter===zd||A.magFilter===ic||A.magFilter===Qr||A.minFilter===$i||A.minFilter===zd||A.minFilter===ic||A.minFilter===Qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,yt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,yt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,yt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,St[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bi||A.minFilter!==ic&&A.minFilter!==Qr||A.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function _e(O,A){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",B));const _t=A.source;let xt=x.get(_t);xt===void 0&&(xt={},x.set(_t,xt));const gt=ht(A);if(gt!==O.__cacheKey){xt[gt]===void 0&&(xt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),xt[gt].usedTimes++;const Zt=xt[O.__cacheKey];Zt!==void 0&&(xt[O.__cacheKey].usedTimes--,Zt.usedTimes===0&&D(A)),O.__cacheKey=gt,O.__webglTexture=xt[gt].texture}return et}function U(O,A,et){let _t=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=o.TEXTURE_3D);const xt=_e(O,A),gt=A.source;i.bindTexture(_t,O.__webglTexture,o.TEXTURE0+et);const Zt=s.get(gt);if(gt.version!==Zt.__version||xt===!0){i.activeTexture(o.TEXTURE0+et);const Nt=we.getPrimaries(we.workingColorSpace),Pt=A.colorSpace===ur?null:we.getPrimaries(A.colorSpace),ye=A.colorSpace===ur||Nt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Et=T(A.image,!1,l.maxTextureSize);Et=Xt(A,Et);const kt=f.convert(A.format,A.colorSpace),te=f.convert(A.type);let ie=N(A.internalFormat,kt,te,A.colorSpace,A.isVideoTexture);ee(_t,A);let Vt;const ve=A.mipmaps,ue=A.isVideoTexture!==!0,Ie=Zt.__version===void 0||xt===!0,X=gt.dataReady,Lt=V(A,Et);if(A.isDepthTexture)ie=R(A.format===go,A.type),Ie&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ie,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,ie,Et.width,Et.height,0,kt,te,null));else if(A.isDataTexture)if(ve.length>0){ue&&Ie&&i.texStorage2D(o.TEXTURE_2D,Lt,ie,ve[0].width,ve[0].height);for(let ut=0,vt=ve.length;ut<vt;ut++)Vt=ve[ut],ue?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Vt.width,Vt.height,kt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ut,ie,Vt.width,Vt.height,0,kt,te,Vt.data);A.generateMipmaps=!1}else ue?(Ie&&i.texStorage2D(o.TEXTURE_2D,Lt,ie,Et.width,Et.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,kt,te,Et.data)):i.texImage2D(o.TEXTURE_2D,0,ie,Et.width,Et.height,0,kt,te,Et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ie,ve[0].width,ve[0].height,Et.depth);for(let ut=0,vt=ve.length;ut<vt;ut++)if(Vt=ve[ut],A.format!==Ii)if(kt!==null)if(ue){if(X)if(A.layerUpdates.size>0){const Ot=Ly(Vt.width,Vt.height,A.format,A.type);for(const Bt of A.layerUpdates){const se=Vt.data.subarray(Bt*Ot/Vt.data.BYTES_PER_ELEMENT,(Bt+1)*Ot/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,Bt,Vt.width,Vt.height,1,kt,se)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Vt.width,Vt.height,Et.depth,kt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,ie,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Vt.width,Vt.height,Et.depth,kt,te,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,ie,Vt.width,Vt.height,Et.depth,0,kt,te,Vt.data)}else{ue&&Ie&&i.texStorage2D(o.TEXTURE_2D,Lt,ie,ve[0].width,ve[0].height);for(let ut=0,vt=ve.length;ut<vt;ut++)Vt=ve[ut],A.format!==Ii?kt!==null?ue?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Vt.width,Vt.height,kt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,ie,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Vt.width,Vt.height,kt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ut,ie,Vt.width,Vt.height,0,kt,te,Vt.data)}else if(A.isDataArrayTexture)if(ue){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ie,Et.width,Et.height,Et.depth),X)if(A.layerUpdates.size>0){const ut=Ly(Et.width,Et.height,A.format,A.type);for(const vt of A.layerUpdates){const Ot=Et.data.subarray(vt*ut/Et.data.BYTES_PER_ELEMENT,(vt+1)*ut/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,kt,te,Ot)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,kt,te,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Et.width,Et.height,Et.depth,0,kt,te,Et.data);else if(A.isData3DTexture)ue?(Ie&&i.texStorage3D(o.TEXTURE_3D,Lt,ie,Et.width,Et.height,Et.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,kt,te,Et.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Et.width,Et.height,Et.depth,0,kt,te,Et.data);else if(A.isFramebufferTexture){if(Ie)if(ue)i.texStorage2D(o.TEXTURE_2D,Lt,ie,Et.width,Et.height);else{let ut=Et.width,vt=Et.height;for(let Ot=0;Ot<Lt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ie,ut,vt,0,kt,te,null),ut>>=1,vt>>=1}}else if(ve.length>0){if(ue&&Ie){const ut=Mt(ve[0]);i.texStorage2D(o.TEXTURE_2D,Lt,ie,ut.width,ut.height)}for(let ut=0,vt=ve.length;ut<vt;ut++)Vt=ve[ut],ue?X&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,kt,te,Vt):i.texImage2D(o.TEXTURE_2D,ut,ie,kt,te,Vt);A.generateMipmaps=!1}else if(ue){if(Ie){const ut=Mt(Et);i.texStorage2D(o.TEXTURE_2D,Lt,ie,ut.width,ut.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,te,Et)}else i.texImage2D(o.TEXTURE_2D,0,ie,kt,te,Et);S(A)&&v(_t),Zt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function q(O,A,et){if(A.image.length!==6)return;const _t=_e(O,A),xt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+et);const gt=s.get(xt);if(xt.version!==gt.__version||_t===!0){i.activeTexture(o.TEXTURE0+et);const Zt=we.getPrimaries(we.workingColorSpace),Nt=A.colorSpace===ur?null:we.getPrimaries(A.colorSpace),Pt=A.colorSpace===ur||Zt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Et=A.image[0]&&A.image[0].isDataTexture,kt=[];for(let vt=0;vt<6;vt++)!ye&&!Et?kt[vt]=T(A.image[vt],!0,l.maxCubemapSize):kt[vt]=Et?A.image[vt].image:A.image[vt],kt[vt]=Xt(A,kt[vt]);const te=kt[0],ie=f.convert(A.format,A.colorSpace),Vt=f.convert(A.type),ve=N(A.internalFormat,ie,Vt,A.colorSpace),ue=A.isVideoTexture!==!0,Ie=gt.__version===void 0||_t===!0,X=xt.dataReady;let Lt=V(A,te);ee(o.TEXTURE_CUBE_MAP,A);let ut;if(ye){ue&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,ve,te.width,te.height);for(let vt=0;vt<6;vt++){ut=kt[vt].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const Bt=ut[Ot];A.format!==Ii?ie!==null?ue?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,Bt.width,Bt.height,ie,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,ve,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,Bt.width,Bt.height,ie,Vt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,ve,Bt.width,Bt.height,0,ie,Vt,Bt.data)}}}else{if(ut=A.mipmaps,ue&&Ie){ut.length>0&&Lt++;const vt=Mt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,ve,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,kt[vt].width,kt[vt].height,ie,Vt,kt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ve,kt[vt].width,kt[vt].height,0,ie,Vt,kt[vt].data);for(let Ot=0;Ot<ut.length;Ot++){const se=ut[Ot].image[vt].image;ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,se.width,se.height,ie,Vt,se.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,ve,se.width,se.height,0,ie,Vt,se.data)}}else{ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ie,Vt,kt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ve,ie,Vt,kt[vt]);for(let Ot=0;Ot<ut.length;Ot++){const Bt=ut[Ot];ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ie,Vt,Bt.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,ve,ie,Vt,Bt.image[vt])}}}S(A)&&v(o.TEXTURE_CUBE_MAP),gt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function mt(O,A,et,_t,xt,gt){const Zt=f.convert(et.format,et.colorSpace),Nt=f.convert(et.type),Pt=N(et.internalFormat,Zt,Nt,et.colorSpace),ye=s.get(A),Et=s.get(et);if(Et.__renderTarget=A,!ye.__hasExternalTextures){const kt=Math.max(1,A.width>>gt),te=Math.max(1,A.height>>gt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,gt,Pt,kt,te,A.depth,0,Zt,Nt,null):i.texImage2D(xt,gt,Pt,kt,te,0,Zt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,xt,Et.__webglTexture,0,ae(A)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,xt,Et.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(O,A,et){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const _t=A.depthTexture,xt=_t&&_t.isDepthTexture?_t.type:null,gt=R(A.stencilBuffer,xt),Zt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ae(A);Jt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,gt,A.width,A.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,O)}else{const _t=A.textures;for(let xt=0;xt<_t.length;xt++){const gt=_t[xt],Zt=f.convert(gt.format,gt.colorSpace),Nt=f.convert(gt.type),Pt=N(gt.internalFormat,Zt,Nt,gt.colorSpace),ye=ae(A);et&&Jt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,Pt,A.width,A.height):Jt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,Pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(A.depthTexture);_t.__renderTarget=A,(!_t.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct(A.depthTexture,0);const xt=_t.__webglTexture,gt=ae(A);if(A.depthTexture.format===lo)Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(A.depthTexture.format===go)Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function wt(O){const A=s.get(O),et=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const _t=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){const xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",xt)};_t.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=_t}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");At(A.__webglFramebuffer,O)}else if(et){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=o.createRenderbuffer(),lt(A.__webglDepthbuffer[_t],O,!1);else{const xt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),lt(A.__webglDepthbuffer,O,!1);else{const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,xt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(O,A,et){const _t=s.get(O);A!==void 0&&mt(_t.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&wt(O)}function Tt(O){const A=O.texture,et=s.get(O),_t=s.get(A);O.addEventListener("dispose",z);const xt=O.textures,gt=O.isWebGLCubeRenderTarget===!0,Zt=xt.length>1;if(Zt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=A.version,h.memory.textures++),gt){et.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0){et.__webglFramebuffer[Nt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)et.__webglFramebuffer[Nt][Pt]=o.createFramebuffer()}else et.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){et.__webglFramebuffer=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)et.__webglFramebuffer[Nt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let Nt=0,Pt=xt.length;Nt<Pt;Nt++){const ye=s.get(xt[Nt]);ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Jt(O)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Nt=0;Nt<xt.length;Nt++){const Pt=xt[Nt];et.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt]);const ye=f.convert(Pt.format,Pt.colorSpace),Et=f.convert(Pt.type),kt=N(Pt.internalFormat,ye,Et,Pt.colorSpace,O.isXRRenderTarget===!0),te=ae(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,kt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(et.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),ee(o.TEXTURE_CUBE_MAP,A);for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)mt(et.__webglFramebuffer[Nt][Pt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pt);else mt(et.__webglFramebuffer[Nt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);S(A)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Nt=0,Pt=xt.length;Nt<Pt;Nt++){const ye=xt[Nt],Et=s.get(ye);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),ee(o.TEXTURE_2D,ye),mt(et.__webglFramebuffer,O,ye,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),S(ye)&&v(o.TEXTURE_2D)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Nt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,_t.__webglTexture),ee(Nt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)mt(et.__webglFramebuffer[Pt],O,A,o.COLOR_ATTACHMENT0,Nt,Pt);else mt(et.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Nt,0);S(A)&&v(Nt),i.unbindTexture()}O.depthBuffer&&wt(O)}function Rt(O){const A=O.textures;for(let et=0,_t=A.length;et<_t;et++){const xt=A[et];if(S(xt)){const gt=L(O),Zt=s.get(xt).__webglTexture;i.bindTexture(gt,Zt),v(gt),i.unbindTexture()}}}const Ae=[],Z=[];function Qe(O){if(O.samples>0){if(Jt(O)===!1){const A=O.textures,et=O.width,_t=O.height;let xt=o.COLOR_BUFFER_BIT;const gt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(O),Nt=A.length>1;if(Nt)for(let Pt=0;Pt<A.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Pt]);const ye=s.get(A[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ye,0)}o.blitFramebuffer(0,0,et,_t,0,0,et,_t,xt,o.NEAREST),p===!0&&(Ae.length=0,Z.length=0,Ae.push(o.COLOR_ATTACHMENT0+Pt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Ae.push(gt),Z.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Z)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ae))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Pt=0;Pt<A.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Pt]);const ye=s.get(A[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,ye,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ae(O){return Math.min(l.maxSamples,O.samples)}function Jt(O){const A=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(O){const A=h.render.frame;y.get(O)!==A&&(y.set(O,A),O.update())}function Xt(O,A){const et=O.colorSpace,_t=O.format,xt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==vo&&et!==ur&&(we.getTransfer(et)===Fe?(_t!==Ii||xt!==Ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),A}function Mt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(g.width=O.naturalWidth||O.width,g.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(g.width=O.displayWidth,g.height=O.displayHeight):(g.width=O.width,g.height=O.height),g}this.allocateTextureUnit=at,this.resetTextureUnits=it,this.setTexture2D=ct,this.setTexture2DArray=k,this.setTexture3D=rt,this.setTextureCube=J,this.rebindTextures=Ft,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Jt}function y2(o,e){function i(s,l=ur){let f;const h=we.getTransfer(l);if(s===Ra)return o.UNSIGNED_BYTE;if(s===um)return o.UNSIGNED_SHORT_4_4_4_4;if(s===cm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ax)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===nx)return o.BYTE;if(s===ix)return o.SHORT;if(s===Cl)return o.UNSIGNED_SHORT;if(s===lm)return o.INT;if(s===$r)return o.UNSIGNED_INT;if(s===Ta)return o.FLOAT;if(s===wl)return o.HALF_FLOAT;if(s===rx)return o.ALPHA;if(s===sx)return o.RGB;if(s===Ii)return o.RGBA;if(s===ox)return o.LUMINANCE;if(s===lx)return o.LUMINANCE_ALPHA;if(s===lo)return o.DEPTH_COMPONENT;if(s===go)return o.DEPTH_STENCIL;if(s===ux)return o.RED;if(s===fm)return o.RED_INTEGER;if(s===cx)return o.RG;if(s===hm)return o.RG_INTEGER;if(s===dm)return o.RGBA_INTEGER;if(s===Pc||s===Ic||s===Bc||s===Fc)if(h===Fe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Pc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ic)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Pc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ic)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Fc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wp||s===Dp||s===Up||s===Np)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===wp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Dp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Np)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Lp||s===Op||s===zp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Lp||s===Op)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===zp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Pp||s===Ip||s===Bp||s===Fp||s===Hp||s===Gp||s===Vp||s===Xp||s===kp||s===qp||s===Yp||s===Wp||s===jp||s===Zp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Pp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ip)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Bp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Fp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Hp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Gp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Vp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Xp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===kp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===qp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Yp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Wp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===jp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Zp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hc||s===Kp||s===Qp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Hc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Kp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Qp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===fx||s===Jp||s===$p||s===tm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Hc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Jp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===$p)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===tm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class x2 extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class cr extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const S2={type:"move"};class up{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const T of e.hand.values()){const S=i.getJointPose(T,s),v=this._getHandJoint(g,T);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const y=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=y.position.distanceTo(m.position),M=.02,E=.005;g.inputState.pinching&&x>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(S2)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new cr;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const M2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E2=`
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

}`;class T2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ca({vertexShader:M2,fragmentShader:E2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new an(new Ll(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b2 extends yo{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,y=null,m=null,x=null,M=null,E=null;const T=new T2,S=i.getContextAttributes();let v=null,L=null;const N=[],R=[],V=new le;let B=null;const z=new di;z.viewport=new Ge;const I=new di;I.viewport=new Ge;const D=[z,I],C=new x2;let F=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=N[U];return q===void 0&&(q=new up,N[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=N[U];return q===void 0&&(q=new up,N[U]=q),q.getGripSpace()},this.getHand=function(U){let q=N[U];return q===void 0&&(q=new up,N[U]=q),q.getHandSpace()};function at(U){const q=R.indexOf(U.inputSource);if(q===-1)return;const mt=N[q];mt!==void 0&&(mt.update(U.inputSource,U.frame,g||h),mt.dispatchEvent({type:U.type,data:U.inputSource}))}function ht(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",ht),l.removeEventListener("inputsourceschange",ct);for(let U=0;U<N.length;U++){const q=R[U];q!==null&&(R[U]=null,N[U].disconnect(q))}F=null,it=null,T.reset(),e.setRenderTarget(v),M=null,x=null,m=null,l=null,L=null,_e.stop(),s.isPresenting=!1,e.setPixelRatio(B),e.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(v=e.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",ht),l.addEventListener("inputsourceschange",ct),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(V),l.renderState.layers===void 0){const q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,q),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new ts(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:Ra,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let q=null,mt=null,lt=null;S.depth&&(lt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,q=S.stencil?go:lo,mt=S.stencil?mo:$r);const At={colorFormat:i.RGBA8,depthFormat:lt,scaleFactor:f};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(At),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new ts(x.textureWidth,x.textureHeight,{format:Ii,type:Ra,depthTexture:new bx(x.textureWidth,x.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),_e.setContext(l),_e.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ct(U){for(let q=0;q<U.removed.length;q++){const mt=U.removed[q],lt=R.indexOf(mt);lt>=0&&(R[lt]=null,N[lt].disconnect(mt))}for(let q=0;q<U.added.length;q++){const mt=U.added[q];let lt=R.indexOf(mt);if(lt===-1){for(let wt=0;wt<N.length;wt++)if(wt>=R.length){R.push(mt),lt=wt;break}else if(R[wt]===null){R[wt]=mt,lt=wt;break}if(lt===-1)break}const At=N[lt];At&&At.connect(mt)}}const k=new G,rt=new G;function J(U,q,mt){k.setFromMatrixPosition(q.matrixWorld),rt.setFromMatrixPosition(mt.matrixWorld);const lt=k.distanceTo(rt),At=q.projectionMatrix.elements,wt=mt.projectionMatrix.elements,Ft=At[14]/(At[10]-1),Tt=At[14]/(At[10]+1),Rt=(At[9]+1)/At[5],Ae=(At[9]-1)/At[5],Z=(At[8]-1)/At[0],Qe=(wt[8]+1)/wt[0],ae=Ft*Z,Jt=Ft*Qe,pt=lt/(-Z+Qe),Xt=pt*-Z;if(q.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Xt),U.translateZ(pt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),At[10]===-1)U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Mt=Ft+pt,O=Tt+pt,A=ae-Xt,et=Jt+(lt-Xt),_t=Rt*Tt/O*Mt,xt=Ae*Tt/O*Mt;U.projectionMatrix.makePerspective(A,et,_t,xt,Mt,O),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function yt(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let q=U.near,mt=U.far;T.texture!==null&&(T.depthNear>0&&(q=T.depthNear),T.depthFar>0&&(mt=T.depthFar)),C.near=I.near=z.near=q,C.far=I.far=z.far=mt,(F!==C.near||it!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,it=C.far),z.layers.mask=U.layers.mask|2,I.layers.mask=U.layers.mask|4,C.layers.mask=z.layers.mask|I.layers.mask;const lt=U.parent,At=C.cameras;yt(C,lt);for(let wt=0;wt<At.length;wt++)yt(At[wt],lt);At.length===2?J(C,z,I):C.projectionMatrix.copy(z.projectionMatrix),St(U,C,lt)};function St(U,q,mt){mt===null?U.matrix.copy(q.matrixWorld):(U.matrix.copy(mt.matrixWorld),U.matrix.invert(),U.matrix.multiply(q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=nm*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(U){p=U,x!==null&&(x.fixedFoveation=U),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=U)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let Ht=null;function ee(U,q){if(y=q.getViewerPose(g||h),E=q,y!==null){const mt=y.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let lt=!1;mt.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let wt=0;wt<mt.length;wt++){const Ft=mt[wt];let Tt=null;if(M!==null)Tt=M.getViewport(Ft);else{const Ae=m.getViewSubImage(x,Ft);Tt=Ae.viewport,wt===0&&(e.setRenderTargetTextures(L,Ae.colorTexture,x.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(L))}let Rt=D[wt];Rt===void 0&&(Rt=new di,Rt.layers.enable(wt),Rt.viewport=new Ge,D[wt]=Rt),Rt.matrix.fromArray(Ft.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Ft.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),wt===0&&(C.matrix.copy(Rt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(Rt)}const At=l.enabledFeatures;if(At&&At.includes("depth-sensing")){const wt=m.getDepthInformation(mt[0]);wt&&wt.isValid&&wt.texture&&T.init(e,wt,l.renderState)}}for(let mt=0;mt<N.length;mt++){const lt=R[mt],At=N[mt];lt!==null&&At!==void 0&&At.update(lt,q,g||h)}Ht&&Ht(U,q),q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:q}),E=null}const _e=new Tx;_e.setAnimationLoop(ee),this.setAnimationLoop=function(U){Ht=U},this.dispose=function(){}}}const kr=new ta,A2=new Ye;function R2(o,e){function i(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,Sx(o)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function l(S,v,L,N,R){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(S,v):v.isMeshToonMaterial?(f(S,v),m(S,v)):v.isMeshPhongMaterial?(f(S,v),y(S,v)):v.isMeshStandardMaterial?(f(S,v),x(S,v),v.isMeshPhysicalMaterial&&M(S,v,R)):v.isMeshMatcapMaterial?(f(S,v),E(S,v)):v.isMeshDepthMaterial?f(S,v):v.isMeshDistanceMaterial?(f(S,v),T(S,v)):v.isMeshNormalMaterial?f(S,v):v.isLineBasicMaterial?(h(S,v),v.isLineDashedMaterial&&d(S,v)):v.isPointsMaterial?p(S,v,L,N):v.isSpriteMaterial?g(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,i(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===Pn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,i(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===Pn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,i(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,i(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const L=e.get(v),N=L.envMap,R=L.envMapRotation;N&&(S.envMap.value=N,kr.copy(R),kr.x*=-1,kr.y*=-1,kr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),S.envMapRotation.value.setFromMatrix4(A2.makeRotationFromEuler(kr)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,S.aoMapTransform))}function h(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform))}function d(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function p(S,v,L,N){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*L,S.scale.value=N*.5,v.map&&(S.map.value=v.map,i(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function g(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function y(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function m(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function x(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function M(S,v,L){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Pn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,v){v.matcap&&(S.matcap.value=v.matcap)}function T(S,v){const L=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function C2(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,N){const R=N.program;s.uniformBlockBinding(L,R)}function g(L,N){let R=l[L.id];R===void 0&&(E(L),R=y(L),l[L.id]=R,L.addEventListener("dispose",S));const V=N.program;s.updateUBOMapping(L,V);const B=e.render.frame;f[L.id]!==B&&(x(L),f[L.id]=B)}function y(L){const N=m();L.__bindingPointIndex=N;const R=o.createBuffer(),V=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,R),o.bufferData(o.UNIFORM_BUFFER,V,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,R),R}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const N=l[L.id],R=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let B=0,z=R.length;B<z;B++){const I=Array.isArray(R[B])?R[B]:[R[B]];for(let D=0,C=I.length;D<C;D++){const F=I[D];if(M(F,B,D,V)===!0){const it=F.__offset,at=Array.isArray(F.value)?F.value:[F.value];let ht=0;for(let ct=0;ct<at.length;ct++){const k=at[ct],rt=T(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,it+ht,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,ht),ht+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,N,R,V){const B=L.value,z=N+"_"+R;if(V[z]===void 0)return typeof B=="number"||typeof B=="boolean"?V[z]=B:V[z]=B.clone(),!0;{const I=V[z];if(typeof B=="number"||typeof B=="boolean"){if(I!==B)return V[z]=B,!0}else if(I.equals(B)===!1)return I.copy(B),!0}return!1}function E(L){const N=L.uniforms;let R=0;const V=16;for(let z=0,I=N.length;z<I;z++){const D=Array.isArray(N[z])?N[z]:[N[z]];for(let C=0,F=D.length;C<F;C++){const it=D[C],at=Array.isArray(it.value)?it.value:[it.value];for(let ht=0,ct=at.length;ht<ct;ht++){const k=at[ht],rt=T(k),J=R%V,yt=J%rt.boundary,St=J+yt;R+=yt,St!==0&&V-St<rt.storage&&(R+=V-St),it.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=R,R+=rt.storage}}}const B=R%V;return B>0&&(R+=V-B),L.__size=R,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function S(L){const N=L.target;N.removeEventListener("dispose",S);const R=h.indexOf(N.__bindingPointIndex);h.splice(R,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete f[N.id]}function v(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},f={}}return{bind:p,update:g,dispose:v}}class w2{constructor(e={}){const{canvas:i=gT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,v=null;const L=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=hr,this.toneMappingExposure=1;const R=this;let V=!1,B=0,z=0,I=null,D=-1,C=null;const F=new Ge,it=new Ge;let at=null;const ht=new de(0);let ct=0,k=i.width,rt=i.height,J=1,yt=null,St=null;const Ht=new Ge(0,0,k,rt),ee=new Ge(0,0,k,rt);let _e=!1;const U=new mm;let q=!1,mt=!1;const lt=new Ye,At=new Ye,wt=new G,Ft=new Ge,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Ae(){return I===null?J:1}let Z=s;function Qe(w,K){return i.getContext(w,K)}try{const w={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:y,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${om}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),Z===null){const K="webgl2";if(Z=Qe(K,w),Z===null)throw Qe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,Jt,pt,Xt,Mt,O,A,et,_t,xt,gt,Zt,Nt,Pt,ye,Et,kt,te,ie,Vt,ve,ue,Ie,X;function Lt(){ae=new OA(Z),ae.init(),ue=new y2(Z,ae),Jt=new RA(Z,ae,e,ue),pt=new g2(Z,ae),Jt.reverseDepthBuffer&&x&&pt.buffers.depth.setReversed(!0),Xt=new IA(Z),Mt=new e2,O=new v2(Z,ae,pt,Mt,Jt,ue,Xt),A=new wA(R),et=new LA(R),_t=new XT(Z),Ie=new bA(Z,_t),xt=new zA(Z,_t,Xt,Ie),gt=new FA(Z,xt,_t,Xt),ie=new BA(Z,Jt,O),Et=new CA(Mt),Zt=new t2(R,A,et,ae,Jt,Ie,Et),Nt=new R2(R,Mt),Pt=new i2,ye=new u2(ae),te=new TA(R,A,et,pt,gt,M,p),kt=new p2(R,gt,Jt),X=new C2(Z,Xt,Jt,pt),Vt=new AA(Z,ae,Xt),ve=new PA(Z,ae,Xt),Xt.programs=Zt.programs,R.capabilities=Jt,R.extensions=ae,R.properties=Mt,R.renderLists=Pt,R.shadowMap=kt,R.state=pt,R.info=Xt}Lt();const ut=new b2(R,Z);this.xr=ut,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(k,rt,!1))},this.getSize=function(w){return w.set(k,rt)},this.setSize=function(w,K,st=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,rt=K,i.width=Math.floor(w*J),i.height=Math.floor(K*J),st===!0&&(i.style.width=w+"px",i.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(k*J,rt*J).floor()},this.setDrawingBufferSize=function(w,K,st){k=w,rt=K,J=st,i.width=Math.floor(w*st),i.height=Math.floor(K*st),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Ht)},this.setViewport=function(w,K,st,ot){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,K,st,ot),pt.viewport(F.copy(Ht).multiplyScalar(J).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,K,st,ot){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,K,st,ot),pt.scissor(it.copy(ee).multiplyScalar(J).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){pt.setScissorTest(_e=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(w=!0,K=!0,st=!0){let ot=0;if(w){let Q=!1;if(I!==null){const bt=I.texture.format;Q=bt===dm||bt===hm||bt===fm}if(Q){const bt=I.texture.type,zt=bt===Ra||bt===$r||bt===Cl||bt===mo||bt===um||bt===cm,Wt=te.getClearColor(),jt=te.getClearAlpha(),$t=Wt.r,Kt=Wt.g,It=Wt.b;zt?(E[0]=$t,E[1]=Kt,E[2]=It,E[3]=jt,Z.clearBufferuiv(Z.COLOR,0,E)):(T[0]=$t,T[1]=Kt,T[2]=It,T[3]=jt,Z.clearBufferiv(Z.COLOR,0,T))}else ot|=Z.COLOR_BUFFER_BIT}K&&(ot|=Z.DEPTH_BUFFER_BIT),st&&(ot|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Pt.dispose(),ye.dispose(),Mt.dispose(),A.dispose(),et.dispose(),gt.dispose(),Ie.dispose(),X.dispose(),Zt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Dn),ut.removeEventListener("sessionend",Ol),ea.stop()};function vt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const w=Xt.autoReset,K=kt.enabled,st=kt.autoUpdate,ot=kt.needsUpdate,Q=kt.type;Lt(),Xt.autoReset=w,kt.enabled=K,kt.autoUpdate=st,kt.needsUpdate=ot,kt.type=Q}function Bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){const K=w.target;K.removeEventListener("dispose",se),Ze(K)}function Ze(w){mn(w),Mt.remove(w)}function mn(w){const K=Mt.get(w).programs;K!==void 0&&(K.forEach(function(st){Zt.releaseProgram(st)}),w.isShaderMaterial&&Zt.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,st,ot,Q,bt){K===null&&(K=Tt);const zt=Q.isMesh&&Q.matrixWorld.determinant()<0,Wt=af(w,K,st,ot,Q);pt.setMaterial(ot,zt);let jt=st.index,$t=1;if(ot.wireframe===!0){if(jt=xt.getWireframeAttribute(st),jt===void 0)return;$t=2}const Kt=st.drawRange,It=st.attributes.position;let me=Kt.start*$t,Le=(Kt.start+Kt.count)*$t;bt!==null&&(me=Math.max(me,bt.start*$t),Le=Math.min(Le,(bt.start+bt.count)*$t)),jt!==null?(me=Math.max(me,0),Le=Math.min(Le,jt.count)):It!=null&&(me=Math.max(me,0),Le=Math.min(Le,It.count));const Ve=Le-me;if(Ve<0||Ve===1/0)return;Ie.setup(Q,ot,Wt,st,jt);let Un,Ce=Vt;if(jt!==null&&(Un=_t.get(jt),Ce=ve,Ce.setIndex(Un)),Q.isMesh)ot.wireframe===!0?(pt.setLineWidth(ot.wireframeLinewidth*Ae()),Ce.setMode(Z.LINES)):Ce.setMode(Z.TRIANGLES);else if(Q.isLine){let Yt=ot.linewidth;Yt===void 0&&(Yt=1),pt.setLineWidth(Yt*Ae()),Q.isLineSegments?Ce.setMode(Z.LINES):Q.isLineLoop?Ce.setMode(Z.LINE_LOOP):Ce.setMode(Z.LINE_STRIP)}else Q.isPoints?Ce.setMode(Z.POINTS):Q.isSprite&&Ce.setMode(Z.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ce.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Yt=Q._multiDrawStarts,jn=Q._multiDrawCounts,be=Q._multiDrawCount,cn=jt?_t.get(jt).bytesPerElement:1,ti=Mt.get(ot).currentProgram.getUniforms();for(let fn=0;fn<be;fn++)ti.setValue(Z,"_gl_DrawID",fn),Ce.render(Yt[fn]/cn,jn[fn])}else if(Q.isInstancedMesh)Ce.renderInstances(me,Ve,Q.count);else if(st.isInstancedBufferGeometry){const Yt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,jn=Math.min(st.instanceCount,Yt);Ce.renderInstances(me,Ve,jn)}else Ce.render(me,Ve)};function Te(w,K,st){w.transparent===!0&&w.side===Pi&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,ia(w,K,st),w.side=pr,w.needsUpdate=!0,ia(w,K,st),w.side=Pi):ia(w,K,st)}this.compile=function(w,K,st=null){st===null&&(st=w),v=ye.get(st),v.init(K),N.push(v),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),w!==st&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),v.setupLights();const ot=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const bt=Q.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){const Wt=bt[zt];Te(Wt,st,Q),ot.add(Wt)}else Te(bt,st,Q),ot.add(bt)}),N.pop(),v=null,ot},this.compileAsync=function(w,K,st=null){const ot=this.compile(w,K,st);return new Promise(Q=>{function bt(){if(ot.forEach(function(zt){Mt.get(zt).currentProgram.isReady()&&ot.delete(zt)}),ot.size===0){Q(w);return}setTimeout(bt,10)}ae.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let We=null;function gn(w){We&&We(w)}function Dn(){ea.stop()}function Ol(){ea.start()}const ea=new Tx;ea.setAnimationLoop(gn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(w){We=w,ut.setAnimationLoop(w),w===null?ea.stop():ea.start()},ut.addEventListener("sessionstart",Dn),ut.addEventListener("sessionend",Ol),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(K),K=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,K,I),v=ye.get(w,N.length),v.init(K),N.push(v),At.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U.setFromProjectionMatrix(At),mt=this.localClippingEnabled,q=Et.init(this.clippingPlanes,mt),S=Pt.get(w,L.length),S.init(),L.push(S),ut.enabled===!0&&ut.isPresenting===!0){const bt=R.xr.getDepthSensingMesh();bt!==null&&So(bt,K,-1/0,R.sortObjects)}So(w,K,0,R.sortObjects),S.finish(),R.sortObjects===!0&&S.sort(yt,St),Rt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Rt&&te.addToRenderList(S,w),this.info.render.frame++,q===!0&&Et.beginShadows();const st=v.state.shadowsArray;kt.render(st,w,K),q===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=S.opaque,Q=S.transmissive;if(v.setupLights(),K.isArrayCamera){const bt=K.cameras;if(Q.length>0)for(let zt=0,Wt=bt.length;zt<Wt;zt++){const jt=bt[zt];vr(ot,Q,w,jt)}Rt&&te.render(w);for(let zt=0,Wt=bt.length;zt<Wt;zt++){const jt=bt[zt];_r(S,w,jt,jt.viewport)}}else Q.length>0&&vr(ot,Q,w,K),Rt&&te.render(w),_r(S,w,K);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(R,w,K),Ie.resetDefaultState(),D=-1,C=null,N.pop(),N.length>0?(v=N[N.length-1],q===!0&&Et.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function So(w,K,st,ot){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)st=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||U.intersectsSprite(w)){ot&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const zt=gt.update(w),Wt=w.material;Wt.visible&&S.push(w,zt,Wt,st,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||U.intersectsObject(w))){const zt=gt.update(w),Wt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ft.copy(zt.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(Wt)){const jt=zt.groups;for(let $t=0,Kt=jt.length;$t<Kt;$t++){const It=jt[$t],me=Wt[It.materialIndex];me&&me.visible&&S.push(w,zt,me,st,Ft.z,It)}}else Wt.visible&&S.push(w,zt,Wt,st,Ft.z,null)}}const bt=w.children;for(let zt=0,Wt=bt.length;zt<Wt;zt++)So(bt[zt],K,st,ot)}function _r(w,K,st,ot){const Q=w.opaque,bt=w.transmissive,zt=w.transparent;v.setupLightsView(st),q===!0&&Et.setGlobalState(R.clippingPlanes,st),ot&&pt.viewport(F.copy(ot)),Q.length>0&&na(Q,K,st),bt.length>0&&na(bt,K,st),zt.length>0&&na(zt,K,st),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function vr(w,K,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ot.id]===void 0&&(v.state.transmissionRenderTarget[ot.id]=new ts(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?wl:Ra,minFilter:Qr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const bt=v.state.transmissionRenderTarget[ot.id],zt=ot.viewport||F;bt.setSize(zt.z,zt.w);const Wt=R.getRenderTarget();R.setRenderTarget(bt),R.getClearColor(ht),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),Rt&&te.render(st);const jt=R.toneMapping;R.toneMapping=hr;const $t=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),v.setupLightsView(ot),q===!0&&Et.setGlobalState(R.clippingPlanes,ot),na(w,st,ot),O.updateMultisampleRenderTarget(bt),O.updateRenderTargetMipmap(bt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let It=0,me=K.length;It<me;It++){const Le=K[It],Ve=Le.object,Un=Le.geometry,Ce=Le.material,Yt=Le.group;if(Ce.side===Pi&&Ve.layers.test(ot.layers)){const jn=Ce.side;Ce.side=Pn,Ce.needsUpdate=!0,Fi(Ve,st,ot,Un,Ce,Yt),Ce.side=jn,Ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(O.updateMultisampleRenderTarget(bt),O.updateRenderTargetMipmap(bt))}R.setRenderTarget(Wt),R.setClearColor(ht,ct),$t!==void 0&&(ot.viewport=$t),R.toneMapping=jt}function na(w,K,st){const ot=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,bt=w.length;Q<bt;Q++){const zt=w[Q],Wt=zt.object,jt=zt.geometry,$t=ot===null?zt.material:ot,Kt=zt.group;Wt.layers.test(st.layers)&&Fi(Wt,K,st,jt,$t,Kt)}}function Fi(w,K,st,ot,Q,bt){w.onBeforeRender(R,K,st,ot,Q,bt),w.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(R,K,st,ot,w,bt),Q.transparent===!0&&Q.side===Pi&&Q.forceSinglePass===!1?(Q.side=Pn,Q.needsUpdate=!0,R.renderBufferDirect(st,K,ot,Q,w,bt),Q.side=pr,Q.needsUpdate=!0,R.renderBufferDirect(st,K,ot,Q,w,bt),Q.side=Pi):R.renderBufferDirect(st,K,ot,Q,w,bt),w.onAfterRender(R,K,st,ot,Q,bt)}function ia(w,K,st){K.isScene!==!0&&(K=Tt);const ot=Mt.get(w),Q=v.state.lights,bt=v.state.shadowsArray,zt=Q.state.version,Wt=Zt.getParameters(w,Q.state,bt,K,st),jt=Zt.getProgramCacheKey(Wt);let $t=ot.programs;ot.environment=w.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(w.isMeshStandardMaterial?et:A).get(w.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",se),$t=new Map,ot.programs=$t);let Kt=$t.get(jt);if(Kt!==void 0){if(ot.currentProgram===Kt&&ot.lightsStateVersion===zt)return Mo(w,Wt),Kt}else Wt.uniforms=Zt.getUniforms(w),w.onBeforeCompile(Wt,R),Kt=Zt.acquireProgram(Wt,jt),$t.set(jt,Kt),ot.uniforms=Wt.uniforms;const It=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=Et.uniform),Mo(w,Wt),ot.needsLights=Eo(w),ot.lightsStateVersion=zt,ot.needsLights&&(It.ambientLightColor.value=Q.state.ambient,It.lightProbe.value=Q.state.probe,It.directionalLights.value=Q.state.directional,It.directionalLightShadows.value=Q.state.directionalShadow,It.spotLights.value=Q.state.spot,It.spotLightShadows.value=Q.state.spotShadow,It.rectAreaLights.value=Q.state.rectArea,It.ltc_1.value=Q.state.rectAreaLTC1,It.ltc_2.value=Q.state.rectAreaLTC2,It.pointLights.value=Q.state.point,It.pointLightShadows.value=Q.state.pointShadow,It.hemisphereLights.value=Q.state.hemi,It.directionalShadowMap.value=Q.state.directionalShadowMap,It.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,It.spotShadowMap.value=Q.state.spotShadowMap,It.spotLightMatrix.value=Q.state.spotLightMatrix,It.spotLightMap.value=Q.state.spotLightMap,It.pointShadowMap.value=Q.state.pointShadowMap,It.pointShadowMatrix.value=Q.state.pointShadowMatrix),ot.currentProgram=Kt,ot.uniformsList=null,Kt}function wa(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=Vc.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function Mo(w,K){const st=Mt.get(w);st.outputColorSpace=K.outputColorSpace,st.batching=K.batching,st.batchingColor=K.batchingColor,st.instancing=K.instancing,st.instancingColor=K.instancingColor,st.instancingMorph=K.instancingMorph,st.skinning=K.skinning,st.morphTargets=K.morphTargets,st.morphNormals=K.morphNormals,st.morphColors=K.morphColors,st.morphTargetsCount=K.morphTargetsCount,st.numClippingPlanes=K.numClippingPlanes,st.numIntersection=K.numClipIntersection,st.vertexAlphas=K.vertexAlphas,st.vertexTangents=K.vertexTangents,st.toneMapping=K.toneMapping}function af(w,K,st,ot,Q){K.isScene!==!0&&(K=Tt),O.resetTextureUnits();const bt=K.fog,zt=ot.isMeshStandardMaterial?K.environment:null,Wt=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vo,jt=(ot.isMeshStandardMaterial?et:A).get(ot.envMap||zt),$t=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Kt=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),It=!!st.morphAttributes.position,me=!!st.morphAttributes.normal,Le=!!st.morphAttributes.color;let Ve=hr;ot.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ve=R.toneMapping);const Un=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ce=Un!==void 0?Un.length:0,Yt=Mt.get(ot),jn=v.state.lights;if(q===!0&&(mt===!0||w!==C)){const In=w===C&&ot.id===D;Et.setState(ot,w,In)}let be=!1;ot.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==jn.state.version||Yt.outputColorSpace!==Wt||Q.isBatchedMesh&&Yt.batching===!1||!Q.isBatchedMesh&&Yt.batching===!0||Q.isBatchedMesh&&Yt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Yt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Yt.instancing===!1||!Q.isInstancedMesh&&Yt.instancing===!0||Q.isSkinnedMesh&&Yt.skinning===!1||!Q.isSkinnedMesh&&Yt.skinning===!0||Q.isInstancedMesh&&Yt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Yt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Yt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Yt.instancingMorph===!1&&Q.morphTexture!==null||Yt.envMap!==jt||ot.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Et.numPlanes||Yt.numIntersection!==Et.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==Kt||Yt.morphTargets!==It||Yt.morphNormals!==me||Yt.morphColors!==Le||Yt.toneMapping!==Ve||Yt.morphTargetsCount!==Ce)&&(be=!0):(be=!0,Yt.__version=ot.version);let cn=Yt.currentProgram;be===!0&&(cn=ia(ot,K,Q));let ti=!1,fn=!1,mi=!1;const oe=cn.getUniforms(),ei=Yt.uniforms;if(pt.useProgram(cn.program)&&(ti=!0,fn=!0,mi=!0),ot.id!==D&&(D=ot.id,fn=!0),ti||C!==w){pt.buffers.depth.getReversed()?(lt.copy(w.projectionMatrix),vT(lt),yT(lt),oe.setValue(Z,"projectionMatrix",lt)):oe.setValue(Z,"projectionMatrix",w.projectionMatrix),oe.setValue(Z,"viewMatrix",w.matrixWorldInverse);const Nn=oe.map.cameraPosition;Nn!==void 0&&Nn.setValue(Z,wt.setFromMatrixPosition(w.matrixWorld)),Jt.logarithmicDepthBuffer&&oe.setValue(Z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&oe.setValue(Z,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,fn=!0,mi=!0)}if(Q.isSkinnedMesh){oe.setOptional(Z,Q,"bindMatrix"),oe.setOptional(Z,Q,"bindMatrixInverse");const In=Q.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),oe.setValue(Z,"boneTexture",In.boneTexture,O))}Q.isBatchedMesh&&(oe.setOptional(Z,Q,"batchingTexture"),oe.setValue(Z,"batchingTexture",Q._matricesTexture,O),oe.setOptional(Z,Q,"batchingIdTexture"),oe.setValue(Z,"batchingIdTexture",Q._indirectTexture,O),oe.setOptional(Z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&oe.setValue(Z,"batchingColorTexture",Q._colorsTexture,O));const Da=st.morphAttributes;if((Da.position!==void 0||Da.normal!==void 0||Da.color!==void 0)&&ie.update(Q,st,cn),(fn||Yt.receiveShadow!==Q.receiveShadow)&&(Yt.receiveShadow=Q.receiveShadow,oe.setValue(Z,"receiveShadow",Q.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ei.envMap.value=jt,ei.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(ei.envMapIntensity.value=K.environmentIntensity),fn&&(oe.setValue(Z,"toneMappingExposure",R.toneMappingExposure),Yt.needsLights&&zl(ei,mi),bt&&ot.fog===!0&&Nt.refreshFogUniforms(ei,bt),Nt.refreshMaterialUniforms(ei,ot,J,rt,v.state.transmissionRenderTarget[w.id]),Vc.upload(Z,wa(Yt),ei,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Vc.upload(Z,wa(Yt),ei,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&oe.setValue(Z,"center",Q.center),oe.setValue(Z,"modelViewMatrix",Q.modelViewMatrix),oe.setValue(Z,"normalMatrix",Q.normalMatrix),oe.setValue(Z,"modelMatrix",Q.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const In=ot.uniformsGroups;for(let Nn=0,Bn=In.length;Nn<Bn;Nn++){const Pl=In[Nn];X.update(Pl,cn),X.bind(Pl,cn)}}return cn}function zl(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function Eo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,K,st){Mt.get(w.texture).__webglTexture=K,Mt.get(w.depthTexture).__webglTexture=st;const ot=Mt.get(w);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=st===void 0,ot.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,K){const st=Mt.get(w);st.__webglFramebuffer=K,st.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(w,K=0,st=0){I=w,B=K,z=st;let ot=!0,Q=null,bt=!1,zt=!1;if(w){const jt=Mt.get(w);if(jt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(Z.FRAMEBUFFER,null),ot=!1;else if(jt.__webglFramebuffer===void 0)O.setupRenderTarget(w);else if(jt.__hasExternalTextures)O.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const It=w.depthTexture;if(jt.__boundDepthTexture!==It){if(It!==null&&Mt.has(It)&&(w.width!==It.image.width||w.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(w)}}const $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(zt=!0);const Kt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?Q=Kt[K][st]:Q=Kt[K],bt=!0):w.samples>0&&O.useMultisampledRTT(w)===!1?Q=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?Q=Kt[st]:Q=Kt,F.copy(w.viewport),it.copy(w.scissor),at=w.scissorTest}else F.copy(Ht).multiplyScalar(J).floor(),it.copy(ee).multiplyScalar(J).floor(),at=_e;if(pt.bindFramebuffer(Z.FRAMEBUFFER,Q)&&ot&&pt.drawBuffers(w,Q),pt.viewport(F),pt.scissor(it),pt.setScissorTest(at),bt){const jt=Mt.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,jt.__webglTexture,st)}else if(zt){const jt=Mt.get(w.texture),$t=K||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.__webglTexture,st||0,$t)}D=-1},this.readRenderTargetPixels=function(w,K,st,ot,Q,bt,zt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Wt=Wt[zt]),Wt){pt.bindFramebuffer(Z.FRAMEBUFFER,Wt);try{const jt=w.texture,$t=jt.format,Kt=jt.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ot&&st>=0&&st<=w.height-Q&&Z.readPixels(K,st,ot,Q,ue.convert($t),ue.convert(Kt),bt)}finally{const jt=I!==null?Mt.get(I).__webglFramebuffer:null;pt.bindFramebuffer(Z.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(w,K,st,ot,Q,bt,zt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Wt=Wt[zt]),Wt){const jt=w.texture,$t=jt.format,Kt=jt.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=w.width-ot&&st>=0&&st<=w.height-Q){pt.bindFramebuffer(Z.FRAMEBUFFER,Wt);const It=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,It),Z.bufferData(Z.PIXEL_PACK_BUFFER,bt.byteLength,Z.STREAM_READ),Z.readPixels(K,st,ot,Q,ue.convert($t),ue.convert(Kt),0);const me=I!==null?Mt.get(I).__webglFramebuffer:null;pt.bindFramebuffer(Z.FRAMEBUFFER,me);const Le=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await _T(Z,Le,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,It),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,bt),Z.deleteBuffer(It),Z.deleteSync(Le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,K=null,st=0){w.isTexture!==!0&&(Tl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1]);const ot=Math.pow(2,-st),Q=Math.floor(w.image.width*ot),bt=Math.floor(w.image.height*ot),zt=K!==null?K.x:0,Wt=K!==null?K.y:0;O.setTexture2D(w,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,st,0,0,zt,Wt,Q,bt),pt.unbindTexture()},this.copyTextureToTexture=function(w,K,st=null,ot=null,Q=0){w.isTexture!==!0&&(Tl("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,w=arguments[1],K=arguments[2],Q=arguments[3]||0,st=null);let bt,zt,Wt,jt,$t,Kt,It,me,Le;const Ve=w.isCompressedTexture?w.mipmaps[Q]:w.image;st!==null?(bt=st.max.x-st.min.x,zt=st.max.y-st.min.y,Wt=st.isBox3?st.max.z-st.min.z:1,jt=st.min.x,$t=st.min.y,Kt=st.isBox3?st.min.z:0):(bt=Ve.width,zt=Ve.height,Wt=Ve.depth||1,jt=0,$t=0,Kt=0),ot!==null?(It=ot.x,me=ot.y,Le=ot.z):(It=0,me=0,Le=0);const Un=ue.convert(K.format),Ce=ue.convert(K.type);let Yt;K.isData3DTexture?(O.setTexture3D(K,0),Yt=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(O.setTexture2DArray(K,0),Yt=Z.TEXTURE_2D_ARRAY):(O.setTexture2D(K,0),Yt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);const jn=Z.getParameter(Z.UNPACK_ROW_LENGTH),be=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),cn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),ti=Z.getParameter(Z.UNPACK_SKIP_ROWS),fn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ve.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ve.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,jt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,$t),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Kt);const mi=w.isDataArrayTexture||w.isData3DTexture,oe=K.isDataArrayTexture||K.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const ei=Mt.get(w),Da=Mt.get(K),In=Mt.get(ei.__renderTarget),Nn=Mt.get(Da.__renderTarget);pt.bindFramebuffer(Z.READ_FRAMEBUFFER,In.__webglFramebuffer),pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let Bn=0;Bn<Wt;Bn++)mi&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,Q,Kt+Bn),w.isDepthTexture?(oe&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Mt.get(K).__webglTexture,Q,Le+Bn),Z.blitFramebuffer(jt,$t,bt,zt,It,me,bt,zt,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):oe?Z.copyTexSubImage3D(Yt,Q,It,me,Le+Bn,jt,$t,bt,zt):Z.copyTexSubImage2D(Yt,Q,It,me,Le+Bn,jt,$t,bt,zt);pt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else oe?w.isDataTexture||w.isData3DTexture?Z.texSubImage3D(Yt,Q,It,me,Le,bt,zt,Wt,Un,Ce,Ve.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(Yt,Q,It,me,Le,bt,zt,Wt,Un,Ve.data):Z.texSubImage3D(Yt,Q,It,me,Le,bt,zt,Wt,Un,Ce,Ve):w.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Q,It,me,bt,zt,Un,Ce,Ve.data):w.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Q,It,me,Ve.width,Ve.height,Un,Ve.data):Z.texSubImage2D(Z.TEXTURE_2D,Q,It,me,bt,zt,Un,Ce,Ve);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,jn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,be),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,cn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ti),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,fn),Q===0&&K.generateMipmaps&&Z.generateMipmap(Yt),pt.unbindTexture()},this.copyTextureToTexture3D=function(w,K,st=null,ot=null,Q=0){return w.isTexture!==!0&&(Tl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,ot=arguments[1]||null,w=arguments[2],K=arguments[3],Q=arguments[4]||0),Tl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,K,st,ot,Q)},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&O.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?O.setTextureCube(w,0):w.isData3DTexture?O.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?O.setTexture2DArray(w,0):O.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){B=0,z=0,I=null,pt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=we._getDrawingBufferColorSpace(e),i.unpackColorSpace=we._getUnpackColorSpace()}}class _m{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=i}clone(){return new _m(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dx extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class D2{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=em,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new G;class Zc{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)Xn.fromBufferAttribute(this,i),Xn.applyMatrix4(e),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Xn.fromBufferAttribute(this,i),Xn.applyNormalMatrix(e),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Xn.fromBufferAttribute(this,i),Xn.transformDirection(e),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=Ji(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=He(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Ji(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Ji(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Ji(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Ji(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array),f=He(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new Yn(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ux extends gr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let to;const vl=new G,eo=new G,no=new G,io=new le,yl=new le,Nx=new Ye,Tc=new G,xl=new G,bc=new G,Oy=new le,cp=new le,zy=new le;class U2 extends Cn{constructor(e=new Ux){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new wn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new D2(i,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Zc(s,3,0,!1)),to.setAttribute("uv",new Zc(s,2,3,!1))}this.geometry=to,this.material=e,this.center=new le(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),Nx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);const s=this.material.rotation;let l,f;s!==0&&(f=Math.cos(s),l=Math.sin(s));const h=this.center;Ac(Tc.set(-.5,-.5,0),no,h,eo,l,f),Ac(xl.set(.5,-.5,0),no,h,eo,l,f),Ac(bc.set(.5,.5,0),no,h,eo,l,f),Oy.set(0,0),cp.set(1,0),zy.set(1,1);let d=e.ray.intersectTriangle(Tc,xl,bc,!1,vl);if(d===null&&(Ac(xl.set(-.5,.5,0),no,h,eo,l,f),cp.set(0,1),d=e.ray.intersectTriangle(Tc,bc,xl,!1,vl),d===null))return;const p=e.ray.origin.distanceTo(vl);p<e.near||p>e.far||i.push({distance:p,point:vl.clone(),uv:pi.getInterpolation(vl,Tc,xl,bc,Oy,cp,zy,new le),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ac(o,e,i,s,l,f){io.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(yl.x=f*io.x-l*io.y,yl.y=l*io.x+f*io.y):yl.copy(io),o.copy(e),o.x+=yl.x,o.y+=yl.y,o.applyMatrix4(Nx)}class Lx extends gr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kc=new G,Qc=new G,Py=new Ye,Sl=new pm,Rc=new Nl,fp=new G,Iy=new G;class N2 extends Cn{constructor(e=new wn,i=new Lx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Kc.fromBufferAttribute(i,l-1),Qc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Kc.distanceTo(Qc);e.setAttribute("lineDistance",new je(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Rc.copy(s.boundingSphere),Rc.applyMatrix4(l),Rc.radius+=f,e.ray.intersectsSphere(Rc)===!1)return;Py.copy(l).invert(),Sl.copy(e.ray).applyMatrix4(Py);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,y=s.index,x=s.attributes.position;if(y!==null){const M=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=g){const v=y.getX(T),L=y.getX(T+1),N=Cc(this,e,Sl,p,v,L);N&&i.push(N)}if(this.isLineLoop){const T=y.getX(E-1),S=y.getX(M),v=Cc(this,e,Sl,p,T,S);v&&i.push(v)}}else{const M=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=g){const v=Cc(this,e,Sl,p,T,T+1);v&&i.push(v)}if(this.isLineLoop){const T=Cc(this,e,Sl,p,E-1,M);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Cc(o,e,i,s,l,f){const h=o.geometry.attributes.position;if(Kc.fromBufferAttribute(h,l),Qc.fromBufferAttribute(h,f),i.distanceSqToSegment(Kc,Qc,fp,Iy)>s)return;fp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(fp);if(!(p<e.near||p>e.far))return{distance:p,point:Iy.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const By=new G,Fy=new G;class L2 extends N2{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)By.fromBufferAttribute(i,l),Fy.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+By.distanceTo(Fy);e.setAttribute("lineDistance",new je(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class O2 extends gr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hy=new Ye,rm=new pm,wc=new Nl,Dc=new G;class z2 extends Cn{constructor(e=new wn,i=new O2){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),wc.copy(s.boundingSphere),wc.applyMatrix4(l),wc.radius+=f,e.ray.intersectsSphere(wc)===!1)return;Hy.copy(l).invert(),rm.copy(e.ray).applyMatrix4(Hy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=s.index,m=s.attributes.position;if(g!==null){const x=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let E=x,T=M;E<T;E++){const S=g.getX(E);Dc.fromBufferAttribute(m,S),Gy(Dc,S,p,l,e,i,this)}}else{const x=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let E=x,T=M;E<T;E++)Dc.fromBufferAttribute(m,E),Gy(Dc,E,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Gy(o,e,i,s,l,f,h){const d=rm.distanceSqToPoint(o);if(d<i){const p=new G;rm.closestPointToPoint(o,p),p.applyMatrix4(s);const g=l.ray.origin.distanceTo(p);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Ox extends Wn{constructor(e,i,s,l,f,h,d,p,g){super(e,i,s,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vm extends wn{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const g=this;l=Math.floor(l),f=Math.floor(f);const y=[],m=[],x=[],M=[];let E=0;const T=[],S=s/2;let v=0;L(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(y),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(M,2));function L(){const R=new G,V=new G;let B=0;const z=(i-e)/s;for(let I=0;I<=f;I++){const D=[],C=I/f,F=C*(i-e)+e;for(let it=0;it<=l;it++){const at=it/l,ht=at*p+d,ct=Math.sin(ht),k=Math.cos(ht);V.x=F*ct,V.y=-C*s+S,V.z=F*k,m.push(V.x,V.y,V.z),R.set(ct,z,k).normalize(),x.push(R.x,R.y,R.z),M.push(at,1-C),D.push(E++)}T.push(D)}for(let I=0;I<l;I++)for(let D=0;D<f;D++){const C=T[D][I],F=T[D+1][I],it=T[D+1][I+1],at=T[D][I+1];(e>0||D!==0)&&(y.push(C,F,at),B+=3),(i>0||D!==f-1)&&(y.push(F,it,at),B+=3)}g.addGroup(v,B,0),v+=B}function N(R){const V=E,B=new le,z=new G;let I=0;const D=R===!0?e:i,C=R===!0?1:-1;for(let it=1;it<=l;it++)m.push(0,S*C,0),x.push(0,C,0),M.push(.5,.5),E++;const F=E;for(let it=0;it<=l;it++){const ht=it/l*p+d,ct=Math.cos(ht),k=Math.sin(ht);z.x=D*k,z.y=S*C,z.z=D*ct,m.push(z.x,z.y,z.z),x.push(0,C,0),B.x=ct*.5+.5,B.y=k*.5*C+.5,M.push(B.x,B.y),E++}for(let it=0;it<l;it++){const at=V+it,ht=F+it;R===!0?y.push(ht,ht+1,at):y.push(ht+1,ht,at),I+=3}g.addGroup(v,I,R===!0?1:2),v+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ym extends wn{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const f=[],h=[];d(l),g(s),y(),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(f.slice(),3)),this.setAttribute("uv",new je(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const N=new G,R=new G,V=new G;for(let B=0;B<i.length;B+=3)M(i[B+0],N),M(i[B+1],R),M(i[B+2],V),p(N,R,V,L)}function p(L,N,R,V){const B=V+1,z=[];for(let I=0;I<=B;I++){z[I]=[];const D=L.clone().lerp(R,I/B),C=N.clone().lerp(R,I/B),F=B-I;for(let it=0;it<=F;it++)it===0&&I===B?z[I][it]=D:z[I][it]=D.clone().lerp(C,it/F)}for(let I=0;I<B;I++)for(let D=0;D<2*(B-I)-1;D++){const C=Math.floor(D/2);D%2===0?(x(z[I][C+1]),x(z[I+1][C]),x(z[I][C])):(x(z[I][C+1]),x(z[I+1][C+1]),x(z[I+1][C]))}}function g(L){const N=new G;for(let R=0;R<f.length;R+=3)N.x=f[R+0],N.y=f[R+1],N.z=f[R+2],N.normalize().multiplyScalar(L),f[R+0]=N.x,f[R+1]=N.y,f[R+2]=N.z}function y(){const L=new G;for(let N=0;N<f.length;N+=3){L.x=f[N+0],L.y=f[N+1],L.z=f[N+2];const R=S(L)/2/Math.PI+.5,V=v(L)/Math.PI+.5;h.push(R,1-V)}E(),m()}function m(){for(let L=0;L<h.length;L+=6){const N=h[L+0],R=h[L+2],V=h[L+4],B=Math.max(N,R,V),z=Math.min(N,R,V);B>.9&&z<.1&&(N<.2&&(h[L+0]+=1),R<.2&&(h[L+2]+=1),V<.2&&(h[L+4]+=1))}}function x(L){f.push(L.x,L.y,L.z)}function M(L,N){const R=L*3;N.x=e[R+0],N.y=e[R+1],N.z=e[R+2]}function E(){const L=new G,N=new G,R=new G,V=new G,B=new le,z=new le,I=new le;for(let D=0,C=0;D<f.length;D+=9,C+=6){L.set(f[D+0],f[D+1],f[D+2]),N.set(f[D+3],f[D+4],f[D+5]),R.set(f[D+6],f[D+7],f[D+8]),B.set(h[C+0],h[C+1]),z.set(h[C+2],h[C+3]),I.set(h[C+4],h[C+5]),V.copy(L).add(N).add(R).divideScalar(3);const F=S(V);T(B,C+0,L,F),T(z,C+2,N,F),T(I,C+4,R,F)}}function T(L,N,R,V){V<0&&L.x===1&&(h[N]=L.x-1),R.x===0&&R.z===0&&(h[N]=V/2/Math.PI+.5)}function S(L){return Math.atan2(L.z,-L.x)}function v(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ym(e.vertices,e.indices,e.radius,e.details)}}const Uc=new G,Nc=new G,hp=new G,Lc=new pi;class P2 extends wn{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),f=Math.cos(Gc*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,g=[0,0,0],y=["a","b","c"],m=new Array(3),x={},M=[];for(let E=0;E<p;E+=3){h?(g[0]=h.getX(E),g[1]=h.getX(E+1),g[2]=h.getX(E+2)):(g[0]=E,g[1]=E+1,g[2]=E+2);const{a:T,b:S,c:v}=Lc;if(T.fromBufferAttribute(d,g[0]),S.fromBufferAttribute(d,g[1]),v.fromBufferAttribute(d,g[2]),Lc.getNormal(hp),m[0]=`${Math.round(T.x*l)},${Math.round(T.y*l)},${Math.round(T.z*l)}`,m[1]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,m[2]=`${Math.round(v.x*l)},${Math.round(v.y*l)},${Math.round(v.z*l)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let L=0;L<3;L++){const N=(L+1)%3,R=m[L],V=m[N],B=Lc[y[L]],z=Lc[y[N]],I=`${R}_${V}`,D=`${V}_${R}`;D in x&&x[D]?(hp.dot(x[D].normal)<=f&&(M.push(B.x,B.y,B.z),M.push(z.x,z.y,z.z)),x[D]=null):I in x||(x[I]={index0:g[L],index1:g[N],normal:hp.clone()})}}for(const E in x)if(x[E]){const{index0:T,index1:S}=x[E];Uc.fromBufferAttribute(d,T),Nc.fromBufferAttribute(d,S),M.push(Uc.x,Uc.y,Uc.z),M.push(Nc.x,Nc.y,Nc.z)}this.setAttribute("position",new je(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class xm extends ym{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new xm(e.radius,e.detail)}}class nf extends wn{constructor(e=1,i=32,s=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let g=0;const y=[],m=new G,x=new G,M=[],E=[],T=[],S=[];for(let v=0;v<=s;v++){const L=[],N=v/s;let R=0;v===0&&h===0?R=.5/i:v===s&&p===Math.PI&&(R=-.5/i);for(let V=0;V<=i;V++){const B=V/i;m.x=-e*Math.cos(l+B*f)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(l+B*f)*Math.sin(h+N*d),E.push(m.x,m.y,m.z),x.copy(m).normalize(),T.push(x.x,x.y,x.z),S.push(B+R,1-N),L.push(g++)}y.push(L)}for(let v=0;v<s;v++)for(let L=0;L<i;L++){const N=y[v][L+1],R=y[v][L],V=y[v+1][L],B=y[v+1][L+1];(v!==0||h>0)&&M.push(N,R,B),(v!==s-1||p<Math.PI)&&M.push(R,V,B)}this.setIndex(M),this.setAttribute("position",new je(E,3)),this.setAttribute("normal",new je(T,3)),this.setAttribute("uv",new je(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jc extends wn{constructor(e=1,i=.4,s=12,l=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:f},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],p=[],g=[],y=new G,m=new G,x=new G;for(let M=0;M<=s;M++)for(let E=0;E<=l;E++){const T=E/l*f,S=M/s*Math.PI*2;m.x=(e+i*Math.cos(S))*Math.cos(T),m.y=(e+i*Math.cos(S))*Math.sin(T),m.z=i*Math.sin(S),d.push(m.x,m.y,m.z),y.x=e*Math.cos(T),y.y=e*Math.sin(T),x.subVectors(m,y).normalize(),p.push(x.x,x.y,x.z),g.push(E/l),g.push(M/s)}for(let M=1;M<=s;M++)for(let E=1;E<=l;E++){const T=(l+1)*M+E-1,S=(l+1)*(M-1)+E-1,v=(l+1)*(M-1)+E,L=(l+1)*M+E;h.push(T,S,L),h.push(S,v,L)}this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Sm extends wn{constructor(e=1,i=.4,s=64,l=8,f=2,h=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:s,radialSegments:l,p:f,q:h},s=Math.floor(s),l=Math.floor(l);const d=[],p=[],g=[],y=[],m=new G,x=new G,M=new G,E=new G,T=new G,S=new G,v=new G;for(let N=0;N<=s;++N){const R=N/s*f*Math.PI*2;L(R,f,h,e,M),L(R+.01,f,h,e,E),S.subVectors(E,M),v.addVectors(E,M),T.crossVectors(S,v),v.crossVectors(T,S),T.normalize(),v.normalize();for(let V=0;V<=l;++V){const B=V/l*Math.PI*2,z=-i*Math.cos(B),I=i*Math.sin(B);m.x=M.x+(z*v.x+I*T.x),m.y=M.y+(z*v.y+I*T.y),m.z=M.z+(z*v.z+I*T.z),p.push(m.x,m.y,m.z),x.subVectors(m,M).normalize(),g.push(x.x,x.y,x.z),y.push(N/s),y.push(V/l)}}for(let N=1;N<=s;N++)for(let R=1;R<=l;R++){const V=(l+1)*(N-1)+(R-1),B=(l+1)*N+(R-1),z=(l+1)*N+R,I=(l+1)*(N-1)+R;d.push(V,B,I),d.push(B,z,I)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(y,2));function L(N,R,V,B,z){const I=Math.cos(N),D=Math.sin(N),C=V/R*N,F=Math.cos(C);z.x=B*(2+F)*.5*I,z.y=B*(2+F)*D*.5,z.z=B*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sm(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Xc extends gr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hx,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class I2 extends Xc{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class zx extends Cn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const dp=new Ye,Vy=new G,Xy=new G;class B2{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mm,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Vy.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vy),Xy.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Xy),i.updateMatrixWorld(),dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ky=new Ye,Ml=new G,pp=new G;class F2 extends B2{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,f=e.distance||s.far;f!==s.far&&(s.far=f,s.updateProjectionMatrix()),Ml.setFromMatrixPosition(e.matrixWorld),s.position.copy(Ml),pp.copy(s.position),pp.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(pp),s.updateMatrixWorld(),l.makeTranslation(-Ml.x,-Ml.y,-Ml.z),ky.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ky)}}class qy extends zx{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new F2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class H2 extends zx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:om}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=om);const El=new G;function Ai(o,e,i,s,l,f){const h=2*Math.PI*l/4,d=Math.max(f-2*l,0),p=Math.PI/4;El.copy(e),El[s]=0,El.normalize();const g=.5*h/(h+d),y=1-El.angleTo(o)/p;return Math.sign(El[i])===1?y*g:d/(h+d)+g+g*(1-y)}class Yy extends mr{constructor(e=1,i=1,s=1,l=2,f=.1){if(l=l*2+1,f=Math.min(e/2,i/2,s/2,f),super(1,1,1,l,l,l),l===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const d=new G,p=new G,g=new G(e,i,s).divideScalar(2).subScalar(f),y=this.attributes.position.array,m=this.attributes.normal.array,x=this.attributes.uv.array,M=y.length/6,E=new G,T=.5/l;for(let S=0,v=0;S<y.length;S+=3,v+=2)switch(d.fromArray(y,S),p.copy(d),p.x-=Math.sign(p.x)*T,p.y-=Math.sign(p.y)*T,p.z-=Math.sign(p.z)*T,p.normalize(),y[S+0]=g.x*Math.sign(d.x)+p.x*f,y[S+1]=g.y*Math.sign(d.y)+p.y*f,y[S+2]=g.z*Math.sign(d.z)+p.z*f,m[S+0]=p.x,m[S+1]=p.y,m[S+2]=p.z,Math.floor(S/M)){case 0:E.set(1,0,0),x[v+0]=Ai(E,p,"z","y",f,s),x[v+1]=1-Ai(E,p,"y","z",f,i);break;case 1:E.set(-1,0,0),x[v+0]=1-Ai(E,p,"z","y",f,s),x[v+1]=1-Ai(E,p,"y","z",f,i);break;case 2:E.set(0,1,0),x[v+0]=1-Ai(E,p,"x","z",f,e),x[v+1]=Ai(E,p,"z","x",f,s);break;case 3:E.set(0,-1,0),x[v+0]=1-Ai(E,p,"x","z",f,e),x[v+1]=1-Ai(E,p,"z","x",f,s);break;case 4:E.set(0,0,1),x[v+0]=1-Ai(E,p,"x","y",f,e),x[v+1]=1-Ai(E,p,"y","x",f,i);break;case 5:E.set(0,0,-1),x[v+0]=Ai(E,p,"x","y",f,e),x[v+1]=1-Ai(E,p,"y","x",f,i);break}}}const Wy=591635,Wr=10181887,Al=5999871,Rl=15100927,kc=5629649,ro=15920639,co=(o,e=0,i=1)=>Math.min(i,Math.max(e,o));function G2(o){return()=>{o|=0,o=o+1831565813|0;let e=Math.imul(o^o>>>15,1|o);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Oc=(o,e,i)=>{let s=Math.imul(o,374761393)^Math.imul(e,668265263)^Math.imul(i,1274126177);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296},mp=o=>o*o*(3-2*o),so=(o,e,i)=>o+(e-o)*i;function V2(o,e,i){const s=Math.floor(o),l=Math.floor(e),f=Math.floor(i),h=mp(o-s),d=mp(e-l),p=mp(i-f),g=y=>so(so(Oc(s,l,f+y),Oc(s+1,l,f+y),h),so(Oc(s,l+1,f+y),Oc(s+1,l+1,f+y),h),d);return so(g(0),g(1),p)}function jy(o,e,i){let s=.5,l=0;for(let f=0;f<4;f++)l+=s*V2(o,e,i),o*=2.03,e*=2.03,i*=2.03,s*=.5;return l}function X2(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d"),l=s.createImageData(o,e),f=[9,7,19],h=[155,92,255],d=[91,140,255],p=[230,107,255];for(let y=0;y<e;y++){const m=(y+.5)/e*Math.PI;for(let x=0;x<o;x++){const M=(x+.5)/o*Math.PI*2,E=Math.sin(m)*Math.cos(M),T=Math.cos(m),S=Math.sin(m)*Math.sin(M),v=jy(E*2.2+3,T*2.2,S*2.2),L=jy(E*3.4,T*3.4+7,S*3.4);let N=co((v-.41)*2.4);N*=N;const R=co((L-.35)*2.5),V=co((v*L-.26)*4)*.45,B=N*.32,z=(y*o+x)*4;for(let I=0;I<3;I++){const D=so(so(h[I],d[I],R),p[I],V);l.data[z+I]=Math.min(255,f[I]+D*B)}l.data[z+3]=255}}s.putImageData(l,0,0);const g=new Ox(i);return g.colorSpace=hi,g}function k2(){const o=document.createElement("canvas");o.width=o.height=128;const e=o.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255,255,255,0.5)"),i.addColorStop(.4,"rgba(255,255,255,0.1)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),new Ox(o)}function q2(o,e){const i=new Dx;i.add(new an(new nf(50,32,16),new Jr({map:e,side:Pn})));const s=(h,d,p,g,y)=>{const m=new an(new Ll(d,p),new Jr({color:new de(h).multiplyScalar(y),side:Pi}));m.position.set(...g),m.lookAt(0,0,0),i.add(m)};s(Wr,12,7,[8,4,3],2),s(Al,10,6,[-8,1,5],1.9),s(Rl,9,4,[0,-7,4],1.6),s(kc,6,3,[-5,6,-4],1.4),s(ro,14,.35,[0,6,6],5),s(ro,.3,10,[7,0,-3],4);const l=new im(o),f=l.fromScene(i,.02);return l.dispose(),i.traverse(h=>{var d,p;(d=h.geometry)==null||d.dispose(),(p=h.material)==null||p.dispose()}),f}function Y2({n:o,box:e,size:i,max:s,opacity:l,soft:f,drift:h=0,tw:d=0,seed:p,colors:g,px:y}){const m=G2(p),x=new Float32Array(o*3),M=new Float32Array(o*3),E=new Float32Array(o),T=new Float32Array(o),S=g.map(R=>new de(R));for(let R=0;R<o;R++)x[R*3]=(m()-.5)*e[0],x[R*3+1]=(m()-.5)*e[1],x[R*3+2]=e[2]-m()*e[3],S[Math.floor(m()*S.length)].toArray(M,R*3),E[R]=i*(.5+m()*m()*1.6),T[R]=m();const v=new wn;v.setAttribute("position",new Yn(x,3)),v.setAttribute("aColor",new Yn(M,3)),v.setAttribute("aSize",new Yn(E,1)),v.setAttribute("aPhase",new Yn(T,1));const L=new Ca({transparent:!0,depthWrite:!1,blending:Yc,uniforms:{uTime:{value:0},uPx:{value:y},uMax:{value:s},uOpacity:{value:l},uSoft:{value:f},uDrift:{value:h},uTw:{value:d}},vertexShader:`attribute vec3 aColor; attribute float aSize; attribute float aPhase;
      uniform float uTime, uPx, uMax, uDrift, uTw; varying vec3 vC; varying float vA;
      void main(){
        vec3 p = position;
        p.y += sin(uTime * 0.15 + aPhase * 20.0) * uDrift;
        p.x += cos(uTime * 0.11 + aPhase * 13.0) * uDrift * 0.6;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uPx * 30.0 / max(-mv.z, 0.1), 1.0 * uPx, uMax * uPx);
        vC = aColor;
        vA = 1.0 - uTw * (0.5 + 0.5 * sin(uTime * (0.6 + aPhase * 1.4) + aPhase * 40.0));
      }`,fragmentShader:`uniform float uOpacity, uSoft; varying vec3 vC; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = pow(clamp(1.0 - 2.0 * d, 0.0, 1.0), uSoft) * vA * uOpacity;
        gl_FragColor = vec4(vC, a);
        #include <colorspace_fragment>
      }`}),N=new z2(v,L);return N.frustumCulled=!1,N}function W2(o,{reduced:e}){const i=window.matchMedia("(max-width: 720px)").matches,s=new w2({canvas:o,antialias:!i,powerPreference:"high-performance"}),l=Math.min(window.devicePixelRatio,i?1.5:1.75);s.setPixelRatio(l),s.setClearColor(Wy),s.transmissionResolutionScale=i?.5:.75;const f=new Dx;f.fog=new _m(Wy,.03);const h=new di(55,1,.1,300),d=X2(i?256:512,i?128:256),p=q2(s,d),g=new an(new nf(120,32,16),new Jr({map:d,side:Pn,fog:!1,depthWrite:!1}));g.renderOrder=-1,f.add(g),f.add(new H2(6970544,.3));const y=new qy(13483007,30,40);f.add(y);const m=new cr,x=new cr;x.rotation.set(.5,.6,.1),m.add(x);const M=new an(new Yy(2.1,2.1,2.1,i?3:6,.2),new I2({color:16777215,metalness:0,roughness:.02,transmission:1,thickness:2.4,ior:1.52,dispersion:i?0:.5,iridescence:1,iridescenceIOR:1.35,iridescenceThicknessRange:[180,760],attenuationColor:new de(8015359),attenuationDistance:2.6,clearcoat:1,clearcoatRoughness:.03,envMap:p.texture,envMapIntensity:1.5,side:Pi})),E=new Yy(1.1,1.1,1.1,3,.1),T=new an(E,new Xc({color:460047,metalness:1,roughness:.12,envMap:p.texture,envMapIntensity:1.2}));T.add(new L2(new P2(E,30),new Lx({color:Al,transparent:!0,opacity:.4}))),x.add(T,M);const S=(pt,Xt,Mt,O,A)=>{const et=new qy(pt,Xt,14);return et.position.set(Mt,O,A),m.add(et),et},v=S(Wr,40,3,2,2.5),L=S(kc,26,-3,-1.5,2),N=S(Rl,30,0,-3,1.5),R=k2(),V=new U2(new Ux({map:R,color:Wr,blending:Yc,depthWrite:!1,transparent:!0,fog:!1,opacity:.45}));V.scale.setScalar(11),V.position.z=-2,m.add(V),f.add(m);const B=new Xc({color:1380650,metalness:.85,roughness:.28,envMap:p.texture,envMapIntensity:.9}),z=pt=>new Jr({color:pt}),I=[],D=(pt,Xt,Mt,O)=>{pt.position.set(Xt,Mt,O),pt.userData.baseY=Mt,pt.userData.s=1,f.add(pt),I.push(pt)};D(new an(new xm(.7),new Jr({color:kc,wireframe:!0,transparent:!0,opacity:.85})),3,1,-3);const C=new cr;[0,.28,.56].forEach(pt=>{const Xt=new an(new vm(.6,.6,.16,28),B);Xt.position.y=pt;const Mt=new an(new Jc(.6,.01,6,40),z(Al));Mt.rotation.x=Math.PI/2,Mt.position.y=pt+.08,C.add(Xt,Mt)}),D(C,-3,-.6,-6),D(new an(new Sm(.5,.14,80,10),B),3.2,-1,-9);const F=new cr;F.add(new an(new mr(.9,.7,.5),B));const it=new an(new Jc(.28,.05,8,24,Math.PI),z(Rl));it.position.y=.35,F.add(it),D(F,-3,.8,-12);const at=[[-3.5,.5,-15],[0,-.4,-18],[3.5,.5,-21]].map(([pt,Xt,Mt])=>{const O=new Xc({color:1183268,metalness:.6,roughness:.25,transparent:!0,opacity:.85,envMap:p.texture,envMapIntensity:.8,emissive:Wr,emissiveIntensity:.04}),A=new an(new mr(2.8,1.7,.08),O);return A.position.set(pt,Xt,Mt),A.userData.base=Xt,f.add(A),A});let ht=-1,ct=-1;const k=[ro,ro,ro,ro,12175615,Al,Wr,Rl,kc],rt=[Wr,Wr,Al,Rl],J=pt=>Y2({px:l,...pt}),yt=[{pts:J({n:i?450:1100,box:[200,120,25,130],size:1.6,max:2.2,opacity:.85,soft:2.5,tw:.35,seed:21,colors:k}),k:.3},{pts:J({n:i?150:350,box:[90,55,15,70],size:2.2,max:3.2,opacity:.9,soft:2.2,tw:.4,seed:22,colors:k}),k:.9},{pts:J({n:i?40:90,box:[40,24,10,45],size:3.2,max:4.5,opacity:1,soft:2,tw:.3,seed:23,colors:k}),k:1.8},{pts:J({n:i?50:130,box:[30,18,8,36],size:5,max:9,opacity:.22,soft:1.3,drift:.35,seed:24,colors:rt}),k:2.6}];yt.forEach(pt=>f.add(pt.pts));let St=0,Ht=0,ee=0,_e=0,U=0,q=0,mt=0,lt=!1,At=1,wt=0;const Ft=-20;function Tt(){const pt=Ht;h.position.set(U*.6,-q*.4+Math.sin(pt*Math.PI*2)*.5,9+pt*(Ft-9)),h.lookAt(U*.3,0,h.position.z-10),g.position.copy(h.position).multiplyScalar(.9),yt.forEach(Mt=>Mt.pts.position.set(-U*Mt.k,q*Mt.k*.6,0));const Xt=1-co(pt*4);m.scale.setScalar(At*(1-co(pt*3)*.35)),V.material.opacity=.12+.33*Xt,y.intensity=22+20*co(pt*4),at.forEach((Mt,O)=>{const A=O===ht;Mt.material.emissiveIntensity+=((A?.8:.04)-Mt.material.emissiveIntensity)*.12,Mt.position.y=Mt.userData.base+(A?.12:0)}),I.forEach((Mt,O)=>{Mt.userData.s+=((O===ct?1.4:1)-Mt.userData.s)*.12,Mt.scale.setScalar(Mt.userData.s)}),s.render(f,h)}const Rt=()=>{const pt=document.documentElement.scrollHeight-window.innerHeight;St=pt>0?window.scrollY/pt:0,e&&(Ht=St,Tt())},Ae=pt=>{ee=(pt.clientX/window.innerWidth-.5)*2,_e=(pt.clientY/window.innerHeight-.5)*2},Z=()=>{s.setSize(window.innerWidth,window.innerHeight,!1),h.aspect=window.innerWidth/window.innerHeight;const pt=h.aspect<.9;wt=pt?1.5:0,m.position.set(pt?0:2.5,wt,0),At=pt?.7:1,h.updateProjectionMatrix(),Tt()};function Qe(pt){mt=requestAnimationFrame(Qe);const Xt=pt*.001;Ht+=(St-Ht)*.06,U+=(ee-U)*.05,q+=(_e-q)*.05,x.rotation.set(.5+Math.sin(Xt*.15)*.06+q*.22,.6+Xt*.1+U*.35,.1),T.rotation.y=-Xt*.07,m.position.y=wt+Math.sin(Xt*.6)*.14,y.position.set(3+U*4,3-q*3,6),v.position.set(Math.cos(Xt*.4)*3+U*1.5,2-q,2.5),L.position.set(-3+Math.sin(Xt*.35)*1.2,-1.5+Math.cos(Xt*.3),2),N.position.set(Math.sin(Xt*.3)*2,-3,1.5+Math.cos(Xt*.45)),I.forEach((Mt,O)=>{Mt.rotation.y=Xt*.3+O,Mt.position.y=Mt.userData.baseY+Math.sin(Xt+O)*.15}),yt.forEach(Mt=>{Mt.pts.material.uniforms.uTime.value=Xt}),g.rotation.y=Xt*.004+U*.03,Tt()}const ae=()=>{cancelAnimationFrame(mt),!document.hidden&&!lt&&(mt=requestAnimationFrame(Qe))},Jt=pt=>{pt.preventDefault(),lt=!0,cancelAnimationFrame(mt)};return o.addEventListener("webglcontextlost",Jt),window.addEventListener("scroll",Rt,{passive:!0}),window.addEventListener("resize",Z),e||(window.addEventListener("pointermove",Ae,{passive:!0}),document.addEventListener("visibilitychange",ae),mt=requestAnimationFrame(Qe)),Z(),Rt(),{setActive(pt){ht=pt,e&&Tt()},setFocus(pt){ct=pt,e&&Tt()},dispose(){cancelAnimationFrame(mt),o.removeEventListener("webglcontextlost",Jt),window.removeEventListener("scroll",Rt),window.removeEventListener("resize",Z),window.removeEventListener("pointermove",Ae),document.removeEventListener("visibilitychange",ae),f.traverse(pt=>{var Xt;(Xt=pt.geometry)==null||Xt.dispose(),[].concat(pt.material||[]).forEach(Mt=>{var O;(O=Mt.map)==null||O.dispose(),Mt.dispose()})}),d.dispose(),R.dispose(),p.dispose(),s.dispose()}}}const nn={name:"Norat Kumawat",role:"AI & Data Engineering",intro:"I am building my foundations in programming and data systems, and learning in public. This space will grow with my projects.",focus:[{title:"Artificial Intelligence",note:"Learning the fundamentals."},{title:"Data Engineering",note:"Learning how data moves and is stored."},{title:"Python",note:"My main language for now."},{title:"Cybersecurity",note:"Learning how systems are attacked and defended."}],comingSoon:{label:"FIRST PROJECT IN PROGRESS",title:"The next chapter is being built.",description:"Exploring ideas, experimenting with technology, and turning concepts into real projects.",tags:["AI","Data","Cybersecurity"]},links:{github:"https://github.com/noratkumawat",linkedin:"https://www.linkedin.com/in/noratkumawat",email:"mailto:noratkumawat.dev@gmail.com"}},Px=14,j2=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,qc={help:()=>[{k:"about",v:"who I am"},{k:"focus",v:"what I am learning"},{k:"projects",v:"what I am building"},{k:"contact",v:"where to find me"},{k:"clear",v:"reset the screen"}],about:()=>[{k:"name",v:nn.name},{k:"status",v:`${nn.year}, ${nn.role}`},{v:nn.intro}],focus:()=>nn.focus.map(o=>({k:o.title,v:o.note})),projects:()=>[{k:"status",v:nn.comingSoon.label.toLowerCase()},{v:nn.comingSoon.description}],contact:()=>Object.entries(nn.links).map(([o,e])=>({k:o,v:e}))},Zy=Object.keys(qc).concat("clear");function Z2({text:o,delay:e,instant:i,onTick:s}){const[l,f]=Sn.useState(i?o.length:0);Sn.useEffect(()=>{if(i)return;let d=0,p;const g=setTimeout(()=>{p=setInterval(()=>{d+=1,f(d),s==null||s(),d>=o.length&&clearInterval(p)},Px)},e);return()=>{clearTimeout(g),clearInterval(p)}},[]);const h=l<o.length;return Dt.jsxs(Dt.Fragment,{children:[o.slice(0,l),h&&Dt.jsx("span",{className:"cursor","aria-hidden":"true"})]})}function K2(){const o=Sn.useRef(0),e=Sn.useRef(0),i=Sn.useRef([]),s=Sn.useRef(0),l=Sn.useRef(null),f=Sn.useRef(null),[h,d]=Sn.useState(""),[p,g]=Sn.useState(()=>[{id:0,kind:"out",v:'Type "help" or tap a command below.',delay:0}]),y=()=>{l.current&&(l.current.scrollTop=l.current.scrollHeight)};Sn.useEffect(y,[p]);const m=T=>{var R;const S=T.trim().toLowerCase();if(!S)return;if(i.current.push(S),s.current=i.current.length,S==="clear")return e.current=0,g([]);const v=((R=qc[S])==null?void 0:R.call(qc))??[{v:`Unknown command "${S}". Try "help".`}];let L=Math.max(0,e.current-Date.now());const N=v.map(V=>{const B={...V,id:++o.current,kind:"out",delay:L};return L+=V.v.length*Px+140,B});e.current=Date.now()+L,g(V=>[...V,{id:++o.current,kind:"in",v:S},...N])},x=T=>{T.preventDefault(),m(h),d("")},M=T=>{if(T.key==="ArrowUp"&&i.current.length)T.preventDefault(),s.current=Math.max(0,s.current-1),d(i.current[s.current]);else if(T.key==="ArrowDown")T.preventDefault(),s.current=Math.min(i.current.length,s.current+1),d(i.current[s.current]??"");else if(T.key==="Tab"&&h){const S=Zy.find(v=>v.startsWith(h.toLowerCase()));S&&(T.preventDefault(),d(S))}},E=j2();return Dt.jsxs("div",{className:"terminal glass",onClick:()=>{var T;return(T=f.current)==null?void 0:T.focus()},children:[Dt.jsxs("div",{className:"terminal-bar",children:[Dt.jsxs("span",{className:"dots","aria-hidden":"true",children:[Dt.jsx("i",{}),Dt.jsx("i",{}),Dt.jsx("i",{})]}),Dt.jsx("span",{className:"title",children:"~/portfolio"}),Dt.jsx("span",{className:"status","aria-hidden":"true",children:"online"})]}),Dt.jsx("div",{className:"terminal-body",ref:l,role:"log","aria-live":"polite",children:p.map(T=>T.kind==="in"?Dt.jsxs("p",{className:"in",children:[Dt.jsx("span",{className:"prompt",children:">"})," ",T.v]},T.id):Dt.jsxs("p",{className:"out",children:[T.k&&Dt.jsx("span",{className:"k",children:T.k}),Dt.jsx("span",{className:"v",children:Dt.jsx(Z2,{text:T.v,delay:T.delay,instant:E,onTick:y})})]},T.id))}),Dt.jsx("div",{className:"chips",children:Zy.map(T=>Dt.jsx("button",{type:"button",onClick:()=>m(T),children:T},T))}),Dt.jsxs("form",{onSubmit:x,className:"terminal-input",children:[Dt.jsx("span",{className:"prompt","aria-hidden":"true",children:">"}),Dt.jsx("input",{ref:f,value:h,onChange:T=>d(T.target.value),onKeyDown:M,"aria-label":"Terminal command",autoComplete:"off",autoCapitalize:"off",spellCheck:"false",enterKeyHint:"send",placeholder:"type a command"})]})]})}const zc={width:44,height:44,viewBox:"0 0 44 44",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Q2=[Dt.jsxs("svg",{...zc,children:[Dt.jsx("circle",{cx:"9",cy:"12",r:"3"}),Dt.jsx("circle",{cx:"9",cy:"32",r:"3"}),Dt.jsx("circle",{cx:"22",cy:"22",r:"4"}),Dt.jsx("circle",{cx:"35",cy:"22",r:"3"}),Dt.jsx("path",{d:"M12 13l7 6M12 31l7-6M26 22h6"})]}),Dt.jsxs("svg",{...zc,children:[Dt.jsx("ellipse",{cx:"22",cy:"10",rx:"13",ry:"4.5"}),Dt.jsx("path",{d:"M9 10v10c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5V10M9 20v10c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5V20"})]}),Dt.jsx("svg",{...zc,children:Dt.jsx("path",{d:"M15 12L5 22l10 10M29 12l10 10-10 10M25 8l-6 28"})}),Dt.jsxs("svg",{...zc,children:[Dt.jsx("path",{d:"M22 5l15 5v11c0 9-6.5 15-15 18C13.5 36 7 30 7 21V10z"}),Dt.jsx("path",{d:"M16 22l4.500 4.500L29 17"})]})],Ky=["focus","projects","terminal","contact"],J2={focus:"Where my learning time is going right now.",projects:"Work in progress, shared here when it is ready.",terminal:"A quick way to explore, or just click a command.",contact:"Links are placeholders until they are filled in."};function Qy(o){if(o.pointerType==="touch")return;const e=o.currentTarget,i=e.getBoundingClientRect(),s=(o.clientX-i.left)/i.width,l=(o.clientY-i.top)/i.height;e.style.setProperty("--ry",`${(s-.5)*10}deg`),e.style.setProperty("--rx",`${-(l-.5)*10}deg`),e.style.setProperty("--mx",`${s*100}%`),e.style.setProperty("--my",`${l*100}%`)}function Jy(o){o.currentTarget.style.setProperty("--ry","0deg"),o.currentTarget.style.setProperty("--rx","0deg")}function $2(){const o=Sn.useRef(null),e=Sn.useRef(null),i=Sn.useRef(null),[s,l]=Sn.useState("");Sn.useEffect(()=>{const h=window.matchMedia("(prefers-reduced-motion: reduce)").matches;try{e.current=W2(o.current,{reduced:h})}catch{o.current.hidden=!0,document.documentElement.classList.add("no-webgl")}return()=>{var d;return(d=e.current)==null?void 0:d.dispose()}},[]),Sn.useEffect(()=>{const h=()=>{const g=document.documentElement.scrollHeight-window.innerHeight;i.current&&(i.current.style.transform=`scaleX(${g>0?window.scrollY/g:0})`)};h(),window.addEventListener("scroll",h,{passive:!0});const d=new IntersectionObserver(g=>g.forEach(y=>{y.isIntersecting&&(y.target.classList.add("in"),d.unobserve(y.target))}),{threshold:.12});document.querySelectorAll(".reveal").forEach(g=>d.observe(g));const p=new IntersectionObserver(g=>g.forEach(y=>{y.isIntersecting&&l(y.target.id)}),{rootMargin:"-45% 0px -50% 0px"});return Ky.forEach(g=>p.observe(document.getElementById(g))),()=>{window.removeEventListener("scroll",h),d.disconnect(),p.disconnect()}},[]);const f=(h,d,p)=>Dt.jsxs("section",{id:h,children:[Dt.jsxs("header",{className:"sec-head reveal",children:[Dt.jsx("h2",{children:d}),Dt.jsx("p",{children:J2[h]})]}),p]});return Dt.jsxs(Dt.Fragment,{children:[Dt.jsx("canvas",{ref:o,className:"stage","aria-hidden":"true"}),Dt.jsx("div",{className:"fallback-glow","aria-hidden":"true"}),Dt.jsxs("header",{className:"nav",children:[Dt.jsx("a",{href:"#top",className:"mark",children:nn.name}),Dt.jsx("nav",{"aria-label":"Primary",children:Ky.map(h=>Dt.jsx("a",{href:`#${h}`,"aria-current":s===h?"true":void 0,children:h},h))}),Dt.jsx("span",{className:"progress",ref:i,"aria-hidden":"true"})]}),Dt.jsxs("main",{id:"top",children:[Dt.jsxs("section",{className:"hero",children:[Dt.jsxs("p",{className:"meta",children:[nn.year,", ",nn.role]}),Dt.jsx("h1",{children:nn.name}),Dt.jsx("p",{className:"lead",children:nn.intro}),Dt.jsxs("div",{className:"actions",children:[Dt.jsx("a",{className:"btn solid",href:"#projects",children:"See projects"}),Dt.jsx("a",{className:"btn",href:"#terminal",children:"Open terminal"})]})]}),f("focus","Focus",Dt.jsx("div",{className:"grid four",children:nn.focus.map((h,d)=>Dt.jsxs("article",{className:"glass tile reveal",tabIndex:0,style:{"--d":`${d*70}ms`},onPointerMove:Qy,onPointerEnter:()=>{var p;return(p=e.current)==null?void 0:p.setFocus(d)},onPointerLeave:p=>{var g;Jy(p),(g=e.current)==null||g.setFocus(-1)},onFocus:()=>{var p;return(p=e.current)==null?void 0:p.setFocus(d)},onBlur:()=>{var p;return(p=e.current)==null?void 0:p.setFocus(-1)},children:[Dt.jsx("span",{className:"icon",children:Q2[d]}),Dt.jsx("h3",{children:h.title}),Dt.jsx("p",{children:h.note})]},h.title))})),f("projects","Projects",Dt.jsxs("article",{className:"glass card soon reveal",onPointerMove:Qy,onPointerEnter:()=>{var h;return(h=e.current)==null?void 0:h.setActive(1)},onPointerLeave:h=>{var d;Jy(h),(d=e.current)==null||d.setActive(-1)},children:[Dt.jsxs("p",{className:"soon-label",children:[Dt.jsx("span",{className:"dot","aria-hidden":"true"}),nn.comingSoon.label]}),Dt.jsx("h3",{children:nn.comingSoon.title}),Dt.jsx("p",{className:"soon-desc",children:nn.comingSoon.description}),Dt.jsx("ul",{"aria-label":"Focus areas",children:nn.comingSoon.tags.map(h=>Dt.jsx("li",{children:h},h))})]})),f("terminal","Terminal",Dt.jsx("div",{className:"reveal",children:Dt.jsx(K2,{})})),f("contact","Contact",Dt.jsxs("div",{className:"actions reveal",children:[Dt.jsx("a",{className:"btn solid",href:nn.links.github,children:"GitHub"}),Dt.jsx("a",{className:"btn",href:nn.links.linkedin,children:"LinkedIn"}),Dt.jsx("a",{className:"btn",href:nn.links.email,children:"Email"})]}))]}),Dt.jsx("footer",{className:"foot",children:"Built with React, Vite and Three.js."})]})}RE.createRoot(document.getElementById("root")).render(Dt.jsx(Sn.StrictMode,{children:Dt.jsx($2,{})}));
