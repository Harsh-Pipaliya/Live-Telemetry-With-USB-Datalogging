(()=>{var Pb=Object.create;var u0=Object.defineProperty;var Ob=Object.getOwnPropertyDescriptor;var Nb=Object.getOwnPropertyNames;var Bb=Object.getPrototypeOf,Fb=Object.prototype.hasOwnProperty;var Ii=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var zb=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Nb(e))!Fb.call(t,i)&&i!==a&&u0(t,i,{get:()=>e[i],enumerable:!(n=Ob(e,i))||n.enumerable});return t};var Qu=(t,e,a)=>(a=t!=null?Pb(Bb(t)):{},zb(e||!t||!t.__esModule?u0(a,"default",{value:t,enumerable:!0}):a,t));var M0=Ii(ke=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oh=Symbol.for("react.transitional.element"),kb=Symbol.for("react.portal"),Hb=Symbol.for("react.fragment"),Vb=Symbol.for("react.strict_mode"),Gb=Symbol.for("react.profiler"),qb=Symbol.for("react.consumer"),Xb=Symbol.for("react.context"),Wb=Symbol.for("react.forward_ref"),Yb=Symbol.for("react.suspense"),Zb=Symbol.for("react.memo"),p0=Symbol.for("react.lazy"),Kb=Symbol.for("react.activity"),Jb=Symbol.for("react.view_transition"),c0=Symbol.iterator;function Qb(t){return t===null||typeof t!="object"?null:(t=c0&&t[c0]||t["@@iterator"],typeof t=="function"?t:null)}var m0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g0=Object.assign,x0={};function _r(t,e,a){this.props=t,this.context=e,this.refs=x0,this.updater=a||m0}_r.prototype.isReactComponent={};_r.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_r.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function v0(){}v0.prototype=_r.prototype;function Nh(t,e,a){this.props=t,this.context=e,this.refs=x0,this.updater=a||m0}var Bh=Nh.prototype=new v0;Bh.constructor=Nh;g0(Bh,_r.prototype);Bh.isPureReactComponent=!0;var f0=Array.isArray;function Ph(){}var bt={H:null,A:null,T:null,S:null},y0=Object.prototype.hasOwnProperty;function Fh(t,e,a){var n=a.ref;return{$$typeof:Oh,type:t,key:e,ref:n!==void 0?n:null,props:a}}function jb(t,e){return Fh(t.type,e,t.props)}function zh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Oh}function $b(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var d0=/\/+/g;function Uh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?$b(""+t.key):e.toString(36)}function eC(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Ph,Ph):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function yr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Oh:case kb:r=!0;break;case p0:return r=t._init,yr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+Uh(t,0):n,f0(i)?(a="",r!=null&&(a=r.replace(d0,"$&/")+"/"),yr(i,e,a,"",function(u){return u})):i!=null&&(zh(i)&&(i=jb(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(d0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(f0(t))for(var l=0;l<t.length;l++)n=t[l],s=o+Uh(n,l),r+=yr(n,e,a,s,i);else if(l=Qb(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+Uh(n,l++),r+=yr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return yr(eC(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function ju(t,e,a){if(t==null)return t;var n=[],i=0;return yr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function tC(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var h0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function _0(t){var e=bt.T,a={};a.types=e!==null?e.types:null,bt.T=a;try{var n=t(),i=bt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Ph,h0)}catch(s){h0(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),bt.T=e}}function S0(t){var e=bt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else _0(S0.bind(null,t))}var aC={map:ju,forEach:function(t,e,a){ju(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return ju(t,function(){e++}),e},toArray:function(t){return ju(t,function(e){return e})||[]},only:function(t){if(!zh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ke.Activity=Kb;ke.Children=aC;ke.Component=_r;ke.Fragment=Hb;ke.Profiler=Gb;ke.PureComponent=Nh;ke.StrictMode=Vb;ke.Suspense=Yb;ke.ViewTransition=Jb;ke.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=bt;ke.__COMPILER_RUNTIME={__proto__:null,c:function(t){return bt.H.useMemoCache(t)}};ke.addTransitionType=S0;ke.cache=function(t){return function(){return t.apply(null,arguments)}};ke.cacheSignal=function(){return null};ke.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=g0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!y0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return Fh(t.type,i,n)};ke.createContext=function(t){return t={$$typeof:Xb,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:qb,_context:t},t};ke.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)y0.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return Fh(t,s,i)};ke.createRef=function(){return{current:null}};ke.forwardRef=function(t){return{$$typeof:Wb,render:t}};ke.isValidElement=zh;ke.lazy=function(t){return{$$typeof:p0,_payload:{_status:-1,_result:t},_init:tC}};ke.memo=function(t,e){return{$$typeof:Zb,type:t,compare:e===void 0?null:e}};ke.startTransition=_0;ke.unstable_useCacheRefresh=function(){return bt.H.useCacheRefresh()};ke.use=function(t){return bt.H.use(t)};ke.useActionState=function(t,e,a){return bt.H.useActionState(t,e,a)};ke.useCallback=function(t,e){return bt.H.useCallback(t,e)};ke.useContext=function(t){return bt.H.useContext(t)};ke.useDebugValue=function(){};ke.useDeferredValue=function(t,e){return bt.H.useDeferredValue(t,e)};ke.useEffect=function(t,e){return bt.H.useEffect(t,e)};ke.useEffectEvent=function(t){return bt.H.useEffectEvent(t)};ke.useId=function(){return bt.H.useId()};ke.useImperativeHandle=function(t,e,a){return bt.H.useImperativeHandle(t,e,a)};ke.useInsertionEffect=function(t,e){return bt.H.useInsertionEffect(t,e)};ke.useLayoutEffect=function(t,e){return bt.H.useLayoutEffect(t,e)};ke.useMemo=function(t,e){return bt.H.useMemo(t,e)};ke.useOptimistic=function(t,e){return bt.H.useOptimistic(t,e)};ke.useReducer=function(t,e,a){return bt.H.useReducer(t,e,a)};ke.useRef=function(t){return bt.H.useRef(t)};ke.useState=function(t){return bt.H.useState(t)};ke.useSyncExternalStore=function(t,e,a){return bt.H.useSyncExternalStore(t,e,a)};ke.useTransition=function(){return bt.H.useTransition()};ke.version="19.3.1"});var Sr=Ii((eD,b0)=>{"use strict";b0.exports=M0()});var U0=Ii(Et=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Gh(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<$u(i,e))t[n]=e,t[a]=i,a=n;else break e}}function Pn(t){return t.length===0?null:t[0]}function tc(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>$u(o,a))l<i&&0>$u(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>$u(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function $u(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Et.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(C0=performance,Et.unstable_now=function(){return C0.now()}):(kh=Date,T0=kh.now(),Et.unstable_now=function(){return kh.now()-T0});var C0,kh,T0,ai=[],Ri=[],nC=1,an=null,ua=3,qh=!1,Zo=!1,Ko=!1,Xh=!1,w0=typeof setTimeout=="function"?setTimeout:null,E0=typeof clearTimeout=="function"?clearTimeout:null,L0=typeof setImmediate<"u"?setImmediate:null;function ec(t){for(var e=Pn(Ri);e!==null;){if(e.callback===null)tc(Ri);else if(e.startTime<=t)tc(Ri),e.sortIndex=e.expirationTime,Gh(ai,e);else break;e=Pn(Ri)}}function Wh(t){if(Ko=!1,ec(t),!Zo)if(Pn(ai)!==null)Zo=!0,br||(br=!0,Mr());else{var e=Pn(Ri);e!==null&&Yh(Wh,e.startTime-t)}}var br=!1,Jo=-1,I0=5,R0=-1;function D0(){return Xh?!0:!(Et.unstable_now()-R0<I0)}function Hh(){if(Xh=!1,br){var t=Et.unstable_now();R0=t;var e=!0;try{e:{Zo=!1,Ko&&(Ko=!1,E0(Jo),Jo=-1),qh=!0;var a=ua;try{t:{for(ec(t),an=Pn(ai);an!==null&&!(an.expirationTime>t&&D0());){var n=an.callback;if(typeof n=="function"){an.callback=null,ua=an.priorityLevel;var i=n(an.expirationTime<=t);if(t=Et.unstable_now(),typeof i=="function"){an.callback=i,ec(t),e=!0;break t}an===Pn(ai)&&tc(ai),ec(t)}else tc(ai);an=Pn(ai)}if(an!==null)e=!0;else{var s=Pn(Ri);s!==null&&Yh(Wh,s.startTime-t),e=!1}}break e}finally{an=null,ua=a,qh=!1}e=void 0}}finally{e?Mr():br=!1}}}var Mr;typeof L0=="function"?Mr=function(){L0(Hh)}:typeof MessageChannel<"u"?(Vh=new MessageChannel,A0=Vh.port2,Vh.port1.onmessage=Hh,Mr=function(){A0.postMessage(null)}):Mr=function(){w0(Hh,0)};var Vh,A0;function Yh(t,e){Jo=w0(function(){t(Et.unstable_now())},e)}Et.unstable_IdlePriority=5;Et.unstable_ImmediatePriority=1;Et.unstable_LowPriority=4;Et.unstable_NormalPriority=3;Et.unstable_Profiling=null;Et.unstable_UserBlockingPriority=2;Et.unstable_cancelCallback=function(t){t.callback=null};Et.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I0=0<t?Math.floor(1e3/t):5};Et.unstable_getCurrentPriorityLevel=function(){return ua};Et.unstable_next=function(t){switch(ua){case 1:case 2:case 3:var e=3;break;default:e=ua}var a=ua;ua=e;try{return t()}finally{ua=a}};Et.unstable_requestPaint=function(){Xh=!0};Et.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=ua;ua=t;try{return e()}finally{ua=a}};Et.unstable_scheduleCallback=function(t,e,a){var n=Et.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:nC++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Gh(Ri,t),Pn(ai)===null&&t===Pn(Ri)&&(Ko?(E0(Jo),Jo=-1):Ko=!0,Yh(Wh,a-n))):(t.sortIndex=i,Gh(ai,t),Zo||qh||(Zo=!0,br||(br=!0,Mr()))),t};Et.unstable_shouldYield=D0;Et.unstable_wrapCallback=function(t){var e=ua;return function(){var a=ua;ua=e;try{return t.apply(this,arguments)}finally{ua=a}}}});var O0=Ii((aD,P0)=>{"use strict";P0.exports=U0()});var F0=Ii(ca=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iC=Sr();function B0(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Di(){}var xa={d:{f:Di,r:function(){throw Error(B0(522))},D:Di,C:Di,L:Di,m:Di,X:Di,S:Di,M:Di},p:0,findDOMNode:null},sC=Symbol.for("react.portal"),rC=Symbol.for("react.recoverable"),N0=Symbol.for("react.optimistic_key");function oC(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:sC,key:n==null?null:n===N0?N0:""+n,children:t,containerInfo:e,implementation:a}}var Qo=iC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ac(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}ca.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=xa;ca.browser=function(t){return{$$typeof:rC,_reason:t}};ca.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(B0(299));return oC(t,e,null,a)};ca.flushSync=function(t){var e=Qo.T,a=xa.p;try{if(Qo.T=null,xa.p=2,t)return t()}finally{Qo.T=e,xa.p=a,xa.d.f()}};ca.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,xa.d.C(t,e))};ca.prefetchDNS=function(t){typeof t=="string"&&xa.d.D(t)};ca.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=ac(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?xa.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&xa.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};ca.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=ac(e.as,e.crossOrigin);xa.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&xa.d.M(t)};ca.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=ac(a,e.crossOrigin);xa.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};ca.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=ac(e.as,e.crossOrigin);xa.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else xa.d.m(t)};ca.requestFormReset=function(t){xa.d.r(t)};ca.unstable_batchedUpdates=function(t,e){return t(e)};ca.useFormState=function(t,e,a){return Qo.H.useFormState(t,e,a)};ca.useFormStatus=function(){return Qo.H.useHostTransitionStatus()};ca.version="19.3.1"});var H0=Ii((iD,k0)=>{"use strict";function z0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z0)}catch(t){console.error(t)}}z0(),k0.exports=F0()});var AM=Ii(Ff=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yt=O0(),Ly=Sr(),lC=H0();function Y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ay(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Fl(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function wy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ey(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function V0(t){if(Fl(t)!==t)throw Error(Y(188))}function uC(t){var e=t.alternate;if(!e){if(e=Fl(t),e===null)throw Error(Y(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return V0(i),t;if(s===n)return V0(i),e;s=s.sibling}throw Error(Y(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(Y(189))}}if(a.alternate!==n)throw Error(Y(190))}if(a.tag!==3)throw Error(Y(188));return a.stateNode.current===a?t:e}function Iy(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Iy(t),e!==null)return e;t=t.sibling}return null}function Ia(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Ia(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function Js(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function G0(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function Ry(t){var e=[null,null],a=Js(t);return a===null||Dy(e,t,a.child,{foundSelf:!1}),e}function Dy(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Dy(t,e,a.child,n))return!0;a=a.sibling}return!1}function Wt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Y(559))}}var Ir=null,Tp=null;function cC(t,e,a){return t===a?!0:t===e?(Ir=t,!0):!1}function fC(t,e,a){return t===a?(Tp=t,!1):t===e?(Tp!==null&&(Ir=t),!0):!1}function q0(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Lp(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var St=Object.assign,dC=Symbol.for("react.element"),nc=Symbol.for("react.transitional.element"),il=Symbol.for("react.portal"),Rr=Symbol.for("react.fragment"),Uy=Symbol.for("react.strict_mode"),Ap=Symbol.for("react.profiler"),Py=Symbol.for("react.consumer"),kn=Symbol.for("react.context"),Nm=Symbol.for("react.forward_ref"),wp=Symbol.for("react.suspense"),Ep=Symbol.for("react.suspense_list"),Bm=Symbol.for("react.memo"),Ni=Symbol.for("react.lazy"),Ip=Symbol.for("react.activity"),hC=Symbol.for("react.legacy_hidden"),pC=Symbol.for("react.memo_cache_sentinel"),Rp=Symbol.for("react.view_transition"),mC=Symbol.for("react.recoverable"),X0=Symbol.iterator;function jo(t){return t===null||typeof t!="object"?null:(t=X0&&t[X0]||t["@@iterator"],typeof t=="function"?t:null)}var gC=Symbol.for("react.client.reference");function Dp(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===gC?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Rr:return"Fragment";case Ap:return"Profiler";case Uy:return"StrictMode";case wp:return"Suspense";case Ep:return"SuspenseList";case Ip:return"Activity";case Rp:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case il:return"Portal";case kn:return t.displayName||"Context";case Py:return(t._context.displayName||"Context")+".Consumer";case Nm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Bm:return e=t.displayName||null,e!==null?e:Dp(t.type)||"Memo";case Ni:e=t._payload,t=t._init;try{return Dp(t(e))}catch{}}return null}var sl=Array.isArray,Oe=Ly.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot=lC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bs={pending:!1,data:null,method:null,action:null},Up=[],Dr=-1;function Yn(t){return{current:t}}function ia(t){0>Dr||(t.current=Up[Dr],Up[Dr]=null,Dr--)}function Lt(t,e){Dr++,Up[Dr]=t.current,t.current=e}var qn=Yn(null),Ml=Yn(null),Xi=Yn(null),Gc=Yn(null);function qc(t,e){switch(Lt(Xi,e),Lt(Ml,t),Lt(qn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?sy(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=sy(e),t=aM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ia(qn),Lt(qn,t)}function jr(){ia(qn),ia(Ml),ia(Xi)}function Pp(t){var e=t.memoizedState;e!==null&&(lo._currentValue=e.memoizedState,Lt(Gc,t)),e=qn.current;var a=aM(e,t.type);e!==a&&(Lt(Ml,t),Lt(qn,a))}function Xc(t){Ml.current===t&&(ia(qn),ia(Ml)),Gc.current===t&&(ia(Gc),lo._currentValue=Bs)}var Zh,W0;function Pi(t){if(Zh===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Zh=e&&e[1]||"",W0=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zh+t+W0}var Kh=!1;function Jh(t,e){if(!t||Kh)return"";Kh=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(x){var d=x}Reflect.construct(t,[],h)}else{try{h.call()}catch(x){d=x}h=!1;try{var p=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new t}finally{h&&(p!==void 0?Object.defineProperty(t.prototype,"props",p):delete t.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{Kh=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pi(a):""}function xC(t,e){switch(t.tag){case 26:case 27:case 5:return Pi(t.type);case 16:return Pi("Lazy");case 13:return t.child!==e&&e!==null?Pi("Suspense Fallback"):Pi("Suspense");case 19:return Pi("SuspenseList");case 0:case 15:return Jh(t.type,!1);case 11:return Jh(t.type.render,!1);case 1:return Jh(t.type,!0);case 31:return Pi("Activity");case 30:return Pi("ViewTransition");default:return""}}function Y0(t){try{var e="",a=null;do e+=xC(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Op=Object.prototype.hasOwnProperty,Fm=Yt.unstable_scheduleCallback,Qh=Yt.unstable_cancelCallback,vC=Yt.unstable_shouldYield,yC=Yt.unstable_requestPaint,Ga=Yt.unstable_now,_C=Yt.unstable_getCurrentPriorityLevel,Oy=Yt.unstable_ImmediatePriority,Ny=Yt.unstable_UserBlockingPriority,Wc=Yt.unstable_NormalPriority,SC=Yt.unstable_LowPriority,By=Yt.unstable_IdlePriority,MC=Yt.log,bC=Yt.unstable_setDisableYieldValue,zl=null,qa=null;function zi(t){if(typeof MC=="function"&&bC(t),qa&&typeof qa.setStrictMode=="function")try{qa.setStrictMode(zl,t)}catch{}}var Xa=Math.clz32?Math.clz32:LC,CC=Math.log,TC=Math.LN2;function LC(t){return t>>>=0,t===0?32:31-(CC(t)/TC|0)|0}var ic=256,sc=262144,rc=4194304;function Ds(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function yf(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Ds(n):(r&=o,r!==0?i=Ds(r):a||(a=o&~t,a!==0&&(i=Ds(a))))):(o=n&~s,o!==0?i=Ds(o):r!==0?i=Ds(r):a||(a=n&~t,a!==0&&(i=Ds(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function kl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Fy(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Xa(a),i=1<<n;e|=t[n],a&=~i}return e}function AC(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zy(){var t=rc;return rc<<=1,(rc&62914560)===0&&(rc=4194304),t}function jh(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Hl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function wC(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-Xa(a),h=1<<f;o[f]=0,l[f]=-1;var d=u[f];if(d!==null)for(u[f]=null,f=0;f<d.length;f++){var p=d[f];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&ky(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function ky(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Xa(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function Hy(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Xa(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function Vy(t,e){var a=e&-e;return a=(a&42)!==0?1:zm(a),(a&(t.suspendedLanes|e))!==0?0:a}function zm(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function km(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Gy(){var t=ot.p;return t!==0?t:(t=window.event,t===void 0?32:CM(t.type))}function Z0(t,e){var a=ot.p;try{return ot.p=t,e()}finally{ot.p=a}}var mi=Math.random().toString(36).slice(2),aa="__reactFiber$"+mi,Ra="__reactProps$"+mi,fo="__reactContainer$"+mi,K0="__reactEvents$"+mi,EC="__reactListeners$"+mi,IC="__reactHandles$"+mi,J0="__reactResources$"+mi,Vl="__reactMarker$"+mi,Yc="__reactLoad$"+mi;function _f(t){delete t[aa],delete t[Ra],delete t[EC],delete t[IC]}function Os(t){var e;if(e=t[aa])return e;for(var a=t.parentNode;a;){if(e=a[fo]||a[aa]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=hy(t);t!==null;){if(a=t[aa])return a;t=hy(t)}return e}t=a,a=t.parentNode}return null}function ho(t){if(t=t[aa]||t[fo]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function rl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Y(33))}function Vr(t){var e=t[J0];return e||(e=t[J0]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function jt(t){t[Vl]=!0}function qy(t){t[Yc]=void 0}var Xy=new Set,Wy={};function Qs(t,e){$r(t,e),$r(t+"Capture",e)}function $r(t,e){for(Wy[t]=e,t=0;t<e.length;t++)Xy.add(e[t])}var RC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Q0={},j0={};function DC(t){return Op.call(j0,t)?!0:Op.call(Q0,t)?!1:RC.test(t)?j0[t]=!0:(Q0[t]=!0,!1)}var st=!1;function $0(){var t=st;return st=!1,t}function Cc(t,e,a){if(DC(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function oc(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function ni(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function za(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Yy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function UC(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Np(t){if(!t._valueTracker){var e=Yy(t)?"checked":"value";t._valueTracker=UC(t,e,""+t[e])}}function Zy(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=Yy(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var PC=/[\n"\\]/g;function ln(t){return t.replace(PC,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Bp(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+za(e)):t.value!==""+za(e)&&(t.value=""+za(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?$h(t,za(t.value)):$h(t,za(e)):a!=null?$h(t,za(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+za(o):t.removeAttribute("name")}function Ky(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Np(t);return}a=a!=null?""+za(a):"",e=e!=null?""+za(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Np(t)}function $h(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Gr(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+za(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Jy(t,e,a){if(e!=null&&(e=""+za(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+za(a):""}function Qy(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Y(92));if(sl(n)){if(1<n.length)throw Error(Y(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=za(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Np(t)}function eo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var OC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ev(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||OC.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function jy(t,e,a){if(e!=null&&typeof e!="object")throw Error(Y(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",st=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(ev(t,i,n),st=!0)}else for(var s in e)e.hasOwnProperty(s)&&ev(t,s,e[s])}function Hm(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var NC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),BC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tc(t){return BC.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Hn(){}var Fp=null;function Vm(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ur=null,qr=null;function tv(t){var e=ho(t);if(e&&(t=e.stateNode)){var a=t[Ra]||null;e:switch(t=e.stateNode,e.type){case"input":if(Bp(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ln(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Ra]||null;if(!i)throw Error(Y(90));Bp(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Zy(n)}break e;case"textarea":Jy(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Gr(t,!!a.multiple,e,!1)}}}var ep=!1;function $y(t,e,a){if(ep)return t(e,a);ep=!0;try{var n=t(e);return n}finally{if(ep=!1,(Ur!==null||qr!==null)&&(Pf(),Ur&&(e=Ur,t=qr,qr=Ur=null,tv(e),t)))for(e=0;e<t.length;e++)tv(t[e])}}function bl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Ra]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Y(231,e,typeof a));return a}var ui=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zp=!1;if(ui)try{Cr={},Object.defineProperty(Cr,"passive",{get:function(){zp=!0}}),window.addEventListener("test",Cr,Cr),window.removeEventListener("test",Cr,Cr)}catch{zp=!1}var Cr,ki=null,Gm=null,Lc=null;function e_(){if(Lc)return Lc;var t,e=Gm,a=e.length,n,i="value"in ki?ki.value:ki.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return Lc=i.slice(t,1<n?1-n:void 0)}function Ac(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function lc(){return!0}function av(){return!1}function Sa(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?lc:av,this.isPropagationStopped=av,this}return St(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=lc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=lc)},persist:function(){},isPersistent:lc}),e}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=Sa(rs),Gl=St({},rs,{view:0,detail:0}),FC=Sa(Gl),tp,ap,$o,Mf=St({},Gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==$o&&($o&&t.type==="mousemove"?(tp=t.screenX-$o.screenX,ap=t.screenY-$o.screenY):ap=tp=0,$o=t),tp)},movementY:function(t){return"movementY"in t?t.movementY:ap}}),nv=Sa(Mf),zC=St({},Mf,{dataTransfer:0}),kC=Sa(zC),HC=St({},Gl,{relatedTarget:0}),np=Sa(HC),VC=St({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),GC=Sa(VC),qC=St({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),XC=Sa(qC),WC=St({},rs,{data:0}),iv=Sa(WC),YC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ZC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},KC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JC(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=KC[t])?!!e[t]:!1}function qm(){return JC}var QC=St({},Gl,{key:function(t){if(t.key){var e=YC[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ac(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ZC[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qm,charCode:function(t){return t.type==="keypress"?Ac(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ac(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jC=Sa(QC),$C=St({},Mf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sv=Sa($C),eT=St({},rs,{submitter:0}),tT=Sa(eT),aT=St({},Gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qm}),nT=Sa(aT),iT=St({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),sT=Sa(iT),rT=St({},Mf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oT=Sa(rT),lT=St({},rs,{newState:0,oldState:0,source:0}),uT=Sa(lT),cT=[9,13,27,32],Xm=ui&&"CompositionEvent"in window,ul=null;ui&&"documentMode"in document&&(ul=document.documentMode);var fT=ui&&"TextEvent"in window&&!ul,t_=ui&&(!Xm||ul&&8<ul&&11>=ul),rv=" ",ov=!1;function a_(t,e){switch(t){case"keyup":return cT.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Pr=!1;function dT(t,e){switch(t){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(ov=!0,rv);case"textInput":return t=e.data,t===rv&&ov?null:t;default:return null}}function hT(t,e){if(Pr)return t==="compositionend"||!Xm&&a_(t,e)?(t=e_(),Lc=Gm=ki=null,Pr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return t_&&e.locale!=="ko"?null:e.data;default:return null}}var pT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!pT[t.type]:e==="textarea"}function i_(t,e,a,n){Ur?qr?qr.push(n):qr=[n]:Ur=n,e=gf(e,"onChange"),0<e.length&&(a=new Sf("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var cl=null,Cl=null;function mT(t){$S(t,0)}function bf(t){var e=rl(t);if(Zy(e))return t}function uv(t,e){if(t==="change")return e}var s_=!1;ui&&(ui?(cc="oninput"in document,cc||(ip=document.createElement("div"),ip.setAttribute("oninput","return;"),cc=typeof ip.oninput=="function"),uc=cc):uc=!1,s_=uc&&(!document.documentMode||9<document.documentMode));var uc,cc,ip;function cv(){cl&&(cl.detachEvent("onpropertychange",r_),Cl=cl=null)}function r_(t){if(t.propertyName==="value"&&bf(Cl)){var e=[];i_(e,Cl,t,Vm(t)),$y(mT,e)}}function gT(t,e,a){t==="focusin"?(cv(),cl=e,Cl=a,cl.attachEvent("onpropertychange",r_)):t==="focusout"&&cv()}function xT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bf(Cl)}function vT(t,e){if(t==="click")return bf(e)}function yT(t,e){if(t==="input"||t==="change")return bf(e)}function _T(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ya=typeof Object.is=="function"?Object.is:_T;function Tl(t,e){if(Ya(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Op.call(e,i)||!Ya(t[i],e[i]))return!1}return!0}function kp(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function fv(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function dv(t,e){var a=fv(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=fv(a)}}function o_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?o_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function l_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=kp(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=kp(t.document)}return e}function Wm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var ST=ui&&"documentMode"in document&&11>=document.documentMode,Or=null,Hp=null,fl=null,Vp=!1;function hv(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Vp||Or==null||Or!==kp(n)||(n=Or,"selectionStart"in n&&Wm(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),fl&&Tl(fl,n)||(fl=n,n=gf(Hp,"onSelect"),0<n.length&&(e=new Sf("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Or)))}function Is(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Nr={animationend:Is("Animation","AnimationEnd"),animationiteration:Is("Animation","AnimationIteration"),animationstart:Is("Animation","AnimationStart"),transitionrun:Is("Transition","TransitionRun"),transitionstart:Is("Transition","TransitionStart"),transitioncancel:Is("Transition","TransitionCancel"),transitionend:Is("Transition","TransitionEnd")},sp={},u_={};ui&&(u_=document.createElement("div").style,"AnimationEvent"in window||(delete Nr.animationend.animation,delete Nr.animationiteration.animation,delete Nr.animationstart.animation),"TransitionEvent"in window||delete Nr.transitionend.transition);function js(t){if(sp[t])return sp[t];if(!Nr[t])return t;var e=Nr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in u_)return sp[t]=e[a];return t}var c_=js("animationend"),f_=js("animationiteration"),d_=js("animationstart"),MT=js("transitionrun"),bT=js("transitionstart"),CT=js("transitioncancel"),h_=js("transitionend"),p_=new Map,Gp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Gp.push("scrollEnd");function bn(t,e){p_.set(t,e),Qs(e,[t])}var TT=0;function ci(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Mn.identifierPrefix;var a=TT++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function pv(t){if(t==null||typeof t=="string")return t;var e=null,a=Qr;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function gi(t,e){return t=pv(t),e=pv(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Zc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},sn=[],Br=0,Ym=0;function Cf(){for(var t=Br,e=Ym=Br=0;e<t;){var a=sn[e];sn[e++]=null;var n=sn[e];sn[e++]=null;var i=sn[e];sn[e++]=null;var s=sn[e];if(sn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&m_(a,i,s)}}function Tf(t,e,a,n){sn[Br++]=t,sn[Br++]=e,sn[Br++]=a,sn[Br++]=n,Ym|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Zm(t,e,a,n){return Tf(t,e,a,n),Kc(t)}function $s(t,e){return Tf(t,null,null,e),Kc(t)}function m_(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Xa(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Kc(t){if(50<Sl)throw Sl=0,Bc=null,Error(Y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Fr={};function LT(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wa(t,e,a,n){return new LT(t,e,a,n)}function Km(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oi(t,e){var a=t.alternate;return a===null?(a=wa(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function g_(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function wc(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")Km(n)&&(r=1);else if(typeof n=="string")r=jL(t,a,qn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case Ip:return t=wa(31,a,e,i),t.elementType=Ip,t.lanes=s,t;case Rr:return Fs(a.children,i,s,e);case Uy:r=8,i|=24;break;case Ap:return t=wa(12,a,e,i|2),t.elementType=Ap,t.lanes=s,t;case wp:return t=wa(13,a,e,i),t.elementType=wp,t.lanes=s,t;case Ep:return t=wa(19,a,e,i),t.elementType=Ep,t.lanes=s,t;case hC:case Rp:return t=i|32,t=wa(30,a,e,t),t.elementType=Rp,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case kn:r=10;break e;case Py:r=9;break e;case Nm:r=11;break e;case Bm:r=14;break e;case Ni:r=16,n=null;break e}r=29,a=Error(Y(130,t===null?"null":typeof t,"")),n=null}return e=wa(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Fs(t,e,a,n){return t=wa(7,t,n,e),t.lanes=a,t}function rp(t,e,a){return t=wa(6,t,null,e),t.lanes=a,t}function x_(t){var e=wa(18,null,null,0);return e.stateNode=t,e}function op(t,e,a){return e=wa(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var mv=new WeakMap;function un(t,e){if(typeof t=="object"&&t!==null){var a=mv.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Y0(e)},mv.set(t,e),e)}return{value:t,source:e,stack:Y0(e)}}var zr=[],kr=0,Jc=null,Ll=0,rn=[],on=0,ts=null,Vn=1,Gn="";function si(t,e){zr[kr++]=Ll,zr[kr++]=Jc,Jc=t,Ll=e}function v_(t,e,a){rn[on++]=Vn,rn[on++]=Gn,rn[on++]=ts,ts=t;var n=Vn;t=Gn;var i=32-Xa(n)-1;n&=~(1<<i),a+=1;var s=32-Xa(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Vn=1<<32-Xa(e)+i|a<<i|n,Gn=s+t}else Vn=1<<s|a<<i|n,Gn=t}function Lf(t){t.return!==null&&(si(t,1),v_(t,1,0))}function Jm(t){for(;t===Jc;)Jc=zr[--kr],zr[kr]=null,Ll=zr[--kr],zr[kr]=null;for(;t===ts;)ts=rn[--on],rn[on]=null,Gn=rn[--on],rn[on]=null,Vn=rn[--on],rn[on]=null}function y_(t,e){rn[on++]=Vn,rn[on++]=Gn,rn[on++]=ts,Vn=e.id,Gn=e.overflow,ts=t}var $t=null,Tt=null,We=!1,Wi=null,cn=!1,qp=Error(Y(519));function as(t){var e=Error(Y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Al(un(e,t)),qp}function gv(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[aa]=t,e[Ra]=n,a){case"dialog":Ke("cancel",e),Ke("close",e);break;case"iframe":case"object":case"embed":Ke("load",e);break;case"video":case"audio":for(a=0;a<Rl.length;a++)Ke(Rl[a],e);break;case"source":Ke("error",e);break;case"img":case"image":case"link":Ke("error",e),Ke("load",e);break;case"details":Ke("toggle",e);break;case"input":Ke("invalid",e),Ky(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Ke("invalid",e);break;case"textarea":Ke("invalid",e),Qy(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||tM(e.textContent,a)?(n.popover!=null&&(Ke("beforetoggle",e),Ke("toggle",e)),n.onScroll!=null&&Ke("scroll",e),n.onScrollEnd!=null&&Ke("scrollend",e),n.onClick!=null&&(e.onclick=Hn),e=!0):e=!1,e||as(t,!0)}function Qc(t){for($t=t.return;$t;)switch($t.tag){case 5:case 31:case 13:cn=!1;return;case 27:case 3:cn=!0;return;default:$t=$t.return}}function Tr(t){if(t!==$t)return!1;if(!We)return Qc(t),We=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||wm(t.type,t.memoizedProps)),a=!a),a&&Tt&&as(t),Qc(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));Tt=dy(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));Tt=dy(t)}else e===27?(e=Tt,os(t.type)?(t=Dm,Dm=null,Tt=t):Tt=e):Tt=$t?fn(t.stateNode.nextSibling):null;return!0}function Vs(){Tt=$t=null,We=!1}function lp(){var t=Wi;return t!==null&&(La===null?La=t:La.push.apply(La,t),Wi=null),t}function Al(t){Wi===null?Wi=[t]:Wi.push(t)}var Xp=Yn(null),er=null,ri=null;function Hi(t,e,a){Lt(Xp,e._currentValue),e._currentValue=a}function li(t){t._currentValue=Xp.current,ia(Xp)}function Ec(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Wp(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),Ec(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(Y(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),Ec(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),Ec(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Gs(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(Y(387));if(r=r.memoizedProps,r!==null){var o=i.type;Ya(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Gc.current){if(r=i.alternate,r===null)throw Error(Y(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(lo):t=[lo])}i=i.return}return t!==null&&Wp(e,t,a,n),e.flags|=262144,t!==null}function jc(t){for(t=t.firstContext;t!==null;){if(!Ya(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function qs(t){er=t,ri=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function na(t){return __(er,t)}function fc(t,e){return er===null&&qs(t),__(t,e)}function __(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},ri===null){if(t===null)throw Error(Y(308));ri=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ri=ri.next=e;return a}var AT=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},wT=Yt.unstable_scheduleCallback,ET=Yt.unstable_NormalPriority,Vt={$$typeof:kn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qm(){return{controller:new AT,data:new Map,refCount:0}}function ql(t){t.refCount--,t.refCount===0&&wT(ET,function(){t.controller.abort()})}function xv(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var ol=null;function IT(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var dl=null,Yp=0,Xs=0,Xr=null;function RT(t,e){if(dl===null){var a=dl=[];Yp=0,Xs=Tg(),Xr={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Yp++,e.then(vv,vv),e}function vv(){if(--Yp===0&&(ol=null,dl!==null)){Xr!==null&&(Xr.status="fulfilled");var t=dl;dl=null,Xs=0,Xr=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function DT(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var yv=Oe.S;Oe.S=function(t,e){if(FS=Ga(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&RT(t,e),ol!==null)for(var a=so;a!==null;)xv(a,ol),a=a.next;if(a=t.types,a!==null){for(var n=so;n!==null;)xv(n,a),n=n.next;if(Xs!==0){n=ol,n===null&&(n=ol=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}yv!==null&&yv(t,e)};var zs=Yn(null);function jm(){var t=zs.current;return t!==null?t:_t.pooledCache}function Ic(t,e){e===null?Lt(zs,zs.current):Lt(zs,e.pool)}function S_(){var t=jm();return t===null?null:{parent:Vt._currentValue,pool:t}}var po=Error(Y(460)),$m=Error(Y(474)),Af=Error(Y(542)),$c={then:function(){}};function _v(t){return t=t.status,t==="fulfilled"||t==="rejected"}function M_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Hn,Hn),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Mv(t),t===void 0&&!("reason"in e)?Error(Y(600)):t;default:if(typeof e.status=="string")e.then(Hn,Hn);else{if(t=_t,t!==null&&100<t.shellSuspendCounter)throw Error(Y(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Mv(t),t}throw ks=e,po}}function Us(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ks=a,po):a}}var ks=null;function Sv(){if(ks===null)throw Error(Y(459));var t=ks;return ks=null,t}function Mv(t){if(t===po||t===Af)throw Error(Y(483))}var Wr=null,wl=0;function dc(t){var e=wl;return wl+=1,Wr===null&&(Wr=[]),M_(Wr,t,e)}function Ui(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function hc(t,e){throw e.$$typeof===dC?Error(Y(525)):(t=Object.prototype.toString.call(e),Error(Y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function b_(t){function e(c,m){if(t){var v=c.deletions;v===null?(c.deletions=[m],c.flags|=16):v.push(m)}}function a(c,m){if(!t)return null;for(;m!==null;)e(c,m),m=m.sibling;return null}function n(c){for(var m=new Map;c!==null;)c.key===null?m.set(c.index,c):m.set(c.key,c),c=c.sibling;return m}function i(c,m){return c=oi(c,m),c.index=0,c.sibling=null,c}function s(c,m,v){return c.index=v,t?(v=c.alternate,v!==null?(v=v.index,v<m?(c.flags|=2,m):v):(c.flags|=134217730,m)):(c.flags|=1048576,m)}function r(c){return t&&c.alternate===null&&(c.flags|=134217730),c}function o(c,m,v,y){return m===null||m.tag!==6?(m=rp(v,c.mode,y),m.return=c,m):(m=i(m,v),m.return=c,m)}function l(c,m,v,y){var L=v.type;return L===Rr?(c=f(c,m,v.props.children,y,v.key),Ui(c,v),c):m!==null&&(m.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Ni&&Us(L)===m.type)?(m=i(m,v.props),Ui(m,v),m.return=c,m):(m=wc(v.type,v.key,v.props,null,c.mode,y),Ui(m,v),m.return=c,m)}function u(c,m,v,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=op(v,c.mode,y),m.return=c,m):(m=i(m,v.children||[]),m.return=c,m)}function f(c,m,v,y,L){return m===null||m.tag!==7?(m=Fs(v,c.mode,y,L),m.return=c,m):(m=i(m,v),m.return=c,m)}function h(c,m,v){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=rp(""+m,c.mode,v),m.return=c,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case nc:return v=wc(m.type,m.key,m.props,null,c.mode,v),Ui(v,m),v.return=c,v;case il:return m=op(m,c.mode,v),m.return=c,m;case Ni:return m=Us(m),h(c,m,v)}if(sl(m)||jo(m))return m=Fs(m,c.mode,v,null),m.return=c,m;if(typeof m.then=="function")return h(c,dc(m),v);if(m.$$typeof===kn)return h(c,fc(c,m),v);hc(c,m)}return null}function d(c,m,v,y){var L=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return L!==null?null:o(c,m,""+v,y);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case nc:return v.key===L?l(c,m,v,y):null;case il:return v.key===L?u(c,m,v,y):null;case Ni:return v=Us(v),d(c,m,v,y)}if(sl(v)||jo(v))return L!==null?null:f(c,m,v,y,null);if(typeof v.then=="function")return d(c,m,dc(v),y);if(v.$$typeof===kn)return d(c,m,fc(c,v),y);hc(c,v)}return null}function p(c,m,v,y,L){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(v)||null,o(m,c,""+y,L);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case nc:return c=c.get(y.key===null?v:y.key)||null,l(m,c,y,L);case il:return c=c.get(y.key===null?v:y.key)||null,u(m,c,y,L);case Ni:return y=Us(y),p(c,m,v,y,L)}if(sl(y)||jo(y))return c=c.get(v)||null,f(m,c,y,L,null);if(typeof y.then=="function")return p(c,m,v,dc(y),L);if(y.$$typeof===kn)return p(c,m,v,fc(m,y),L);hc(m,y)}return null}function x(c,m,v,y){for(var L=null,T=null,A=m,I=m=0,C=null;A!==null&&I<v.length;I++){A.index>I?(C=A,A=null):C=A.sibling;var M=d(c,A,v[I],y);if(M===null){A===null&&(A=C);break}t&&A&&M.alternate===null&&e(c,A),m=s(M,m,I),T===null?L=M:T.sibling=M,T=M,A=C}if(I===v.length)return a(c,A),We&&si(c,I),L;if(A===null){for(;I<v.length;I++)A=h(c,v[I],y),A!==null&&(m=s(A,m,I),T===null?L=A:T.sibling=A,T=A);return We&&si(c,I),L}for(A=n(A);I<v.length;I++)C=p(A,c,I,v[I],y),C!==null&&(t&&(M=C.alternate,M!==null&&A.delete(M.key===null?I:M.key)),m=s(C,m,I),T===null?L=C:T.sibling=C,T=C);return t&&A.forEach(function(R){return e(c,R)}),We&&si(c,I),L}function _(c,m,v,y){if(v==null)throw Error(Y(151));for(var L=null,T=null,A=m,I=m=0,C=null,M=v.next();A!==null&&!M.done;I++,M=v.next()){A.index>I?(C=A,A=null):C=A.sibling;var R=d(c,A,M.value,y);if(R===null){A===null&&(A=C);break}t&&A&&R.alternate===null&&e(c,A),m=s(R,m,I),T===null?L=R:T.sibling=R,T=R,A=C}if(M.done)return a(c,A),We&&si(c,I),L;if(A===null){for(;!M.done;I++,M=v.next())M=h(c,M.value,y),M!==null&&(m=s(M,m,I),T===null?L=M:T.sibling=M,T=M);return We&&si(c,I),L}for(A=n(A);!M.done;I++,M=v.next())M=p(A,c,I,M.value,y),M!==null&&(t&&(C=M.alternate,C!==null&&A.delete(C.key===null?I:C.key)),m=s(M,m,I),T===null?L=M:T.sibling=M,T=M);return t&&A.forEach(function(D){return e(c,D)}),We&&si(c,I),L}function g(c,m,v,y){if(typeof v=="object"&&v!==null&&v.type===Rr&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case nc:e:{for(var L=v.key;m!==null;){if(m.key===L){if(L=v.type,L===Rr){if(m.tag===7){a(c,m.sibling),y=i(m,v.props.children),Ui(y,v),y.return=c,c=y;break e}}else if(m.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Ni&&Us(L)===m.type){a(c,m.sibling),y=i(m,v.props),Ui(y,v),y.return=c,c=y;break e}a(c,m);break}else e(c,m);m=m.sibling}v.type===Rr?(y=Fs(v.props.children,c.mode,y,v.key),Ui(y,v),y.return=c,c=y):(y=wc(v.type,v.key,v.props,null,c.mode,y),Ui(y,v),y.return=c,c=y)}return r(c);case il:e:{for(L=v.key;m!==null;){if(m.key===L)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){a(c,m.sibling),y=i(m,v.children||[]),y.return=c,c=y;break e}else{a(c,m);break}else e(c,m);m=m.sibling}y=op(v,c.mode,y),y.return=c,c=y}return r(c);case Ni:return v=Us(v),g(c,m,v,y)}if(sl(v))return x(c,m,v,y);if(jo(v)){if(L=jo(v),typeof L!="function")throw Error(Y(150));return v=L.call(v),_(c,m,v,y)}if(typeof v.then=="function")return g(c,m,dc(v),y);if(v.$$typeof===kn)return g(c,m,fc(c,v),y);hc(c,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,m!==null&&m.tag===6?(a(c,m.sibling),y=i(m,v),y.return=c,c=y):(a(c,m),y=rp(v,c.mode,y),y.return=c,c=y),r(c)):a(c,m)}return function(c,m,v,y){try{wl=0;var L=g(c,m,v,y);return Wr=null,L}catch(A){if(A===po||A===Af)throw A;var T=wa(29,A,null,c.mode);return T.lanes=y,T.return=c,T}}}var Ws=b_(!0),C_=b_(!1),Bi=!1;function eg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zp(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Yi(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Zi(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(rt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Kc(t),m_(t,null,a),e}return Tf(t,n,e,a),Kc(t)}function hl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Hy(t,a)}}function up(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Kp=!1;function pl(){if(Kp){var t=Xr;if(t!==null)throw t}}function ml(t,e,a,n){Kp=!1;var i=t.updateQueue;Bi=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;r=0,f=u=l=null,o=s;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(je&d)===d:(n&d)===d){d!==0&&d===Xs&&(Kp=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,_=o;d=e;var g=a;switch(_.tag){case 1:if(x=_.payload,typeof x=="function"){h=x.call(g,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=_.payload,d=typeof x=="function"?x.call(g,h,d):x,d==null)break e;h=St({},h,d);break e;case 2:Bi=!0}}d=o.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=p,l=h):f=f.next=p,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);f===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),ss|=r,t.lanes=r,t.memoizedState=h}}function T_(t,e){if(typeof t!="function")throw Error(Y(191,t));t.call(e)}function L_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)T_(a[t],e)}var ns=Yn(null),ef=Yn(0);function bv(t,e){t=pi,Lt(ef,t),Lt(ns,e),pi=t|e.baseLanes}function Jp(){Lt(ef,pi),Lt(ns,ns.current)}function tg(){pi=ef.current,ia(ns),ia(ef)}var oa=Yn(null),fa=null;function Ki(t){var e=t.alternate;Lt(sa,sa.current&1),Lt(oa,t),fa===null&&(e===null||ns.current!==null||e.memoizedState!==null)&&(fa=t)}function Qp(t){Lt(sa,sa.current),Lt(oa,t),fa===null&&(fa=t)}function A_(t){t.tag===22?(Lt(sa,sa.current),Lt(oa,t),fa===null&&(fa=t)):Ji()}function Ji(){Lt(sa,sa.current),Lt(oa,oa.current)}function ka(t){ia(oa),fa===t&&(fa=null),ia(sa)}var sa=Yn(0);function El(t,e){Lt(oa,oa.current),Lt(sa,e)}function ag(t){ia(sa),ia(oa),fa===t&&(fa=null)}function tf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Rm(a)||Eg(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var fi=0,Ve=null,xt=null,Ht=null,af=!1,Yr=!1,Ys=!1,nf=0,Il=0,Zr=null,UT=0;function Nt(){throw Error(Y(321))}function ng(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Ya(t[a],e[a]))return!1;return!0}function ig(t,e,a,n,i,s){return fi=s,Ve=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Oe.H=t===null||t.memoizedState===null?iS:sS,Ys=!1,s=a(n,i),Ys=!1,Yr&&(s=E_(e,a,n,i)),w_(t),s}function w_(t){Oe.H=sf;var e=xt!==null&&xt.next!==null;if(fi=0,Ht=xt=Ve=null,af=!1,Il=0,Zr=null,e)throw Error(Y(300));t===null||Gt||(t=t.dependencies,t!==null&&jc(t)&&(Gt=!0))}function E_(t,e,a,n){Ve=t;var i=0;do{if(Yr&&(Zr=null),Il=0,Yr=!1,25<=i)throw Error(Y(301));if(i+=1,Ht=xt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Oe.H=HT,s=e(a,n)}while(Yr);return s}function PT(){var t=Oe.H,e=t.useState()[0];return e=typeof e.then=="function"?Xl(e):e,t=t.useState()[0],(xt!==null?xt.memoizedState:null)!==t&&(Ve.flags|=1024),e}function sg(){var t=nf!==0;return nf=0,t}function rg(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function og(t){if(af){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}af=!1}fi=0,Ht=xt=Ve=null,Yr=!1,Il=nf=0,Zr=null}function _a(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?Ve.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function Ft(){if(xt===null){var t=Ve.alternate;t=t!==null?t.memoizedState:null}else t=xt.next;var e=Ht===null?Ve.memoizedState:Ht.next;if(e!==null)Ht=e,xt=t;else{if(t===null)throw Ve.alternate===null?Error(Y(467)):Error(Y(310));xt=t,t={memoizedState:xt.memoizedState,baseState:xt.baseState,baseQueue:xt.baseQueue,queue:xt.queue,next:null},Ht===null?Ve.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function wf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xl(t){var e=Il;return Il+=1,Zr===null&&(Zr=[]),t=M_(Zr,t,e),e=Ve,(Ht===null?e.memoizedState:Ht.next)===null&&(e=e.alternate,Oe.H=e===null||e.memoizedState===null?iS:sS),t}function Ef(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xl(t);if(t.$$typeof===mC)return;if(t.$$typeof===kn)return na(t)}throw Error(Y(438,String(t)))}function lg(t){var e=null,a=Ve.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=Ve.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=wf(),Ve.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=pC;return e.index++,a}function di(t,e){return typeof e=="function"?e(t):e}function Rc(t){var e=Ft();return ug(e,xt,t)}function ug(t,e,a){var n=t.queue;if(n===null)throw Error(Y(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var h=u.lane&-536870913;if(h!==u.lane?(je&h)===h:(fi&h)===h){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===Xs&&(f=!0);else if((fi&d)===d){u=u.next,d===Xs&&(f=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,Ve.lanes|=d,ss|=d;h=u.action,Ys&&a(s,h),s=u.hasEagerState?u.eagerState:a(s,h)}else d={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,Ve.lanes|=h,ss|=h;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Ya(s,t.memoizedState)&&(Gt=!0,f&&(a=Xr,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function cp(t){var e=Ft(),a=e.queue;if(a===null)throw Error(Y(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Ya(s,e.memoizedState)||(Gt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function I_(t,e,a){var n=Ve,i=Ft(),s=We;if(s){if(a===void 0)throw Error(Y(407));a=a()}else a=e();var r=!Ya((xt||i).memoizedState,a);if(r&&(i.memoizedState=a,Gt=!0),i=i.queue,cg(U_.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||Ht!==null&&(Ht.memoizedState.tag&1)!==0,to(t?9:8,{destroy:void 0},D_.bind(null,n,i,a,e),null),t){if(n.flags|=2048,_t===null)throw Error(Y(349));s||(fi&127)!==0||R_(n,e,a)}return a}function R_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=Ve.updateQueue,e===null?(e=wf(),Ve.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function D_(t,e,a,n){e.value=a,e.getSnapshot=n,P_(e)&&O_(t)}function U_(t,e,a){return a(function(){P_(e)&&O_(t)})}function P_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Ya(t,a)}catch{return!0}}function O_(t){var e=$s(t,2);e!==null&&Ea(e,t,2)}function jp(t){var e=_a();if(typeof t=="function"){var a=t;if(t=a(),Ys){zi(!0);try{a()}finally{zi(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:di,lastRenderedState:t},e}function N_(t,e,a,n){return t.baseState=a,ug(t,xt,typeof n=="function"?n:di)}function OT(t,e,a,n,i){if(Rf(t))throw Error(Y(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Oe.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,B_(e,s)):(s.next=a.next,e.pending=a.next=s)}}function B_(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Oe.T,r={};r.types=s!==null?s.types:null,Oe.T=r;try{var o=a(i,n),l=Oe.S;l!==null&&l(r,o),Cv(t,e,o)}catch(u){$p(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Oe.T=s}}else try{s=a(i,n),Cv(t,e,s)}catch(u){$p(t,e,u)}}function Cv(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Tv(t,e,n)},function(n){return $p(t,e,n)}):Tv(t,e,a)}function Tv(t,e,a){e.status="fulfilled",e.value=a,F_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,B_(t,a)))}function $p(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,F_(e),e=e.next;while(e!==n)}t.action=null}function F_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function z_(t,e){return e}function Lv(t,e){if(We){var a=_t.formState;if(a!==null){e:{var n=Ve;if(We){if(Tt){t:{for(var i=Tt,s=cn;i.nodeType!==8;){if(!s){i=null;break t}if(i=fn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Tt=fn(i.nextSibling),n=i.data==="F!";break e}}as(n)}n=!1}n&&(e=a[0])}}return a=_a(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:z_,lastRenderedState:e},a.queue=n,a=tS.bind(null,Ve,n),n.dispatch=a,n=jp(!1),s=pg.bind(null,Ve,!1,n.queue),n=_a(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=OT.bind(null,Ve,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function Av(t){var e=Ft();return k_(e,xt,t)}function k_(t,e,a){if(e=ug(t,e,z_)[0],t=Rc(di)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Xl(e)}catch(r){throw r===po?Af:r}else n=e;e=Ft();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(Ve.flags|=2048,to(9,{destroy:void 0},NT.bind(null,i,a),null)),[n,s,t]}function NT(t,e){t.action=e}function wv(t){var e=Ft(),a=xt;if(a!==null)return k_(e,a,t);Ft(),e=e.memoizedState,a=Ft();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function to(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=Ve.updateQueue,e===null&&(e=wf(),Ve.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function H_(){return Ft().memoizedState}function Dc(t,e,a,n){var i=_a();Ve.flags|=t,i.memoizedState=to(1|e,{destroy:void 0},a,n===void 0?null:n)}function If(t,e,a,n){var i=Ft();n=n===void 0?null:n;var s=i.memoizedState.inst;xt!==null&&n!==null&&ng(n,xt.memoizedState.deps)?i.memoizedState=to(e,s,a,n):(Ve.flags|=t,i.memoizedState=to(1|e,s,a,n))}function Ev(t,e){Dc(8390656,8,t,e)}function cg(t,e){If(2048,8,t,e)}function BT(t){Ve.flags|=4;var e=Ve.updateQueue;if(e===null)e=wf(),Ve.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function V_(t){var e=Ft().memoizedState;return BT({ref:e,nextImpl:t}),function(){if((rt&2)!==0)throw Error(Y(440));return e.impl.apply(void 0,arguments)}}function G_(t,e){return If(4,2,t,e)}function q_(t,e){return If(4,4,t,e)}function X_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function W_(t,e,a){a=a!=null?a.concat([t]):null,If(4,4,X_.bind(null,e,t),a)}function fg(){}function Y_(t,e){var a=Ft();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&ng(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function Z_(t,e){var a=Ft();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&ng(e,n[1]))return n[0];if(n=t(),Ys){zi(!0);try{t()}finally{zi(!1)}}return a.memoizedState=[n,e],n}function dg(t,e,a){return a===void 0||(fi&1073741824)!==0&&(je&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=kS(),Ve.lanes|=t,ss|=t,a)}function K_(t,e,a,n){return Ya(a,e)?a:ns.current!==null?(t=dg(t,a,n),Ya(t,e)||(Gt=!0),t):(fi&106)===0||(fi&1073741824)!==0&&(je&261930)===0?(Gt=!0,t.memoizedState=a):(t=kS(),Ve.lanes|=t,ss|=t,e)}function J_(t,e,a,n,i){var s=ot.p;ot.p=s!==0&&8>s?s:8;var r=Oe.T,o={};o.types=r!==null?r.types:null,Oe.T=o,pg(t,!1,e,a);try{var l=i(),u=Oe.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=DT(l,n);gl(t,e,f,Wa(t))}else gl(t,e,n,Wa(t))}catch(h){gl(t,e,{then:function(){},status:"rejected",reason:h},Wa())}finally{ot.p=s,r!==null&&o.types!==null&&(r.types=o.types),Oe.T=r}}function FT(){}function em(t,e,a,n){if(t.tag!==5)throw Error(Y(476));var i=Q_(t).queue;J_(t,i,e,Bs,a===null?FT:function(){return j_(t),a(n)})}function Q_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Bs,baseState:Bs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:di,lastRenderedState:Bs},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:di,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function j_(t){var e=Q_(t);e.next===null&&(e=t.alternate.memoizedState),gl(t,e.next.queue,{},Wa())}function hg(){return na(lo)}function $_(){return Ft().memoizedState}function eS(){return Ft().memoizedState}function zT(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Wa();t=Yi(a);var n=Zi(e,t,a);n!==null&&(Ea(n,e,a),hl(n,e,a)),e={cache:Qm()},t.payload=e;return}e=e.return}}function kT(t,e,a){var n=Wa();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Rf(t)?aS(e,a):(a=Zm(t,e,a,n),a!==null&&(Ea(a,t,n),nS(a,e,n)))}function tS(t,e,a){var n=Wa();gl(t,e,a,n)}function gl(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Rf(t))aS(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Ya(o,r))return Tf(t,e,i,0),_t===null&&Cf(),!1}catch{}if(a=Zm(t,e,i,n),a!==null)return Ea(a,t,n),nS(a,e,n),!0}return!1}function pg(t,e,a,n){if(n={lane:2,revertLane:Tg(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rf(t)){if(e)throw Error(Y(479))}else e=Zm(t,a,n,2),e!==null&&Ea(e,t,2)}function Rf(t){var e=t.alternate;return t===Ve||e!==null&&e===Ve}function aS(t,e){Yr=af=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function nS(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Hy(t,a)}}var sf={readContext:na,use:Ef,useCallback:Nt,useContext:Nt,useEffect:Nt,useImperativeHandle:Nt,useLayoutEffect:Nt,useInsertionEffect:Nt,useMemo:Nt,useReducer:Nt,useRef:Nt,useState:Nt,useDebugValue:Nt,useDeferredValue:Nt,useTransition:Nt,useSyncExternalStore:Nt,useId:Nt,useHostTransitionStatus:Nt,useFormState:Nt,useActionState:Nt,useOptimistic:Nt,useMemoCache:Nt,useCacheRefresh:Nt,useEffectEvent:Nt},iS={readContext:na,use:Ef,useCallback:function(t,e){return _a().memoizedState=[t,e===void 0?null:e],t},useContext:na,useEffect:Ev,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Dc(4194308,4,X_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Dc(4194308,4,t,e)},useInsertionEffect:function(t,e){Dc(4,2,t,e)},useMemo:function(t,e){var a=_a();e=e===void 0?null:e;var n=t();if(Ys){zi(!0);try{t()}finally{zi(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=_a();if(a!==void 0){var i=a(e);if(Ys){zi(!0);try{a(e)}finally{zi(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=kT.bind(null,Ve,t),[n.memoizedState,t]},useRef:function(t){var e=_a();return t={current:t},e.memoizedState=t},useState:function(t){t=jp(t);var e=t.queue,a=tS.bind(null,Ve,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:fg,useDeferredValue:function(t,e){var a=_a();return dg(a,t,e)},useTransition:function(){var t=jp(!1);return t=J_.bind(null,Ve,t.queue,!0,!1),_a().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=Ve,i=_a();if(We){if(a===void 0)throw Error(Y(407));a=a()}else{if(a=e(),_t===null)throw Error(Y(349));(je&127)!==0||R_(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,Ev(U_.bind(null,n,s,t),[t]),n.flags|=2048,to(9,{destroy:void 0},D_.bind(null,n,s,a,e),null),a},useId:function(){var t=_a(),e=_t.identifierPrefix;if(We){var a=Gn,n=Vn;a=(n&~(1<<32-Xa(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=nf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=UT++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:hg,useFormState:Lv,useActionState:Lv,useOptimistic:function(t){var e=_a();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=pg.bind(null,Ve,!0,a),a.dispatch=e,[t,e]},useMemoCache:lg,useCacheRefresh:function(){return _a().memoizedState=zT.bind(null,Ve)},useEffectEvent:function(t){var e=_a(),a={impl:t};return e.memoizedState=a,function(){if((rt&2)!==0)throw Error(Y(440));return a.impl.apply(void 0,arguments)}}},sS={readContext:na,use:Ef,useCallback:Y_,useContext:na,useEffect:cg,useImperativeHandle:W_,useInsertionEffect:G_,useLayoutEffect:q_,useMemo:Z_,useReducer:Rc,useRef:H_,useState:function(){return Rc(di)},useDebugValue:fg,useDeferredValue:function(t,e){var a=Ft();return K_(a,xt.memoizedState,t,e)},useTransition:function(){var t=Rc(di)[0],e=Ft().memoizedState;return[typeof t=="boolean"?t:Xl(t),e]},useSyncExternalStore:I_,useId:$_,useHostTransitionStatus:hg,useFormState:Av,useActionState:Av,useOptimistic:function(t,e){var a=Ft();return N_(a,xt,t,e)},useMemoCache:lg,useCacheRefresh:eS,useEffectEvent:V_},HT={readContext:na,use:Ef,useCallback:Y_,useContext:na,useEffect:cg,useImperativeHandle:W_,useInsertionEffect:G_,useLayoutEffect:q_,useMemo:Z_,useReducer:cp,useRef:H_,useState:function(){return cp(di)},useDebugValue:fg,useDeferredValue:function(t,e){var a=Ft();return xt===null?dg(a,t,e):K_(a,xt.memoizedState,t,e)},useTransition:function(){var t=cp(di)[0],e=Ft().memoizedState;return[typeof t=="boolean"?t:Xl(t),e]},useSyncExternalStore:I_,useId:$_,useHostTransitionStatus:hg,useFormState:wv,useActionState:wv,useOptimistic:function(t,e){var a=Ft();return xt!==null?N_(a,xt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:lg,useCacheRefresh:eS,useEffectEvent:V_};function fp(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:St({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var tm={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Wa(),i=Yi(n);i.payload=e,a!=null&&(i.callback=a),e=Zi(t,i,n),e!==null&&(Ea(e,t,n),hl(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Wa(),i=Yi(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Zi(t,i,n),e!==null&&(Ea(e,t,n),hl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Wa(),n=Yi(a);n.tag=2,e!=null&&(n.callback=e),e=Zi(t,n,a),e!==null&&(Ea(e,t,a),hl(e,t,a))}};function Iv(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!Tl(a,n)||!Tl(i,s):!0}function Rv(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&tm.enqueueReplaceState(e,e.state,null)}function Zs(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=St({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function rS(t){Zc(t)}function oS(t){console.error(t)}function lS(t){Zc(t)}function rf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Dv(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function am(t,e,a){return a=Yi(a),a.tag=3,a.payload={element:null},a.callback=function(){rf(t,e)},a}function uS(t){return t=Yi(t),t.tag=3,t}function cS(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){Dv(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Dv(e,a,n),typeof i!="function"&&(Qi===null?Qi=new Set([this]):Qi.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function VT(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Gs(e,a,i,!0),a=oa.current,a!==null){switch(a.tag){case 31:case 13:case 19:return fa===null?pf():a.alternate===null&&Bt===0&&(Bt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===$c?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),vp(t,n,i)),!1;case 22:return a.flags|=65536,n===$c?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),vp(t,n,i)),!1}throw Error(Y(435,a.tag))}return vp(t,n,i),pf(),!1}if(We)return e=oa.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==qp&&(t=Error(Y(422),{cause:n}),Al(un(t,a)))):(n!==qp&&(e=Error(Y(423),{cause:n}),Al(un(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=un(n,a),i=am(t.stateNode,n,i),up(t,i),Bt!==4&&(Bt=2)),!1;var s=Error(Y(520),{cause:n});if(s=un(s,a),_l===null?_l=[s]:_l.push(s),Bt!==4&&(Bt=2),e===null)return!0;n=un(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=am(a.stateNode,n,t),up(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Qi===null||!Qi.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=uS(i),cS(i,t,a,n),up(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mg=Error(Y(461)),Gt=!1;function Xt(t,e,a,n){e.child=t===null?C_(e,null,a,n):Ws(e,t.child,a,n)}function Uv(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return qs(e),n=ig(t,e,a,r,s,i),o=sg(),t!==null&&!Gt?(rg(t,e,i),hi(t,e,i)):(We&&o&&Lf(e),e.flags|=1,Xt(t,e,n,i),e.child)}function Pv(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!Km(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,fS(t,e,s,n,i)):(t=wc(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!xg(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:Tl,a(r,n)&&t.ref===e.ref)return hi(t,e,i)}return e.flags|=1,t=oi(s,n),t.ref=e.ref,t.return=e,e.child=t}function fS(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(Tl(s,n)&&t.ref===e.ref)if(Gt=!1,e.pendingProps=n=s,xg(t,i))(t.flags&131072)!==0&&(Gt=!0);else return e.lanes=t.lanes,hi(t,e,i)}return nm(t,e,a,n,i)}function dS(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return Ov(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ic(e,s!==null?s.cachePool:null),s!==null?bv(e,s):Jp(),A_(e);else return n=e.lanes=536870912,Ov(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(Ic(e,s.cachePool),bv(e,s),Ji(),e.memoizedState=null):(t!==null&&Ic(e,null),Jp(),Ji());return Xt(t,e,i,a),e.child}function xl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Ov(t,e,a,n,i){var s=jm();return s=s===null?null:{parent:Vt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&Ic(e,null),Jp(),A_(e),t!==null&&Gs(t,e,n,!0),e.childLanes=i,null}function Uc(t,e){return e=Df({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Nv(t,e,a){return Ws(e,t.child,null,a),t=Uc(e,e.pendingProps),t.flags|=2,ka(e),e.memoizedState=null,t}function GT(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(We){if(n.mode==="hidden")return t=Uc(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},xl(null,t);if(Qp(e),(t=Tt)?(t=dM(t,cn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ts!==null?{id:Vn,overflow:Gn}:null,retryLane:536870912,hydrationErrors:null},a=x_(t),a.return=e,e.child=a,$t=e,Tt=null)):t=null,t===null)throw as(e);return e.lanes=536870912,null}return Uc(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Qp(e),i)if(e.flags&256)e.flags&=-257,e=Nv(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Y(558));else if(Gt||Gs(t,e,a,!1),i=(a&t.childLanes)!==0,Gt||i){if(ns.current===null){if(n=_t,n!==null&&(r=Vy(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,$s(t,r),Ea(n,t,r),mg;pf()}e=Nv(t,e,a)}else t=s.treeContext,Tt=fn(r.nextSibling),$t=e,We=!0,Wi=null,cn=!1,t!==null&&y_(e,t),e=Uc(e,n),e.flags|=134221824;return e}return t=oi(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Ar(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function nm(t,e,a,n,i){return qs(e),a=ig(t,e,a,n,void 0,i),n=sg(),t!==null&&!Gt?(rg(t,e,i),hi(t,e,i)):(We&&n&&Lf(e),e.flags|=1,Xt(t,e,a,i),e.child)}function Bv(t,e,a,n,i,s){return qs(e),e.updateQueue=null,a=E_(e,n,a,i),w_(t),n=sg(),t!==null&&!Gt?(rg(t,e,s),hi(t,e,s)):(We&&n&&Lf(e),e.flags|=1,Xt(t,e,a,s),e.child)}function Fv(t,e,a,n,i){if(qs(e),e.stateNode===null){var s=Fr,r=a.contextType;typeof r=="object"&&r!==null&&(s=na(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=tm,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},eg(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?na(r):Fr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(fp(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&tm.enqueueReplaceState(s,s.state,null),ml(e,n,s,i),pl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Zs(a,o);s.props=l;var u=s.context,f=a.contextType;r=Fr,typeof f=="object"&&f!==null&&(r=na(f));var h=a.getDerivedStateFromProps;f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&Rv(e,s,n,r),Bi=!1;var d=e.memoizedState;s.state=d,ml(e,n,s,i),pl(),u=e.memoizedState,o||d!==u||Bi?(typeof h=="function"&&(fp(e,a,h,n),u=e.memoizedState),(l=Bi||Iv(e,a,l,n,d,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,Zp(t,e),r=e.memoizedProps,f=Zs(a,r),s.props=f,h=e.pendingProps,d=s.context,u=a.contextType,l=Fr,typeof u=="object"&&u!==null&&(l=na(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||d!==l)&&Rv(e,s,n,l),Bi=!1,d=e.memoizedState,s.state=d,ml(e,n,s,i),pl();var p=e.memoizedState;r!==h||d!==p||Bi||t!==null&&t.dependencies!==null&&jc(t.dependencies)?(typeof o=="function"&&(fp(e,a,o,n),p=e.memoizedState),(f=Bi||Iv(e,a,f,n,d,p,l)||t!==null&&t.dependencies!==null&&jc(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,p,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),s.props=n,s.state=p,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Ar(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Ws(e,t.child,null,i),e.child=Ws(e,null,a,i)):Xt(t,e,a,i),e.memoizedState=s.state,t=e.child):t=hi(t,e,i),t}function zv(t,e,a,n){return Vs(),e.flags|=256,Xt(t,e,a,n),e.child}var im={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sm(t){return{baseLanes:t,cachePool:S_()}}function rm(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Va),t}function hS(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(sa.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(We){if(i?Ki(e):Ji(),(t=Tt)?(t=dM(t,cn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ts!==null?{id:Vn,overflow:Gn}:null,retryLane:536870912,hydrationErrors:null},a=x_(t),a.return=e,e.child=a,$t=e,Tt=null)):t=null,t===null)throw as(e);return Eg(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(Ji(),i=e.mode,s=Df({mode:"hidden",children:s},i),n=Fs(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=sm(a),n.childLanes=rm(t,r,a),e.memoizedState=im,xl(null,n)):(Ki(e),gg(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return qT(t,e,s,r,n,l,o,a)}return i?(Ji(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=oi(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=oi(l,i):(i=Fs(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,xl(null,n),n=e.child,i=t.child.memoizedState,i===null?i=sm(a):(s=i.cachePool,s!==null?(o=Vt._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=S_(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=rm(t,r,a),e.memoizedState=im,xl(t.child,n)):(Ki(e),a=t.child,t=a.sibling,a=oi(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function gg(t,e){return e=Df({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Df(t,e){return t=wa(22,t,null,e),t.lanes=0,t}function pc(t,e,a){return Ws(e,t.child,null,a),t=gg(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function qT(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(Ki(e),e.flags&=-257,pc(t,e,o)):e.memoizedState!==null?(Ji(),e.child=t.child,e.flags|=128,null):(Ji(),s=i.fallback,r=e.mode,i=Df({mode:"visible",children:i.children},r),s=Fs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,Ws(e,t.child,null,o),i=e.child,i.memoizedState=sm(o),i.childLanes=rm(t,n,o),e.memoizedState=im,xl(null,i));if(Ki(e),Eg(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(Y(419)),i.stack="",i.digest=n,Al({value:i,source:null,stack:null})),pc(t,e,o)}if(Gt||Gs(t,e,o,!1),n=(o&t.childLanes)!==0,Gt||n){if(ns.current!==null)return pc(t,e,o);if(n=_t,n!==null&&(i=Vy(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,$s(t,i),Ea(n,t,i),mg;return Rm(s)||pf(),pc(t,e,o)}return Rm(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,Tt=fn(s.nextSibling),$t=e,We=!0,Wi=null,cn=!1,t!==null&&y_(e,t),e=gg(e,i.children),e.flags|=134221824,e)}function kv(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Ec(t.return,e,a)}function Hv(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&tf(a)===null&&(e=t),t=t.sibling}return e}function mc(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function dp(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function om(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=sa.current;if(e.flags&128)return El(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,El(e,r),i==="backwards"&&t!==null?(dp(t),Xt(t,e,n,a),dp(t)):Xt(t,e,n,a),n=We?Ll:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&kv(t,a,e);else if(t.tag===19)kv(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=Hv(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,dp(e)),mc(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&tf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}mc(e,!0,a,null,s,n);break;case"together":mc(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=Hv(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),mc(e,!1,i,a,s,n)}return e.child}function Vv(t,e,a){var n=e.pendingProps;return Hi(e,e.type,n.value),Xt(t,e,n.children,a),e.child}function hi(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),ss|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Gs(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Y(153));if(e.child!==null){for(t=e.child,a=oi(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=oi(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function xg(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&jc(t)))}function XT(t,e,a){switch(e.tag){case 3:qc(e,e.stateNode.containerInfo),Hi(e,Vt,t.memoizedState.cache),Vs();break;case 27:case 5:Pp(e);break;case 4:qc(e,e.stateNode.containerInfo);break;case 10:Hi(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Qp(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return Ki(e),e.flags|=128,null;n=Gs(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?hS(t,e,a):(Ki(e),t=hi(t,e,a),t!==null?t.sibling:null)}Ki(e);break;case 19:if(e.flags&128)return om(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(Gs(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return om(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),El(e,sa.current),n)break;return null;case 22:return e.lanes=0,dS(t,e,a,e.pendingProps);case 24:Hi(e,Vt,t.memoizedState.cache)}return hi(t,e,a)}function pS(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Gt=!0;else{if(!xg(t,a)&&(e.flags&128)===0)return Gt=!1,XT(t,e,a);Gt=(t.flags&131072)!==0}else Gt=!1,We&&(e.flags&1048576)!==0&&v_(e,Ll,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Us(e.elementType),e.type=t,typeof t=="function")Km(t)?(n=Zs(t,n),e.tag=1,e=Fv(null,e,t,n,a)):(e.tag=0,e=nm(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===Nm){e.tag=11,e=Uv(null,e,t,n,a);break e}else if(i===Bm){e.tag=14,e=Pv(null,e,t,n,a);break e}else if(i===kn){e.tag=10,e.type=t,e=Vv(null,e,a);break e}}throw e=Dp(t)||t,Error(Y(306,e,""))}}return e;case 0:return nm(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Zs(n,e.pendingProps),Fv(t,e,n,i,a);case 3:e:{if(qc(e,e.stateNode.containerInfo),t===null)throw Error(Y(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,Zp(t,e),ml(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Hi(e,Vt,n),n!==s.cache&&Wp(e,[Vt],a,!0),pl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=zv(t,e,n,a);break e}else if(n!==i){i=un(Error(Y(424)),e),Al(i),e=zv(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Tt=fn(t.firstChild),$t=e,We=!0,Wi=null,cn=!0,a=C_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Vs(),n===i){e=hi(t,e,a);break e}Xt(t,e,n,a)}e=e.child}return e;case 26:return Ar(t,e),t===null?(a=my(e.type,null,e.pendingProps,null))?e.memoizedState=a:We||(e.stateNode=nM(e.type,e.pendingProps,Xi.current,e)):e.memoizedState=my(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Pp(e),t===null&&We&&(n=e.stateNode=hM(e.type,e.pendingProps,Xi.current),$t=e,cn=!0,i=Tt,os(e.type)?(Dm=i,Tt=fn(n.firstChild)):Tt=i),Xt(t,e,e.pendingProps.children,a),Ar(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&We&&((i=n=Tt)&&(n=BL(n,e.type,e.pendingProps,cn),n!==null?(e.stateNode=n,$t=e,Tt=fn(n.firstChild),cn=!1,i=!0):i=!1),i||as(e)),Pp(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,wm(i,s)?n=null:r!==null&&wm(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=ig(t,e,PT,null,null,a),lo._currentValue=i),Ar(t,e),Xt(t,e,n,a),e.child;case 6:return t===null&&We&&((t=a=Tt)&&(a=FL(a,e.pendingProps,cn),a!==null?(e.stateNode=a,$t=e,Tt=null,t=!0):t=!1),t||as(e)),null;case 13:return hS(t,e,a);case 4:return qc(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ws(e,null,n,a):Xt(t,e,n,a),e.child;case 11:return Uv(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Ar(t,e),Xt(t,e,n,a),e.child;case 8:return Xt(t,e,e.pendingProps.children,a),e.child;case 12:return Xt(t,e,e.pendingProps.children,a),e.child;case 10:return Vv(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,qs(e),i=na(i),n=n(i),e.flags|=1,Xt(t,e,n,a),e.child;case 14:return Pv(t,e,e.type,e.pendingProps,a);case 15:return fS(t,e,e.type,e.pendingProps,a);case 19:return om(t,e,a);case 31:return GT(t,e,a);case 22:return dS(t,e,a,e.pendingProps);case 24:return qs(e),n=na(Vt),t===null?(i=jm(),i===null&&(i=_t,s=Qm(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},eg(e),Hi(e,Vt,i)):((t.lanes&a)!==0&&(Zp(t,e),ml(e,null,null,a),pl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Hi(e,Vt,n)):(n=s.cache,Hi(e,Vt,n),n!==i.cache&&Wp(e,[Vt],a,!0))),Xt(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:We&&Lf(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Ar(t,e),Xt(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(Y(156,e.tag))}function ii(t){t.flags|=4}function hp(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?vy(e,n):vy(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(GS())t.flags|=8192;else throw ks=$c,$m}else t.flags&=-16777217}function Gv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!xM(e))if(GS())t.flags|=8192;else throw ks=$c,$m}function gc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?zy():536870912,t.lanes|=e,ao|=e)}function el(t,e){if(!We)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Ct(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function WT(t,e,a){var n=e.pendingProps;switch(Jm(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ct(e),null;case 1:return Ct(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),li(Vt),jr(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Tr(e)?ii(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,lp())),Ct(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(ii(e),s!==null?(Ct(e),Gv(e,s)):(Ct(e),hp(e,i,null,n,a))):s?s!==t.memoizedState?(ii(e),Ct(e),Gv(e,s)):(Ct(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&ii(e),Ct(e),hp(e,i,t,n,a)),null;case 27:if(Xc(e),a=Xi.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ii(e);else{if(!n){if(e.stateNode===null)throw Error(Y(166));return Ct(e),e.subtreeFlags&=-33554433,null}t=qn.current,Tr(e)?gv(e,t):(t=hM(i,n,a),e.stateNode=t,ii(e))}return Ct(e),e.subtreeFlags&=-33554433,null;case 5:if(Xc(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ii(e);else{if(!n){if(e.stateNode===null)throw Error(Y(166));return Ct(e),e.subtreeFlags&=-33554433,null}if(s=qn.current,Tr(e))gv(e,s);else{var r=Ul(Xi.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[aa]=e,s[Ra]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(ra(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ii(e)}}return Ct(e),e.subtreeFlags&=-33554433,hp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&ii(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Y(166));if(t=Xi.current,Tr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=$t,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[aa]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||tM(t.nodeValue,a)),t||as(e,!0)}else t=Ul(t).createTextNode(n),t[aa]=e,e.stateNode=t}return Ct(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Tr(e),a!==null){if(t===null){if(!n)throw Error(Y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(557));t[aa]=e}else Vs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ct(e),t=!1}else a=lp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(ka(e),e):(ka(e),null);if((e.flags&128)!==0)throw Error(Y(558))}return Ct(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Tr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(Y(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Y(317));i[aa]=e}else Vs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ct(e),i=!1}else i=lp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ka(e),e):(ka(e),null)}return ka(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),gc(e,e.updateQueue),Ct(e),null);case 4:return jr(),t===null&&Lg(e.stateNode.containerInfo),e.flags|=67108864,Ct(e),null;case 10:return li(e.type),Ct(e),null;case 19:if(ag(e),n=e.memoizedState,n===null)return Ct(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)el(n,!1);else{if(Bt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=tf(t),s!==null){for(e.flags|=128,el(n,!1),t=s.updateQueue,e.updateQueue=t,gc(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)g_(a,t),a=a.sibling;return El(e,sa.current&1|2),We&&si(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Ga()>df&&(e.flags|=128,i=!0,el(n,!1),e.lanes=4194304)}else{if(!i)if(t=tf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,gc(e,t),el(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!We)return Ct(e),null}else 2*Ga()-n.renderingStartTime>df&&a!==536870912&&(e.flags|=128,i=!0,el(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Ga(),t.sibling=null,s=sa.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||We?El(e,s):(a=s,Lt(oa,e),Lt(sa,a),fa===null&&(fa=e)),We&&si(e,n.treeForkCount),t}return Ct(e),null;case 22:case 23:return ka(e),tg(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Ct(e),e.subtreeFlags&6&&(e.flags|=8192)):Ct(e),a=e.updateQueue,a!==null&&gc(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&ia(zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),li(Vt),Ct(e),null;case 25:return null;case 30:return e.flags|=33554432,Ct(e),null}throw Error(Y(156,e.tag))}function YT(t,e){switch(Jm(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return li(Vt),jr(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Xc(e),null;case 31:if(e.memoizedState!==null){if(ka(e),e.alternate===null)throw Error(Y(340));Vs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ka(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Y(340));Vs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ag(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return jr(),null;case 10:return li(e.type),null;case 22:case 23:return ka(e),tg(),t!==null&&ia(zs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return li(Vt),null;case 25:return null;default:return null}}function mS(t,e){switch(Jm(e),e.tag){case 3:li(Vt),jr();break;case 26:case 27:case 5:Xc(e);break;case 4:jr();break;case 31:e.memoizedState!==null&&ka(e);break;case 13:ka(e);break;case 19:ag(e);break;case 10:li(e.type);break;case 22:case 23:ka(e),tg(),t!==null&&ia(zs);break;case 24:li(Vt)}}function Wl(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){pt(e,e.return,o)}}function is(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){pt(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){pt(e,e.return,f)}}function gS(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{L_(e,a)}catch(n){pt(t,t.return,n)}}}function xS(t,e,a){a.props=Zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){pt(t,e,n)}}function Fn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=ci(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=oM(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new Za(t);Ia(t.child,!1,OL,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){pt(t,e,o)}}function ta(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){pt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){pt(t,e,i)}else a.current=null}function of(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)fM(t.stateNode,e[a])}function qv(t){for(var e=t.return;e!==null&&(yg(e)&&fM(t.stateNode,e.stateNode),!vg(e));)e=e.return}function vl(t){for(var e=t.return;e!==null&&(yg(e)&&NL(t.stateNode,e.stateNode),!vg(e));)e=e.return}function vg(t){return t.tag===5||t.tag===3||t.tag===27}function yg(t){return t&&t.tag===7&&t.stateNode!==null}function lm(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){pt(t,t.return,i)}}function pp(t,e,a){try{var n=t.stateNode;xL(n,t.type,a,e),n[Ra]=e}catch(i){pt(t,t.return,i)}}function vS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&os(t.type)||t.tag===4}function mp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&os(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function um(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Hn)),of(t,n),st=!0;else if(i!==4&&(i===27&&(of(t,n),n=null,os(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(um(t,e,a,n),t=t.sibling;t!==null;)um(t,e,a,n),t=t.sibling}function lf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),of(t,n),st=!0;else if(i!==4&&(i===27&&(of(t,n),n=null,os(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(lf(t,e,a,n),t=t.sibling;t!==null;)lf(t,e,a,n),t=t.sibling}function yS(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);ra(e,n,a),e[aa]=t,e[Ra]=a}catch(s){pt(t,t.return,s)}}var uf=!1,Ha=null;function Xv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(uf=!0)}var zn=null;function Wv(){var t=zn;return zn=null,t}var Aa=0;function mo(t,e,a,n,i){return Aa=0,_S(t.child,e,a,n,i)}function _S(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=Em(r);n.push(o),o.view&&(s=!0)}else s||Em(r).view&&(s=!0);uf=!0,iM(r,Aa===0?e:e+"_"+Aa,a),Aa++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||_S(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function Wn(t,e){for(;t!==null;)t.tag===5?sM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Wn(t.child,e)),t=t.sibling}function Pc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Pc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Y(544));var a=e.name;e=gi(e.default,e.share),e!=="none"&&(mo(t,a,e,null,!1)||Wn(t.child,!1))}t=t.sibling}}function cm(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=ci(n,a),s=gi(n.default,a.paired?n.share:n.enter);s!=="none"?mo(t,i,s,null,!1)?(Pc(t),a.paired||e||no(t,n.onEnter)):Wn(t.child,!1):Pc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)cm(t,e),t=t.sibling;else Pc(t)}function fm(t){if(Ha!==null&&Ha.size!==0){var e=Ha;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=gi(a.default,a.share);if(s!=="none"&&(mo(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,no(t,a.onShare)):Wn(t.child,!1)),e.delete(n),e.size===0)break}}}fm(t)}t=t.sibling}}}function dm(t){if(t.tag===30){var e=t.memoizedProps,a=ci(e,t.stateNode),n=Ha!==null?Ha.get(a):void 0,i=gi(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(mo(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,Ha.delete(a),no(t,e.onShare)):no(t,e.onExit):Wn(t.child,!1)),Ha!==null&&fm(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dm(t),t=t.sibling;else Ha!==null&&fm(t)}function SS(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=ci(e,t.stateNode);e=gi(e.default,e.update),t.flags&=-5,e!=="none"&&mo(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&SS(t);t=t.sibling}}function hm(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Wn(t.child,!1))}hm(t)}t=t.sibling}}function Oc(t){if(t.tag===30)t.stateNode.paired=null,Wn(t.child,!1),hm(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Oc(t),t=t.sibling;else hm(t)}function MS(t){for(t=t.child;t!==null;)t.tag===30?Wn(t.child,!1):(t.subtreeFlags&33554432)!==0&&MS(t),t=t.sibling}function _g(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Aa<s.length){var u=s[Aa],f=Em(l);(u.view||f.view)&&(o=!0);var h;if(h=(t.flags&4)===0)if(f.clip)h=!0;else{h=u.rect;var d=f.rect;h=h.y!==d.y||h.x!==d.x||h.height!==d.height||h.width!==d.width}h&&(t.flags|=4),f.abs?f=!u.abs:(u=u.rect,f=f.rect,f=u.height!==f.height||u.width!==f.width),f&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&iM(l,Aa===0?a:a+"_"+Aa,i),o&&(t.flags&4)!==0||(zn===null&&(zn=[]),zn.push(l,Aa===0?n:n+"_"+Aa,e.memoizedProps)),Aa++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:_g(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function bS(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=ci(a,n),s=gi(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(bL)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Aa=0,i=_g(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||no(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&bS(t,e);t=t.sibling}}var Jt=!1,ft=!1,On=!1,gp=!1,Yv=typeof WeakSet=="function"?WeakSet:Set,Qt=null,Nn=!1,ll=!1,cf=!1,pm=!1;function ZT(t,e,a){if(t=t.containerInfo,Lm=uo,t=l_(t),Wm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,f=0,h=0,d=t,p=null;t:for(;;){for(var x;d!==n||s!==0&&d.nodeType!==3||(l=o+s),d!==r||i!==0&&d.nodeType!==3||(u=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(x=d.firstChild)!==null;)p=d,d=x;for(;;){if(d===t)break t;if(p===n&&++f===s&&(l=o),p===r&&++h===i&&(u=o),(x=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Am={focusedElem:t,selectionRange:n},uo=!1,a=(a&335544064)===a,Qt=e,e=a?9270:1024;Qt!==null;){if(t=Qt,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&dm(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&Xv(t),xc(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&dm(n),xc(a);continue}else if(n!==null&&n.memoizedState!==null){a&&Xv(t),xc(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,Qt=n):(a&&SS(t),xc(a))}}Ha=null}function xc(t){for(;Qt!==null;){var e=Qt,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=Zs(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){pt(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)Im(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Im(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=ci(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=gi(i.default,i.update),i!=="none"&&mo(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(Y(163))}if(n=e.sibling,n!==null){n.return=e.return,Qt=n;break}Qt=e.return}}function CS(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Bn(t,a),n&4&&Wl(5,a);break;case 1:if(Bn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){pt(a,a.return,r)}else{var i=Zs(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){pt(a,a.return,r)}}n&64&&gS(a),n&512&&Fn(a,a.return);break;case 3:if(Bn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{L_(t,e)}catch(r){pt(a,a.return,r)}}break;case 27:e===null&&n&4&&yS(a);case 26:case 5:Bn(t,a),e===null&&n&4&&lm(a),n&512&&Fn(a,a.return);break;case 12:Bn(t,a);break;case 31:Bn(t,a),n&4&&wS(t,a);break;case 13:Bn(t,a),n&4&&ES(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=rL.bind(null,a),zL(t,a))));break;case 22:if(n=a.memoizedState!==null||Jt,!n){var s=e!==null&&e.memoizedState!==null||ft;e=Jt,i=ft,Jt=n,(ft=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),yn(t,a,n)):Bn(t,a),Jt=e,ft=i}break;case 30:Bn(t,a),n&512&&Fn(a,a.return);break;case 7:n&512&&Fn(a,a.return);default:Bn(t,a)}}function mm(t,e){for(t=t.child;t!==null;)TS(t,e),t=t.sibling}function TS(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){pt(t,t.return,l)}gm(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,st=!0}catch(l){pt(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?uy(o,!0):uy(t.stateNode,!1)}catch(l){pt(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&mm(t,e);break;default:mm(t,e)}}function gm(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:TS(a,n);break e;case 22:a.memoizedState===null&&gm(a,n);break e;default:gm(a,n)}}t=t.sibling}}function LS(t){var e=t.alternate;e!==null&&(t.alternate=null,LS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&_f(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var It=null,Ta=!1;function vn(t,e,a){for(a=a.child;a!==null;)AS(t,e,a),a=a.sibling}function AS(t,e,a){if(qa&&typeof qa.onCommitFiberUnmount=="function")try{qa.onCommitFiberUnmount(zl,a)}catch{}switch(a.tag){case 26:ft||ta(a,e),vn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ft&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ft||ta(a,e),vl(a);var n=It,i=Ta;os(a.type)&&(It=a.stateNode,Ta=!1),vn(t,e,a),pM(a.stateNode,a.type,a.memoizedProps),It=n,Ta=i;break;case 5:ft||ta(a,e),vl(a);case 6:if(a.tag===6&&vl(a),n=It,i=Ta,It=null,vn(t,e,a),It=n,Ta=i,It!==null)if(Ta)try{(It.nodeType===9?It.body:It.nodeName==="HTML"?It.ownerDocument.body:It).removeChild(a.stateNode),st=!0}catch(s){pt(a,e,s)}else try{It.removeChild(a.stateNode),st=!0}catch(s){pt(a,e,s)}break;case 18:It!==null&&(Ta?(t=It,ly(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),co(t)):ly(It,a.stateNode));break;case 4:n=It,i=Ta,It=a.stateNode.containerInfo,Ta=!0,vn(t,e,a),It=n,Ta=i;break;case 0:case 11:case 14:case 15:is(2,a,e),ft||is(4,a,e),vn(t,e,a);break;case 1:ft||(ta(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&xS(a,e,n)),vn(t,e,a);break;case 21:vn(t,e,a);break;case 22:ft=(n=ft)||a.memoizedState!==null,vn(t,e,a),ft=n;break;case 30:ta(a,e),vn(t,e,a);break;case 7:ft||ta(a,e),vn(t,e,a);break;default:vn(t,e,a)}}function wS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{co(t)}catch(a){pt(e,e.return,a)}}}function ES(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{co(t)}catch(a){pt(e,e.return,a)}}function KT(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Yv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Yv),e;default:throw Error(Y(435,t.tag))}}function vc(t,e){var a=KT(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=oL.bind(null,t,n);n.then(i,i)}})}function va(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(os(l.type)){It=l.stateNode,Ta=!1;break e}break;case 5:It=l.stateNode,Ta=!1;break e;case 3:case 4:It=l.stateNode.containerInfo,Ta=!0;break e}l=l.return}if(It===null)throw Error(Y(160));AS(r,o,s),It=null,Ta=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)IS(e,t,a),e=e.sibling}var _n=null;function IS(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}va(e,t,a),ya(t),i&4&&(is(3,t,t.return),Wl(3,t),is(5,t,t.return));break;case 1:va(e,t,a),ya(t),i&512&&(ft||n===null||ta(n,n.return)),i&64&&Jt&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=_n,va(e,t,a),ya(t),i&512&&(ft||n===null||ta(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(Jt)t.stateNode=nM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[Vl]||n[aa]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),ra(n,e,a),n[aa]=t,jt(n),e=n;break e;case"link":if(s=xy("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),ra(n,e,a),i.head.appendChild(n);break;case"meta":if(s=xy("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),ra(n,e,a),i.head.appendChild(n);break;default:throw Error(Y(468,e))}n[aa]=t,jt(n),e=n}t.stateNode=e}else Jt||Um(s,t.type,t.stateNode);else t.stateNode=gy(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||ft||e.parentNode.removeChild(e)):i.count--,a===null?Jt||Um(s,t.type,t.stateNode):gy(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&pp(t,t.memoizedProps,n.memoizedProps);break;case 27:va(e,t,a),ya(t),i&512&&(ft||n===null||ta(n,n.return)),n!==null&&i&4&&pp(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=On,On=!1,va(e,t,a),On=s,ya(t),i&512&&(ft||n===null||ta(n,n.return)),t.flags&32){e=t.stateNode;try{eo(e,""),st=!0}catch(f){pt(t,t.return,f)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,pp(t,e,n!==null?n.memoizedProps:e)),i&1024&&(gp=!0);break;case 6:if(va(e,t,a),ya(t),i&4){if(t.stateNode===null)throw Error(Y(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,st=!0}catch(f){pt(t,t.return,f)}}break;case 3:if(st=!1,zc=null,s=_n,_n=Pl(e.containerInfo),va(e,t,a),_n=s,ya(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{co(e.containerInfo)}catch(f){pt(t,t.return,f)}gp&&(gp=!1,RS(t)),st=!1;break;case 4:i=On,On=Jt,n=$0(),s=_n,_n=Pl(t.stateNode.containerInfo),va(e,t,a),ya(t),_n=s,st&&ll&&(cf=!0),st=n,On=i;break;case 12:va(e,t,a),ya(t);break;case 31:va(e,t,a),ya(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vc(t,e)));break;case 13:va(e,t,a),ya(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Uf=Ga()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vc(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=Jt,l=ft,u=On;Jt=o||s,On=u||s,ft=l||r,va(e,t,a),ft=l,On=u,Jt=o,ya(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||Jt||ft||(e=r||ft,a=Jt,n=ft,Jt=s||Jt,ft=e,Oi(t,2),Jt=a,ft=n),!s&&On||mm(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,vc(t,a))));break;case 19:va(e,t,a),ya(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vc(t,e)));break;case 30:i&512&&(ft||n===null||ta(n,n.return)),i=$0(),s=ll,r=(a&335544064)===a,o=t.memoizedProps,ll=r&&gi(o.default,o.update)!=="none",va(e,t,a),ya(t),r&&n!==null&&st&&(t.flags|=4),ll=s,st=i;break;case 21:break;case 7:i&512&&(ft||n===null||ta(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:va(e,t,a),ya(t)}}function ya(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(vS(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(yg(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(vg(i))break;i=i.return}var r=n;if(a==null)throw Error(Y(160));switch(a.tag){case 27:var o=a.stateNode,l=mp(t);lf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(eo(u,""),a.flags&=-33);var f=mp(t);lf(t,f,u,r);break;case 3:case 4:var h=a.stateNode.containerInfo,d=mp(t);um(t,d,h,r);break;default:throw Error(Y(161))}}catch(p){pt(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function RS(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;RS(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,uo=!0,e.reset(),uo=!1),t=t.sibling}}function Lr(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)DS(e,t),e=e.sibling;else bS(e,!1)}function DS(t,e){var a=t.alternate;if(a===null)cm(t,!1);else switch(t.tag){case 3:if(pm=Nn=!1,Wv(),Lr(e,t),!Nn&&!cf){if(t=zn,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];sM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),pm=!0}zn=null;break;case 5:Lr(e,t);break;case 4:n=Nn,Nn=!1,Lr(e,t),Nn&&(cf=!0),Nn=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?cm(t,!1):Lr(e,t));break;case 30:n=Nn,i=Wv(),Nn=!1,Lr(e,t),Nn&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=ci(s,r),r=ci(a.memoizedProps,r);var o=gi(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Aa=0,e=_g(t,a,e,r,o,s,!0),Aa!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(no(t,t.memoizedProps.onUpdate),zn=i):i!==null&&(i.push.apply(i,zn),zn=i),Nn=(t.flags&32)!==0?!0:n;break;default:Lr(e,t)}}function Bn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)CS(t,e.alternate,e),e=e.sibling}function Oi(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:is(4,a,a.return),Oi(a,n);break;case 1:ta(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&xS(a,a.return,i),Oi(a,n);break;case 27:(n&2)!==0&&pM(a.stateNode,a.type,a.memoizedProps);case 5:ta(a,a.return),a.tag!==5&&a.tag!==27||vl(a),Oi(a,n);break;case 6:vl(a);break;case 26:ta(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||ft||i.parentNode.removeChild(i),Oi(a,n);break;case 22:a.memoizedState===null&&Oi(a,n);break;case 30:ta(a,a.return),Oi(a,n);break;case 7:ta(a,a.return);default:Oi(a,n)}t=t.sibling}}function yn(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:yn(i,s,a),Wl(4,s);break;case 1:if(yn(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(f){pt(n,n.return,f)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)T_(u[i],l)}catch(f){pt(n,n.return,f)}}o&&r&64&&gS(s),Fn(s,s.return);break;case 27:(a&2)!==0&&yS(s);case 5:s.tag!==5&&s.tag!==27||qv(s),yn(i,s,a),o&&n===null&&r&4&&lm(s),Fn(s,s.return);break;case 6:qv(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||Jt||Um(Pl(l.ownerDocument),s.type,l),yn(i,s,a),o&&n===null&&r&4&&lm(s),Fn(s,s.return);break;case 12:yn(i,s,a);break;case 31:yn(i,s,a),o&&r&4&&wS(i,s);break;case 13:yn(i,s,a),o&&r&4&&ES(i,s);break;case 22:s.memoizedState===null&&yn(i,s,a),Fn(s,s.return);break;case 30:yn(i,s,a),Fn(s,s.return);break;case 7:Fn(s,s.return);default:yn(i,s,a)}e=e.sibling}}function Sg(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ql(a))}function Mg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ql(t))}function nn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)US(t,e,a,n),e=e.sibling;else i&&MS(e)}function US(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Oc(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:nn(t,e,a,n),s&2048&&Wl(9,e);break;case 1:nn(t,e,a,n);break;case 3:nn(t,e,a,n),i&&pm&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&ql(s)));break;case 12:if(s&2048){nn(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){pt(e,e.return,u)}}else nn(t,e,a,n);break;case 31:nn(t,e,a,n);break;case 13:nn(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&Oc(o),r._visibility&2?nn(t,e,a,n):yl(t,e)):(i&&o!==null&&o.memoizedState!==null&&Oc(e),r._visibility&2?nn(t,e,a,n):(r._visibility|=2,wr(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&Sg(o,e);break;case 24:nn(t,e,a,n),s&2048&&Mg(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(Wn(s.child,!0),Wn(e.child,!0))),nn(t,e,a,n);break;default:nn(t,e,a,n)}}function wr(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:wr(s,r,o,l,i),Wl(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?wr(s,r,o,l,i):yl(s,r):(f._visibility|=2,wr(s,r,o,l,i)),i&&u&2048&&Sg(r.alternate,r);break;case 24:wr(s,r,o,l,i),i&&u&2048&&Mg(r.alternate,r);break;default:wr(s,r,o,l,i)}e=e.sibling}}function yl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:yl(a,n),i&2048&&Sg(n.alternate,n);break;case 24:yl(a,n),i&2048&&Mg(n.alternate,n);break;default:yl(a,n)}e=e.sibling}}var Ps=8192;function Rs(t,e,a){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)PS(t,e,a),t=t.sibling}function PS(t,e,a){switch(t.tag){case 26:Rs(t,e,a),t.flags&Ps&&(t.memoizedState!==null?$L(a,_n,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&yy(a,t)));break;case 5:Rs(t,e,a),t.flags&Ps&&(t=t.stateNode,(e&335544128)===e&&yy(a,t));break;case 3:case 4:var n=_n;_n=Pl(t.stateNode.containerInfo),Rs(t,e,a),_n=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Ps,Ps=16777216,Rs(t,e,a),Ps=n):Rs(t,e,a));break;case 30:if((t.flags&Ps)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,Ha===null&&(Ha=new Map),Ha.set(n,i)}Rs(t,e,a);break;default:Rs(t,e,a)}}function OS(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function tl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Qt=n,BS(n,t)}OS(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)NS(t),t=t.sibling}function NS(t){switch(t.tag){case 0:case 11:case 15:tl(t),t.flags&2048&&is(9,t,t.return);break;case 3:tl(t);break;case 12:tl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Nc(t)):tl(t);break;default:tl(t)}}function Nc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Qt=n,BS(n,t)}OS(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:is(8,e,e.return),Nc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Nc(e));break;default:Nc(e)}t=t.sibling}}function BS(t,e){for(;Qt!==null;){var a=Qt;switch(a.tag){case 0:case 11:case 15:is(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ql(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Qt=n;else e:for(a=t;Qt!==null;){n=Qt;var i=n.sibling,s=n.return;if(LS(n),n===a){Qt=null;break e}if(i!==null){i.return=s,Qt=i;break e}Qt=s}}}var JT={getCacheForType:function(t){var e=na(Vt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return na(Vt).controller.signal}},QT=typeof WeakMap=="function"?WeakMap:Map,rt=0,_t=null,Je=null,je=0,dt=0,Fa=null,Vi=!1,go=!1,bg=!1,pi=0,Bt=0,ss=0,Hs=0,ff=0,Va=0,ao=0,_l=null,La=null,xm=!1,Uf=0,FS=0,df=1/0,hf=null,Qi=null,Ut=0,Mn=null,Ks=null,Xn=0,vm=0,ym=null,zS=null,Kr=null,Jr=null,Qr=null,Sl=0,Bc=null;function Wa(){return(rt&2)!==0&&je!==0?je&-je:Oe.T!==null?Tg():Gy()}function kS(){if(Va===0)if((je&536870912)===0||We){var t=sc;sc<<=1,(sc&3932160)===0&&(sc=262144),Va=t}else Va=536870912;return t=oa.current,t!==null&&(t.flags|=32),Va}function no(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=oM(ci(t.memoizedProps,a))),Jr===null&&(Jr=[]),Jr.push(e.bind(null,n))}}function Ea(t,e,a){(t===_t&&(dt===2||dt===9)||t.cancelPendingCommit!==null)&&(io(t,0),Gi(t,je,Va,!1)),Hl(t,a),((rt&2)===0||t!==_t)&&(t===_t&&((rt&2)===0&&(Hs|=a),Bt===4&&Gi(t,je,Va,!1)),Zn(t))}function HS(t,e,a){if((rt&6)!==0)throw Error(Y(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||kl(t,e),i=n?eL(t,e):xp(t,e,!0),s=n;do{if(i===0){go&&!n&&Gi(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!jT(a)){i=xp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=_l;var l=o.current.memoizedState.isDehydrated;if(l&&(io(o,r).flags|=256),r=xp(o,r,!1),r!==2&&r!==6){if(bg&&!l){o.errorRecoveryDisabledLanes|=s,Hs|=s,i=4;break e}s=La,La=i,s!==null&&(La===null?La=s:La.push.apply(La,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){io(t,0),Gi(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(Y(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Gi(n,e,Va,!Vi);break e;case 2:La=null;break;case 3:case 5:break;default:throw Error(Y(329))}if((e&62914560)===e&&(i=Uf+300-Ga(),10<i)){if(Gi(n,e,Va,!Vi),yf(n,0,!0)!==0)break e;Xn=e,n.timeoutHandle=Ag(Zv.bind(null,n,a,La,hf,xm,e,Va,Hs,ao,Vi,s,"Throttled",-0,0),i);break e}Zv(n,a,La,hf,xm,e,Va,Hs,ao,Vi,s,null,-0,0)}}break}while(!0);Zn(t)}function Zv(t,e,a,n,i,s,r,o,l,u,f,h,d,p){t.timeoutHandle=-1;var x=e.subtreeFlags,_=(s&335544064)===s;if(h=null,(_||x&8192||(x&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hn},Ha=null,PS(e,s,h),_&&(x=h,_=t.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(x.count++,x.waitingForViewTransition=!0,x=Ol.bind(x),_.finished.then(x,x))),x=(s&62914560)===s?Uf-Ga():(s&4194048)===s?FS-Ga():0,x=eA(h,x),x!==null)){Xn=s,t.cancelPendingCommit=x(Jv.bind(null,t,e,s,a,n,i,r,o,l,u,f,h,null,d,p)),Gi(t,s,r,!u);return}Jv(t,e,s,a,n,i,r,o,l,u,f,h)}function jT(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Ya(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Gi(t,e,a,n){e=Fy(t,e),e&=~ff,e&=~Hs,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Xa(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&ky(t,a,e)}function Pf(){return(rt&6)===0?(Yl(0,!1),!1):!0}function Cg(){if(Je!==null){if(dt===0)var t=Je.return;else t=Je,ri=er=null,og(t),Wr=null,wl=0,t=Je;for(;t!==null;)mS(t.alternate,t),t=t.return;Je=null}}function io(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,_L(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Xn=0,Cg(),_t=t,Je=a=oi(t.current,null),je=e,dt=0,Fa=null,Vi=!1,go=kl(t,e),bg=!1,ao=Va=ff=Hs=ss=Bt=0,La=_l=null,xm=!1,pi=Fy(t,e),Cf(),a}function VS(t,e){Ve=null,Oe.H=sf,e===po||e===Af?(e=Sv(),dt=3):e===$m?(e=Sv(),dt=4):dt=e===mg?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Fa=e,Je===null&&(Bt=1,rf(t,un(e,t.current)))}function GS(){var t=oa.current;return t===null?!0:(je&4194048)===je?fa===null:(je&62914560)===je||(je&536870912)!==0?t===fa:!1}function qS(){var t=Oe.H;return Oe.H=sf,t===null?sf:t}function XS(){var t=Oe.A;return Oe.A=JT,t}function pf(){Bt=4,Vi||(je&4194048)!==je&&oa.current!==null||(go=!0),(ss&134217727)===0&&(Hs&134217727)===0||_t===null||Gi(_t,je,Va,!1)}function xp(t,e,a){var n=rt;rt|=2;var i=qS(),s=XS();(_t!==t||je!==e)&&(hf=null,io(t,e)),e=!1;var r=Bt;e:do try{if(dt!==0&&Je!==null){var o=Je,l=Fa;switch(dt){case 8:Cg(),r=6;break e;case 3:case 2:case 9:case 6:oa.current===null&&(e=!0);var u=dt;if(dt=0,Fa=null,Hr(t,o,l,u),a&&go){r=0;break e}break;default:u=dt,dt=0,Fa=null,Hr(t,o,l,u)}}$T(),r=Bt;break}catch(f){VS(t,f)}while(!0);return e&&t.shellSuspendCounter++,ri=er=null,rt=n,Oe.H=i,Oe.A=s,Je===null&&(_t=null,je=0,Cf()),r}function $T(){for(;Je!==null;)WS(Je)}function eL(t,e){var a=rt;rt|=2;var n=qS(),i=XS();_t!==t||je!==e?(hf=null,df=Ga()+500,io(t,e)):go=kl(t,e);e:do try{if(dt!==0&&Je!==null){e=Je;var s=Fa;t:switch(dt){case 1:dt=0,Fa=null,Hr(t,e,s,1);break;case 2:case 9:if(_v(s)){dt=0,Fa=null,Kv(e);break}e=function(){dt!==2&&dt!==9||_t!==t||(dt=7),Zn(t)},s.then(e,e);break e;case 3:dt=7;break e;case 4:dt=5;break e;case 7:_v(s)?(dt=0,Fa=null,Kv(e)):(dt=0,Fa=null,Hr(t,e,s,7));break;case 5:var r=null;switch(Je.tag){case 26:r=Je.memoizedState;case 5:case 27:var o=Je;if(r?xM(r):o.stateNode.complete){dt=0,Fa=null;var l=o.sibling;if(l!==null)Je=l;else{var u=o.return;u!==null?(Je=u,Of(u)):Je=null}break t}}dt=0,Fa=null,Hr(t,e,s,5);break;case 6:dt=0,Fa=null,Hr(t,e,s,6);break;case 8:Cg(),Bt=6;break e;default:throw Error(Y(462))}}tL();break}catch(f){VS(t,f)}while(!0);return ri=er=null,Oe.H=n,Oe.A=i,rt=a,Je!==null?0:(_t=null,je=0,Cf(),Bt)}function tL(){for(;Je!==null&&!vC();)WS(Je)}function WS(t){var e=pS(t.alternate,t,pi);t.memoizedProps=t.pendingProps,e===null?Of(t):Je=e}function Kv(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Bv(a,e,e.pendingProps,e.type,void 0,je);break;case 11:e=Bv(a,e,e.pendingProps,e.type.render,e.ref,je);break;case 5:og(e);var n=e;n===$t&&(We?(Qc(n),n.tag===5&&n.stateNode!=null&&(Tt=n.stateNode)):(Qc(n),We=!0));default:mS(a,e),e=Je=g_(e,pi),e=pS(a,e,pi)}t.memoizedProps=t.pendingProps,e===null?Of(t):Je=e}function Hr(t,e,a,n){ri=er=null,og(e),Wr=null,wl=0;var i=e.return;try{if(VT(t,i,e,a,je)){Bt=1,rf(t,un(a,t.current)),Je=null;return}}catch(s){if(i!==null)throw Je=i,s;Bt=1,rf(t,un(a,t.current)),Je=null;return}e.flags&32768?(We||n===1?t=!0:go||(je&536870912)!==0?t=!1:(Vi=t=!0,(n===2||n===9||n===3||n===6)&&(n=oa.current,n!==null&&n.tag===13&&(n.flags|=16384))),YS(e,t)):Of(e)}function Of(t){var e=t;do{if((e.flags&32768)!==0){YS(e,Vi);return}t=e.return;var a=WT(e.alternate,e,pi);if(a!==null){Je=a;return}if(e=e.sibling,e!==null){Je=e;return}Je=e=t}while(e!==null);Bt===0&&(Bt=5)}function YS(t,e){do{var a=YT(t.alternate,t);if(a!==null){a.flags&=32767,Je=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){Je=t;return}Je=t=a}while(t!==null);Bt=6,Je=null}function Jv(t,e,a,n,i,s,r,o,l,u,f,h){t.cancelPendingCommit=null;do Nf();while(Ut!==0);if((rt&6)!==0)throw Error(Y(327));if(e!==null){if(e===t.current)throw Error(Y(177));t===_t&&(Je=_t=null,je=0),Ks=e,Mn=t,Xn=a,ym=i,zS=n,aL(t,e,a,r,o,l,h)}}function aL(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(vm=o,o|=Ym,wC(t,a,o,n,i,s),Jr=null,(a&335544064)===a?(Qr=IT(t),n=10262):(Qr=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,lL(Wc,function(){return bm(),null})):(t.callbackNode=null,t.callbackPriority=0),uf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Oe.T,Oe.T=null,i=ot.p,ot.p=2,s=rt,rt|=4;try{ZT(t,e,a)}finally{rt=s,ot.p=i,Oe.T=n}}Ut=1,uf?Kr=LL(r,t.containerInfo,Qr,_m,Sm,iL,Mm,bm,nL,null,null):(_m(),Sm(),Mm())}function nL(t){if(Ut!==0){var e=Mn.onRecoverableError;e(t,{componentStack:null})}}function iL(){Ut===3&&(Ut=0,DS(Ks,Mn),Ut=4)}function _m(){if(Ut===1){Ut=0;var t=Mn,e=Ks,a=Xn,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Oe.T,Oe.T=null;var i=ot.p;ot.p=2;var s=rt;rt|=4;try{ll=cf=!1,IS(e,t,a),a=Am;var r=l_(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&o_(o.ownerDocument.documentElement,o)){if(l!==null&&Wm(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var h=o.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var p=d.getSelection(),x=o.textContent.length,_=Math.min(l.start,x),g=l.end===void 0?_:Math.min(l.end,x);!p.extend&&_>g&&(r=g,g=_,_=r);var c=dv(o,_),m=dv(o,g);if(c&&m&&(p.rangeCount!==1||p.anchorNode!==c.node||p.anchorOffset!==c.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var v=h.createRange();v.setStart(c.node,c.offset),p.removeAllRanges(),_>g?(p.addRange(v),p.extend(m.node,m.offset)):(v.setEnd(m.node,m.offset),p.addRange(v))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var y=h[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}uo=!!Lm,Am=Lm=null}finally{rt=s,ot.p=i,Oe.T=n}}t.current=e,Ut=2}}function Sm(){if(Ut===2){Ut=0;var t=Mn,e=Ks,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Oe.T,Oe.T=null;var n=ot.p;ot.p=2;var i=rt;rt|=4;try{CS(t,e.alternate,e)}finally{rt=i,ot.p=n,Oe.T=a}}Ut=3}}function Mm(){if(Ut===4||Ut===3){Ut=0;var t=Kr;Kr=null,yC();var e=Mn,a=Ks,n=Xn,i=zS,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?Ut=5:(Ut=0,Ks=Mn=null,ZS(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(Qi=null),km(n),a=a.stateNode,qa&&typeof qa.onCommitFiberRoot=="function")try{qa.onCommitFiberRoot(zl,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Oe.T,s=ot.p,ot.p=2,Oe.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{Oe.T=a,ot.p=s}}if(i=Jr,r=Qr,Qr=null,i!==null&&(Jr=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(Xn&3)!==0&&Nf(),Zn(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===Bc?Sl++:(Sl=0,Bc=e):(Sl=0,Bc=null),Yl(0,!1)}}function ZS(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ql(e)))}function Nf(){return Kr!==null&&(Kr.skipTransition(),Kr=null),_m(),Sm(),Mm(),bm()}function bm(){if(Ut!==5)return!1;var t=Mn,e=vm;vm=0;var a=km(Xn),n=Oe.T,i=ot.p;try{ot.p=32>a?32:a,Oe.T=null,a=ym,ym=null;var s=Mn,r=Xn;if(Ut=0,Ks=Mn=null,Xn=0,(rt&6)!==0)throw Error(Y(331));var o=rt;if(rt|=4,NS(s.current),US(s,s.current,r,a),rt=o,Yl(0,!1),qa&&typeof qa.onPostCommitFiberRoot=="function")try{qa.onPostCommitFiberRoot(zl,s)}catch{}return!0}finally{ot.p=i,Oe.T=n,ZS(t,e)}}function Qv(t,e,a){e=un(a,e),e=am(t.stateNode,e,2),t=Zi(t,e,2),t!==null&&(Hl(t,2),Zn(t))}function pt(t,e,a){if(t.tag===3)Qv(t,t,a);else for(;e!==null;){if(e.tag===3){Qv(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Qi===null||!Qi.has(n))){t=un(a,t),a=uS(2),n=Zi(e,a,2),n!==null&&(cS(a,n,e,t),Hl(n,2),Zn(n));break}}e=e.return}}function vp(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new QT;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(bg=!0,i.add(a),t=sL.bind(null,t,e,a),e.then(t,t))}function sL(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,_t===t&&(je&a)===a&&((Bt===4||Bt===3&&(je&62914560)===je&&300>Ga()-Uf)&&(rt&2)===0?io(t,0):ff|=a,ao===je&&(ao=0)),Zn(t)}function KS(t,e){e===0&&(e=zy()),t=$s(t,e),t!==null&&(Hl(t,e),Zn(t))}function rL(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),KS(t,a)}function oL(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Y(314))}n!==null&&n.delete(e),KS(t,a)}function lL(t,e){return Fm(t,e)}var so=null,Er=null,Cm=!1,mf=!1,yp=!1,qi=0;function Zn(t){t!==Er&&t.next===null&&(Er===null?so=Er=t:Er=Er.next=t),mf=!0,Cm||(Cm=!0,cL())}function Yl(t,e){if(!yp&&mf){yp=!0;do for(var a=!1,n=so;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Xa(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,jv(n,s))}else s=je,s=yf(n,n===_t?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||kl(n,s)||(a=!0,jv(n,s));n=n.next}while(a);yp=!1}}function uL(){JS()}function JS(){mf=Cm=!1;var t=0;qi!==0&&yL()&&(t=qi);for(var e=Ga(),a=null,n=so;n!==null;){var i=n.next,s=QS(n,e);s===0?(n.next=null,a===null?so=i:a.next=i,i===null&&(Er=a)):(a=n,(t!==0||(s&3)!==0)&&(mf=!0)),n=i}Ut!==0&&Ut!==5||Yl(t,!1),qi!==0&&(qi=0)}function QS(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Xa(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=AC(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=_t,a=je,a=yf(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(dt===2||dt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Qh(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||kl(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&Qh(n),km(a)){case 2:case 8:a=Ny;break;case 32:a=Wc;break;case 268435456:a=By;break;default:a=Wc}return n=jS.bind(null,t),a=Fm(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&Qh(n),t.callbackPriority=2,t.callbackNode=null,2}function jS(t,e){if(Ut!==0&&Ut!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Nf()&&t.callbackNode!==a)return null;var n=je;return n=yf(t,t===_t?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(HS(t,n,e),QS(t,Ga()),t.callbackNode!=null&&t.callbackNode===a?jS.bind(null,t):null)}function jv(t,e){if(Nf())return null;HS(t,e,!0)}function cL(){SL(function(){(rt&6)!==0?Fm(Oy,uL):JS()})}function Tg(){if(qi===0){var t=Xs;t===0&&(t=ic,ic<<=1,(ic&261888)===0&&(ic=256)),qi=t}return qi}function $v(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Tc(t)}function fL(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=$v((i[Ra]||null).action),r=n.submitter;r&&(e=(e=r[Ra]||null)?$v(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new Sf("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(qi!==0){var l=new FormData(i,r);em(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),em(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(yc=0;yc<Gp.length;yc++)_c=Gp[yc],ey=_c.toLowerCase(),ty=_c[0].toUpperCase()+_c.slice(1),bn(ey,"on"+ty);var _c,ey,ty,yc;bn(c_,"onAnimationEnd");bn(f_,"onAnimationIteration");bn(d_,"onAnimationStart");bn("dblclick","onDoubleClick");bn("focusin","onFocus");bn("focusout","onBlur");bn(MT,"onTransitionRun");bn(bT,"onTransitionStart");bn(CT,"onTransitionCancel");bn(h_,"onTransitionEnd");$r("onMouseEnter",["mouseout","mouseover"]);$r("onMouseLeave",["mouseout","mouseover"]);$r("onPointerEnter",["pointerout","pointerover"]);$r("onPointerLeave",["pointerout","pointerover"]);Qs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dL=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rl));function $S(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Zc(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Zc(f)}i.currentTarget=null,s=l}}}}function Ke(t,e){var a=e[K0];a===void 0&&(a=e[K0]=new Set);var n=t+"__bubble";a.has(n)||(eM(e,t,2,!1),a.add(n))}function _p(t,e,a){var n=0;e&&(n|=4),eM(a,t,n,e)}var Sc="_reactListening"+Math.random().toString(36).slice(2);function Lg(t){if(!t[Sc]){t[Sc]=!0,Xy.forEach(function(a){a!=="selectionchange"&&(dL.has(a)||_p(a,!1,t),_p(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Sc]||(e[Sc]=!0,_p("selectionchange",!1,e))}}function eM(t,e,a,n){switch(CM(e)){case 2:var i=iA;break;case 8:i=sA;break;default:i=Ug}a=i.bind(null,e,a,t),i=void 0,!zp||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Sp(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Os(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}$y(function(){var u=s,f=Vm(a),h=[];e:{var d=p_.get(t);if(d!==void 0){var p=Sf,x=t;switch(t){case"keypress":if(Ac(a)===0)break e;case"keydown":case"keyup":p=jC;break;case"focusin":x="focus",p=np;break;case"focusout":x="blur",p=np;break;case"beforeblur":case"afterblur":p=np;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=nv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=kC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=nT;break;case c_:case f_:case d_:p=GC;break;case h_:p=sT;break;case"scroll":case"scrollend":p=FC;break;case"wheel":p=oT;break;case"copy":case"cut":case"paste":p=XC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=sv;break;case"submit":p=tT;break;case"toggle":case"beforetoggle":p=uT}var _=(e&4)!==0,g=!_&&(t==="scroll"||t==="scrollend"),c=_?d!==null?d+"Capture":null:d;_=[];for(var m=u,v;m!==null;){var y=m;if(v=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||v===null||c===null||(y=bl(m,c),y!=null&&_.push(Dl(m,y,v))),g)break;m=m.return}0<_.length&&(d=new p(d,x,null,a,f),h.push({event:d,listeners:_}))}}if((e&7)===0){e:{if(p=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",p&&a!==Fp&&(x=a.relatedTarget||a.fromElement)&&(Os(x)||x[fo]))break e;(d||p)&&(x=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,d?(p=a.relatedTarget||a.toElement,d=u,p=p?Os(p):null,p!==null&&(g=Fl(p),_=p.tag,p!==g||_!==5&&_!==27&&_!==6)&&(p=null)):(d=null,p=u),d!==p&&(_=nv,y="onMouseLeave",c="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(_=sv,y="onPointerLeave",c="onPointerEnter",m="pointer"),g=d==null?x:rl(d),v=p==null?x:rl(p),x=new _(y,m+"leave",d,a,f),x.target=g,x.relatedTarget=v,y=null,Os(f)===u&&(_=new _(c,m+"enter",p,a,f),_.target=v,_.relatedTarget=g,y=_),g=y,_=d&&p?Lp(d,p,hL):null,d!==null&&ay(h,x,d,_,!1),p!==null&&g!==null&&ay(h,g,p,_,!0)))}e:{if(d=u?rl(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var L=uv;else if(lv(d))if(s_)L=yT;else{L=xT;var T=gT}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Hm(u.elementType)&&(L=uv):L=vT;if(L&&(L=L(t,u))){i_(h,L,a,f);break e}T&&T(t,d,u)}switch(T=u?rl(u):window,t){case"focusin":(lv(T)||T.contentEditable==="true")&&(Or=T,Hp=u,fl=null);break;case"focusout":fl=Hp=Or=null;break;case"mousedown":Vp=!0;break;case"contextmenu":case"mouseup":case"dragend":Vp=!1,hv(h,a,f);break;case"selectionchange":if(ST)break;case"keydown":case"keyup":hv(h,a,f)}var A;if(Xm)e:{switch(t){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Pr?a_(t,a)&&(I="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(I="onCompositionStart");I&&(t_&&a.locale!=="ko"&&(Pr||I!=="onCompositionStart"?I==="onCompositionEnd"&&Pr&&(A=e_()):(ki=f,Gm="value"in ki?ki.value:ki.textContent,Pr=!0)),T=gf(u,I),0<T.length&&(I=new iv(I,t,null,a,f),h.push({event:I,listeners:T}),A?I.data=A:(A=n_(a),A!==null&&(I.data=A)))),(A=fT?dT(t,a):hT(t,a))&&(I=gf(u,"onBeforeInput"),0<I.length&&(T=new iv("onBeforeInput","beforeinput",null,a,f),h.push({event:T,listeners:I}),T.data=A)),fL(h,t,u,a,f)}$S(h,e)})}function Dl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function gf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=bl(t,a),i!=null&&n.unshift(Dl(t,i,s)),i=bl(t,e),i!=null&&n.push(Dl(t,i,s))),t.tag===3)return n;t=t.return}return[]}function hL(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function ay(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=bl(a,s),u!=null&&r.unshift(Dl(a,u,l))):i||(u=bl(a,s),u!=null&&r.push(Dl(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var pL=/\r\n?/g,mL=/\u0000|\uFFFD/g;function ny(t){return(typeof t=="string"?t:""+t).replace(pL,`
`).replace(mL,"")}function tM(t,e){return e=ny(e),ny(t)===e}function ht(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||eo(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&eo(t,""+n);else return;break;case"className":oc(t,"class",n);break;case"tabIndex":oc(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":oc(t,a,n);break;case"style":jy(t,n,s);return;case"data":if(e!=="object"){oc(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Tc(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&ht(t,e,"name",i.name,i,null),ht(t,e,"formEncType",i.formEncType,i,null),ht(t,e,"formMethod",i.formMethod,i,null),ht(t,e,"formTarget",i.formTarget,i,null)):(ht(t,e,"encType",i.encType,i,null),ht(t,e,"method",i.method,i,null),ht(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Tc(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Hn);return;case"onScroll":n!=null&&Ke("scroll",t);return;case"onScrollEnd":n!=null&&Ke("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Y(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Tc(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":Ke("beforetoggle",t),Ke("toggle",t),Cc(t,"popover",n);break;case"xlinkActuate":ni(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ni(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ni(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ni(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ni(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ni(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ni(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ni(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ni(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Cc(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=NC.get(a)||a,Cc(t,a,n);else return}st=!0}function Tm(t,e,a,n,i,s){switch(a){case"style":jy(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Y(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")eo(t,n);else if(typeof n=="number"||typeof n=="bigint")eo(t,""+n);else return;break;case"onScroll":n!=null&&Ke("scroll",t);return;case"onScrollEnd":n!=null&&Ke("scrollend",t);return;case"onClick":n!=null&&(t.onclick=Hn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Wy.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Ra]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}st=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):Cc(t,a,n)}return}st=!0}function ra(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ke("error",t),Ke("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:ht(t,e,s,r,a,null)}}i&&ht(t,e,"srcSet",a.srcSet,a,null),n&&ht(t,e,"src",a.src,a,null);return;case"input":Ke("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Y(137,e));break;default:ht(t,e,n,f,a,null)}}Ky(t,s,o,l,u,r,i,!1);return;case"select":Ke("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:ht(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?Gr(t,!!n,e,!1):a!=null&&Gr(t,!!n,a,!0);return;case"textarea":Ke("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Y(91));break;default:ht(t,e,r,o,a,null)}Qy(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":ht(t,e,l,n,a,null));return;case"dialog":Ke("beforetoggle",t),Ke("toggle",t),Ke("cancel",t),Ke("close",t);break;case"iframe":case"object":Ke("load",t);break;case"video":case"audio":for(n=0;n<Rl.length;n++)Ke(Rl[n],t);break;case"image":Ke("error",t),Ke("load",t);break;case"details":Ke("toggle",t);break;case"embed":case"source":case"link":Ke("error",t),Ke("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:ht(t,e,u,n,a,null)}return;default:if(Hm(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&Tm(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&ht(t,e,o,n,a,null))}var gL={};function xL(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||ht(t,e,p,null,n,h)}}for(var d in n){var p=n[d];if(h=a[d],n.hasOwnProperty(d)&&(p!=null||h!=null))switch(d){case"type":p!==h&&(st=!0),s=p;break;case"name":p!==h&&(st=!0),i=p;break;case"checked":p!==h&&(st=!0),u=p;break;case"defaultChecked":p!==h&&(st=!0),f=p;break;case"value":p!==h&&(st=!0),r=p;break;case"defaultValue":p!==h&&(st=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Y(137,e));break;default:p!==h&&ht(t,e,d,p,n,h)}}Bp(t,r,o,l,u,f,s,i);return;case"select":p=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(s)||ht(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(st=!0),d=s;break;case"defaultValue":s!==l&&(st=!0),o=s;break;case"multiple":s!==l&&(st=!0),r=s;default:s!==l&&ht(t,e,i,s,n,l)}e=o,a=r,n=p,d!=null?Gr(t,!!a,d,!1):!!n!=!!a&&(e!=null?Gr(t,!!a,e,!0):Gr(t,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ht(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(st=!0),d=i;break;case"defaultValue":i!==s&&(st=!0),p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Y(91));break;default:i!==s&&ht(t,e,r,i,n,s)}Jy(t,d,p);return;case"option":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x)&&(x==="selected"?t.selected=!1:ht(t,e,x,null,n,d));for(l in n)d=n[l],p=a[l],n.hasOwnProperty(l)&&d!==p&&(d!=null||p!=null)&&(l==="selected"?(d!==p&&(st=!0),t.selected=d&&typeof d!="function"&&typeof d!="symbol"):ht(t,e,l,d,n,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)d=a[_],a.hasOwnProperty(_)&&d!=null&&!n.hasOwnProperty(_)&&ht(t,e,_,null,n,d);for(u in n)if(d=n[u],p=a[u],n.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Y(137,e));break;default:ht(t,e,u,d,n,p)}return;default:if(Hm(e)){for(var g in a)d=a[g],a.hasOwnProperty(g)&&d!==void 0&&!n.hasOwnProperty(g)&&Tm(t,e,g,void 0,n,d);for(f in n)d=n[f],p=a[f],!n.hasOwnProperty(f)||d===p||d===void 0&&p===void 0||Tm(t,e,f,d,n,p);return}}for(var c in a)d=a[c],a.hasOwnProperty(c)&&d!=null&&!n.hasOwnProperty(c)&&ht(t,e,c,null,n,d);for(h in n)d=n[h],p=a[h],!n.hasOwnProperty(h)||d===p||d==null&&p==null||ht(t,e,h,d,n,p)}function iy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vL(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&iy(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,h=l.initiatorType;f&&iy(h)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Lm=null,Am=null;function Ul(t){return t.nodeType===9?t:t.ownerDocument}function sy(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function aM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function nM(t,e,a,n){return a=Ul(a).createElement(t),a[aa]=n,a[Ra]=e,ra(a,t,e),jt(a),a}function wm(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Mp=null;function yL(){var t=window.event;return t&&t.type==="popstate"?t===Mp?!1:(Mp=t,!0):(Mp=null,!1)}var Ag=typeof setTimeout=="function"?setTimeout:void 0,_L=typeof clearTimeout=="function"?clearTimeout:void 0,ry=typeof Promise=="function"?Promise:void 0,oy=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ag,SL=typeof queueMicrotask=="function"?queueMicrotask:typeof ry<"u"?function(t){return ry.resolve(null).then(t).catch(ML)}:Ag;function ML(t){setTimeout(function(){throw t})}function os(t){return t==="head"}function ly(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),co(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Cp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Cp(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Vl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Cp(t.ownerDocument.body);a=i}while(a);co(e)}function uy(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function iM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function sM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function rM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Em(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return rM(e,a,t)}function bL(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return rM(e,a,t)}function CL(t){return t.documentElement.clientHeight}function TL(t){this.addEventListener("load",t),this.addEventListener("error",t)}function LL(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var f=u.startViewTransition({update:function(){var d=u.defaultView,p=d.navigation&&d.navigation.transition,x=u.fonts.status;n();var _=[];if(x==="loaded"&&(CL(u),u.fonts.status==="loading"&&_.push(u.fonts.ready)),x=_.length,t!==null)for(var g=t.suspenseyImages,c=0,m=0;m<g.length;m++){var v=g[m];if(!v.complete){var y=v.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(c+=vM(v),c>kc){_.length=x;break}v=new Promise(TL.bind(v)),_.push(v)}}}if(0<_.length)return d=Promise.race([Promise.all(_),new Promise(function(L){return setTimeout(L,500)})]).then(i,i),(p?Promise.allSettled([p.finished,d]):d).then(s,s);if(i(),p)return p.finished.then(s,s);s()},types:a});u.__reactViewTransition=f;var h=[];return f.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),p=0;p<d.length;p++){var x=d[p],_=x.effect,g=_.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){h.push(x),x=_.getKeyframes();for(var c=g=void 0,m=!0,v=0;v<x.length;v++){var y=x[v],L=y.width;if(g===void 0)g=L;else if(g!==L){m=!1;break}if(L=y.height,c===void 0)c=L;else if(c!==L){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&c!==void 0&&(_.setKeyframes(x),m=getComputedStyle(_.target,_.pseudoElement),m.width!==g||m.height!==c)&&(m=x[0],m.width=g,m.height=c,m=x[x.length-1],m.width=g,m.height=c,_.setKeyframes(x))}}r()},function(d){u.__reactViewTransition===f&&(u.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&l(d)}finally{n(),i(),r()}}),f.finished.finally(function(){for(var d=0;d<h.length;d++)h[d].cancel();u.__reactViewTransition===f&&(u.__reactViewTransition=null),o()}),f}catch{return n(),i(),r(),null}}function Ns(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Ns.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:St({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Ns.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};Ns.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function oM(t){return{name:t,group:new Ns("group",t),imagePair:new Ns("image-pair",t),old:new Ns("old",t),new:new Ns("new",t)}}function Za(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Za.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(lM(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=ro(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Ia(this._fragmentFiber.child,!1,AL,t,o,n)}this._eventListeners=s}};function AL(t,e,a,n){return Wt(t).addEventListener(e,a,n),!1}Za.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=lM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=ro(i.optionsOrUseCapture),Ia(this._fragmentFiber.child,!1,wL,t,a,i),n.splice(e,1),s!==null&&s()}};function wL(t,e,a,n){return Wt(t).removeEventListener(e,a,n),!1}function ro(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function cy(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function lM(t,e,a,n){if(t.length===0)return-1;n=cy(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&cy(s.optionsOrUseCapture)===n)return i}return-1}Za.prototype.dispatchEvent=function(t){var e=Js(this._fragmentFiber);if(e===null)return!0;e=Wt(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,ro(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,ro(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};Za.prototype.focus=function(t){Ia(this._fragmentFiber.child,!0,uM,t,void 0,void 0)};function uM(t,e){return t.tag===6?!1:(t=Wt(t),kL(t,e))}Za.prototype.focusLast=function(t){var e=[];Ia(this._fragmentFiber.child,!0,wg,e,void 0,void 0);for(var a=e.length-1;0<=a&&!uM(e[a],t);a--);};function wg(t,e){return e.push(t),!1}Za.prototype.blur=function(){var t=Js(this._fragmentFiber);t!==null&&(t=Wt(t),t=Ul(t).activeElement,t!==null&&Ia(this._fragmentFiber.child,!1,EL,t,void 0,void 0))};function EL(t,e){return t.tag===6?!1:(t=Wt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Za.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Ia(this._fragmentFiber.child,!1,IL,t,void 0,void 0)};function IL(t,e){return t.tag===6||(t=Wt(t),e.observe(t)),!1}Za.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Ia(this._fragmentFiber.child,!1,RL,t,void 0,void 0);for(var a=e=0;a<Sn.length;a++){var n=Sn[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):Sn[e++]=n}Sn.length=e}};function RL(t,e){return t.tag===6||(t=Wt(t),e.unobserve(t)),!1}var Sn=[],bp=!1;function DL(t,e,a){Sn.push({fragmentInstance:t,observer:e,instance:a}),bp||(bp=!0,HL(function(){bp=!1;var n=Sn;Sn=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}Za.prototype.getClientRects=function(){var t=[];return Ia(this._fragmentFiber.child,!1,UL,t,void 0,void 0),t};function UL(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=Wt(t),e.push.apply(e,t.getClientRects());return!1}Za.prototype.getRootNode=function(t){var e=Js(this._fragmentFiber);return e===null?this:Wt(e).getRootNode(t)};Za.prototype.compareDocumentPosition=function(t){var e=Js(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Ia(this._fragmentFiber.child,!1,wg,a,void 0,void 0);var n=Wt(e);if(a.length===0){if(a=n,G0(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=Ry(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=Wt(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Wt(a[0]),i=Wt(a[a.length-1]);var s=G0(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||PL(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function PL(t,e,a,n,i){var s=Os(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=Js(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Lp(a,s,q0),e===null?e=!1:(Ia(e,!0,cC,s,a),s=Ir,Ir=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Lp(n,s,q0),e===null?e=!1:(Ia(e,!0,fC,s,n),s=Ir,Tp=Ir=null,e=s!==null)),e):!1}function fy(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Za.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Y(566));var e=[];Ia(this._fragmentFiber.child,!1,wg,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=Ry(this._fragmentFiber);if(n=a?n[1]||n[0]||Js(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=Wt(n),fy(t,a);return}if(n=Wt(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=Wt(i),fy(i,a)):Wt(i).scrollIntoView(t),n+=a?-1:1}};function OL(t,e){return t=Wt(t),cM(t,e),!1}function cM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function fM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,ro(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<Sn.length;o++){var l=Sn[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(Sn[r++]=l)}Sn.length=r,s.observe(t)}),cM(t,e))}function NL(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,ro(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?DL(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Im(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Im(a),_f(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function BL(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Vl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=fn(t.nextSibling),t===null)break}return null}function FL(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=fn(t.nextSibling),t===null))return null;return t}function dM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=fn(t.nextSibling),t===null))return null;return t}function Rm(t){return t.data==="$?"||t.data==="$~"}function Eg(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function zL(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function fn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Dm=null;function dy(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return fn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function hy(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function kL(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function HL(t){oy(function(){oy(function(e){return t(e)})})}function hM(t,e,a){switch(e=Ul(a),t){case"html":if(t=e.documentElement,!t)throw Error(Y(452));return t;case"head":if(t=e.head,!t)throw Error(Y(453));return t;case"body":if(t=e.body,!t)throw Error(Y(454));return t;default:throw Error(Y(451))}}function pM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&ht(t,e,n,null,gL,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Hn&&(t.onclick=null),_f(t)}function Cp(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);_f(t)}var dn=new Map,py=new Set;function Pl(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var xi=ot.d;ot.d={f:VL,r:GL,D:qL,C:XL,L:WL,m:YL,X:KL,S:ZL,M:JL};function VL(){var t=xi.f(),e=Pf();return t||e}function GL(t){var e=ho(t);e!==null&&e.tag===5&&e.type==="form"?j_(e):xi.r(t)}var xo=typeof document>"u"?null:document;function mM(t,e,a){var n=xo;if(n&&typeof e=="string"&&e){var i=ln(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),py.has(i)||(py.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),ra(e,"link",t),jt(e),n.head.appendChild(e)))}}function qL(t){xi.D(t),mM("dns-prefetch",t,null)}function XL(t,e){xi.C(t,e),mM("preconnect",t,e)}function WL(t,e,a){xi.L(t,e,a);var n=xo;if(n&&t&&e){var i='link[rel="preload"][as="'+ln(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+ln(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+ln(a.imageSizes)+'"]')):i+='[href="'+ln(t)+'"]';var s=i;switch(e){case"style":s=oo(t);break;case"script":s=vo(t)}if(!(dn.has(s)||(t=St({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),dn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Zl(s))||e==="script"&&n.querySelector(Kl(s))))){var r=n.createElement("link");ra(r,"link",t),e==="style"&&(r[Yc]=!0,r.onload=r.onerror=function(){qy(r)}),jt(r),n.head.appendChild(r)}}}function YL(t,e){xi.m(t,e);var a=xo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+ln(n)+'"][href="'+ln(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=vo(t)}if(!dn.has(s)&&(t=St({rel:"modulepreload",href:t},e),dn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Kl(s)))return}n=a.createElement("link"),ra(n,"link",t),jt(n),a.head.appendChild(n)}}}function ZL(t,e,a){xi.S(t,e,a);var n=xo;if(n&&t){var i=Vr(n).hoistableStyles,s=oo(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Zl(s)))o.loading=5;else{t=St({rel:"stylesheet",href:t,"data-precedence":e},a),(a=dn.get(s))&&Ig(t,a);var l=r=n.createElement("link");jt(l),ra(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Fc(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function KL(t,e){xi.X(t,e);var a=xo;if(a&&t){var n=Vr(a).hoistableScripts,i=vo(t),s=n.get(i);s||(s=a.querySelector(Kl(i)),s||(t=St({src:t,async:!0},e),(e=dn.get(i))&&Rg(t,e),s=a.createElement("script"),jt(s),ra(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function JL(t,e){xi.M(t,e);var a=xo;if(a&&t){var n=Vr(a).hoistableScripts,i=vo(t),s=n.get(i);s||(s=a.querySelector(Kl(i)),s||(t=St({src:t,async:!0,type:"module"},e),(e=dn.get(i))&&Rg(t,e),s=a.createElement("script"),jt(s),ra(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function my(t,e,a,n){var i=(i=Xi.current)?Pl(i):null;if(!i)throw Error(Y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=oo(a.href),e=Vr(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=oo(a.href);var s=Vr(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Zl(t)))?s._p||(r.instance=s,r.state.loading=5):(s=dn.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},dn.set(t,s)),QL(i,t,s,r.state))),e&&n===null)throw Error(Y(528,""));return r}if(e&&n!==null)throw Error(Y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=vo(a),e=Vr(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Y(444,t))}}function oo(t){return'href="'+ln(t)+'"'}function Zl(t){return'link[rel="stylesheet"]['+t+"]"}function gM(t){return St({},t,{"data-precedence":t.precedence,precedence:null})}function QL(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Yc]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[Yc]=!0,e.onload=e.onerror=qy.bind(null,e),ra(e,"link",a),jt(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function vo(t){return'[src="'+ln(t)+'"]'}function Kl(t){return"script[async]"+t}function gy(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+ln(a.href)+'"]');if(n)return e.instance=n,jt(n),n;var i=St({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),jt(n),ra(n,"style",i),Fc(n,a.precedence,t),e.instance=n;case"stylesheet":i=oo(a.href);var s=t.querySelector(Zl(i));if(s)return e.state.loading|=4,e.instance=s,jt(s),s;n=gM(a),(i=dn.get(i))&&Ig(n,i),s=(t.ownerDocument||t).createElement("link"),jt(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ra(s,"link",n),e.state.loading|=4,Fc(s,a.precedence,t),e.instance=s;case"script":return s=vo(a.src),(i=t.querySelector(Kl(s)))?(e.instance=i,jt(i),i):(n=a,(i=dn.get(s))&&(n=St({},a),Rg(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),jt(i),ra(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(Y(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Fc(n,a.precedence,t));return e.instance}function Fc(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Ig(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Rg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var zc=null;function xy(t,e,a){if(zc===null){var n=new Map,i=zc=new Map;i.set(a,n)}else i=zc,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[Vl]||s[aa]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function Um(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function jL(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function vy(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function xM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function vM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yy(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=vM(e),t.suspenseyImages.push(e)),t=tA.bind(t),e.decode().then(t,t))}function $L(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=oo(n.href),s=e.querySelector(Zl(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Ol.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,jt(s);return}s=e.ownerDocument||e,n=gM(n),(i=dn.get(i))&&Ig(n,i),s=s.createElement("link"),jt(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ra(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Ol.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var kc=0;function eA(t,e){return t.stylesheets&&t.count===0&&Hc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Hc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&kc===0&&(kc=62500*vL());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Hc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>kc?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function yM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Hc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Ol(){this.count--,yM(this)}function tA(){this.imgCount--,yM(this)}var xf=null;function Hc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,xf=new Map,e.forEach(aA,t),xf=null,Ol.call(t))}function aA(t,e){if(!(e.state.loading&4)){var a=xf.get(t);if(a)var n=a.get(null);else{a=new Map,xf.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Ol.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var lo={$$typeof:kn,Provider:null,Consumer:null,_currentValue:Bs,_currentValue2:Bs,_threadCount:0};function nA(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jh(0),this.hiddenUpdates=jh(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function _M(t,e,a,n,i,s,r,o,l,u,f,h){return t=new nA(t,e,a,r,l,u,f,h,o),e=1,s===!0&&(e|=24),s=wa(3,null,null,e),t.current=s,s.stateNode=t,e=Qm(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},eg(s),t}function SM(t){return t?(t=Fr,t):Fr}function MM(t,e,a,n,i,s){i=SM(i),n.context===null?n.context=i:n.pendingContext=i,n=Yi(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=Zi(t,n,e),a!==null&&(Ea(a,t,e),hl(a,t,e))}function _y(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Dg(t,e){_y(t,e),(t=t.alternate)&&_y(t,e)}function bM(t){if(t.tag===13||t.tag===31){var e=$s(t,67108864);e!==null&&Ea(e,t,67108864),Dg(t,67108864)}}function Sy(t){if(t.tag===13||t.tag===31){var e=Wa();e=zm(e);var a=$s(t,e);a!==null&&Ea(a,t,e),Dg(t,e)}}var uo=!0;function iA(t,e,a,n){var i=Oe.T;Oe.T=null;var s=ot.p;try{ot.p=2,Ug(t,e,a,n)}finally{ot.p=s,Oe.T=i}}function sA(t,e,a,n){var i=Oe.T;Oe.T=null;var s=ot.p;try{ot.p=8,Ug(t,e,a,n)}finally{ot.p=s,Oe.T=i}}function Ug(t,e,a,n){if(uo){var i=Pm(n);if(i===null)Sp(t,e,n,vf,a),My(t,n);else if(oA(i,t,e,a,n))n.stopPropagation();else if(My(t,n),e&4&&-1<rA.indexOf(t)){for(;i!==null;){var s=ho(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ds(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Xa(r);o.entanglements[1]|=l,r&=~l}Zn(s),(rt&6)===0&&(df=Ga()+500,Yl(0,!1))}}break;case 31:case 13:o=$s(s,2),o!==null&&Ea(o,s,2),Pf(),Dg(s,2)}if(s=Pm(n),s===null&&Sp(t,e,n,vf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Sp(t,e,n,null,a)}}function Pm(t){return t=Vm(t),Pg(t)}var vf=null;function Pg(t){if(vf=null,t=Os(t),t!==null){var e=Fl(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=wy(e),t!==null)return t;t=null}else if(a===31){if(t=Ey(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return vf=t,null}function CM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_C()){case Oy:return 2;case Ny:return 8;case Wc:case SC:return 32;case By:return 268435456;default:return 32}default:return 32}}var Om=!1,ji=null,$i=null,es=null,Nl=new Map,Bl=new Map,Fi=[],rA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function My(t,e){switch(t){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":$i=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":Nl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bl.delete(e.pointerId)}}function al(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=ho(e),e!==null&&bM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function oA(t,e,a,n,i){switch(e){case"focusin":return ji=al(ji,t,e,a,n,i),!0;case"dragenter":return $i=al($i,t,e,a,n,i),!0;case"mouseover":return es=al(es,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Nl.set(s,al(Nl.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Bl.set(s,al(Bl.get(s)||null,t,e,a,n,i)),!0}return!1}function TM(t){var e=Os(t.target);if(e!==null){var a=Fl(e);if(a!==null){if(e=a.tag,e===13){if(e=wy(a),e!==null){t.blockedOn=e,Z0(t.priority,function(){Sy(a)});return}}else if(e===31){if(e=Ey(a),e!==null){t.blockedOn=e,Z0(t.priority,function(){Sy(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Vc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Pm(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Fp=n,a.target.dispatchEvent(n),Fp=null}else return e=ho(a),e!==null&&bM(e),t.blockedOn=a,!1;e.shift()}return!0}function by(t,e,a){Vc(t)&&a.delete(e)}function lA(){Om=!1,ji!==null&&Vc(ji)&&(ji=null),$i!==null&&Vc($i)&&($i=null),es!==null&&Vc(es)&&(es=null),Nl.forEach(by),Bl.forEach(by)}function Mc(t,e){t.blockedOn===e&&(t.blockedOn=null,Om||(Om=!0,Yt.unstable_scheduleCallback(Yt.unstable_NormalPriority,lA)))}var bc=null;function Cy(t){bc!==t&&(bc=t,Yt.unstable_scheduleCallback(Yt.unstable_NormalPriority,function(){bc===t&&(bc=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(Pg(n||a)===null)continue;break}var s=ho(a);s!==null&&(t.splice(e,3),e-=3,em(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function co(t){function e(l){return Mc(l,t)}ji!==null&&Mc(ji,t),$i!==null&&Mc($i,t),es!==null&&Mc(es,t),Nl.forEach(e),Bl.forEach(e);for(var a=0;a<Fi.length;a++){var n=Fi[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Fi.length&&(a=Fi[0],a.blockedOn===null);)TM(a),a.blockedOn===null&&Fi.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Ra]||null;if(typeof s=="function")r||Cy(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Ra]||null)o=r.formAction;else if(Pg(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Cy(a)}}}function LM(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Og(t){this._internalRoot=t}Bf.prototype.render=Og.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Y(409));var a=e.current,n=Wa();MM(a,n,t,e,null,null)};Bf.prototype.unmount=Og.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;MM(t.current,2,null,t,null,null),Pf(),e[fo]=null}};function Bf(t){this._internalRoot=t}Bf.prototype.unstable_scheduleHydration=function(t){if(t){var e=Gy();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Fi.length&&e!==0&&e<Fi[a].priority;a++);Fi.splice(a,0,t),a===0&&TM(t)}};var Ty=Ly.version;if(Ty!=="19.3.1")throw Error(Y(527,Ty,"19.3.1"));ot.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Y(188)):(t=Object.keys(t).join(","),Error(Y(268,t)));return t=uC(e),t=t!==null?Iy(t):null,t=t===null?null:t.stateNode,t};var uA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Oe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(nl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!nl.isDisabled&&nl.supportsFiber))try{zl=nl.inject(uA),qa=nl}catch{}var nl;Ff.createRoot=function(t,e){if(!Ay(t))throw Error(Y(299));var a=!1,n="",i=rS,s=oS,r=lS;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=_M(t,1,!1,null,null,a,n,null,i,s,r,LM),t[fo]=e.current,Lg(t),new Og(e)};Ff.hydrateRoot=function(t,e,a){if(!Ay(t))throw Error(Y(299));var n=!1,i="",s=rS,r=oS,o=lS,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=_M(t,1,!0,e,a??null,n,i,l,s,r,o,LM),e.context=SM(null),a=e.current,n=Wa(),n=zm(n),i=Yi(n),i.callback=null,Zi(a,i,n),a=n,e.current.lanes=a,Hl(e,a),Zn(e),t[fo]=e.current,Lg(t),new Bf(e)};Ff.version="19.3.1"});var IM=Ii((rD,EM)=>{"use strict";function wM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wM)}catch(t){console.error(t)}}wM(),EM.exports=AM()});var N=Qu(Sr(),1),Mb=Qu(IM(),1);var kf=Qu(Sr());/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var RM=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),cA=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase()),Ng=t=>{let e=cA(t);return e.charAt(0).toUpperCase()+e.slice(1)},zf=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim(),DM=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var Jl=Qu(Sr());/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var UM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var PM=(0,Jl.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,Jl.createElement)("svg",{ref:l,...UM,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:zf("lucide",i),...!s&&!DM(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,f])=>(0,Jl.createElement)(u,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ze=(t,e)=>{let a=(0,kf.forwardRef)(({className:n,...i},s)=>(0,kf.createElement)(PM,{ref:s,iconNode:e,className:zf(`lucide-${RM(Ng(t))}`,`lucide-${t}`,n),...i}));return a.displayName=Ng(t),a};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fA=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],Ql=Ze("activity",fA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dA=[["path",{d:"M13.5 10.5 15 9",key:"1nsxvm"}],["path",{d:"M4 4v15a1 1 0 0 0 1 1h15",key:"1w6lkd"}],["path",{d:"M4.293 19.707 6 18",key:"3g1p8c"}],["path",{d:"m9 15 1.5-1.5",key:"1xfbes"}]],ls=Ze("axis-3d",dA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hA=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],jl=Ze("box",hA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pA=[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14v7",key:"1g90b9"}],["path",{d:"M20 10v11",key:"1iqoj0"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18v3",key:"1yp0dc"}],["path",{d:"M8 14v7",key:"n3cwzv"}]],$l=Ze("chart-no-axes-combined",pA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mA=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],eu=Ze("chevron-down",mA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gA=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],tu=Ze("disc-3",gA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xA=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],au=Ze("gauge",xA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vA=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],nu=Ze("maximize",vA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yA=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],iu=Ze("minimize",yA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _A=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z",key:"vbtd3f"}],["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",key:"x3v2xh"}]],su=Ze("monitor-play",_A);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var SA=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],ru=Ze("pause",SA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var MA=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],ou=Ze("play",MA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bA=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],lu=Ze("radio",bA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var CA=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",key:"10n0gc"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",key:"1lxi77"}]],us=Ze("rotate-3d",CA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var TA=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],uu=Ze("rotate-ccw",TA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var LA=[["path",{d:"M2 20h.01",key:"4haj6o"}],["path",{d:"M7 20v-4",key:"j294jx"}],["path",{d:"M12 20v-8",key:"i3yub9"}],["path",{d:"M17 20V8",key:"1tkaf5"}],["path",{d:"M22 4v16",key:"sih9yq"}]],cu=Ze("signal",LA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var AA=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],fu=Ze("sliders-horizontal",AA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wA=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],cs=Ze("triangle-alert",wA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var EA=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],du=Ze("x",EA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 *//**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var e1=0,mx=1,t1=2;var gx=1,a1=2,jn=3,Ci=0,ba=1,mn=2,Ai=0,rr=1,xx=2,vx=3,yx=4,n1=5,ys=100,i1=101,s1=102,r1=103,o1=104,l1=200,u1=201,c1=202,f1=203,rd=204,od=205,d1=206,h1=207,p1=208,m1=209,g1=210,x1=211,v1=212,y1=213,_1=214,Id=0,Rd=1,Dd=2,or=3,Ud=4,Pd=5,Od=6,Nd=7,_x=0,S1=1,M1=2,wi=0,b1=1,C1=2,T1=3,L1=4,A1=5,w1=6,E1=7;var Sx=300,fr=301,dr=302,Bd=303,Fd=304,zu=306,ld=1e3,vs=1001,ud=1002,pn=1003,I1=1004;var ku=1005;var En=1006,zd=1007;var Ls=1008;var Dn=1009,Mx=1010,bx=1011,zo=1012,kd=1013,As=1014,$n=1015,ko=1016,Hd=1017,Vd=1018,Ho=1020,Cx=35902,Tx=35899,Lx=1021,Ax=1022,gn=1023,Do=1026,Vo=1027,wx=1028,Gd=1029,Ex=1030,qd=1031;var Xd=1033,Hu=33776,Vu=33777,Gu=33778,qu=33779,Wd=35840,Yd=35841,Zd=35842,Kd=35843,Jd=36196,Qd=37492,jd=37496,$d=37808,eh=37809,th=37810,ah=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,lh=37817,uh=37818,ch=37819,fh=37820,dh=37821,hh=36492,ph=36494,mh=36495,gh=36283,xh=36284,vh=36285,yh=36286;var vu=2300,cd=2301,sd=2302,ox=2400,lx=2401,ux=2402;var R1=3200,D1=3201;var Ix=0,U1=1,Ei="",Ma="srgb",lr="srgb-linear",yu="linear",mt="srgb";var sr=7680;var cx=519,P1=512,O1=513,N1=514,Rx=515,B1=516,F1=517,z1=518,k1=519,fx=35044;var Dx="300 es",An=2e3,_u=2001;var Ti=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},da=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bg=Math.PI/180,fd=180/Math.PI;function Xu(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(da[t&255]+da[t>>8&255]+da[t>>16&255]+da[t>>24&255]+"-"+da[e&255]+da[e>>8&255]+"-"+da[e>>16&15|64]+da[e>>24&255]+"-"+da[a&63|128]+da[a>>8&255]+"-"+da[a>>16&255]+da[a>>24&255]+da[n&255]+da[n>>8&255]+da[n>>16&255]+da[n>>24&255]).toLowerCase()}function $e(t,e,a){return Math.max(e,Math.min(a,t))}function IA(t,e){return(t%e+e)%e}function Fg(t,e,a){return(1-a)*t+a*e}function hu(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Da(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ye=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=$e(this.x,e.x,a.x),this.y=$e(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=$e(this.x,e,a),this.y=$e(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Li=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],h=n[i+3],d=s[r+0],p=s[r+1],x=s[r+2],_=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=f,e[a+3]=h;return}if(o===1){e[a+0]=d,e[a+1]=p,e[a+2]=x,e[a+3]=_;return}if(h!==_||l!==d||u!==p||f!==x){let g=1-o,c=l*d+u*p+f*x+h*_,m=c>=0?1:-1,v=1-c*c;if(v>Number.EPSILON){let L=Math.sqrt(v),T=Math.atan2(L,c*m);g=Math.sin(g*T)/L,o=Math.sin(o*T)/L}let y=o*m;if(l=l*g+d*y,u=u*g+p*y,f=f*g+x*y,h=h*g+_*y,g===1-o){let L=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=L,u*=L,f*=L,h*=L}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],h=s[r],d=s[r+1],p=s[r+2],x=s[r+3];return e[a]=o*x+f*h+l*p-u*d,e[a+1]=l*x+f*d+u*h-o*p,e[a+2]=u*x+f*p+o*d-l*h,e[a+3]=f*x-o*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),h=o(s/2),d=l(n/2),p=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=d*f*h+u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h-d*p*x;break;case"YXZ":this._x=d*f*h+u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h+d*p*x;break;case"ZXY":this._x=d*f*h-u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h-d*p*x;break;case"ZYX":this._x=d*f*h-u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h+d*p*x;break;case"YZX":this._x=d*f*h+u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h-d*p*x;break;case"XZY":this._x=d*f*h-u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],h=a[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(r-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-u)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*r+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,o),h=Math.sin((1-a)*f)/u,d=Math.sin(a*f)/u;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(OM.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(OM.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),h=2*(s*n-r*a);return this.x=a+l*u+r*h-o*f,this.y=n+l*f+o*u-s*h,this.z=i+l*h+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=$e(this.x,e.x,a.x),this.y=$e(this.y,e.y,a.y),this.z=$e(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=$e(this.x,e,a),this.y=$e(this.y,e,a),this.z=$e(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zg.copy(this).projectOnVector(e),this.sub(zg)}reflect(e){return this.sub(zg.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zg=new B,OM=new Li,Ge=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],h=n[7],d=n[2],p=n[5],x=n[8],_=i[0],g=i[3],c=i[6],m=i[1],v=i[4],y=i[7],L=i[2],T=i[5],A=i[8];return s[0]=r*_+o*m+l*L,s[3]=r*g+o*v+l*T,s[6]=r*c+o*y+l*A,s[1]=u*_+f*m+h*L,s[4]=u*g+f*v+h*T,s[7]=u*c+f*y+h*A,s[2]=d*_+p*m+x*L,s[5]=d*g+p*v+x*T,s[8]=d*c+p*y+x*A,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=f*r-o*u,d=o*l-f*s,p=u*s-r*l,x=a*h+n*d+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(i*u-f*n)*_,e[2]=(o*n-i*r)*_,e[3]=d*_,e[4]=(f*a-i*l)*_,e[5]=(i*s-o*a)*_,e[6]=p*_,e[7]=(n*l-u*a)*_,e[8]=(r*a-n*s)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(kg.makeScale(e,a)),this}rotate(e){return this.premultiply(kg.makeRotation(-e)),this}translate(e,a){return this.premultiply(kg.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kg=new Ge;function Ux(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Su(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function H1(){let t=Su("canvas");return t.style.display="block",t}var NM={};function Uo(t){t in NM||(NM[t]=!0,console.warn(t))}function V1(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var BM=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),FM=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function RA(){let t={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===mt&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===mt&&(i.r=Ro(i.r),i.g=Ro(i.g),i.b=Ro(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?yu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[lr]:{primaries:e,whitePoint:n,transfer:yu,toXYZ:BM,fromXYZ:FM,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ma},outputColorSpaceConfig:{drawingBufferColorSpace:Ma}},[Ma]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:BM,fromXYZ:FM,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ma}}}),t}var nt=RA();function bi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ro(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var yo,dd=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yo===void 0&&(yo=Su("canvas")),yo.width=e.width,yo.height=e.height;let i=yo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=yo}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Su("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=bi(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(bi(a[n]/255)*255):a[n]=bi(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},DA=0,Po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:DA++}),this.uuid=Xu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Hg(i[r].image)):s.push(Hg(i[r]))}else s=Hg(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function Hg(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?dd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var UA=0,Vg=new B,Pa=class t extends Ti{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=vs,i=vs,s=En,r=Ls,o=gn,l=Dn,u=t.DEFAULT_ANISOTROPY,f=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UA++}),this.uuid=Xu(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vg).x}get height(){return this.source.getSize(Vg).y}get depth(){return this.source.getSize(Vg).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ld:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ld:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pa.DEFAULT_IMAGE=null;Pa.DEFAULT_MAPPING=Sx;Pa.DEFAULT_ANISOTROPY=1;var Pt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],h=l[8],d=l[1],p=l[5],x=l[9],_=l[2],g=l[6],c=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+g)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let v=(u+1)/2,y=(p+1)/2,L=(c+1)/2,T=(f+d)/4,A=(h+_)/4,I=(x+g)/4;return v>y&&v>L?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=A/n):y>L?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=I/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=A/s,i=I/s),this.set(n,i,s,a),this}let m=Math.sqrt((g-x)*(g-x)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(h-_)/m,this.z=(d-f)/m,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=$e(this.x,e.x,a.x),this.y=$e(this.y,e.y,a.y),this.z=$e(this.z,e.z,a.z),this.w=$e(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=$e(this.x,e,a),this.y=$e(this.y,e,a),this.z=$e(this.z,e,a),this.w=$e(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hd=class extends Ti{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Pt(0,0,e,a),this.scissorTest=!1,this.viewport=new Pt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new Pa(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Po(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends hd{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Mu=class extends Pa{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pd=class extends Pa{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class{constructor(e=new B(1/0,1/0,1/0),a=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(Cn.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(Cn.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=Cn.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Cn):Cn.fromBufferAttribute(s,r),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hf.copy(n.boundingBox)),Hf.applyMatrix4(e.matrixWorld),this.union(Hf)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pu),Vf.subVectors(this.max,pu),_o.subVectors(e.a,pu),So.subVectors(e.b,pu),Mo.subVectors(e.c,pu),fs.subVectors(So,_o),ds.subVectors(Mo,So),tr.subVectors(_o,Mo);let a=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-tr.z,tr.y,fs.z,0,-fs.x,ds.z,0,-ds.x,tr.z,0,-tr.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-tr.y,tr.x,0];return!Gg(a,_o,So,Mo,Vf)||(a=[1,0,0,0,1,0,0,0,1],!Gg(a,_o,So,Mo,Vf))?!1:(Gf.crossVectors(fs,ds),a=[Gf.x,Gf.y,Gf.z],Gg(a,_o,So,Mo,Vf))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,Hf=new _s,_o=new B,So=new B,Mo=new B,fs=new B,ds=new B,tr=new B,pu=new B,Vf=new B,Gf=new B,ar=new B;function Gg(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){ar.fromArray(t,s);let o=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),l=e.dot(ar),u=a.dot(ar),f=n.dot(ar);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var PA=new _s,mu=new B,qg=new B,Oo=class{constructor(e=new B,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):PA.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mu.subVectors(e,this.center);let a=mu.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(mu,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mu.copy(e.center).add(qg)),this.expandByPoint(mu.copy(e.center).sub(qg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=new B,Xg=new B,qf=new B,hs=new B,Wg=new B,Xf=new B,Yg=new B,md=class{constructor(e=new B,a=new B(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=yi.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,a),yi.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Xg.copy(e).add(a).multiplyScalar(.5),qf.copy(a).sub(e).normalize(),hs.copy(this.origin).sub(Xg);let s=e.distanceTo(a)*.5,r=-this.direction.dot(qf),o=hs.dot(this.direction),l=-hs.dot(qf),u=hs.lengthSq(),f=Math.abs(1-r*r),h,d,p,x;if(f>0)if(h=r*l-o,d=r*o-l,x=s*f,h>=0)if(d>=-x)if(d<=x){let _=1/f;h*=_,d*=_,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+u}else d=s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d<=-x?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Xg).addScaledVector(qf,d),p}intersectSphere(e,a){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,a,n,i,s){Wg.subVectors(a,e),Xf.subVectors(n,e),Yg.crossVectors(Wg,Xf);let r=this.direction.dot(Yg),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;hs.subVectors(this.origin,e);let l=o*this.direction.dot(Xf.crossVectors(hs,Xf));if(l<0)return null;let u=o*this.direction.dot(Wg.cross(hs));if(u<0||l+u>r)return null;let f=-o*hs.dot(Yg);return f<0?null:this.at(f/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class t{constructor(e,a,n,i,s,r,o,l,u,f,h,d,p,x,_,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,h,d,p,x,_,g)}set(e,a,n,i,s,r,o,l,u,f,h,d,p,x,_,g){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=f,c[10]=h,c[14]=d,c[3]=p,c[7]=x,c[11]=_,c[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/bo.setFromMatrixColumn(e,0).length(),s=1/bo.setFromMatrixColumn(e,1).length(),r=1/bo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*f,p=r*h,x=o*f,_=o*h;a[0]=l*f,a[4]=-l*h,a[8]=u,a[1]=p+x*u,a[5]=d-_*u,a[9]=-o*l,a[2]=_-d*u,a[6]=x+p*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*f,p=l*h,x=u*f,_=u*h;a[0]=d+_*o,a[4]=x*o-p,a[8]=r*u,a[1]=r*h,a[5]=r*f,a[9]=-o,a[2]=p*o-x,a[6]=_+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*f,p=l*h,x=u*f,_=u*h;a[0]=d-_*o,a[4]=-r*h,a[8]=x+p*o,a[1]=p+x*o,a[5]=r*f,a[9]=_-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*f,p=r*h,x=o*f,_=o*h;a[0]=l*f,a[4]=x*u-p,a[8]=d*u+_,a[1]=l*h,a[5]=_*u+d,a[9]=p*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,p=r*u,x=o*l,_=o*u;a[0]=l*f,a[4]=_-d*h,a[8]=x*h+p,a[1]=h,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=p*h+x,a[10]=d-_*h}else if(e.order==="XZY"){let d=r*l,p=r*u,x=o*l,_=o*u;a[0]=l*f,a[4]=-h,a[8]=u*f,a[1]=d*h+_,a[5]=r*f,a[9]=p*h-x,a[2]=x*h-p,a[6]=o*f,a[10]=_*h+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OA,e,NA)}lookAt(e,a,n){let i=this.elements;return Ka.subVectors(e,a),Ka.lengthSq()===0&&(Ka.z=1),Ka.normalize(),ps.crossVectors(n,Ka),ps.lengthSq()===0&&(Math.abs(n.z)===1?Ka.x+=1e-4:Ka.z+=1e-4,Ka.normalize(),ps.crossVectors(n,Ka)),ps.normalize(),Wf.crossVectors(Ka,ps),i[0]=ps.x,i[4]=Wf.x,i[8]=Ka.x,i[1]=ps.y,i[5]=Wf.y,i[9]=Ka.y,i[2]=ps.z,i[6]=Wf.z,i[10]=Ka.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],h=n[5],d=n[9],p=n[13],x=n[2],_=n[6],g=n[10],c=n[14],m=n[3],v=n[7],y=n[11],L=n[15],T=i[0],A=i[4],I=i[8],C=i[12],M=i[1],R=i[5],D=i[9],z=i[13],G=i[2],K=i[6],q=i[10],ee=i[14],V=i[3],le=i[7],de=i[11],Se=i[15];return s[0]=r*T+o*M+l*G+u*V,s[4]=r*A+o*R+l*K+u*le,s[8]=r*I+o*D+l*q+u*de,s[12]=r*C+o*z+l*ee+u*Se,s[1]=f*T+h*M+d*G+p*V,s[5]=f*A+h*R+d*K+p*le,s[9]=f*I+h*D+d*q+p*de,s[13]=f*C+h*z+d*ee+p*Se,s[2]=x*T+_*M+g*G+c*V,s[6]=x*A+_*R+g*K+c*le,s[10]=x*I+_*D+g*q+c*de,s[14]=x*C+_*z+g*ee+c*Se,s[3]=m*T+v*M+y*G+L*V,s[7]=m*A+v*R+y*K+L*le,s[11]=m*I+v*D+y*q+L*de,s[15]=m*C+v*z+y*ee+L*Se,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],h=e[6],d=e[10],p=e[14],x=e[3],_=e[7],g=e[11],c=e[15];return x*(+s*l*h-i*u*h-s*o*d+n*u*d+i*o*p-n*l*p)+_*(+a*l*p-a*u*d+s*r*d-i*r*p+i*u*f-s*l*f)+g*(+a*u*h-a*o*p-s*r*h+n*r*p+s*o*f-n*u*f)+c*(-i*o*f-a*l*h+a*o*d+i*r*h-n*r*d+n*l*f)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],x=e[12],_=e[13],g=e[14],c=e[15],m=h*g*u-_*d*u+_*l*p-o*g*p-h*l*c+o*d*c,v=x*d*u-f*g*u-x*l*p+r*g*p+f*l*c-r*d*c,y=f*_*u-x*h*u+x*o*p-r*_*p-f*o*c+r*h*c,L=x*h*l-f*_*l-x*o*d+r*_*d+f*o*g-r*h*g,T=a*m+n*v+i*y+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=m*A,e[1]=(_*d*s-h*g*s-_*i*p+n*g*p+h*i*c-n*d*c)*A,e[2]=(o*g*s-_*l*s+_*i*u-n*g*u-o*i*c+n*l*c)*A,e[3]=(h*l*s-o*d*s-h*i*u+n*d*u+o*i*p-n*l*p)*A,e[4]=v*A,e[5]=(f*g*s-x*d*s+x*i*p-a*g*p-f*i*c+a*d*c)*A,e[6]=(x*l*s-r*g*s-x*i*u+a*g*u+r*i*c-a*l*c)*A,e[7]=(r*d*s-f*l*s+f*i*u-a*d*u-r*i*p+a*l*p)*A,e[8]=y*A,e[9]=(x*h*s-f*_*s-x*n*p+a*_*p+f*n*c-a*h*c)*A,e[10]=(r*_*s-x*o*s+x*n*u-a*_*u-r*n*c+a*o*c)*A,e[11]=(f*o*s-r*h*s-f*n*u+a*h*u+r*n*p-a*o*p)*A,e[12]=L*A,e[13]=(f*_*i-x*h*i+x*n*d-a*_*d-f*n*g+a*h*g)*A,e[14]=(x*o*i-r*_*i-x*n*l+a*_*l+r*n*g-a*o*g)*A,e[15]=(r*h*i-f*o*i+f*n*l-a*h*l-r*n*d+a*o*d)*A,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,h=o+o,d=s*u,p=s*f,x=s*h,_=r*f,g=r*h,c=o*h,m=l*u,v=l*f,y=l*h,L=n.x,T=n.y,A=n.z;return i[0]=(1-(_+c))*L,i[1]=(p+y)*L,i[2]=(x-v)*L,i[3]=0,i[4]=(p-y)*T,i[5]=(1-(d+c))*T,i[6]=(g+m)*T,i[7]=0,i[8]=(x+v)*A,i[9]=(g-m)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=bo.set(i[0],i[1],i[2]).length(),r=bo.set(i[4],i[5],i[6]).length(),o=bo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Tn.copy(this);let u=1/s,f=1/r,h=1/o;return Tn.elements[0]*=u,Tn.elements[1]*=u,Tn.elements[2]*=u,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,a.setFromRotationMatrix(Tn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=An,l=!1){let u=this.elements,f=2*s/(a-e),h=2*s/(n-i),d=(a+e)/(a-e),p=(n+i)/(n-i),x,_;if(l)x=s/(r-s),_=r*s/(r-s);else if(o===An)x=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===_u)x=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=An,l=!1){let u=this.elements,f=2/(a-e),h=2/(n-i),d=-(a+e)/(a-e),p=-(n+i)/(n-i),x,_;if(l)x=1/(r-s),_=r/(r-s);else if(o===An)x=-2/(r-s),_=-(r+s)/(r-s);else if(o===_u)x=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},bo=new B,Tn=new zt,OA=new B(0,0,0),NA=new B(1,1,1),ps=new B,Wf=new B,Ka=new B,zM=new zt,kM=new Li,In=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],h=i[2],d=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return zM.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zM,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return kM.setFromEuler(this),this.setFromQuaternion(kM,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var bu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},BA=0,HM=new B,Co=new Li,_i=new zt,Yf=new B,gu=new B,FA=new B,zA=new Li,VM=new B(1,0,0),GM=new B(0,1,0),qM=new B(0,0,1),XM={type:"added"},kA={type:"removed"},To={type:"childadded",child:null},Zg={type:"childremoved",child:null},pa=class t extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BA++}),this.uuid=Xu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new B,a=new In,n=new Li,i=new B(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Ge}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Co.setFromAxisAngle(e,a),this.quaternion.multiply(Co),this}rotateOnWorldAxis(e,a){return Co.setFromAxisAngle(e,a),this.quaternion.premultiply(Co),this}rotateX(e){return this.rotateOnAxis(VM,e)}rotateY(e){return this.rotateOnAxis(GM,e)}rotateZ(e){return this.rotateOnAxis(qM,e)}translateOnAxis(e,a){return HM.copy(e).applyQuaternion(this.quaternion),this.position.add(HM.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(VM,e)}translateY(e){return this.translateOnAxis(GM,e)}translateZ(e){return this.translateOnAxis(qM,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Yf.copy(e):Yf.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(gu,Yf,this.up):_i.lookAt(Yf,gu,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Co.setFromRotationMatrix(_i),this.quaternion.premultiply(Co.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(XM),To.child=e,this.dispatchEvent(To),To.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(kA),Zg.child=e,this.dispatchEvent(Zg),Zg.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(XM),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,e,FA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,zA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),h=r(e.shapes),d=r(e.skeletons),p=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};pa.DEFAULT_UP=new B(0,1,0);pa.DEFAULT_MATRIX_AUTO_UPDATE=!0;pa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new B,Si=new B,Kg=new B,Mi=new B,Lo=new B,Ao=new B,WM=new B,Jg=new B,Qg=new B,jg=new B,$g=new Pt,ex=new Pt,tx=new Pt,xs=class t{constructor(e=new B,a=new B,n=new B){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Ln.subVectors(e,a),i.cross(Ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Ln.subVectors(i,a),Si.subVectors(n,a),Kg.subVectors(e,a);let r=Ln.dot(Ln),o=Ln.dot(Si),l=Ln.dot(Kg),u=Si.dot(Si),f=Si.dot(Kg),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-o*f)*d,x=(r*f-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(r,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return $g.setScalar(0),ex.setScalar(0),tx.setScalar(0),$g.fromBufferAttribute(e,a),ex.fromBufferAttribute(e,n),tx.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector($g,s.x),r.addScaledVector(ex,s.y),r.addScaledVector(tx,s.z),r}static isFrontFacing(e,a,n,i){return Ln.subVectors(n,a),Si.subVectors(e,a),Ln.cross(Si).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Ln.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;Lo.subVectors(i,n),Ao.subVectors(s,n),Jg.subVectors(e,n);let l=Lo.dot(Jg),u=Ao.dot(Jg);if(l<=0&&u<=0)return a.copy(n);Qg.subVectors(e,i);let f=Lo.dot(Qg),h=Ao.dot(Qg);if(f>=0&&h<=f)return a.copy(i);let d=l*h-f*u;if(d<=0&&l>=0&&f<=0)return r=l/(l-f),a.copy(n).addScaledVector(Lo,r);jg.subVectors(e,s);let p=Lo.dot(jg),x=Ao.dot(jg);if(x>=0&&p<=x)return a.copy(s);let _=p*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(Ao,o);let g=f*x-p*h;if(g<=0&&h-f>=0&&p-x>=0)return WM.subVectors(s,i),o=(h-f)/(h-f+(p-x)),a.copy(i).addScaledVector(WM,o);let c=1/(g+_+d);return r=_*c,o=d*c,a.copy(n).addScaledVector(Lo,r).addScaledVector(Ao,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},G1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Zf={h:0,s:0,l:0};function ax(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var et=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Ma){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=nt.workingColorSpace){return this.r=e,this.g=a,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=nt.workingColorSpace){if(e=IA(e,1),a=$e(a,0,1),n=$e(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=ax(r,s,e+1/3),this.g=ax(r,s,e),this.b=ax(r,s,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,a=Ma){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Ma){let n=G1[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ma){return nt.workingToColorSpace(ha.copy(this),e),Math.round($e(ha.r*255,0,255))*65536+Math.round($e(ha.g*255,0,255))*256+Math.round($e(ha.b*255,0,255))}getHexString(e=Ma){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=nt.workingColorSpace){nt.workingToColorSpace(ha.copy(this),a);let n=ha.r,i=ha.g,s=ha.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=f<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=nt.workingColorSpace){return nt.workingToColorSpace(ha.copy(this),a),e.r=ha.r,e.g=ha.g,e.b=ha.b,e}getStyle(e=Ma){nt.workingToColorSpace(ha.copy(this),e);let a=ha.r,n=ha.g,i=ha.b;return e!==Ma?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+a,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(ms),e.getHSL(Zf);let n=Fg(ms.h,Zf.h,a),i=Fg(ms.s,Zf.s,a),s=Fg(ms.l,Zf.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ha=new et;et.NAMES=G1;var HA=0,Ss=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HA++}),this.uuid=Xu(),this.name="",this.type="Material",this.blending=rr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=od,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rd&&(n.blendSrc=this.blendSrc),this.blendDst!==od&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cx&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ms=class extends Ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=_x,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new B,Kf=new Ye,VA=0,Qa=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VA++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=fx,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)Kf.fromBufferAttribute(this,a),Kf.applyMatrix3(e),this.setXY(a,Kf.x,Kf.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)qt.fromBufferAttribute(this,a),qt.applyMatrix3(e),this.setXYZ(a,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)qt.fromBufferAttribute(this,a),qt.applyMatrix4(e),this.setXYZ(a,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)qt.fromBufferAttribute(this,a),qt.applyNormalMatrix(e),this.setXYZ(a,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)qt.fromBufferAttribute(this,a),qt.transformDirection(e),this.setXYZ(a,qt.x,qt.y,qt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=hu(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=Da(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=hu(a,this.array)),a}setX(e,a){return this.normalized&&(a=Da(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=hu(a,this.array)),a}setY(e,a){return this.normalized&&(a=Da(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=hu(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Da(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=hu(a,this.array)),a}setW(e,a){return this.normalized&&(a=Da(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=Da(a,this.array),n=Da(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=Da(a,this.array),n=Da(n,this.array),i=Da(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=Da(a,this.array),n=Da(n,this.array),i=Da(i,this.array),s=Da(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fx&&(e.usage=this.usage),e}};var Cu=class extends Qa{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var Tu=class extends Qa{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var kt=class extends Qa{constructor(e,a,n){super(new Float32Array(e),a,n)}},GA=0,hn=new zt,nx=new pa,wo=new B,Ja=new _s,xu=new _s,ea=new B,ja=class t extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GA++}),this.uuid=Xu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ux(e)?Tu:Cu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,a,n){return hn.makeTranslation(e,a,n),this.applyMatrix4(hn),this}scale(e,a,n){return hn.makeScale(e,a,n),this.applyMatrix4(hn),this}lookAt(e){return nx.lookAt(e),nx.updateMatrix(),this.applyMatrix4(nx.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];Ja.setFromBufferAttribute(s),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,Ja.min),this.boundingBox.expandByPoint(ea),ea.addVectors(this.boundingBox.max,Ja.max),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Ja.min),this.boundingBox.expandByPoint(Ja.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Ja.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];xu.setFromBufferAttribute(o),this.morphTargetsRelative?(ea.addVectors(Ja.min,xu.min),Ja.expandByPoint(ea),ea.addVectors(Ja.max,xu.max),Ja.expandByPoint(ea)):(Ja.expandByPoint(xu.min),Ja.expandByPoint(xu.max))}Ja.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ea.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ea));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)ea.fromBufferAttribute(o,u),l&&(wo.fromBufferAttribute(e,u),ea.add(wo)),i=Math.max(i,n.distanceToSquared(ea))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qa(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let u=new B,f=new B,h=new B,d=new Ye,p=new Ye,x=new Ye,_=new B,g=new B;function c(I,C,M){u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,M),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(_.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(R),o[I].add(_),o[C].add(_),o[M].add(_),l[I].add(g),l[C].add(g),l[M].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let I=0,C=m.length;I<C;++I){let M=m[I],R=M.start,D=M.count;for(let z=R,G=R+D;z<G;z+=3)c(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new B,y=new B,L=new B,T=new B;function A(I){L.fromBufferAttribute(i,I),T.copy(L);let C=o[I];v.copy(C),v.sub(L.multiplyScalar(L.dot(C))).normalize(),y.crossVectors(T,C);let R=y.dot(l[I])<0?-1:1;r.setXYZW(I,v.x,v.y,v.z,R)}for(let I=0,C=m.length;I<C;++I){let M=m[I],R=M.start,D=M.count;for(let z=R,G=R+D;z<G;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qa(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new B,s=new B,r=new B,o=new B,l=new B,u=new B,f=new B,h=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,g),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,g),o.add(f),l.add(f),u.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,p=a.count;d<p;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)ea.fromBufferAttribute(e,a),ea.normalize(),e.setXYZ(a,ea.x,ea.y,ea.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,h=o.normalized,d=new u.constructor(l.length*f),p=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let c=0;c<f;c++)d[x++]=u[p++]}return new Qa(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,h=u.length;f<h;f++){let d=u[f],p=e(d,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];f.push(p.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],h=s[u];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},YM=new zt,nr=new md,Jf=new Oo,ZM=new B,Qf=new B,jf=new B,$f=new B,ix=new B,ed=new B,KM=new B,td=new B,Oa=class extends pa{constructor(e=new ja,a=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ed.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],h=s[l];f!==0&&(ix.fromBufferAttribute(h,e),r?ed.addScaledVector(ix,f):ed.addScaledVector(ix.sub(a),f))}a.add(ed)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jf.copy(n.boundingSphere),Jf.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Jf.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Jf,ZM)===null||nr.origin.distanceToSquared(ZM)>(e.far-e.near)**2))&&(YM.copy(s).invert(),nr.copy(e.ray).applyMatrix4(YM),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,nr)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,_=d.length;x<_;x++){let g=d[x],c=r[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,L=v;y<L;y+=3){let T=o.getX(y),A=o.getX(y+1),I=o.getX(y+2);i=ad(this,c,e,n,u,f,h,T,A,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=x,c=_;g<c;g+=3){let m=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);i=ad(this,r,e,n,u,f,h,m,v,y),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,_=d.length;x<_;x++){let g=d[x],c=r[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,L=v;y<L;y+=3){let T=y,A=y+1,I=y+2;i=ad(this,c,e,n,u,f,h,T,A,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,c=_;g<c;g+=3){let m=g,v=g+1,y=g+2;i=ad(this,r,e,n,u,f,h,m,v,y),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}}};function qA(t,e,a,n,i,s,r,o){let l;if(e.side===ba?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Ci,o),l===null)return null;td.copy(o),td.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(td);return u<a.near||u>a.far?null:{distance:u,point:td.clone(),object:t}}function ad(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,Qf),t.getVertexPosition(l,jf),t.getVertexPosition(u,$f);let f=qA(t,e,a,n,Qf,jf,$f,KM);if(f){let h=new B;xs.getBarycoord(KM,Qf,jf,$f,h),i&&(f.uv=xs.getInterpolatedAttribute(i,o,l,u,h,new Ye)),s&&(f.uv1=xs.getInterpolatedAttribute(s,o,l,u,h,new Ye)),r&&(f.normal=xs.getInterpolatedAttribute(r,o,l,u,h,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new B,materialIndex:0};xs.getNormal(Qf,jf,$f,d.normal),f.face=d,f.barycoord=h}return f}var Qn=class t extends ja{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(h,2));function x(_,g,c,m,v,y,L,T,A,I,C){let M=y/A,R=L/I,D=y/2,z=L/2,G=T/2,K=A+1,q=I+1,ee=0,V=0,le=new B;for(let de=0;de<q;de++){let Se=de*R-z;for(let ze=0;ze<K;ze++){let lt=ze*M-D;le[_]=lt*m,le[g]=Se*v,le[c]=G,u.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[c]=T>0?1:-1,f.push(le.x,le.y,le.z),h.push(ze/A),h.push(1-de/I),ee+=1}}for(let de=0;de<I;de++)for(let Se=0;Se<A;Se++){let ze=d+Se+K*de,lt=d+Se+K*(de+1),vt=d+(Se+1)+K*(de+1),tt=d+(Se+1)+K*de;l.push(ze,lt,tt),l.push(lt,vt,tt),V+=6}o.addGroup(p,V,C),p+=V,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function ma(t){let e={};for(let a=0;a<t.length;a++){let n=hr(t[a]);for(let i in n)e[i]=n[i]}return e}function XA(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function Px(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var q1={clone:hr,merge:ma},WA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WA,this.fragmentShader=YA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=XA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},Lu=class extends pa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new B,JM=new Ye,QM=new Ye,Ua=class extends Lu{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=fd*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bg*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fd*2*Math.atan(Math.tan(Bg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,a){return this.getViewBounds(e,JM,QM),a.subVectors(QM,JM)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Bg*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},Eo=-90,Io=1,gd=class extends pa{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ua(Eo,Io,e,a);i.layers=this.layers,this.add(i);let s=new Ua(Eo,Io,e,a);s.layers=this.layers,this.add(s);let r=new Ua(Eo,Io,e,a);r.layers=this.layers,this.add(r);let o=new Ua(Eo,Io,e,a);o.layers=this.layers,this.add(o);let l=new Ua(Eo,Io,e,a);l.layers=this.layers,this.add(l);let u=new Ua(Eo,Io,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_u)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(a,f),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Au=class extends Pa{constructor(e=[],a=fr,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xd=class extends Jn{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Au(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qn(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ba,blending:Ai});s.uniforms.tEquirect.value=a;let r=new Oa(i,s),o=a.minFilter;return a.minFilter===Ls&&(a.minFilter=En),new gd(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},wn=class extends pa{constructor(){super(),this.isGroup=!0,this.type="Group"}},ZA={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let _ of e.hand.values()){let g=a.getJointPose(_,n),c=this._getHandJoint(u,_);g!==null&&(c.matrix.fromArray(g.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=g.radius),c.visible=g!==null}let f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,x=.005;u.inputState.pinching&&d>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZA)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var wu=class extends pa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var sx=new B,KA=new B,JA=new Ge,Kn=class{constructor(e=new B(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=sx.subVectors(n,a).cross(KA.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(sx),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||JA.getNormalMatrix(e),i=this.coplanarPoint(sx).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Oo,QA=new Ye(.5,.5),nd=new B,Bo=class{constructor(e=new Kn,a=new Kn,n=new Kn,i=new Kn,s=new Kn,r=new Kn){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=An,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],h=s[5],d=s[6],p=s[7],x=s[8],_=s[9],g=s[10],c=s[11],m=s[12],v=s[13],y=s[14],L=s[15];if(i[0].setComponents(u-r,p-f,c-x,L-m).normalize(),i[1].setComponents(u+r,p+f,c+x,L+m).normalize(),i[2].setComponents(u+o,p+h,c+_,L+v).normalize(),i[3].setComponents(u-o,p-h,c-_,L-v).normalize(),n)i[4].setComponents(l,d,g,y).normalize(),i[5].setComponents(u-l,p-d,c-g,L-y).normalize();else if(i[4].setComponents(u-l,p-d,c-g,L-y).normalize(),a===An)i[5].setComponents(u+l,p+d,c+g,L+y).normalize();else if(a===_u)i[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),ir.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let a=QA.distanceTo(e.center);return ir.radius=.7071067811865476+a,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(nd.x=i.normal.x>0?e.max.x:e.min.x,nd.y=i.normal.y>0?e.max.y:e.min.y,nd.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nd)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fo=class extends Pa{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Eu=class extends Pa{constructor(e,a,n=As,i,s,r,o=pn,l=pn,u,f=Do,h=1){if(f!==Do&&f!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:h};super(d,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},Iu=class extends Pa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ru=class t extends ja{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let f=[],h=[],d=[],p=[],x=0,_=[],g=n/2,c=0;m(),r===!1&&(e>0&&v(!0),a>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(p,2));function m(){let y=new B,L=new B,T=0,A=(a-e)/n;for(let I=0;I<=s;I++){let C=[],M=I/s,R=M*(a-e)+e;for(let D=0;D<=i;D++){let z=D/i,G=z*l+o,K=Math.sin(G),q=Math.cos(G);L.x=R*K,L.y=-M*n+g,L.z=R*q,h.push(L.x,L.y,L.z),y.set(K,A,q).normalize(),d.push(y.x,y.y,y.z),p.push(z,1-M),C.push(x++)}_.push(C)}for(let I=0;I<i;I++)for(let C=0;C<s;C++){let M=_[C][I],R=_[C+1][I],D=_[C+1][I+1],z=_[C][I+1];(e>0||C!==0)&&(f.push(M,R,z),T+=3),(a>0||C!==s-1)&&(f.push(R,D,z),T+=3)}u.addGroup(c,T,0),c+=T}function v(y){let L=x,T=new Ye,A=new B,I=0,C=y===!0?e:a,M=y===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),x++;let R=x;for(let D=0;D<=i;D++){let G=D/i*l+o,K=Math.cos(G),q=Math.sin(G);A.x=C*q,A.y=g*M,A.z=C*K,h.push(A.x,A.y,A.z),d.push(0,M,0),T.x=K*.5+.5,T.y=q*.5*M+.5,p.push(T.x,T.y),x++}for(let D=0;D<i;D++){let z=L+D,G=R+D;y===!0?f.push(G,G+1,z):f.push(G+1,G,z),I+=3}u.addGroup(c,I,y===!0?1:2),c+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Du=class t extends ja{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],a=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:a,phiStart:n,phiLength:i},a=Math.floor(a),i=$e(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],u=[],f=1/a,h=new B,d=new Ye,p=new B,x=new B,_=new B,g=0,c=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,c=e[m+1].y-e[m].y,p.x=c*1,p.y=-g,p.z=c*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[m+1].x-e[m].x,c=e[m+1].y-e[m].y,p.x=c*1,p.y=-g,p.z=c*0,x.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(x)}for(let m=0;m<=a;m++){let v=n+m*f*i,y=Math.sin(v),L=Math.cos(v);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*y,h.y=e[T].y,h.z=e[T].x*L,r.push(h.x,h.y,h.z),d.x=m/a,d.y=T/(e.length-1),o.push(d.x,d.y);let A=l[3*T+0]*y,I=l[3*T+1],C=l[3*T+0]*L;u.push(A,I,C)}}for(let m=0;m<a;m++)for(let v=0;v<e.length-1;v++){let y=v+m*e.length,L=y,T=y+e.length,A=y+e.length+1,I=y+1;s.push(L,T,I),s.push(A,I,T)}this.setIndex(s),this.setAttribute("position",new kt(r,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var bs=class t extends ja{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,h=e/o,d=a/l,p=[],x=[],_=[],g=[];for(let c=0;c<f;c++){let m=c*d-r;for(let v=0;v<u;v++){let y=v*h-s;x.push(y,-m,0),_.push(0,0,1),g.push(v/o),g.push(1-c/l)}}for(let c=0;c<l;c++)for(let m=0;m<o;m++){let v=m+u*c,y=m+u*(c+1),L=m+1+u*(c+1),T=m+1+u*c;p.push(v,y,T),p.push(y,L,T)}this.setIndex(p),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Uu=class t extends ja{constructor(e=1,a=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],l=[],u=[],f=new B,h=new B,d=new B;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){let _=x/i*s,g=p/n*Math.PI*2;h.x=(e+a*Math.cos(g))*Math.cos(_),h.y=(e+a*Math.cos(g))*Math.sin(_),h.z=a*Math.sin(g),o.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),u.push(x/i),u.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){let _=(i+1)*p+x-1,g=(i+1)*(p-1)+x-1,c=(i+1)*(p-1)+x,m=(i+1)*p+x;r.push(_,g,m),r.push(g,c,m)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pu=class extends Ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ix,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vd=class extends Ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends Ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function id(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function jA(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ur=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_d=class extends ur{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ox,endingEnd:ox}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case lx:s=e,o=2*a-n;break;case ux:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lx:r=e,l=2*n-a;break;case ux:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-a)/(i-a),_=x*x,g=_*x,c=-d*g+2*d*_-d*x,m=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,v=(-1-p)*g+(1.5+p)*_+.5*x,y=p*g-p*_;for(let L=0;L!==o;++L)s[L]=c*r[f+L]+m*r[u+L]+v*r[l+L]+y*r[h+L];return s}},Sd=class extends ur{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),h=1-f;for(let d=0;d!==o;++d)s[d]=r[u+d]*h+r[l+d]*f;return s}},Md=class extends ur{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=id(a,this.TimeBufferType),this.values=id(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:id(e.times,Array),values:id(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _d(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case vu:a=this.InterpolantFactoryMethodDiscrete;break;case cd:a=this.InterpolantFactoryMethodLinear;break;case sd:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vu;case this.InterpolantFactoryMethodLinear:return cd;case this.InterpolantFactoryMethodSmooth:return sd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&jA(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sd,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let _=a[h+x];if(_!==a[d+x]||_!==a[p+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let p=0;p!==n;++p)a[d+p]=a[h+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};$a.prototype.ValueTypeName="";$a.prototype.TimeBufferType=Float32Array;$a.prototype.ValueBufferType=Float32Array;$a.prototype.DefaultInterpolation=cd;var Cs=class extends $a{constructor(e,a,n){super(e,a,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=vu;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends $a{constructor(e,a,n,i){super(e,a,n,i)}};bd.prototype.ValueTypeName="color";var Cd=class extends $a{constructor(e,a,n,i){super(e,a,n,i)}};Cd.prototype.ValueTypeName="number";var Td=class extends ur{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)Li.slerpFlat(s,0,r,u-o,r,u,l);return s}},Ou=class extends $a{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}};Ou.prototype.ValueTypeName="quaternion";Ou.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends $a{constructor(e,a,n){super(e,a,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=vu;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ld=class extends $a{constructor(e,a,n,i){super(e,a,n,i)}};Ld.prototype.ValueTypeName="vector";var Ad=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return u.push(f,h),this},this.removeHandler=function(f){let h=u.indexOf(f);return h!==-1&&u.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=u.length;h<d;h+=2){let p=u[h],x=u[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},X1=new Ad,wd=class{constructor(e){this.manager=e!==void 0?e:X1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nu=class extends pa{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}},Bu=class extends Nu{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}},rx=new zt,jM=new B,$M=new B,dx=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;jM.setFromMatrixPosition(e.matrixWorld),a.position.copy(jM),$M.setFromMatrixPosition(e.target.matrixWorld),a.lookAt($M),a.updateMatrixWorld(),rx.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rx,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rx)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var cr=class extends Lu{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},hx=class extends dx{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fu=class extends Nu{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pa.DEFAULT_UP),this.updateMatrix(),this.target=new pa,this.shadow=new hx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ed=class extends Ua{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ox="\\[\\]\\.:\\/",$A=new RegExp("["+Ox+"]","g"),Nx="[^"+Ox+"]",ew="[^"+Ox.replace("\\.","")+"]",tw=/((?:WC+[\/:])*)/.source.replace("WC",Nx),aw=/(WCOD+)?/.source.replace("WCOD",ew),nw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nx),iw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nx),sw=new RegExp("^"+tw+aw+nw+iw+"$"),rw=["material","materials","bones","map"],px=class{constructor(e,a,n){let i=n||wt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},wt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($A,"")}static parseTrackName(e){let a=sw.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);rw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=px;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y3=new Float32Array(1);function Bx(t,e,a,n){let i=ow(n);switch(a){case Lx:return t*e;case wx:return t*e/i.components*i.byteLength;case Gd:return t*e/i.components*i.byteLength;case Ex:return t*e*2/i.components*i.byteLength;case qd:return t*e*2/i.components*i.byteLength;case Ax:return t*e*3/i.components*i.byteLength;case gn:return t*e*4/i.components*i.byteLength;case Xd:return t*e*4/i.components*i.byteLength;case Hu:case Vu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Gu:case qu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yd:case Kd:return Math.max(t,16)*Math.max(e,8)/4;case Wd:case Zd:return Math.max(t,8)*Math.max(e,8)/2;case Jd:case Qd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case jd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case $d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case hh:case ph:case mh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case gh:case xh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case vh:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function ow(t){switch(t){case Dn:case Mx:return{byteLength:1,components:1};case zo:case bx:case ko:return{byteLength:2,components:1};case Hd:case Vd:return{byteLength:2,components:4};case As:case kd:case $n:return{byteLength:4,components:1};case Cx:case Tx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mb(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function uw(t){let e=new WeakMap;function a(o,l){let u=o.array,f=o.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let f=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,f);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let _=h[p];t.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var cw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fw=`#ifdef USE_ALPHAHASH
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
#endif`,dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gw=`#ifdef USE_AOMAP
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
#endif`,xw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vw=`#ifdef USE_BATCHING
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
#endif`,yw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_w=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bw=`#ifdef USE_IRIDESCENCE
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
#endif`,Cw=`#ifdef USE_BUMPMAP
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
#endif`,Tw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Aw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ew=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uw=`#define PI 3.141592653589793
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
} // validated`,Pw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ow=`vec3 transformedNormal = objectNormal;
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
#endif`,Nw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vw=`#ifdef USE_ENVMAP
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
#endif`,Gw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qw=`#ifdef USE_ENVMAP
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
#endif`,Xw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ww=`#ifdef USE_ENVMAP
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
#endif`,Yw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qw=`#ifdef USE_GRADIENTMAP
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
}`,jw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$w=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tE=`uniform bool receiveShadow;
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
#endif`,aE=`#ifdef USE_ENVMAP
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
#endif`,nE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oE=`PhysicalMaterial material;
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
#endif`,lE=`struct PhysicalMaterial {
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
}`,uE=`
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
#endif`,cE=`#if defined( RE_IndirectDiffuse )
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
#endif`,fE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yE=`#if defined( USE_POINTS_UV )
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
#endif`,_E=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ME=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TE=`#ifdef USE_MORPHTARGETS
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
#endif`,LE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DE=`#ifdef USE_NORMALMAP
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
#endif`,UE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,WE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZE=`float getShadowMask() {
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
}`,KE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JE=`#ifdef USE_SKINNING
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
#endif`,QE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jE=`#ifdef USE_SKINNING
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
#endif`,$E=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aI=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nI=`#ifdef USE_TRANSMISSION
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
#endif`,iI=`#ifdef USE_TRANSMISSION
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
#endif`,sI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cI=`uniform sampler2D t2D;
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
}`,fI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dI=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mI=`#include <common>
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
}`,gI=`#if DEPTH_PACKING == 3200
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
}`,xI=`#define DISTANCE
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
}`,vI=`#define DISTANCE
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
}`,yI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_I=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SI=`uniform float scale;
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
}`,MI=`uniform vec3 diffuse;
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
}`,bI=`#include <common>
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
}`,CI=`uniform vec3 diffuse;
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
}`,TI=`#define LAMBERT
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
}`,LI=`#define LAMBERT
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
}`,AI=`#define MATCAP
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
}`,wI=`#define MATCAP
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
}`,EI=`#define NORMAL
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
}`,II=`#define NORMAL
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
}`,RI=`#define PHONG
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
}`,DI=`#define PHONG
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
}`,UI=`#define STANDARD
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
}`,PI=`#define STANDARD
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
}`,OI=`#define TOON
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
}`,NI=`#define TOON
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
}`,BI=`uniform float size;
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
}`,FI=`uniform vec3 diffuse;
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
}`,zI=`#include <common>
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
}`,kI=`uniform vec3 color;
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
}`,HI=`uniform float rotation;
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
}`,VI=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:cw,alphahash_pars_fragment:fw,alphamap_fragment:dw,alphamap_pars_fragment:hw,alphatest_fragment:pw,alphatest_pars_fragment:mw,aomap_fragment:gw,aomap_pars_fragment:xw,batching_pars_vertex:vw,batching_vertex:yw,begin_vertex:_w,beginnormal_vertex:Sw,bsdfs:Mw,iridescence_fragment:bw,bumpmap_pars_fragment:Cw,clipping_planes_fragment:Tw,clipping_planes_pars_fragment:Lw,clipping_planes_pars_vertex:Aw,clipping_planes_vertex:ww,color_fragment:Ew,color_pars_fragment:Iw,color_pars_vertex:Rw,color_vertex:Dw,common:Uw,cube_uv_reflection_fragment:Pw,defaultnormal_vertex:Ow,displacementmap_pars_vertex:Nw,displacementmap_vertex:Bw,emissivemap_fragment:Fw,emissivemap_pars_fragment:zw,colorspace_fragment:kw,colorspace_pars_fragment:Hw,envmap_fragment:Vw,envmap_common_pars_fragment:Gw,envmap_pars_fragment:qw,envmap_pars_vertex:Xw,envmap_physical_pars_fragment:aE,envmap_vertex:Ww,fog_vertex:Yw,fog_pars_vertex:Zw,fog_fragment:Kw,fog_pars_fragment:Jw,gradientmap_pars_fragment:Qw,lightmap_pars_fragment:jw,lights_lambert_fragment:$w,lights_lambert_pars_fragment:eE,lights_pars_begin:tE,lights_toon_fragment:nE,lights_toon_pars_fragment:iE,lights_phong_fragment:sE,lights_phong_pars_fragment:rE,lights_physical_fragment:oE,lights_physical_pars_fragment:lE,lights_fragment_begin:uE,lights_fragment_maps:cE,lights_fragment_end:fE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:hE,logdepthbuf_pars_vertex:pE,logdepthbuf_vertex:mE,map_fragment:gE,map_pars_fragment:xE,map_particle_fragment:vE,map_particle_pars_fragment:yE,metalnessmap_fragment:_E,metalnessmap_pars_fragment:SE,morphinstance_vertex:ME,morphcolor_vertex:bE,morphnormal_vertex:CE,morphtarget_pars_vertex:TE,morphtarget_vertex:LE,normal_fragment_begin:AE,normal_fragment_maps:wE,normal_pars_fragment:EE,normal_pars_vertex:IE,normal_vertex:RE,normalmap_pars_fragment:DE,clearcoat_normal_fragment_begin:UE,clearcoat_normal_fragment_maps:PE,clearcoat_pars_fragment:OE,iridescence_pars_fragment:NE,opaque_fragment:BE,packing:FE,premultiplied_alpha_fragment:zE,project_vertex:kE,dithering_fragment:HE,dithering_pars_fragment:VE,roughnessmap_fragment:GE,roughnessmap_pars_fragment:qE,shadowmap_pars_fragment:XE,shadowmap_pars_vertex:WE,shadowmap_vertex:YE,shadowmask_pars_fragment:ZE,skinbase_vertex:KE,skinning_pars_vertex:JE,skinning_vertex:QE,skinnormal_vertex:jE,specularmap_fragment:$E,specularmap_pars_fragment:eI,tonemapping_fragment:tI,tonemapping_pars_fragment:aI,transmission_fragment:nI,transmission_pars_fragment:iI,uv_pars_fragment:sI,uv_pars_vertex:rI,uv_vertex:oI,worldpos_vertex:lI,background_vert:uI,background_frag:cI,backgroundCube_vert:fI,backgroundCube_frag:dI,cube_vert:hI,cube_frag:pI,depth_vert:mI,depth_frag:gI,distanceRGBA_vert:xI,distanceRGBA_frag:vI,equirect_vert:yI,equirect_frag:_I,linedashed_vert:SI,linedashed_frag:MI,meshbasic_vert:bI,meshbasic_frag:CI,meshlambert_vert:TI,meshlambert_frag:LI,meshmatcap_vert:AI,meshmatcap_frag:wI,meshnormal_vert:EI,meshnormal_frag:II,meshphong_vert:RI,meshphong_frag:DI,meshphysical_vert:UI,meshphysical_frag:PI,meshtoon_vert:OI,meshtoon_frag:NI,points_vert:BI,points_frag:FI,shadow_vert:zI,shadow_frag:kI,sprite_vert:HI,sprite_frag:VI},fe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ei={basic:{uniforms:ma([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:ma([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:ma([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:ma([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:ma([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:ma([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:ma([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:ma([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:ma([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:ma([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:ma([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:ma([fe.common,fe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:ma([fe.lights,fe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ei.physical={uniforms:ma([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var _h={r:0,b:0,g:0},pr=new In,GI=new zt;function qI(t,e,a,n,i,s,r){let o=new et(0),l=s===!0?0:1,u,f,h=null,d=0,p=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?a:e).get(y)),y}function _(v){let y=!1,L=x(v);L===null?c(o,l):L&&L.isColor&&(c(L,1),y=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(v,y){let L=x(y);L&&(L.isCubeTexture||L.mapping===zu)?(f===void 0&&(f=new Oa(new Qn(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:hr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),pr.copy(y.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(GI.makeRotationFromEuler(pr)),f.material.toneMapped=nt.getTransfer(L.colorSpace)!==mt,(h!==L||d!==L.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,h=L,d=L.version,p=t.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new Oa(new bs(2,2),new Rn({name:"BackgroundMaterial",uniforms:hr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=nt.getTransfer(L.colorSpace)!==mt,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,p=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function c(v,y){v.getRGB(_h,Px(t)),n.buffers.color.setClear(_h.r,_h.g,_h.b,y,r)}function m(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,c(o,l)},render:_,addToRenderList:g,dispose:m}}function XI(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(M,R,D,z,G){let K=!1,q=h(z,D,R);s!==q&&(s=q,u(s.object)),K=p(M,z,D,G),K&&x(M,z,D,G),G!==null&&e.update(G,t.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,y(M,R,D,z),G!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function f(M){return t.deleteVertexArray(M)}function h(M,R,D){let z=D.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let K=G[R.id];K===void 0&&(K={},G[R.id]=K);let q=K[z];return q===void 0&&(q=d(l()),K[z]=q),q}function d(M){let R=[],D=[],z=[];for(let G=0;G<a;G++)R[G]=0,D[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,R,D,z){let G=s.attributes,K=R.attributes,q=0,ee=D.getAttributes();for(let V in ee)if(ee[V].location>=0){let de=G[V],Se=K[V];if(Se===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),de===void 0||de.attribute!==Se||Se&&de.data!==Se.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function x(M,R,D,z){let G={},K=R.attributes,q=0,ee=D.getAttributes();for(let V in ee)if(ee[V].location>=0){let de=K[V];de===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));let Se={};Se.attribute=de,de&&de.data&&(Se.data=de.data),G[V]=Se,q++}s.attributes=G,s.attributesNum=q,s.index=z}function _(){let M=s.newAttributes;for(let R=0,D=M.length;R<D;R++)M[R]=0}function g(M){c(M,0)}function c(M,R){let D=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;D[M]=1,z[M]===0&&(t.enableVertexAttribArray(M),z[M]=1),G[M]!==R&&(t.vertexAttribDivisor(M,R),G[M]=R)}function m(){let M=s.newAttributes,R=s.enabledAttributes;for(let D=0,z=R.length;D<z;D++)R[D]!==M[D]&&(t.disableVertexAttribArray(D),R[D]=0)}function v(M,R,D,z,G,K,q){q===!0?t.vertexAttribIPointer(M,R,D,G,K):t.vertexAttribPointer(M,R,D,z,G,K)}function y(M,R,D,z){_();let G=z.attributes,K=D.getAttributes(),q=R.defaultAttributeValues;for(let ee in K){let V=K[ee];if(V.location>=0){let le=G[ee];if(le===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let de=le.normalized,Se=le.itemSize,ze=e.get(le);if(ze===void 0)continue;let lt=ze.buffer,vt=ze.type,tt=ze.bytesPerElement,J=vt===t.INT||vt===t.UNSIGNED_INT||le.gpuType===kd;if(le.isInterleavedBufferAttribute){let j=le.data,ve=j.stride,Ne=le.offset;if(j.isInstancedInterleavedBuffer){for(let Te=0;Te<V.locationSize;Te++)c(V.location+Te,j.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Te=0;Te<V.locationSize;Te++)g(V.location+Te);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Te=0;Te<V.locationSize;Te++)v(V.location+Te,Se/V.locationSize,vt,de,ve*tt,(Ne+Se/V.locationSize*Te)*tt,J)}else{if(le.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)c(V.location+j,le.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let j=0;j<V.locationSize;j++)g(V.location+j);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let j=0;j<V.locationSize;j++)v(V.location+j,Se/V.locationSize,vt,de,Se*tt,Se/V.locationSize*j*tt,J)}}else if(q!==void 0){let de=q[ee];if(de!==void 0)switch(de.length){case 2:t.vertexAttrib2fv(V.location,de);break;case 3:t.vertexAttrib3fv(V.location,de);break;case 4:t.vertexAttrib4fv(V.location,de);break;default:t.vertexAttrib1fv(V.location,de)}}}}m()}function L(){I();for(let M in n){let R=n[M];for(let D in R){let z=R[D];for(let G in z)f(z[G].object),delete z[G];delete R[D]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let D in R){let z=R[D];for(let G in z)f(z[G].object),delete z[G];delete R[D]}delete n[M.id]}function A(M){for(let R in n){let D=n[R];if(D[M.id]===void 0)continue;let z=D[M.id];for(let G in z)f(z[G].object),delete z[G];delete D[M.id]}}function I(){C(),r=!0,s!==i&&(s=i,u(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:m}}function WI(t,e,a){let n;function i(u){n=u}function s(u,f){t.drawArrays(n,u,f),a.update(f,n,1)}function r(u,f,h){h!==0&&(t.drawArraysInstanced(n,u,f,h),a.update(f,n,h))}function o(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=f[x];a.update(p,n,1)}function l(u,f,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u.length;x++)r(u[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,f,0,d,0,h);let x=0;for(let _=0;_<h;_++)x+=f[_]*d[_];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function YI(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==gn&&n.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!I)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let h=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,T=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:c,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:L,maxSamples:T}}function ZI(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Kn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){a=f(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,c=t.get(h);if(!i||x===null||x.length===0||s&&!g)s?f(null):u();else{let m=s?0:n,v=m*4,y=c.clippingState||null;l.value=y,y=f(x,d,v,p);for(let L=0;L!==v;++L)y[L]=a[L];c.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,d,p,x){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let c=p+_*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<c)&&(g=new Float32Array(c));for(let v=0,y=p;v!==_;++v,y+=4)r.copy(h[v]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function KI(t){let e=new WeakMap;function a(r,o){return o===Bd?r.mapping=fr:o===Fd&&(r.mapping=dr),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Bd||o===Fd)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new xd(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var qo=4,W1=[.125,.215,.35,.446,.526,.582],xr=20,Fx=new cr,Y1=new et,zx=null,kx=0,Hx=0,Vx=!1,gr=(1+Math.sqrt(5))/2,Go=1/gr,Z1=[new B(-gr,Go,0),new B(gr,Go,0),new B(-Go,0,gr),new B(Go,0,gr),new B(0,gr,-Go),new B(0,gr,Go),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],JI=new B,bh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=JI}=s;zx=this._renderer.getRenderTarget(),kx=this._renderer.getActiveCubeFace(),Hx=this._renderer.getActiveMipmapLevel(),Vx=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zx,kx,Hx),this._renderer.xr.enabled=Vx,e.scissorTest=!1,Sh(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zx=this._renderer.getRenderTarget(),kx=this._renderer.getActiveCubeFace(),Hx=this._renderer.getActiveMipmapLevel(),Vx=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:ko,format:gn,colorSpace:lr,depthBuffer:!1},i=K1(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K1(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=QI(s)),this._blurMaterial=jI(s,e,a)}return i}_compileMaterial(e){let a=new Oa(this._lodPlanes[0],e);this._renderer.compile(a,Fx)}_sceneToCubeUV(e,a,n,i,s){let l=new Ua(90,1,a,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Y1),h.toneMapping=wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new Ms({name:"PMREM.Background",side:ba,depthWrite:!1,depthTest:!1}),g=new Oa(new Qn,_),c=!1,m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,c=!0):(_.color.copy(Y1),c=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[v],s.y,s.z)):y===1?(l.up.set(0,0,u[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[v],s.z)):(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[v]));let L=this._cubeSize;Sh(i,y*L,v>2?L:0,L,L),h.setRenderTarget(i),c&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=m}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===fr||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J1());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Oa(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Sh(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,Fx)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Z1[(i-s-1)%Z1.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Oa(this._lodPlanes[i],u),d=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*xr-1),_=s/x,g=isFinite(s)?1+Math.floor(f*_):xr;g>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);let c=[],m=0;for(let A=0;A<xr;++A){let I=A/_,C=Math.exp(-I*I/2);c.push(C),A===0?m+=C:A<g&&(m+=2*C)}for(let A=0;A<c.length;A++)c[A]=c[A]/m;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=c,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let y=this._sizeLods[i],L=3*y*(i>v-qo?i-v+qo:0),T=4*(this._cubeSize-y);Sh(a,L,T,3*y,2*y),l.setRenderTarget(a),l.render(h,Fx)}};function QI(t){let e=[],a=[],n=[],i=t,s=t-qo+1+W1.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-qo?l=W1[r-t+qo-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),f=-u,h=1+u,d=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,x=6,_=3,g=2,c=1,m=new Float32Array(_*x*p),v=new Float32Array(g*x*p),y=new Float32Array(c*x*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,I=T>2?0:-1,C=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];m.set(C,_*x*T),v.set(d,g*x*T);let M=[T,T,T,T,T,T];y.set(M,c*x*T)}let L=new ja;L.setAttribute("position",new Qa(m,_)),L.setAttribute("uv",new Qa(v,g)),L.setAttribute("faceIndex",new Qa(y,c)),e.push(L),i>qo&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function K1(t,e,a){let n=new Jn(t,e,a);return n.texture.mapping=zu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sh(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function jI(t,e,a){let n=new Float32Array(xr),i=new B(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jx(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function J1(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jx(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Q1(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function jx(){return`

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
	`}function $I(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Bd||l===Fd,f=l===fr||l===dr;if(u||f){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return a===null&&(a=new bh(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||f&&p&&i(p)?(a===null&&(a=new bh(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function e2(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Uo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function t2(t,e,a,n){let i={},s=new WeakMap;function r(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete i[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,a.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function u(h){let d=[],p=h.index,x=h.attributes.position,_=0;if(p!==null){let m=p.array;_=p.version;for(let v=0,y=m.length;v<y;v+=3){let L=m[v+0],T=m[v+1],A=m[v+2];d.push(L,T,T,A,A,L)}}else if(x!==void 0){let m=x.array;_=x.version;for(let v=0,y=m.length/3-1;v<y;v+=3){let L=v+0,T=v+1,A=v+2;d.push(L,T,T,A,A,L)}}else return;let g=new(Ux(d)?Tu:Cu)(d,1);g.version=_;let c=s.get(h);c&&e.remove(c),s.set(h,g)}function f(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function a2(t,e,a){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,p){t.drawElements(n,p,s,d*r),a.update(p,n,1)}function u(d,p,x){x!==0&&(t.drawElementsInstanced(n,p,s,d*r,x),a.update(p,n,x))}function f(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let g=0;for(let c=0;c<x;c++)g+=p[c];a.update(g,n,1)}function h(d,p,x,_){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let c=0;c<d.length;c++)u(d[c]/r,p[c],_[c]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,_,0,x);let c=0;for(let m=0;m<x;m++)c+=p[m]*_[m];a.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function n2(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function i2(t,e,a){let n=new WeakMap,i=new Pt;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*L*4*h),A=new Mu(T,y,L,h);A.type=$n,A.needsUpdate=!0;let I=v*4;for(let M=0;M<h;M++){let R=g[M],D=c[M],z=m[M],G=y*L*4*M;for(let K=0;K<R.count;K++){let q=K*I;p===!0&&(i.fromBufferAttribute(R,K),T[G+q+0]=i.x,T[G+q+1]=i.y,T[G+q+2]=i.z,T[G+q+3]=0),x===!0&&(i.fromBufferAttribute(D,K),T[G+q+4]=i.x,T[G+q+5]=i.y,T[G+q+6]=i.z,T[G+q+7]=0),_===!0&&(i.fromBufferAttribute(z,K),T[G+q+8]=i.x,T[G+q+9]=i.y,T[G+q+10]=i.z,T[G+q+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new Ye(y,L)},n.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function s2(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,f=l.geometry,h=e.get(l,f);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return h}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}var gb=new Pa,j1=new Eu(1,1),xb=new Mu,vb=new pd,yb=new Au,$1=[],eb=[],tb=new Float32Array(16),ab=new Float32Array(9),nb=new Float32Array(4);function Wo(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=$1[i];if(s===void 0&&(s=new Float32Array(i),$1[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function Zt(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function Kt(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Th(t,e){let a=eb[e];a===void 0&&(a=new Int32Array(e),eb[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function r2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function o2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Zt(a,e))return;t.uniform2fv(this.addr,e),Kt(a,e)}}function l2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(Zt(a,e))return;t.uniform3fv(this.addr,e),Kt(a,e)}}function u2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Zt(a,e))return;t.uniform4fv(this.addr,e),Kt(a,e)}}function c2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Zt(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),Kt(a,e)}else{if(Zt(a,n))return;nb.set(n),t.uniformMatrix2fv(this.addr,!1,nb),Kt(a,n)}}function f2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Zt(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),Kt(a,e)}else{if(Zt(a,n))return;ab.set(n),t.uniformMatrix3fv(this.addr,!1,ab),Kt(a,n)}}function d2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Zt(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),Kt(a,e)}else{if(Zt(a,n))return;tb.set(n),t.uniformMatrix4fv(this.addr,!1,tb),Kt(a,n)}}function h2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function p2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Zt(a,e))return;t.uniform2iv(this.addr,e),Kt(a,e)}}function m2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Zt(a,e))return;t.uniform3iv(this.addr,e),Kt(a,e)}}function g2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Zt(a,e))return;t.uniform4iv(this.addr,e),Kt(a,e)}}function x2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function v2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Zt(a,e))return;t.uniform2uiv(this.addr,e),Kt(a,e)}}function y2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Zt(a,e))return;t.uniform3uiv(this.addr,e),Kt(a,e)}}function _2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Zt(a,e))return;t.uniform4uiv(this.addr,e),Kt(a,e)}}function S2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(j1.compareFunction=Rx,s=j1):s=gb,a.setTexture2D(e||s,i)}function M2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||vb,i)}function b2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||yb,i)}function C2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||xb,i)}function T2(t){switch(t){case 5126:return r2;case 35664:return o2;case 35665:return l2;case 35666:return u2;case 35674:return c2;case 35675:return f2;case 35676:return d2;case 5124:case 35670:return h2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return x2;case 36294:return v2;case 36295:return y2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return C2}}function L2(t,e){t.uniform1fv(this.addr,e)}function A2(t,e){let a=Wo(e,this.size,2);t.uniform2fv(this.addr,a)}function w2(t,e){let a=Wo(e,this.size,3);t.uniform3fv(this.addr,a)}function E2(t,e){let a=Wo(e,this.size,4);t.uniform4fv(this.addr,a)}function I2(t,e){let a=Wo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function R2(t,e){let a=Wo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function D2(t,e){let a=Wo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function U2(t,e){t.uniform1iv(this.addr,e)}function P2(t,e){t.uniform2iv(this.addr,e)}function O2(t,e){t.uniform3iv(this.addr,e)}function N2(t,e){t.uniform4iv(this.addr,e)}function B2(t,e){t.uniform1uiv(this.addr,e)}function F2(t,e){t.uniform2uiv(this.addr,e)}function z2(t,e){t.uniform3uiv(this.addr,e)}function k2(t,e){t.uniform4uiv(this.addr,e)}function H2(t,e,a){let n=this.cache,i=e.length,s=Th(a,i);Zt(n,s)||(t.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||gb,s[r])}function V2(t,e,a){let n=this.cache,i=e.length,s=Th(a,i);Zt(n,s)||(t.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||vb,s[r])}function G2(t,e,a){let n=this.cache,i=e.length,s=Th(a,i);Zt(n,s)||(t.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||yb,s[r])}function q2(t,e,a){let n=this.cache,i=e.length,s=Th(a,i);Zt(n,s)||(t.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||xb,s[r])}function X2(t){switch(t){case 5126:return L2;case 35664:return A2;case 35665:return w2;case 35666:return E2;case 35674:return I2;case 35675:return R2;case 35676:return D2;case 5124:case 35670:return U2;case 35667:case 35671:return P2;case 35668:case 35672:return O2;case 35669:case 35673:return N2;case 5125:return B2;case 36294:return F2;case 36295:return z2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return q2}}var qx=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=T2(a.type)}},Xx=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=X2(a.type)}},Wx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Gx=/(\w+)(\])?(\[|\.)?/g;function ib(t,e){t.seq.push(e),t.map[e.id]=e}function W2(t,e,a){let n=t.name,i=n.length;for(Gx.lastIndex=0;;){let s=Gx.exec(n),r=Gx.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){ib(a,u===void 0?new qx(o,t,e):new Xx(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new Wx(o),ib(a,h)),a=h}}}var Xo=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);W2(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function sb(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var Y2=37297,Z2=0;function K2(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var rb=new Ge;function J2(t){nt._getMatrix(rb,nt.workingColorSpace,t);let e=`mat3( ${rb.elements.map(a=>a.toFixed(4))} )`;switch(nt.getTransfer(t)){case yu:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ob(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+K2(t.getShaderSource(e),o)}else return s}function Q2(t,e){let a=J2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function j2(t,e){let a;switch(e){case b1:a="Linear";break;case C1:a="Reinhard";break;case T1:a="Cineon";break;case L1:a="ACESFilmic";break;case w1:a="AgX";break;case E1:a="Neutral";break;case A1:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Mh=new B;function $2(){nt.getLuminanceCoefficients(Mh);let t=Mh.x.toFixed(4),e=Mh.y.toFixed(4),a=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wu).join(`
`)}function tR(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function aR(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Wu(t){return t!==""}function lb(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ub(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yx(t){return t.replace(nR,sR)}var iR=new Map;function sR(t,e){let a=Xe[e];if(a===void 0){let n=iR.get(e);if(n!==void 0)a=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yx(a)}var rR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cb(t){return t.replace(rR,oR)}function oR(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fb(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lR(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===gx?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===a1?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function uR(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case zu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cR(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function fR(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case _x:e="ENVMAP_BLENDING_MULTIPLY";break;case S1:e="ENVMAP_BLENDING_MIX";break;case M1:e="ENVMAP_BLENDING_ADD";break}return e}function dR(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function hR(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=lR(a),u=uR(a),f=cR(a),h=fR(a),d=dR(a),p=eR(a),x=tR(s),_=i.createProgram(),g,c,m=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Wu).join(`
`),g.length>0&&(g+=`
`),c=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Wu).join(`
`),c.length>0&&(c+=`
`)):(g=[fb(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wu).join(`
`),c=[fb(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==wi?"#define TONE_MAPPING":"",a.toneMapping!==wi?Xe.tonemapping_pars_fragment:"",a.toneMapping!==wi?j2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Q2("linearToOutputTexel",a.outputColorSpace),$2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Wu).join(`
`)),r=Yx(r),r=lb(r,a),r=ub(r,a),o=Yx(o),o=lb(o,a),o=ub(o,a),r=cb(r),o=cb(o),a.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,c=["#define varying in",a.glslVersion===Dx?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Dx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let v=m+g+r,y=m+c+o,L=sb(i,i.VERTEX_SHADER,v),T=sb(i,i.FRAGMENT_SHADER,y);i.attachShader(_,L),i.attachShader(_,T),a.index0AttributeName!==void 0?i.bindAttribLocation(_,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(t.debug.checkShaderErrors){let D=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(L)||"",G=i.getShaderInfoLog(T)||"",K=D.trim(),q=z.trim(),ee=G.trim(),V=!0,le=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,_,L,T);else{let de=ob(i,L,"vertex"),Se=ob(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+K+`
`+de+`
`+Se)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||ee==="")&&(le=!1);le&&(R.diagnostics={runnable:V,programLog:K,vertexShader:{log:q,prefix:g},fragmentShader:{log:ee,prefix:c}})}i.deleteShader(L),i.deleteShader(T),I=new Xo(i,_),C=aR(i,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let M=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Y2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=Z2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}var pR=0,Zx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new Kx(e),a.set(e,n)),n}},Kx=class{constructor(e){this.id=pR++,this.code=e,this.usedTimes=0}};function mR(t,e,a,n,i,s,r){let o=new bu,l=new Zx,u=new Set,f=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(C){return u.add(C),C===0?"uv":`uv${C}`}function g(C,M,R,D,z){let G=D.fog,K=z.geometry,q=C.isMeshStandardMaterial?D.environment:null,ee=(C.isMeshStandardMaterial?a:e).get(C.envMap||q),V=ee&&ee.mapping===zu?ee.image.height:null,le=x[C.type];C.precision!==null&&(p=i.getMaxPrecision(C.precision),p!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",p,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=de!==void 0?de.length:0,ze=0;K.morphAttributes.position!==void 0&&(ze=1),K.morphAttributes.normal!==void 0&&(ze=2),K.morphAttributes.color!==void 0&&(ze=3);let lt,vt,tt,J;if(le){let ct=ei[le];lt=ct.vertexShader,vt=ct.fragmentShader}else lt=C.vertexShader,vt=C.fragmentShader,l.update(C),tt=l.getVertexShaderID(C),J=l.getFragmentShaderID(C);let j=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),Ne=z.isInstancedMesh===!0,Te=z.isBatchedMesh===!0,W=!!C.map,Ie=!!C.matcap,E=!!ee,be=!!C.aoMap,me=!!C.lightMap,ue=!!C.bumpMap,te=!!C.normalMap,Fe=!!C.displacementMap,ce=!!C.emissiveMap,ye=!!C.metalnessMap,at=!!C.roughnessMap,ut=C.anisotropy>0,w=C.clearcoat>0,S=C.dispersion>0,F=C.iridescence>0,Z=C.sheen>0,$=C.transmission>0,X=ut&&!!C.anisotropyMap,Ee=w&&!!C.clearcoatMap,re=w&&!!C.clearcoatNormalMap,Le=w&&!!C.clearcoatRoughnessMap,Ae=F&&!!C.iridescenceMap,ie=F&&!!C.iridescenceThicknessMap,ge=Z&&!!C.sheenColorMap,Pe=Z&&!!C.sheenRoughnessMap,we=!!C.specularMap,he=!!C.specularColorMap,qe=!!C.specularIntensityMap,U=$&&!!C.transmissionMap,se=$&&!!C.thicknessMap,oe=!!C.gradientMap,_e=!!C.alphaMap,ae=C.alphaTest>0,Q=!!C.alphaHash,Ce=!!C.extensions,He=wi;C.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(He=t.toneMapping);let Mt={shaderID:le,shaderType:C.type,shaderName:C.name,vertexShader:lt,fragmentShader:vt,defines:C.defines,customVertexShaderID:tt,customFragmentShaderID:J,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:p,batching:Te,batchingColor:Te&&z._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&z.instanceColor!==null,instancingMorph:Ne&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lr,alphaToCoverage:!!C.alphaToCoverage,map:W,matcap:Ie,envMap:E,envMapMode:E&&ee.mapping,envMapCubeUVHeight:V,aoMap:be,lightMap:me,bumpMap:ue,normalMap:te,displacementMap:d&&Fe,emissiveMap:ce,normalMapObjectSpace:te&&C.normalMapType===U1,normalMapTangentSpace:te&&C.normalMapType===Ix,metalnessMap:ye,roughnessMap:at,anisotropy:ut,anisotropyMap:X,clearcoat:w,clearcoatMap:Ee,clearcoatNormalMap:re,clearcoatRoughnessMap:Le,dispersion:S,iridescence:F,iridescenceMap:Ae,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:Pe,specularMap:we,specularColorMap:he,specularIntensityMap:qe,transmission:$,transmissionMap:U,thicknessMap:se,gradientMap:oe,opaque:C.transparent===!1&&C.blending===rr&&C.alphaToCoverage===!1,alphaMap:_e,alphaTest:ae,alphaHash:Q,combine:C.combine,mapUv:W&&_(C.map.channel),aoMapUv:be&&_(C.aoMap.channel),lightMapUv:me&&_(C.lightMap.channel),bumpMapUv:ue&&_(C.bumpMap.channel),normalMapUv:te&&_(C.normalMap.channel),displacementMapUv:Fe&&_(C.displacementMap.channel),emissiveMapUv:ce&&_(C.emissiveMap.channel),metalnessMapUv:ye&&_(C.metalnessMap.channel),roughnessMapUv:at&&_(C.roughnessMap.channel),anisotropyMapUv:X&&_(C.anisotropyMap.channel),clearcoatMapUv:Ee&&_(C.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&_(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(C.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(C.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(C.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(C.sheenRoughnessMap.channel),specularMapUv:we&&_(C.specularMap.channel),specularColorMapUv:he&&_(C.specularColorMap.channel),specularIntensityMapUv:qe&&_(C.specularIntensityMap.channel),transmissionMapUv:U&&_(C.transmissionMap.channel),thicknessMapUv:se&&_(C.thicknessMap.channel),alphaMapUv:_e&&_(C.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(te||ut),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(W||_e),fog:!!G,useFog:C.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:He,decodeVideoTexture:W&&C.map.isVideoTexture===!0&&nt.getTransfer(C.map.colorSpace)===mt,decodeVideoTextureEmissive:ce&&C.emissiveMap.isVideoTexture===!0&&nt.getTransfer(C.emissiveMap.colorSpace)===mt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===mn,flipSided:C.side===ba,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ce&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&C.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Mt.vertexUv1s=u.has(1),Mt.vertexUv2s=u.has(2),Mt.vertexUv3s=u.has(3),u.clear(),Mt}function c(C){let M=[];if(C.shaderID?M.push(C.shaderID):(M.push(C.customVertexShaderID),M.push(C.customFragmentShaderID)),C.defines!==void 0)for(let R in C.defines)M.push(R),M.push(C.defines[R]);return C.isRawShaderMaterial===!1&&(m(M,C),v(M,C),M.push(t.outputColorSpace)),M.push(C.customProgramCacheKey),M.join()}function m(C,M){C.push(M.precision),C.push(M.outputColorSpace),C.push(M.envMapMode),C.push(M.envMapCubeUVHeight),C.push(M.mapUv),C.push(M.alphaMapUv),C.push(M.lightMapUv),C.push(M.aoMapUv),C.push(M.bumpMapUv),C.push(M.normalMapUv),C.push(M.displacementMapUv),C.push(M.emissiveMapUv),C.push(M.metalnessMapUv),C.push(M.roughnessMapUv),C.push(M.anisotropyMapUv),C.push(M.clearcoatMapUv),C.push(M.clearcoatNormalMapUv),C.push(M.clearcoatRoughnessMapUv),C.push(M.iridescenceMapUv),C.push(M.iridescenceThicknessMapUv),C.push(M.sheenColorMapUv),C.push(M.sheenRoughnessMapUv),C.push(M.specularMapUv),C.push(M.specularColorMapUv),C.push(M.specularIntensityMapUv),C.push(M.transmissionMapUv),C.push(M.thicknessMapUv),C.push(M.combine),C.push(M.fogExp2),C.push(M.sizeAttenuation),C.push(M.morphTargetsCount),C.push(M.morphAttributeCount),C.push(M.numDirLights),C.push(M.numPointLights),C.push(M.numSpotLights),C.push(M.numSpotLightMaps),C.push(M.numHemiLights),C.push(M.numRectAreaLights),C.push(M.numDirLightShadows),C.push(M.numPointLightShadows),C.push(M.numSpotLightShadows),C.push(M.numSpotLightShadowsWithMaps),C.push(M.numLightProbes),C.push(M.shadowMapType),C.push(M.toneMapping),C.push(M.numClippingPlanes),C.push(M.numClipIntersection),C.push(M.depthPacking)}function v(C,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),C.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),C.push(o.mask)}function y(C){let M=x[C.type],R;if(M){let D=ei[M];R=q1.clone(D.uniforms)}else R=C.uniforms;return R}function L(C,M){let R;for(let D=0,z=f.length;D<z;D++){let G=f[D];if(G.cacheKey===M){R=G,++R.usedTimes;break}}return R===void 0&&(R=new hR(t,M,C,s),f.push(R)),R}function T(C){if(--C.usedTimes===0){let M=f.indexOf(C);f[M]=f[f.length-1],f.pop(),C.destroy()}}function A(C){l.remove(C)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:c,getUniforms:y,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:f,dispose:I}}function gR(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function xR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function db(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function hb(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(h,d,p,x,_,g){let c=t[e];return c===void 0?(c={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:g},t[e]=c):(c.id=h.id,c.object=h,c.geometry=d,c.material=p,c.groupOrder=x,c.renderOrder=h.renderOrder,c.z=_,c.group=g),e++,c}function o(h,d,p,x,_,g){let c=r(h,d,p,x,_,g);p.transmission>0?n.push(c):p.transparent===!0?i.push(c):a.push(c)}function l(h,d,p,x,_,g){let c=r(h,d,p,x,_,g);p.transmission>0?n.unshift(c):p.transparent===!0?i.unshift(c):a.unshift(c)}function u(h,d){a.length>1&&a.sort(h||xR),n.length>1&&n.sort(d||db),i.length>1&&i.sort(d||db)}function f(){for(let h=e,d=t.length;h<d;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:u}}function vR(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new hb,t.set(n,[r])):i>=s.length?(r=new hb,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function yR(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new B,color:new et};break;case"SpotLight":a={position:new B,direction:new B,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new B,color:new et,distance:0,decay:0};break;case"HemisphereLight":a={direction:new B,skyColor:new et,groundColor:new et};break;case"RectAreaLight":a={color:new et,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=a,a}}}function _R(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var SR=0;function MR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function bR(t){let e=new yR,a=_R(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new B);let i=new B,s=new zt,r=new zt;function o(u){let f=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,x=0,_=0,g=0,c=0,m=0,v=0,y=0,L=0,T=0,A=0;u.sort(MR);for(let C=0,M=u.length;C<M;C++){let R=u[C],D=R.color,z=R.intensity,G=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=D.r*z,h+=D.g*z,d+=D.b*z;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],z);A++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,V=a.get(R);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=R.shadow.matrix,m++}n.directional[p]=q,p++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(D).multiplyScalar(z),q.distance=G,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[_]=q;let ee=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,ee.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=ee.matrix,R.castShadow){let V=a.get(R);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=K,y++}_++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(D).multiplyScalar(z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=q,g++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let ee=R.shadow,V=a.get(R);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,V.shadowCameraNear=ee.camera.near,V.shadowCameraFar=ee.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=R.shadow.matrix,v++}n.point[x]=q,x++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(z),q.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[c]=q,c++}}g>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==c||I.numDirectionalShadows!==m||I.numPointShadows!==v||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=c,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=p,I.pointLength=x,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=c,I.numDirectionalShadows=m,I.numPointShadows=v,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=A,n.version=SR++)}function l(u,f){let h=0,d=0,p=0,x=0,_=0,g=f.matrixWorldInverse;for(let c=0,m=u.length;c<m;c++){let v=u[c];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(v.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function pb(t){let e=new bR(t),a=[],n=[];function i(f){u.camera=f,a.length=0,n.length=0}function s(f){a.push(f)}function r(f){n.push(f)}function o(){e.setup(a)}function l(f){e.setupView(a,f)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function CR(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new pb(t),e.set(i,[o])):s>=r.length?(o=new pb(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var TR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LR=`uniform sampler2D shadow_pass;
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
}`;function AR(t,e,a){let n=new Bo,i=new Ye,s=new Ye,r=new Pt,o=new vd({depthPacking:D1}),l=new yd,u={},f=a.maxTextureSize,h={[Ci]:ba,[ba]:Ci,[mn]:mn},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:TR,fragmentShader:LR}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ja;x.setAttribute("position",new Qa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Oa(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gx;let c=this.type;this.render=function(T,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let C=t.getRenderTarget(),M=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=c!==jn&&this.type===jn,G=c===jn&&this.type!==jn;for(let K=0,q=T.length;K<q;K++){let ee=T[K],V=ee.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let le=V.getFrameExtents();if(i.multiply(le),s.copy(V.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/le.x),i.x=s.x*le.x,V.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/le.y),i.y=s.y*le.y,V.mapSize.y=s.y)),V.map===null||z===!0||G===!0){let Se=this.type!==jn?{minFilter:pn,magFilter:pn}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(i.x,i.y,Se),V.map.texture.name=ee.name+".shadowMap",V.camera.updateProjectionMatrix()}t.setRenderTarget(V.map),t.clear();let de=V.getViewportCount();for(let Se=0;Se<de;Se++){let ze=V.getViewport(Se);r.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),D.viewport(r),V.updateMatrices(ee,Se),n=V.getFrustum(),y(A,I,V.camera,ee,this.type)}V.isPointLightShadow!==!0&&this.type===jn&&m(V,I),V.needsUpdate=!1}c=this.type,g.needsUpdate=!1,t.setRenderTarget(C,M,R)};function m(T,A){let I=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Jn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(A,null,I,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(A,null,I,p,_,null)}function v(T,A,I,C){let M=null,R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=M.uuid,z=A.uuid,G=u[D];G===void 0&&(G={},u[D]=G);let K=G[z];K===void 0&&(K=M.clone(),G[z]=K,A.addEventListener("dispose",L)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,C===jn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=t.properties.get(M);D.light=I}return M}function y(T,A,I,C,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let z=e.update(T),G=T.material;if(Array.isArray(G)){let K=z.groups;for(let q=0,ee=K.length;q<ee;q++){let V=K[q],le=G[V.materialIndex];if(le&&le.visible){let de=v(T,le,C,M);T.onBeforeShadow(t,T,A,I,z,de,V),t.renderBufferDirect(I,null,z,de,T,V),T.onAfterShadow(t,T,A,I,z,de,V)}}}else if(G.visible){let K=v(T,G,C,M);T.onBeforeShadow(t,T,A,I,z,K,null),t.renderBufferDirect(I,null,z,K,T,null),T.onAfterShadow(t,T,A,I,z,K,null)}}let D=T.children;for(let z=0,G=D.length;z<G;z++)y(D[z],A,I,C,M)}function L(T){T.target.removeEventListener("dispose",L);for(let I in u){let C=u[I],M=T.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}var wR={[Id]:Rd,[Dd]:Od,[Ud]:Nd,[or]:Pd,[Rd]:Id,[Od]:Dd,[Nd]:Ud,[Pd]:or};function ER(t,e){function a(){let U=!1,se=new Pt,oe=null,_e=new Pt(0,0,0,0);return{setMask:function(ae){oe!==ae&&!U&&(t.colorMask(ae,ae,ae,ae),oe=ae)},setLocked:function(ae){U=ae},setClear:function(ae,Q,Ce,He,Mt){Mt===!0&&(ae*=He,Q*=He,Ce*=He),se.set(ae,Q,Ce,He),_e.equals(se)===!1&&(t.clearColor(ae,Q,Ce,He),_e.copy(se))},reset:function(){U=!1,oe=null,_e.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,oe=null,_e=null,ae=null;return{setReversed:function(Q){if(se!==Q){let Ce=e.get("EXT_clip_control");Q?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),se=Q;let He=ae;ae=null,this.setClear(He)}},getReversed:function(){return se},setTest:function(Q){Q?j(t.DEPTH_TEST):ve(t.DEPTH_TEST)},setMask:function(Q){oe!==Q&&!U&&(t.depthMask(Q),oe=Q)},setFunc:function(Q){if(se&&(Q=wR[Q]),_e!==Q){switch(Q){case Id:t.depthFunc(t.NEVER);break;case Rd:t.depthFunc(t.ALWAYS);break;case Dd:t.depthFunc(t.LESS);break;case or:t.depthFunc(t.LEQUAL);break;case Ud:t.depthFunc(t.EQUAL);break;case Pd:t.depthFunc(t.GEQUAL);break;case Od:t.depthFunc(t.GREATER);break;case Nd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}_e=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ae!==Q&&(se&&(Q=1-Q),t.clearDepth(Q),ae=Q)},reset:function(){U=!1,oe=null,_e=null,ae=null,se=!1}}}function i(){let U=!1,se=null,oe=null,_e=null,ae=null,Q=null,Ce=null,He=null,Mt=null;return{setTest:function(ct){U||(ct?j(t.STENCIL_TEST):ve(t.STENCIL_TEST))},setMask:function(ct){se!==ct&&!U&&(t.stencilMask(ct),se=ct)},setFunc:function(ct,ti,Un){(oe!==ct||_e!==ti||ae!==Un)&&(t.stencilFunc(ct,ti,Un),oe=ct,_e=ti,ae=Un)},setOp:function(ct,ti,Un){(Q!==ct||Ce!==ti||He!==Un)&&(t.stencilOp(ct,ti,Un),Q=ct,Ce=ti,He=Un)},setLocked:function(ct){U=ct},setClear:function(ct){Mt!==ct&&(t.clearStencil(ct),Mt=ct)},reset:function(){U=!1,se=null,oe=null,_e=null,ae=null,Q=null,Ce=null,He=null,Mt=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,f={},h={},d=new WeakMap,p=[],x=null,_=!1,g=null,c=null,m=null,v=null,y=null,L=null,T=null,A=new et(0,0,0),I=0,C=!1,M=null,R=null,D=null,z=null,G=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=ee>=2);let le=null,de={},Se=t.getParameter(t.SCISSOR_BOX),ze=t.getParameter(t.VIEWPORT),lt=new Pt().fromArray(Se),vt=new Pt().fromArray(ze);function tt(U,se,oe,_e){let ae=new Uint8Array(4),Q=t.createTexture();t.bindTexture(U,Q),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ce=0;Ce<oe;Ce++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,_e,0,t.RGBA,t.UNSIGNED_BYTE,ae):t.texImage2D(se+Ce,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ae);return Q}let J={};J[t.TEXTURE_2D]=tt(t.TEXTURE_2D,t.TEXTURE_2D,1),J[t.TEXTURE_CUBE_MAP]=tt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[t.TEXTURE_2D_ARRAY]=tt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),J[t.TEXTURE_3D]=tt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),j(t.DEPTH_TEST),r.setFunc(or),ue(!1),te(mx),j(t.CULL_FACE),be(Ai);function j(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function ve(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function Ne(U,se){return h[U]!==se?(t.bindFramebuffer(U,se),h[U]=se,U===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=se),U===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=se),!0):!1}function Te(U,se){let oe=p,_e=!1;if(U){oe=d.get(se),oe===void 0&&(oe=[],d.set(se,oe));let ae=U.textures;if(oe.length!==ae.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,Ce=ae.length;Q<Ce;Q++)oe[Q]=t.COLOR_ATTACHMENT0+Q;oe.length=ae.length,_e=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,_e=!0);_e&&t.drawBuffers(oe)}function W(U){return x!==U?(t.useProgram(U),x=U,!0):!1}let Ie={[ys]:t.FUNC_ADD,[i1]:t.FUNC_SUBTRACT,[s1]:t.FUNC_REVERSE_SUBTRACT};Ie[r1]=t.MIN,Ie[o1]=t.MAX;let E={[l1]:t.ZERO,[u1]:t.ONE,[c1]:t.SRC_COLOR,[rd]:t.SRC_ALPHA,[g1]:t.SRC_ALPHA_SATURATE,[p1]:t.DST_COLOR,[d1]:t.DST_ALPHA,[f1]:t.ONE_MINUS_SRC_COLOR,[od]:t.ONE_MINUS_SRC_ALPHA,[m1]:t.ONE_MINUS_DST_COLOR,[h1]:t.ONE_MINUS_DST_ALPHA,[x1]:t.CONSTANT_COLOR,[v1]:t.ONE_MINUS_CONSTANT_COLOR,[y1]:t.CONSTANT_ALPHA,[_1]:t.ONE_MINUS_CONSTANT_ALPHA};function be(U,se,oe,_e,ae,Q,Ce,He,Mt,ct){if(U===Ai){_===!0&&(ve(t.BLEND),_=!1);return}if(_===!1&&(j(t.BLEND),_=!0),U!==n1){if(U!==g||ct!==C){if((c!==ys||y!==ys)&&(t.blendEquation(t.FUNC_ADD),c=ys,y=ys),ct)switch(U){case rr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xx:t.blendFunc(t.ONE,t.ONE);break;case vx:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case yx:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case rr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xx:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case vx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yx:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,v=null,L=null,T=null,A.set(0,0,0),I=0,g=U,C=ct}return}ae=ae||se,Q=Q||oe,Ce=Ce||_e,(se!==c||ae!==y)&&(t.blendEquationSeparate(Ie[se],Ie[ae]),c=se,y=ae),(oe!==m||_e!==v||Q!==L||Ce!==T)&&(t.blendFuncSeparate(E[oe],E[_e],E[Q],E[Ce]),m=oe,v=_e,L=Q,T=Ce),(He.equals(A)===!1||Mt!==I)&&(t.blendColor(He.r,He.g,He.b,Mt),A.copy(He),I=Mt),g=U,C=!1}function me(U,se){U.side===mn?ve(t.CULL_FACE):j(t.CULL_FACE);let oe=U.side===ba;se&&(oe=!oe),ue(oe),U.blending===rr&&U.transparent===!1?be(Ai):be(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);let _e=U.stencilWrite;o.setTest(_e),_e&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(t.SAMPLE_ALPHA_TO_COVERAGE):ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function ue(U){M!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),M=U)}function te(U){U!==e1?(j(t.CULL_FACE),U!==R&&(U===mx?t.cullFace(t.BACK):U===t1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ve(t.CULL_FACE),R=U}function Fe(U){U!==D&&(q&&t.lineWidth(U),D=U)}function ce(U,se,oe){U?(j(t.POLYGON_OFFSET_FILL),(z!==se||G!==oe)&&(t.polygonOffset(se,oe),z=se,G=oe)):ve(t.POLYGON_OFFSET_FILL)}function ye(U){U?j(t.SCISSOR_TEST):ve(t.SCISSOR_TEST)}function at(U){U===void 0&&(U=t.TEXTURE0+K-1),le!==U&&(t.activeTexture(U),le=U)}function ut(U,se,oe){oe===void 0&&(le===null?oe=t.TEXTURE0+K-1:oe=le);let _e=de[oe];_e===void 0&&(_e={type:void 0,texture:void 0},de[oe]=_e),(_e.type!==U||_e.texture!==se)&&(le!==oe&&(t.activeTexture(oe),le=oe),t.bindTexture(U,se||J[U]),_e.type=U,_e.texture=se)}function w(){let U=de[le];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{t.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{t.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{t.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{t.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{t.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{t.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{t.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{t.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{t.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(U){lt.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function Pe(U){vt.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),vt.copy(U))}function we(U,se){let oe=u.get(se);oe===void 0&&(oe=new WeakMap,u.set(se,oe));let _e=oe.get(U);_e===void 0&&(_e=t.getUniformBlockIndex(se,U.name),oe.set(U,_e))}function he(U,se){let _e=u.get(se).get(U);l.get(se)!==_e&&(t.uniformBlockBinding(se,_e,U.__bindingPointIndex),l.set(se,_e))}function qe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},le=null,de={},h={},d=new WeakMap,p=[],x=null,_=!1,g=null,c=null,m=null,v=null,y=null,L=null,T=null,A=new et(0,0,0),I=0,C=!1,M=null,R=null,D=null,z=null,G=null,lt.set(0,0,t.canvas.width,t.canvas.height),vt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:j,disable:ve,bindFramebuffer:Ne,drawBuffers:Te,useProgram:W,setBlending:be,setMaterial:me,setFlipSided:ue,setCullFace:te,setLineWidth:Fe,setPolygonOffset:ce,setScissorTest:ye,activeTexture:at,bindTexture:ut,unbindTexture:w,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:Ae,texImage3D:ie,updateUBOMapping:we,uniformBlockBinding:he,texStorage2D:re,texStorage3D:Le,texSubImage2D:Z,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Ee,scissor:ge,viewport:Pe,reset:qe}}function IR(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,f=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,S){return p?new OffscreenCanvas(w,S):Su("canvas")}function _(w,S,F){let Z=1,$=ut(w);if(($.width>F||$.height>F)&&(Z=F/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor(Z*$.width),Ee=Math.floor(Z*$.height);h===void 0&&(h=x(X,Ee));let re=S?x(X,Ee):h;return re.width=X,re.height=Ee,re.getContext("2d").drawImage(w,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Ee+")."),re}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function g(w){return w.generateMipmaps}function c(w){t.generateMipmap(w)}function m(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(w,S,F,Z,$=!1){if(w!==null){if(t[w]!==void 0)return t[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=S;if(S===t.RED&&(F===t.FLOAT&&(X=t.R32F),F===t.HALF_FLOAT&&(X=t.R16F),F===t.UNSIGNED_BYTE&&(X=t.R8)),S===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.R8UI),F===t.UNSIGNED_SHORT&&(X=t.R16UI),F===t.UNSIGNED_INT&&(X=t.R32UI),F===t.BYTE&&(X=t.R8I),F===t.SHORT&&(X=t.R16I),F===t.INT&&(X=t.R32I)),S===t.RG&&(F===t.FLOAT&&(X=t.RG32F),F===t.HALF_FLOAT&&(X=t.RG16F),F===t.UNSIGNED_BYTE&&(X=t.RG8)),S===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RG8UI),F===t.UNSIGNED_SHORT&&(X=t.RG16UI),F===t.UNSIGNED_INT&&(X=t.RG32UI),F===t.BYTE&&(X=t.RG8I),F===t.SHORT&&(X=t.RG16I),F===t.INT&&(X=t.RG32I)),S===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RGB8UI),F===t.UNSIGNED_SHORT&&(X=t.RGB16UI),F===t.UNSIGNED_INT&&(X=t.RGB32UI),F===t.BYTE&&(X=t.RGB8I),F===t.SHORT&&(X=t.RGB16I),F===t.INT&&(X=t.RGB32I)),S===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),F===t.UNSIGNED_INT&&(X=t.RGBA32UI),F===t.BYTE&&(X=t.RGBA8I),F===t.SHORT&&(X=t.RGBA16I),F===t.INT&&(X=t.RGBA32I)),S===t.RGB&&(F===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),S===t.RGBA){let Ee=$?yu:nt.getTransfer(Z);F===t.FLOAT&&(X=t.RGBA32F),F===t.HALF_FLOAT&&(X=t.RGBA16F),F===t.UNSIGNED_BYTE&&(X=Ee===mt?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(w,S){let F;return w?S===null||S===As||S===Ho?F=t.DEPTH24_STENCIL8:S===$n?F=t.DEPTH32F_STENCIL8:S===zo&&(F=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===As||S===Ho?F=t.DEPTH_COMPONENT24:S===$n?F=t.DEPTH_COMPONENT32F:S===zo&&(F=t.DEPTH_COMPONENT16),F}function L(w,S){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==pn&&w.minFilter!==En?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&f.delete(S)}function A(w){let S=w.target;S.removeEventListener("dispose",A),M(S)}function I(w){let S=n.get(w);if(S.__webglInit===void 0)return;let F=w.source,Z=d.get(F);if(Z){let $=Z[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(w),Object.keys(Z).length===0&&d.delete(F)}n.remove(w)}function C(w){let S=n.get(w);t.deleteTexture(S.__webglTexture);let F=w.source,Z=d.get(F);delete Z[S.__cacheKey],r.memory.textures--}function M(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let $=0;$<S.__webglFramebuffer[Z].length;$++)t.deleteFramebuffer(S.__webglFramebuffer[Z][$]);else t.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)t.deleteFramebuffer(S.__webglFramebuffer[Z]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let F=w.textures;for(let Z=0,$=F.length;Z<$;Z++){let X=n.get(F[Z]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(F[Z])}n.remove(w)}let R=0;function D(){R=0}function z(){let w=R;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),R+=1,w}function G(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function K(w,S){let F=n.get(w);if(w.isVideoTexture&&ye(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,w,S);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+S)}function q(w,S){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){J(F,w,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+S)}function ee(w,S){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){J(F,w,S);return}a.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+S)}function V(w,S){let F=n.get(w);if(w.version>0&&F.__version!==w.version){j(F,w,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+S)}let le={[ld]:t.REPEAT,[vs]:t.CLAMP_TO_EDGE,[ud]:t.MIRRORED_REPEAT},de={[pn]:t.NEAREST,[I1]:t.NEAREST_MIPMAP_NEAREST,[ku]:t.NEAREST_MIPMAP_LINEAR,[En]:t.LINEAR,[zd]:t.LINEAR_MIPMAP_NEAREST,[Ls]:t.LINEAR_MIPMAP_LINEAR},Se={[P1]:t.NEVER,[k1]:t.ALWAYS,[O1]:t.LESS,[Rx]:t.LEQUAL,[N1]:t.EQUAL,[z1]:t.GEQUAL,[B1]:t.GREATER,[F1]:t.NOTEQUAL};function ze(w,S){if(S.type===$n&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===En||S.magFilter===zd||S.magFilter===ku||S.magFilter===Ls||S.minFilter===En||S.minFilter===zd||S.minFilter===ku||S.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,le[S.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,le[S.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,le[S.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,de[S.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==ku&&S.minFilter!==Ls||S.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function lt(w,S){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let Z=S.source,$=d.get(Z);$===void 0&&($={},d.set(Z,$));let X=G(S);if(X!==w.__cacheKey){$[X]===void 0&&($[X]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,F=!0),$[X].usedTimes++;let Ee=$[w.__cacheKey];Ee!==void 0&&($[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&C(S)),w.__cacheKey=X,w.__webglTexture=$[X].texture}return F}function vt(w,S,F){return Math.floor(Math.floor(w/F)/S)}function tt(w,S,F,Z){let X=w.updateRanges;if(X.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,F,Z,S.data);else{X.sort((ie,ge)=>ie.start-ge.start);let Ee=0;for(let ie=1;ie<X.length;ie++){let ge=X[Ee],Pe=X[ie],we=ge.start+ge.count,he=vt(Pe.start,S.width,4),qe=vt(ge.start,S.width,4);Pe.start<=we+1&&he===qe&&vt(Pe.start+Pe.count-1,S.width,4)===he?ge.count=Math.max(ge.count,Pe.start+Pe.count-ge.start):(++Ee,X[Ee]=Pe)}X.length=Ee+1;let re=t.getParameter(t.UNPACK_ROW_LENGTH),Le=t.getParameter(t.UNPACK_SKIP_PIXELS),Ae=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let ie=0,ge=X.length;ie<ge;ie++){let Pe=X[ie],we=Math.floor(Pe.start/4),he=Math.ceil(Pe.count/4),qe=we%S.width,U=Math.floor(we/S.width),se=he,oe=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(t.UNPACK_SKIP_ROWS,U),a.texSubImage2D(t.TEXTURE_2D,0,qe,U,se,oe,F,Z,S.data)}w.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,re),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ae)}}function J(w,S,F){let Z=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=t.TEXTURE_3D);let $=lt(w,S),X=S.source;a.bindTexture(Z,w.__webglTexture,t.TEXTURE0+F);let Ee=n.get(X);if(X.version!==Ee.__version||$===!0){a.activeTexture(t.TEXTURE0+F);let re=nt.getPrimaries(nt.workingColorSpace),Le=S.colorSpace===Ei?null:nt.getPrimaries(S.colorSpace),Ae=S.colorSpace===Ei||re===Le?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ie=_(S.image,!1,i.maxTextureSize);ie=at(S,ie);let ge=s.convert(S.format,S.colorSpace),Pe=s.convert(S.type),we=v(S.internalFormat,ge,Pe,S.colorSpace,S.isVideoTexture);ze(Z,S);let he,qe=S.mipmaps,U=S.isVideoTexture!==!0,se=Ee.__version===void 0||$===!0,oe=X.dataReady,_e=L(S,ie);if(S.isDepthTexture)we=y(S.format===Vo,S.type),se&&(U?a.texStorage2D(t.TEXTURE_2D,1,we,ie.width,ie.height):a.texImage2D(t.TEXTURE_2D,0,we,ie.width,ie.height,0,ge,Pe,null));else if(S.isDataTexture)if(qe.length>0){U&&se&&a.texStorage2D(t.TEXTURE_2D,_e,we,qe[0].width,qe[0].height);for(let ae=0,Q=qe.length;ae<Q;ae++)he=qe[ae],U?oe&&a.texSubImage2D(t.TEXTURE_2D,ae,0,0,he.width,he.height,ge,Pe,he.data):a.texImage2D(t.TEXTURE_2D,ae,we,he.width,he.height,0,ge,Pe,he.data);S.generateMipmaps=!1}else U?(se&&a.texStorage2D(t.TEXTURE_2D,_e,we,ie.width,ie.height),oe&&tt(S,ie,ge,Pe)):a.texImage2D(t.TEXTURE_2D,0,we,ie.width,ie.height,0,ge,Pe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&se&&a.texStorage3D(t.TEXTURE_2D_ARRAY,_e,we,qe[0].width,qe[0].height,ie.depth);for(let ae=0,Q=qe.length;ae<Q;ae++)if(he=qe[ae],S.format!==gn)if(ge!==null)if(U){if(oe)if(S.layerUpdates.size>0){let Ce=Bx(he.width,he.height,S.format,S.type);for(let He of S.layerUpdates){let Mt=he.data.subarray(He*Ce/he.data.BYTES_PER_ELEMENT,(He+1)*Ce/he.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,He,he.width,he.height,1,ge,Mt)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,he.width,he.height,ie.depth,ge,he.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,we,he.width,he.height,ie.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?oe&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,he.width,he.height,ie.depth,ge,Pe,he.data):a.texImage3D(t.TEXTURE_2D_ARRAY,ae,we,he.width,he.height,ie.depth,0,ge,Pe,he.data)}else{U&&se&&a.texStorage2D(t.TEXTURE_2D,_e,we,qe[0].width,qe[0].height);for(let ae=0,Q=qe.length;ae<Q;ae++)he=qe[ae],S.format!==gn?ge!==null?U?oe&&a.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,he.width,he.height,ge,he.data):a.compressedTexImage2D(t.TEXTURE_2D,ae,we,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?oe&&a.texSubImage2D(t.TEXTURE_2D,ae,0,0,he.width,he.height,ge,Pe,he.data):a.texImage2D(t.TEXTURE_2D,ae,we,he.width,he.height,0,ge,Pe,he.data)}else if(S.isDataArrayTexture)if(U){if(se&&a.texStorage3D(t.TEXTURE_2D_ARRAY,_e,we,ie.width,ie.height,ie.depth),oe)if(S.layerUpdates.size>0){let ae=Bx(ie.width,ie.height,S.format,S.type);for(let Q of S.layerUpdates){let Ce=ie.data.subarray(Q*ae/ie.data.BYTES_PER_ELEMENT,(Q+1)*ae/ie.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,ge,Pe,Ce)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Pe,ie.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,we,ie.width,ie.height,ie.depth,0,ge,Pe,ie.data);else if(S.isData3DTexture)U?(se&&a.texStorage3D(t.TEXTURE_3D,_e,we,ie.width,ie.height,ie.depth),oe&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Pe,ie.data)):a.texImage3D(t.TEXTURE_3D,0,we,ie.width,ie.height,ie.depth,0,ge,Pe,ie.data);else if(S.isFramebufferTexture){if(se)if(U)a.texStorage2D(t.TEXTURE_2D,_e,we,ie.width,ie.height);else{let ae=ie.width,Q=ie.height;for(let Ce=0;Ce<_e;Ce++)a.texImage2D(t.TEXTURE_2D,Ce,we,ae,Q,0,ge,Pe,null),ae>>=1,Q>>=1}}else if(qe.length>0){if(U&&se){let ae=ut(qe[0]);a.texStorage2D(t.TEXTURE_2D,_e,we,ae.width,ae.height)}for(let ae=0,Q=qe.length;ae<Q;ae++)he=qe[ae],U?oe&&a.texSubImage2D(t.TEXTURE_2D,ae,0,0,ge,Pe,he):a.texImage2D(t.TEXTURE_2D,ae,we,ge,Pe,he);S.generateMipmaps=!1}else if(U){if(se){let ae=ut(ie);a.texStorage2D(t.TEXTURE_2D,_e,we,ae.width,ae.height)}oe&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,Pe,ie)}else a.texImage2D(t.TEXTURE_2D,0,we,ge,Pe,ie);g(S)&&c(Z),Ee.__version=X.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function j(w,S,F){if(S.image.length!==6)return;let Z=lt(w,S),$=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+F);let X=n.get($);if($.version!==X.__version||Z===!0){a.activeTexture(t.TEXTURE0+F);let Ee=nt.getPrimaries(nt.workingColorSpace),re=S.colorSpace===Ei?null:nt.getPrimaries(S.colorSpace),Le=S.colorSpace===Ei||Ee===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!Ae&&!ie?ge[Q]=_(S.image[Q],!0,i.maxCubemapSize):ge[Q]=ie?S.image[Q].image:S.image[Q],ge[Q]=at(S,ge[Q]);let Pe=ge[0],we=s.convert(S.format,S.colorSpace),he=s.convert(S.type),qe=v(S.internalFormat,we,he,S.colorSpace),U=S.isVideoTexture!==!0,se=X.__version===void 0||Z===!0,oe=$.dataReady,_e=L(S,Pe);ze(t.TEXTURE_CUBE_MAP,S);let ae;if(Ae){U&&se&&a.texStorage2D(t.TEXTURE_CUBE_MAP,_e,qe,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){ae=ge[Q].mipmaps;for(let Ce=0;Ce<ae.length;Ce++){let He=ae[Ce];S.format!==gn?we!==null?U?oe&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,He.width,He.height,we,He.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,qe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,He.width,He.height,we,he,He.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,qe,He.width,He.height,0,we,he,He.data)}}}else{if(ae=S.mipmaps,U&&se){ae.length>0&&_e++;let Q=ut(ge[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,_e,qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){U?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,we,he,ge[Q].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,ge[Q].width,ge[Q].height,0,we,he,ge[Q].data);for(let Ce=0;Ce<ae.length;Ce++){let Mt=ae[Ce].image[Q].image;U?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,Mt.width,Mt.height,we,he,Mt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,qe,Mt.width,Mt.height,0,we,he,Mt.data)}}else{U?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,we,he,ge[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,we,he,ge[Q]);for(let Ce=0;Ce<ae.length;Ce++){let He=ae[Ce];U?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,we,he,He.image[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,qe,we,he,He.image[Q])}}}g(S)&&c(t.TEXTURE_CUBE_MAP),X.__version=$.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ve(w,S,F,Z,$,X){let Ee=s.convert(F.format,F.colorSpace),re=s.convert(F.type),Le=v(F.internalFormat,Ee,re,F.colorSpace),Ae=n.get(S),ie=n.get(F);if(ie.__renderTarget=S,!Ae.__hasExternalTextures){let ge=Math.max(1,S.width>>X),Pe=Math.max(1,S.height>>X);$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?a.texImage3D($,X,Le,ge,Pe,S.depth,0,Ee,re,null):a.texImage2D($,X,Le,ge,Pe,0,Ee,re,null)}a.bindFramebuffer(t.FRAMEBUFFER,w),ce(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,$,ie.__webglTexture,0,Fe(S)):($===t.TEXTURE_2D||$>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Z,$,ie.__webglTexture,X),a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ne(w,S,F){if(t.bindRenderbuffer(t.RENDERBUFFER,w),S.depthBuffer){let Z=S.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,X=y(S.stencilBuffer,$),Ee=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=Fe(S);ce(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,re,X,S.width,S.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,re,X,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,X,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,w)}else{let Z=S.textures;for(let $=0;$<Z.length;$++){let X=Z[$],Ee=s.convert(X.format,X.colorSpace),re=s.convert(X.type),Le=v(X.internalFormat,Ee,re,X.colorSpace),Ae=Fe(S);F&&ce(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ae,Le,S.width,S.height):ce(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ae,Le,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Le,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Te(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let $=Z.__webglTexture,X=Fe(S);if(S.depthTexture.format===Do)ce(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0);else if(S.depthTexture.format===Vo)ce(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function W(w){let S=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=Z}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Z=w.texture.mipmaps;Z&&Z.length>0?Te(S.__webglFramebuffer[0],w):Te(S.__webglFramebuffer,w)}else if(F){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=t.createRenderbuffer(),Ne(S.__webglDepthbuffer[Z],w,!1);else{let $=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[Z];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,X)}}else{let Z=w.texture.mipmaps;if(Z&&Z.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Ne(S.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,X)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ie(w,S,F){let Z=n.get(w);S!==void 0&&ve(Z.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&W(w)}function E(w){let S=w.texture,F=n.get(w),Z=n.get(S);w.addEventListener("dispose",A);let $=w.textures,X=w.isWebGLCubeRenderTarget===!0,Ee=$.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=t.createTexture()),Z.__version=S.version,r.memory.textures++),X){F.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[re]=[];for(let Le=0;Le<S.mipmaps.length;Le++)F.__webglFramebuffer[re][Le]=t.createFramebuffer()}else F.__webglFramebuffer[re]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)F.__webglFramebuffer[re]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let re=0,Le=$.length;re<Le;re++){let Ae=n.get($[re]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=t.createTexture(),r.memory.textures++)}if(w.samples>0&&ce(w)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let re=0;re<$.length;re++){let Le=$[re];F.__webglColorRenderbuffer[re]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[re]);let Ae=s.convert(Le.format,Le.colorSpace),ie=s.convert(Le.type),ge=v(Le.internalFormat,Ae,ie,Le.colorSpace,w.isXRRenderTarget===!0),Pe=Fe(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,ge,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,F.__webglColorRenderbuffer[re])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),Ne(F.__webglDepthRenderbuffer,w,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){a.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),ze(t.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0)for(let Le=0;Le<S.mipmaps.length;Le++)ve(F.__webglFramebuffer[re][Le],w,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le);else ve(F.__webglFramebuffer[re],w,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(S)&&c(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Ee){for(let re=0,Le=$.length;re<Le;re++){let Ae=$[re],ie=n.get(Ae),ge=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ge,ie.__webglTexture),ze(ge,Ae),ve(F.__webglFramebuffer,w,Ae,t.COLOR_ATTACHMENT0+re,ge,0),g(Ae)&&c(ge)}a.unbindTexture()}else{let re=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(re=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(re,Z.__webglTexture),ze(re,S),S.mipmaps&&S.mipmaps.length>0)for(let Le=0;Le<S.mipmaps.length;Le++)ve(F.__webglFramebuffer[Le],w,S,t.COLOR_ATTACHMENT0,re,Le);else ve(F.__webglFramebuffer,w,S,t.COLOR_ATTACHMENT0,re,0);g(S)&&c(re),a.unbindTexture()}w.depthBuffer&&W(w)}function be(w){let S=w.textures;for(let F=0,Z=S.length;F<Z;F++){let $=S[F];if(g($)){let X=m(w),Ee=n.get($).__webglTexture;a.bindTexture(X,Ee),c(X),a.unbindTexture()}}}let me=[],ue=[];function te(w){if(w.samples>0){if(ce(w)===!1){let S=w.textures,F=w.width,Z=w.height,$=t.COLOR_BUFFER_BIT,X=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=n.get(w),re=S.length>1;if(re)for(let Ae=0;Ae<S.length;Ae++)a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Le=w.texture.mipmaps;Le&&Le.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=t.STENCIL_BUFFER_BIT)),re){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let ie=n.get(S[Ae]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ie,0)}t.blitFramebuffer(0,0,F,Z,0,0,F,Z,$,t.NEAREST),l===!0&&(me.length=0,ue.length=0,me.push(t.COLOR_ATTACHMENT0+Ae),w.depthBuffer&&w.resolveDepthBuffer===!1&&(me.push(X),ue.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ue)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,me))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),re)for(let Ae=0;Ae<S.length;Ae++){a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let ie=n.get(S[Ae]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,ie,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Fe(w){return Math.min(i.maxSamples,w.samples)}function ce(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(w){let S=r.render.frame;f.get(w)!==S&&(f.set(w,S),w.update())}function at(w,S){let F=w.colorSpace,Z=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==lr&&F!==Ei&&(nt.getTransfer(F)===mt?(Z!==gn||$!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function ut(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(u.width=w.naturalWidth||w.width,u.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(u.width=w.displayWidth,u.height=w.displayHeight):(u.width=w.width,u.height=w.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=V,this.rebindTextures=Ie,this.setupRenderTarget=E,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ce}function RR(t,e){function a(n,i=Ei){let s,r=nt.getTransfer(i);if(n===Dn)return t.UNSIGNED_BYTE;if(n===Hd)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Vd)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Cx)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Tx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mx)return t.BYTE;if(n===bx)return t.SHORT;if(n===zo)return t.UNSIGNED_SHORT;if(n===kd)return t.INT;if(n===As)return t.UNSIGNED_INT;if(n===$n)return t.FLOAT;if(n===ko)return t.HALF_FLOAT;if(n===Lx)return t.ALPHA;if(n===Ax)return t.RGB;if(n===gn)return t.RGBA;if(n===Do)return t.DEPTH_COMPONENT;if(n===Vo)return t.DEPTH_STENCIL;if(n===wx)return t.RED;if(n===Gd)return t.RED_INTEGER;if(n===Ex)return t.RG;if(n===qd)return t.RG_INTEGER;if(n===Xd)return t.RGBA_INTEGER;if(n===Hu||n===Vu||n===Gu||n===qu)if(r===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Hu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Hu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wd||n===Yd||n===Zd||n===Kd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jd||n===Qd||n===jd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jd||n===Qd)return r===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jd)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$d||n===eh||n===th||n===ah||n===nh||n===ih||n===sh||n===rh||n===oh||n===lh||n===uh||n===ch||n===fh||n===dh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$d)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hh||n===ph||n===mh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hh)return r===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===xh||n===vh||n===yh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var DR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UR=`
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

}`,Jx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Iu(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Rn({vertexShader:DR,fragmentShader:UR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Oa(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qx=class extends Ti{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,h=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",g=new Jx,c={},m=a.getContextAttributes(),v=null,y=null,L=[],T=[],A=new Ye,I=null,C=new Ua;C.viewport=new Pt;let M=new Ua;M.viewport=new Pt;let R=[C,M],D=new Ed,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=L[J];return j===void 0&&(j=new No,L[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=L[J];return j===void 0&&(j=new No,L[J]=j),j.getGripSpace()},this.getHand=function(J){let j=L[J];return j===void 0&&(j=new No,L[J]=j),j.getHandSpace()};function K(J){let j=T.indexOf(J.inputSource);if(j===-1)return;let ve=L[j];ve!==void 0&&(ve.update(J.inputSource,J.frame,u||r),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",ee);for(let J=0;J<L.length;J++){let j=T[J];j!==null&&(T[J]=null,L[J].disconnect(j))}z=null,G=null,g.reset();for(let J in c)delete c[J];e.setRenderTarget(v),p=null,d=null,h=null,i=null,y=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",q),i.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await a.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ne=null,Te=null;m.depth&&(Te=m.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,ve=m.stencil?Vo:Do,Ne=m.stencil?Ho:As);let W={colorFormat:a.RGBA8,depthFormat:Te,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(W),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Jn(d.textureWidth,d.textureHeight,{format:gn,type:Dn,depthTexture:new Eu(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,a,ve),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Jn(p.framebufferWidth,p.framebufferHeight,{format:gn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(J){for(let j=0;j<J.removed.length;j++){let ve=J.removed[j],Ne=T.indexOf(ve);Ne>=0&&(T[Ne]=null,L[Ne].disconnect(ve))}for(let j=0;j<J.added.length;j++){let ve=J.added[j],Ne=T.indexOf(ve);if(Ne===-1){for(let W=0;W<L.length;W++)if(W>=T.length){T.push(ve),Ne=W;break}else if(T[W]===null){T[W]=ve,Ne=W;break}if(Ne===-1)break}let Te=L[Ne];Te&&Te.connect(ve)}}let V=new B,le=new B;function de(J,j,ve){V.setFromMatrixPosition(j.matrixWorld),le.setFromMatrixPosition(ve.matrixWorld);let Ne=V.distanceTo(le),Te=j.projectionMatrix.elements,W=ve.projectionMatrix.elements,Ie=Te[14]/(Te[10]-1),E=Te[14]/(Te[10]+1),be=(Te[9]+1)/Te[5],me=(Te[9]-1)/Te[5],ue=(Te[8]-1)/Te[0],te=(W[8]+1)/W[0],Fe=Ie*ue,ce=Ie*te,ye=Ne/(-ue+te),at=ye*-ue;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(at),J.translateZ(ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ut=Ie+ye,w=E+ye,S=Fe-at,F=ce+(Ne-at),Z=be*E/w*ut,$=me*E/w*ut;J.projectionMatrix.makePerspective(S,F,Z,$,ut,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Se(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let j=J.near,ve=J.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),D.near=M.near=C.near=j,D.far=M.far=C.far=ve,(z!==D.near||G!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,G=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let Ne=J.parent,Te=D.cameras;Se(D,Ne);for(let W=0;W<Te.length;W++)Se(Te[W],Ne);Te.length===2?de(D,C,M):D.projectionMatrix.copy(C.projectionMatrix),ze(J,D,Ne)};function ze(J,j,ve){ve===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return c[J]};let lt=null;function vt(J,j){if(f=j.getViewerPose(u||r),x=j,f!==null){let ve=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ne=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let E=0;E<ve.length;E++){let be=ve[E],me=null;if(p!==null)me=p.getViewport(be);else{let te=h.getViewSubImage(d,be);me=te.viewport,E===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ue=R[E];ue===void 0&&(ue=new Ua,ue.layers.enable(E),ue.viewport=new Pt,R[E]=ue),ue.matrix.fromArray(be.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(be.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(me.x,me.y,me.width,me.height),E===0&&(D.matrix.copy(ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(ue)}let Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let E=h.getDepthInformation(ve[0]);E&&E.isValid&&E.texture&&g.init(E,i.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let E=0;E<ve.length;E++){let be=ve[E].camera;if(be){let me=c[be];me||(me=new Iu,c[be]=me);let ue=h.getCameraImage(be);me.sourceTexture=ue}}}}for(let ve=0;ve<L.length;ve++){let Ne=T[ve],Te=L[ve];Ne!==null&&Te!==void 0&&Te.update(Ne,j,u||r)}lt&&lt(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let tt=new mb;tt.setAnimationLoop(vt),this.setAnimationLoop=function(J){lt=J},this.dispose=function(){}}},mr=new In,PR=new zt;function OR(t,e){function a(g,c){g.matrixAutoUpdate===!0&&g.updateMatrix(),c.value.copy(g.matrix)}function n(g,c){c.color.getRGB(g.fogColor.value,Px(t)),c.isFog?(g.fogNear.value=c.near,g.fogFar.value=c.far):c.isFogExp2&&(g.fogDensity.value=c.density)}function i(g,c,m,v,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(g,c):c.isMeshToonMaterial?(s(g,c),h(g,c)):c.isMeshPhongMaterial?(s(g,c),f(g,c)):c.isMeshStandardMaterial?(s(g,c),d(g,c),c.isMeshPhysicalMaterial&&p(g,c,y)):c.isMeshMatcapMaterial?(s(g,c),x(g,c)):c.isMeshDepthMaterial?s(g,c):c.isMeshDistanceMaterial?(s(g,c),_(g,c)):c.isMeshNormalMaterial?s(g,c):c.isLineBasicMaterial?(r(g,c),c.isLineDashedMaterial&&o(g,c)):c.isPointsMaterial?l(g,c,m,v):c.isSpriteMaterial?u(g,c):c.isShadowMaterial?(g.color.value.copy(c.color),g.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(g,c){g.opacity.value=c.opacity,c.color&&g.diffuse.value.copy(c.color),c.emissive&&g.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(g.map.value=c.map,a(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,a(c.alphaMap,g.alphaMapTransform)),c.bumpMap&&(g.bumpMap.value=c.bumpMap,a(c.bumpMap,g.bumpMapTransform),g.bumpScale.value=c.bumpScale,c.side===ba&&(g.bumpScale.value*=-1)),c.normalMap&&(g.normalMap.value=c.normalMap,a(c.normalMap,g.normalMapTransform),g.normalScale.value.copy(c.normalScale),c.side===ba&&g.normalScale.value.negate()),c.displacementMap&&(g.displacementMap.value=c.displacementMap,a(c.displacementMap,g.displacementMapTransform),g.displacementScale.value=c.displacementScale,g.displacementBias.value=c.displacementBias),c.emissiveMap&&(g.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,g.emissiveMapTransform)),c.specularMap&&(g.specularMap.value=c.specularMap,a(c.specularMap,g.specularMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest);let m=e.get(c),v=m.envMap,y=m.envMapRotation;v&&(g.envMap.value=v,mr.copy(y),mr.x*=-1,mr.y*=-1,mr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),g.envMapRotation.value.setFromMatrix4(PR.makeRotationFromEuler(mr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=c.reflectivity,g.ior.value=c.ior,g.refractionRatio.value=c.refractionRatio),c.lightMap&&(g.lightMap.value=c.lightMap,g.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,g.lightMapTransform)),c.aoMap&&(g.aoMap.value=c.aoMap,g.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,g.aoMapTransform))}function r(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,c.map&&(g.map.value=c.map,a(c.map,g.mapTransform))}function o(g,c){g.dashSize.value=c.dashSize,g.totalSize.value=c.dashSize+c.gapSize,g.scale.value=c.scale}function l(g,c,m,v){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.size.value=c.size*m,g.scale.value=v*.5,c.map&&(g.map.value=c.map,a(c.map,g.uvTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,a(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function u(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.rotation.value=c.rotation,c.map&&(g.map.value=c.map,a(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,a(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function f(g,c){g.specular.value.copy(c.specular),g.shininess.value=Math.max(c.shininess,1e-4)}function h(g,c){c.gradientMap&&(g.gradientMap.value=c.gradientMap)}function d(g,c){g.metalness.value=c.metalness,c.metalnessMap&&(g.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,g.metalnessMapTransform)),g.roughness.value=c.roughness,c.roughnessMap&&(g.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,g.roughnessMapTransform)),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)}function p(g,c,m){g.ior.value=c.ior,c.sheen>0&&(g.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),g.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(g.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,g.sheenColorMapTransform)),c.sheenRoughnessMap&&(g.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,g.sheenRoughnessMapTransform))),c.clearcoat>0&&(g.clearcoat.value=c.clearcoat,g.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(g.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,g.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(g.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===ba&&g.clearcoatNormalScale.value.negate())),c.dispersion>0&&(g.dispersion.value=c.dispersion),c.iridescence>0&&(g.iridescence.value=c.iridescence,g.iridescenceIOR.value=c.iridescenceIOR,g.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(g.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,g.iridescenceMapTransform)),c.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),c.transmission>0&&(g.transmission.value=c.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),c.transmissionMap&&(g.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,g.transmissionMapTransform)),g.thickness.value=c.thickness,c.thicknessMap&&(g.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=c.attenuationDistance,g.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(g.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(g.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=c.specularIntensity,g.specularColor.value.copy(c.specularColor),c.specularColorMap&&(g.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,g.specularColorMapTransform)),c.specularIntensityMap&&(g.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,c){c.matcap&&(g.matcap.value=c.matcap)}function _(g,c){let m=e.get(c).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function NR(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,v){let y=v.program;n.uniformBlockBinding(m,y)}function u(m,v){let y=i[m.id];y===void 0&&(x(m),y=f(m),i[m.id]=y,m.addEventListener("dispose",g));let L=v.program;n.updateUBOMapping(m,L);let T=e.render.frame;s[m.id]!==T&&(d(m),s[m.id]=T)}function f(m){let v=h();m.__bindingPointIndex=v;let y=t.createBuffer(),L=m.__size,T=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,L,T),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,y),y}function h(){for(let m=0;m<o;m++)if(r.indexOf(m)===-1)return r.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){let v=i[m.id],y=m.uniforms,L=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let T=0,A=y.length;T<A;T++){let I=Array.isArray(y[T])?y[T]:[y[T]];for(let C=0,M=I.length;C<M;C++){let R=I[C];if(p(R,T,C,L)===!0){let D=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],G=0;for(let K=0;K<z.length;K++){let q=z[K],ee=_(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,t.bufferSubData(t.UNIFORM_BUFFER,D+G,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,G),G+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(m,v,y,L){let T=m.value,A=v+"_"+y;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{let I=L[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function x(m){let v=m.uniforms,y=0,L=16;for(let A=0,I=v.length;A<I;A++){let C=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,R=C.length;M<R;M++){let D=C[M],z=Array.isArray(D.value)?D.value:[D.value];for(let G=0,K=z.length;G<K;G++){let q=z[G],ee=_(q),V=y%L,le=V%ee.boundary,de=V+le;y+=le,de!==0&&L-de<ee.storage&&(y+=L-de),D.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=ee.storage}}}let T=y%L;return T>0&&(y+=L-T),m.__size=y,m.__cache={},this}function _(m){let v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=48,v.storage=48):m.isMatrix4?(v.boundary=64,v.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),v}function g(m){let v=m.target;v.removeEventListener("dispose",g);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),t.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function c(){for(let m in i)t.deleteBuffer(i[m]);r=[],i={},s={}}return{bind:l,update:u,dispose:c}}var Ch=class{constructor(e={}){let{canvas:a=H1(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),_=new Int32Array(4),g=null,c=null,m=[],v=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,L=!1;this._outputColorSpace=Ma;let T=0,A=0,I=null,C=-1,M=null,R=new Pt,D=new Pt,z=null,G=new et(0),K=0,q=a.width,ee=a.height,V=1,le=null,de=null,Se=new Pt(0,0,q,ee),ze=new Pt(0,0,q,ee),lt=!1,vt=new Bo,tt=!1,J=!1,j=new zt,ve=new B,Ne=new Pt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function Ie(){return I===null?V:1}let E=n;function be(b,P){return a.getContext(b,P)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",oe,!1),a.addEventListener("webglcontextrestored",_e,!1),a.addEventListener("webglcontextcreationerror",ae,!1),E===null){let P="webgl2";if(E=be(P,b),E===null)throw be(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let me,ue,te,Fe,ce,ye,at,ut,w,S,F,Z,$,X,Ee,re,Le,Ae,ie,ge,Pe,we,he,qe;function U(){me=new e2(E),me.init(),we=new RR(E,me),ue=new YI(E,me,e,we),te=new ER(E,me),ue.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),Fe=new n2(E),ce=new gR,ye=new IR(E,me,te,ce,ue,we,Fe),at=new KI(y),ut=new $I(y),w=new uw(E),he=new XI(E,w),S=new t2(E,w,Fe,he),F=new s2(E,S,w,Fe),ie=new i2(E,ue,ye),re=new ZI(ce),Z=new mR(y,at,ut,me,ue,he,re),$=new OR(y,ce),X=new vR,Ee=new CR(me),Ae=new qI(y,at,ut,te,F,p,l),Le=new AR(y,F,ue),qe=new NR(E,Fe,ue,te),ge=new WI(E,me,Fe),Pe=new a2(E,me,Fe),Fe.programs=Z.programs,y.capabilities=ue,y.extensions=me,y.properties=ce,y.renderLists=X,y.shadowMap=Le,y.state=te,y.info=Fe}U();let se=new Qx(y,E);this.xr=se,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let b=me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(q,ee,!1))},this.getSize=function(b){return b.set(q,ee)},this.setSize=function(b,P,k=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ee=P,a.width=Math.floor(b*V),a.height=Math.floor(P*V),k===!0&&(a.style.width=b+"px",a.style.height=P+"px"),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(q*V,ee*V).floor()},this.setDrawingBufferSize=function(b,P,k){q=b,ee=P,V=k,a.width=Math.floor(b*k),a.height=Math.floor(P*k),this.setViewport(0,0,b,P)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,P,k,H){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,P,k,H),te.viewport(R.copy(Se).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,P,k,H){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,P,k,H),te.scissor(D.copy(ze).multiplyScalar(V).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(b){te.setScissorTest(lt=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,k=!0){let H=0;if(b){let O=!1;if(I!==null){let ne=I.texture.format;O=ne===Xd||ne===qd||ne===Gd}if(O){let ne=I.texture.type,pe=ne===Dn||ne===As||ne===zo||ne===Ho||ne===Hd||ne===Vd,Me=Ae.getClearColor(),xe=Ae.getClearAlpha(),Ue=Me.r,Be=Me.g,Re=Me.b;pe?(x[0]=Ue,x[1]=Be,x[2]=Re,x[3]=xe,E.clearBufferuiv(E.COLOR,0,x)):(_[0]=Ue,_[1]=Be,_[2]=Re,_[3]=xe,E.clearBufferiv(E.COLOR,0,_))}else H|=E.COLOR_BUFFER_BIT}P&&(H|=E.DEPTH_BUFFER_BIT),k&&(H|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",oe,!1),a.removeEventListener("webglcontextrestored",_e,!1),a.removeEventListener("webglcontextcreationerror",ae,!1),Ae.dispose(),X.dispose(),Ee.dispose(),ce.dispose(),at.dispose(),ut.dispose(),F.dispose(),he.dispose(),qe.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",Un),se.removeEventListener("sessionend",n0),ws.stop()};function oe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=Fe.autoReset,P=Le.enabled,k=Le.autoUpdate,H=Le.needsUpdate,O=Le.type;U(),Fe.autoReset=b,Le.enabled=P,Le.autoUpdate=k,Le.needsUpdate=H,Le.type=O}function ae(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let P=b.target;P.removeEventListener("dispose",Q),Ce(P)}function Ce(b){He(b),ce.remove(b)}function He(b){let P=ce.get(b).programs;P!==void 0&&(P.forEach(function(k){Z.releaseProgram(k)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,k,H,O,ne){P===null&&(P=Te);let pe=O.isMesh&&O.matrixWorld.determinant()<0,Me=wb(b,P,k,H,O);te.setMaterial(H,pe);let xe=k.index,Ue=1;if(H.wireframe===!0){if(xe=S.getWireframeAttribute(k),xe===void 0)return;Ue=2}let Be=k.drawRange,Re=k.attributes.position,Qe=Be.start*Ue,gt=(Be.start+Be.count)*Ue;ne!==null&&(Qe=Math.max(Qe,ne.start*Ue),gt=Math.min(gt,(ne.start+ne.count)*Ue)),xe!==null?(Qe=Math.max(Qe,0),gt=Math.min(gt,xe.count)):Re!=null&&(Qe=Math.max(Qe,0),gt=Math.min(gt,Re.count));let Ot=gt-Qe;if(Ot<0||Ot===1/0)return;he.setup(O,H,Me,k,xe);let At,yt=ge;if(xe!==null&&(At=w.get(xe),yt=Pe,yt.setIndex(At)),O.isMesh)H.wireframe===!0?(te.setLineWidth(H.wireframeLinewidth*Ie()),yt.setMode(E.LINES)):yt.setMode(E.TRIANGLES);else if(O.isLine){let De=H.linewidth;De===void 0&&(De=1),te.setLineWidth(De*Ie()),O.isLineSegments?yt.setMode(E.LINES):O.isLineLoop?yt.setMode(E.LINE_LOOP):yt.setMode(E.LINE_STRIP)}else O.isPoints?yt.setMode(E.POINTS):O.isSprite&&yt.setMode(E.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))yt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let De=O._multiDrawStarts,Rt=O._multiDrawCounts,it=O._multiDrawCount,Na=xe?w.get(xe).bytesPerElement:1,vr=ce.get(H).currentProgram.getUniforms();for(let Ba=0;Ba<it;Ba++)vr.setValue(E,"_gl_DrawID",Ba),yt.render(De[Ba]/Na,Rt[Ba])}else if(O.isInstancedMesh)yt.renderInstances(Qe,Ot,O.count);else if(k.isInstancedBufferGeometry){let De=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Rt=Math.min(k.instanceCount,De);yt.renderInstances(Qe,Ot,Rt)}else yt.render(Qe,Ot)};function Mt(b,P,k){b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=ba,b.needsUpdate=!0,Ju(b,P,k),b.side=Ci,b.needsUpdate=!0,Ju(b,P,k),b.side=mn):Ju(b,P,k)}this.compile=function(b,P,k=null){k===null&&(k=b),c=Ee.get(k),c.init(P),v.push(c),k.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),b!==k&&b.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),c.setupLights();let H=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ne=O.material;if(ne)if(Array.isArray(ne))for(let pe=0;pe<ne.length;pe++){let Me=ne[pe];Mt(Me,k,O),H.add(Me)}else Mt(ne,k,O),H.add(ne)}),c=v.pop(),H},this.compileAsync=function(b,P,k=null){let H=this.compile(b,P,k);return new Promise(O=>{function ne(){if(H.forEach(function(pe){ce.get(pe).currentProgram.isReady()&&H.delete(pe)}),H.size===0){O(b);return}setTimeout(ne,10)}me.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let ct=null;function ti(b){ct&&ct(b)}function Un(){ws.stop()}function n0(){ws.start()}let ws=new mb;ws.setAnimationLoop(ti),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(b){ct=b,se.setAnimationLoop(b),b===null?ws.stop():ws.start()},se.addEventListener("sessionstart",Un),se.addEventListener("sessionend",n0),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(P),P=se.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,P,I),c=Ee.get(b,v.length),c.init(P),v.push(c),j.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),vt.setFromProjectionMatrix(j,An,P.reversedDepth),J=this.localClippingEnabled,tt=re.init(this.clippingPlanes,J),g=X.get(b,m.length),g.init(),m.push(g),se.enabled===!0&&se.isPresenting===!0){let ne=y.xr.getDepthSensingMesh();ne!==null&&Rh(ne,P,-1/0,y.sortObjects)}Rh(b,P,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(le,de),W=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,W&&Ae.addToRenderList(g,b),this.info.render.frame++,tt===!0&&re.beginShadows();let k=c.state.shadowsArray;Le.render(k,b,P),tt===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,O=g.transmissive;if(c.setupLights(),P.isArrayCamera){let ne=P.cameras;if(O.length>0)for(let pe=0,Me=ne.length;pe<Me;pe++){let xe=ne[pe];s0(H,O,b,xe)}W&&Ae.render(b);for(let pe=0,Me=ne.length;pe<Me;pe++){let xe=ne[pe];i0(g,b,xe,xe.viewport)}}else O.length>0&&s0(H,O,b,P),W&&Ae.render(b),i0(g,b,P);I!==null&&A===0&&(ye.updateMultisampleRenderTarget(I),ye.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(y,b,P),he.resetDefaultState(),C=-1,M=null,v.pop(),v.length>0?(c=v[v.length-1],tt===!0&&re.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Rh(b,P,k,H){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)c.pushLight(b),b.castShadow&&c.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||vt.intersectsSprite(b)){H&&Ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let pe=F.update(b),Me=b.material;Me.visible&&g.push(b,pe,Me,k,Ne.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||vt.intersectsObject(b))){let pe=F.update(b),Me=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ne.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ne.copy(pe.boundingSphere.center)),Ne.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(Me)){let xe=pe.groups;for(let Ue=0,Be=xe.length;Ue<Be;Ue++){let Re=xe[Ue],Qe=Me[Re.materialIndex];Qe&&Qe.visible&&g.push(b,pe,Qe,k,Ne.z,Re)}}else Me.visible&&g.push(b,pe,Me,k,Ne.z,null)}}let ne=b.children;for(let pe=0,Me=ne.length;pe<Me;pe++)Rh(ne[pe],P,k,H)}function i0(b,P,k,H){let O=b.opaque,ne=b.transmissive,pe=b.transparent;c.setupLightsView(k),tt===!0&&re.setGlobalState(y.clippingPlanes,k),H&&te.viewport(R.copy(H)),O.length>0&&Ku(O,P,k),ne.length>0&&Ku(ne,P,k),pe.length>0&&Ku(pe,P,k),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function s0(b,P,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[H.id]===void 0&&(c.state.transmissionRenderTarget[H.id]=new Jn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?ko:Dn,minFilter:Ls,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ne=c.state.transmissionRenderTarget[H.id],pe=H.viewport||R;ne.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);let Me=y.getRenderTarget(),xe=y.getActiveCubeFace(),Ue=y.getActiveMipmapLevel();y.setRenderTarget(ne),y.getClearColor(G),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),W&&Ae.render(k);let Be=y.toneMapping;y.toneMapping=wi;let Re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),c.setupLightsView(H),tt===!0&&re.setGlobalState(y.clippingPlanes,H),Ku(b,k,H),ye.updateMultisampleRenderTarget(ne),ye.updateRenderTargetMipmap(ne),me.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let gt=0,Ot=P.length;gt<Ot;gt++){let At=P[gt],yt=At.object,De=At.geometry,Rt=At.material,it=At.group;if(Rt.side===mn&&yt.layers.test(H.layers)){let Na=Rt.side;Rt.side=ba,Rt.needsUpdate=!0,r0(yt,k,H,De,Rt,it),Rt.side=Na,Rt.needsUpdate=!0,Qe=!0}}Qe===!0&&(ye.updateMultisampleRenderTarget(ne),ye.updateRenderTargetMipmap(ne))}y.setRenderTarget(Me,xe,Ue),y.setClearColor(G,K),Re!==void 0&&(H.viewport=Re),y.toneMapping=Be}function Ku(b,P,k){let H=P.isScene===!0?P.overrideMaterial:null;for(let O=0,ne=b.length;O<ne;O++){let pe=b[O],Me=pe.object,xe=pe.geometry,Ue=pe.group,Be=pe.material;Be.allowOverride===!0&&H!==null&&(Be=H),Me.layers.test(k.layers)&&r0(Me,P,k,xe,Be,Ue)}}function r0(b,P,k,H,O,ne){b.onBeforeRender(y,P,k,H,O,ne),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(y,P,k,H,b,ne),O.transparent===!0&&O.side===mn&&O.forceSinglePass===!1?(O.side=ba,O.needsUpdate=!0,y.renderBufferDirect(k,P,H,O,b,ne),O.side=Ci,O.needsUpdate=!0,y.renderBufferDirect(k,P,H,O,b,ne),O.side=mn):y.renderBufferDirect(k,P,H,O,b,ne),b.onAfterRender(y,P,k,H,O,ne)}function Ju(b,P,k){P.isScene!==!0&&(P=Te);let H=ce.get(b),O=c.state.lights,ne=c.state.shadowsArray,pe=O.state.version,Me=Z.getParameters(b,O.state,ne,P,k),xe=Z.getProgramCacheKey(Me),Ue=H.programs;H.environment=b.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(b.isMeshStandardMaterial?ut:at).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",Q),Ue=new Map,H.programs=Ue);let Be=Ue.get(xe);if(Be!==void 0){if(H.currentProgram===Be&&H.lightsStateVersion===pe)return l0(b,Me),Be}else Me.uniforms=Z.getUniforms(b),b.onBeforeCompile(Me,y),Be=Z.acquireProgram(Me,xe),Ue.set(xe,Be),H.uniforms=Me.uniforms;let Re=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=re.uniform),l0(b,Me),H.needsLights=Ib(b),H.lightsStateVersion=pe,H.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.directionalShadowMap.value=O.state.directionalShadowMap,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotShadowMap.value=O.state.spotShadowMap,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMap.value=O.state.pointShadowMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Be,H.uniformsList=null,Be}function o0(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=Xo.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function l0(b,P){let k=ce.get(b);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function wb(b,P,k,H,O){P.isScene!==!0&&(P=Te),ye.resetTextureUnits();let ne=P.fog,pe=H.isMeshStandardMaterial?P.environment:null,Me=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:lr,xe=(H.isMeshStandardMaterial?ut:at).get(H.envMap||pe),Ue=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Be=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!k.morphAttributes.position,Qe=!!k.morphAttributes.normal,gt=!!k.morphAttributes.color,Ot=wi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ot=y.toneMapping);let At=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,yt=At!==void 0?At.length:0,De=ce.get(H),Rt=c.state.lights;if(tt===!0&&(J===!0||b!==M)){let ga=b===M&&H.id===C;re.setState(H,b,ga)}let it=!1;H.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Rt.state.version||De.outputColorSpace!==Me||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==xe||H.fog===!0&&De.fog!==ne||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==re.numPlanes||De.numIntersection!==re.numIntersection)||De.vertexAlphas!==Ue||De.vertexTangents!==Be||De.morphTargets!==Re||De.morphNormals!==Qe||De.morphColors!==gt||De.toneMapping!==Ot||De.morphTargetsCount!==yt)&&(it=!0):(it=!0,De.__version=H.version);let Na=De.currentProgram;it===!0&&(Na=Ju(H,P,O));let vr=!1,Ba=!1,Yo=!1,Dt=Na.getUniforms(),en=De.uniforms;if(te.useProgram(Na.program)&&(vr=!0,Ba=!0,Yo=!0),H.id!==C&&(C=H.id,Ba=!0),vr||M!==b){te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Dt.setValue(E,"projectionMatrix",b.projectionMatrix),Dt.setValue(E,"viewMatrix",b.matrixWorldInverse);let Ca=Dt.map.cameraPosition;Ca!==void 0&&Ca.setValue(E,ve.setFromMatrixPosition(b.matrixWorld)),ue.logarithmicDepthBuffer&&Dt.setValue(E,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Dt.setValue(E,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ba=!0,Yo=!0)}if(O.isSkinnedMesh){Dt.setOptional(E,O,"bindMatrix"),Dt.setOptional(E,O,"bindMatrixInverse");let ga=O.skeleton;ga&&(ga.boneTexture===null&&ga.computeBoneTexture(),Dt.setValue(E,"boneTexture",ga.boneTexture,ye))}O.isBatchedMesh&&(Dt.setOptional(E,O,"batchingTexture"),Dt.setValue(E,"batchingTexture",O._matricesTexture,ye),Dt.setOptional(E,O,"batchingIdTexture"),Dt.setValue(E,"batchingIdTexture",O._indirectTexture,ye),Dt.setOptional(E,O,"batchingColorTexture"),O._colorsTexture!==null&&Dt.setValue(E,"batchingColorTexture",O._colorsTexture,ye));let tn=k.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&ie.update(O,k,Na),(Ba||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,Dt.setValue(E,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(en.envMap.value=xe,en.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(en.envMapIntensity.value=P.environmentIntensity),Ba&&(Dt.setValue(E,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&Eb(en,Yo),ne&&H.fog===!0&&$.refreshFogUniforms(en,ne),$.refreshMaterialUniforms(en,H,V,ee,c.state.transmissionRenderTarget[b.id]),Xo.upload(E,o0(De),en,ye)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Xo.upload(E,o0(De),en,ye),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Dt.setValue(E,"center",O.center),Dt.setValue(E,"modelViewMatrix",O.modelViewMatrix),Dt.setValue(E,"normalMatrix",O.normalMatrix),Dt.setValue(E,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let ga=H.uniformsGroups;for(let Ca=0,Dh=ga.length;Ca<Dh;Ca++){let Es=ga[Ca];qe.update(Es,Na),qe.bind(Es,Na)}}return Na}function Eb(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function Ib(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,P,k){let H=ce.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ce.get(b.texture).__webglTexture=P,ce.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let k=ce.get(b);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0};let Rb=E.createFramebuffer();this.setRenderTarget=function(b,P=0,k=0){I=b,T=P,A=k;let H=!0,O=null,ne=!1,pe=!1;if(b){let xe=ce.get(b);if(xe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(E.FRAMEBUFFER,null),H=!1;else if(xe.__webglFramebuffer===void 0)ye.setupRenderTarget(b);else if(xe.__hasExternalTextures)ye.rebindTextures(b,ce.get(b.texture).__webglTexture,ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Re=b.depthTexture;if(xe.__boundDepthTexture!==Re){if(Re!==null&&ce.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(b)}}let Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(pe=!0);let Be=ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[P])?O=Be[P][k]:O=Be[P],ne=!0):b.samples>0&&ye.useMultisampledRTT(b)===!1?O=ce.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[k]:O=Be,R.copy(b.viewport),D.copy(b.scissor),z=b.scissorTest}else R.copy(Se).multiplyScalar(V).floor(),D.copy(ze).multiplyScalar(V).floor(),z=lt;if(k!==0&&(O=Rb),te.bindFramebuffer(E.FRAMEBUFFER,O)&&H&&te.drawBuffers(b,O),te.viewport(R),te.scissor(D),te.setScissorTest(z),ne){let xe=ce.get(b.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,xe.__webglTexture,k)}else if(pe){let xe=P;for(let Ue=0;Ue<b.textures.length;Ue++){let Be=ce.get(b.textures[Ue]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,k,xe)}}else if(b!==null&&k!==0){let xe=ce.get(b.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,xe.__webglTexture,k)}C=-1},this.readRenderTargetPixels=function(b,P,k,H,O,ne,pe,Me=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){te.bindFramebuffer(E.FRAMEBUFFER,xe);try{let Ue=b.textures[Me],Be=Ue.format,Re=Ue.type;if(!ue.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-H&&k>=0&&k<=b.height-O&&(b.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Me),E.readPixels(P,k,H,O,we.convert(Be),we.convert(Re),ne))}finally{let Ue=I!==null?ce.get(I).__webglFramebuffer:null;te.bindFramebuffer(E.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,P,k,H,O,ne,pe,Me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe)if(P>=0&&P<=b.width-H&&k>=0&&k<=b.height-O){te.bindFramebuffer(E.FRAMEBUFFER,xe);let Ue=b.textures[Me],Be=Ue.format,Re=Ue.type;if(!ue.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.bufferData(E.PIXEL_PACK_BUFFER,ne.byteLength,E.STREAM_READ),b.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Me),E.readPixels(P,k,H,O,we.convert(Be),we.convert(Re),0);let gt=I!==null?ce.get(I).__webglFramebuffer:null;te.bindFramebuffer(E.FRAMEBUFFER,gt);let Ot=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await V1(E,Ot,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ne),E.deleteBuffer(Qe),E.deleteSync(Ot),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,k=0){let H=Math.pow(2,-k),O=Math.floor(b.image.width*H),ne=Math.floor(b.image.height*H),pe=P!==null?P.x:0,Me=P!==null?P.y:0;ye.setTexture2D(b,0),E.copyTexSubImage2D(E.TEXTURE_2D,k,0,0,pe,Me,O,ne),te.unbindTexture()};let Db=E.createFramebuffer(),Ub=E.createFramebuffer();this.copyTextureToTexture=function(b,P,k=null,H=null,O=0,ne=null){ne===null&&(O!==0?(Uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=O,O=0):ne=0);let pe,Me,xe,Ue,Be,Re,Qe,gt,Ot,At=b.isCompressedTexture?b.mipmaps[ne]:b.image;if(k!==null)pe=k.max.x-k.min.x,Me=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,Ue=k.min.x,Be=k.min.y,Re=k.isBox3?k.min.z:0;else{let tn=Math.pow(2,-O);pe=Math.floor(At.width*tn),Me=Math.floor(At.height*tn),b.isDataArrayTexture?xe=At.depth:b.isData3DTexture?xe=Math.floor(At.depth*tn):xe=1,Ue=0,Be=0,Re=0}H!==null?(Qe=H.x,gt=H.y,Ot=H.z):(Qe=0,gt=0,Ot=0);let yt=we.convert(P.format),De=we.convert(P.type),Rt;P.isData3DTexture?(ye.setTexture3D(P,0),Rt=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ye.setTexture2DArray(P,0),Rt=E.TEXTURE_2D_ARRAY):(ye.setTexture2D(P,0),Rt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);let it=E.getParameter(E.UNPACK_ROW_LENGTH),Na=E.getParameter(E.UNPACK_IMAGE_HEIGHT),vr=E.getParameter(E.UNPACK_SKIP_PIXELS),Ba=E.getParameter(E.UNPACK_SKIP_ROWS),Yo=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,At.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,At.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ue),E.pixelStorei(E.UNPACK_SKIP_ROWS,Be),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Re);let Dt=b.isDataArrayTexture||b.isData3DTexture,en=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let tn=ce.get(b),ga=ce.get(P),Ca=ce.get(tn.__renderTarget),Dh=ce.get(ga.__renderTarget);te.bindFramebuffer(E.READ_FRAMEBUFFER,Ca.__webglFramebuffer),te.bindFramebuffer(E.DRAW_FRAMEBUFFER,Dh.__webglFramebuffer);for(let Es=0;Es<xe;Es++)Dt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(b).__webglTexture,O,Re+Es),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(P).__webglTexture,ne,Ot+Es)),E.blitFramebuffer(Ue,Be,pe,Me,Qe,gt,pe,Me,E.DEPTH_BUFFER_BIT,E.NEAREST);te.bindFramebuffer(E.READ_FRAMEBUFFER,null),te.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||ce.has(b)){let tn=ce.get(b),ga=ce.get(P);te.bindFramebuffer(E.READ_FRAMEBUFFER,Db),te.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ub);for(let Ca=0;Ca<xe;Ca++)Dt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,tn.__webglTexture,O,Re+Ca):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,tn.__webglTexture,O),en?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ga.__webglTexture,ne,Ot+Ca):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ga.__webglTexture,ne),O!==0?E.blitFramebuffer(Ue,Be,pe,Me,Qe,gt,pe,Me,E.COLOR_BUFFER_BIT,E.NEAREST):en?E.copyTexSubImage3D(Rt,ne,Qe,gt,Ot+Ca,Ue,Be,pe,Me):E.copyTexSubImage2D(Rt,ne,Qe,gt,Ue,Be,pe,Me);te.bindFramebuffer(E.READ_FRAMEBUFFER,null),te.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else en?b.isDataTexture||b.isData3DTexture?E.texSubImage3D(Rt,ne,Qe,gt,Ot,pe,Me,xe,yt,De,At.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(Rt,ne,Qe,gt,Ot,pe,Me,xe,yt,At.data):E.texSubImage3D(Rt,ne,Qe,gt,Ot,pe,Me,xe,yt,De,At):b.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ne,Qe,gt,pe,Me,yt,De,At.data):b.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ne,Qe,gt,At.width,At.height,yt,At.data):E.texSubImage2D(E.TEXTURE_2D,ne,Qe,gt,pe,Me,yt,De,At);E.pixelStorei(E.UNPACK_ROW_LENGTH,it),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Na),E.pixelStorei(E.UNPACK_SKIP_PIXELS,vr),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ba),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Yo),ne===0&&P.generateMipmaps&&E.generateMipmap(Rt),te.unbindTexture()},this.initRenderTarget=function(b){ce.get(b).__webglFramebuffer===void 0&&ye.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ye.setTextureCube(b,0):b.isData3DTexture?ye.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ye.setTexture2DArray(b,0):ye.setTexture2D(b,0),te.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,te.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),a.unpackColorSpace=nt._getUnpackColorSpace()}};var Yu=new B;function xn(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Yu.copy(e),Yu[n]=0,Yu.normalize();let u=.5*r/(r+o),f=1-Yu.angleTo(t)/l;return Math.sign(Yu[a])===1?f*u:o/(r+o)+u+u*(1-f)}var Lh=class t extends Qn{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,u=new B,f=new B(e,a,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=h.length/6,_=new B,g=.5/r;for(let c=0,m=0;c<h.length;c+=3,m+=2)switch(l.fromArray(h,c),u.copy(l),u.x-=Math.sign(u.x)*g,u.y-=Math.sign(u.y)*g,u.z-=Math.sign(u.z)*g,u.normalize(),h[c+0]=f.x*Math.sign(l.x)+u.x*s,h[c+1]=f.y*Math.sign(l.y)+u.y*s,h[c+2]=f.z*Math.sign(l.z)+u.z*s,d[c+0]=u.x,d[c+1]=u.y,d[c+2]=u.z,Math.floor(c/x)){case 0:_.set(1,0,0),p[m+0]=xn(_,u,"z","y",s,n),p[m+1]=1-xn(_,u,"y","z",s,a);break;case 1:_.set(-1,0,0),p[m+0]=1-xn(_,u,"z","y",s,n),p[m+1]=1-xn(_,u,"y","z",s,a);break;case 2:_.set(0,1,0),p[m+0]=1-xn(_,u,"x","z",s,e),p[m+1]=xn(_,u,"z","x",s,n);break;case 3:_.set(0,-1,0),p[m+0]=1-xn(_,u,"x","z",s,e),p[m+1]=1-xn(_,u,"z","x",s,n);break;case 4:_.set(0,0,1),p[m+0]=1-xn(_,u,"x","y",s,e),p[m+1]=1-xn(_,u,"y","x",s,a);break;case 5:_.set(0,0,-1),p[m+0]=xn(_,u,"x","y",s,e),p[m+1]=1-xn(_,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var Ah=(t,e)=>Math.max(-e,Math.min(e,t)),$x=Math.PI/180;function _b(t){let e=new Ch({canvas:t,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),a=new wu,n=new cr(-3,3,2,-2,.1,50),i=new Set,s=new Set;function r(W,Ie=.12,E=.48){let be=new Pu({color:W,metalness:Ie,roughness:E,side:mn});return i.add(be),be}let o=r(575918,.33,.28),l=r(7733216),u=r(15988984),f=r(2107442,.39),h=r(527634),d=r(1448222,.02,.85),p=r(10135989,.65),x=r(5462624,.6),_=r(16756281,.45);function g(W,Ie,E,be=0,me=0,ue=0){let te=new Oa(Ie,E);return te.position.set(be,me,ue),W.add(te),te}function c(W,Ie,E,be,me,ue,te,Fe,ce=0){return g(W,ce?new Lh(ue,te,Fe,2,ce):new Qn(ue,te,Fe),Ie,E,be,me)}function m(W,Ie,E,be,me){let ue=new B(...E),te=new B(...be),Fe=g(W,new Ru(me,me,ue.distanceTo(te),10),Ie);return Fe.position.lerpVectors(ue,te,.5),Fe.quaternion.setFromUnitVectors(new B(0,1,0),te.sub(ue).normalize()),Fe}function v(W,Ie,E,be,me,ue,te){return g(W,new Uu(ue,te,8,48),Ie,E,be,me)}function y(W,Ie,E,be,me,ue,te,Fe,ce=!1){let ye=document.createElement("canvas");ye.width=512,ye.height=128;let at=ye.getContext("2d");at.font="italic 900 128px Arial",Ie.length===2&&at.setTransform(2.7,0,0,1,-435,0),at.fillStyle=E,at.textAlign="center",at.fillText(Ie,252,110,475);let ut=new Fo(ye);ut.colorSpace=Ma,s.add(ut);let w=new Ms({map:ut,transparent:!0,depthWrite:!1});i.add(w);let S=g(W,new bs(te,Fe),w,be,me,ue);return ce?S.rotation.set(-Math.PI/2,0,-Math.PI/2):ue<0&&(S.rotation.y=Math.PI),S}function L(W,Ie,E,be=0){let me=[],ue=[];for(let[ye,at,ut,w]of E)for(let[S,F]of[[at,-w*.83],[at,w*.83],[at+.04,w],[ut-.07,w],[ut,w*.72],[ut,-w*.72],[ut-.07,-w],[at+.04,-w]])me.push(ye,S,F);let te=me.length/3-8;for(let ye=0;ye<te;ye++){let at=ye%8===7?ye-7:ye+1;ue.push(ye,at,ye+8,ye+8,at,at+8)}for(let ye=1;ye<7;ye++)ue.push(0,ye+1,ye,te,te+ye,te+ye+1);let Fe=new ja;Fe.setAttribute("position",new kt(me,3)),Fe.setIndex(ue);let ce=Fe.toNonIndexed();return Fe.dispose(),ce.computeVertexNormals(),g(W,ce,Ie,0,0,be)}let T=new wn;a.add(T);let A=[];for(let W of[-1,1])for(let Ie of[-1.23,1.22]){let E=new wn;E.position.set(Ie,.362,W*.91),a.add(E);let be=new wn;E.add(be),A.push({hub:E,rotor:be,x:Ie,sign:W});let me=Ie<0?.32:.37,ue=[[.205,-.44],[.24,-.5],[.318,-.5],[.353,-.42],[.362,-.29],[.362,.29],[.353,.42],[.318,.5],[.24,.5],[.205,.44],[.205,-.44]];g(be,new Du(ue.map(([Fe,ce])=>new Ye(Fe,ce*me)),56),d).rotation.x=Math.PI/2;let te=W*me*.49;v(be,x,0,0,te,.21,.014),v(be,_,0,0,te*1.035,.296,.005),v(be,f,0,0,te*1.03,.265,.005),m(be,h,[0,0,-.105],[0,0,.105],.209),m(be,x,[0,0,W*.105],[0,0,W*.12],.147);for(let Fe=0;Fe<8;Fe++){let ce=Fe*Math.PI/4;m(be,f,[0,0,te*1.15],[Math.cos(ce)*.205,Math.sin(ce)*.205,te],.021)}m(be,p,[0,0,te],[0,0,te*1.18],.066),m(be,_,[0,0,te*1.18],[0,0,te*1.24],.037),c(be,u,0,.283,te*1.05,.082,.015,.005);for(let Fe of[-.32,.32])for(let ce of[.2,.48])m(T,f,[Ie+Fe,ce,.23*W],[Ie,ce*.7+.1,.89*W],.022);m(T,p,[Ie,.56,.2*W],[Ie,.25,.8*W],.016),m(T,_,[Ie,.56,.2*W],[Ie,.465,.38*W],.035)}c(T,h,.19,.109,0,2.06,.08,1.44,.025),L(T,o,[[-2.06,.205,.34,.115],[-1.71,.23,.45,.165],[-.78,.195,.65,.265],[-.43,.15,.7,.345],[-.19,.15,.61,.35]]);let I=c(T,h,-1.28,.535,0,1.52,.014,.097);I.rotation.z=.213,c(T,f,.17,.32,0,1.25,.4,.71,.12),c(T,h,.04,.543,0,.66,.09,.51,.04),c(T,h,.34,.655,0,.12,.54,.4,.05).rotation.z=-.22,v(T,x,-.178,.69,0,.123,.019).rotation.y=Math.PI/2,m(T,f,[-.35,.56,0],[-.18,.69,0],.021),L(T,o,[[.49,.22,.81,.33],[.87,.18,.79,.34],[1.54,.2,.45,.18]]),c(T,f,1.25,.22,0,.64,.22,.42,.035);for(let W of[-1,1])L(T,o,[[-.63,.16,.49,.154],[-.5,.16,.57,.191],[.5,.16,.57,.191],[.83,.16,.36,.12]],.514*W),c(T,h,-.637,.325,.51*W,.012,.18,.237,.005),c(T,f,0,.175,.703*W,1.15,.075,.03),c(T,l,-.04,.485,.707*W,.93,.016,.009),y(T,"BULLZ","#081820",-.036,.355,.71*W,.8,.186),c(T,o,.006,.605,.313*W,.63,.08,.089,.035),m(T,f,[.48,.45,.304*W],[.46,1.092,.182*W],.035),m(T,f,[.45,1.035,.17*W],[1.3,.39,.24*W],.024),m(T,p,[.44,.76,.3*W],[-.18,.53,.33*W],.017),c(T,h,1.505,.675,W*.187,.055,.85,.04).rotation.z=-.25,c(T,o,1.682,.959,W*.82,.588,.43,.036,.018),c(T,f,1.682,1.13,W*.839,.585,.09,.012),y(T,"24","#081820",1.68,.907,W*.843,.37,.236),c(T,o,-1.927,.184,W*1.002,.486,.245,.032,.012),c(T,f,-1.899,.087,W*1.021,.57,.056,.01),c(T,h,-1.813,.215,W*.648,.218,.046,.684).rotation.z=.43,c(T,o,-1.721,.282,W*.652,.074,.018,.68).rotation.z=.43,m(T,h,[-1.75,.35,W*.126],[-1.93,.11,W*.287],.022),m(T,h,[-.32,.62,W*.25],[-.37,.73,W*.486],.012),c(T,o,-.37,.734,W*.5,.115,.068,.14,.03);m(T,f,[.46,1.092,-.182],[.46,1.092,.182],.035),c(T,h,1.612,.907,0,.406,.075,1.636,.022).rotation.z=.21,c(T,f,1.878,1.067,0,.176,.062,1.635).rotation.z=.48,c(T,l,1.96,1.113,0,.032,.021,1.63),c(T,h,-1.97,.104,0,.434,.06,2.026,.025).rotation.z=.14,c(T,o,-2.179,.086,0,.031,.029,1.99),c(T,u,-1.29,.551,0,.356,.018,.265).rotation.z=.213,y(T,"24","#071717",-1.29,.565,0,.224,.273,!0).rotateOnWorldAxis(new B(0,0,1),.213);let M=new Bu(14412538,7438489,1.6);a.add(M);for(let[W,Ie,E,be,me]of[[-4,7,4,2.65,16777215],[1,3,-5,3,12706559],[3,2,3,.8,11272171]]){let ue=new Fu(me,be);ue.position.set(W,Ie,E),a.add(ue)}let R=document.createElement("canvas");R.width=R.height=128;let D=R.getContext("2d"),z=D.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"rgba(0,0,0,.95)"),z.addColorStop(.6,"rgba(0,0,0,.65)"),z.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=z,D.fillRect(0,0,128,128);let G=new Fo(R);s.add(G);let K=new Ms({map:G,transparent:!0,depthWrite:!1});i.add(K);function q(W,Ie,E,be){g(a,new bs(E,be),K,W,.003,Ie).rotation.x=-Math.PI/2}q(0,0,5.45,2.94);for(let W of A)q(W.x,W.hub.position.z,1.12,.68);let ee=-.71,V=.434,le=1,de=!0,Se,ze={},lt,vt=0,tt=0,J=matchMedia("(prefers-reduced-motion: reduce)");function j(){let{clientWidth:W,clientHeight:Ie}=t;!W||!Ie||(le=W/Ie,e.setPixelRatio(Math.min(devicePixelRatio,1.8)),e.setSize(W,Ie,!1),de=!0)}let ve=new ResizeObserver(j);ve.observe(t),j();function Ne(){n.position.set(Math.sin(ee)*Math.cos(V)*8,Math.sin(V)*8+.5,Math.cos(ee)*Math.cos(V)*8),n.lookAt(0,.5,0);let W=4.65*Math.abs(Math.cos(ee))+2.35*Math.abs(Math.sin(ee)),Ie=4.65*Math.abs(Math.sin(ee))+2.35*Math.abs(Math.cos(ee)),E=Math.max(W/le,Ie*Math.sin(V)+1.25*Math.cos(V));n.top=E*.5,n.bottom=-n.top,n.right=n.top*le,n.left=-n.right,n.updateProjectionMatrix()}t.onpointerdown=W=>{t.setPointerCapture(W.pointerId),Se=[W.clientX,W.clientY]},t.onpointermove=W=>{Se&&(ee-=(W.clientX-Se[0])*.009,V=Math.min(1.56,Math.max(.09,V+(W.clientY-Se[1])*.007)),Se=[W.clientX,W.clientY],de=!0)},t.onlostpointercapture=()=>{Se=null};function Te(W){lt=requestAnimationFrame(Te);let Ie=Math.min(.12,(W-vt)/1e3);if(Ie<1/32)return;vt=W;let E=de;de&&Ne(),de=!1;function be(me,ue,te){Math.abs(me[ue]-te)<1e-4||(me[ue]+=(te-me[ue])*(J.matches?1:1-Math.exp(-Ie*10)),E=!0)}be(T.rotation,"x",Ah((ze.Roll||0)*.65,6)*$x),be(T.rotation,"z",-Ah((ze.Pitch||0)*.45,3)*$x),!J.matches&&ze.Speed&&(tt=(tt+Ah(ze.Speed,250)*Ie*.11)%(Math.PI*2),E=!0);for(let me of A){if(me.x<0){let ue=ze[me.sign>0?"Wheel Angle-R":"Wheel Angle-L"]??(ze["Steering Angle"]||0)/4;be(me.hub.rotation,"y",Ah(ue,38)*$x)}me.rotor.rotation.z=tt}E&&e.render(a,n)}return lt=requestAnimationFrame(Te),{update(W){ze=W},view(W){[ee,V]={orbit:[-.71,.434],side:[0,.14],top:[0,1.56]}[W],de=!0},dispose(){cancelAnimationFrame(lt),ve.disconnect(),a.traverse(W=>W.geometry?.dispose());for(let W of[...i,...s])W.dispose();e.dispose()}}}var bb="#5ce5c3",FR="#f7b568",zR="#79adff",kR="#b29cf9",t0=["Wheel Angle-L","Steering Angle","Wheel Angle-R","Roll","Pitch"],Cb={"Wheel Angle-L":"Left wheel","Wheel Angle-R":"Right wheel","Steering Angle":"Steering","Front BPT":"Front BPT","Rear BPT":"Rear BPT","Coolant Inlet":"Coolant inlet","Coolant Outlet":"Coolant outlet","Coolant Flow":"Coolant flow"},Tb=[{name:"Acceleration",icon:ls,fields:["Accel X","Accel Y","Accel Z"],color:bb},{name:"Angular velocity",icon:us,fields:["Gyro X","Gyro Y","Gyro Z"],color:zR}],Lb=[{name:"Brake pressure",icon:tu,fields:["Front BPT","Rear BPT"],color:FR},{name:"Powertrain",icon:au,fields:["Battery","Coolant Flow","Coolant Inlet","Coolant Outlet"],color:kR}],HR=["Speed","Gear",...t0,...[...Tb,...Lb].flatMap(t=>t.fields)],VR={"deg(s)":"\xB0","deg/s":"\xB0/s",Bar:"bar"},Zu=t=>VR[t?.unit]??t?.unit??"",Eh=t=>t?.samples.at(-1)?.[1],GR=t=>Cb[t?.name]||t?.name||"Channel",Sb=t=>JSON.stringify([t.frame,t.start,t.name]);function la(t,e=1){return t==null?"\u2014":typeof t=="number"?t.toFixed(e):String(t)}var wh=t=>["Speed","Gear"].includes(t?.name)?0:t?.unit==="g"?3:2,Ih=t=>la(Eh(t),wh(t)),a0=t=>t?.age==null?"Waiting for data":"Last sample "+la(t.age)+" s ago";function qR(){let[t,e]=(0,N.useState)(null),[a,n]=(0,N.useState)(!0);return(0,N.useEffect)(()=>{let i=!0,s;async function r(){try{let o=await fetch("/api/telemetry",{signal:AbortSignal.timeout(2500)});if(!o.ok)throw Error("KYC unavailable");let l=await o.json();i&&(e(l),n(!0))}catch{i&&n(!1)}i&&(s=setTimeout(r,document.hidden?1200:250))}return r(),()=>{i=!1,clearTimeout(s)}},[]),[t,a]}function XR(t){let e=Math.floor(performance.now()/250)/4+100,a={Speed:[83,41],Gear:[3,2],Battery:[12.5,.35],Roll:[0,5.5],Pitch:[0,3.3],"Steering Angle":[0,56],"Wheel Angle-R":[0,14],"Wheel Angle-L":[0,13],"Coolant Inlet":[62,4],"Coolant Outlet":[72,5],"Coolant Flow":[8,2],"Front BPT":[15,14],"Rear BPT":[11,10],"Accel Z":[1,.13]},n=t.channels.map((i,s)=>{let[r,o]=a[i.name]||[0,i.name.startsWith("Gyro")?26:.75],l=["Wheel Angle-L","Wheel Angle-R","Steering Angle"].includes(i.name),u=Array.from({length:180},(f,h)=>{let d=e-(179-h)*.25,p=l?Math.sin(d*1.3):.72*Math.sin(.51*d+s)+.22*Math.sin(1.17*d+s)+.06*Math.sin(3.29*d),x=r+o*p;return[d,i.name==="Gear"?Math.round(x):x]});return{...i,samples:u,fresh:!0,age:0}});return{...t,channels:n,source:"Preview",pit:"Preview",port:"",car:null,usb:!1,demo:!1,rssi:-68+Math.round(Math.sin(e)*2),snr:8.75,pps:.8,bps:176,rawBps:473.6,noise:-104,packets:Math.floor(e*.8),loss:0,lost:0,crc:0,rejected:0,age:e%1.25,latency:null,records:null}}function Ab({points:t,color:e,large:a=!1,mode:n="Lines",onHover:i,hover:s}){let r=t.filter(A=>typeof A[1]=="number");if(!r.length)return N.default.createElement("div",{className:"empty-line"});let o=r.map(A=>A[1]),l=Math.min(...o),u=Math.max(...o),f=u-l||Math.max(1,Math.abs(u)*.1);if(n==="Bars"){let A=Math.max(1,Math.abs(l),Math.abs(u)),C=100*o.at(-1)/A;return N.default.createElement("div",{className:"bar "+(l<0?"split":"")},N.default.createElement("i",{style:{background:e,left:l<0?Math.min(50,50+C/2)+"%":0,width:(l<0?Math.abs(C/2):C)+"%"}}))}if(n==="Numbers")return N.default.createElement("div",null);let h=a?1e3:132,d=a?140:36,p=a?12:4,x=r[0][0],_=r.at(-1)[0]-x,g=r.map(([A,I],C)=>[_?h*(A-x)/_:h,u===l?d/2:p+(d-p*2)*(u-I)/f]),c=g.map(([A,I])=>A.toFixed(2)+","+I.toFixed(2)).join(" "),m=s==null?r.length-1:g.reduce((A,I,C)=>Math.abs(I[0]-s*h)<Math.abs(g[A][0]-s*h)?C:A,0),[v,y]=g[m];function L(A){let I=A.currentTarget.getBoundingClientRect();i((A.clientX-I.left)/I.width)}let T="shade"+e.slice(1)+(a?"main":"spark");return N.default.createElement("div",{className:"trend "+(a?"big":""),onPointerMove:a?L:null,onPointerLeave:a?()=>i(null):null},N.default.createElement("svg",{viewBox:"0 0 "+h+" "+d,preserveAspectRatio:"none","aria-hidden":"true"},a&&N.default.createElement("defs",null,N.default.createElement("linearGradient",{id:T,x2:"0",y2:"100%"},N.default.createElement("stop",{offset:"0%",stopColor:e,stopOpacity:".26"}),N.default.createElement("stop",{offset:"100%",stopColor:e,stopOpacity:".015"}))),g.length>1&&N.default.createElement(N.default.Fragment,null,N.default.createElement("polygon",{points:g[0][0]+","+d+" "+c+" "+h+","+d,fill:a?"url(#"+T+")":e,opacity:a?1:.09}),N.default.createElement("polyline",{points:c,fill:"none",stroke:e,strokeWidth:a?2:1.6,vectorEffect:"non-scaling-stroke",strokeLinejoin:"round",strokeLinecap:"round"}))),N.default.createElement("span",{className:"point",style:{left:v/h*100+"%",top:y/d*100+"%",background:e}}),a&&s!=null&&N.default.createElement("div",{className:"cursor",style:{left:v/h*100+"%"}},N.default.createElement("b",{style:{right:s>.7?6:"auto"}},la(r[m][1],3)," \xB7 ",la(r[m][0],2),"s")))}function WR({group:t,lookup:e,choose:a,mode:n,selected:i}){let s=t.fields.map(o=>e[o]).filter(Boolean);if(!s.length)return null;let r=t.icon;return N.default.createElement("section",{className:"panel group",style:{"--tone":t.color,flexGrow:s.length+.8}},N.default.createElement("h2",null,N.default.createElement(r,{size:17}),t.name),s.map(o=>N.default.createElement("button",{key:o.id,className:"sensor "+(o.fresh?"":"stale ")+(o.id===i?"selected":""),onClick:()=>a(o),title:o.name+" \xB7 "+a0(o)},N.default.createElement("span",null,GR(o)),N.default.createElement(Ab,{mode:n,points:o.samples.slice(-36),color:t.color}),N.default.createElement("strong",null,Ih(o)," ",N.default.createElement("small",null,Zu(o))))))}function YR({lookup:t,choose:e,frozen:a}){let n=(0,N.useRef)(),i=(0,N.useRef)(),[s,r]=(0,N.useState)(!1),[o,l]=(0,N.useState)("orbit");(0,N.useEffect)(()=>{try{i.current=_b(n.current)}catch{r(!0)}return()=>i.current?.dispose()},[]),(0,N.useEffect)(()=>{i.current?.view(o)},[o]);let u={};for(let h of["Speed",...t0]){let d=t[h];d?.fresh&&typeof Eh(d)=="number"&&(u[h]=Eh(d))}a&&(u.Speed=0),(0,N.useEffect)(()=>i.current?.update(u),[t,a]);function f(h){let d=t[h];return N.default.createElement("button",{className:"primary "+(d?.fresh?"":"stale"),disabled:!d,title:a0(d),onClick:()=>e(d)},N.default.createElement("span",null,h),N.default.createElement("b",null,Ih(d))," ",N.default.createElement("small",null,Zu(d)))}return N.default.createElement("section",{className:"panel vehicle"},N.default.createElement("div",{className:"stage "+o},N.default.createElement("div",{className:"floor"}),s?N.default.createElement("img",{alt:"Formula car",src:"/car.png",style:{transform:"rotate("+(u.Roll||0)*.45+"deg)"}}):N.default.createElement("canvas",{ref:n,"aria-label":"Formula car, drag to orbit",title:"Drag to orbit \xB7 Wheels show speed and steering \xB7 Body shows roll and pitch"}),N.default.createElement("div",{className:"readouts"},f("Speed"),f("Gear")),!s&&N.default.createElement("div",{className:"views"},["orbit","side","top"].map(h=>N.default.createElement("button",{key:h,onClick:()=>{l(h),i.current?.view(h)},className:o===h?"active":""},h==="orbit"&&N.default.createElement(jl,{size:13}),h==="orbit"?"3D":h)))),N.default.createElement("div",{className:"attitude"},t0.map(h=>{let d=t[h];return N.default.createElement("button",{key:h,className:d?.fresh?"":"stale",disabled:!d,onClick:()=>e(d),title:a0(d)},N.default.createElement("span",null,Cb[h]||h),N.default.createElement("b",null,Ih(d),N.default.createElement("small",null,Zu(d))))})))}function ZR({channels:t,c:e,choose:a,count:n,setCount:i}){let[s,r]=(0,N.useState)(null),o=e?.samples.slice(-n)??[],l=o.map(f=>f[1]).filter(f=>typeof f=="number"),u=o.length?o.at(-1)[0]-o[0][0]:0;return N.default.createElement("section",{className:"panel history"},N.default.createElement("div",{className:"history-head"},N.default.createElement("h2",null,N.default.createElement($l,{size:17}),"History"),N.default.createElement("label",{className:"selector"},N.default.createElement("select",{"aria-label":"History sensor",value:e?.id||"",onChange:f=>a(t.find(h=>h.id===f.target.value))},t.map(f=>N.default.createElement("option",{key:f.id,value:f.id},f.name))),N.default.createElement(eu,{size:13})),N.default.createElement("span",{className:"summary"},l.length>0&&N.default.createElement(N.default.Fragment,null,"Min ",N.default.createElement("b",null,la(Math.min(...l),wh(e)))," Max ",N.default.createElement("b",null,la(Math.max(...l),wh(e)))," ",Zu(e))),N.default.createElement("div",{className:"ranges"},[30,60,180].map(f=>N.default.createElement("button",{className:f===n?"active":"",key:f,onClick:()=>i(f),title:"Last "+f+" samples"},f))," ",N.default.createElement("small",null,"pts"))),N.default.createElement("div",{className:"plot "+(l.length?"measured":"")},l.length>0&&N.default.createElement("div",{className:"y-axis"},[0,1,2].map(f=>{let h=Math.max(...l),d=Math.min(...l);return N.default.createElement("span",{key:f},d===h&&f!==1?"":la(h-f*(h-d)/2,wh(e)))})),l.length?N.default.createElement(Ab,{large:!0,color:bb,points:o,hover:s,onHover:r}):N.default.createElement("span",{className:"plot-empty"},o.length?String(Eh(e)??"No numeric values"):"Waiting for "+(e?.name||"sensor")+" data")),N.default.createElement("div",{className:"time "+(l.length?"measured":"")},[0,1,2,3,4,5].map(f=>N.default.createElement("span",{key:f},f===5?"Latest":u?la((f-5)*u/5,1)+" s":""))))}function KR({data:t}){let e=[["RSSI",la(t.rssi,0),"dBm","Last valid packet signal strength"],["SNR",la(t.snr),"dB","Last valid packet signal to noise ratio"],["Noise floor",la(t.noise),"dBm","Receiver channel noise"],["CAN data rate",la(t.bps),"bit/s","Decoded CAN data bytes, including test probes, over the last 10 s"],["LoRa payload",la(t.rawBps),"bit/s","Valid LoRa payload bytes including telemetry headers over 10 s, excluding RF overhead"],["Packet rate",la(t.pps),"pkt/s","Distinct received packets over the last 10 s"],["Packets",t.packets??"\u2014","","Received this KYC session"],["Loss",la(t.loss==null?null:100*t.loss,1),"%",(t.lost??0)+" missed by sequence number"],["CRC rejects",t.crc??"\u2014","","Cumulative count since ESP32 boot"]];return N.default.createElement("section",{className:"panel receiver"},N.default.createElement("h2",null,N.default.createElement(lu,{size:17}),"Receiver",N.default.createElement("span",{className:"status "+(t.pit==="Receiving"?"online":"")},t.port," ",t.pit)),N.default.createElement("div",{className:"signal-grid"},e.map(([a,n,i,s])=>N.default.createElement("div",{key:a,title:s},N.default.createElement("span",null,a),N.default.createElement("b",null,n," ",N.default.createElement("small",null,i))))))}function JR(t,e){try{return JSON.parse(localStorage.getItem("kyc."+t))??e}catch{return e}}function e0(t,e){let[a,n]=(0,N.useState)(()=>JR(t,e));return(0,N.useEffect)(()=>{try{localStorage.setItem("kyc."+t,JSON.stringify(a))}catch{}},[a]),[a,n]}function QR(){var R;let[t,e]=qR(),[a,n]=(0,N.useState)(!1),[i,s]=(0,N.useState)(null),[r,o]=e0("focus",""),[l,u]=e0("mode","Lines"),[f,h]=e0("count",60),[d,p]=(0,N.useState)(!1),[x,_]=(0,N.useState)(!1);(0,N.useEffect)(()=>{function D(){_(!!document.fullscreenElement)}function z(G){G.key==="Escape"&&p(!1)}return document.addEventListener("fullscreenchange",D),document.addEventListener("keydown",z),()=>{document.removeEventListener("fullscreenchange",D),document.removeEventListener("keydown",z)}},[]);let g=t&&!t.usb&&t.pit==="Disconnected"&&t.source!=="BIN File";if((0,N.useEffect)(()=>{g||(n(!1),s(D=>D?.source==="Preview"?null:D))},[g]),!t)return N.default.createElement("main",{className:"loading"},e?"Connecting to KYC\u2026":"KYC is offline. Open the dashboard from Bullz KYC.");let c=a&&g&&e,m=i??(c?XR(t):t),v=m.channels,y=Object.create(null);for(let D of v)y[R=D.name]??(y[R]=D);let L=v.filter(D=>!HR.includes(D.name)||y[D.name]!==D),T=v.find(D=>Sb(D)===r)??y.Speed??v[0],A=D=>o(Sb(D)),I=v.some(D=>D.fresh),C=e?i?"Frozen":c?"Preview":m.source==="BIN File"?m.paused?"Replay paused":"BIN replay":m.demo?"Radio demo":I?"Live":v.some(D=>D.samples.length)?"Stale":"Waiting for data":"KYC offline",M=D=>D.map(z=>N.default.createElement(WR,{key:z.name,group:z,lookup:y,mode:l,choose:A,selected:T?.id}));return N.default.createElement("main",{className:(e?"":"offline ")+(c?"preview":"")},N.default.createElement("header",null,N.default.createElement("div",{className:"brand"},N.default.createElement("div",{className:"mark"},N.default.createElement("i",null),N.default.createElement("i",null),N.default.createElement("i",null)),"BULLZ ",N.default.createElement("em",null,"KYC")),N.default.createElement("div",{className:"divider"}),N.default.createElement("span",{className:"page-name"},"Pit dashboard"),N.default.createElement("div",{className:"source "+(e&&I&&!c&&!i?"online":"")},N.default.createElement("i",null),C),N.default.createElement("div",{className:"actions"},g&&e&&N.default.createElement("button",{className:"preview-btn",onClick:()=>{s(null),n(!c)}},N.default.createElement(su,null),c?"Exit preview":"Preview"),N.default.createElement("button",{disabled:!e&&!i,onClick:()=>s(i?null:m)},i?N.default.createElement(ou,null):N.default.createElement(ru,null),i?"Resume":"Freeze"),N.default.createElement("button",{onClick:()=>p(!d),"aria-expanded":d},N.default.createElement(fu,null),N.default.createElement("span",null,"Display")),N.default.createElement("button",{title:"Full screen","aria-label":"Full screen",onClick:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},x?N.default.createElement(iu,null):N.default.createElement(nu,null))),d&&N.default.createElement(N.default.Fragment,null,N.default.createElement("div",{className:"dismiss",onClick:()=>p(!1)}),N.default.createElement("section",{className:"panel settings"},N.default.createElement("h2",null,"Display settings ",N.default.createElement("button",{onClick:()=>p(!1),"aria-label":"Close"},N.default.createElement(du,{size:16}))),N.default.createElement("p",null,"Channel display"),N.default.createElement("div",{className:"ranges"},["Lines","Bars","Numbers"].map(D=>N.default.createElement("button",{className:D===l?"active":"",key:D,onClick:()=>u(D)},D))),N.default.createElement("p",null,"Click a channel to inspect its history. Bars scale to the largest magnitude in the last 36 samples."),N.default.createElement("p",null,"Rates use the last 10 seconds. CAN counts decoded data bytes. LoRa includes telemetry headers. Signal values refer to the last valid packet."),N.default.createElement("button",{className:"reset",onClick:()=>{o(""),u("Lines"),h(60),p(!1)}},N.default.createElement(uu,{size:14}),"Restore defaults")))),!e&&N.default.createElement("div",{className:"alert"},N.default.createElement(cs,{size:15}),"KYC disconnected. Showing the last snapshot. Reopen the dashboard in KYC to reconnect."),N.default.createElement("div",{className:"upper"},N.default.createElement("div",{className:"stack"},M(Tb)),N.default.createElement(YR,{lookup:y,choose:A,frozen:!!i||!e}),N.default.createElement("div",{className:"stack"},M(Lb))),L.length>0&&N.default.createElement("section",{className:"panel extras"},L.map(D=>N.default.createElement("button",{key:D.id,className:D.fresh?"":"stale",onClick:()=>A(D)},D.name," ",N.default.createElement("b",null,Ih(D)," ",Zu(D))))),N.default.createElement("div",{className:"lower"},N.default.createElement(ZR,{channels:v,c:T,choose:A,count:f,setCount:h}),N.default.createElement(KR,{data:m})),N.default.createElement("footer",null,N.default.createElement("div",null,N.default.createElement(Ql,{size:14}),c?"Simulated values":m.source==="BIN File"?"BIN playback":m.source==="Radio"?"Pit radio":m.usb?"STM32 USB":"No source"),N.default.createElement("div",null,v.filter(D=>D.fresh).length," / ",v.length," channels fresh"),m.car&&N.default.createElement(N.default.Fragment,null,N.default.createElement("div",null,"Accepted ",N.default.createElement("b",null,m.car.tests)),N.default.createElement("div",null,"TxDone ",N.default.createElement("b",null,m.car.done)),N.default.createElement("div",null,"Faults ",N.default.createElement("b",null,m.car.faults))),m.latency!=null&&N.default.createElement("div",null,"Probe avg ",N.default.createElement("b",null,la(m.latency*1e3,0)," ms")),N.default.createElement("div",{className:"age"},N.default.createElement(cu,{size:14}),"Last packet ",m.age!=null?la(m.age)+" s ago":"\u2014"),N.default.createElement("div",null,"Rates \xB7 10 s")))}(0,Mb.createRoot)(document.getElementById("root")).render(N.default.createElement(QR,null));})();
