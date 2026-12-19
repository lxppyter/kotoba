var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return S(e.type,t,e.props)}function oe(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function se(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ce=/\/+/g;function le(e,t){return typeof e==`object`&&e&&e.key!=null?se(``+e.key):t.toString(36)}function ue(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function de(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,de(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+le(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(ce,`$&/`)+`/`),de(o,r,i,``,function(e){return e})):o!=null&&(oe(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ce,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+le(a,u),c+=de(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+le(a,u++),c+=de(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return de(ue(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function fe(e,t,n){if(e==null)return e;var r=[],i=0;return de(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function pe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var me=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function he(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,me)}catch(e){me(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function ge(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else he(ge.bind(null,e))}var _e={map:fe,forEach:function(e,t,n){fe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fe(e,function(){t++}),t},toArray:function(e){return fe(e,function(e){return e})||[]},only:function(e){if(!oe(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=_e,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=ge,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ie.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ie.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=oe,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:pe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=he,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function ie(){return g?!0:!(e.unstable_now()-x<re)}function S(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(S)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=S,ae=function(){se.postMessage(null)}}else ae=function(){_(S,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ie(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ae=Symbol.for(`react.element`),oe=Symbol.for(`react.transitional.element`),se=Symbol.for(`react.portal`),ce=Symbol.for(`react.fragment`),le=Symbol.for(`react.strict_mode`),ue=Symbol.for(`react.profiler`),de=Symbol.for(`react.consumer`),fe=Symbol.for(`react.context`),pe=Symbol.for(`react.forward_ref`),me=Symbol.for(`react.suspense`),he=Symbol.for(`react.suspense_list`),ge=Symbol.for(`react.memo`),_e=Symbol.for(`react.lazy`),ve=Symbol.for(`react.activity`),ye=Symbol.for(`react.legacy_hidden`),be=Symbol.for(`react.memo_cache_sentinel`),xe=Symbol.for(`react.view_transition`),C=Symbol.for(`react.recoverable`),w=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=w&&e[w]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ce:return`Fragment`;case ue:return`Profiler`;case le:return`StrictMode`;case me:return`Suspense`;case he:return`SuspenseList`;case ve:return`Activity`;case xe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case se:return`Portal`;case fe:return e.displayName||`Context`;case de:return(e._context.displayName||`Context`)+`.Consumer`;case pe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case ge:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case _e:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function D(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function O(e,t){Oe++,De[Oe]=e.current,e.current=t}var Ae=ke(null),je=ke(null),Me=ke(null),Ne=ke(null);function Pe(e,t){switch(O(Me,t),O(je,e),O(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}D(Ae),O(Ae,e)}function Fe(){D(Ae),D(je),D(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,O(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(O(je,e),O(Ae,n))}function Le(e){je.current===e&&(D(Ae),D(je)),Ne.current===e&&(D(Ne),sh._currentValue=Ee)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,k=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,at=null;function ot(e){if(typeof nt==`function`&&rt(e),at&&typeof at.setStrictMode==`function`)try{at.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,Lt=`__reactResources$`+At,Rt=`__reactMarker$`+At,zt=`__reactLoad$`+At;function Bt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map}}function A(e){e[Rt]=!0}function Gt(e){e[zt]=void 0}var Kt=new Set,qt={};function Jt(e,t){Yt(e,t),Yt(e+`Capture`,t)}function Yt(e,t){for(qt[e]=t,e=0;e<t.length;e++)Kt.add(t[e])}var Xt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Zt={},Qt={};function $t(e){return Ge.call(Qt,e)?!0:Ge.call(Zt,e)?!1:Xt.test(e)?Qt[e]=!0:(Zt[e]=!0,!1)}var j=!1;function en(){var e=j;return j=!1,e}function tn(e,t,n){if($t(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function nn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function rn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function an(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function on(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function sn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function cn(e){if(!e._valueTracker){var t=on(e)?`checked`:`value`;e._valueTracker=sn(e,t,``+e[t])}}function ln(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=on(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var un=/[\n"\\]/g;function dn(e){return e.replace(un,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function fn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+an(t)):e.value!==``+an(t)&&(e.value=``+an(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):mn(e,an(n)):o===`number`&&e.value==t?mn(e,an(e.value)):mn(e,an(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+an(s):e.removeAttribute(`name`)}function pn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){cn(e);return}n=n==null?``:``+an(n),t=t==null?n:``+an(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),cn(e)}function mn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function hn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+an(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function gn(e,t,n){t!=null&&(t=``+an(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+an(n)}function _n(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Te(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=an(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),cn(e)}function vn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var yn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function bn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||yn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function xn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,j=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(bn(e,i,r),j=!0)}else for(var a in t)t.hasOwnProperty(a)&&bn(e,a,t[a])}function Sn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Cn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),wn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tn(e){return wn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function En(){}var Dn=null;function On(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var kn=null,An=null;function jn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;switch(e=t.stateNode,t.type){case`input`:if(fn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+dn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Mt]||null;if(!i)throw Error(s(90));fn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&ln(r)}break;case`textarea`:gn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&hn(e,!!n.multiple,t,!1)}}}var Mn=!1;function Nn(e,t,n){if(Mn)return e(t,n);Mn=!0;try{return e(t)}finally{if(Mn=!1,(kn!==null||An!==null)&&(zd(),kn&&(t=kn,e=An,An=kn=null,jn(t),e)))for(t=0;t<e.length;t++)jn(e[t])}}function Pn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var Fn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,In=!1;if(Fn)try{var Ln={};Object.defineProperty(Ln,"passive",{get:function(){In=!0}}),window.addEventListener(`test`,Ln,Ln),window.removeEventListener(`test`,Ln,Ln)}catch{In=!1}var Rn=null,zn=null,Bn=null;function Vn(){if(Bn)return Bn;var e,t=zn,n=t.length,r,i=`value`in Rn?Rn.value:Rn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Bn=i.slice(e,1<r?1-r:void 0)}function Hn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Un(){return!0}function Wn(){return!1}function Gn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Un:Wn,this.isPropagationStopped=Wn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Un)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Un)},persist:function(){},isPersistent:Un}),t}var Kn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qn=Gn(Kn),Jn=S({},Kn,{view:0,detail:0}),Yn=Gn(Jn),Xn,Zn,Qn,$n=S({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ur,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Qn&&(Qn&&e.type===`mousemove`?(Xn=e.screenX-Qn.screenX,Zn=e.screenY-Qn.screenY):Zn=Xn=0,Qn=e),Xn)},movementY:function(e){return`movementY`in e?e.movementY:Zn}}),er=Gn($n),tr=Gn(S({},$n,{dataTransfer:0})),nr=Gn(S({},Jn,{relatedTarget:0})),rr=Gn(S({},Kn,{animationName:0,elapsedTime:0,pseudoElement:0})),ir=Gn(S({},Kn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ar=Gn(S({},Kn,{data:0})),or={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},sr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},cr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function lr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=cr[e])?!!t[e]:!1}function ur(){return lr}var dr=Gn(S({},Jn,{key:function(e){if(e.key){var t=or[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Hn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?sr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ur,charCode:function(e){return e.type===`keypress`?Hn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Hn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),fr=Gn(S({},$n,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),pr=Gn(S({},Kn,{submitter:0})),mr=Gn(S({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ur})),hr=Gn(S({},Kn,{propertyName:0,elapsedTime:0,pseudoElement:0})),gr=Gn(S({},$n,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),_r=Gn(S({},Kn,{newState:0,oldState:0,source:0})),vr=[9,13,27,32],yr=Fn&&`CompositionEvent`in window,br=null;Fn&&`documentMode`in document&&(br=document.documentMode);var xr=Fn&&`TextEvent`in window&&!br,Sr=Fn&&(!yr||br&&8<br&&11>=br),Cr=` `,wr=!1;function Tr(e,t){switch(e){case`keyup`:return vr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Er(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Dr=!1;function Or(e,t){switch(e){case`compositionend`:return Er(t);case`keypress`:return t.which===32?(wr=!0,Cr):null;case`textInput`:return e=t.data,e===Cr&&wr?null:e;default:return null}}function kr(e,t){if(Dr)return e===`compositionend`||!yr&&Tr(e,t)?(e=Vn(),Bn=zn=Rn=null,Dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Sr&&t.locale!==`ko`?null:t.data;default:return null}}var Ar={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Ar[e.type]:t===`textarea`}function Mr(e,t,n,r){kn?An?An.push(r):An=[r]:kn=r,t=Jf(t,`onChange`),0<t.length&&(n=new qn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Nr=null,Pr=null;function Fr(e){Vf(e,0)}function Ir(e){if(ln(Ut(e)))return e}function Lr(e,t){if(e===`change`)return t}var Rr=!1;if(Fn){var zr;if(Fn){var Br=`oninput`in document;if(!Br){var Vr=document.createElement(`div`);Vr.setAttribute(`oninput`,`return;`),Br=typeof Vr.oninput==`function`}zr=Br}else zr=!1;Rr=zr&&(!document.documentMode||9<document.documentMode)}function Hr(){Nr&&(Nr.detachEvent(`onpropertychange`,Ur),Pr=Nr=null)}function Ur(e){if(e.propertyName===`value`&&Ir(Pr)){var t=[];Mr(t,Pr,e,On(e)),Nn(Fr,t)}}function Wr(e,t,n){e===`focusin`?(Hr(),Nr=t,Pr=n,Nr.attachEvent(`onpropertychange`,Ur)):e===`focusout`&&Hr()}function Gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ir(Pr)}function Kr(e,t){if(e===`click`)return Ir(t)}function qr(e,t){if(e===`input`||e===`change`)return Ir(t)}function Jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Yr=typeof Object.is==`function`?Object.is:Jr;function Xr(e,t){if(Yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Yr(e[i],t[i]))return!1}return!0}function Zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $r(e,t){var n=Qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qr(n)}}function ei(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ei(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ti(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zr(e.document)}return t}function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ri=Fn&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Zr(r)||(r=ii,`selectionStart`in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Xr(oi,r)||(oi=r,r=Jf(ai,`onSelect`),0<r.length&&(t=new qn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};Fn&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Jt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Vi(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ve:return e=Bi(31,n,t,i),e.elementType=ve,e.lanes=a,e;case ce:return Gi(n.children,i,a,t);case le:o=8,i|=24;break;case ue:return e=Bi(12,n,t,i|2),e.elementType=ue,e.lanes=a,e;case me:return e=Bi(13,n,t,i),e.elementType=me,e.lanes=a,e;case he:return e=Bi(19,n,t,i),e.elementType=he,e.lanes=a,e;case ye:case xe:return e=i|32,e=Bi(30,n,t,e),e.elementType=xe,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case fe:o=10;break e;case de:o=9;break e;case pe:o=11;break e;case ge:o=14;break e;case _e:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function sa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-st(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function ca(e){e.return!==null&&(oa(e,1),sa(e,1,0))}function la(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function ua(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var da=null,M=null,N=!1,fa=null,pa=!1,ma=Error(s(519));function ha(e){throw xa(Xi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),pn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),_n(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=En),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(da=e.return;da;)switch(da.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:da=da.return}}function va(e){if(e!==da)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=da?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=da=null,N=!1}function ba(){var e=fa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=ke(null),Ca=null,wa=null;function Ta(e,t,n){O(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,D(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Da(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Da(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Da(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ka(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Yr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Ne.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(s(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,P={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Fa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=T.S;T.S=function(e,t){if(gd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=ke(null);function Qa(){var e=Za.current;return e===null?G.pooledCache:e}function $a(e,t){t===null?O(Za,Za.current):O(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:P._currentValue,pool:e}}var to=Error(s(460)),no=Error(s(474)),ro=Error(s(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(En,En),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(En,En);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(s(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(s(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===ae?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===ce?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===_e&&so(a)===t.type)?(t=i(t,n.props),ho(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case oe:return n=Wi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case se:return t=Ji(t,e.mode,n),t.return=e,t;case _e:return t=so(t),f(e,t,n)}if(Te(t)||Se(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===fe)return f(e,Na(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case oe:return n.key===i?l(e,t,n,r):null;case se:return n.key===i?u(e,t,n,r):null;case _e:return n=so(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===fe)return p(e,t,Na(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case oe:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case se:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case _e:return r=so(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===fe)return m(e,t,n,Na(t,r),i);go(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&oa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return N&&oa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&oa(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),N&&oa(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return N&&oa(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),N&&oa(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===ce&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case oe:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===ce){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),ho(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===_e&&so(l)===r.type){n(e,r.sibling),c=i(r,a.props),ho(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===ce?(c=Gi(a.props.children,e.mode,c,a.key),ho(c,a),c.return=e,e=c):(c=Wi(a.type,a.key,a.props,null,e.mode,c),ho(c,a),c.return=e,e=c)}return o(e);case se:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ji(a,e.mode,c),c.return=e,e=c}return o(e);case _e:return a=so(a),_(e,r,a,c)}if(Te(a))return h(e,r,a,c);if(Se(a)){if(l=Se(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,mo(a),c);if(a.$$typeof===fe)return _(e,r,Na(e,a),c);go(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ki(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=S({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=ke(null),No=ke(0);function Po(e,t){e=od,O(No,e),O(Mo,t),od=e|t.baseLanes}function Fo(){O(No,od),O(Mo,Mo.current)}function Io(){od=No.current,D(Mo),D(No)}var Lo=ke(null),Ro=null;function zo(e){var t=e.alternate;O(Wo,Wo.current&1),O(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){O(Wo,Wo.current),O(Lo,Lo.current)}function Uo(e){D(Lo),Ro===e&&(Ro=null),D(Wo)}var Wo=ke(0);function Go(e,t){O(Lo,Lo.current),O(Wo,t)}function Ko(e){D(Wo),D(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,L=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(s(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){T.H=vc;var t=I!==null&&I.next!==null;if(Jo=0,L=I=F=null,Yo=!1,$o=0,es=null,t)throw Error(s(300));e===null||B||(e=e.dependencies,e!==null&&Aa(e)&&(B=!0))}function as(e,t,n,r){F=e;var i=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=i)throw Error(s(301));if(i+=1,L=I=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}T.H=xc,a=t(n,r)}while(Xo);return a}function os(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Jo=0,L=I=F=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(s(467)):Error(s(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=oo(es,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===C)return;if(e.$$typeof===fe)return Ma(e)}throw Error(s(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=be;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),I,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Zo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Yr(a,e.memoizedState)&&(B=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Yr(a,t.memoizedState)||(B=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ys(e,t,n){var r=F,i=z(),a=N;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Yr((I||i).memoizedState,n);if(o&&(i.memoizedState=n,B=!0),i=i.queue,Ws(Ss.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||L!==null&&!!(L.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Jo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yr(e,n)}catch{return!0}}function ws(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,I,typeof r==`function`?r:hs)}function Ds(e,t,n,r,i){if(hc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};T.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Os(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(N){var n=G.formState;if(n!==null){e:{var r=F;if(N){if(M){t:{for(var i=M,a=pa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break e}}ha(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,F,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,F,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),I,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=I;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();F.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ns(r,I.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(F.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||Jo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return Yr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=ec(e,n,r),Yr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,mc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ya(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(s(476));nc(e,ac(e).queue,t,Ee,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Ma(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Yr(s,o))return Ni(e,t,i,0),G===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(s(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===F||t!==null&&t===F}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var vc={readContext:Ma,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Ma,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,F,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,i=us();if(N){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||bs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Us(Ss.bind(null,r,a,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,a,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(N){var n=aa,r=ia;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,F)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),I.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return I===null?ec(n,e,t):tc(n,I.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){Oi(e)}function Oc(e){console.error(e)}function kc(e){Oi(e)}function Ac(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=Co(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,i,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(N)return t=Lo.current,t===null?(r!==ma&&(t=Error(s(423),{cause:r}),xa(Xi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Xi(r,n),i=Mc(e.stateNode,r,i),Eo(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ma&&(e=Error(s(422),{cause:r}),xa(Xi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Xi(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Mc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Nc(i),Pc(i,e,n,r),Eo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(s(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&s&&ca(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Xr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Xr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return vo(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Bo(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Wc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Bo(t),i){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(B||ka(e,t,n,!1),i=(n&e.childLanes)!==0,B||i){if(Mo.current===null){if(r=G,r!==null&&(o=Tt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Fi(e,o),Pd(r,e,o),Ic;Kd()}t=Gc(e,t,n)}else e=a.treeContext,M=lm(o.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ja(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=bo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=bo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ya(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:eo()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?zo(t):Ho(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(zo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=eo():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function il(e,t,n){return vo(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Ho(),a=i.fallback,o=t.mode,i=rl({mode:`visible`,children:i.children},o),a=Gi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,vo(t,e.child,null,c),i=t.child,i.memoizedState=$c(c),i.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,i)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,xa({value:i,source:null,stack:null})),il(e,t,c)}if(B||ka(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(Mo.current!==null)return il(e,t,c);if(r=G,r!==null&&(i=Tt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Fi(e,i),Pd(r,e,i),Ic;return om(a)||Kd(),il(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,M=lm(a.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=nl(t,i.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=N?ea:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ml(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),Ta(t,P,e.memoizedState.cache),ya();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(zo(t),e=fl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ta(t,P,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&sa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===pe){t.tag=11,t=Rc(null,t,e,r,n);break e}if(i===ge){t.tag=14,t=zc(null,t,e,r,n);break e}if(i===fe){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=we(e)||e,Error(s(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Ec(r,t.pendingProps),Xc(e,t,r,i,n);case 3:e:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,So(e,t),ko(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Ta(t,P,r),r!==a.cache&&Oa(t,[P],n,!0),Oo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==i){i=Xi(Error(s(424)),t),xa(i),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,M=lm(e.firstChild),da=t,N=!0,fa=null,pa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ya(),r===i){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),da=t,pa=!0,i=M,Sp(t.type)?(um=i,M=lm(r.firstChild)):M=i),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((i=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?i=!1:(t.stateNode=r,da=t,M=lm(r.firstChild),pa=!1,i=!0)),i||ha(t)),Ie(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=rs(e,t,os,null,null,n),sh._currentValue=i),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,da=t,M=null,e=!0)),e||ha(t)),null;case 13:return tl(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ja(t),i=Ma(i),r=r(i),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(P),e===null?(i=Qa(),i===null&&(i=G,a=Ra(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},xo(t),Ta(t,P,i)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Ta(t,P,r),r!==i.cache&&Oa(t,[P],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ta(t,P,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&ca(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(la(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(P),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),V(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(gl(t),a===null?(V(t),_l(t,i,null,r,n)):(V(t),vl(t,a))):a?a===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,a)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,i,e,r,n)),null;case 27:if(Le(t),n=Me.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}e=Ae.current,va(t)?ga(t,e):(e=hm(i,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}if(a=Ae.current,va(t))ga(t,a);else{var o=lp(Me.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[jt]=t,a[Mt]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Me.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=da,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(s(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Fe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Ea(t.type),V(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return V(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=qo(e),a!==null){for(t.flags|=128,bl(r,!1),e=a.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return Go(t,Wo.current&1|2),N&&oa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>_d&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=qo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!N)return V(t),null}else 2*Xe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,a=Wo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Go(t,a):(n=a,O(Lo,t),O(Wo,n),Ro===null&&(Ro=t)),N&&oa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&D(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(s(156,t.tag))}function Sl(e,t){switch(la(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(P),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(s(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&D(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(P),null;default:return null}}function Cl(e,t){switch(la(t),t.tag){case 3:Ea(P),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&D(Za);break;case 24:Ea(P)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=En)),Al(e,r),j=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),j=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ti(e),ni(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Ec(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Di(i.default,i.update),i!==`none`&&Jl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,j=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(at&&typeof at.onCommitFiberUnmount==`function`)try{at.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),j=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),j=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[jt]=e,A(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[jt]=e,A(r),t=r}e.stateNode=t}}else su||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?su||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),r!==null&&i&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=cu,cu=!1,Au(t,e,n),cu=a,Nu(e),i&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{vn(t,``),j=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,j=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(j=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),j=!1;break;case 4:i=cu,cu=su,r=en(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,j&&pu&&(mu=!0),j=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Xe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||a,cu=u||a,H=l||o,Au(t,e,n),H=l,cu=u,su=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||su||H||(t=o||H,n=su,r=H,su=a||su,H=t,Ru(e,2),su=n,H=r),!a&&cu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||kl(r,r.return)),i=en(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&Di(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&j&&(e.flags|=4),pu=a,j=i;break;case 21:break;case 7:i&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Pl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Nl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(vn(l,``),n.flags&=-33),Bl(e,Rl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Ma(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(P).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:T.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(q&536870912)||N){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),xt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Xe(),10<i)){if(Rd(r,t,ud,!rd),ht(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:En},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Xe():(a&4194048)===a?gd-Xe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,wa=Ca=null,ls(e),fo=null,po=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Hi(e.current,null),q=t,J=0,nd=null,rd=!1,id=gt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=_t(e,t),Mi(),n}function Hd(e,t){F=null,T.H=vc,t===to||t===ro?(t=lo(),J=3):t===no?(t=lo(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Xi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(q&4194048)===q?Ro===null:(q&62914560)===q||q&536870912?e===Ro:!1}function Wd(){var e=T.H;return T.H=vc,e===null?vc:e}function Gd(){var e=T.A;return T.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Lo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Mi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Xe()+500,Vd(e,t)):id=gt(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(ao(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:ao(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,T.H=r,T.A=i,W=n,K===null?(G=null,q=0,Mi(),Y):0}function Xd(){for(;K!==null&&!Je();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===da&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:Cl(n,t),t=K=Ui(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){wa=Ca=null,ls(t),fo=null,po=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Xi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Xi(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ti(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ei(s.ownerDocument.documentElement,s)){if(c!==null&&ni(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=$r(s,h),v=$r(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,at&&typeof at.onCommitFiberRoot==`function`)try{at.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=T.T,i=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),at&&typeof at.onPostCommitFiberRoot==`function`)try{at.onPostCommitFiberRoot(it,a)}catch{}return!0}finally{E.p=i,T.T=r,uf(e,t)}}function pf(e,t,n){t=Xi(n,t),t=Mc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Xi(n,e),n=Nc(2),r=wo(t,n,2),r!==null&&(Pc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Xe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Fi(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ht(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),Dt(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=k;break;default:n=et}return r=jf.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ht(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ke(Qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Tn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new qn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Si.length;Lf++){var Rf=Si[Lf];Ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Yt(`onMouseEnter`,[`mouseout`,`mouseover`]),Yt(`onMouseLeave`,[`mouseout`,`mouseover`]),Yt(`onPointerEnter`,[`pointerout`,`pointerover`]),Yt(`onPointerLeave`,[`pointerout`,`pointerover`]),Jt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Jt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Jt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Jt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Jt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Jt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Kt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!In||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Vt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Nn(function(){var r=a,i=On(n),o=[];e:{var s=xi.get(e);if(s!==void 0){var c=qn,u=e;switch(e){case`keypress`:if(Hn(n)===0)break e;case`keydown`:case`keyup`:c=dr;break;case`focusin`:u=`focus`,c=nr;break;case`focusout`:u=`blur`,c=nr;break;case`beforeblur`:case`afterblur`:c=nr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=er;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=tr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=mr;break;case mi:case hi:case gi:c=rr;break;case bi:c=hr;break;case`scroll`:case`scrollend`:c=Yn;break;case`wheel`:c=gr;break;case`copy`:case`cut`:case`paste`:c=ir;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=fr;break;case`submit`:c=pr;break;case`toggle`:case`beforetoggle`:c=_r}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Pn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==Dn&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Nt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Vt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=er,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=fr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Ut(s),h=c==null?u:Ut(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?ie(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Ut(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Lr;else if(jr(s)){if(Rr)_=qr;else{_=Gr;var v=Wr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&Sn(r.elementType)&&(_=Lr):_=Kr;if(_&&=_(e,r)){Mr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Ut(r):window,e){case`focusin`:(jr(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(o,n,i);break;case`selectionchange`:if(ri)break;case`keydown`:case`keyup`:ci(o,n,i)}var y;if(yr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Dr?Tr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Sr&&n.locale!==`ko`&&(Dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Dr&&(y=Vn()):(Rn=i,zn=`value`in Rn?Rn.value:Rn.textContent,Dr=!0)),v=Jf(r,b),0<v.length&&(b=new ar(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Er(n),y!==null&&(b.data=y)))),(y=xr?Or(e,n):kr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ar(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Pn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Pn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Pn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Pn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||vn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&vn(e,``+r);else return;break;case`className`:nn(e,`class`,r);break;case`tabIndex`:nn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:nn(e,n,r);break;case`style`:xn(e,r,a);return;case`data`:if(t!==`object`){nn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Tn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Tn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=En);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Tn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),tn(e,`popover`,r);break;case`xlinkActuate`:rn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:rn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:rn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:rn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:rn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:rn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:rn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:rn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:rn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:tn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Cn.get(n)||n,tn(e,n,r);else return}j=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:xn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)vn(e,r);else if(typeof r==`number`||typeof r==`bigint`)vn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=En);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!qt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}j=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):tn(e,n,r)}return}j=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}pn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&hn(e,!!r,n,!0):hn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}_n(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(Sn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(j=!0),a=m;break;case`name`:m!==f&&(j=!0),i=m;break;case`checked`:m!==f&&(j=!0),u=m;break;case`defaultChecked`:m!==f&&(j=!0),d=m;break;case`value`:m!==f&&(j=!0),o=m;break;case`defaultValue`:m!==f&&(j=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}fn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(j=!0),p=a;break;case`defaultValue`:a!==l&&(j=!0),c=a;break;case`multiple`:a!==l&&(j=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?hn(e,!!n,n?[]:``,!1):hn(e,!!n,t,!0)):hn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(j=!0),p=i;break;case`defaultValue`:i!==a&&(j=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}gn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(j=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Sn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),A(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ie(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ie(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===En&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=dn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),A(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+dn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+dn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+dn(n.imageSizes)+`"]`)):i+=`[href="`+dn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Gt(o)}),A(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+dn(r)+`"][href="`+dn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),A(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);A(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),A(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),A(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Me.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Wt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+dn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Gt.bind(null,t),np(t,`link`,n),A(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+dn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+dn(n.href)+`"]`);if(r)return t.instance=r,A(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),A(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,A(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),A(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,A(i),i):(r=n,(i=vm.get(a))&&(r=S({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),A(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,A(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),A(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:fe,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?e=Ri:Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Xe()+500,Df(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=On(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case k:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Dn=r,n.target.dispatchEvent(r),Dn=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),at=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Dc,a=Oc,o=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Nt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),u=e(((e,t)=>{t.exports=l()})),d=n(),f=c(),p=u(),m=`/kotoba/`,h=e=>{let[t,n]=e.slice(1).split(`?`);return m+(t&&`${t}/`)+(n?`?${n}`:``)},g=location.pathname.slice(8).split(`/`).filter(Boolean),_=(e,t=!1)=>t?location.replace(h(e)):location.assign(h(e)),v=({to:e,...t})=>(0,p.jsx)(`a`,{href:h(e),...t}),y=36e5,b=24*y,ee=3*y,te=(e=Date.now())=>new Date(e+ee).toISOString().slice(0,10),ne=e=>Date.parse(e)+b-ee,re=e=>new Date(Date.parse(e)-b).toISOString().slice(0,10),x=e=>Date.parse(e)/b,ie=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>15,0x85ebca6b),(t^t>>>13)>>>0};function S(e,t){return e.map(e=>[ie(t+e),e]).sort((e,t)=>e[0]-t[0]||(e[1]<t[1]?-1:1)).map(([,e])=>e)}var ae=(e,t)=>e[x(t)%e.length],oe=`2027-03-28`,se=`
## Zıtlık
although | + cümle | -e rağmen, -se de | [Although] the test was difficult, most students passed it.
though | + cümle | -e rağmen, -se de | [Though] he was tired, he finished the report.
even though | + cümle | -e rağmen (vurgulu) | [Even though] the evidence was clear, nobody believed her.
while | + cümle | -iken, oysa | [While] some people enjoy living in cities, others prefer the countryside.
whereas | + cümle | oysa, -iken | The north is wet, [whereas] the south receives hardly any rain.
despite | + isim / -ing | -e rağmen | [Despite] the cold weather, the match was played.
in spite of | + isim / -ing | -e rağmen | [In spite of] having little money, they travelled a lot.
despite the fact that | + cümle | -dığı hâlde | The plan failed [despite the fact that] everyone supported it.
notwithstanding | + isim | -e rağmen (resmî) | [Notwithstanding] several delays, the bridge was completed.
however | ; however, + cümle | ancak, ne var ki | The drug is effective; [however], it is very expensive.
nevertheless | ; nevertheless, + cümle | yine de | The risks were high; [nevertheless], they decided to continue.
nonetheless | ; nonetheless, + cümle | yine de | The sample was small; [nonetheless], the results are interesting.
even so | ; even so, + cümle | öyle olsa bile, yine de | The hotel was old; [even so], we enjoyed our stay.
yet | , yet + cümle | ama yine de | He studied hard, [yet] he failed the exam.
but | , but + cümle | ama | She called several times, [but] no one answered.
still | ; still, + cümle | yine de | The work is tiring; [still], it pays well.
on the other hand | ; on the other hand, + cümle | öte yandan | City life is exciting; [on the other hand], it can be stressful.
in contrast | ; in contrast, + cümle | buna karşılık | The first group improved quickly; [in contrast], the second made no progress.
on the contrary | ; on the contrary, + cümle | tam tersine | The change did not harm sales; [on the contrary], it doubled them.
contrary to | + isim | -in aksine | [Contrary to] popular belief, bulls are not angered by the colour red.
unlike | + isim | -den farklı olarak | [Unlike] most birds, penguins cannot fly.
as opposed to | + isim | -in aksine, -e karşılık | The course focuses on practice [as opposed to] theory.
however hard | + özne + fiil | ne kadar çok ... -se de | [However hard] he tried, he could not open the door.
no matter how | + sıfat/zarf + cümle | ne kadar ... olursa olsun | [No matter how] careful you are, accidents can happen.
much as | + cümle | her ne kadar ... -se de | [Much as] I admire his work, I cannot agree with him.
in contrast to | + isim | -in aksine | [In contrast to] his brother, he is very shy.

## Ekleme
moreover | ; moreover, + cümle | üstelik, dahası | The flat is small; [moreover], the rent is too high.
furthermore | ; furthermore, + cümle | ayrıca, dahası | Cycling is cheap; [furthermore], it is good for your health.
in addition | ; in addition, + cümle | ek olarak | The hotel has a pool; [in addition], there is a large garden.
in addition to | + isim / -ing | -e ek olarak | [In addition to] English, she speaks Arabic and French.
besides | + isim / -ing ya da ; besides, + cümle | -in yanı sıra; üstelik | [Besides] working full time, he is studying for a degree.
additionally | ; additionally, + cümle | ek olarak | The app is free; [additionally], it works without the internet.
what is more | ; what is more, + cümle | dahası | The material is strong; [what is more], it can be recycled.
as well as | + isim / -ing | -in yanı sıra | Exercise improves the mind [as well as] the body.
along with | + isim | ile birlikte | Stress, [along with] poor diet, can cause serious illness.
apart from | + isim / -ing | -in yanı sıra, -den başka | [Apart from] being expensive, the machine is difficult to use.

## Sebep
because | + cümle | çünkü, -dığı için | The flight was cancelled [because] there was thick fog.
because of | + isim | -den dolayı | The flight was cancelled [because of] thick fog.
since | + cümle | -dığı için, madem ki | [Since] nobody objected, the proposal was accepted.
as | + cümle | -dığı için | [As] it was getting dark, the climbers decided to return.
for | , for + cümle (ortada) | çünkü (resmî) | The villagers were worried, [for] it had not rained in months.
due to | + isim | -den dolayı | The delay was [due to] a technical problem.
owing to | + isim | -den dolayı | [Owing to] a lack of funds, the museum was closed.
on account of | + isim | -den dolayı, yüzünden | He retired early [on account of] his poor health.
as a result of | + isim | -in sonucunda | [As a result of] the earthquake, thousands lost their homes.
thanks to | + isim | sayesinde | [Thanks to] vaccination, the disease has almost disappeared.
now that | + cümle | artık ... -dığına göre | [Now that] the exams are over, we can relax. | Zaman
seeing that | + cümle | -dığına göre, madem ki | [Seeing that] the shop is closed, we will have to come back tomorrow. | Zaman
inasmuch as | + cümle | -dığı için, -dığı ölçüde (resmî) | The decision is important [inasmuch as] it affects every citizen.
given that | + cümle | -dığı göz önüne alınırsa | [Given that] he had no experience, he did remarkably well. | Koşul
by reason of | + isim | -den dolayı (resmî) | He was excused from the army [by reason of] his age.
by virtue of | + isim | sayesinde, -den dolayı (resmî) | She became a citizen [by virtue of] her marriage.
on the grounds that | + cümle | gerekçesiyle | The request was refused [on the grounds that] it came too late.
on the grounds of | + isim | gerekçesiyle | He resigned [on the grounds of] ill health.
seeing as | + cümle | madem ki, -dığına göre | [Seeing as] we are all here, let's begin. | Zaman

## Sonuç
therefore | ; therefore, + cümle | bu nedenle | The road was blocked; [therefore], we took another route.
thus | ; thus, + cümle ya da , thus + -ing | böylece, bu nedenle | The company cut its costs, [thus] increasing its profits.
hence | ; hence, + cümle ya da + isim | bu yüzden | The river often floods; [hence], few people live near it.
consequently | ; consequently, + cümle | sonuç olarak | She missed the deadline; [consequently], her application was rejected.
as a result | ; as a result, + cümle | sonuç olarak | It did not rain for months; [as a result], the crops failed.
accordingly | ; accordingly, + cümle | buna göre, dolayısıyla | The rules have changed; [accordingly], we must revise our plans.
so | , so + cümle | bu yüzden | The museum was free, [so] it was very crowded.
so that (so ... that) | so + sıfat/zarf + that + cümle | o kadar ... ki | The lecture was [so] boring [that] half the audience left.
such that (such ... that) | such + (a) + sıfat + isim + that | öyle bir ... ki | It was [such] a heavy storm [that] several trees fell.
for this reason | ; for this reason, + cümle | bu nedenle | Bats hunt at night; [for this reason], they rely on sound.
as a consequence | ; as a consequence, + cümle | sonuç olarak | The bridge collapsed; [as a consequence], the village was cut off.
that is why | ; that is why + cümle | bu yüzden | The soil is poor; [that is why] few crops grow here.
which is why | , which is why + cümle | bu yüzden | The road is narrow, [which is why] lorries cannot use it.

## Zaman
when | + cümle | -dığında | [When] the bell rang, everyone left the room.
as soon as | + cümle | -er -mez | [As soon as] the results are announced, I will call you.
once | + cümle | -ince, bir kez ... -di mi | [Once] you understand the rule, the exercise becomes easy. | Koşul
until | + cümle / isim | -e kadar | Stay here [until] the rain stops.
by the time | + cümle | -dığında, -ene kadar | [By the time] the police arrived, the thief had escaped.
before | + cümle / isim / -ing | -den önce | Check your answers [before] you hand in the paper.
after | + cümle / isim / -ing | -den sonra | [After] she had finished her degree, she moved abroad.
while (zaman) | + cümle (sürekli) / -ing | -iken, sırasında | [While] I was waiting for the bus, I saw an old friend.
during | + isim | sırasında, boyunca | Many animals sleep [during] the day.
whenever | + cümle | her ne zaman ... -se | [Whenever] he hears that song, he thinks of home. | Koşul
the moment | + cümle | -dığı anda | [The moment] she saw the letter, she started to cry.
no sooner than (no sooner ... than) | No sooner had + özne + V3 + than + V2 | -er -mez | [No sooner] had we left the house [than] it began to snow.
hardly when (hardly ... when) | Hardly had + özne + V3 + when + V2 | -er -mez | [Hardly] had the film started [when] the lights went out.
since (zaman) | + V2 / tarih; ana cümle have V3 | -den beri | They have lived abroad [since] they got married.
meanwhile | ; meanwhile, + cümle | bu arada | Boil the rice; [meanwhile], chop the vegetables.
upon | + isim / -ing | -ınca, -er -mez | [Upon] hearing the news, she left for the airport.
as long as (zaman) | + cümle | -dığı sürece | I will remember that day [as long as] I live. | Koşul
barely when (barely ... when) | Barely had + özne + V3 + when + V2 | -er -mez | [Barely] had the meeting begun [when] an argument broke out.
just as (zaman) | + cümle | tam -dığı sırada | The phone rang [just as] I was leaving the house. | Benzerlik ve örnek
for (süre) | + süre; ana cümle çoğunlukla have V3 | -dır, boyunca | The castle has been empty [for] two hundred years.

## Koşul
if | + cümle | eğer, -se | [If] you heat ice, it melts.
unless | + cümle (olumlu kurulur) | -medikçe, -mezse | You will not succeed [unless] you practise every day.
provided that | + cümle | -mesi koşuluyla | You may borrow the book [provided that] you return it by Friday.
providing that | + cümle | -mesi koşuluyla | We will arrive on time, [providing that] there is no traffic.
as long as (koşul) | + cümle | -mesi koşuluyla, yeter ki | You can stay with us [as long as] you help with the housework. | Zaman
on condition that | + cümle | -mesi koşuluyla | He accepted the job [on condition that] he could work from home.
only if | + cümle | ancak ... -se | The machine works [only if] both buttons are pressed.
even if | + cümle | -se bile | [Even if] we leave now, we will miss the train.
supposing that | + cümle | diyelim ki, varsayalım ki | [Supposing that] the bank refuses the loan, what will you do?
in case | + cümle | -ir diye, -ebilir diye | Take an umbrella [in case] it rains. | Amaç
in case of | + isim | durumunda | [In case of] fire, use the stairs. | Zaman
in the event of | + isim | durumunda | [In the event of] an accident, call this number. | Zaman
otherwise | ; otherwise, + cümle | yoksa, aksi takdirde | You must water the plant; [otherwise], it will die.
or else | , or else + cümle | yoksa | Hurry up, [or else] we will be late.
without | + isim / -ing | olmasaydı, olmadan | [Without] your help, I would have failed. | Zıtlık
but for | + isim | olmasaydı | [But for] the seat belt, he would have been killed.
whether or not | + cümle | -se de -mese de | The meeting will go ahead [whether or not] he attends.
assuming that | + cümle | varsayarsak | [Assuming that] prices stay the same, the project will cost two million. | Sebep
suppose | + cümle | diyelim ki, varsayalım ki | [Suppose] you lost your job, what would you do?
what if | + cümle | ya ... -se | [What if] the train is late? We will miss our flight.
if only | + V2 / had V3 | keşke | [If only] I had listened to your advice!

## Amaç
so that | + cümle (can, could, will, would) | -sin diye, -mesi için | She spoke slowly [so that] everyone could understand her.
in order that | + cümle (may, might, can) | -mesi için (resmî) | The lights were turned off [in order that] the stars might be seen.
in order to | + yalın fiil | -mek için | He moved to London [in order to] improve his English.
so as to | + yalın fiil | -mek için | They left early [so as to] avoid the traffic.
for the purpose of | + -ing / isim | amacıyla | The data was collected [for the purpose of] measuring air quality.
with a view to | + -ing | amacıyla, niyetiyle | They bought the land [with a view to] building a school.
with the aim of | + -ing | amacıyla | The society was founded [with the aim of] protecting wildlife.
lest | + özne + (should) + yalın fiil | -mesin diye, korkusuyla | She hid the letter [lest] her father should read it.
for fear that | + cümle | korkusuyla, -mesin diye | He said nothing [for fear that] he might upset her. | Sebep

## Benzerlik ve örnek
similarly | ; similarly, + cümle | benzer şekilde | Cats use their whiskers to feel; [similarly], rats explore with theirs.
likewise | ; likewise, + cümle | aynı şekilde | The first team trained daily; [likewise], the second never missed a session.
just as | + cümle | tıpkı ... gibi | [Just as] plants need light, children need affection. | Zaman
like | + isim | gibi | [Like] her mother, she became a surgeon.
in the same way | ; in the same way, + cümle | aynı şekilde | Muscles grow with use; [in the same way], memory improves with practice.
for example | ; for example, + cümle | örneğin | Some animals can live without water for days; [for example], camels can.
for instance | ; for instance, + cümle | örneğin | Many words have changed meaning; [for instance], "nice" once meant "foolish".
such as | + isim | gibi, örneğin | Root vegetables [such as] carrots store energy underground.
as if | + cümle | sanki, -mış gibi | He behaves [as if] he owned the place.
as though | + cümle | sanki, -mış gibi | She looked at me [as though] I were a stranger.
`,ce=`
neither ... nor | nor | ne ... ne de | Neither the manager ---- the staff knew about the decision.
either ... or | or | ya ... ya da | You can either pay now ---- send the money later.
both ... and | and | hem ... hem de | Both the book ---- the film were a great success.
not only ... but also | but also | yalnızca ... değil, aynı zamanda | The plan is not only expensive ---- difficult to carry out.
whether ... or | or | -se de ... -se de; mi ... mi | I cannot decide whether to accept the offer ---- refuse it.
no sooner ... than | than | -er -mez | No sooner had she sat down ---- the phone rang.
hardly ... when | when | -er -mez | Hardly had we arrived ---- it started to rain.
scarcely ... when | when | -er -mez | Scarcely had he finished speaking ---- the audience began to applaud.
so ... that | that | o kadar ... ki | The box was so heavy ---- nobody could lift it.
such ... that | that | öyle bir ... ki | It was such a good offer ---- we could not refuse it.
as ... as | as | kadar | The new model is not as reliable ---- the old one.
rather ... than | than | -mektense | I would rather stay at home ---- go out in this weather.
more ... than | than | -den daha | The journey took more time ---- we had expected.
the same ... as | as | ile aynı | She earns the same salary ---- her colleagues.
between ... and | and | ... ile ... arasında | There is a clear link between diet ---- health.
from ... to | to | -den ... -e | The temperature ranges from five ---- thirty degrees.
just as ... so | so | nasıl ... öyle de | Just as the body needs food, ---- the mind needs ideas.
the more ... the more | the more | ne kadar ... o kadar | The more you read, ---- you learn.
not ... but | but | ... değil, ... | The problem is not the cost ---- the time it requires.
no ... other than | than | -den başka hiç | There was no option other ---- to wait.
would rather ... than | than | -mektense -meyi yeğlemek | They would rather walk ---- wait for another bus.
prefer ... to | to | -i -e tercih etmek | Most children prefer playing outside ---- doing homework.
too ... to | to | -emeyecek kadar | The water was too cold ---- swim in.
one ... the other | the other | biri ... öteki | Of the two sisters, one is a doctor and ---- is a teacher.
`,le=`
## Üçü de farklı
arise | arose | arisen | ortaya çıkmak
be | was/were | been | olmak
bear | bore | borne/born | taşımak, katlanmak
begin | began | begun | başlamak
bite | bit | bitten | ısırmak
blow | blew | blown | esmek, üflemek
break | broke | broken | kırmak
choose | chose | chosen | seçmek
do | did | done | yapmak
draw | drew | drawn | çizmek, çekmek
drink | drank | drunk | içmek
drive | drove | driven | sürmek
eat | ate | eaten | yemek
fall | fell | fallen | düşmek
fly | flew | flown | uçmak
forbid | forbade | forbidden | yasaklamak
foresee | foresaw | foreseen | öngörmek
forget | forgot | forgotten | unutmak
forgive | forgave | forgiven | affetmek
freeze | froze | frozen | donmak
get | got | got/gotten | almak, olmak
give | gave | given | vermek
go | went | gone | gitmek
grow | grew | grown | büyümek, yetiştirmek
hide | hid | hidden | saklamak
know | knew | known | bilmek
lie | lay | lain | uzanmak, yatmak
mistake | mistook | mistaken | yanlış anlamak, karıştırmak
overcome | overcame | overcome | üstesinden gelmek
overtake | overtook | overtaken | geçmek, sollamak
ride | rode | ridden | binmek
ring | rang | rung | çalmak (zil)
rise | rose | risen | yükselmek
see | saw | seen | görmek
shake | shook | shaken | sallamak
show | showed | shown/showed | göstermek
shrink | shrank/shrunk | shrunk | küçülmek, çekmek
sing | sang | sung | şarkı söylemek
sink | sank | sunk | batmak
speak | spoke | spoken | konuşmak
spring | sprang/sprung | sprung | sıçramak, ortaya çıkmak
steal | stole | stolen | çalmak (hırsızlık)
strive | strove/strived | striven/strived | çabalamak
swear | swore | sworn | yemin etmek, sövmek
swell | swelled | swollen/swelled | şişmek
swim | swam | swum | yüzmek
take | took | taken | almak, götürmek
tear | tore | torn | yırtmak
throw | threw | thrown | atmak
undergo | underwent | undergone | geçirmek, uğramak
undertake | undertook | undertaken | üstlenmek
wake | woke | woken | uyanmak, uyandırmak
wear | wore | worn | giymek, yıpranmak
weave | wove | woven | dokumak
withdraw | withdrew | withdrawn | geri çekmek, çekilmek
write | wrote | written | yazmak
saw | sawed | sawn/sawed | testereyle kesmek
sew | sewed | sewn/sewed | dikmek (dikiş)
dive | dived/dove | dived | dalmak (suya)

## V2 ve V3 aynı
bend | bent | bent | bükmek, eğilmek
bind | bound | bound | bağlamak
bleed | bled | bled | kanamak
breed | bred | bred | üremek, yetiştirmek
bring | brought | brought | getirmek
build | built | built | inşa etmek
burn | burnt/burned | burnt/burned | yanmak, yakmak
buy | bought | bought | satın almak
catch | caught | caught | yakalamak
cling | clung | clung | tutunmak, yapışmak
creep | crept | crept | sürünmek, sessizce ilerlemek
deal | dealt | dealt | ilgilenmek, dağıtmak
dig | dug | dug | kazmak
dream | dreamt/dreamed | dreamt/dreamed | rüya görmek
feed | fed | fed | beslemek
feel | felt | felt | hissetmek
fight | fought | fought | savaşmak, mücadele etmek
find | found | found | bulmak
flee | fled | fled | kaçmak
grind | ground | ground | öğütmek
hang | hung | hung | asmak
have | had | had | sahip olmak
hear | heard | heard | duymak
hold | held | held | tutmak
keep | kept | kept | saklamak, sürdürmek
lay | laid | laid | koymak, sermek, yumurtlamak
lead | led | led | yol açmak, öncülük etmek
lean | leant/leaned | leant/leaned | eğilmek, yaslanmak
learn | learnt/learned | learnt/learned | öğrenmek
leave | left | left | ayrılmak, bırakmak
lend | lent | lent | ödünç vermek
light | lit/lighted | lit/lighted | yakmak, aydınlatmak
lose | lost | lost | kaybetmek
make | made | made | yapmak
mean | meant | meant | anlamına gelmek, kastetmek
meet | met | met | buluşmak, karşılamak
mislead | misled | misled | yanıltmak
pay | paid | paid | ödemek
say | said | said | söylemek
seek | sought | sought | aramak
sell | sold | sold | satmak
send | sent | sent | göndermek
shine | shone | shone | parlamak
shoot | shot | shot | ateş etmek, vurmak
sit | sat | sat | oturmak
sleep | slept | slept | uyumak
slide | slid | slid | kaymak
spend | spent | spent | harcamak
spin | spun | spun | dönmek, eğirmek
stand | stood | stood | ayakta durmak, katlanmak
stick | stuck | stuck | yapışmak, saplanmak
sting | stung | stung | sokmak (arı)
strike | struck | struck | vurmak, çarpmak
sweep | swept | swept | süpürmek
swing | swung | swung | sallanmak
teach | taught | taught | öğretmek
tell | told | told | söylemek, anlatmak
think | thought | thought | düşünmek
understand | understood | understood | anlamak
win | won | won | kazanmak
wind | wound | wound | sarmak, kıvrılmak
withhold | withheld | withheld | vermemek, saklı tutmak
withstand | withstood | withstood | dayanmak
speed | sped/speeded | sped/speeded | hız yapmak

## V1 ve V3 aynı
become | became | become | olmak, haline gelmek
come | came | come | gelmek
run | ran | run | koşmak, yönetmek

## Hiç değişmeyen
bet | bet | bet | bahse girmek
broadcast | broadcast | broadcast | yayımlamak
burst | burst | burst | patlamak
cast | cast | cast | atmak, fırlatmak
cost | cost | cost | mal olmak
cut | cut | cut | kesmek
hit | hit | hit | vurmak, çarpmak
hurt | hurt | hurt | incitmek, acımak
let | let | let | izin vermek
put | put | put | koymak
quit | quit | quit | bırakmak
read | read | read | okumak (V2 ve V3 "red" okunur)
set | set | set | kurmak, belirlemek
shed | shed | shed | dökmek, saçmak
shut | shut | shut | kapatmak
split | split | split | bölmek, ayrılmak
spread | spread | spread | yayılmak, yaymak
thrust | thrust | thrust | itmek, saplamak
upset | upset | upset | üzmek, bozmak
fit | fit/fitted | fit/fitted | uymak (beden)
`,ue=`
## En sık çıkanlar
make up | oluşturmak, uydurmak, telafi etmek | Women [make up] almost half of the country's workforce.
put off | ertelemek, soğutmak (hevesini) | The launch was [put off] until the weather improved.
turn down | reddetmek, kısmak (ses, ısı) | She [turned down] the job offer because the salary was too low.
take over | devralmak, yönetimi ele geçirmek | His daughter will [take over] the family business next year.
make out | güçlükle seçmek, anlamak | In the thick fog, we could hardly [make out] the road signs.
find out | öğrenmek, ortaya çıkarmak | The police are trying to [find out] who sent the letter.
bring about | yol açmak, sebep olmak | The invention of the railway [brought about] great social changes.
make up for | telafi etmek | He worked all weekend to [make up for] the time he had lost.
put up with | katlanmak | The villagers had to [put up with] the noise of the factory for years.
give up | bırakmak, pes etmek | My father [gave up] smoking after his operation.
put out | söndürmek (yangın), yayımlamak | It took firefighters six hours to [put out] the fire.
set up | kurmak, ayarlamak | The two friends [set up] a small company in 2015.
break down | bozulmak, parçalamak, ağlamaya başlamak | Our car [broke down] in the middle of the desert.
deal with | başa çıkmak, ele almak | The new manager knows how to [deal with] difficult customers.
carry out | yürütmek, gerçekleştirmek | The researchers [carried out] the experiment in three countries.
hold up | geciktirmek, silahla soymak | The flight was [held up] for two hours because of heavy snow.
set out | yola çıkmak, işe koyulmak | The explorers [set out] for the South Pole in October.
take off | havalanmak, çıkarmak (giysi), hızla başarılı olmak | The plane [took off] an hour late.
bring up | büyütmek (çocuk), gündeme getirmek | She was [brought up] by her grandparents in a small village.
rely on | güvenmek, bel bağlamak | Many island states [rely on] tourism for their income.
come up with | bulmak, üretmek (fikir, çözüm) | The engineers finally [came up with] a cheaper design.
take up | yer ya da zaman kaplamak, başlamak (hobiye) | The old machines [take up] too much space in the workshop.
get off | inmek (taşıttan) | We [got off] the bus at the last stop.
keep up with | ayak uydurmak | Small firms find it hard to [keep up with] new technology.
cope with | başa çıkmak | Nurses have to [cope with] a great deal of stress.
turn over | devretmek, ters çevirmek | The thief was caught and [turned over] to the police.
call off | iptal etmek | The match was [called off] because of the storm.
put on | giymek, almak (kilo) | You should [put on] a coat; it is freezing outside.
work out | hesaplamak, çözmek, spor yapmak | I can't [work out] how much we spent on the trip.
cut down on | azaltmak (tüketimi) | Her doctor told her to [cut down on] salt.
get through | atlatmak (zor dönemi), telefonla ulaşmak | The family helped each other to [get through] the hard winter.
go through | yaşamak (zor bir şey), gözden geçirmek | The country is [going through] a serious economic crisis.
take on | üstlenmek, işe almak | He cannot [take on] any more responsibility this year.
give in | boyun eğmek, teslim olmak | After weeks of protest, the government [gave in] to the workers' demands.
look into | araştırmak, incelemek | A committee has been formed to [look into] the causes of the accident.
pull through | iyileşmek, kurtulmak (hastalıktan) | The patient was badly injured, but doctors expect him to [pull through].
turn up | çıkagelmek, açmak (ses, ısı) | Only ten people [turned up] for the meeting.
look after | bakmak, ilgilenmek | Who will [look after] the children while you are away?
take after | benzemek (aileden birine) | She [takes after] her mother; they have the same eyes.
account for | oluşturmak (oran), açıklamak | Exports [account for] a third of the country's income.
call for | gerektirmek, talep etmek | Such a delicate operation [calls for] great skill.
break into | zorla girmek, birden başlamak | Someone [broke into] the museum and stole two paintings.
keep on | -meye devam etmek | He [kept on] asking the same question until he got an answer.
run out of | -i bitirmek, tüketmek | The expedition [ran out of] food on the tenth day.
cut off | kesmek, bağlantısını koparmak | Heavy snow [cut off] the village from the rest of the region.
leave out | dışarıda bırakmak, atlamak | Some important details were [left out] of the report.
bring down | devirmek (yönetimi), düşürmek | The scandal nearly [brought down] the government.
keep off | uzak durmak, yaklaşmamak | Visitors are asked to [keep off] the grass.
keep up | sürdürmek, aynı düzeyde tutmak | If you [keep up] this pace, you will finish before noon.
run over | ezmek (araçla) | The cat was nearly [run over] by a lorry.
figure out | çözmek, anlamak (düşünerek) | Scientists are still trying to [figure out] how the birds find their way.
give off | yaymak (koku, ısı, ışık) | The chemical [gives off] a strong smell when it is heated.
point out | dikkat çekmek, belirtmek | The author [points out] that the figures are not reliable.
show off | gösteriş yapmak, hava atmak | He bought the expensive car just to [show off].

## Sık çıkanlar
make do | idare etmek, yetinmek | There was no bread left, so we had to [make do] with biscuits.
put down | yere bırakmak, bastırmak (isyan), küçük düşürmek | The army was sent to [put down] the rebellion.
lead to | yol açmak | Lack of sleep can [lead to] serious health problems.
use up | tüketmek, bitirmek | We have [used up] all the paper in the printer.
come across | rastlamak, tesadüfen bulmak | I [came across] an old photograph while I was cleaning the attic.
look up | aramak (sözlükte, listede) | If you don't know a word, [look] it [up] in a dictionary.
run out | tükenmek, bitmek | Their money [ran out] before the end of the journey.
fall behind | geri kalmak | He was ill for a month and [fell behind] with his studies.
get along | iyi geçinmek | The two brothers have never [got along] with each other.
get away with | yanına kâr kalmak | He cheated for years and [got away with] it.
keep away | uzak durmak, uzak tutmak | Parents should [keep] medicines [away] from children.
put aside | bir kenara koymak, biriktirmek | She [puts aside] some money every month for her holiday.
put through | telefonda bağlamak, yaşatmak (zor bir şey) | Please hold the line; I'll [put] you [through] to the manager.
run through | hızla gözden geçirmek, prova etmek | Let's [run through] the main points before the meeting.
show up | gelmek, ortaya çıkmak (kişi) | We waited for an hour, but he didn't [show up].
take down | not almak, sökmek | The journalist [took down] every word the witness said.
turn off | kapatmak (cihaz, ışık) | Please [turn off] your phones during the performance.
turn on | açmak (cihaz, ışık), birden saldırmak | He [turned on] the radio to listen to the news.
depend on | -e bağlı olmak, güvenmek | The price of the ticket [depends on] the season.
end up | sonunda kendini bir yerde bulmak | They took the wrong train and [ended up] in a small town.
break out | patlak vermek, firar etmek | The First World War [broke out] in 1914.
turn out | ortaya çıkmak (olduğu) | The story [turned out] to be completely false.
look for | aramak | Archaeologists are [looking for] the remains of the lost city.
break up | parçalanmak, dağılmak, ayrılmak (çift) | The empire [broke up] into several small states.
set off | yola çıkmak, harekete geçirmek (alarm) | We [set off] early in the morning to avoid the traffic.
hand over | teslim etmek | The kidnappers were ordered to [hand over] the hostages.
look down on | küçümsemek, hor görmek | Some people [look down on] those who have less money.
look up to | hayranlık duymak, örnek almak | Young players [look up to] the captain of the team.
make for | -e doğru gitmek, sağlamak | When it started to rain, everyone [made for] the exit.
put up | inşa etmek, asmak, zam yapmak | A new block of flats was [put up] next to the park.
take away | alıp götürmek, çıkarmak (sayı) | The police [took away] his passport.
back up | desteklemek, yedeklemek | There is no evidence to [back up] his claim.
get rid of | kurtulmak, başından atmak | It took us months to [get rid of] the mice in the house.
wipe out | yok etmek, silip süpürmek | The disease [wiped out] a third of the population.
stem from | -den kaynaklanmak | Most of his problems [stem from] his childhood.
take care of | bakmak, ilgilenmek | Volunteers [take care of] the injured animals.
pull out | çekilmek, geri çekmek (asker) | The sponsor [pulled out] a week before the festival.
send out | dağıtmak, göndermek (çok kişiye) | Invitations were [sent out] to more than 200 guests.
settle down | yerleşmek, durulmak | After years of travelling, he [settled down] in Izmir.
turn into | -e dönüşmek | The caterpillar [turns into] a butterfly in a few weeks.
break through | yarıp geçmek, aşmak (engel) | The protesters managed to [break through] the police barriers.
bring in | getirmek (yasa, kural), kazandırmak (para) | The government [brought in] a new law on plastic bags.
do away with | yürürlükten kaldırmak, son vermek | Many schools have [done away with] uniforms.
fill out | doldurmak (form) | Applicants must [fill out] this form in black ink.
get away | kaçmak, uzaklaşmak | The robbers [got away] in a stolen car.
make over | baştan yaratmak, devretmek (mülk) | The old factory was [made over] into an art centre.
pull up | durmak (araç) | A taxi [pulled up] outside the hotel.
put away | yerine koymak, kaldırmak | The children [put away] their toys before dinner.
sort out | halletmek, ayıklamak | It took us a week to [sort out] the problem with the visa.
take out | çıkarmak, dışarı çıkarmak | The dentist had to [take out] two of her teeth.
turn back | geri dönmek | The climbers had to [turn back] because of the storm.
result in | ile sonuçlanmak | The negotiations [resulted in] a peace agreement.
build up | birikmek, geliştirmek, artırmak | Dust had [built up] inside the machine.
come up | gündeme gelmek, ortaya çıkmak (sorun) | The question of money always [comes up] at these meetings.
hand down | kuşaktan kuşağa aktarmak | The recipe was [handed down] from mother to daughter.
try out | denemek, sınamak | The team will [try out] the new equipment next week.
carry on | devam etmek | Despite the pain, she [carried on] running.
get over | atlatmak, üstesinden gelmek | It took him a long time to [get over] his father's death.
look through | göz atmak, taramak | I [looked through] the files but couldn't find the contract.
put forward | öne sürmek, önermek | Several theories have been [put forward] to explain the extinction.
take in | anlamak, kavramak, kandırmak | There was so much information that I couldn't [take] it all [in].
watch out | dikkat etmek | [Watch out]! There is a car coming.
fall through | suya düşmek (plan) | Our holiday plans [fell through] at the last minute.
hold out | direnmek, dayanmak, yetmek | The town [held out] against the enemy for six months.
keep out | dışarıda tutmak, içeri sokmamak | The thick walls [keep out] the heat in summer.
play down | önemsiz göstermek | The minister tried to [play down] the seriousness of the situation.
pull down | yıkmak (bina) | The old cinema was [pulled down] to make way for a car park.
put in | harcamak (emek, zaman), takmak | She [put in] a lot of effort to win the scholarship.
rule out | ihtimal dışı bırakmak | The doctors have [ruled out] an infection.
run away | kaçmak | The boy [ran away] from home at the age of twelve.
slow down | yavaşlamak | Drivers should [slow down] near schools.
wait for | beklemek | Hundreds of people were [waiting for] the last ferry.

## Daha seyrek çıkanlar
end up with | sonunda -e sahip olmak, elinde kalmak | If you keep arguing, you will [end up with] nothing.
derive from | -den türemek, kaynaklanmak | Many English words [derive from] Latin.
divide into | -e bölmek, bölünmek | The book is [divided into] six chapters.
draw on | yararlanmak (bilgi, deneyimden) | The novelist [drew on] her own childhood memories.
draw up | hazırlamak (belge, plan) | The lawyers [drew up] a contract within two days.
give rise to | yol açmak, doğurmak | The decision [gave rise to] heated arguments.
rest on | -e dayanmak | The whole theory [rests on] a single experiment.
take place | meydana gelmek, gerçekleşmek | The ceremony will [take place] in the main hall.
break away | kopmak, ayrılmak | A group of members [broke away] and formed a new party.
care for | bakmak, bakımını üstlenmek | She gave up her job to [care for] her sick mother.
fill in | doldurmak (form), yerine bakmak | Please [fill in] your name and address.
get up | kalkmak | He [gets up] at six every morning.
go on | devam etmek, olup bitmek | The meeting [went on] for five hours.
look forward to | dört gözle beklemek | We are [looking forward to] seeing you again.
refer to | -den söz etmek, başvurmak (kaynağa) | The speaker [referred to] a study published last year.
relate to | ile ilgili olmak, ilişkilendirmek | Most of the questions [related to] the company's future.
run into | rastlamak, çarpmak, karşılaşmak (sorun) | I [ran into] an old friend at the airport.
send for | çağırmak, getirtmek | The child's condition got worse, so they [sent for] a doctor.
stand for | kısaltması olmak, temsil etmek | The letters UN [stand for] United Nations.
step down | görevi bırakmak, istifa etmek | The chairman [stepped down] after the scandal.
throw away | çöpe atmak, harcamak (fırsat) | Don't [throw away] those boxes; we can use them again.
try on | denemek (giysi) | She [tried on] five dresses but bought none of them.
break in | zorla girmek (binaya), lafa karışmak | Thieves [broke in] while the family was on holiday.
bring back | geri getirmek, hatırlatmak | The song [brought back] memories of her youth.
bring off | başarmak (zor bir işi) | It was a difficult plan, but they managed to [bring] it [off].
catch up | yetişmek, arayı kapatmak | He started late but soon [caught up] with the other runners.
clear out | boşaltmak, temizlemek | We spent the weekend [clearing out] the garage.
fall apart | dağılmak, parçalanmak | The old book [fell apart] in my hands.
follow up | takip etmek, üzerine gitmek | The police are [following up] several new leads.
get on | binmek (taşıta), geçinmek | They [got on] the train just before it left.
give away | bedava vermek, ele vermek (sır) | He [gave away] most of his fortune to charities.
give back | geri vermek | I must [give back] the books I borrowed from you.
go along with | razı olmak, kabul etmek | I can't [go along with] a plan that puts people at risk.
hand in | teslim etmek (ödev, belge) | All students must [hand in] their essays by Friday.
hold on | beklemek (kısa süre), sıkı tutunmak | [Hold on] a minute; I'll get a pen.
look out for | dikkat etmek, gözü açık olmak | Hikers should [look out for] snakes in this area.
look over | gözden geçirmek | Could you [look over] my report before I send it?
pick up | almak (arabayla, yerden), kendiliğinden öğrenmek | Children [pick up] a new language very quickly.
put back | yerine koymak, geriye almak | Please [put] the book [back] on the shelf.
put over | anlatmak, aktarmak (fikri) | The teacher [put over] her ideas very clearly.
run down | kötülemek, çarpmak (araçla), gücünü yitirmek | He is always [running down] his colleagues behind their backs.
set back | geciktirmek | The bad weather [set back] the building work by a month.
stand by | yanında olmak, seyirci kalmak, hazır beklemek | His friends [stood by] him during the trial.
switch off | kapatmak (cihaz), dikkatini yitirmek | Remember to [switch off] the lights before you leave.
take back | geri almak (sözünü, malı) | I [take back] what I said; I was wrong.
take up with | arkadaşlık kurmak, uğraşmak | He [took up with] some dangerous people in the city.
think over | iyice düşünmek | [Think] it [over] and give me your answer tomorrow.
wake up | uyanmak, uyandırmak | I [woke up] in the middle of the night.
be made up of | -den oluşmak | The committee [is made up of] twelve experts.
engage in | katılmak, uğraşmak | The two countries [engaged in] secret talks for months.
get around | gezmek, yayılmak, çevresinden dolaşmak (kural) | Bicycles are the best way to [get around] the old town.
come down with | yakalanmak (hastalığa) | Half the class [came down with] flu last week.
come into | mirasa konmak, -e girmek | She [came into] a large sum of money when her uncle died.
cut back | kısmak (harcamayı) | The company had to [cut back] its spending.
do well | başarılı olmak, iyi gitmek | The students [did well] in the final exam.
do with | ilgisi olmak (have to do with) | The problem has nothing to [do with] the engine.
do without | -siz idare etmek | Most people cannot [do without] their phones.
fall into | -e ayrılmak, düşmek (duruma) | The causes [fall into] three main groups.
fight off | savuşturmak, püskürtmek | A healthy body can [fight off] most infections.
keep down | düşük tutmak, bastırmak | The shop buys in large quantities to [keep] prices [down].
pass out | bayılmak | Several runners [passed out] because of the heat.
search for | aramak | Rescue teams [searched for] survivors all night.
send off | postalamak, yollamak | I [sent off] the application yesterday.
substitute for | yerine geçmek | Nothing can [substitute for] a mother's love.
take into account | hesaba katmak | You should [take into account] the cost of transport.
take part in | katılmak | More than fifty countries [took part in] the competition.
blow up | havaya uçurmak, şişirmek | The soldiers [blew up] the bridge to stop the enemy.
break off | koparmak, birden kesmek (ilişki, görüşme) | The two countries [broke off] diplomatic relations.
bring out | piyasaya sürmek, ortaya çıkarmak | The publisher [brought out] a new edition of the novel.
call back | geri aramak (telefonla) | She is busy now; she will [call] you [back] later.
carry away | kendinden geçirmek, kapılmak (get carried away) | I got [carried away] and spent far too much money.
change over | başka bir sisteme geçmek | The factory [changed over] to solar power last year.
close down | kapanmak (işyeri), kapatmak | Many small shops have [closed down] since the crisis.
come along | birlikte gelmek, ortaya çıkmak (fırsat) | A chance like this does not [come along] every day.
come back | geri gelmek, yeniden moda olmak | He left the country and never [came back].
come down | inmek, düşmek (fiyat) | House prices have [come down] a little this year.
come in | içeri girmek, gelmek (haber) | Reports are [coming in] of a serious train accident.
come out | çıkmak (kitap, film), ortaya çıkmak (gerçek) | Her new novel [comes out] next month.
come through | sağ çıkmak, atlatmak | It was a terrible crash, but everyone [came through] alive.
count on | güvenmek, bel bağlamak | You can always [count on] your real friends.
cut down | kesmek (ağaç), azaltmak | Thousands of trees were [cut down] to build the road.
cut out | kesip çıkarmak, bırakmak (yiyeceği) | Her doctor advised her to [cut out] sugar completely.
design for | için tasarlamak | This car was [designed for] long journeys.
dispose of | atmak, elden çıkarmak | Factories must [dispose of] their waste safely.
fall back | geri çekilmek | The troops [fell back] when the enemy attacked.
fall off | azalmak, düşmek (-den) | Ticket sales usually [fall off] in winter.
feed up | semirtmek, iyice beslemek | The farmer [fed up] the animals before the winter.
get out | çıkmak, dışarı çıkmak | Everyone [got out] of the building before it collapsed.
give out | dağıtmak, tükenmek | Volunteers [gave out] food and blankets to the victims.
go in for | hoşlanmak, merak sarmak, katılmak (yarışmaya) | She doesn't [go in for] team sports.
go off | patlamak (bomba), çalmak (alarm), bozulmak (yiyecek) | The bomb [went off] in an empty street.
interfere with | engellemek, karışmak | Too much noise [interferes with] learning.
lay out | sermek, açıkça ortaya koymak, düzenlemek | The report [lays out] a plan for the next ten years.
leave off | bırakmak, ara vermek | Let's continue from where we [left off] yesterday.
let down | hayal kırıklığına uğratmak | He promised to help us, but he [let] us [down].
look back | geçmişe bakmak, hatırlamak | When I [look back] on my school years, I feel happy.
make sure of | -den emin olmak, garantiye almak | Arrive early to [make sure of] a good seat.
make up to | yaranmaya çalışmak | He is always [making up to] the boss to get a better position.
move off | hareket etmek, yola koyulmak | The train [moved off] slowly from the platform.
open up | açmak (yeni olanaklar), içini dökmek | The discovery [opened up] new possibilities in medicine.
pass away | vefat etmek | Her grandfather [passed away] at the age of ninety.
pay for | parasını ödemek, cezasını çekmek | He will [pay for] his mistakes one day.
pay off | borcunu kapatmak, karşılığını vermek | All her hard work finally [paid off].
play up | abartmak, öne çıkarmak | The newspapers [played up] the story to sell more copies.
put out of | -den çıkarmak, dışında bırakmak | The new supermarket [put] many small shops [out of] business.
set aside | ayırmak, bir yana bırakmak | The government [set aside] ten million dollars for the project.
set down | yazıya dökmek, indirmek (yolcu) | The rules are [set down] in a small handbook.
stand against | karşı çıkmak, karşı durmak | Few people dared to [stand against] the dictator.
stand up to | karşı koymak, dayanmak | The boy finally [stood up to] the older students who bullied him.
throw up | kusmak | The child felt sick and [threw up] in the car.
turn in | teslim etmek, yatmaya gitmek | The students [turned in] their projects on Monday.
wait on | servis yapmak, hizmet etmek | A young man [waited on] us at the restaurant.
wear out | eskitmek, aşındırmak, çok yormak | The children [wore out] their shoes in two months.
write off | silmek (borç), gözden çıkarmak | The bank agreed to [write off] half of the debt.

## Nadir çıkanlar
adhere to | bağlı kalmak, uymak | All members must [adhere to] the rules of the club.
auction off | açık artırmayla satmak | The singer's guitar was [auctioned off] for charity.
base on | -e dayandırmak | The film is [based on] a true story.
be accompanied by | eşliğinde olmak | Children must [be accompanied by] an adult.
be concerned with | ile ilgili olmak | The first chapter [is concerned with] the history of the region.
be credited with | -in sahibi sayılmak (buluş, başarı) | He [is credited with] inventing the first electric lamp.
bear out | doğrulamak | The results of the survey [bear out] our predictions.
benefit from | yararlanmak | Farmers will [benefit from] the new irrigation system.
capable of | -yi yapabilen | This machine is [capable of] printing a thousand pages an hour.
care about | önemsemek | Young people [care about] the environment.
cast aside | bir kenara atmak | The two leaders [cast aside] their differences.
catch on | tutulmak (moda), kavramak | The idea quickly [caught on] among teenagers.
catch up with | arayı kapatmak, yetişmek | Developing countries are trying to [catch up with] richer ones.
centre on | üzerinde odaklanmak | The discussion [centred on] the rising cost of housing.
clean up | temizlemek, toparlamak | Volunteers [cleaned up] the beach after the festival.
clear away | kaldırmak, toplamak | It took days to [clear away] the snow from the streets.
come from | -den gelmek, -li olmak | Most of our energy [comes from] fossil fuels.
consist of | -den oluşmak | The exam [consists of] eighty questions.
contribute to | katkıda bulunmak, payı olmak | Regular exercise [contributes to] a longer life.
die out | soyu tükenmek, yok olmak | Dinosaurs [died out] about 66 million years ago.
embark on | girişmek, başlamak (büyük bir işe) | The government has [embarked on] a programme of reforms.
face up to | yüzleşmek, kabullenmek | He must [face up to] the fact that he is ill.
be faced with | ile karşı karşıya kalmak | The country [is faced with] a shortage of water.
fall short | yetersiz kalmak, beklentinin altında kalmak | The results [fell short] of our expectations.
feel up to | gücü yetmek, kendini hazır hissetmek | I don't [feel up to] going out tonight.
fit in with | uyum sağlamak | The new student soon [fitted in with] the rest of the class.
get in touch | iletişime geçmek | I tried to [get in touch] with her, but her phone was off.
get out of hand | kontrolden çıkmak | The party [got out of hand], and the neighbours called the police.
go down | düşmek, batmak (güneş, gemi) | The temperature [goes down] quickly after sunset.
grow up | büyümek (insan) | She [grew up] in a small fishing village.
have on hand | el altında bulundurmak | You should always [have] some candles [on hand] in case of a power cut.
judge on | -e göre değerlendirmek | The essays will be [judged on] their originality.
keep pace with | ayak uydurmak, aynı hızda gitmek | Food production must [keep pace with] population growth.
keep to | bağlı kalmak, dışına çıkmamak | Please [keep to] the main path in the forest.
lay emphasis | vurgulamak (on) | The school [lays emphasis] on foreign languages.
leak out | dışarı sızmak | The news [leaked out] before the official announcement.
leave behind | geride bırakmak, unutmak | In the panic, many people [left behind] their belongings.
let off | hafif ceza ile bırakmak, affetmek | The judge [let] him [off] with a small fine.
lie in | -de yatmak (neden, çözüm) | The solution [lies in] better education.
look to | medet ummak, beklemek (birinden) | Poor nations often [look to] international organisations for help.
make off with | çalıp kaçmak | The thieves [made off with] three valuable paintings.
pass down | nesilden nesle aktarmak | These stories have been [passed down] for centuries.
provide for | geçimini sağlamak | He works hard to [provide for] his family.
put forth | ileri sürmek | The scientist [put forth] a new explanation for the phenomenon.
put pressure on | baskı yapmak | Environmental groups [put pressure on] the government to change the law.
rank high | üst sıralarda yer almak | Finland [ranks high] in international education surveys.
rule against | aleyhine karar vermek | The court [ruled against] the company.
run off with | alıp kaçmak | The dog [ran off with] my sandwich.
see off | yolcu etmek, uğurlamak | We went to the station to [see] my sister [off].
set about | girişmek, koyulmak | They [set about] repairing the roof immediately.
show around | gezdirmek | A guide [showed] us [around] the palace.
stand up against | karşı durmak, direnmek | The villagers [stood up against] the mining company.
stir up | kışkırtmak, karıştırmak (ortalığı) | His speech was intended to [stir up] hatred.
think out | enine boyuna düşünmek, planlamak | The campaign had been carefully [thought out].
ward off | savuşturmak, uzak tutmak | People used to wear these stones to [ward off] evil spirits.
watch over | göz kulak olmak | The shepherd [watched over] his sheep all night.
act out | canlandırmak (rol) | The children [acted out] a scene from the story.
adapt to | uyum sağlamak | Some species cannot [adapt to] a warmer climate.
agree upon | üzerinde anlaşmak | The two sides have [agreed upon] a date for the talks.
amount to | -e varmak (toplam), ile aynı şey olmak | His debts [amount to] more than a million dollars.
apply to | geçerli olmak, başvurmak (yere) | These rules [apply to] all foreign students.
back out | caymak, vazgeçmek | The buyer [backed out] just before signing the contract.
bang out | gürültüyle çalmak (müzik) | The pianist [banged out] a few old songs.
be concerned about | endişe duymak | Experts [are concerned about] the falling water level.
belong to | ait olmak | This ring [belonged to] my great-grandmother.
break out of | kaçmak (hapisten) | Two men [broke out of] the prison last night.
bring along | yanında getirmek | Guests may [bring along] a friend.
bring forth | doğurmak, meydana getirmek | The debate [brought forth] some interesting ideas.
bring forward | öne almak (tarih), ileri sürmek | The meeting was [brought forward] from Friday to Wednesday.
bring on | neden olmak (hastalığa) | Stress can [bring on] a headache.
bring through | sağ salim atlattırmak | The nurses' care [brought] him [through] the illness.
bring together | bir araya getirmek | The festival [brings together] musicians from all over the world.
broaden out | genişlemek | The river [broadens out] as it reaches the sea.
build in | gömme yapmak, içine yerleştirmek | Safety features should be [built in] from the start.
build on | üzerine inşa etmek (başarı) | We must [build on] the success of the first project.
build upon | üzerine kurmak | Modern science is [built upon] the work of earlier generations.
bump into | tesadüfen karşılaşmak | I [bumped into] my old teacher in the market.
burst into | dalmak (odaya), birden başlamak (ağlamaya) | The girl [burst into] tears when she heard the news.
call in | çağırmak (uzman), uğramak | The company [called in] an expert to solve the problem.
call out | seslenmek, bağırmak | Someone [called out] my name in the crowd.
catch up on | geride kalan işi tamamlamak | I spent the weekend [catching up on] my reading.
close in | etrafını sarmak, yaklaşmak | The hunters [closed in] on the wounded animal.
close off | girişe kapatmak | The police [closed off] the street after the explosion.
close up | kapatmak (dükkânı), kapanmak (yara) | He [closed up] the shop and went home.
come apart | dağılmak, parçalara ayrılmak | The cheap toy [came apart] after one day.
come out of | -den çıkmak | The country is slowly [coming out of] the recession.
come to | ayılmak, tutmak (hesap) | When he [came to], he was lying in a hospital bed.
come with | birlikte gelmek, verilmek | The computer [comes with] a two-year guarantee.
compensate for | telafi etmek | Nothing can [compensate for] the loss of a child.
comply with | uymak (kurala) | All restaurants must [comply with] the hygiene rules.
confess to | itiraf etmek | The suspect [confessed to] three robberies.
connect with | ile bağlantı kurmak | Social media helps people to [connect with] old friends.
cool down | soğumak, sakinleşmek | Let the engine [cool down] before you open it.
count upon | güvenmek | The team can [count upon] thousands of supporters.
cross over | karşıya geçmek | The refugees [crossed over] into the neighbouring country.
cut free from | keserek kurtarmak | Firefighters [cut] the driver [free from] the wreck.
depend upon | -e bağlı olmak | The success of the plan [depends upon] public support.
deprive of | yoksun bırakmak | The war [deprived] many children [of] an education.
dispense with | -den vazgeçmek, -siz yapmak | The new system [dispenses with] paper tickets.
double up | paylaşmak (oda), iki büklüm olmak | There weren't enough rooms, so we had to [double up].
draw out | çekmek (para), uzatmak | He [drew out] all his savings from the bank.
drive into | sürüklemek (duruma), çarpmak (araçla) | High taxes [drove] many families [into] poverty.
drive off | arabayla uzaklaşmak, püskürtmek | She got into her car and [drove off].
drop out | yarıda bırakmak (okul) | He [dropped out] of university to start his own business.
emerge from | -den ortaya çıkmak | A strange sound [emerged from] the cave.
fade away | yavaş yavaş kaybolmak | The memory of that day will never [fade away].
fall back on | son çare olarak başvurmak | If the plan fails, we can [fall back on] our savings.
fall down | yere düşmek, çökmek | The old wall [fell down] during the earthquake.
fall for | kanmak, âşık olmak | Many elderly people [fell for] the trick and lost their money.
fall in with | uymak (fikre), takılmak (gruba) | The other members [fell in with] her suggestion.
fall out | dökülmek (saç, diş), bozuşmak | His hair started to [fall out] when he was thirty.
fall over | devrilmek | The tree [fell over] in the strong wind.
fight back | karşılık vermek, karşı koymak | When he was attacked, he [fought back] bravely.
fight down | bastırmak (öfkeyi, korkuyu) | She [fought down] her anger and answered calmly.
fix up | ayarlamak, onarmak | They bought an old house and [fixed] it [up].
fold over | katlamak | [Fold over] the corner of the page to mark your place.
follow through | sonuna kadar götürmek | He has many good ideas, but he never [follows] them [through].
get across | anlatabilmek (fikri) | The speaker failed to [get across] his main point.
get back | geri dönmek, geri almak | We [got back] from our holiday last night.
get in | girmek | The thieves [got in] through an open window.
get into | merak sarmak, girmek (okula) | She worked hard to [get into] medical school.
get on with | işine devam etmek, geçinmek | Stop talking and [get on with] your work.
get up to | karıştırmak (yaramazlık) | I wonder what the children are [getting up to] in the garden.
go around | dönmek (çevresinde), herkese yetmek | There isn't enough food to [go around].
go by | geçip gitmek (zaman) | As the years [went by], he became more patient.
go for | seçmek, saldırmak | I think I'll [go for] the fish today.
go forward | ilerlemek | The project can only [go forward] with the council's permission.
go out | dışarı çıkmak, sönmek | The fire [went out] during the night.
go over | üzerinden geçmek, incelemek | Let's [go over] the instructions once more.
go up against | karşı karşıya gelmek (rakiple) | The small firm is [going up against] a giant.
go with | uymak, yakışmak | This tie doesn't [go with] your shirt.
go without | yoksun kalmak, -siz yapmak | The travellers had to [go without] water for two days.
grow apart | uzaklaşmak, birbirinden kopmak | After they moved to different cities, the friends [grew apart].
grow out of | büyüyüp bırakmak, küçük gelmek (giysi) | Most children [grow out of] this fear by the age of six.
hand out | dağıtmak | The teacher [handed out] the exam papers.
hang around with | vakit geçirmek, takılmak | His parents don't like the boys he [hangs around with].
head towards | -e doğru gitmek | The storm is [heading towards] the coast.
heat up | ısınmak, kızışmak | The debate began to [heat up] before the election.
hold onto | sıkıca tutmak, elinde tutmak | She [held onto] the rope with both hands.
hurry on | aceleyle yoluna devam etmek | It was getting dark, so they [hurried on].
join in | katılmak (etkinliğe) | Everyone [joined in] when the band started singing.
keep in with | arasını iyi tutmak | He tries to [keep in with] his rich neighbours.
lay down | belirlemek (kural), bırakmak (silah) | The rules [laid down] by the committee are very strict.
lead on | kandırmak, boş umut vermek | He [led] her [on] with promises he never meant to keep.
let go of | elinden bırakmak | Don't [let go of] my hand in the crowd.
let in | içeri almak | The windows are small and [let in] very little light.
let out | salıvermek, dışarı vermek | He [let out] a cry of pain.
light up | aydınlatmak, parlamak | Fireworks [lit up] the night sky.
link with | ile ilişkilendirmek | Smoking has been [linked with] several kinds of cancer.
live up to | beklentiyi karşılamak | The film did not [live up to] our expectations.
lock into | bağlı kalmaya zorlamak (anlaşma) | The customers were [locked into] a three-year contract.
lock up | kilitlemek, hapse atmak | Don't forget to [lock up] before you go to bed.
look down | aşağı bakmak | From the tower, we [looked down] at the tiny houses.
look out | dikkat etmek | [Look out]! The ladder is falling.
lose oneself in | kendini kaptırmak | She often [loses herself in] a good book.
lose out | zararlı çıkmak | Small farmers [lose out] when prices fall.
make away with | çalıp götürmek | The burglars [made away with] all her jewellery.
make into | -e dönüştürmek | The old palace was [made into] a hotel.
make off | tüymek, sıvışmak | The boys [made off] when they saw the guard.
move in | taşınmak (yeni eve) | The new neighbours [moved in] last Saturday.
move on | başka bir konuya geçmek, yoluna devam etmek | Let's [move on] to the next question.
move round | dolanmak, çevresinde dönmek | The Earth [moves round] the Sun.
object to | itiraz etmek | Local people [objected to] the building of the airport.
pass by | yanından geçmek | A group of tourists [passed by] our window.
pass on to | iletmek, geçirmek (bir şeyi birine) | He [passed] the message [on to] his colleagues.
pass over | görmezden gelmek, atlamak (terfide) | She was [passed over] for promotion again.
pass up | kaçırmak (fırsatı) | You should not [pass up] such a wonderful opportunity.
pay back | geri ödemek | I will [pay] you [back] at the end of the month.
pertain to | ile ilgili olmak | The documents [pertaining to] the case have disappeared.
pile up | yığılmak, birikmek | Work [piled up] on his desk while he was away.
pin down | kesin olarak belirlemek | Doctors could not [pin down] the cause of the illness.
play back | yeniden dinlemek, izlemek (kayıt) | The police [played back] the recording several times.
play out | gelişmek, yaşanmak (olay) | We can only watch how the crisis [plays out].
prepare to | -meye hazırlanmak | The passengers [prepared to] leave the ship.
pull over | kenara çekmek (aracı) | The police officer told him to [pull over].
put across | açık biçimde anlatmak | She is good at [putting across] complicated ideas.
put into | harcamak (emek, para), katmak | He [put] all his energy [into] the new project.
reach out | elini uzatmak, ulaşmaya çalışmak | The charity [reaches out] to homeless people.
reach up | yukarı uzanmak | The boy [reached up] and picked an apple from the tree.
refrain from | kaçınmak | Passengers are asked to [refrain from] smoking.
release from | -den serbest bırakmak | The prisoners were [released from] jail last week.
restrict to | ile sınırlamak | Speed is [restricted to] 30 kilometres an hour in this street.
return to | -e geri dönmek | After the war, the soldiers [returned to] their homes.
root out | kökünü kazımak | The new president promised to [root out] corruption.
round up | toplamak (bir araya), yuvarlamak (sayı) | The dog [rounded up] the sheep.
run by | fikrini sormak, danışmak | I'd like to [run] an idea [by] you before the meeting.
run on | ile çalışmak (yakıt) | These buses [run on] natural gas.
rush into | düşünmeden atılmak | Don't [rush into] a decision you may regret.
rush upon | üzerine atılmak | The crowd [rushed upon] the stage.
scale down | küçültmek | The company [scaled down] its operations in Asia.
seal off | giriş çıkışa kapatmak | Soldiers [sealed off] the area around the embassy.
see to | icabına bakmak, halletmek | Don't worry about the tickets; I'll [see to] them.
sell off | elden çıkarmak (satarak) | The state [sold off] its railway company.
send away | uzağa göndermek, kovmak | The boy was [sent away] to a boarding school.
send down | hapse göndermek | The gang leader was [sent down] for ten years.
send out for | dışarıdan ısmarlamak | We were too tired to cook, so we [sent out for] pizza.
serve up | sunmak (yemek) | The hotel [serves up] excellent local dishes.
set forth | ortaya koymak, açıklamak | The president [set forth] his plans in a long speech.
set on | üzerine salmak, saldırmak | The guard threatened to [set] the dogs [on] them.
set upon | saldırmak | The travellers were [set upon] by a gang of thieves.
settle into | alışmak (yeni yere) | It took her a month to [settle into] her new job.
shift from | -den başka bir şeye kaymak | The focus has [shifted from] treatment to prevention.
show out | kapıya kadar geçirmek | The secretary [showed] the visitors [out].
sign off | son vermek, bitirmek (mektup, yayın) | The presenter [signed off] with his usual joke.
split up | ayrılmak, bölünmek | The band [split up] after their third album.
spread out | yayılmak, açmak (harita) | The search team [spread out] across the field.
stand up for | savunmak, arkasında durmak | You must [stand up for] your rights.
stay out | dışarıda kalmak | Teenagers like to [stay out] late at weekends.
step over | üzerinden adım atmak | Be careful to [step over] the wires on the floor.
step up | artırmak, hızlandırmak | The police have [stepped up] security at the airport.
stop short of | -e kadar varmamak, son anda durmak | She [stopped short of] calling him a liar.
suffer from | -den muzdarip olmak | Millions of people [suffer from] lack of clean water.
sum up | özetlemek | The last paragraph [sums up] the main ideas of the article.
sweep away | silip süpürmek (sel) | The flood [swept away] several houses.
switch to | -e geçmek (başka bir şeye) | Many drivers have [switched to] electric cars.
take apart | sökmek, parçalarına ayırmak | He [took apart] the clock to see how it worked.
take leave | veda etmek, izin almak | He [took leave] of his friends and got on the ship.
take upon | kendi üzerine almak | She [took] it [upon] herself to organise the party.
tear apart | paramparça etmek | The civil war [tore] the country [apart].
tell off | azarlamak | The teacher [told] him [off] for being late.
think up | uydurmak, düşünüp bulmak | He always [thinks up] a new excuse.
throw out | atmak, kovmak | We [threw out] the old furniture when we moved.
tidy up | toplamak, düzenlemek (odayı) | Please [tidy up] your room before the guests arrive.
tie up | bağlamak | The sailors [tied up] the boat at the harbour.
be troubled by | -den rahatsız olmak, sıkıntı çekmek | He [was troubled by] a pain in his back for years.
turn against | -e karşı olmak, cephe almak | The public [turned against] the war after the first year.
turn away | geri çevirmek (kapıdan) | The stadium was full, and hundreds of fans were [turned away].
turn to | yardım istemek, yönelmek | In difficult times, people often [turn to] religion.
wait up | yatmayıp beklemek | Don't [wait up] for me; I'll be very late.
walk away with | kolayca kazanmak | She [walked away with] the first prize.
weigh up | tartmak (artı ve eksileri) | You should [weigh up] the advantages and disadvantages before you decide.
win over | ikna etmek, kendi tarafına çekmek | The candidate [won over] many young voters.
wind up | bitirmek, kapatmak, sonunda boylamak | It's time to [wind up] the meeting.
work at | üzerinde çalışmak, çaba göstermek | If you want to speak fluently, you have to [work at] it.
work through | ele alıp çözmek | The couple [worked through] their problems with a counsellor.
work up | uyandırmak (istek), coşturmak | After a long walk, we had [worked up] an appetite.
wrap up | sarmak (paket), sıkı giyinmek, bitirmek | She [wrapped up] the presents in colourful paper.
write out | tam olarak yazmak | [Write out] the numbers in words, not figures.
write up | temize çekmek, rapora dökmek | He is [writing up] the results of his research.
`,de=`
## Verb + preposition
account for | for | açıklamak, oluşturmak | Cars account ---- a large share of the pollution.
accuse of | of | -le suçlamak | He was accused ---- stealing the money.
adapt to | to | uyum sağlamak | Animals must adapt ---- changes in climate. | for
add to | to | eklemek, artırmak | The noise only added ---- our problems.
adhere to | to | bağlı kalmak | All players must adhere ---- the rules.
agree with | with | aynı fikirde olmak | I completely agree ---- your opinion. | on, about, to
apply for | for | başvurmak | She has applied ---- a scholarship.
apologise for | for | -den dolayı özür dilemek | The airline apologised ---- the delay. | about
approve of | of | onaylamak, uygun bulmak | Her parents did not approve ---- the marriage.
arrive at | at | varmak (nokta) | We arrived ---- the station just in time. | by, with, from
associate with | with | -le ilişkilendirmek | Smoking is associated ---- heart disease.
attribute to | to | -e bağlamak, atfetmek | The failure was attributed ---- human error.
base on | on | -e dayandırmak | The film is based ---- a true story. | around
believe in | in | inanmak | Do you believe ---- ghosts?
belong to | to | ait olmak | This land belongs ---- the state.
benefit from | from | yararlanmak | Everyone will benefit ---- cleaner air. | by
blame for | for | -den sorumlu tutmak | He was blamed ---- the accident. | after, by
borrow from | from | ödünç almak | English has borrowed many words ---- French.
care for | for | bakmak, ilgilenmek | Nurses care ---- the sick. | about, with
collide with | with | çarpışmak | The ship collided ---- an iceberg.
comment on | on | yorum yapmak | The minister refused to comment ---- the report. | about, in
compare with | with | karşılaştırmak | Compare your answers ---- the key. | to, against
compensate for | for | telafi etmek | Nothing can compensate ---- the loss of a child.
complain about | about | yakınmak | Passengers complained ---- the service. | of, over
comply with | with | uymak (kural) | Companies must comply ---- the new law.
concentrate on | on | yoğunlaşmak | Please concentrate ---- your work.
confine to | to | -le sınırlamak | The disease is not confined ---- children. | in, with
confuse with | with | -le karıştırmak | People often confuse dolphins ---- sharks. | for, about, by
congratulate on | on | kutlamak | They congratulated her ---- her success. | for, about
consist of | of | -den oluşmak | The committee consists ---- ten members.
contribute to | to | katkıda bulunmak, yol açmak | Stress can contribute ---- illness.
cope with | with | başa çıkmak | She could not cope ---- the pressure. | under, without
cure of | of | iyileştirmek | The doctors cured him ---- the disease.
deal with | with | ele almak, ilgilenmek | The book deals ---- the causes of the war.
depend on | on | bağlı olmak | The price depends ---- the quality. | upon
deprive of | of | yoksun bırakmak | The children were deprived ---- education.
derive from | from | -den türemek, elde etmek | Many medicines are derived ---- plants.
devote to | to | adamak | He devoted his life ---- science. | for
differ from | from | -den farklı olmak | Humans differ ---- other animals in many ways.
disapprove of | of | onaylamamak | Many people disapprove ---- the new policy.
discourage from | from | caydırmak | High prices discourage people ---- travelling. | by, in
distinguish from | from | ayırt etmek | It is hard to distinguish the copy ---- the original.
divide into | into | -e bölmek | The class was divided ---- four groups. | in, by
dream of | of | hayal etmek | She has always dreamt ---- becoming a pilot. | about
emerge from | from | -den çıkmak | The country is emerging ---- a long crisis.
engage in | in | -le uğraşmak, katılmak | Few students engage ---- regular exercise. | with
escape from | from | kaçmak | Two prisoners escaped ---- the jail. | into, through
exclude from | from | dışında tutmak | Women were excluded ---- voting. | by
expose to | to | maruz bırakmak | Do not expose the film ---- light. | in, under
focus on | on | odaklanmak | The study focuses ---- young adults.
forgive for | for | affetmek | She never forgave him ---- lying.
get rid of | of | kurtulmak | We must get rid ---- this old furniture.
get used to | to | alışmak | You will soon get used ---- the cold.
impose on | on | dayatmak, koymak (vergi) | A new tax was imposed ---- sugar. | for
inform of | of | bilgilendirmek | Patients must be informed ---- the risks. | about, on
insist on | on | ısrar etmek | He insisted ---- paying the bill. | about, over
interfere with | with | engel olmak, bozmak | Noise interferes ---- sleep.
invest in | in | yatırım yapmak | Governments should invest ---- education.
involve in | in | dahil etmek | Several companies were involved ---- the project. | with
lack of (a lack of) | of | yokluğu, eksikliği | The plants died from a lack ---- water.
lead to | to | yol açmak | Poverty can lead ---- crime.
listen to | to | dinlemek | You should listen ---- your doctor. | for, with
object to | to | itiraz etmek | Residents objected ---- the new road.
participate in | in | katılmak | Over fifty countries participated ---- the event. | with
pay for | for | parasını ödemek | Who will pay ---- the damage? | with
persist in | in | -de ısrar etmek, sürdürmek | If you persist ---- breaking the rules, you will be punished. | by, without
prefer to | to | -i -e tercih etmek | Most people prefer tea ---- coffee. | over, with
prepare for | for | hazırlanmak | Students are preparing ---- the exam. | during, without
prevent from | from | engellemek | The rain prevented us ---- going out.
prohibit from | from | yasaklamak | Employees are prohibited ---- smoking here.
protect from | from | korumak | Sunscreen protects the skin ---- the sun. | against, in
provide with | with | sağlamak (birine) | The school provides students ---- free meals.
recover from | from | iyileşmek, toparlanmak | She is recovering ---- an operation. | after, without
refer to | to | değinmek, gönderme yapmak | The term refers ---- a group of related diseases.
refrain from | from | kaçınmak | Please refrain ---- talking during the film.
rely on | on | güvenmek, dayanmak | Many villages rely ---- tourism. | upon
remind of | of | -i hatırlatmak | This song reminds me ---- my childhood. | about
replace with | with | -le değiştirmek | Replace the old battery ---- a new one. | by
respond to | to | yanıt vermek, tepki göstermek | The patient responded well ---- the treatment. | during, under
result from | from | -den kaynaklanmak | The fire resulted ---- a gas leak. | in
result in | in | -le sonuçlanmak | The storm resulted ---- heavy losses. | from
rob of | of | soymak, elinden almak | The thieves robbed her ---- her jewellery.
search for | for | aramak | Scientists are searching ---- a cure. | without, in
separate from | from | ayırmak | The island was separated ---- the mainland. | by
specialise in | in | uzmanlaşmak | She specialises ---- heart surgery.
stem from | from | -den kaynaklanmak | His fears stem ---- a childhood accident.
struggle against | against | -e karşı mücadele etmek | They struggled ---- injustice all their lives. | with, over, under, for, about
substitute for | for | yerine geçmek | Nothing can substitute ---- experience.
succeed in | in | başarmak | They succeeded ---- reaching the summit. | by, without
suffer from | from | -den yakınmak, çekmek | Millions suffer ---- hunger. | with, through, in
supply with | with | tedarik etmek | Cows supply us ---- milk.
suspect of | of | şüphelenmek | He is suspected ---- murder.
take advantage of | of | yararlanmak | We took advantage ---- the good weather.
take care of | of | bakmak | Who takes care ---- the garden?
take part in | in | katılmak | Thousands took part ---- the march.
thank for | for | teşekkür etmek | He thanked us ---- our help.
transform into | into | dönüştürmek | The factory was transformed ---- a museum. | to, by, with
turn into | into | dönüşmek | The caterpillar turns ---- a butterfly. | to
vary from ... to | from | -den -e değişmek | Prices vary ---- shop to shop. | by
warn against | against | -e karşı uyarmak | Doctors warn ---- using the drug for long periods. | about, of, by
worry about | about | endişelenmek | Parents worry ---- their children's future. | over, for, during
blame on | on | suçu -in üzerine atmak | He always blames his mistakes ---- other people.
agree on | on | üzerinde anlaşmak | The two sides could not agree ---- a date for the election. | about, to
agree to | to | razı olmak, kabul etmek | The bank finally agreed ---- our request. | with, on, about
elaborate on | on | ayrıntılarıyla anlatmak | The minister refused to elaborate ---- his plans. | about
operate on | on | ameliyat etmek | The surgeon operated ---- the patient for six hours. | with
plan on | on | -meyi planlamak | They are planning ---- moving to the coast next year. | for, about
spend on | on | -e harcamak | The city spent a fortune ---- the new stadium. | for, in
draw on | on | yararlanmak (deneyimden) | The writer drew ---- her own childhood for the novel. | from
dispose of | of | atmak, elden çıkarmak | It is illegal to dispose ---- batteries in this way.
die of | of | -den ölmek (hastalık) | Thousands of people died ---- hunger that winter. | from, with, by, in
die for | for | uğruna ölmek | These soldiers died ---- their country. | in, with
complain of | of | yakınmak (ağrıdan) | The patient complained ---- a sharp pain in his chest. | about
think of | of | aklına gelmek, düşünmek | I can't think ---- a better solution. | about
hear of | of | -den haberi olmak, duymak | I have never heard ---- this author before. | about, from
relieve of | of | -den kurtarmak (yükten) | The new secretary relieved him ---- some of his duties. | from
convince of | of | ikna etmek | The lawyer convinced the jury ---- her client's innocence. | about
ask for | for | istemek | The workers asked ---- better conditions. | about
head for | for | -e doğru gitmek | The ship was heading ---- the nearest port. | to, into
beg for | for | yalvararak istemek | The prisoners begged ---- mercy.
long for | for | özlemek, hasretini çekmek | After months at sea, the sailors longed ---- fresh fruit.
provide for | for | geçimini sağlamak | She has three children to provide ----.
wait for | for | beklemek | We waited ---- the bus for an hour. | on, in, at, by
vote for | for | oy vermek | Most members voted ---- the proposal. | against, on
aim for | for | hedeflemek | The company is aiming ---- a ten per cent increase in sales. | at
charge with | with | ile suçlamak (resmî) | Two men were charged ---- murder. | for
argue with | with | tartışmak (biriyle) | It is useless to argue ---- him. | against, about, for
identify with | with | kendini özdeşleştirmek | Young readers easily identify ---- the hero of the story.
infect with | with | bulaştırmak | Mosquitoes infect people ---- malaria. | by
equip with | with | ile donatmak | All the rooms are equipped ---- air conditioning.
interact with | with | etkileşimde bulunmak | The drug may interact ---- other medicines.
coincide with | with | aynı zamana denk gelmek | The festival coincides ---- the school holidays.
collaborate with | with | iş birliği yapmak | Our team collaborates ---- scientists in Japan.
quarrel with | with | kavga etmek | He has quarrelled ---- all his neighbours. | about
combine with | with | ile birleştirmek | Hydrogen combines ---- oxygen to form water.
share with | with | ile paylaşmak | She shares a room ---- her sister.
threaten with | with | ile tehdit etmek | The workers were threatened ---- dismissal. | by
sympathise with | with | duygularını paylaşmak | I sympathise ---- the families of the victims.
contrast with | with | ile tezat oluşturmak | The white walls contrast ---- the dark furniture.
apply to | to | geçerli olmak, başvurmak (yere) | This rule applies ---- everyone in the school. | for
appeal to | to | hitap etmek, başvurmak | The film appeals ---- both children and adults. | for
explain to | to | -e açıklamak | The guide explained the rules ---- the visitors. | for
attach to | to | iliştirmek, bağlamak | Please attach a photograph ---- the form. | with, on, by
happen to | to | başına gelmek | Nobody knows what happened ---- the missing plane. | with, on, in
point to | to | işaret etmek, göstermek | All the evidence points ---- the same person. | at, against
resort to | to | -e başvurmak (son çare) | They had to resort ---- violence to escape.
adjust to | to | alışmak, uyum sağlamak | Our eyes slowly adjusted ---- the dark. | for, in
submit to | to | sunmak, boyun eğmek | The report was submitted ---- the committee. | by
subscribe to | to | abone olmak, katılmak (görüşe) | I do not subscribe ---- that view.
speak to | to | ile konuşmak | May I speak ---- the manager, please? | with, about, for
react to | to | tepki vermek | How did the public react ---- the news? | against, on, with
enter into | into | girmek (anlaşmaya) | The two companies entered ---- an agreement last year.
crash into | into | çarpmak | The car skidded and crashed ---- a tree. | against, on, at, with
force into | into | -e zorlamak | He was forced ---- signing the contract. | by
inject into | into | enjekte etmek | The vaccine is injected ---- the upper arm. | in, with, by
translate into | into | -e çevirmek | Her books have been translated ---- forty languages. | in, from
enrol in | in | kaydolmak | More than 300 students enrolled ---- the course. | for, on, at
be lacking in | in | -den yoksun olmak | His speech was lacking ---- originality.
trust in | in | güvenmek | The villagers trusted ---- their leader. | to
interfere in | in | karışmak (işine) | You should not interfere ---- other people's lives. | with
deter from | from | caydırmak | High fines deter drivers ---- speeding.
hinder from | from | engellemek | The heavy bag hindered him ---- running fast. | in
die from | from | -den ölmek (yara, dış etken) | He died ---- his injuries two days after the accident. | of, with
ban from | from | yasaklamak, men etmek | The player was banned ---- the next three games. | for
infer from | from | çıkarım yapmak | What can we infer ---- these figures? | about, with, by
conclude from | from | sonucuna varmak | The experts concluded ---- the evidence that the fire was an accident. | with, on, by
abstain from | from | uzak durmak, kaçınmak | Athletes must abstain ---- alcohol.
release from | from | -den serbest bırakmak | She was released ---- hospital yesterday. | by, to, into
hear from | from | -den haber almak | I look forward to hearing ---- you. | about, of
resign from | from | istifa etmek | The minister resigned ---- his post. | in
retire from | from | emekli olmak | She retired ---- teaching at the age of sixty.
deduct from | from | -den düşmek, kesmek | Tax is deducted ---- your salary every month.
deduce from | from | sonuç çıkarmak | The detective deduced the truth ---- a few small clues. | by, with
depart from | from | -den ayrılmak, kalkmak | The train departs ---- platform three. | at, on
care about | about | önemsemek | He doesn't care ---- what others think. | for
think about | about | üzerinde düşünmek | She spent hours thinking ---- the problem. | of, on
hear about | about | hakkında duymak | Have you heard ---- the accident? | of, from
dream about | about | rüyasında görmek | Last night I dreamed ---- my old school. | of
ask about | about | hakkında sormak | Several visitors asked ---- the price of the painting. | for
argue about | about | hakkında tartışmak | They are always arguing ---- money. | with, for, against, by
hint at | at | ima etmek | The president hinted ---- changes in the law. | about
laugh at | at | gülmek, alay etmek | Nobody laughed ---- his joke. | about, with, in
stare at | at | gözünü dikip bakmak | It is rude to stare ---- people. | into
shout at | at | -e bağırmak | There is no need to shout ---- me. | to, for, with, about
point at | at | parmakla göstermek | The child pointed ---- the moon. | to, with
aim at | at | hedeflemek, nişan almak | The campaign is aimed ---- young drivers. | for, against, by
marvel at | at | hayran kalmak | Tourists marvel ---- the size of the temple. | about
insure against | against | -e karşı sigortalamak | The house is insured ---- fire. | for, by, with, from
protect against | against | -e karşı korumak | This cream protects the skin ---- the sun. | from, in, by
rebel against | against | başkaldırmak | The peasants rebelled ---- the king. | with, for
compete against | against | -e karşı yarışmak | He will compete ---- the best swimmers in the world. | with, for, by
discriminate against | against | ayrımcılık yapmak | The law forbids employers to discriminate ---- women. | by
vote against | against | aleyhinde oy vermek | The proposal failed because most members voted ---- it. | for, on, with
differentiate between | between | arasında ayrım yapmak | Babies can soon differentiate ---- friendly and angry voices. | from, by
distinguish between | between | -i ayırt etmek | Some people cannot distinguish ---- red and green. | from, by

## Adjective + preposition
accustomed to | to | alışkın | She is accustomed ---- hard work.
addicted to | to | bağımlı | Some teenagers are addicted ---- their phones.
afraid of | of | korkan | Many people are afraid ---- flying. | about, during, from
ashamed of | of | utanan | There is no reason to be ashamed ---- your accent. | about, over
aware of | of | farkında | Few people are aware ---- the danger.
bad at | at | kötü (beceride) | I have always been bad ---- maths. | with, in
based on | on | dayanan | The theory is based ---- years of research.
capable of | of | yapabilecek güçte | The car is capable ---- great speed.
characteristic of | of | -e özgü | Red roofs are characteristic ---- the region. | in
close to | to | yakın | The hotel is close ---- the beach. | by
common in | in | yaygın | Such accidents are common ---- winter. | during, over
composed of | of | -den oluşan | Water is composed ---- hydrogen and oxygen.
concerned about | about | endişeli | Scientists are concerned ---- rising sea levels. | with, by, over, at, for
confident of | of | emin | The team is confident ---- winning. | about, in
conscious of | of | bilincinde | She was conscious ---- everyone watching her.
consistent with | with | tutarlı | The results are consistent ---- earlier findings. | over
content with | with | hoşnut | He is content ---- a simple life. | in
critical of | of | eleştirel | The report was critical ---- the government. | to, for
crucial to | to | için çok önemli | Sleep is crucial ---- good health. | for, in, during
dependent on | on | bağımlı | The country is dependent ---- imported oil. | upon
different from | from | farklı | His account is different ---- mine. | to
eager for | for | istekli | The crowd was eager ---- news. | with
eligible for | for | hak kazanmış, uygun | Students are eligible ---- a discount.
equal to | to | eşit | One mile is equal ---- about 1.6 kilometres. | with
essential for | for | için gerekli | Water is essential ---- life. | to, in, during
exempt from | from | muaf | Charities are exempt ---- tax.
faced with | with | karşı karşıya | The company is faced ---- serious problems. | by
familiar with | with | aşina | Are you familiar ---- this software? | to, from
famous for | for | ünlü | The town is famous ---- its cheese. | over
fond of | of | düşkün | He is very fond ---- classical music.
free from | from | -den arınmış | The water is free ---- harmful bacteria. | of
full of | of | dolu | The streets were full ---- tourists. | with
good at | at | iyi (beceride) | She is good ---- solving problems. | in
guilty of | of | suçlu | He was found guilty ---- fraud.
harmful to | to | zararlı | These chemicals are harmful ---- bees. | for
identical to | to | aynı, tıpatıp | The copy is identical ---- the original. | with
immune to | to | bağışık | Some people are immune ---- the virus. | from, against
independent of | of | -den bağımsız | The two results are independent ---- each other. | from
inferior to | to | -den aşağı | The cheaper product is inferior ---- the original. | in
interested in | in | ilgili | Are you interested ---- joining us?
jealous of | of | kıskanan | He was jealous ---- his brother. | about, over
keen on | on | düşkün, meraklı | She is keen ---- sailing. | about
known for | for | -le tanınan | The region is known ---- its wine. | by
limited to | to | -le sınırlı | Membership is limited ---- fifty people. | by, at
married to | to | evli | She is married ---- a doctor. | by
opposed to | to | karşı | Most residents are opposed ---- the plan. | by, over
peculiar to | to | -e özgü | This plant is peculiar ---- the island. | in, on
popular with | with | arasında sevilen | The café is popular ---- students. | among, for, during
prior to | to | -den önce | Prior ---- the war, the city was wealthy.
prone to | to | yatkın | The area is prone ---- flooding.
proud of | of | gururlu | They are proud ---- their daughter. | about
relevant to | to | ilgili | Is this information relevant ---- the case? | in, for, during
responsible for | for | sorumlu | Who is responsible ---- this mistake? | over, about
rich in | in | zengin | Oranges are rich ---- vitamin C. | with, from
satisfied with | with | memnun | Customers are satisfied ---- the service. | by, about
similar to | to | benzer | Your idea is similar ---- mine. | in, with
subject to | to | tabi, maruz | Prices are subject ---- change. | during
suitable for | for | uygun | The film is not suitable ---- children. | to
superior to | to | -den üstün | The new method is superior ---- the old one. | in
surprised at | at | şaşırmış | We were surprised ---- the result. | by, about, over
suspicious of | of | kuşkulu | Be suspicious ---- offers that seem too good. | about
tired of | of | bıkmış | I am tired ---- hearing the same excuses. | from
typical of | of | -e özgü, tipik | Such behaviour is typical ---- young animals. | for, in, to, among
unique to | to | yalnızca -e özgü | Language is not unique ---- humans. | in, for, among
vulnerable to | to | savunmasız | Old people are vulnerable ---- infection. | in, during
worthy of | of | -e değer | Her courage is worthy ---- respect.
kind to | to | -e karşı nazik | The nurses were very kind ---- the patients. | with
generous to | to | -e karşı cömert | He has always been generous ---- his friends. | with, towards
susceptible to | to | -e yatkın, kolay etkilenen | Older people are more susceptible ---- infection.
sensitive to | to | -e duyarlı | These plants are sensitive ---- cold. | about
indifferent to | to | -e karşı kayıtsız | She seemed indifferent ---- their problems. | about
restricted to | to | ile sınırlı | Parking is restricted ---- residents. | for, by, in
grateful to | to | -e minnettar (kişiye) | I am grateful ---- all my teachers. | for
grateful for | for | için minnettar (şeye) | We are grateful ---- your support. | to
loyal to | to | -e sadık | The soldiers remained loyal ---- their commander.
beneficial to | to | -e yararlı | Regular exercise is beneficial ---- your health. | for
detrimental to | to | -e zararlı | Lack of sleep is detrimental ---- learning. | for
dedicated to | to | -e adanmış | The museum is dedicated ---- the history of the sea. | by
adjacent to | to | -e bitişik | The car park is adjacent ---- the station.
attached to | to | -e bağlı, düşkün | The boy is very attached ---- his grandmother. | with, by
frightened of | of | -den korkan | She has been frightened ---- dogs since childhood. | by, about
envious of | of | -i kıskanan | His colleagues were envious ---- his success. | about, at
short of | of | -i yetersiz, kıt | The hospital is short ---- nurses. | on
ignorant of | of | -den habersiz | Most tourists are ignorant ---- the local customs. | about
sure of | of | -den emin | I am not sure ---- the exact date. | about
certain of | of | -den emin | The team was certain ---- victory. | about
devoid of | of | -den yoksun | The room was devoid ---- any furniture.
representative of | of | -i temsil eden | The sample is representative ---- the whole population.
kind of | of | -in nazikliği (davranış) | It was kind ---- you to help us. | for, to, from
angry with | with | -e kızgın (kişiye) | My mother is angry ---- me because I was late. | at, about, for, by
angry about | about | -e kızgın (konuya) | Residents are angry ---- the plan to close the library. | at, with, by, over
disappointed with | with | -den hayal kırıklığına uğramış | The coach was disappointed ---- the result. | at, by, in, about
pleased with | with | -den memnun | The manager is pleased ---- your progress. | at, about, by
bored with | with | -den sıkılmış | The children soon got bored ---- the game. | of, by, in
fed up with | with | -den bıkmış | I am fed up ---- waiting for him. | of, from
acquainted with | with | -i tanıyan, bilen | Are you acquainted ---- the new rules?
busy with | with | ile meşgul | She is busy ---- the wedding plans. | on, at, in
covered with | with | ile kaplı | The mountains were covered ---- snow. | in, by
crowded with | with | ile dolu, kalabalık | The streets were crowded ---- tourists. | by
honest with | with | -e karşı dürüst | You should be honest ---- your doctor. | to, about
impressed by | by | -den etkilenmiş | The visitors were impressed ---- the quality of the food. | with, at
compatible with | with | ile uyumlu | The software is not compatible ---- older computers. | to
obsessed with | with | -e takıntılı | He is obsessed ---- cleanliness. | by
anxious about | about | -den kaygılı | Parents are anxious ---- their children's future. | for, at
excited about | about | -den heyecanlı | The whole town is excited ---- the festival. | by, at, with
sorry about | about | için üzgün (olaya) | I am sorry ---- the mistake in your bill. | for
sorry for | for | için üzgün, -e acıyan | I feel sorry ---- people who live alone. | about, with, by
enthusiastic about | about | -e hevesli | The pupils are enthusiastic ---- the science project. | with, in, at
optimistic about | about | konusunda iyimser | Economists are optimistic ---- next year. | for, in, by
notorious for | for | ile kötü ünlü | The city is notorious ---- its heavy traffic. | in, with, by
noted for | for | ile tanınan | The region is noted ---- its fine cheese. | by, in, with
anxious for | for | -i çok isteyen | The family is anxious ---- news of their son. | about, to, of, with
necessary for | for | için gerekli | Vitamin D is necessary ---- strong bones. | to, in
shocked at | at | -den şoke olmuş | We were shocked ---- the state of the building. | by, about, with
hopeless at | at | -de çok kötü | I am hopeless ---- remembering names. | in, with, about
fascinated by | by | -den büyülenmiş | As a child, she was fascinated ---- insects. | with, at, in
deficient in | in | -den yana eksik | His diet is deficient ---- iron. | of
involved in | in | -e karışmış, dahil | Several companies were involved ---- the project. | with, by, to
lacking in | in | -den yoksun | The new player is lacking ---- confidence. | of
absent from | from | -de bulunmayan | Ten students were absent ---- school today. | at, in
reliant on | on | -e bağımlı | The village is reliant ---- the river for its water. | in, for
prejudiced against | against | -e karşı ön yargılı | He is prejudiced ---- young drivers. | about, by, to, for
biased against | against | -e karşı taraflı | The report is clearly biased ---- small farmers. | to, for, by, in

## Noun + preposition
access to | to | erişim | Many villages have no access ---- clean water. | for
addition to | to | ek, katkı | The baby is a welcome addition ---- the family. | in
advantage of | of | avantajı | One advantage ---- the system is its low cost. | in, to, with
advice on | on | tavsiye | The website gives advice ---- healthy eating. | about, for, against
alternative to | to | alternatif | Is there any alternative ---- surgery? | for
approach to | to | yaklaşım | We need a new approach ---- teaching. | in, for
attack on | on | saldırı | The attack ---- the city lasted three days. | against, in, by, at, from
attempt at | at | girişim | His first attempt ---- cooking was a disaster. | in
attention to | to | dikkat | Pay attention ---- the details.
attitude towards / to | to | tutum | Her attitude ---- work has changed. | about, at, in, during
awareness of | of | farkındalık | Public awareness ---- the problem is growing. | about, on
belief in | in | inanç | His belief ---- justice never weakened. | about, of
cause of | of | nedeni | The cause ---- the fire is unknown. | for, behind
change in | in | değişiklik | There has been a change ---- the weather. | of, with
cure for | for | çare | There is still no cure ---- the common cold.
damage to | to | hasar | The storm caused damage ---- many houses. | in
decrease in | in | azalış | There was a sharp decrease ---- sales. | of
demand for | for | talep | Demand ---- organic food is rising. | of
difference between | between | arasındaki fark | What is the difference ---- the two words? | in, of, with
difficulty in | in | güçlük | He has difficulty ---- breathing. | with
effect on | on | etki | The drug has no effect ---- adults. | in, for, with, over
emphasis on | on | vurgu | The school places great emphasis ---- sport. | upon, during
evidence of | of | kanıt | There is no evidence ---- life on the planet. | for, from, about, against
example of | of | örnek | This is a good example ---- modern art. | for, in, from
exception to | to | istisna | There are few exceptions ---- this rule. | in, under
experience in | in | deneyim | She has ten years' experience ---- teaching. | of, with, from
fight against | against | -e karşı mücadele | The fight ---- cancer continues. | with, over, for, about
impact on | on | etki | Tourism has had a huge impact ---- the island. | in, upon
improvement in | in | iyileşme | There has been an improvement ---- her health. | on, to, of, over
increase in | in | artış | An increase ---- temperature kills the coral. | of
influence on | on | etki | His teacher was a strong influence ---- him. | over, upon, in
interest in | in | ilgi | Interest ---- space travel is growing. | for, about, from
key to | to | anahtarı | Practice is the key ---- success. | for, of, in
need for | for | ihtiyaç | There is an urgent need ---- doctors. | of
objection to | to | itiraz | Is there any objection ---- the proposal? | against, about, from, during
opposition to | to | muhalefet | Opposition ---- the war grew quickly. | during, from, over, in
reason for | for | neden | Nobody knows the reason ---- the delay. | behind, of
relationship with | with | ilişki | He has a good relationship ---- his father. | to
reaction to | to | tepki | What was her reaction ---- the news? | about, on, at, during
respect for | for | saygı | Show respect ---- other cultures. | to, towards, in
response to | to | yanıt, tepki | The law was a response ---- public anger. | from, by, against
risk of | of | risk | Smoking increases the risk ---- heart disease. | for, from
rise in | in | yükseliş | There has been a rise ---- crime. | of
solution to | to | çözüm | There is no easy solution ---- the problem. | for, of
threat to | to | tehdit | Pollution is a threat ---- marine life. | for, against, in, of
fall in | in | -de düşüş | There has been a sharp fall ---- prices. | of, by, to, from
confidence in | in | -e güven | The public has lost confidence ---- the government. | with, of
interference in | in | -e müdahale | The people do not want foreign interference ---- their politics. | with, to, on
participation in | in | -e katılım | Participation ---- the study is voluntary. | to, by
skill in | in | -de beceri | The job requires skill ---- dealing with people. | at, for, with, of
faith in | in | -e inanç, güven | She never lost faith ---- her son. | of, on
proof of | of | -in kanıtı | You need proof ---- your identity. | for, about
intention of | of | niyeti | He has no intention ---- selling the house. | for, to, about
shortage of | of | -in kıtlığı | There is a shortage ---- clean water in the region. | in, on
disadvantage of | of | -in dezavantajı | The main disadvantage ---- the plan is its cost. | to, for, with, in
possibility of | of | -in olasılığı | There is a possibility ---- rain this afternoon. | for, in, by
responsibility for | for | -in sorumluluğu | Nobody took responsibility ---- the accident. | of, in, to, on
a search for | for | -i arayış | The search ---- the missing child continues. | of, by, with
admiration for | for | -e hayranlık | I have great admiration ---- her courage. | of, to
compensation for | for | -in tazminatı | The passengers received compensation ---- the delay. | from, to, with, by
permission for | for | -in izni | They asked for permission ---- a street party. | to, of, on
remedy for | for | -in çaresi | Honey is an old remedy ---- sore throats. | to, against, of
room for | for | -e yer | There is always room ---- improvement. | of, in, to, with
sympathy for | for | -e sempati, acıma | She felt no sympathy ---- the thief. | with, to, about, from
preference for | for | -i yeğleme | Cats show a preference ---- warm places. | to, of, in
marriage to | to | ile evlilik | Her marriage ---- the prince surprised everyone. | with, by
commitment to | to | -e bağlılık | The company has a strong commitment ---- quality. | for, in, on
indifference to | to | -e kayıtsızlık | His indifference ---- his family shocked us. | about, with, of
invitation to | to | -e davet | Did you get an invitation ---- the wedding? | for, from, at
answer to | to | -in yanıtı | Nobody knew the answer ---- the question. | of, for, on
contribution to | to | -e katkı | His greatest contribution ---- science was a simple equation. | in, for, with, by
resistance to | to | -e direnç | The bacteria have developed resistance ---- antibiotics. | against, of, by
congratulations on | on | için tebrikler | Congratulations ---- your new job! | for, about, with, in
dependence on | on | -e bağımlılık | The country wants to reduce its dependence ---- oil. | of, to, for
reliance on | on | -e aşırı güven | Our reliance ---- computers is growing. | to, of, in
expert on | on | konusunda uzman | She is an expert ---- ancient coins. | in, at, about, of
ban on | on | -e yasak | The ban ---- plastic bags begins in May. | of, for, against
familiarity with | with | -e aşinalık | Familiarity ---- the local language is an advantage. | of, in, to
contact with | with | ile temas | Avoid contact ---- people who have flu. | by, from, of, to
connection with | with | ile bağlantı | The police found no connection ---- the earlier crime. | to, in, by, from
problem with | with | ile ilgili sorun | There is a problem ---- the engine. | in, of, for, about
deviation from | from | -den sapma | Any deviation ---- the plan will cause delays. | of, in, to, by
protection from | from | -den korunma | The trees give protection ---- the wind. | against, of, for, by
an escape from | from | -den kaçış | His escape ---- the prison was filmed later. | of, to, by, in
dispute over | over | üzerine anlaşmazlık | The dispute ---- the border has lasted for decades. | about, on, at, in, for, with, by
controversy over | over | üzerine tartışma | There is much controversy ---- the new law. | about, on, in, with, of, by, for, at
protection against | against | -e karşı koruma | The vaccine offers protection ---- several diseases. | from, of, for, in
discrimination against | against | -e karşı ayrımcılık | The law bans discrimination ---- disabled people. | of, by, with, in, from, to, about
discussion about | about | hakkında tartışma | There was a long discussion ---- the budget. | of, on, in, with, by, at

## Preposition + noun
at a loss | at | ne yapacağını bilemez | I was ---- a loss to explain his behaviour.
at all costs | at | ne pahasına olursa olsun | War must be avoided ---- all costs.
at first sight | at | ilk bakışta | ---- first sight, the problem seems simple. | from, on
at random | at | rastgele | The numbers were chosen ---- random.
at risk | at | tehlikede | Thousands of jobs are ---- risk.
at the expense of | at | pahasına | He became rich ---- the expense of others.
by accident | by | kazara | Penicillin was discovered ---- accident. | without
by chance | by | tesadüfen | We met ---- chance at the airport.
by no means | by | hiçbir şekilde | The battle is ---- no means over.
by virtue of | by | sayesinde, nedeniyle | He became king ---- virtue of his birth.
for the sake of | for | uğruna | They stayed together ---- the sake of the children.
from scratch | from | sıfırdan | We had to start again ---- scratch.
in accordance with | in | uyarınca | The work was done ---- accordance with the law.
in advance | in | önceden | You should book your ticket ---- advance.
in charge of | in | -den sorumlu | Who is ---- charge of this department?
in common | in | ortak | The two sisters have little ---- common.
in danger of | in | tehlikesinde | The species is ---- danger of extinction.
in favour of | in | lehinde | Most members voted ---- favour of the plan.
in terms of | in | açısından | The trip was cheap ---- terms of money.
in vain | in | boşuna | They searched ---- vain for survivors.
in the long run | in | uzun vadede | Good tools save money ---- the long run. | over
on average | on | ortalama olarak | ---- average, people sleep eight hours a night.
on behalf of | on | adına | He spoke ---- behalf of the whole team. | in
on purpose | on | kasten | I am sure she did it ---- purpose. | with, without, for
on the verge of | on | eşiğinde | The company is ---- the verge of collapse.
on the whole | on | genel olarak | ---- the whole, the trip was a success.
on time | on | tam zamanında | The train arrived exactly ---- time.
out of date | out of | modası geçmiş, eski | These figures are ---- date. | up to
out of order | out of | bozuk | The lift is ---- order again. | in
out of the question | out of | söz konusu bile değil | A holiday this year is ---- the question. | without
over the years | over | yıllar içinde | The city has changed greatly ---- the years. | through, with
to some extent | to | bir dereceye kadar | I agree with you ---- some extent.
under construction | under | yapım aşamasında | The new airport is still ---- construction.
under control | under | kontrol altında | Firefighters have the fire ---- control.
under no circumstances | under | hiçbir koşulda | ---- no circumstances should you open this door. | in
under pressure | under | baskı altında | She works well ---- pressure. | without, with
under the influence of | under | etkisi altında | He painted it ---- the influence of Cézanne.
with regard to | with | ile ilgili olarak | We have a question ---- regard to your order. | in, without
with the exception of | with | dışında, hariç | Everyone came, ---- the exception of Mary.
without exception | without | istisnasız | All students, ---- exception, must wear a uniform. | with
without doubt | without | kuşkusuz | It was ---- doubt the best film of the year. | beyond, in, no
at first | at | başta, ilk önce | ---- first I didn't like the city, but now I love it. | from, with
at least | at | en az, hiç değilse | The journey takes ---- least three hours.
at most | at | en fazla | The repair will take two days ---- most.
at any rate | at | her hâlde, en azından | ---- any rate, the worst part is over. | by
at the latest | at | en geç | Please reply by Monday ---- the latest.
at short notice | at | kısa süre kala haber verilerek | The meeting was cancelled ---- short notice. | on, with, by, in
at a disadvantage | at | dezavantajlı durumda | Students without a computer are ---- a disadvantage.
at a profit | at | kârla | They sold the house ---- a profit. | for, with
at leisure | at | acele etmeden, rahat rahat | You can read the documents ---- your leisure. | in, for, with
at large | at | genel olarak, firarda | The escaped prisoner is still ---- large.
at the mercy of | at | -in insafına kalmış | The small boat was ---- the mercy of the waves. | in, by, under
at stake | at | tehlikede, söz konusu | Thousands of jobs are ---- stake. | in, on
by far | by | açık ara | This is ---- far the best film of the year.
by heart | by | ezbere | The actors must learn their lines ---- heart. | from, in, with
by all means | by | elbette, mutlaka | ---- all means come and see us when you are in town. | with, for
by means of | by | aracılığıyla | The stones were lifted ---- means of ropes.
by name | by | ismen | The teacher knows all her students ---- name. | with, from, in
by sight | by | şeklen, görünce (tanımak) | I know him only ---- sight. | at, from, in
by now | by | şimdiye kadar | They should have arrived ---- now. | from, for, at, on
by and large | by | genel olarak | ---- and large, the project has been a success. | at
by mistake | by | yanlışlıkla | I took your umbrella ---- mistake. | in, with, from
for now | for | şimdilik | That is enough ---- now. | from, by, at, on, until
for sale | for | satılık | The old farmhouse is ---- sale. | on, in, at
for a while | for | bir süre | Sit down and rest ---- a while. | after, in
for a change | for | değişiklik olsun diye | Let's eat out ---- a change. | with
for better or worse | for | iyi de olsa kötü de olsa | ---- better or worse, television has changed our lives. | with
for want of | for | -in yokluğundan | The plants died ---- want of water. | in, from, by
from now on | from | bundan sonra | ---- now on, all visitors must show a card. | by, for, until
from bad to worse | from | kötüden daha kötüye | The situation went ---- bad to worse.
from the point of view of | from | -in bakış açısından | The story is told ---- the point of view of a child. | in, by, with
from personal experience | from | kişisel deneyimden | I know ---- personal experience how hard it is. | by, with, in, of
under age | under | yaşı tutmayan | He was refused a licence because he was ---- age. | of, for, by, at
under the impression | under | sanısında | I was ---- the impression that you were married. | with, in, by, at
under guarantee | under | garantili | The washing machine is still ---- guarantee. | in, with, by, on, for
under obligation | under | yükümlülük altında | You are ---- no obligation to buy anything. | in, with, on, by
under suspicion | under | şüphe altında | Two employees are ---- suspicion. | on, in, by, with, of
under discussion | under | görüşülmekte | The new law is still ---- discussion. | in, on, for, at, by
under consideration | under | değerlendirilmekte | Your application is ---- consideration. | in, for, on, by, at
under the circumstances | under | bu koşullarda | ---- the circumstances, we had no other choice. | in, by, with, for
without fail | without | mutlaka, aksatmadan | She calls her mother every Sunday ---- fail. | with, by, in, for
without notice | without | haber vermeden | The factory closed ---- notice. | with, by, on, at, in, for, to
without success | without | başarısızca | They searched for the ring ---- success. | with, for, by, in, to, from
without warning | without | uyarmadan, ansızın | The volcano erupted ---- warning. | with, by, at, on, in, for, after
without regard to | without | -e aldırmadan | He drove ---- regard to the safety of others. | with, in
without consent | without | izni olmadan | The photo was published ---- her consent. | with, by, for, on, from, to
in compliance with | in | -e uygun olarak | The factory was built ---- compliance with the law.
in defiance of | in | -e meydan okuyarak | They held the march ---- defiance of the ban.
in light of | in | -in ışığında | ---- light of recent events, the trip was cancelled. | by, with
in respect of | in | -e ilişkin | The court made an order ---- respect of the property. | with
in store for | in | -i bekleyen (gelecekte) | Nobody knows what is ---- store for us. | on, at
in the face of | in | karşısında (zorluk) | She showed great courage ---- the face of danger.
in touch with | in | ile iletişim hâlinde | We are still ---- touch with our old neighbours.
on the brink of | on | -in eşiğinde | The company is ---- the brink of bankruptcy. | at, to
on the point of | on | -mek üzere | I was ---- the point of leaving when he arrived. | at
on the spot | on | hemen orada | Two people were killed ---- the spot. | at, in
on no account | on | hiçbir surette | ---- no account should you open this door. | by, for
on the way | on | yolda | We stopped for coffee ---- the way to the airport. | by, in
on fire | on | yanmakta | The neighbours saw that the roof was ---- fire. | in, by, at
on strike | on | grevde | The bus drivers have been ---- strike for a week.
on alert | on | tetikte | The army is ---- alert because of the crisis. | at, in
on a diet | on | diyette | She has been ---- a diet since January. | with, in
on the market | on | piyasada | It is the cheapest phone ---- the market. | in, at, for
on good terms with | on | ile arası iyi | He is ---- good terms with all his neighbours. | in, with
on the basis of | on | -e dayanarak | Players are chosen ---- the basis of their results. | by, with
on the increase | on | artmakta | Street crime is ---- the increase. | in, at
on impulse | on | düşünmeden, içinden gelerek | I bought the dress ---- impulse. | by, with, from
on business | on | iş için | My father is in Berlin ---- business. | for, in
in cash | in | nakit | Can I pay ---- cash? | by, with
in writing | in | yazılı olarak | Please confirm your decision ---- writing. | by, with
in the way | in | yolu tıkayan, engel | Please move your car; it is ---- the way. | on, by
in general | in | genel olarak | ---- general, women live longer than men. | by
in order | in | düzgün, sırasıyla | All your papers seem to be ---- order. | on
in silence | in | sessizce | They finished their meal ---- silence. | with
in pain | in | ağrı çeken | The injured man was ---- great pain. | with, by
in a hurry | in | aceleyle | He left the house ---- a hurry. | with
in trouble | in | başı dertte | If the boss finds out, we will be ---- trouble.
in debt | in | borçlu | The family has been ---- debt for years. | by, with
in self-defence | in | kendini savunmak için | He said he had hit the man ---- self-defence. | for, by, with
in some respects | in | bazı bakımlardan | The two plans are similar ---- some respects. | with, to, by, at
in captivity | in | tutsaklıkta, kafeste | Some animals do not breed ---- captivity. | by, under, into
in progress | in | sürmekte | Repairs are still ---- progress. | on, at
in public | in | herkesin önünde | She hates speaking ---- public. | to, at, on
in demand | in | aranan, talep gören | Good engineers are always ---- demand. | on, at
in harmony with | in | ile uyum içinde | These people live ---- harmony with nature.
in agreement with | in | ile aynı görüşte | We are ---- agreement with your proposal.
in shifts | in | vardiyalı | The nurses work ---- shifts. | by, on
in comparison with | in | ile karşılaştırıldığında | The car is cheap ---- comparison with others. | by
in need of | in | -e muhtaç | The building is ---- need of repair. | for
in return for | in | karşılığında | He gave me lunch ---- return for my help. | as, by
in honour of | in | onuruna | A dinner was held ---- honour of the president. | to, for
in proportion to | in | -e oranla | The head is large ---- proportion to the body. | by
in pursuit of | in | -in peşinde | Many people move to cities ---- pursuit of a better life. | on
in relation to | in | -e ilişkin, -e göre | Wages are low ---- relation to prices. | with
in search of | in | -i aramak için | The birds fly south ---- search of food. | on
in the course of | in | -in akışı içinde | Many changes took place ---- the course of the century. | over, by, at, for
for the benefit of | for | -in yararına | The concert was held ---- the benefit of the hospital. | to
of the opinion | of | görüşünde | Most doctors are ---- the opinion that the drug is safe. | in, under, with, by, at, on
of importance | of | önemli | The discovery is ---- great importance to medicine. | with, in, by
with the advent of | with | -in ortaya çıkışıyla | ---- the advent of the internet, shopping has changed. | by, at, since, from, for
with the help of | with | yardımıyla | She opened the box ---- the help of a knife. | by, from
within reach of | within | -e yakın, ulaşılabilir | The hotel is ---- easy reach of the beach. | in, at, by, with, on
to my surprise | to | beni şaşırtarak | ---- my surprise, nobody was at home. | with, for
up to date | up | güncel | This guidebook is ---- to date. | at, by, on, in, with
`,fe=`
## Sentence adverbs: kesinlik ve görüş @a
açıkça, belli ki | obviously, clearly, evidently, plainly | [Clearly], the old system no longer works.
görünüşe göre | apparently, seemingly, ostensibly, on the face of it | [Apparently], the letter was never delivered.
kuşkusuz, kesinlikle | undoubtedly, certainly, definitely, unquestionably, undeniably | She is [undoubtedly] one of the best writers of her time.
muhtemelen | probably, presumably, in all likelihood | The shop is closed, so they are [probably] on holiday.
belki, olabilir ki | perhaps, maybe, possibly, conceivably | [Perhaps] the results would be different with a larger group.
iddiaya göre, sözde | allegedly, supposedly, purportedly | He [allegedly] stole documents from the company.
aslında, gerçekte | actually, in fact, in reality, as a matter of fact | The building looks old, but it was [actually] built in 1990.
esasen, temelde | basically, essentially, fundamentally, in essence | The two theories are [essentially] the same.
gerçekten de | indeed, truly, genuinely | The task was [indeed] harder than we had expected.
teoride, kâğıt üzerinde | theoretically, in theory, on paper | [Theoretically], the machine could run for a hundred years.

## Sentence adverbs: tutum @b
ne yazık ki | unfortunately, sadly, regrettably | [Unfortunately], most of the paintings were lost in the fire.
neyse ki | fortunately, luckily, thankfully | [Fortunately], nobody was injured in the accident.
şaşırtıcı biçimde | surprisingly, astonishingly, strikingly, amazingly | [Surprisingly], the cheapest phone performed best.
ilginçtir ki | interestingly, curiously, intriguingly | [Interestingly], the same custom exists in two distant countries.
açıkçası, dürüst olmak gerekirse | frankly, honestly, to be honest, candidly, truthfully | [Frankly], I do not think the plan will work.
beklendiği gibi | predictably, unsurprisingly, as expected | [Predictably], prices rose as soon as the tax was introduced.
kısaca | briefly, in short, in brief, in a nutshell | [In short], the experiment was a failure.
umarım ki | hopefully, with any luck | [Hopefully], the weather will be better tomorrow.
ideal olarak | ideally, in an ideal world | [Ideally], every child should learn to swim.
bu arada, sırası gelmişken | incidentally, by the way | [Incidentally], I met your cousin at the conference.
ne gariptir ki | strangely, oddly, strangely enough | [Strangely], nobody heard the explosion.
doğal olarak, haliyle | naturally, of course, understandably | [Naturally], the parents were worried about their son.
ne ironiktir ki | ironically, paradoxically | [Ironically], the fire station burned down.
bana göre, şahsen | personally, in my opinion, in my view | [Personally], I prefer the old design.

## Focus adverbs @c
yalnızca | only, solely, merely, exclusively, purely, simply | The decision was based [solely] on cost.
özellikle | especially, particularly, in particular, notably | Children are [particularly] sensitive to air pollution.
başlıca, büyük ölçüde | mainly, mostly, chiefly, primarily, largely, predominantly | The disease affects [mainly] older people.
tam olarak | exactly, precisely, just | Nobody knows [exactly] when the city was founded.
de, ayrıca | also, too, as well | Whales are mammals, and dolphins are [too].

## Sıklık @d
sık sık | often, frequently, repeatedly, many a time | Symptoms [frequently] appear in early childhood.
genellikle | generally, usually, normally, typically, as a rule, ordinarily | The process [typically] takes about two weeks.
nadiren | rarely, seldom, hardly ever, infrequently | Snow [seldom] falls in this part of the country.
ara sıra | occasionally, sometimes, at times, from time to time, now and then | We [occasionally] eat out at weekends.
sürekli | constantly, continually, continuously, perpetually, all the time | Languages are [constantly] changing.
yaygın olarak | widely, commonly, extensively | English is [widely] used in science.

## Derece @d
son derece | extremely, exceedingly, immensely, exceptionally, highly | The climb is [extremely] dangerous in winter.
oldukça | fairly, rather, quite, reasonably, pretty | The instructions are [fairly] easy to follow.
önemli ölçüde | considerably, significantly, substantially, markedly, appreciably | Sales have increased [considerably] since last year.
tamamen | completely, entirely, totally, wholly, utterly, thoroughly, altogether | The town was [completely] destroyed by the earthquake.
kısmen | partly, partially, in part, to some extent | The failure was [partly] due to bad weather.
neredeyse | almost, nearly, virtually, practically | It is [virtually] impossible to find a flat here.
güçlükle, ancak | barely, hardly, scarcely | I could [hardly] hear what she was saying.
biraz, az miktarda | slightly, somewhat, marginally, a little | The second version is [slightly] longer than the first.
yaklaşık olarak | approximately, roughly, about, around | The wall is [approximately] three metres high.
görece | relatively, comparatively | The new treatment is [relatively] cheap.
yeterince | sufficiently, adequately, enough | The workers were not [adequately] trained.
ciddi biçimde, ağır | seriously, severely, gravely | Three passengers were [seriously] injured in the crash.

## Zaman @e
aniden | suddenly, abruptly, all of a sudden, unexpectedly | The meeting ended [abruptly] when the alarm rang.
hemen | immediately, instantly, at once, right away, promptly | The doctor was called [immediately].
hızla | rapidly, quickly, swiftly, speedily | The population of the city is growing [rapidly].
yavaş yavaş | gradually, progressively, little by little, step by step | The patient [gradually] regained her strength.
yakında | soon, shortly, before long | The new library will open [shortly].
sonunda, en sonunda | eventually, finally, ultimately, in the end, at last | After years of work, they [eventually] found a cure.
başlangıçta | initially, originally, at first, at the outset | The drug was [originally] developed for animals.
daha önce | previously, formerly, earlier, beforehand | The island was [previously] thought to be empty.
son zamanlarda | recently, lately, of late | Interest in local food has grown [lately].
şu anda | currently, presently, at present, at the moment | The museum is [currently] closed for repairs.
aynı anda | simultaneously, at the same time, concurrently | Both teams worked on the problem [simultaneously].
sonradan | subsequently, afterwards, later, thereafter | He was arrested and [subsequently] released.
geçici olarak | temporarily, for the time being, provisionally | The road has been [temporarily] closed.
kalıcı olarak | permanently, for good, forever | The accident [permanently] damaged his hearing.

## Biçim @f
kasten | deliberately, intentionally, on purpose, purposely, consciously | The fire was started [deliberately].
yanlışlıkla | accidentally, by accident, by mistake, inadvertently, unintentionally | I [accidentally] deleted the file.
isteyerek | willingly, voluntarily, readily, gladly | She [readily] agreed to help us.
gönülsüzce | reluctantly, unwillingly, grudgingly | He [reluctantly] accepted the new conditions.
dikkatle | carefully, cautiously, attentively | Read the instructions [carefully].
kolayca | easily, effortlessly, with ease, without difficulty | The shape can [easily] be recognised.
birlikte | together, jointly, collectively, in cooperation | The report was [jointly] written by two institutes.
ayrı ayrı | separately, individually, one by one | Each patient was examined [individually].
gizlice | secretly, covertly, in secret | They [secretly] recorded the conversation.
kendiliğinden | automatically, spontaneously, of its own accord | The doors open [automatically].
doğru biçimde | correctly, accurately, properly | The device measures temperature [accurately].
akıllıca | wisely, sensibly, prudently | She [wisely] decided to wait for a better offer.
gizli kalmak kaydıyla | confidentially, in confidence, off the record | The minister told the journalist about the plan [off the record].
`;function pe(e,t,n){return Math.min(Math.max(e,t),n)}function me(e,t){let n=10**t;return Math.round(e*n)/n}function he(e){return typeof e==`object`&&!!e}function ge(e){if(!Array.isArray(e))return!1;for(let t of e)if(typeof t!=`number`||!Number.isFinite(t))return!1;return!0}function _e(e){return!!e&&!Array.isArray(e)&&typeof e==`object`}function ve(e){return Number.isFinite(e)}Object.freeze(Object.create(null));function ye(e){return{"~standard":{version:1,vendor:`@open-spaced-repetition/srs-kit`,validate:e},parse(t){let n=e(t);if(n.issues)throw new be(n.issues);return n.value},safeParse(t){let n=e(t);return n.issues?{success:!1,issues:n.issues}:{success:!0,data:n.value}}}}var be=class e extends Error{issues;constructor(t){super(t.map(e=>e.message).join(`
`)),this.name=`SRSSchemaError`,this.issues=t,Error?.captureStackTrace?.(this,e)}},xe=ye(e=>{if(!_e(e))return{issues:[{message:`Expected fractional days config`}]};let t=e.fractionalDays!==void 0&&e.fractionalDays;return typeof t==`boolean`?{value:{fractionalDays:t}}:{issues:[{message:`Expected fractionalDays to be a boolean`}]}}),C=Object.freeze({Manual:0,Again:1,Hard:2,Good:3,Easy:4});Object.freeze([C.Manual,C.Again,C.Hard,C.Good,C.Easy]),Object.freeze([C.Again,C.Hard,C.Good,C.Easy]);var w=Object.freeze({New:0,Learning:1,Review:2,Relearning:3});Object.freeze([w.New,w.Learning,w.Review,w.Relearning]);function Se(e){return e}function Ce(e){return e}var we=ye(e=>he(e)&&ve(e.stability)&&ve(e.difficulty)?{value:{stability:e.stability,difficulty:e.difficulty}}:{issues:[{message:`Expected FSRS memory state`}]}),Te=class e extends Error{constructor(t=`FSRS Error`){super(t),this.name=`FSRSError`,Error.captureStackTrace?.(this,e)}},T=class e extends Te{constructor(t){super(t),this.name=`FSRSValidationError`,Error.captureStackTrace?.(this,e)}},E=Object.freeze([{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:1/0,factor:.05}]);function Ee(e,t,n,r=E){let i=1;for(let t of r)i+=t.factor*Math.max(Math.min(e,t.end)-t.start,0);let a=Math.min(e,n),o=Math.max(2,Math.round(a-i)),s=Math.min(Math.round(a+i),n);return a>t&&(o=Math.max(o,t+1)),o=Math.min(o,s),{minInterval:o,maxInterval:s}}function De(e){let t=0x811c9dc5;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Oe(e){let t=e>>>0;return()=>{let e=t+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ke=e=>Oe(De(e));function D(e,t,n,r){if(!n.enableFuzz||e<2.5)return n.fractionalDays?e:Math.round(e);let{minInterval:i,maxInterval:a}=Ee(e,t,n.maximumInterval),o=ke(r??String(Date.now()))();return Math.floor(o*(a-i+1)+i)}var O=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/,Ae=e=>{if(typeof e!=`string`||e.length<2)throw new T(`Invalid step value: ${e}`);let t=e.slice(-1),n=e.slice(0,-1);if(!O.test(n))throw new T(`Invalid step value: ${e}`);let r=Number(n);if(!Number.isFinite(r))throw new T(`Invalid step value: ${e}`);let i;switch(t){case`m`:i=r;break;case`h`:i=r*60;break;case`d`:i=r*1440;break;default:throw new T(`Invalid step unit: ${e}, expected m/h/d`)}if(!Number.isFinite(i)||!Number.isFinite(i*60))throw new T(`Invalid step value: ${e}`);return i},je=(e,t,n)=>{let r=t===w.Relearning||t===w.Review?e.relearningSteps:e.learningSteps,i=r.length;if(i===0||n>=i)return{};let a=r[Math.max(0,n)];if(t===w.Review)return{[C.Again]:{scheduledMinutes:Ae(a),nextStep:0}};let o=Ae(r[0]),s=i>1?Ae(r[1]):void 0,c=s===void 0?o*1.5:(o+s)/2,l={[C.Again]:{scheduledMinutes:o,nextStep:0},[C.Hard]:{scheduledMinutes:c,nextStep:n}},u=r[n+1];if(u){let e=n===0&&s!==void 0?s:Ae(u);e>0&&(l[C.Good]={scheduledMinutes:e,nextStep:n+1})}return l},Me=Object.freeze([`1m`,`10m`]),Ne=Object.freeze([`10m`]);function Pe(e,t){let n=Math.min(e[0],t);if(e.length===1)return[n];let r=Math.min(Math.max(e[1],n===0?0:n+1),t);if(e.length===2)return[n,r];let i=Math.min(Math.max(e[2],r===0?0:r+1),t);return e.length===3?[n,r,i]:[n,r,i,Math.min(Math.max(e[3],i===0?0:i+1),t)]}Object.freeze({coefficients:Object.freeze([-.202,9.14,-.0978,.226,-5.31,-7.44,24.1,-.375,1.81,-22.9,-5.82,22.3,1.72,-1.99,-19.4]),costWeightMin:0,costWeightMax:1024,retentionMin:.3,retentionMax:.995,bounds:Object.freeze({sMin:1e-4,sMax:36500,dMin:1,dMax:10})});function Fe(){let e=globalThis.crypto;if(typeof e?.randomUUID==`function`)return e.randomUUID();let t=new Uint8Array(16);if(typeof e?.getRandomValues==`function`)e.getRandomValues(t);else for(let e=0;e<t.length;e+=1)t[e]=Math.floor(Math.random()*256);t[6]=t[6]&15|64,t[8]=t[8]&63|128;let n=Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``);return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}function Ie(e){if(typeof e==`string`&&e.length>0||typeof e==`number`&&Number.isFinite(e))return e}var Le=ye(e=>{if(!_e(e))return{issues:[{message:`Expected fuzzing config object`}]};let{enableFuzz:t,maximumInterval:n}=e;if(typeof t!=`boolean`)return{issues:[{message:`Expected enableFuzz boolean`}]};if(typeof n!=`number`||!Number.isSafeInteger(n)||n<=0)return{issues:[{message:`Expected positive integer maximumInterval`}]};let r=xe[`~standard`].validate(e);return r.issues?r:{value:{enableFuzz:t,maximumInterval:n,fractionalDays:r.value.fractionalDays}}}),Re=ye(e=>{if(!_e(e))return{issues:[{message:`Expected fuzzing card init input object`}]};if(e.cardId===void 0)return{value:{}};let t=Ie(e.cardId);return t===void 0?{issues:[{message:`Expected new card cardId`}]}:{value:{cardId:t}}}),ze=ye(e=>{if(!_e(e))return{issues:[{message:`Expected card cardId`}]};let t=Ie(e.cardId);if(t===void 0)return{issues:[{message:`Expected card cardId`}]};let{reps:n}=e;return typeof n!=`number`||!Number.isSafeInteger(n)||n<0?{issues:[{message:`Expected non-negative integer reps`}]}:{value:{cardId:t,reps:n}}}),Be=ye(e=>{if(!_e(e))return{issues:[{message:`Expected revlog cardId`}]};let t=Ie(e.cardId);return t===void 0?{issues:[{message:`Expected revlog cardId`}]}:{value:{cardId:t}}}),Ve=Symbol(`ts-fsrs.fuzzing.decorator`);function He(e={}){let{fuzzingRange:t=E,rng:n=ke}=e;function r(e,r){if(!e.config.enableFuzz)return;let i=e.candidate;if(i[Ve])return;i[Ve]=!0;let a=i.nextInterval,o=`${e.input.card.cardId}${r}`,s;i.nextInterval=(r,i)=>{let c=a(r,i);if(c<2.5)return e.config.fractionalDays?c:Math.round(c);let{minInterval:l,maxInterval:u}=Ee(c,e.elapsedDays,e.config.maximumInterval,t);return s??=n(o)(),Math.floor(s*(u-l+1)+l)}}return Se({name:Symbol(`ts-fsrs.fuzzing`),schema:{config:Le,cardInitInput:Re,card:ze,revlog:Be},defaultValue:{card(e){return e.operation===`forget`?{cardId:e.input.cardId,reps:e.config.clearStatsOnForget===!1?e.input.reps:0}:{cardId:e.input.cardId??Fe(),reps:0}}},handlers:{nextInterval(e,t){r(e,e.input.card.reps+1),e.config.enableFuzz&&(e.scheduledDays=void 0),t()},review(e,t){let n=e.input.card,i=n.reps+1;r(e,i),t(),e.result.card.cardId=n.cardId,e.result.card.reps??=i,e.result.revlog.cardId=n.cardId},rollback(e,t){t(),e.result.card.cardId=e.input.revlog.cardId,e.result.card.reps??=Math.max(0,e.input.card.reps-1)}}})}He();var Ue=.5;Object.freeze({sMin:.01,sMax:36500,dMin:1,dMax:10}),Object.freeze([.40255,1.18385,3.173,15.69105,7.1949,.5345,1.4604,.0046,1.54575,.1192,1.01925,1.9395,.11,.29605,2.2698,.2315,2.9898,.51655,.6621]);var We=.1542,Ge=Object.freeze({sMin:.001,sMax:36500,dMin:1,dMax:10}),Ke=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,We]),qe=(e,t=!0)=>[[Ge.sMin,100],[Ge.sMin,100],[Ge.sMin,100],[Ge.sMin,100],[Ge.dMin,Ge.dMax],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,e],[0,e],[t?.01:0,.8],[.1,.8]],Je=(e,t=0,n=!0)=>{let r=qe(2,n).slice(0,e.length);if(Math.max(0,t)>1&&e.length>=19){let n=pe(e[11]||0,r[11][0],r[11][1]),i=pe(e[13]||0,r[13][0],r[13][1]),a=pe(e[14]||0,r[14][0],r[14][1]),o=-(Math.log(n)+Math.log(2**i-1)+a*.3)/t,s=pe(me(Math.sqrt(Math.max(o,0)),8),.01,2);r[17]=[r[17][0],s],r[18]=[r[18][0],s]}return r.map(([t,n],r)=>pe(e[r]||0,t,n))},Ye=(e,t=0,n=!0)=>{let r=Je(Array.from(e),t,n);if(!(e.length===Ke.length&&r.every((t,n)=>t===e[n])))throw new T(`Expected FSRS6 weights within model bounds.`);return e},Xe=e=>{if(!Array.isArray(e)||e.length===0)return[...Ke];switch(e.length){case 21:return Array.from(e);case 19:return Array.from(e).concat([0,Ue]);case 17:{let t=Array.from(e);return t[4]=+(t[5]*2+t[4]).toFixed(8),t[5]=+(Math.log(t[5]*3+1)/3).toFixed(8),t[6]=+(t[6]+.5).toFixed(8),t.concat([0,0,0,Ue])}default:throw new T(`Invalid parameters length "${e.length}", expected 17, 19 or 21.`)}},Ze=ye(e=>_e(e)&&ge(e.weights)&&typeof e.enableShortTerm==`boolean`&&typeof e.numRelearningSteps==`number`&&Number.isSafeInteger(e.numRelearningSteps)&&e.numRelearningSteps>=0?{value:{weights:e.weights,enableShortTerm:e.enableShortTerm,numRelearningSteps:e.numRelearningSteps}}:{issues:[{message:`Expected FSRS6 config`}]}),Qe=e=>{let t=typeof e==`number`?-e:-e[20];return{decay:t,factor:me(Math.exp(t**-1*Math.log(.9))-1,8)}},$e=class{weights;enableShortTerm;bounds;decayWeight=NaN;decay=0;factor=0;forgetting_curve;constructor(e,t,n){if(this.weights=e,this.enableShortTerm=t,this.bounds=n,!Array.isArray(e)||e.length!==21)throw new T(`FSRS6Algorithm requires exactly 21 weights, but received ${e?.length}`);this.forgetting_curve=(e,t)=>{let{decay:n,factor:r}=this.getDecayFactor();return me((1+r*e/t)**+n,8)}}getDecayFactor(){let e=this.weights[20];if(e!==this.decayWeight){let{decay:t,factor:n}=Qe(e);this.decayWeight=e,this.decay=t,this.factor=n}return{decay:this.decay,factor:this.factor}}init_stability(e){return pe(this.weights[e-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(e){let t=this.weights;return me(t[4]-Math.exp((e-1)*t[5])+1,8)}next_interval(e,t){if(!Number.isFinite(t)||t<=0||t>1)throw new T(`Desired retention rate should be in the range (0,1]`);let{decay:n,factor:r}=this.getDecayFactor();return Math.max(Math.round(e/r*(t**(1/n)-1)),1)}linear_damping(e,t){return me(e*(10-t)/9,8)}next_difficulty(e,t){let n=-this.weights[6]*(t-3),r=e+this.linear_damping(n,e);return pe(this.mean_reversion(this.init_difficulty(C.Easy),r),1,10)}mean_reversion(e,t){let n=this.weights;return me(n[7]*e+(1-n[7])*t,8)}next_recall_stability(e,t,n,r){let i=this.weights,a=C.Hard===r?i[15]:1,o=C.Easy===r?i[16]:1;return me(pe(t*(1+Math.exp(i[8])*(11-e)*t**+-i[9]*(Math.exp((1-n)*i[10])-1)*a*o),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(e,t,n){let r=this.weights;return me(pe(r[11]*e**+-r[12]*((t+1)**+r[13]-1)*Math.exp((1-n)*r[14]),this.bounds.sMin,this.bounds.sMax),8)}next_short_term_stability(e,t){let n=this.weights,r=e**+-n[19]*Math.exp(n[17]*(t-3+n[18]));return me(pe(e*(t>=C.Hard?Math.max(r,1):r),this.bounds.sMin,this.bounds.sMax),8)}next_state(e,t,n,r){let{difficulty:i,stability:a}=e??{difficulty:0,stability:0};if(t<0)throw new T(`Invalid delta_t "${t}"`);if(n<0||n>4)throw new T(`Invalid grade "${n}"`);if(n===C.Manual)return{difficulty:i,stability:a};let o=n;if(i===0&&a===0)return{difficulty:pe(this.init_difficulty(o),1,10),stability:this.init_stability(o)};if(i<1||a<this.bounds.sMin)throw new T(`Invalid memory state { difficulty: ${i}, stability: ${a} }`);let s=this.weights;r=typeof r==`number`?r:this.forgetting_curve(t,a);let c;if(t===0&&this.enableShortTerm)c=this.next_short_term_stability(a,o);else if(n===1){let e=this.next_forget_stability(i,a,r),[t,n]=[0,0];this.enableShortTerm&&(t=s[17],n=s[18]),c=pe(me(a/Math.exp(t*n),8),this.bounds.sMin,e)}else c=this.next_recall_stability(i,a,r,o);return{difficulty:this.next_difficulty(i,o),stability:c}}},et=e=>{let t=Ge,n=new $e(e.weights,e.enableShortTerm,Ge),r=({memoryState:e,rating:t,elapsedDays:r,retrievability:i})=>n.next_state(e,r,t,i);return{config:e,bounds:t,algorithm:n,step:r,nextInterval:(e,t)=>n.next_interval(e.stability,t),forgettingCurve:(e,t)=>n.forgetting_curve(t,e.stability),forward:({history:e,initialState:t})=>{let n=[],i=t||null;for(let t of e)i=r({memoryState:i,rating:t.rating,elapsedDays:t.deltaT}),n.push(i);return n}}},tt=Ce({name:`fsrs-6`,schema:{config:Ze,memoryState:we},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:e,migrate:t=!0,clip:n=!0,check:r=!0,bypass:i=!1}){if(i)return et(e);let a=t?Xe(e.weights):e.weights;n&&Array.isArray(a)&&(a=Je(a,e.numRelearningSteps,e.enableShortTerm)),r&&Ye(a,e.numRelearningSteps,e.enableShortTerm);let o=Ze.parse({weights:a,enableShortTerm:e.enableShortTerm,numRelearningSteps:e.numRelearningSteps});return et(Object.freeze(o))}}),k=class e{static card(t){return{...t,state:e.state(t.state),due:e.time(t.due),last_review:t.last_review?e.time(t.last_review):void 0}}static rating(e){if(typeof e==`string`){let t=C[`${e.charAt(0).toUpperCase()}${e.slice(1).toLowerCase()}`];if(t===void 0)throw new T(`Invalid rating:[${e}]`);return t}if(typeof e==`number`)return e;throw new T(`Invalid rating:[${e}]`)}static state(e){if(typeof e==`string`){let t=w[`${e.charAt(0).toUpperCase()}${e.slice(1).toLowerCase()}`];if(t===void 0)throw new T(`Invalid state:[${e}]`);return t}if(typeof e==`number`)return e;throw new T(`Invalid state:[${e}]`)}static time(e){if(e instanceof Date)return e;let t=new Date(e);if(typeof e==`object`&&e&&!Number.isNaN(Date.parse(e)||+t))return t;if(typeof e==`string`){let t=Date.parse(e);if(Number.isNaN(t))throw new T(`Invalid date:[${e}]`);return new Date(t)}if(typeof e==`number`)return new Date(e);throw new T(`Invalid date:[${e}]`)}static review_log(t){return{...t,due:e.time(t.due),rating:e.rating(t.rating),state:e.state(t.state),review:e.time(t.review)}}};function nt(e,t,n){return new Date(n?k.time(e).getTime()+t*24*60*60*1e3:k.time(e).getTime()+t*60*1e3)}function rt(e,t,n){if(!e||!t)throw new T(`Invalid date`);let r=k.time(e).getTime()-k.time(t).getTime(),i=0;switch(n){case`days`:i=Math.floor(r/864e5);break;case`minutes`:i=Math.floor(r/6e4)}return i}var it=Object.freeze([C.Again,C.Hard,C.Good,C.Easy]);function at(e,t){let n=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()),r=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate());return Math.floor((r-n)/864e5)}var ot=class{last;current;review_time;next=new Map;model;parameters;strategies;elapsed_days=0;_seed;constructor(e,t,n,r,i){this.model=n,this.parameters=r,this.last=k.card(e),this.current=k.card(e),this.review_time=k.time(t),this.strategies=i,this.init()}checkGrade(e){if(!Number.isFinite(e)||e<1||e>4)throw new T(`Invalid grade "${e}",expected 1-4`)}init(){let{state:e,last_review:t}=this.current,n=0;e!==w.New&&t&&(n=at(t,this.review_time)),this.current.last_review=this.review_time,this.elapsed_days=n,this.current.reps+=1,this._seed=`${this.review_time.getTime()}_${this.current.reps}_${this.current.difficulty*this.current.stability}`}preview(){return{[C.Again]:this.review(C.Again),[C.Hard]:this.review(C.Hard),[C.Good]:this.review(C.Good),[C.Easy]:this.review(C.Easy),[Symbol.iterator]:this.previewIterator.bind(this)}}*previewIterator(){for(let e of it)yield this.review(e)}review(e){let{state:t}=this.last,n;switch(this.checkGrade(e),t){case w.New:n=this.newState(e);break;case w.Learning:case w.Relearning:n=this.learningState(e);break;case w.Review:n=this.reviewState(e)}return n}buildLog(e){let{last_review:t,due:n}=this.last;return{rating:e,state:this.current.state,due:t||n,stability:this.current.stability,difficulty:this.current.difficulty,scheduled_days:this.current.scheduled_days,learning_steps:this.current.learning_steps,review:this.review_time}}};Ge.sMin,Ge.sMax;var st=e=>{let t=Array.isArray(e?.learning_steps)?e.learning_steps:Me,n=Array.isArray(e?.relearning_steps)?e.relearning_steps:Ne,r=e?.enable_short_term??!0,i=Xe(e?.w?Array.from(e.w):void 0);return{request_retention:e?.request_retention||.9,maximum_interval:e?.maximum_interval||36500,w:i,enable_fuzz:e?.enable_fuzz??!1,enable_short_term:r,learning_steps:t,relearning_steps:n}};function ct(e){return{due:e?k.time(e):new Date,stability:0,difficulty:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:w.New,last_review:void 0}}var lt=60,ut=class extends ot{learningSteps;learningStepsConfig;learningStepsResult;constructor(e,t,n,r,i){super(e,t,n,r,i),this.learningStepsConfig={learningSteps:r.learning_steps,relearningSteps:r.relearning_steps};let a=je;if(this.strategies){let e=this.strategies.get(`LearningSteps`);e&&(a=e)}this.learningSteps=a}getLearningInfo(e,t){e.learning_steps=e.learning_steps||0;let n=this.learningStepsResult;return n||(n=this.learningSteps(this.learningStepsConfig,e.state,e.learning_steps),this.learningStepsResult=n),{scheduled_minutes:Math.round(Math.max(0,n[t]?.scheduledMinutes??0)*lt)/lt,next_steps:Math.max(0,n[t]?.nextStep??0)}}applyLearningSteps(e,t,n){let{scheduled_minutes:r,next_steps:i}=this.getLearningInfo(this.current,t);if(r>0&&r<1440)e.learning_steps=i,e.scheduled_days=0,e.state=n,e.due=nt(this.review_time,r,!1);else if(e.state=w.Review,r>=1440)e.learning_steps=i,e.due=nt(this.review_time,r,!1),e.scheduled_days=Math.floor(r/1440);else{e.learning_steps=0;let t=this.scheduler_next_interval(e,this.elapsed_days);e.scheduled_days=t,e.due=nt(this.review_time,t,!0)}}newState(e){let t=this.next.get(e);if(t)return t;let n=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(n,e,w.Learning);let r={card:n,log:this.buildLog(e)};return this.next.set(e,r),r}learningState(e){let t=this.next.get(e);if(t)return t;let n=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(n,e,this.last.state);let r={card:n,log:this.buildLog(e)};return this.next.set(e,r),r}reviewState(e){let t=this.next.get(e);if(t)return t;let n=this.elapsed_days,r=this.model.forgettingCurve(this.current,n),i=this.next_ds(n,C.Again,r),a=this.next_ds(n,C.Hard,r),o=this.next_ds(n,C.Good,r),s=this.next_ds(n,C.Easy,r);this.next_interval(a,o,s,n),this.next_state(a,o,s),this.applyLearningSteps(i,C.Again,w.Relearning),i.lapses+=1;let c={card:i,log:this.buildLog(C.Again)},l={card:a,log:super.buildLog(C.Hard)},u={card:o,log:super.buildLog(C.Good)},d={card:s,log:super.buildLog(C.Easy)};return this.next.set(C.Again,c),this.next.set(C.Hard,l),this.next.set(C.Good,u),this.next.set(C.Easy,d),this.next.get(e)}next_ds(e,t,n){let r=this.model.step({memoryState:this.current,elapsedDays:e,rating:t,retrievability:n}),i=k.card(this.current);return i.difficulty=r.difficulty,i.stability=r.stability,i}next_interval(e,t,n,r){let{maximum_interval:i}=this.parameters,[a,o,s]=Pe([this.scheduler_next_interval(e,r),this.scheduler_next_interval(t,r),this.scheduler_next_interval(n,r)],i);e.scheduled_days=a,e.due=nt(this.review_time,a,!0),t.scheduled_days=o,t.due=nt(this.review_time,o,!0),n.scheduled_days=s,n.due=nt(this.review_time,s,!0)}scheduler_next_interval(e,t){let n=this.parameters;return D(this.model.nextInterval(e,n.request_retention),t,{enableFuzz:n.enable_fuzz,maximumInterval:n.maximum_interval},this._seed)}next_state(e,t,n){e.state=w.Review,e.learning_steps=0,t.state=w.Review,t.learning_steps=0,n.state=w.Review,n.learning_steps=0}},dt=class extends ot{newState(e){let t=this.next.get(e);if(t)return t;this.current.scheduled_days=0;let n=this.next_ds(0,C.Again),r=this.next_ds(0,C.Hard),i=this.next_ds(0,C.Good),a=this.next_ds(0,C.Easy);return this.next_interval(n,r,i,a,0),this.next_state(n,r,i,a),this.update_next(n,r,i,a),this.next.get(e)}next_ds(e,t){let n=this.model.step({memoryState:{difficulty:this.current.difficulty,stability:this.current.stability},elapsedDays:e,rating:t}),r=k.card(this.current);return r.difficulty=n.difficulty,r.stability=n.stability,r}learningState(e){return this.reviewState(e)}reviewState(e){let t=this.next.get(e);if(t)return t;let n=this.elapsed_days,r=this.next_ds(n,C.Again),i=this.next_ds(n,C.Hard),a=this.next_ds(n,C.Good),o=this.next_ds(n,C.Easy);return this.next_interval(r,i,a,o,n),this.next_state(r,i,a,o),r.lapses+=1,this.update_next(r,i,a,o),this.next.get(e)}next_interval(e,t,n,r,i){let{maximum_interval:a}=this.parameters,[o,s,c,l]=Pe([this.scheduler_next_interval(e,i),this.scheduler_next_interval(t,i),this.scheduler_next_interval(n,i),this.scheduler_next_interval(r,i)],a);e.scheduled_days=o,e.due=nt(this.review_time,o,!0),t.scheduled_days=s,t.due=nt(this.review_time,s,!0),n.scheduled_days=c,n.due=nt(this.review_time,c,!0),r.scheduled_days=l,r.due=nt(this.review_time,l,!0)}scheduler_next_interval(e,t){let n=this.parameters;return D(this.model.nextInterval({stability:e.stability,difficulty:e.difficulty},n.request_retention),t,{enableFuzz:n.enable_fuzz,maximumInterval:n.maximum_interval},this._seed)}next_state(e,t,n,r){e.state=w.Review,e.learning_steps=0,t.state=w.Review,t.learning_steps=0,n.state=w.Review,n.learning_steps=0,r.state=w.Review,r.learning_steps=0}update_next(e,t,n,r){let i={card:e,log:this.buildLog(C.Again)},a={card:t,log:super.buildLog(C.Hard)},o={card:n,log:super.buildLog(C.Good)},s={card:r,log:super.buildLog(C.Easy)};this.next.set(C.Again,i),this.next.set(C.Hard,a),this.next.set(C.Good,o),this.next.set(C.Easy,s)}},ft=class{fsrs;constructor(e){this.fsrs=e}replay(e,t,n){return this.fsrs.next(e,t,n)}handleManualRating(e,t,n,r,i,a){if(t===void 0)throw new T(`reschedule: state is required for manual rating`);let o,s;if(t===w.New)o={rating:C.Manual,state:t,due:a??n,stability:e.stability,difficulty:e.difficulty,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:n},s=ct(n),s.last_review=n;else{if(a===void 0)throw new T(`reschedule: due is required for manual rating`);let c=rt(a,n,`days`);o={rating:C.Manual,state:e.state,due:e.last_review||e.due,stability:e.stability,difficulty:e.difficulty,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:n},s={...e,state:t,due:a,last_review:n,stability:r||e.stability,difficulty:i||e.difficulty,scheduled_days:c,reps:e.reps+1}}return{card:s,log:o}}reschedule(e,t){let n=[],r=ct(e.due);for(let e of t){let t;e.review=k.time(e.review),t=e.rating===C.Manual?this.handleManualRating(r,e.state,e.review,e.stability,e.difficulty,e.due?k.time(e.due):void 0):this.replay(r,e.review,e.rating),n.push(t),r=t.card}return n}calculateManualRecord(e,t,n,r){if(!n)return null;let{card:i}=n,a=k.card(e);return a.due.getTime()===i.due.getTime()?null:(a.scheduled_days=rt(i.due,a.due,`days`),this.handleManualRating(a,i.state,k.time(t),r?i.stability:void 0,r?i.difficulty:void 0,i.due))}},pt=class{strategyHandler=new Map;Scheduler;#e;#t;constructor(e={}){this.parameters=e}get model(){return this.#t}get parameters(){return this.#e}set parameters(e){let t=this.prepare_parameters(e);this.#e=new Proxy(t,this.params_handler_proxy()),this.rebuildModel(),this.Scheduler=t.enable_short_term?ut:dt}prepare_parameters=e=>{let t=st(e);return t.w=Je(Array.from(t.w),t.relearning_steps.length,t.enable_short_term),t};rebuildModel(){this.#t=tt.create({config:{weights:this.#e.w,enableShortTerm:this.#e.enable_short_term,numRelearningSteps:this.#e.relearning_steps.length},bypass:!0})}params_handler_proxy(){let e=this;return{set:(t,n,r)=>(n===`enable_short_term`?e.Scheduler=r===!0?ut:dt:n===`w`&&(r=Je(Xe(r),t.relearning_steps.length,t.enable_short_term)),Reflect.set(t,n,r),(n===`enable_short_term`||n===`w`)&&e.rebuildModel(),!0)}}useStrategy(e,t){return this.strategyHandler.set(e,t),this}clearStrategy(e){return e?this.strategyHandler.delete(e):this.strategyHandler.clear(),this}getScheduler(e,t){return new((this.strategyHandler.get(`Scheduler`))||this.Scheduler)(e,t,this.#t,this.#e,this.strategyHandler)}repeat(e,t){return this.getScheduler(e,t).preview()}next(e,t,n){let r=this.getScheduler(e,t),i=k.rating(n);if(i===C.Manual)throw new T(`Cannot review a manual rating`);return r.review(i)}retrievability(e,t){let n=k.card(e);t=t?k.time(t):new Date;let r=n.state===w.New?0:Math.max(rt(t,n.last_review,`days`),0);return n.state===w.New?0:this.#t.forgettingCurve(n,r)}rollback(e,t){let n=k.card(e),r=k.review_log(t);if(r.rating===C.Manual)throw new T(`Cannot rollback a manual rating`);let i,a,o;switch(r.state){case w.New:i=r.due,a=void 0,o=0;break;case w.Learning:case w.Relearning:case w.Review:i=r.review,a=r.due,o=n.lapses-+(r.rating===C.Again&&r.state===w.Review)}return{...n,due:i,stability:r.stability,difficulty:r.difficulty,scheduled_days:r.scheduled_days,reps:Math.max(0,n.reps-1),lapses:Math.max(0,o),learning_steps:r.learning_steps,state:r.state,last_review:a}}forget(e,t,n=!1){let r=k.card(e);t=k.time(t);let i=r.state===w.New?0:rt(t,r.due,`days`),a={rating:C.Manual,state:r.state,due:r.due,stability:r.stability,difficulty:r.difficulty,scheduled_days:i,learning_steps:r.learning_steps,review:t};return{card:{...r,due:t,stability:0,difficulty:0,scheduled_days:0,reps:n?0:r.reps,lapses:n?0:r.lapses,learning_steps:0,state:w.New,last_review:r.last_review},log:a}}reschedule(e,t=[],n={}){let{reviewsOrderBy:r,skipManual:i=!0,now:a=new Date,update_memory_state:o=!1}=n;r&&typeof r==`function`&&t.sort(r),i&&(t=t.filter(e=>e.rating!==C.Manual));let s=new ft(this),c=s.reschedule(n.first_card||ct(),t),l=c.length,u=k.card(e);return{collections:c,reschedule_item:s.calculateManualRecord(u,a,l?c[l-1]:void 0,o)??null}}},mt=(e=>new pt(e||{}))(st({enable_fuzz:!0,enable_short_term:!1,request_retention:.9})),ht=864e5,gt=Date.parse(oe);function _t(e,t){let n=gt-21*ht;return e<gt-ht||t>=n?e:Math.max(t+ht,n+Math.random()*19*ht)}function vt(e,t,n=new Date){let r=t?e?C.Good:C.Easy:C.Again,i=e?{...e,last_review:e.last_review??null}:ct(n),a=mt.next(i,n,r).card;return{...a,due:_t(+a.due,+n),last_review:a.last_review?+a.last_review:void 0}}function yt(e,t=Date.now()){let n=Math.round((e-t)/ht);return n<=1?`yarın`:n<31?`${n} gün sonra`:n<365?`${Math.round(n/30)} ay sonra`:`${Math.round(n/365)} yıl sonra`}var bt={baglac:[`Bağlaçlar`,`Cümlede hangi ilişkiyi kurduğunu, ardından ne geldiğini bil.`],phrasal:[`Phrasal verbs`,`En sık çıkandan başlar. Önce anlamını, sonra fiilin kendisini bul.`],zarf:[`Zarflar`,`Aynı anlama gelen zarfları birlikte öğren.`],preposition:[`Preposition kalıpları`,`Fiil, sıfat ve isimlerin yanına gelen preposition'lar.`],fiil:[`Irregular verbs`,`V2 ve V3 hâlini yazarak çalış.`]},xt=Object.keys(bt),St={Zıtlık:`Zıtlık: beklenenin tersi`,Ekleme:`Ekleme: yeni bir bilgi`,Sebep:`Sebep: nedenini söyler`,Sonuç:`Sonuç: ne olduğunu söyler`,Zaman:`Zaman: ne zaman olduğunu söyler`,Koşul:`Koşul: neye bağlı olduğunu söyler`,Amaç:`Amaç: ne için yapıldığını söyler`,"Benzerlik ve örnek":`Benzerlik ya da örnek`};function Ct(e){let t=``,n=[];for(let r of e.split(`
`).map(e=>e.trim()).filter(Boolean))r.startsWith(`## `)?t=r.slice(3):n.push({g:t,f:r.split(`|`).map(e=>e.trim())});return n}var wt=(e=``)=>e.split(`,`).map(e=>e.trim()).filter(Boolean),Tt=e=>/\((.+ \.\.\. .+)\)/.exec(e)?.[1]??e.replace(/ \(.+\)$/,``),Et=(e,t,[n,r,i,a,o])=>({id:`${e}:${n}`,deck:e,kind:`fill`,g:t,w:n,tr:i,s:a,ans:[r],alt:wt(o)}),Dt=[...Ct(se).map(({g:e,f:[t,n,r,i,a]})=>({id:`baglac:${t}`,deck:`baglac`,kind:`rel`,g:e,w:t,use:n,tr:r,s:i,ans:[St[e],Tt(t)],alt:wt(a).map(e=>St[e])})),...Ct(ce).map(({f:e})=>Et(`baglac`,`Eşleşmeli`,e)),...Ct(ue).map(({g:e,f:[t,n,r]})=>({id:`phrasal:${t}`,deck:`phrasal`,kind:`mean`,g:e,w:t,tr:n,s:r,ans:[n,t],alt:[]})),...Ct(fe).flatMap(({g:e,f:[t,n,r]})=>{let[i,a]=e.split(` @`),o=wt(n);return o.map(e=>({id:`zarf:${e}`,deck:`zarf`,kind:`syn`,g:i,near:a,w:e,tr:t,s:r,same:o,ans:o.filter(t=>t!==e),alt:[]}))}),...Ct(de).map(({g:e,f:t})=>Et(`preposition`,e,t)),...Ct(le).map(({g:e,f:[t,n,r,i]})=>({id:`fiil:${t}`,deck:`fiil`,kind:`form`,g:e,w:t,tr:i,ans:[n,r],alt:[]}))],Ot=new Map(Dt.map(e=>[e.id,e])),kt=[`in`,`on`,`for`,`of`,`to`,`with`,`from`,`about`,`at`,`by`,`against`,`into`,`without`],At=[`nor`,`and`,`or`,`but also`,`than`,`that`,`so`,`as`,`when`,`to`],jt=`başla koyul giriş atılmak.azal düş kıs küçül tasarruf inmek.kaç uzaklaş firar sıvış tüy ayrıl kop çekil.açıkla anlat aktar ileri sür öne sür ortaya koy belirt önermek dikkat çek.aramak.iyileş atlat üstesinden başa çık başar sağ çık.atmak kurtul yok etmek kaldır kökünü elden çıkar silip sil.bitir son ver tamamla tüken bitmek tüket sonuçlan kapat.devam sürdür ilerle.yol aç neden sebep doğur kaynaklan.bağlı uymak uyum uyuş.destekle savun arkasında yanında.güven bel bağla medet yardım iste başvur.oluş.katıl.incele gözden göz at araştır ele al üzerinden geç taramak takip.ertele gecik.dikkat göz kulak gözü açık.karşı diren savuştur püskürt boyun savaş saldır.vazgeç bırak cay.ayak uydur yetiş arayı.düşün değerlendir tart hesaba.ilgilen bakmak bakım icabına.teslim devret dağıt gönder yolla ver iletmek.büyü art yüksel birik yığıl.götür çal alıp almak.gelmek çıkagel görünmek ortaya çık rast karşılaş bul.tak giy kaldır koy.anla kavra çöz öğren hesapla keşfet.gitmek yola hareket.kur inşa.böl parça dağıl sök.ilgili ilişki.dönüş geç dön.kandır kan alay.küçümse küçük hor kötüle azarla.hatırla geçmiş.engel kapa dışarıda dışında dışarı hariç.telafi karşılığ.ayır biriktir kenara.toplamak topla düzenle temizle hallet.yaymak yayıl sız.gerek.yerine`.split(`.`).map(e=>e.split(` `)),Mt=e=>e.toLocaleLowerCase(`tr`).replace(/ \(.+?\)/g,``).split(`,`).map(e=>e.trim()),Nt=(e,t)=>{let n=Mt(e),r=Mt(t);return n.some(e=>r.includes(e))||jt.some(n=>n.some(t=>e.includes(t))&&n.some(e=>t.includes(e)))},Pt=(e,t)=>(e.kind===`rel`||e.kind===`mean`)&&t%2==1,Ft=(e,t)=>S(e.map(e=>e.id),t).map(e=>Ot.get(e));function It(e,t=te(),n=0){if(e.kind===`mean`){let r=Ft(Dt.filter(t=>t.kind===`mean`&&!Nt(t.tr,e.tr)),e.id+t);if(!Pt(e,n))return S([e.tr,...r.slice(0,4).map(e=>e.tr)],e.id+t);let i=e=>{let t=e.split(` `);return[t[0],t.at(-1)]},[a,o]=i(e.w),s=e=>i(e.w)[0]===a||i(e.w)[1]===o;return S([e.w,...[...r.filter(s),...r.filter(e=>!s(e))].slice(0,4).map(e=>e.w)],e.id+t)}if(Pt(e,n)){let n=Ft(Dt.filter(t=>t.kind===`rel`&&t.g!==e.g&&!e.alt.includes(St[t.g])&&Tt(t.w)!==Tt(e.w)&&!Mt(t.tr).some(t=>Mt(e.tr).includes(t))),e.id+t);return S([Tt(e.w),...new Set(n.map(e=>Tt(e.w)))].slice(0,5),e.id+t)}let r=(n,r)=>S([r,...S(n.filter(t=>!e.ans.includes(t)&&!e.alt.includes(t)),e.id).slice(0,4)],e.id+t);if(e.kind===`rel`)return r(Object.values(St),e.ans[0]);if(e.kind===`fill`)return r(e.deck===`baglac`?At:e.g===`Preposition + noun`?[...kt,`under`,`over`]:kt,e.ans[0]);let i=new Map(Dt.filter(t=>t.kind===`syn`&&t.near!==e.near).map(e=>[e.tr,e.same])),a=S([...i.keys()],e.id+t).slice(0,4).map(n=>S(i.get(n),e.id+t)[0]);return S([S(e.ans,e.id+t)[0],...a],e.id+t)}var Lt=e=>e.trim().toLowerCase().replace(/\s+/g,` `),Rt=(e,t)=>e.split(`/`).includes(Lt(t))||Lt(t)===e,zt=(e,t)=>e.kind===`form`?e.ans.every((e,n)=>Rt(e,t[n]??``)):e.ans.includes(t[0]),Bt=()=>({cards:{},day:``,fresh:{}});function Vt(e,t,n,r){let i=ne(n),a=Dt.filter(n=>t.includes(n.deck)&&e.cards[n.id]?.due<i).sort((t,n)=>e.cards[t.id].due-e.cards[n.id].due).map(e=>e.id),o=t.flatMap(t=>{let i=10-(e.day===n?e.fresh[t]??0:0),a=Dt.filter(e=>e.deck===t).map(e=>e.id);return(t===`phrasal`?a:S(a,r+t)).filter(t=>!e.cards[t]).slice(0,Math.max(0,i))});return[...a,...S(o,r+n)]}function Ht(e,t,n,r,i=new Date){let a=e.day===r?{...e.fresh}:{};return e.cards[t.id]||(a[t.deck]=(a[t.deck]??0)+1),{day:r,fresh:a,cards:{...e.cards,[t.id]:vt(e.cards[t.id],n,i)}}}var Ut=`Sleep was once regarded as a passive state in which the brain simply switched off. Research over the past few decades, (17) ----, has shown that the brain remains remarkably active during the night. While we sleep, it sorts through the experiences of the day, strengthening some memories and (18) ---- others. People who are deprived (19) ---- sleep for long periods find it harder to concentrate and are more likely to make mistakes. They may also become more vulnerable to illness, since the immune system (20) ---- on regular rest in order to function properly. For these reasons, many experts argue that sleep should be taken as (21) ---- as diet and exercise.`,Wt=`Trees are among the most effective tools that cities have for coping with rising temperatures. By providing shade and releasing water vapour, they can (22) ---- the air around them by several degrees. (23) ---- their cooling effect, trees absorb some of the pollutants produced by traffic and offer a home to birds and insects. Planting them, however, is only the first step. Young trees (24) ---- regularly during their first few years, or else many of them will die. City councils (25) ---- budgets are limited often overlook this fact and invest in planting rather than in care. (26) ----, thousands of saplings are lost every year, and the promised benefits never appear.`,A=`Octopuses are widely considered to be the most intelligent of all invertebrates. Roughly two-thirds of their neurons are located not in the brain but in the arms, which can explore, taste and react to the surroundings with a surprising degree of independence. In captivity, octopuses have been seen opening jars to reach food and escaping from tanks that were thought to be secure. Yet their lives are remarkably short: most species live for only one or two years, and females typically die soon after their eggs hatch. Since there are no parents to learn from, a young octopus has to discover almost everything by itself. This is what puzzles scientists, because in most other animals a high level of intelligence is associated with a long life and complex social groups.`,Gt=`Open-plan offices became popular in the hope that removing walls would encourage employees to talk to one another and share ideas. The reality, however, appears to be more complicated. In one well-known study, researchers followed the staff of two large companies before and after they moved to open-plan spaces. Instead of increasing, face-to-face conversation fell sharply, while the use of e-mail and instant messages rose. The researchers suggested that people who feel constantly watched look for privacy in other ways, such as wearing headphones or avoiding eye contact. They did not conclude that every open-plan office should be abandoned, since such spaces are cheaper and may suit certain kinds of work. What they did show is that good communication cannot be created simply by taking down walls.`,Kt=`When Alexander Fleming received the Nobel Prize in 1945, he warned that the careless use of penicillin could produce bacteria that the drug would no longer be able to kill. Time has proved him right. Whenever an antibiotic is used, the few bacteria that happen to survive can multiply and pass on their resistance. The problem is made worse when people take antibiotics for illnesses such as colds and flu, which are caused by viruses and therefore do not respond to these drugs at all. Meanwhile, few new antibiotics are being developed. They are expensive to produce, they are taken only for a short time, and the newest ones are deliberately kept in reserve, so companies earn little from them. For this reason, many experts believe that governments should pay companies for creating effective antibiotics, regardless of how many packets are actually sold.`,qt=`The name "Silk Road" is in some ways misleading. It was made popular by a German geographer in the nineteenth century, long after the routes themselves had lost their importance, and it suggests a single road along which a single product was carried. In fact, there was a whole network of land and sea routes linking China with the Mediterranean, and silk was only one of many goods that travelled along it, together with spices, glass, paper and horses. Very few merchants ever made the entire journey. Goods usually passed from one trader to another, becoming more expensive at every stage. Perhaps the most lasting influence of these routes, however, was not commercial. Religions, artistic styles and technologies such as papermaking moved along them as well, changing societies that had never been in direct contact with each other.`,Jt=`In almost every park there are narrow tracks in the grass that no planner ever drew. Known as "desire paths", they appear wherever enough people decide that the official route is too long or simply inconvenient. Some city officials regard them as a form of damage and respond by putting up fences, only to find that a new track soon forms around the barrier. Others see them as free information about how people really move. A number of universities are said to have gone even further: instead of laying paths when their buildings were completed, they planted grass, waited to see where students walked, and then paved those lines. The lesson goes beyond parks. Software designers, too, study the shortcuts that users invent, because these often reveal what the original design failed to offer.`,Yt=[{id:`s1-01`,p:`kelime`,t:`İsim`,q:`The discovery of penicillin is often cited as a major ---- in the history of medicine, since it made many once-fatal infections treatable.`,a:[`breakthrough`,`setback`,`shortage`,`burden`,`dispute`],why:`since'ten sonraki kısım olumlu: ölümcül enfeksiyonlar tedavi edilebilir oldu. breakthrough: çığır açan buluş. setback: aksilik, shortage: kıtlık, burden: yük, dispute: anlaşmazlık.`},{id:`s1-02`,p:`kelime`,t:`Sıfat`,q:`Although the region receives little rainfall, its soil is surprisingly ----, allowing farmers to grow a wide range of crops.`,a:[`fertile`,`barren`,`hostile`,`scarce`,`fragile`],why:`Çok çeşitli ürün yetişiyorsa toprak verimlidir: fertile. barren tam zıddı (çorak). Although ve surprisingly, beklenmedik olumlu bir sonuç geleceğini haber veriyor.`},{id:`s1-03`,p:`kelime`,t:`Fiil`,q:`The new regulations aim to ---- the amount of plastic that enters the oceans by banning most single-use items.`,a:[`curb`,`foster`,`trigger`,`endorse`,`assess`],why:`Yasaklayarak (by banning) yapılan şey azaltmak, dizginlemektir: curb. foster: teşvik etmek, trigger: tetiklemek, endorse: desteklemek, assess: değerlendirmek.`},{id:`s1-04`,p:`kelime`,t:`Zarf`,q:`The two species look so similar that, until genetic testing became available, they were ---- classified as one.`,a:[`mistakenly`,`deliberately`,`reluctantly`,`gradually`,`barely`],why:`İki ayrı tür tek tür sayılmış; bu bir hata: mistakenly (yanlışlıkla). deliberately: kasten, reluctantly: gönülsüzce, gradually: yavaş yavaş, barely: güçlükle.`},{id:`s1-05`,p:`kelime`,t:`Phrasal verb`,q:`Because of the heavy storm, the organisers had no choice but to ---- the outdoor concert until the following weekend.`,a:[`put off`,`bring up`,`take over`,`give in`,`look into`],why:`until the following weekend erteleme bildirir: put off. bring up: gündeme getirmek, take over: devralmak, give in: pes etmek, look into: araştırmak.`},{id:`s1-06`,p:`kelime`,t:`Phrasal verb`,q:`The engineers were asked to ---- a more reliable method of predicting floods in the valley.`,a:[`come up with`,`put up with`,`get away with`,`run out of`,`look down on`],why:`Bir yöntem bulmak, ortaya koymak: come up with. put up with: katlanmak, get away with: cezasız kurtulmak, run out of: tükenmek, look down on: hor görmek.`},{id:`s1-07`,p:`gramer`,t:`Tense uyumu`,q:`By the time the rescue team ---- the village, most of the residents ---- to higher ground.`,a:[`reached / had already moved`,`has reached / already moved`,`was reaching / have already moved`,`reaches / had already moved`,`had reached / will already move`],why:`By the time + past simple, ana cümlede past perfect: önce biten iş had moved. Gelecekte olsaydı: by the time they reach, ... will have moved.`},{id:`s1-08`,p:`gramer`,t:`Conditionals`,q:`If the company had invested in renewable energy a decade ago, it ---- far less dependent on imported fuel today.`,a:[`would be`,`would have been`,`will be`,`had been`,`is`],why:`Karma koşul: koşul geçmişte (had invested), sonuç bugünde (today). Sonuç bu yüzden would + yalın fiil. today olmasaydı would have been gelirdi.`},{id:`s1-09`,p:`gramer`,t:`Passive`,q:`The ancient manuscript is thought ---- by at least three different scribes in the twelfth century.`,a:[`to have been copied`,`to copy`,`to be copied`,`having copied`,`to have copied`],why:`is thought + to infinitive. El yazması kopyalayan değil kopyalanan (passive) ve iş geçmişte bitmiş (perfect): to have been copied. Özneyi görünce önce 'yapan mı, yapılan mı' diye sor.`},{id:`s1-10`,p:`gramer`,t:`Modals`,q:`The lights were off and nobody answered the door, so they ---- out when we called.`,a:[`must have been`,`should have been`,`can't have been`,`are used to being`,`would rather be`],why:`Geçmişe ait kanıta dayanan güçlü tahmin: must have been. can't have been tam tersi olurdu. should have been, yapılmamış bir şeyden duyulan pişmanlıktır.`},{id:`s1-11`,p:`gramer`,t:`Relative clause`,q:`Marie Curie, ---- research on radioactivity earned her two Nobel Prizes, remains an inspiration to scientists.`,a:[`whose`,`who`,`whom`,`which`,`that`],why:`Boşluktan sonra çıplak bir isim (research) var ve araştırma onun araştırması: whose + isim. who'dan sonra fiil gelirdi; that virgülden sonra kullanılmaz.`},{id:`s1-12`,p:`gramer`,t:`Reduction`,q:`---- in the early 1900s, the bridge is still used by thousands of commuters every day.`,a:[`Built`,`Building`,`To build`,`Having built`,`To have built`],why:`Kısaltmada özne ana cümlenin öznesidir: the bridge. Köprü inşa edilir (passive), o yüzden V3: Built. Building ve Having built köprünün bir şey inşa ettiği anlamına gelirdi.`},{id:`s1-13`,p:`gramer`,t:`Noun clause`,q:`Scientists are still debating ---- the decline in bee populations is caused mainly by pesticides or by habitat loss.`,a:[`whether`,`that`,`what`,`which`,`unless`],why:`debating + iki seçenek (... or ...) varsa whether. that kesin bilgi verir; what'tan sonra eksik bir cümle gelir, burada cümle tam.`},{id:`s1-14`,p:`gramer`,t:`Preposition`,q:`The success of the project depends largely ---- the willingness of local people to take part ---- the decision-making process.`,a:[`on / in`,`of / on`,`from / at`,`to / with`,`for / by`],why:`depend on ve take part in kalıpları. Fiil ile preposition arasına zarf (largely) girebilir; kalıbı yine de fiilden takip et.`},{id:`s1-15`,p:`gramer`,t:`Eşleşmeli bağlaç`,q:`---- the teachers ---- the students were satisfied with the new timetable, so the school decided to change it.`,a:[`Neither / nor`,`Both / and`,`Either / or`,`Not only / but also`,`Whether / or`],why:`Program değiştirildiyse kimse memnun değildi: neither ... nor. Both ve Not only olumlu olurdu, o zaman so'dan sonrası mantıksız kalırdı.`},{id:`s1-16`,p:`gramer`,t:`Zıtlık bağlacı`,q:`---- the medicine has proved effective in clinical trials, it has not yet been approved for general use.`,a:[`Although`,`Because`,`Once`,`Provided that`,`So that`],why:`Etkili olduğu kanıtlanmış ama onaylanmamış: zıtlık, Although. Because ile sonuç onaylanması olurdu.`},{id:`s1-17`,p:`cloze`,t:`Zıtlık bağlacı`,text:Ut,q:`(17)`,a:[`however`,`therefore`,`for instance`,`likewise`,`otherwise`],why:`Eskiden pasif sanılıyordu, araştırmalar aktif olduğunu gösterdi: zıtlık, however.`},{id:`s1-18`,p:`cloze`,t:`Paralel yapı`,text:Ut,q:`(18)`,a:[`discarding`,`to discard`,`discarded`,`discard`,`having discarded`],why:`strengthening some memories and ---- others: and iki tarafa aynı yapıyı ister, -ing ile -ing.`},{id:`s1-19`,p:`cloze`,t:`Preposition`,text:Ut,q:`(19)`,a:[`of`,`in`,`for`,`at`,`with`],why:`deprive somebody of something: birini bir şeyden yoksun bırakmak. Edilgen hâli: be deprived of.`},{id:`s1-20`,p:`cloze`,t:`Fiil`,text:Ut,q:`(20)`,a:[`relies`,`insists`,`carries`,`imposes`,`concentrates`],why:`Bağışıklık sistemi düzenli dinlenmeye bağlıdır: rely on. Diğerleri de on alabilir ama anlam tutmaz: insist on (ısrar etmek), carry on (sürdürmek), impose on (dayatmak).`},{id:`s1-21`,p:`cloze`,t:`Adjective & adverb`,text:Ut,q:`(21)`,a:[`seriously`,`serious`,`seriousness`,`more seriously`,`most serious`],why:`as ---- as arasına yalın hâl girer, more ve most girmez. Nitelenen şey taken fiili olduğu için zarf gerekir: take something seriously.`},{id:`s1-22`,p:`cloze`,t:`Fiil`,text:Wt,q:`(22)`,a:[`cool`,`heat`,`pollute`,`thicken`,`trap`],why:`Gölge ve su buharı havayı serinletir. Bir sonraki cümledeki their cooling effect cevabı ele veriyor: boşluğun ardındaki cümleyi de oku.`},{id:`s1-23`,p:`cloze`,t:`Ekleme bağlacı`,text:Wt,q:`(23)`,a:[`In addition to`,`In spite of`,`Instead of`,`On account of`,`In case of`],why:`Serinletmenin yanı sıra başka yararlar sayılıyor: ekleme, In addition to.`},{id:`s1-24`,p:`cloze`,t:`Modals & passive`,text:Wt,q:`(24)`,a:[`must be watered`,`must water`,`must have watered`,`could have been watered`,`used to be watered`],why:`Ağaç sulanır (passive) ve bu genel bir zorunluluk: must be watered. or else (yoksa) zorunluluğu doğruluyor.`},{id:`s1-25`,p:`cloze`,t:`Relative clause`,text:Wt,q:`(25)`,a:[`whose`,`who`,`which`,`that`,`where`],why:`councils ---- budgets: belediyelerin bütçeleri, aitlik. Boşluktan sonra isim + fiil geliyor: whose.`},{id:`s1-26`,p:`cloze`,t:`Sebep-sonuç bağlacı`,text:Wt,q:`(26)`,a:[`As a result`,`In contrast`,`On the contrary`,`Nevertheless`,`Until then`],why:`Bakıma para ayrılmıyor, fidanlar ölüyor: sonuç, As a result.`},{id:`s1-27`,p:`tamamlama`,t:`Zıtlık bağlacı`,q:`Although solar panels have become much cheaper in recent years, ----.`,a:[`many households still cannot afford the cost of installing them`,`more and more families are choosing to buy them`,`they are now produced in larger numbers than ever before`,`their price has dropped by more than half`,`governments have been encouraged by the falling prices`],why:`Although zıtlık ister: ucuzladı ama hâlâ alınamıyor. Öteki seçenekler ucuzlamanın beklenen sonuçları ya da tekrarı.`},{id:`s1-28`,p:`tamamlama`,t:`Sebep-sonuç bağlacı`,q:`----, the museum had to limit the number of visitors allowed in each day.`,a:[`Since the crowds were beginning to damage the ancient wall paintings`,`Even though the paintings were being harmed by the large crowds`,`Unless the number of tourists begins to fall`,`So that more people will be able to see the exhibition`,`As soon as the crowds stop coming`],why:`Ana cümle had to ile geçmişte; sebep de geçmişte olmalı: Since ... were beginning. Even though zıtlık kurar, kalanların zamanı uymaz.`},{id:`s1-29`,p:`tamamlama`,t:`Koşul bağlacı`,q:`Unless urgent measures are taken to protect the wetlands, ----.`,a:[`many species of birds will lose their natural habitat`,`many species of birds were able to recover`,`the birds would have found another place to nest`,`visitors had enjoyed watching the birds there`,`the wetlands will be safer than they have ever been`],why:`Unless = if not; önlem alınmazsa. Type 1: present + will, sonuç da olumsuz olmalı. Son seçeneğin zamanı doğru ama anlamı ters.`},{id:`s1-30`,p:`tamamlama`,t:`Noun clause`,q:`---- that children who grow up with two languages find it easier to learn a third.`,a:[`Several studies have suggested`,`The main reason for`,`Parents are often curious about`,`It is difficult to explain why`,`Many schools have been opened`],why:`that'ten önce nesne alan bir fiil gerekir: suggest that. Preposition'dan sonra (for, about) that cümlesi gelmez; why ile that yan yana durmaz.`},{id:`s1-31`,p:`tamamlama`,t:`Comparative`,q:`The more time people spend looking at screens before bed, ----.`,a:[`the longer it usually takes them to fall asleep`,`they usually need longer to fall asleep`,`as long as they take to fall asleep`,`so long that they cannot fall asleep`,`it is the longest time to fall asleep`],why:`The more ..., the longer ...: iki taraf da the + comparative ile başlar.`},{id:`s1-32`,p:`tamamlama`,t:`Eşleşmeli bağlaç`,q:`Just as physical exercise strengthens the muscles, ----.`,a:[`so mental activity keeps the mind sharp`,`but the brain is not actually a muscle`,`whereas most people avoid exercising`,`so that the mind can get some rest`,`in order to remain healthy`],why:`Just as ..., so ...: nasıl ... ise öyle de ... . Benzerlik kurar; so that amaç bildirir, karıştırma.`},{id:`s1-33`,p:`tamamlama`,t:`Amaç bağlacı`,q:`The historian spent ten years in the archives ----.`,a:[`so that she could base her book on original documents`,`in case she has written a bestselling book`,`unless she finds some new documents`,`whereas the archives will be closed next year`,`by the time the documents are discovered`],why:`Arşivde neden çalıştı? Amaç: so that + could. Geçmiş zamanlı ana cümleyle could uyumlu, ötekilerin zamanı ya da mantığı uymuyor.`},{id:`s1-34`,p:`tamamlama`,t:`Dummy it`,q:`It was not until the invention of the microscope ----.`,a:[`that scientists were able to observe bacteria`,`when scientists had been able to observe bacteria`,`did scientists manage to observe bacteria`,`so scientists could observe bacteria`,`which scientists observed bacteria with`],why:`It was not until ... that ...: ancak ... olunca. Devrik yapı yalnızca Not until cümle başındaysa gelir: Not until the invention ... did scientists ...`},{id:`s1-35`,p:`tamamlama`,t:`Reduction`,q:`Despite being one of the smallest countries in Europe, ----.`,a:[`Luxembourg has one of the highest incomes per person in the world`,`the income of Luxembourg's citizens is very high`,`it is not surprising that Luxembourg has a small army`,`Luxembourg covers less land than most of its neighbours`,`there are relatively few people living in Luxembourg`],why:`Despite being ... kısaltmasında özne ülke olmalı, yani virgülden sonra Luxembourg gelmeli. Dördüncüsünde de özne doğru ama zıtlık yok: küçük ülkenin az yer kaplaması beklenir.`},{id:`s1-36`,p:`tamamlama`,t:`Inversion & conditionals`,q:`Had the warning signs been noticed earlier, ----.`,a:[`the accident could have been prevented`,`the accident can be prevented`,`the accident had been prevented`,`they will prevent the accident`,`the accident was prevented by the workers`],why:`Had + özne + V3 = If + özne + had V3 (type 3). Sonuç: would / could / might have V3.`},{id:`s1-37`,p:`ceviri`,t:`İngilizce → Türkçe`,q:`Although the effects of climate change are felt all over the world, poorer countries, which have contributed least to the problem, are often hit the hardest.`,a:[`İklim değişikliğinin etkileri bütün dünyada hissedilse de soruna en az katkıda bulunmuş olan yoksul ülkeler çoğunlukla en ağır darbeyi alır.`,`İklim değişikliğinin etkileri bütün dünyada hissedildiği için soruna en az katkıda bulunmuş olan yoksul ülkeler çoğunlukla en ağır darbeyi alır.`,`İklim değişikliğinin etkileri bütün dünyada hissedilse de en ağır darbeyi alan yoksul ülkeler soruna çoğunlukla en az katkıyı yapar.`,`İklim değişikliği bütün dünyayı etkilese de yoksul ülkelerin sorunu çözmeye katkısı çoğunlukla en düşük düzeydedir.`,`İklim değişikliğinin etkileri bütün dünyada hissedilse de soruna en az katkıda bulunmuş olan yoksul ülkeler ileride en ağır darbeyi alacaktır.`],why:`Ana fiil are hit (geniş zaman, edilgen): 'alacaktır' elenir. Although zıtlık: 'için' elenir. Katkı bilgisi ara cümlede (which), ana cümleye taşıyan seçenek de elenir.`},{id:`s1-38`,p:`ceviri`,t:`İngilizce → Türkçe`,q:`It was the development of the printing press that made it possible for ideas to spread rapidly across Europe.`,a:[`Fikirlerin Avrupa'da hızla yayılmasını mümkün kılan, matbaanın geliştirilmesiydi.`,`Matbaa, fikirlerin Avrupa'da hızla yayılmasının ardından geliştirildi.`,`Matbaanın geliştirilmesi, fikirlerin Avrupa'da yayılmasını hızlandıran etkenlerden biriydi.`,`Fikirlerin Avrupa'da hızla yayılması, matbaanın geliştirilmesini mümkün kıldı.`,`Matbaa geliştirilmeseydi fikirler Avrupa'da bu kadar hızlı yayılamazdı.`],why:`It was X that ... vurgu yapısı: '... yapan X'ti'. Son seçenek anlamca yakın ama koşul cümlesi; çeviride yapı da aynı olmalı. 'Etkenlerden biri' ifadesi İngilizcede yok.`},{id:`s1-39`,p:`ceviri`,t:`İngilizce → Türkçe`,q:`Many employers now pay more attention to what candidates can actually do than to which university they graduated from.`,a:[`Birçok işveren artık adayların hangi üniversiteden mezun olduğundan çok, gerçekte neler yapabildiğine dikkat ediyor.`,`Birçok işveren artık adayların gerçekte neler yapabildiği kadar hangi üniversiteden mezun olduğuna da dikkat ediyor.`,`Birçok işveren artık adayların gerçekte neler yapabildiğinden çok, hangi üniversiteden mezun olduğuna dikkat ediyor.`,`Adayların gerçekte neler yapabildiği, artık birçok işveren için tek ölçüt hâline geldi.`,`Birçok işveren, iyi bir üniversiteden mezun olan adayların daha çok şey yapabildiğini düşünüyor.`],why:`more attention to A than to B: B'den çok A'ya. Yönü ters çeviren ve 'kadar' ile eşitleyen seçenekler bu sorunun klasik tuzağı.`},{id:`s1-40`,p:`ceviri`,t:`Türkçe → İngilizce`,q:`Düzenli olarak kitap okuyan çocukların, okumayanlara göre daha geniş bir kelime dağarcığına sahip olduğu bilinmektedir.`,a:[`It is known that children who read books regularly have a wider vocabulary than those who do not.`,`It is known that children with a wide vocabulary read books more regularly than those without one.`,`Children who read books regularly are known to have had a wide vocabulary before they started reading.`,`It was known that children would have a wider vocabulary if they read books regularly.`,`Everyone knows that children should read books regularly in order to have a wider vocabulary.`],why:`Ana yüklem 'bilinmektedir': It is known (present passive). 'Okuyan çocuklar' = children who read. İkinci seçenek özneyi ters çeviriyor, son seçenek should ve amaç ekliyor.`},{id:`s1-41`,p:`ceviri`,t:`Türkçe → İngilizce`,q:`Su kaynakları korunmazsa önümüzdeki yirmi yıl içinde birçok şehir ciddi bir su sıkıntısıyla karşı karşıya kalacak.`,a:[`If water resources are not protected, many cities will face a serious water shortage within the next twenty years.`,`If water resources had not been protected, many cities would have faced a serious water shortage in the last twenty years.`,`Many cities have faced a serious water shortage for twenty years because water resources are not protected.`,`Even if water resources are protected, many cities will face a serious water shortage within the next twenty years.`,`Unless many cities face a serious water shortage, water resources will not be protected within the next twenty years.`],why:`'-mazsa ... -ecek' = If + present (olumsuz), will. Son seçenekte koşul ile sonuç yer değiştirmiş; Even if ise 'korunsa bile' demek.`},{id:`s1-42`,p:`ceviri`,t:`Türkçe → İngilizce`,q:`Bilim insanları, yıllardır üzerinde çalıştıkları aşının yakında kullanıma sunulacağını açıkladı.`,a:[`Scientists announced that the vaccine they had been working on for years would soon be made available.`,`Scientists who had worked on the vaccine for years announced that it had recently been made available.`,`Scientists announced that they would soon begin working on a vaccine that had been expected for years.`,`The vaccine that scientists have been working on for years was announced to be available.`,`It was announced that scientists would need years to make the vaccine available.`],why:`Özne bilim insanları, ana fiil 'açıkladı' (announced). 'Sunulacağını' geçmişe bağlı gelecek: would be made available. 'Yıllardır çalıştıkları' aşıyı niteliyor: they had been working on.`},{id:`s1-43`,p:`paragraf`,t:`Ayrıntı`,text:A,q:`According to the passage, most of an octopus's neurons ----.`,a:[`are found in its arms`,`develop only after its first year`,`are used for hunting alone`,`stop working in captivity`,`are controlled by its parents`],why:`Roughly two-thirds of their neurons are located not in the brain but in the arms. Soruda two-thirds, most olmuş.`},{id:`s1-44`,p:`paragraf`,t:`Çıkarım`,text:A,q:`It can be understood from the passage that young octopuses ----.`,a:[`have to learn without any help from their parents`,`stay with their mothers for one or two years`,`learn mainly by watching other octopuses`,`are less intelligent than other invertebrates`,`are unable to survive outside a tank`],why:`Since there are no parents to learn from, a young octopus has to discover almost everything by itself.`},{id:`s1-45`,p:`paragraf`,t:`Sebep`,text:A,q:`Scientists are puzzled by the intelligence of octopuses because these animals ----.`,a:[`neither live long nor form complex social groups`,`have far fewer neurons than other invertebrates`,`lose their abilities as they grow older`,`behave differently in captivity and in the sea`,`use their arms more than their brains`],why:`Son cümle: zekâ genelde uzun ömür ve karmaşık sosyal gruplarla ilişkilidir; ahtapotta ikisi de yok.`},{id:`s1-46`,p:`paragraf`,t:`Ana fikir`,text:A,q:`The passage is mainly about ----.`,a:[`the surprising intelligence of a short-lived animal`,`the difficulty of keeping octopuses in tanks`,`the way female octopuses protect their eggs`,`the reasons why most invertebrates die young`,`the social life of animals that live in the sea`],why:`Ana fikir bütün paragrafı kapsamalı. Tank ve yumurta yalnızca birer ayrıntı; metinde geçen bir ayrıntı ana fikir sanılmamalı.`},{id:`s1-47`,p:`paragraf`,t:`Ayrıntı`,text:Gt,q:`According to the passage, open-plan offices were expected to ----.`,a:[`increase communication among employees`,`reduce the number of e-mails sent`,`give employees more privacy`,`help managers watch their staff`,`make companies move to larger buildings`],why:`in the hope that removing walls would encourage employees to talk to one another.`},{id:`s1-48`,p:`paragraf`,t:`Ayrıntı`,text:Gt,q:`In the study mentioned in the passage, it was found that the staff ----.`,a:[`spoke less in person and sent more electronic messages`,`shared more ideas than they had done before`,`preferred open-plan offices to their old ones`,`complained about the cost of the new offices`,`used e-mail less often than instant messages`],why:`face-to-face conversation fell sharply, while the use of e-mail and instant messages rose. Doğru seçenek aynı bilgiyi başka kelimelerle söyler (paraphrase).`},{id:`s1-49`,p:`paragraf`,t:`Çıkarım`,text:Gt,q:`It can be inferred from the passage that employees who wear headphones in open-plan offices ----.`,a:[`may be trying to create some privacy for themselves`,`are usually less productive than their colleagues`,`dislike the companies that they work for`,`do so because they enjoy listening to music`,`are following the advice of the researchers`],why:`people who feel constantly watched look for privacy in other ways, such as wearing headphones.`},{id:`s1-50`,p:`paragraf`,t:`Ayrıntı`,text:Gt,q:`The researchers ----.`,a:[`accept that open-plan offices may still be useful in some cases`,`believe that all open-plan offices should be closed`,`claim that walls make communication impossible`,`argue that cheaper offices lead to better work`,`think that the two companies made the same mistake twice`],why:`They did not conclude that every open-plan office should be abandoned. all, impossible gibi kesin ifadeler taşıyan seçeneklere şüpheyle bak.`},{id:`s1-51`,p:`paragraf`,t:`Ayrıntı`,text:Kt,q:`It is stated in the passage that Alexander Fleming ----.`,a:[`foresaw the danger of using penicillin carelessly`,`was the first person to suffer from resistant bacteria`,`refused to accept the Nobel Prize in 1945`,`believed that penicillin would always be effective`,`advised people to take penicillin for colds and flu`],why:`he warned that the careless use ... could produce bacteria that the drug would no longer be able to kill: tehlikeyi önceden gördü (foresaw).`},{id:`s1-52`,p:`paragraf`,t:`Sebep`,text:Kt,q:`Antibiotics are of no use against colds and flu because these illnesses ----.`,a:[`are caused by viruses`,`pass too quickly to be treated`,`are caused by resistant bacteria`,`require more expensive drugs`,`affect only a small number of people`],why:`which are caused by viruses and therefore do not respond to these drugs at all.`},{id:`s1-53`,p:`paragraf`,t:`Sebep`,text:Kt,q:`One reason why companies develop few new antibiotics is that ----.`,a:[`these drugs bring them little profit`,`there is no longer any need for them`,`governments have banned their production`,`patients refuse to take them for long periods`,`bacteria can no longer become resistant`],why:`so companies earn little from them. earn little = little profit.`},{id:`s1-54`,p:`paragraf`,t:`Ayrıntı`,text:Kt,q:`Many experts are of the opinion that companies should ----.`,a:[`be paid for the antibiotics they create, not for the quantity they sell`,`lower the price of the antibiotics they already produce`,`stop keeping the newest antibiotics in reserve`,`sell more antibiotics in order to cover their costs`,`share their profits with the governments that support them`],why:`governments should pay companies ..., regardless of how many packets are actually sold. regardless of: -e bakmaksızın.`},{id:`s1-55`,p:`paragraf`,t:`Ayrıntı`,text:qt,q:`According to the passage, the name "Silk Road" ----.`,a:[`became popular long after the routes had lost their importance`,`was first used by Chinese silk merchants`,`was chosen because silk was the only product carried`,`was rejected by a German geographer`,`refers only to the sea routes to China`],why:`made popular by a German geographer in the nineteenth century, long after the routes themselves had lost their importance.`},{id:`s1-56`,p:`paragraf`,t:`Sebep`,text:qt,q:`The writer finds the name "Silk Road" misleading because it ----.`,a:[`gives the impression of one road and one product`,`ignores the role of the Mediterranean countries`,`was invented by someone who had never seen China`,`makes the routes seem less important than they were`,`suggests that silk was cheaper than it really was`],why:`it suggests a single road along which a single product was carried.`},{id:`s1-57`,p:`paragraf`,t:`Çıkarım`,text:qt,q:`It can be understood from the passage that most merchants ----.`,a:[`travelled only part of the way`,`traded only in silk and spices`,`preferred the sea routes to the land routes`,`made the whole journey several times`,`sold their goods at the same price everywhere`],why:`Very few merchants ever made the entire journey: çok azı tamamını gitti, demek ki çoğu yalnızca bir bölümünü gitti.`},{id:`s1-58`,p:`paragraf`,t:`Yazarın görüşü`,text:qt,q:`In the writer's opinion, the most lasting effect of the routes was probably ----.`,a:[`the spread of beliefs, art and technology`,`the rise in the price of luxury goods`,`the growth of a single powerful empire`,`the direct contact between China and Europe`,`the increase in the number of merchants`],why:`the most lasting influence ... was not commercial. Religions, artistic styles and technologies ... moved along them. 'direct contact' tuzak: metin tam tersini söylüyor.`},{id:`s1-59`,p:`paragraf`,t:`Ayrıntı`,text:Jt,q:`According to the passage, "desire paths" appear when ----.`,a:[`people find the official route unsuitable for their needs`,`planners draw too many paths in a park`,`fences are removed from public parks`,`the grass in a park is not cut regularly`,`city officials decide to widen a road`],why:`wherever enough people decide that the official route is too long or simply inconvenient.`},{id:`s1-60`,p:`paragraf`,t:`Ayrıntı`,text:Jt,q:`It is pointed out in the passage that fences ----.`,a:[`often fail to stop people from making their own paths`,`are the cheapest way of protecting the grass`,`are welcomed by most people who use parks`,`provide useful information about how people move`,`were first used on university grounds`],why:`only to find that a new track soon forms around the barrier. only to + fiil: beklenmedik, boşa çıkan sonuç.`},{id:`s1-61`,p:`paragraf`,t:`Ayrıntı`,text:Jt,q:`Some universities are said to have ----.`,a:[`observed where students walked before laying paths`,`planted grass to prevent students from making paths`,`asked students to draw the paths they wanted`,`paved every path before their buildings were finished`,`copied the paths used in famous parks`],why:`they planted grass, waited to see where students walked, and then paved those lines. Çim ekme bilgisi doğru ama amacı engellemek değildi.`},{id:`s1-62`,p:`paragraf`,t:`Ana fikir`,text:Jt,q:`The best title for the passage would be ----.`,a:[`What Shortcuts Can Teach Designers`,`How to Protect Grass in City Parks`,`The History of University Gardens`,`Why Software Is Difficult to Use`,`The Dangers of Leaving the Path`],why:`Park, üniversite ve yazılım örneklerinin ortak noktası: insanların kestirmeleri tasarımcıya bilgi verir. Başlık yalnızca bir örneği değil hepsini kapsamalı.`},{id:`s1-63`,p:`diyalog`,t:`Soru bulma`,text:`Emma: I've decided to give up my job and go back to university.
Jack: That's a big step. ----
Emma: Not really. I've been saving for three years, so I can manage without a salary for a while.
Jack: Then it sounds as if you have thought it through.`,q:`Boşluğa gelecek cümle:`,a:[`Aren't you worried about money?`,`What are you planning to study?`,`When does the term start?`,`Did your boss try to change your mind?`,`Why didn't you go to university before?`],why:`Boşluktan sonraki cevaba bak: Not really + para biriktirdim. Soru evet/hayır sorusu olmalı ve konusu para olmalı.`},{id:`s1-64`,p:`diyalog`,t:`Yanıt bulma`,text:`Doctor: Your test results are back, and there is nothing serious to worry about.
Patient: That's a relief. But why do I still feel so tired all the time?
Doctor: ----
Patient: I suppose you're right. I rarely get more than five hours a night.`,q:`Boşluğa gelecek cümle:`,a:[`It may simply be that you're not sleeping enough.`,`You should have the same tests again next week.`,`Most of my patients prefer morning appointments.`,`I'm afraid the results have not arrived yet.`,`You had better take a few days off and travel.`],why:`Hastanın son sözü beş saatten söz ediyor: konu uyku. Cevabı boşluktan sonraki cümle belirler.`},{id:`s1-65`,p:`diyalog`,t:`Soru bulma`,text:`Reporter: Your team has spent two years studying this ancient city. What has surprised you most?
Archaeologist: The water system. It is far more advanced than we had expected.
Reporter: ----
Archaeologist: Every house seems to have had its own supply, which was unusual even in much later cities.`,q:`Boşluğa gelecek cümle:`,a:[`In what way was it so advanced?`,`Who paid for the excavation?`,`How long will the excavation continue?`,`When was the city destroyed?`,`Did you find any gold or jewellery?`],why:`Arkeolog ayrıntı veriyor: her evin kendi suyu varmış. Öyleyse gazeteci 'hangi bakımdan?' diye sormuş.`},{id:`s1-66`,p:`diyalog`,t:`Yanıt bulma`,text:`Ali: I can't decide whether to take the train or fly to Ankara.
Mert: Flying is faster, isn't it?
Ali: ----
Mert: I hadn't thought of that. When you add it all up, there's hardly any difference.`,q:`Boşluğa gelecek cümle:`,a:[`Yes, but you have to count the time spent getting to the airport and waiting there.`,`Yes, and the tickets are on sale this week.`,`No, I've never travelled by plane before.`,`Yes, that's why I have already bought my ticket.`,`No, the train station is closed for repairs.`],why:`Mert: 'bunu düşünmemiştim, hepsini toplayınca fark kalmıyor.' Demek ki Ali uçuşa eklenen süreleri saymış.`},{id:`s1-67`,p:`diyalog`,t:`Yanıt bulma`,text:`Laura: Have you seen the new documentary about the oceans?
Tom: I have. The images were stunning, but I was a little disappointed.
Laura: Really? Everyone I know loved it. ----
Tom: It showed the problems very well but said almost nothing about what we can do about them.`,q:`Boşluğa gelecek cümle:`,a:[`What didn't you like about it?`,`Where did you watch it?`,`Who directed the film?`,`How long did it last?`,`Would you like to see it again?`],why:`Tom eksik bulduğu yanı anlatıyor; soru neyi beğenmediğini sormuş.`},{id:`s1-68`,p:`yakin`,t:`Zıtlık & passive`,q:`Despite the heavy criticism it received, the new law was passed by a large majority.`,a:[`Although the new law was strongly criticised, a large majority voted for it.`,`The new law was heavily criticised because it had been passed by a large majority.`,`A large majority criticised the new law, so it could not be passed.`,`The new law would have been passed if it had not been criticised so heavily.`,`The new law was passed by a large majority, but it was criticised afterwards.`],why:`Despite + isim = Although + cümle. Son seçenekte eleştiri oylamadan sonraya alınmış; asıl cümlede böyle bir sıra yok.`},{id:`s1-69`,p:`yakin`,t:`Modals`,q:`You needn't have printed the report, as everyone had already received a copy by e-mail.`,a:[`You printed the report, but it was unnecessary because everyone had already been sent a copy.`,`You didn't print the report because everyone already had a copy.`,`You must not print the report, since everyone will receive a copy by e-mail.`,`You should have printed the report instead of sending it by e-mail.`,`You couldn't have printed the report, as it had been sent by e-mail.`],why:`needn't have V3: yaptın ama gereksizdi. didn't need to ise gerek yoktu demektir, yapılıp yapılmadığını söylemez.`},{id:`s1-70`,p:`yakin`,t:`Superlative`,q:`No other invention has changed the way people communicate as much as the mobile phone.`,a:[`The mobile phone has changed communication more than any other invention.`,`The mobile phone is one of several inventions that have changed communication.`,`The mobile phone has changed communication as much as other inventions have.`,`People communicate more than before thanks to inventions such as the mobile phone.`,`No invention will change communication more than the mobile phone in the future.`],why:`No other ... as much as X = X more than any other: en üstünlük. 'one of several' ve 'as much as' bu üstünlüğü siliyor.`},{id:`s1-71`,p:`yakin`,t:`Sebep-sonuç`,q:`It was the lack of funding rather than a lack of interest that brought the project to an end.`,a:[`The project ended because there was not enough money, not because people were not interested.`,`The project ended because of both a lack of money and a lack of interest.`,`People lost interest in the project when its funding was cut.`,`The project ended although there was enough money and interest.`,`If people had been more interested, the project would have received more money.`],why:`A rather than B: B değil A. Sebep para, ilgisizlik değil. both ... and ikisini de sebep yapıyor.`},{id:`s1-72`,p:`partamam`,t:`Örnek cümlesi`,text:`Many animals use tools, a skill that was once thought to be unique to humans. ---- Sea otters, for their part, place stones on their chests and use them to break open shellfish. Such behaviour shows that the line between humans and other animals is less clear than we used to believe.`,q:`Boşluğa gelecek cümle:`,a:[`Chimpanzees, for example, use thin sticks to pull termites out of their nests.`,`Most people, however, prefer to keep cats and dogs as pets.`,`For this reason, sea otters have been protected by law for many years.`,`Human beings, on the other hand, began to farm about ten thousand years ago.`,`As a result, very few animals are able to survive in captivity.`],why:`Sonraki cümlede 'Sea otters, for their part' (kendi payına) var: demek ki önce başka bir hayvan örneği verilmiş.`},{id:`s1-73`,p:`partamam`,t:`Karşıtlık cümlesi`,text:`Working from home offers clear advantages. Employees save the time they would otherwise spend travelling, and many find it easier to concentrate. ---- Without the natural break of a journey home, some people find themselves answering messages late into the evening. Setting fixed working hours is one way of dealing with this problem.`,q:`Boşluğa gelecek cümle:`,a:[`However, it can also blur the line between work and private life.`,`In addition, it allows them to live further away from the city.`,`Similarly, offices have become more comfortable in recent years.`,`Therefore, most companies have decided to close their offices.`,`For instance, they can prepare their own lunch at home.`],why:`Önce yararlar, sonra bir sorun (gece geç saatte mesaj). Arada yönü çeviren cümle gerekir: However. this problem ifadesi de bunu doğruluyor.`},{id:`s1-74`,p:`partamam`,t:`Giriş cümlesi`,text:`---- The ancient Egyptians, for instance, used it to preserve food as well as bodies. In parts of Africa it was exchanged for gold, and in medieval Europe it was taxed so heavily that it caused protests. Today it is so cheap that we hardly notice it.`,q:`Boşluğa gelecek cümle:`,a:[`For much of human history, salt was an extremely valuable substance.`,`Eating too much salt is known to be harmful to our health.`,`Salt can be obtained either from mines or from the sea.`,`Many people today prefer to cook without adding any salt.`,`The ancient Egyptians are famous for their pyramids.`],why:`Örneklerin ortak noktası geçmişteki değer; son cümle bugünkü ucuzlukla karşıtlık kuruyor. Giriş cümlesi hepsini kapsamalı ve it zamirinin neyi gösterdiğini vermeli.`},{id:`s1-75`,p:`partamam`,t:`Sonuç cümlesi`,text:`When a language disappears, it is not only words that are lost. Many small languages contain detailed knowledge of local plants, animals and weather that has never been written down. Once the last speakers die, this knowledge disappears with them. ----`,q:`Boşluğa gelecek cümle:`,a:[`That is why linguists are working quickly to record these languages while there is still time.`,`Nevertheless, learning a foreign language has never been easier than it is today.`,`In contrast, some plants and animals are found in every part of the world.`,`Otherwise, children would not be able to communicate with their parents.`,`For example, English is spoken as a second language by millions of people.`],why:`Bilgi konuşanlarla birlikte yok oluyor; mantıklı sonuç, dillerin kayda geçirilmesi: That is why.`},{id:`s1-76`,p:`butunluk`,t:`Konu dışı cümle`,c:2,a:[`I`,`II`,`III`,`IV`,`V`],q:`(I) Honeybees tell one another where food is by performing a kind of dance. (II) The angle of the dance shows the direction, while its length shows how far away the flowers are. (III) Honey has been used as a sweetener since ancient times. (IV) Other bees follow the dancer closely and then fly to the place it has described. (V) In this way, the whole colony benefits from the discovery of a single bee.`,why:`Konu arıların dansla haberleşmesi. III balın insanlarca kullanımına geçiyor; IV'teki the dancer II'den devam ediyor.`},{id:`s1-77`,p:`butunluk`,t:`Konu dışı cümle`,c:3,a:[`I`,`II`,`III`,`IV`,`V`],q:`(I) Learning to play a musical instrument makes heavy demands on the brain. (II) Players have to read notes, listen carefully and control their fingers, all at the same time. (III) With regular practice, the connections between the parts of the brain involved in these tasks become stronger. (IV) Pianos are generally more expensive than guitars. (V) This may explain why some musicians also perform well in tests of memory.`,why:`Konu müzik ve beyin. V'teki This, III'teki güçlenen bağlantıları gösteriyor; fiyat bilgisi (IV) aradaki bağı koparıyor.`},{id:`s1-78`,p:`butunluk`,t:`Konu dışı cümle`,c:1,a:[`I`,`II`,`III`,`IV`,`V`],q:`(I) Deserts are often imagined as empty places where nothing can live. (II) The number of tourists visiting deserts has increased in recent years. (III) In reality, many plants and animals have found ways of surviving there. (IV) Some plants store water in their stems, while others send their roots deep into the ground. (V) Many animals, similarly, avoid the heat by coming out only at night.`,why:`I bir yanılgı, III In reality ile onu düzeltiyor; ikisi arka arkaya gelmeli. Turist sayısı (II) konu dışı.`},{id:`s1-79`,p:`butunluk`,t:`Konu dışı cümle`,c:4,a:[`I`,`II`,`III`,`IV`,`V`],q:`(I) Fast fashion has made clothes cheaper than they have ever been. (II) Its low prices, however, hide a serious cost to the environment. (III) Huge amounts of water are needed to produce a single cotton shirt. (IV) What is more, a large part of the clothes made each year ends up being burned or buried. (V) Cotton was already being grown in India thousands of years ago.`,why:`Konu hızlı modanın çevreye maliyeti. V pamuğun tarihine geçiyor; cotton kelimesinin metinde geçmesi onu konuya bağlamaz.`},{id:`s1-80`,p:`butunluk`,t:`Konu dışı cümle`,c:2,a:[`I`,`II`,`III`,`IV`,`V`],q:`(I) Most people believe that they can do several things at once without any difficulty. (II) Studies suggest, however, that the brain actually switches quickly from one task to another. (III) The human brain weighs about one and a half kilograms. (IV) Each of these switches costs a little time and attention. (V) As a result, people who try to multitask often take longer and make more mistakes.`,why:`IV'teki these switches doğrudan II'deki switches'e bağlanıyor; araya giren beynin ağırlığı (III) akışı bozuyor.`}],Xt=`
# iskelet
? The number of people who work from home ---- sharply since 2020.
+ has risen
- have risen
- are rising
- rising
- to rise
= Özne "people" değil, "the number". Tekil olduğu için "has". "who work from home" bir vagondur, kapat.
? The old castle on the hill, together with its gardens, ---- to the public every summer.
+ is opened
- are opened
- opening
- have opened
- being opened
= "together with its gardens" vagondur, özneyi çoğul yapmaz. Özne "castle": tekil.
? The new law aims to protect forests, reduce waste and ---- cleaner energy.
+ promote
- promoting
- promoted
- promotes
- promotion
= İpteki boncuklar: "protect, reduce" ve ... Üçü de yalın fiil olmalı.
? Each of the paintings in these rooms ---- a story about the artist's life.
+ tells
- tell
- are telling
- telling
- have told
= "Each of" tekildir. Fiile en yakın isim "rooms" tuzaktır.
? What the visitors liked most about the island ---- its quiet beaches.
+ was
- were
- being
- which was
- to be
= Özne "What the visitors liked most" parçasının tamamıdır ve tekil sayılır. Cümlede başka ana fiil yok.

# tenses
? While the farmer ---- in the field, he found an old coin.
+ was working
- works
- has worked
- will work
- had been worked
= Uzun iş sürerken ("was working") kısa iş araya girdi ("found").
? I ---- you as soon as I get to the station.
+ will call
- called
- have called
- was calling
- had called
= "as soon as" tarafı present kalır, gelecek anlamı ana cümlede "will" ile verilir.
? The museum ---- at nine every morning except Mondays.
+ opens
- is opening
- opened
- has opened
- had opened
= "every morning" tekrar eden düzeni gösterir: present simple.
? The noise stopped just when we ---- the police.
+ were about to call
- are about to call
- have called
- will call
- would have called
= Geçmişte tam yapmak üzereydik: "were about to". "stopped" bütün cümleyi geçmişe çeker.
? At this moment, engineers ---- the damage caused by the storm.
+ are assessing
- assess
- assessed
- had assessed
- have been assessed
= "At this moment" şu an süren işi gösterir: present continuous.

# perfect
? She ---- in the same village since she was born.
+ has lived
- lives
- lived
- is living
- had lived
= "since" geçmişte başlayıp bugüne uzanan çizgidir: present perfect.
? By the time the ambulance arrived, the man ---- consciousness.
+ had regained
- has regained
- regains
- will regain
- is regaining
= İki geçmiş iş var. Önce olan bir adım geriye gider: "had regained".
? By 2040, scientists ---- a cure for many of today's diseases.
+ will have found
- have found
- found
- had found
- are finding
= "By 2040" gelecekte bir bitiş çizgisidir: o gün geldiğinde bulmuş olacaklar.
? This is the first time the two leaders ---- face to face.
+ have met
- meet
- are meeting
- had met
- will meet
= "This is the first time" kalıbının ardından present perfect gelir.
? They ---- for three hours before they finally found the path.
+ had been walking
- have been walking
- are walking
- walk
- will have walked
= Yolu bulmadan önceki üç saat sürdü. Geçmişten önce ve uzun süre: "had been walking".

# uyum
? The guide warned us that the road ---- closed the next day.
+ would be
- will be
- is
- has been
- can be
= "warned" geçmişte. "will" da onunla birlikte geçmişe kayar: "would".
? The committee suggested that the meeting ---- until May.
+ be postponed
- is postponed
- was postponed
- will be postponed
- has been postponed
= "suggest that" ardından fiil çıplak kalır: "be postponed".
? As the price of oil ---- last year, so did the cost of transport.
+ rose
- rises
- has risen
- will rise
- had been rising
= "last year" ve "did" geçmişi gösterir. İkisi yan yana yürüyor: "rose".
? The children asked if they ---- the animals in the zoo.
+ could feed
- can feed
- may feed
- will feed
- have fed
= "asked" geçmişte olduğu için "can" da "could" olur.
? Ancient sailors already knew that the Earth ---- round.
+ is
- has been
- will be
- had been
- would be
= Bugün de geçerli olan bilimsel gerçek, geçmiş cümlede de present kalabilir.

# passive
? The letters ---- by hand until the printing press was invented.
+ were copied
- copied
- have copied
- are copying
- were copying
= Mektup kopyalamaz, kopyalanır. "until ... was invented" geçmişi gösterir.
? The new bridge ---- by the end of next year.
+ will have been completed
- will have completed
- has been completed
- was completed
- is completing
= Köprü tamamlanır (passive). "by the end of next year" ise will have ister.
? The painting is thought ---- in the sixteenth century.
+ to have been painted
- to paint
- painting
- to be painting
- having painted
= İş, düşünmeden çok önce oldu ("to have"), üstelik resim boyanır ("been painted").
? The village ---- almost completely when the volcano erupted.
+ disappeared
- was disappeared
- has been disappeared
- is disappeared
- had been disappeared
= "disappear" nesne almaz, bu yüzden passive olmaz. "was disappeared" tuzaktır.
? Visitors ---- to take photographs inside the temple.
+ are not allowed
- do not allow
- are not allowing
- have not allowed
- not allowed
= Ziyaretçi izin vermez, ona izin verilir: "are not allowed".

# modals
? The streets are wet. It ---- during the night.
+ must have rained
- must rain
- should rain
- can't have rained
- would rain
= Bugünkü ize bakıp geçmiş hakkında kesin tahmin: "must have" V3.
? You ---- have told me earlier; now it is too late to change anything.
+ should
- must
- may
- will
- can
= Geçmişte yapılması gereken ama yapılmayan iş: "should have" V3, yani sitem.
? Passengers ---- show their passports before they get on the ship.
+ have to
- used to
- might
- would
- could
= Kural ve zorunluluk: "have to".
? There ---- be a cinema here, but it was pulled down years ago.
+ used to
- must
- ought to
- is used to
- would
= Eskiden vardı, artık yok: "used to". Durum fiillerinde ("be") "would" bu işi yapamaz.
? Although he was badly injured, he ---- crawl to the road and get help.
+ was able to
- can
- must
- should
- had better
= Zor bir işi bir kez başardı: "was able to".

# conditionals
? If the ship had left on time, it ---- the storm.
+ would have avoided
- will avoid
- would avoid
- avoids
- had avoided
= "had left" geçmişe ait hayaldir. Öteki taraf da geçmiş hayal olur: "would have" V3.
? The plant will die ---- you water it regularly.
+ unless
- if
- in case
- provided that
- as long as
= Sulamazsan ölür. "unless" "if not" demektir, içinde olumsuzluk taşır.
? ---- the fire spread to the forest, hundreds of animals would be in danger.
+ Should
- Were
- Did
- Unless
- Will
= "If the fire should spread" cümlesinde if düşer, "Should" başa geçer.
? If he had studied medicine, he ---- a doctor now.
+ would be
- would have been
- will be
- is
- had been
= Şart geçmişte, sonuç bugün ("now"): "would be". Karışık tip.
? ---- the help of the local people, the climbers would not have survived.
+ But for
- Because of
- Thanks to
- In case of
- Despite
= "would not have survived" hayaldir: yardım olmasaydı. Bunu "but for" söyler.

# fiilimsi
? The thief admitted ---- the necklace.
+ stealing
- to steal
- steal
- stolen
- to be stolen
= "admit" ardından -ing alır.
? The company cannot afford ---- new machines this year.
+ to buy
- buying
- buy
- bought
- to buying
= "afford" ardından to + fiil alır.
? We are looking forward to ---- the results of the study.
+ seeing
- see
- be seen
- saw
- have seen
= Buradaki "to" bir preposition'dır. Preposition'dan sonra -ing gelir.
? The heavy rain prevented the workers from ---- the roof.
+ repairing
- to repair
- repair
- repaired
- be repairing
= "from" preposition'dır, ardından -ing gelir.
? The doctor let the patient ---- home after two days.
+ go
- to go
- going
- gone
- went
= "let" + kişi + çıplak fiil. "make" de aynı işi yapar.

# noun-clause
? The scientists could not explain ---- the birds had changed their route.
+ why
- which
- what
- that of
- whom
= Arkasındaki cümle tam: kuşlar rotasını değiştirmiş. Eksik olan bilgi nedendir.
? ---- he refused the prize surprised the whole country.
+ That
- What
- Which
- Because
- Although
= "he refused the prize" eksiksiz bir cümledir. Onu kutuya koyup özne yapan sözcük "That".
? The teacher asked the students ---- they had finished the project.
+ whether
- that
- what
- unless
- which
= Yanıtı evet ya da hayır olan soru cümleye "whether" ile girer.
? Nobody is sure ---- painted the portrait in the hall.
+ who
- whom
- that
- when
- whether
= Arkadan doğrudan fiil geliyor ("painted"), özne eksik: kim boyadı? "who".
? The book shows ---- people in the region lived five hundred years ago.
+ how
- what
- which
- who
- that of
= Arkadaki cümle tam, eksik olan biçim bilgisidir: nasıl yaşadılar.

# relative
? The author, ---- first novel was rejected by ten publishers, is now world famous.
+ whose
- who
- which
- whom
- that
= Ardından çıplak isim geliyor: kimin ilk romanı? Sahiplik etiketi "whose".
? 1969 was the year ---- people first walked on the Moon.
+ when
- which
- where
- whose
- what
= Etiketlenen isim zaman, ardındaki cümle tam: "when".
? The woman ---- I spoke to at the reception gave me the wrong key.
+ whom
- which
- whose
- where
- what
= Kişi ve nesne durumunda ("spoke to" onunla): "whom".
? He has written twelve books, two of ---- have been made into films.
+ which
- them
- that
- whom
- whose
= Cümle virgülle sürüyor, bağlayıcı gerek. "them" bağlamaz; kitap için "which".
? Everything ---- the witness told the police turned out to be true.
+ that
- what
- which of
- whose
- whom
= "everything" ardından "that" gelir. "what" bir ismi etiketleyemez.

# reduction
? ---- by the noise, the birds flew away at once.
+ Frightened
- Frightening
- Having frightened
- To frighten
- Frighten
= Kuşlar korkutmadı, korkutuldu: V3 ile kısalır.
? ---- through the old letters, she discovered a family secret.
+ Looking
- Looked
- To be looked
- Been looking
- Look
= Bakan kişi özneyle ("she") aynı ve işi kendisi yapıyor: -ing.
? The bridge ---- the two islands was built in 1935.
+ connecting
- connected
- connects
- is connecting
- to be connected
= "The bridge which connects" kısalınca "connecting" olur. Köprü işi kendisi yapıyor.
? ---- the exam, the students went out to celebrate.
+ Having finished
- Finished
- Being finished
- To have finished
- Finish
= Önce sınavı bitirdiler, sonra çıktılar. Önceki işi "Having" V3 gösterir.
? The results ---- in yesterday's report are not reliable.
+ published
- publishing
- were published
- to publish
- have published
= "which were published" kısalınca "published" kalır. Cümlenin ana fiili "are".

# baglac-yapi
? ---- his age, he still climbs mountains every summer.
+ Despite
- Although
- However
- Because of
- Even if
= Ardında yalnız isim var ("his age") ve anlam zıt. "Although" cümle ister.
? The shop was closed; ----, we had to go to another one.
+ therefore
- however
- moreover
- otherwise
- whereas
= Kapalıydı, başka yere gittik: sonuç. Noktalı virgül ile virgül arasına "therefore" girer.
? Solar panels are becoming cheaper; ----, they need very little care.
+ moreover
- nevertheless
- therefore
- otherwise
- in contrast
= İki olumlu özellik üst üste geliyor: ekleme.
? She wrote the number down ---- she would not forget it.
+ so that
- because
- although
- in order to
- as if
= Amaç var ve ardından cümle geliyor. "in order to" ise yalın fiil ister.
? The flight was delayed ---- a technical fault.
+ owing to
- because
- so that
- in spite of
- as
= Sebep var ve ardından isim geliyor: "owing to". "because" ile "as" cümle ister.

# it-there
? ---- were more than fifty people waiting outside the theatre.
+ There
- It
- They
- That
- What
= Bir şeyin var olduğunu söylüyoruz: "There were".
? It is important ---- the instructions carefully before you start.
+ to read
- read
- being read
- to have been read
- reads
= "It" boş sandalyedir, asıl özne arkadan gelir: "to read".
? ---- is no doubt that the climate is changing.
+ There
- It
- This
- That
- Which
= "There is no doubt that" hazır kalıptır: hiç kuşku yok ki.
? It was not until 1920 ---- women in the country could vote.
+ that
- when
- which
- what
- than
= "It was not until ... that" kalıbı: ancak 1920'de. Vurgu cümlesinin öteki ucu hep "that".
? The new software makes ---- easier to find old files.
+ it
- that
- there
- this
- them
= "make it easier to" kalıbında "it", arkadaki "to find" için yer tutar.

# inversion
? Not only ---- the building old, but it is also dangerous.
+ is
- does
- has
- it is
- being
= Olumsuz sözcük başa geçti, fiil öznenin önüne geldi. "old" sıfat olduğu için "is".
? Hardly ---- sat down when the phone rang.
+ had I
- I had
- have I
- did I
- I have
= "Hardly" başta olunca yardımcı fiil öne geçer: "had I sat".
? Never before ---- so many people in the square.
+ have I seen
- I have seen
- I saw
- seen I have
- do I saw
= "Never before" başta: yardımcı fiil + özne + fiil.
? Little ---- that his decision would change history.
+ did he know
- he knew
- he did know
- had known he
- he knows
= "Little" başta "hiç bilmiyordu" demektir ve devrik ister: "did he know".
? Not until the next morning ---- how serious the damage was.
+ did they realise
- they realised
- they did realise
- had realised they
- they have realised
= "Not until" parçası başta, devrik olan ana cümledir.

# quantifiers
? ---- of the information on this website is out of date.
+ Much
- Many
- Few
- Several
- Each
= "information" sayılmaz, yalnızca "Much" olur.
? Only ---- students passed the exam, so the teacher was disappointed.
+ a few
- a little
- much
- little
- every
= "students" sayılır. "only a few" "yalnızca birkaç" demektir.
? ---- my parents speaks a foreign language.
+ Neither of
- Both of
- Neither
- None
- All of
= İki kişi ve tekil fiil ("speaks"): "Neither of". "my" geldiği için "of" şarttır.
? A great deal of ---- has been spent on the project.
+ money
- coins
- people
- workers
- hours
= "A great deal of" sayılmayan isimle gelir: "money".
? There were so ---- mistakes in the text that I rewrote it.
+ many
- much
- little
- a lot
- a lot of
= "mistakes" sayılır ve çoğul: "so many".

# pronouns
? The results of this study are similar to ---- of earlier ones.
+ those
- that
- them
- these ones
- it
= "The results" çoğul. Tekrar etmemek için yerine "those" gelir.
? Both candidates introduced ---- to the audience.
+ themselves
- them
- himself
- their
- theirs
= Kendilerini tanıttılar: yapan ile etkilenen aynı.
? My laptop is slow, so I often borrow my sister's. ---- is much faster.
+ Hers
- Her
- She
- It's
- Herself
= "her laptop" yerine tek başına duran "hers".
? We have two spare rooms: one is on the first floor and ---- is in the attic.
+ the other
- another
- others
- other
- the others
= İki tane var, biri söylendi. Geriye kalan tek belli: "the other".
? If you don't like this colour, I can show you ---- one.
+ another
- other
- others
- the others
- each other
= Herhangi başka bir tane, tekil: "another".

# sifat-zarf
? The soup smells ----; what did you put in it?
+ delicious
- deliciously
- deliciousness
- more deliciously
- the delicious
= "smell" duyu fiilidir, ardından sıfat gelir.
? The old man was so deaf that he could ---- hear the doorbell.
+ hardly
- hard
- harder
- hardest
- hardness
= "hardly" "neredeyse hiç" demektir. "hard" ise "sıkı, çok" demektir.
? The lecture was ----, so most of the students were bored.
+ boring
- bored
- bore
- boredom
- boringly
= Ders duygu hissetmez, duyguyu verir: "-ing". Sıkılan öğrenciler "bored".
? ---- the youngest child in the group managed to finish the race.
+ Even
- Only
- Almost
- Hardly
- Quite
= En küçüğü bile bitirdi. Beklenmeyen kişinin önüne "even" gelir.
? The river is ---- deep for small children to swim in.
+ too
- so
- enough
- such
- very much
= "... için fazla derin": "too" + sıfat + "for" + "to".

# karsilastirma
? The second test was ---- than the first one.
+ far more difficult
- very more difficult
- more difficulter
- the most difficult
- as difficult
= "than" varsa comparative gerekir. Onu "far" güçlendirir, "very" güçlendiremez.
? This is ---- book I have ever read.
+ the most interesting
- more interesting
- the more interesting
- most interesting
- as interesting
= "I have ever read" bütün grubu gösterir: superlative, başında "the".
? Canada is ---- than any other country in America.
+ larger
- the largest
- as large
- large
- more large
= "than any other" ile comparative gelir, anlam yine "en büyük" olur.
? The new road is not ---- the old one.
+ as wide as
- so wide than
- wider as
- as wide than
- the widest of
= Olumsuz eşitlik: "not as ... as". "as" ile "than" aynı kalıpta karışmaz.
? The more carefully you plan, ---- mistakes you will make.
+ the fewer
- the less
- fewer
- the few
- less
= "The more ..., the ..." kalıbı. "mistakes" sayılır, bu yüzden "fewer".
`,Zt=`
# relative | Relative clause: ismin etiketi | Relative clause
> Rafta on kavanoz var. "Kavanozu ver" dersen hangisi belli olmaz. Üstüne etiket yapıştırırsın: "kırmızı kapaklı olan". Relative clause, ismin üstüne yapıştırılan etikettir; hangi isim olduğunu söyler.
## Hangi etiket?
Etiketten önceki isme ve etiketin ardına bak:
| Sözcük | Neyi gösterir | Ardından ne gelir |
| *who* | kişi | fiil: *the man who called* |
| *whom* | kişi (nesne) | özne + fiil: *the man whom I met* |
| *which* | şey, hayvan | fiil ya da özne + fiil |
| *that* | kişi ya da şey | fiil ya da özne + fiil |
| *whose* | sahiplik | çıplak isim: *the man whose car* |
| *where* | yer | tam cümle: *the city where I live* |
| *when* | zaman | tam cümle: *the day when we met* |
## Üç saniyelik test
Boşluktan hemen sonrasına bak:
• Fiil geliyorsa: *who, which, that*
• Çıplak isim (the, my, a almamış) + fiil geliyorsa: *whose*
• Eksiksiz bir cümle geliyorsa: *where, when* ya da *preposition + which*
## where mi, which mi?
*the house which I bought*: neyi aldım? Evi. Cümlede nesne eksik, *which*.
*the house where I was born*: ben doğdum, eksik yok, *where*.
## Preposition + which / whom
*where* = *in which, at which*: *the house in which I was born*.
Preposition'ı içerideki fiil seçer: *depend on* ise *on which we depend*.
Preposition'dan sonra *that* ve *who* gelmez.
## Virgüllü etiket
Virgül varsa isim zaten bellidir, etiket ek bilgidir: *Ankara, which is the capital, ...* Virgülden sonra *that* gelmez.
Virgülden sonra *which* bütün cümleyi de gösterebilir: *He failed, which surprised us.*
## Sayılı etiket
*many of whom, some of which, both of which, most of whom*: *The students, many of whom work, study at night.*
! Etiketten sonra aynı şeyi ikinci kez söyleme: *the book which I read it* yanlış. *it* fazlalıktır.
## Sınavda nasıl düşünürsün?
Soru: *The island, ---- economy depends on fishing, is trying to attract tourists.*
1. Boşluktan sonra ne var? *economy*: önünde the yok, çıplak isim.
2. Ekonomi kimin? Adanın: sahiplik.
3. Cevap: *whose*. *which* gelseydi ardından fiil ya da özne + fiil gelirdi.
? Scientists have discovered a plant ---- can survive without water for years.
+ which
- whose
- who
- where
- whom
= Şey (a plant) + ardından fiil (can survive): which.
? The village ---- the writer spent his childhood is now a popular resort.
+ where
- which
- that
- whose
- whom
= Ardı eksiksiz cümle: yazar çocukluğunu geçirdi. Yer: where.
? The committee interviewed ten candidates, most of ---- had studied abroad.
+ whom
- who
- them
- which
- that
= of preposition'ından sonra kişi: whom. them olsaydı iki cümle bağlaçsız kalırdı.
? The theory on ---- the experiment was based has recently been questioned.
+ which
- that
- where
- what
- whose
= be based on; preposition'dan sonra that gelmez, which gelir.
? The concert was cancelled at the last minute, ---- disappointed thousands of fans.
+ which
- that
- what
- who
- where
= Virgülden sonra which bütün cümleyi gösterir: iptal edilmesi hayal kırıklığı yarattı.

# reduction | Reduction: cümleyi katlamak | Reduction
> Yolculuğa çıkarken kazağı katlarsın; aynı kazak, daha az yer. Uzun cümle de katlanır: özneyi ve be'yi atarsın, anlam kalır. Tek şart var: iki cümlenin öznesi aynı kişi olmalı, yoksa kazağı başkasının bavuluna koymuş olursun.
## Tek soru: yapan mı, yapılan mı?
| Durum | Katlanmış hâli | Örnek |
| özne yapıyor | *V-ing* | *Walking home, I saw an accident.* |
| özneye yapılıyor | *V3* | *Built in 1900, the house is still strong.* |
| özne önceden yapmış | *Having V3* | *Having finished his work, he left.* |
| özneye önceden yapılmış | *Having been V3* | *Having been warned, they stayed at home.* |
## Etiketi katlamak
who, which ve be atılır:
*the man who is standing there* → *the man standing there*
*the letters which were sent yesterday* → *the letters sent yesterday*
İlk, son, tek ve en üstünlükten sonra to ile: *the first person to walk on the Moon*
## Bağlacı tutup katlamak
*when, while, after, before, since, although, if, unless, once* kalabilir:
*While waiting for the bus, I read a book.*
*If used correctly, the machine is safe.* Makine kullanılır: V3.
*After having dinner, they went out.*
## Sonuç ve amaç
*, thus / thereby + -ing* sonuç bildirir: *The road was widened, thereby reducing traffic.*
*to + V1* amaç bildirir: *To reduce traffic, the road was widened.*
! Virgülden sonraki özneye bakmadan karar verme. *Walking in the park, the tree fell on me* yanlıştır; parkta yürüyen ağaç değildir.
## Sınavda nasıl düşünürsün?
Soru: *---- by thousands of visitors every year, the castle needs regular repairs.*
1. Virgülden sonraki özneyi bul: *the castle*.
2. Kale ziyaret eder mi, edilir mi? Edilir: V3.
3. *by* da passive'i doğruluyor.
4. Cevap: *Visited*. *Visiting* ve *Having visited* kaleyi gezgin yapar.
? ---- the letter twice, she still could not understand what he meant.
+ Having read
- Being read
- Read
- To be read
- Having been read
= Özne she; mektubu okuyan o ve okuma önce bitti: Having V3.
? Animals ---- in captivity often lose their natural hunting skills.
+ raised
- raising
- raise
- are raised
- to be raising
= Hayvanlar yetiştirilir: which are raised → raised. are raised olsaydı cümlede iki ana fiil olurdu.
? Valentina Tereshkova was the first woman ---- into space.
+ to travel
- travelling
- travelled
- who travels
- having travelled
= the first + isim + to V1.
? Unless ---- in a cool place, the medicine quickly loses its effect.
+ kept
- keeping
- keep
- having kept
- to keep
= İlaç saklanır: unless it is kept → unless kept.
? The factory installed new filters, thereby ---- air pollution by half.
+ reducing
- reduced
- to reduce
- reduces
- having been reduced
= thereby + -ing: önceki işin sonucu.

# baglac-yapi | Bağlaçlar: ardından ne gelir? | Zıtlık bağlacı, Sebep-sonuç bağlacı, Ekleme bağlacı, Amaç bağlacı, Eşleşmeli bağlaç, Zıtlık & passive, Sebep-sonuç
> Bağlaç, iki yaka arasındaki köprüdür. Her köprünün bir yön levhası vardır: "dikkat, ters yön" (zıtlık), "devam" (ekleme), "bu yüzden" (sonuç). Ama köprüye her araç giremez: kimine cümle girer, kimine yalnızca isim.
## İki soru
1. Levha ne diyor? İki taraf birbirine ters mi, sebep-sonuç mu, ekleme mi?
2. Köprüye ne giriyor? Cümle mi, isim mi?
## Aynı anlam, farklı araç
| Anlam | + cümle (özne + fiil) | + isim / -ing | Cümle arası (noktadan ya da ; sonra) |
| Zıtlık | *although, even though, while, whereas* | *despite, in spite of* | *however, nevertheless* |
| Sebep | *because, since, as, now that* | *because of, due to, owing to* | |
| Sonuç | *so* | *as a result of* (sebebi alır) | *therefore, as a result, thus* |
| Ekleme | *and* | *in addition to, besides* | *moreover, furthermore* |
| Amaç | *so that* | *for the purpose of* | |
| Koşul | *if, unless, provided that* | *in case of, without, but for* | *otherwise* |
*Although it rained, we went out.* Ardında *it rained*, yani cümle.
*Despite the rain, we went out.* Ardında *the rain*, yani isim.
## so that mi, so ... that mi?
| *so that* yan yana | amaç: -sin diye | *Speak up so that I can hear.* |
| *so + sıfat + that* | sonuç: o kadar ki | *It was so cold that we left.* |
| *such + isim + that* | sonuç: öyle ki | *It was such a cold day that we left.* |
## Aynı sözcük, iki iş
*since*: -den beri / -dığı için. *while*: -iken / oysa. *as*: -iken / -dığı için / gibi.
Zamanına bak: *since* yanında have V3 varsa genelde "beri" demektir.
! *however* iki cümleyi virgülle bağlayamaz; önünde nokta ya da noktalı virgül ister. Boşluğun önünde virgül, ardında cümle varsa *whereas, while, but, so* ara.
## Sınavda nasıl düşünürsün?
Soru: *---- the high cost of the treatment, many patients prefer it to surgery.*
1. Boşluktan sonra fiil var mı? *the high cost of the treatment*: fiil yok, isim.
2. *Although, because, since* cümle ister: gider.
3. Pahalı ama tercih ediliyor: ters yön.
4. İsim alan zıtlık: *Despite*.
? ---- being one of the oldest bridges in Europe, it still carries heavy traffic.
+ In spite of
- Although
- Because of
- However
- Unless
= being (-ing) isim sayılır ve zıtlık var: In spite of. Although cümle isterdi.
? The company lost its biggest customer; ----, it had to close two factories.
+ as a result
- however
- because
- in addition to
- whereas
= Müşteri kaybı → fabrika kapatma: sonuç. Noktalı virgülden sonra virgüllü bağlaç.
? The instructions were translated into ten languages ---- everyone could understand them.
+ so that
- in order to
- because of
- despite
- as if
= Amaç + cümle (everyone could): so that. in order to yalın fiil isterdi.
? ---- the first experiment failed completely, the second produced excellent results.
+ Whereas
- Despite
- Therefore
- Because of
- In contrast
= İki cümle karşılaştırılıyor ve ikisi de tek cümlede: Whereas. In contrast cümle arasıdır.
? The lake was ---- polluted that no fish could live in it.
+ so
- such
- too
- very
- enough
= so + sıfat + that. such isimle kullanılır.

# it-there | Dummy it & there: boş sandalye | Dummy it
> İngilizcede özne sandalyesi hiç boş kalamaz. Oturacak kimse yoksa oraya bir oyuncak bebek oturtursun: it ya da there. Bebeğin anlamı yoktur, Türkçeye çevrilmez. Asıl misafir arkada oturuyordur.
## it bebeği
Asıl özne uzun olunca arkaya gider, öne *it* oturur:
| Yapı | Örnek |
| It is + sıfat + to V1 | *It is difficult to learn Chinese.* |
| It is + sıfat + that + cümle | *It is clear that he is lying.* |
| It is + sıfat + for kişi + to | *It is important for children to play.* |
| It takes + süre + to | *It took two years to build the bridge.* |
| It seems / appears that | *It seems that nobody knows.* |
Hava, saat, uzaklık da *it* ister: *It is raining. It is five o'clock.*
## Nesne yerindeki it
*find, make, consider, think* ardından: *The noise made it impossible to sleep.*
Formül: fiil + *it* + sıfat + to / that.
## there bebeği
"Var" demek için: *There is a problem.* Fiil arkadaki asıl misafire uyar: *There are two problems.*
Başka fiillerle de olur: *There seems to be a mistake. There has been an increase.*
## Işık tutmak: It is ... that
Cümledeki bir parçaya el feneri tutarsın:
*John broke the window.* → *It was John that broke the window.* Kıran John'du, başkası değil.
*It was in 1923 that the republic was founded.*
*It was not until 1950 that the law changed.* Ancak 1950'de değişti.
! *It was not until ... that* ortasında devrik yapı olmaz. Devrik yalnızca *Not until* cümle başındayken gelir.
## Sınavda nasıl düşünürsün?
Soru: *New technologies have made ---- possible to detect the disease at an early stage.*
1. *made* nesne ister. Neyi mümkün kıldı? *to detect ...*: arkada, uzun.
2. Nesne sandalyesi boş kalamaz: bebek oturt.
3. Formül *make + it + sıfat + to*. Cevap: *it*.
? ---- is widely believed that the manuscript was written by a monk.
+ It
- There
- That
- This
- What
= It is believed that + cümle: boş sandalye, it.
? ---- appears to be a connection between sleep and memory.
+ There
- It
- That
- What
- They
= "Bir bağlantı var gibi": ardından isim (a connection) geliyor, varlık bildiriyor: There appears to be.
? It took the engineers almost ten years ---- the dam.
+ to complete
- completing
- completed
- that they completed
- for completing
= It takes + kişi + süre + to V1.
? It was the invention of the steam engine ---- changed the way people travelled.
+ that
- what
- when
- it
- where
= It was X that ...: ışık, buhar makinesinin icadına tutuluyor.
? Many people find ---- hard to stop checking their phones.
+ it
- that
- there
- this is
- them
= find + it + sıfat + to V1.

# inversion | Inversion: ters takılan şapka | Inversion & conditionals
> Olumsuz ya da şaşırtıcı bir söz cümlenin başına zıplarsa arkasındakiler şaşırır ve soru sırasına geçer. Soru sormuyoruz, yalnızca şaşırdık: "Never have I seen such a thing!"
## Cümle başında bunları görürsen
Ardından soru sırası gelir: **yardımcı fiil + özne + fiil**
| Öne zıplayan | Örnek |
| *Never, Rarely, Seldom* | *Rarely does it snow here.* |
| *Not only ... but also* | *Not only did he lie, but he also stole.* |
| *No sooner ... than* | *No sooner had I sat down than the bell rang.* |
| *Hardly / Scarcely ... when* | *Hardly had we left when it rained.* |
| *Under no circumstances, In no way, At no time* | *Under no circumstances should you open it.* |
| *Little* | *Little did they know.* |
| *Only then, Only after, Only when, Only by* | *Only then did she understand.* |
| *Not until* | *Not until 1990 was it discovered.* |
## Yardımcı fiil yoksa do getir
*He rarely speaks.* → *Rarely does he speak.* Düz cümlede yardımcı fiil yoktu, *does* geldi, *speaks* yalın kaldı.
## Yalnızca bir cümle devrilir
*Only when, Only after, Not until* ardından bir yan cümle geliyorsa o düz kalır, **ana cümle** devrilir:
*Only when he left did we realise the truth.* *he left* düz, *did we realise* devrik.
## Öteki devrikler
| Yapı | Örnek |
| So + sıfat | *So loud was the noise that we woke up.* |
| Such + be | *Such was his anger that he left.* |
| Yer ifadesi | *On the hill stands a castle.* |
| Ben de | *So do I. Neither do I.* |
| If'siz koşul | *Had I known, Were I rich, Should you need* |
! *No sooner* ile *than*, *Hardly* ile *when* eştir. Eşleri karıştıran seçenek klasik bir tuzaktır; ikisini birlikte ezberle.
## Sınavda nasıl düşünürsün?
Soru: *Not only ---- the cost of production, but it also improves the quality.*
1. Cümle başında *Not only*: ardından soru sırası.
2. *does it reduce, did it reduce* kalır; *it reduces* gider.
3. İkinci taraf *improves*, geniş zaman: *does it reduce*.
? Seldom ---- such a detailed description of daily life in the Middle Ages.
+ do we find
- we find
- we do find
- finding
- have found we
= Seldom başta: yardımcı fiil + özne + fiil.
? No sooner ---- the ship left the harbour than the engine stopped.
+ had
- has
- did
- was
- when
= No sooner had + özne + V3 ... than + V2.
? Only after the war ended ---- to rebuild their cities.
+ were people able
- people were able
- people able were
- did people able
- when people were able
= Only after + yan cümle düz kalır, ana cümle devrilir: were people able.
? Under no circumstances ---- the laboratory without protective clothing.
+ should you enter
- you should enter
- you enter
- should enter you
- entering
= Olumsuz ifade başta: should you enter.
? So powerful ---- that windows broke ten kilometres away.
+ was the explosion
- the explosion was
- did the explosion
- explosion was the
- the explosion
= So + sıfat başta: be + özne.

# quantifiers | Quantifiers: sayılır mı, sayılmaz mı? |
> Elmayı sayarsın: bir elma, iki elma. Suyu sayamazsın: bir su, iki su olmaz, "biraz su" dersin. İngilizcede miktar sözcüğünü seçen, yanındaki ismin sayılıp sayılmadığıdır.
## Üç raf
| Sayılan çoğul (apples) | Sayılmayan (water) | İkisi de |
| *many, few, a few* | *much, little, a little* | *a lot of, plenty of* |
| *several, both, various* | *a great deal of* | *some, any, no* |
| *a number of* | *an amount of* | *most, all, enough* |
| *each, every* + tekil | | *more, less (sayılmayan), fewer (sayılan)* |
## "a" küçük ama hayat kurtarır
| *few, little* | yok denecek kadar az: olumsuz |
| *a few, a little* | biraz var: olumlu |
*He has few friends.* Üzülürsün. *He has a few friends.* Sevinirsin.
## Sayılır sanılanlar
Türkçede sayarız, İngilizcede sayılmaz: *information, advice, news, furniture, equipment, research, evidence, knowledge, progress, homework, luggage, money*
*many informations* yanlış, *much information* doğru.
## a number of / the number of
*A number of people are waiting.* Birçok kişi: çoğul.
*The number of people is rising.* Sayı: tekil.
## of gelince the da gelir
*most people* (genel) ama *most of the people* (belli bir grup). *most of people* yanlış.
## Tekil isteyenler
*each, every, either, neither* + tekil isim: *every student is*. *each of the students is*.
## İki kişi mi, çok kişi mi?
| | İki | Üç ve üstü |
| hepsi | *both* | *all* |
| biri | *either* | *any* |
| hiçbiri | *neither* | *none, no* |
! Önce ismin sonuna bak. -s almış çoğulsa *much, little, every, each* gider; sayılmayansa *many, few, several, a number of* gider. Anlama bakmadan iki üç seçenek silinir.
## Sınavda nasıl düşünürsün?
Soru: *Although ---- research has been done on the subject, the causes are still unclear.*
1. İsim *research*: sayılmaz ve fiil *has*. *many, several, a few* gider.
2. *Although ... still unclear*: çok araştırma yapılmış ama belirsiz. Zıtlık çokluk ister.
3. *little* anlamı bozar. Cevap: *a great deal of*.
? There is very ---- evidence that the treatment actually works.
+ little
- few
- many
- a number of
- several
= evidence sayılmaz; kanıt yok denecek kadar az: little.
? ---- of the two methods gave reliable results, so a third one was tried.
+ Neither
- None
- Both
- All
- Either
= İki yöntem var ve ikisi de işe yaramadı: Neither. None üç ve üstü içindir.
? Every ---- in the survey was asked the same questions.
+ person
- people
- persons
- of the people
- one of people
= every + tekil isim; fiil de was.
? The number of students who ---- abroad has doubled in ten years.
+ study
- studies
- studying
- is studying
- has studied
= who, students'i (çoğul) gösterir: study. has doubled ise The number'a uyuyor.
? We still have ---- time before the train leaves, so let's have a coffee.
+ a little
- little
- a few
- few
- many
= time sayılmaz ve kahve içecek kadar var: a little. little "neredeyse hiç" demek olurdu.

# pronouns | Pronouns: ismin dublörü |
> Filmde tehlikeli sahneye başrol değil dublör çıkar. Pronoun da ismin dublörüdür: aynı ismi tekrar tekrar söylememek için onun yerine geçer. Dublör, oyuncuya benzemek zorundadır: tekilse tekil, çoğulsa çoğul.
## Dublör takımı
| Özne | Nesne | + isim | Tek başına | Kendisi |
| I | me | my | mine | myself |
| you | you | your | yours | yourself |
| he | him | his | his | himself |
| she | her | her | hers | herself |
| it | it | its | | itself |
| we | us | our | ours | ourselves |
| they | them | their | theirs | themselves |
Boşluktan sonra isim varsa *my, their*; yoksa *mine, theirs*.
## Kendi kendine: -self
Yapan ile yapılan aynıysa: *She blamed herself.* Kendini suçladı. *She blamed her.* Başka bir kadını suçladı.
*by myself*: tek başıma. Vurgu için de kullanılır: *The president himself opened the letter.*
## that ve those: kıyasın dublörü
Karşılaştırırken aynı ismi tekrar etmemek için:
| tekil, sayılmayan | *that of* | *The climate of İzmir is milder than that of Ankara.* |
| çoğul | *those of* | *The streets of Rome are narrower than those of Paris.* |
## one, another, the other, others
| *another* | bir tane daha, başka biri (tekil) |
| *the other* | ikinin geriye kalanı |
| *others* | başkaları (isim almaz) |
| *other* + çoğul isim | başka ... : *other people* |
| *the others* | geri kalanların hepsi |
| *each other, one another* | birbirini |
## some-, any-, no-
*somebody* olumlu, *anybody* olumsuz ve soru, *nobody* cümleyi kendisi olumsuz yapar. Hepsi tekil: *Nobody knows.*
! Paragrafta *it, they, this, these* gördüğünde durup "kimin dublörü?" diye sor. Paragraf sorularının bir kısmı yalnızca doğru ismi bulmakla çözülür.
## Sınavda nasıl düşünürsün?
Soru: *The brains of crows are much smaller than ---- of apes.*
1. Kıyaslanan ne? *The brains*: çoğul.
2. Boşluk *brains*'in dublörü ve ardından *of* var.
3. Çoğul dublör: *those*. *that* tekil, *them* yanına of almaz.
? The population of Istanbul is larger than ---- of many European countries.
+ that
- those
- it
- this
- them
= The population tekil: that of.
? The two scientists never met, but they wrote to ---- for more than thirty years.
+ each other
- themselves
- the other
- another
- others
= Birbirlerine yazdılar: each other. themselves kendi kendilerine demek olurdu.
? Some birds migrate in winter, while ---- stay in the same region all year.
+ others
- another
- the other
- other
- each other
= Some ..., others ...: bazıları, başkaları. Ardında isim yok, bu yüzden other olmaz.
? The child was proud because he had built the model ----.
+ by himself
- by him
- his own
- of himself
- him
= Tek başına: by himself.
? One of the twins became a lawyer, and ---- became a musician.
+ the other
- another
- other
- others
- the others
= İkizler iki kişi; geriye kalan tek kişi: the other.

# sifat-zarf | Adjective & adverb: kim nasıl, iş nasıl? | Adjective & adverb, Sıfat, Zarf
> Sıfat, kişinin ya da şeyin elbisesidir: hızlı araba. Zarf, işin yapılış biçimidir: hızlı gitmek. Türkçede ikisi de "hızlı" ama İngilizce kıyafeti ayırır: a quick car, drive quickly.
## Kimi anlatıyor?
| Anlattığı | Kullan | Örnek |
| isim | sıfat | *a careful driver* |
| fiil | zarf | *drive carefully* |
| sıfat | zarf | *extremely careful* |
| zarf | zarf | *very carefully* |
| bütün cümle | zarf | *Fortunately, nobody was hurt.* |
## be ve duyu fiilleri: sıfat ister
*be, become, seem, appear, look, feel, sound, taste, smell, remain, stay, get, keep* ardından sıfat gelir, çünkü özneyi anlatırlar:
*The soup tastes good.* Çorbanın kendisi iyi, tatma işi değil.
## Kalıpla karışmasın
| *fast, hard, late, early* | hem sıfat hem zarf |
| *hardly* | neredeyse hiç (hard ile ilgisi yok) |
| *lately* | son zamanlarda |
| *highly, deeply* | çok (yükseklik, derinlik değil) |
*friendly, lonely, likely, lively, costly* -ly ile biter ama sıfattır.
## -ed mi, -ing mi?
| *-ing* | duyguyu yaratan | *The film is boring.* |
| *-ed* | duyguyu yaşayan | *I am bored.* |
Film sıkar, ben sıkılırım.
## Zarf + sıfat + isim sırası
*a highly successful company*, *an environmentally friendly product*: isimden önce sıfat, sıfattan önce zarf.
Boşluk sıfatla (ya da V3 ile) başlayan bir grubun önündeyse zarf ara: *a ---- developed country* → *highly*.
! Seçeneklerde aynı kökün dört beş hâli varsa (*success, succeed, successful, successfully*) kelimeyi bilmesen de çözersin: boşluğun solundaki ve sağındaki sözcüğün türüne bak.
## Sınavda nasıl düşünürsün?
Soru: *The new drug has proved ---- effective against the virus.*
1. Boşluğun sağında *effective* var: sıfat.
2. Sıfatı zarf anlatır: -ly ara.
3. *remarkable* sıfat, gider; *remarkably* cevap.
? After the long journey, the children looked ----.
+ exhausted
- exhaustedly
- exhausting
- exhaustion
- exhaust
= look + sıfat; çocuklar yorgunluğu yaşayan: -ed.
? The committee examined the documents ---- before making a decision.
+ thoroughly
- thorough
- thoroughness
- more thorough
- the thorough
= examined fiilini anlatıyor: zarf.
? It is a ---- known fact that smoking damages the lungs.
+ widely
- wide
- widen
- width
- wider
= known bir V3 sıfat; önündeki zarf olmalı: widely known.
? The results of the experiment were so ---- that the team repeated it.
+ surprising
- surprised
- surprisingly
- surprise
- to surprise
= Sonuçlar şaşırtır (yaratan): -ing. were ardından sıfat gelir.
? He was so tired that he could ---- keep his eyes open.
+ hardly
- hard
- harder
- hardest
- hardness
= Neredeyse hiç açık tutamadı: hardly.

# karsilastirma | Comparative & superlative: boy ölçüşmek | Comparative, Superlative
> İki çocuk sırt sırta verir: biri "daha uzun"dur, than dersin. Bütün sınıf dizilir: biri "en uzun"dur, the dersin. Boyları eşitse as ... as dersin. Üç durum, üç işaret.
## Üç durum
| Durum | Yapı | Örnek |
| eşit | *as + yalın + as* | *as tall as his father* |
| iki şey | *-er / more + than* | *taller than, more useful than* |
| üç ve üstü | *the -est / most* | *the tallest in the class* |
| daha az | *less ... than, the least* | *less expensive than* |
## Kısa mı, uzun mu?
Kısa sözcük -er alır: *cheap → cheaper*. Uzun sözcük more alır: *expensive → more expensive*. İkisi birden olmaz: *more cheaper* yanlış.
Başına buyruklar: *good → better → best, bad → worse → worst, far → further → furthest, little → less → least, many / much → more → most*
## Farkı büyütmek
*much, far, a lot, considerably, slightly, even* + comparative: *much better, far more difficult*
*very better* yanlıştır. *very* yalın hâlle gider: *very good*.
*by far the best*: açık ara en iyisi.
## Katlar
*twice as big as, three times as expensive as, half as long as*: kat sayısı as'in önüne gelir.
## Ne kadar ... o kadar
*the + comparative ..., the + comparative ...*
*The older the wine is, the better it tastes.*
*The more you practise, the fewer mistakes you make.*
## Gizli en üstünlük
Cümlede "en" yoktur ama anlamı "en"dir:
*No other city is as crowded as Istanbul.* = *Istanbul is the most crowded city.*
*Nothing is more valuable than health.* = *Health is the most valuable thing.*
Anlamca en yakın cümle sorularında çok işine yarar.
! İşareti bul, gerisi gelir: *than* gördüysen -er / more, *the ... of all, in the world, ever* gördüysen -est / most, *as* gördüysen yalın hâl ve ikinci *as*.
## Sınavda nasıl düşünürsün?
Soru: *The second test turned out to be ---- than the first one.*
1. İşaret: *than*. -er / more ara. *as difficult, the most difficult* gider.
2. *more difficult* ve *very more difficult* kaldıysa: *very* comparative ile gitmez.
3. *far more difficult* varsa doğrudur: *far* farkı büyütür.
? The Pacific is ---- ocean in the world.
+ the deepest
- deeper than
- as deep as
- the deeper
- deepest of
= in the world: en üstünlük, the -est.
? This engine uses only half ---- fuel as the old model.
+ as much
- more
- as many
- less than
- the most
= as ... as kalıbı (... as the old model). fuel sayılmaz: as much.
? The higher you climb, ---- the air becomes.
+ the thinner
- thinner
- the thinnest
- as thin
- more thin
= The + comparative, the + comparative.
? The new method is ---- more reliable than the one used in the past.
+ considerably
- very
- so
- too
- quite
= Comparative'i considerably, much, far büyütür; very, so, too yalın hâlle gider.
? No other planet in our solar system is ---- Jupiter.
+ as large as
- larger
- the largest
- so larger than
- as larger as
= No other ... as + yalın + as: gizli en üstünlük.
`,Qt=`
# iskelet | Cümlenin iskeleti | Paralel yapı
> Cümle bir trene benzer. Lokomotifi fiildir, makinisti öznedir. Geri kalan her şey arkaya takılan vagondur. Vagon sayısı artınca cümle uzar ama lokomotif yine tektir. Uzun cümleyi anlamak, vagonların arasında lokomotifi bulmaktır.
## Önce iki soru
İngilizce cümlede her zaman iki şeyi ara:
1. Kim ya da ne? Bu öznedir.
2. Ne yapıyor, ne oluyor? Bu ana fiildir.
Türkçede fiil sondadır, İngilizcede öznenin hemen ardından gelir. *The cat drinks milk.* Kedi (kim?) içer (ne yapar?) süt (neyi?).
## Vagonları ayır
Uzun cümlede özne ile fiilin arasına ek bilgi girer. Onu parmağınla kapat:
*The results of the study published last year in three countries are surprising.*
*of the study* ve *published last year in three countries* birer vagon. Kapatınca geriye *The results are surprising* kalır: sonuçlar şaşırtıcı.
Vagon başlatan işaretler şunlardır:
| İşaret | Örnek |
| preposition (of, in, with, for) | *the price* of oil |
| who, which, that, whose | *the man* who called |
| isimden sonra V3 ya da -ing | *the book* written in 1900 |
| iki virgül arası | *Ankara,* the capital, *is...* |
## Özne tekilse fiil de tekil
Fiil, kendisine en yakın isme değil, asıl özneye uyar.
*The quality of the photos is poor.* Kötü olan fotoğraflar değil, kalite. Bu yüzden *is*.
## Paralel yapı: aynı boncuklar
*and*, *or*, *but* bir ipe boncuk dizer. İpteki boncuklar aynı cins olmalıdır.
*She likes swimming, reading and cooking.* Üçü de -ing.
! Boşluktan önce ve sonra *and* varsa önce öteki tarafa bak. Oradaki yapı neyse boşluğa da o gelir.
## Sınavda nasıl düşünürsün?
Soru: *The number of people who work from home ---- rapidly in recent years.*
1. Özneyi bul: *The number*. *of people* ve *who work from home* vagon.
2. *The number* tekildir. *have* ile başlayan seçenekler gider.
3. *in recent years* geçmişten bugüne uzanan süre: present perfect.
4. Cevap: *has increased*.
? The houses along the river, which was flooded twice last winter, ---- now being repaired.
+ are
- is
- was
- has
- be
= Özne houses (çoğul). along the river ve iki virgül arası vagon; river tekil olduğu için is tuzağına düşme.
? The company plans to hire new staff, open two offices and ---- its website.
+ redesign
- redesigning
- redesigned
- to be redesigned
- has redesigned
= plans to hire, open and ----: üçü de to'ya bağlı, yalın fiil.
? The main cause of the accidents that happened on this road last year ---- careless driving.
+ was
- were
- are
- have been
- being
= Özne The main cause, tekil. of the accidents that happened ... vagon. accidents'e bakıp were deme.
? The museum is famous not only for its paintings but also ---- its beautiful garden.
+ for
- with
- of
- by
- to
= not only ... but also iki tarafa aynı yapıyı ister: for its paintings, for its garden.
? A report prepared by a group of independent scientists ---- that the lake is slowly drying up.
+ shows
- show
- showing
- to show
- shown
= Özne A report (tekil). prepared by ... vagon. Cümlede henüz ana fiil yok, o hâlde çekimli fiil gerekir: shows.

# tenses | Tenses: zamanı seçmek | Tense uyumu
> Zamanları bir fotoğraf albümü gibi düşün. Simple, çekilmiş tek bir fotoğraftır: olay olur, biter. Continuous, videodur: olay sürüyordur. Önce "fotoğraf mı, video mu?" diye sor, sonra "dün mü, bugün mü, yarın mı?".
## Simple: fotoğraf
| Zaman | Ne anlatır | İşaretleri |
| *She works here.* | alışkanlık, genel gerçek | every day, usually, often |
| *She worked here.* | geçmişte oldu, bitti | yesterday, in 1990, ago, last year |
| *She will work here.* | gelecek, tahmin, söz | tomorrow, next year, soon |
## Continuous: video
| Zaman | Ne anlatır | İşaretleri |
| *She is working.* | şu an ya da bu sıralar sürüyor | now, at the moment, currently |
| *She was working.* | geçmişte bir anda sürüyordu | while, at 8 o'clock last night |
| *She will be working.* | gelecekte bir anda sürüyor olacak | this time tomorrow |
## Video kesilince
Uzun iş sürerken kısa iş onu keser. Uzun iş video, kısa iş fotoğraftır:
*I was sleeping when the phone rang.* Uyuyordum (video), telefon çaldı (fotoğraf).
Kolay kural: *while* yanında genelde -ing, *when* yanında genelde V2.
## Video olamayan fiiller
Bazı fiiller hareket değil durum anlatır; durumun videosu çekilmez: *know, believe, want, need, like, belong, contain, seem, own, understand*.
*I am knowing* olmaz, *I know* olur.
## Yarın için present
Tren, uçak, film saatleri gibi programlı işlerde: *The train leaves at 9 tomorrow.*
Ayarlanmış kişisel planda: *I am meeting my lawyer tomorrow.*
! Zaman bağlacının yanına *will* gelmez. *When I will arrive* yanlış, *When I arrive, I will call you* doğru. Gelecek bilgisini öteki cümle taşır.
## Sınavda nasıl düşünürsün?
Soru: *While the scientists ---- the cave, they ---- paintings nobody had seen before.*
1. Zaman işareti ara: *While*. Yanındaki iş video olmalı.
2. Resimleri bulmak bir anlık iş: fotoğraf.
3. *had seen* geçmişte olduğumuzu söylüyor.
4. Cevap: *were exploring / found*.
? Water ---- at 100 degrees Celsius at sea level.
+ boils
- is boiling
- boiled
- was boiling
- will be boiling
= Her zaman geçerli bilimsel gerçek: present simple.
? When the fire alarm rang, most of the guests ---- dinner.
+ were having
- have
- are having
- have had
- will have
= Alarm (fotoğraf) yemeği (video) kesti: past continuous.
? As soon as the committee ---- a decision, we will inform all the applicants.
+ makes
- will make
- made
- would make
- was making
= As soon as zaman bağlacı; yanına will gelmez. Gelecek anlamını will inform taşıyor.
? This time next week, the athletes ---- in the final race.
+ will be competing
- compete
- competed
- have competed
- were competing
= This time next week: gelecekte bir anda sürüyor olacak, will be + -ing.
? This land ---- to a wealthy family who lives abroad.
+ belongs
- is belonging
- was belonging
- has been belonging
- will be belonging
= belong durum fiilidir, -ing almaz.

# perfect | Perfect tenses: geçmişin bugüne uzanan kolu |
> Dün bir bardak suyu döktün. "Döktüm" dersen yalnızca dünü anlatırsın: past simple. Yer hâlâ ıslaksa ve bunu göstermek istiyorsan "have spilt" dersin: olay geçmişte, izi bugünde. Perfect, geçmişten bir noktaya uzanan koldur.
## Üç kol
| Yapı | Kol nereye uzanır | Örnek |
| *have / has V3* | bugüne | *I have lost my key.* Anahtarım hâlâ yok. |
| *had V3* | geçmişteki başka bir olaya | *The train had left when we arrived.* |
| *will have V3* | gelecekteki bir ana | *By 2030, they will have finished it.* |
## Bugüne uzanan kol: have V3
Üç durumda kullanılır:
• Başladı, hâlâ sürüyor: *She has lived here since 2010.*
• Oldu, ne zaman olduğu söylenmiyor: *He has written five books.*
• Az önce bitti: *They have just left.*
İşaretleri: *since, for, already, yet, just, ever, never, so far, recently, in recent years, over the last decade, until now*.
*since* başlangıç noktası (since 2010, since he moved), *for* süredir (for ten years).
## Geçmişin geçmişi: had V3
İki eski olay varsa daha eski olan *had V3* olur. Fotoğraf albümünde bir sayfa daha geriye gitmek gibi.
*When I got home, I realised that I had left my bag on the bus.* Çantayı önce unuttum, sonra fark ettim.
## Süreyi vurgulamak: been + -ing
*I have been waiting for two hours.* "Bitti" değil, "ne kadar uzun sürdü" demek istiyorsan bunu kullan.
! Belirli geçmiş tarih varsa *have V3* kullanılmaz. *I have seen him yesterday* yanlış, *I saw him yesterday* doğru. *yesterday, ago, last, in 1995* gördüğün an perfect'i ele.
## By the time kalıbı
| by the time + | ana cümle |
| V2 (arrived) | *had V3* |
| V1 (arrives) | *will have V3* |
## Sınavda nasıl düşünürsün?
Soru: *Since the factory ----, the air in the town ---- much cleaner.*
1. *Since* gördün: kalıp *since + V2, ... have V3*.
2. Fabrikanın kapanması bir nokta: *closed*.
3. Temizlik o günden bugüne sürüyor: *has become*.
4. *the air* tekil: *have become* seçeneği de gider.
? The population of the city ---- by half since the new university was opened.
+ has increased
- increased
- had increased
- is increasing
- will increase
= since + V2 (was opened): ana cümle have / has V3.
? The earthquake ---- thousands of homes in 1999.
+ destroyed
- has destroyed
- had been destroying
- will have destroyed
- has been destroying
= in 1999 bitmiş bir tarih: past simple. Tarih varken have V3 olmaz.
? When the archaeologists finally opened the tomb, they saw that thieves ---- everything valuable.
+ had taken
- have taken
- take
- will have taken
- were taking
= Hırsızlık mezarın açılmasından önce: geçmişin geçmişi, had V3.
? By the end of next year, the engineers ---- the longest tunnel in the country.
+ will have completed
- have completed
- had completed
- completed
- were completing
= By + gelecekteki bir an: will have V3.
? So far, researchers ---- more than two hundred species in the forest.
+ have identified
- identified
- had identified
- will identify
- were identifying
= So far (şu ana kadar) bugüne uzanan kol: have V3.

# uyum | Zaman uyumu: geçmişte kalan cümle geçmişte kalır | Tense uyumu
> İki arkadaş el ele yürüyorsa aynı kaldırımda olmalıdır. Ana cümle geçmiş kaldırımındaysa yan cümle de oraya geçer. Biri bugünde biri geçmişte el ele yürüyemez.
## İki kaldırım
| Ana fiil | Yanındaki cümlede olabilecekler |
| *says, thinks* (bugün) | am/is/are, V1, will, have V3, can, may; geçmişi anlatıyorsa V2 |
| *said, thought* (geçmiş) | was/were, V2, would, had V3, could, might |
## Bir adım geri
Ana fiil geçmişe geçince yan cümle bir adım geri gider:
| Önce | Sonra |
| "I *am* tired." | He said he *was* tired. |
| "I *will* call." | He said he *would* call. |
| "I *have finished*." | He said he *had finished*. |
| "I *can* swim." | He said he *could* swim. |
## Adım atmayan bilgi
Her zaman doğru olan bilgi geri gitmek zorunda değildir: *Galileo believed that the Earth moves around the Sun.*
## Zaman sözcükleri de taşınır
*now → then, tomorrow → the next day, yesterday → the day before, ago → before, this → that*
## İstek ve öneri fiilleri: zaman yok
*suggest, recommend, insist, demand, require, propose* ve *It is essential / vital / important that* ardından fiil yalın kalır. Çünkü bu bir olay değil, istek:
*The doctor insisted that he stay in bed.* *stayed* değil, *stays* değil.
! Seçenekleri okumadan önce cümlenin geri kalanındaki fiili bul. Geçmişse *will*, *can*, *has* içeren seçeneklerin çoğu kendiliğinden gider. Bu tek bakış çoğu zaman iki üç seçeneği siler.
## Sınavda nasıl düşünürsün?
Soru: *The spokesman announced that the bridge ---- the following month.*
1. Ana fiil *announced*: geçmiş kaldırımı. *will* ve *has* gider.
2. *the following month*: o günden sonrası, geçmişe göre gelecek.
3. Geçmişe göre gelecek: *would*.
4. Köprü açılır (passive): *would be opened*.
? The manager promised that everyone ---- a copy of the report.
+ would receive
- will receive
- receives
- has received
- will have received
= promised geçmiş; will bir adım geri gider: would.
? The doctor recommends that the patient ---- at least eight hours a night.
+ sleep
- sleeps
- slept
- sleeping
- has slept
= recommend that + özne + yalın fiil. patient tekil olsa da -s gelmez.
? Nobody knew who ---- the painting until a letter was found in the archive.
+ had stolen
- has stolen
- steals
- will steal
- is stealing
= knew geçmiş; hırsızlık bilinmesinden de önce: had stolen.
? She told me that she ---- the keys the day before.
+ had lost
- has lost
- loses
- will lose
- would lose
= told geçmiş, the day before ondan da önce: had V3.
? It is essential that every member ---- the meeting tomorrow.
+ attend
- attends
- attended
- has attended
- attending
= It is essential that + özne + yalın fiil.

# passive | Passive: işi yapan değil, işe uğrayan | Passive
> Top camı kırdı. Kahraman top ise "The ball broke the window" dersin. Ama camın hikâyesini anlatıyorsan cam öne geçer: "The window was broken." Passive, kamerayı işi yapandan işe uğrayana çevirmektir.
## Tek formül
Bütün passive'ler aynıdır: **be + V3**. Yalnızca *be* zamana göre kılık değiştirir.
| Zaman | Active | Passive |
| present simple | makes | *is made* |
| past simple | made | *was made* |
| continuous | is making | *is being made* |
| present perfect | has made | *has been made* |
| past perfect | had made | *had been made* |
| will / can / must | will make | *will be made* |
| modal + have | must have made | *must have been made* |
## Altın soru
Özneyi al ve sor: **bu işi yapar mı, ona yapılır mı?**
*The letter ---- yesterday.* Mektup yazmaz, yazılır: *was written*.
*The author ---- the letter.* Yazar yazar: *wrote*.
## İkinci ipucu: fiilden sonrası
Boşluktan sonra nesne (isim) varsa cümle genelde active'dir. *by*, *in*, *for* ya da nokta geliyorsa genelde passive.
## Dedikodu kalıbı
"Söyleniyor, sanılıyor" demek için:
| Kalıp | Örnek |
| It is said that + cümle | *It is said that he is rich.* |
| Özne + is said to + V1 | *He is said to be rich.* Bugünkü durum. |
| Özne + is said to have V3 | *He is said to have left the country.* Geçmişteki olay. |
Aynı kalıbı *think, believe, know, report, expect, claim* da kurar.
## Yaptırmak
*have / get + şey + V3*: *I had my car repaired.* Arabayı ben onarmadım, onarttım.
! Nesnesi olmayan fiil passive olmaz: *happen, occur, appear, exist, die, arrive, consist of, belong to, rise*. *was happened* diye bir seçenek görürsen hemen sil.
## Sınavda nasıl düşünürsün?
Soru: *The new vaccine ---- on thousands of volunteers before it was approved.*
1. Aşı dener mi, denenir mi? Denenir: passive. Active seçenekler gider.
2. Onay (*was approved*) geçmişte; deneme ondan önce.
3. Geçmişin geçmişi + passive: *had been tested*.
? The old theatre ---- at the moment, so it is closed to visitors.
+ is being restored
- is restoring
- has restored
- restores
- was restoring
= Tiyatro restore edilir (passive) ve at the moment sürüyor: is being V3.
? Many serious accidents ---- because drivers use their phones.
+ occur
- are occurred
- were occurred
- have been occurred
- are being occurred
= occur nesne almaz, passive olmaz. Dört seçenek passive, yalnızca biri active.
? The suspect is believed ---- the country two days before the trial.
+ to have left
- to leave
- leaving
- to be left
- having been left
= is believed to ...; olay geçmişte (two days before the trial): to have V3. Kişi ülkeyi terk eder, active.
? All the documents must ---- before the end of the month.
+ be signed
- sign
- have signed
- be signing
- signed
= Belgeler imzalanır: modal + be V3.
? We had the broken window ---- by a local craftsman.
+ replaced
- replace
- replacing
- to replace
- been replaced
= have + şey + V3: yaptırmak. Pencere değiştirilir.

# modals | Modals: fiilin ses tonu | Modals, Modals & passive
> "Git" başka, "gidebilirsin" başka, "gitmelisin" başka, "gitmiş olmalı" bambaşka. Modal, fiilin ses tonudur: izin mi, zorunluluk mu, tahmin mi? Kelimeyi değil, tonunu duy.
## İki dünya
Her modalın iki yüzü vardır: **kural dünyası** (ne yapmalıyım?) ve **tahmin dünyası** (ne olmuş olabilir?).
| Modal | Kural | Tahmin |
| *must* | zorunda: *You must stop.* | kesin öyledir: *He must be ill.* |
| *should* | iyi olur: *You should rest.* | büyük olasılıkla: *They should be home by now.* |
| *can / could* | yapabilir | *could*: olabilir |
| *may / might* | izin (may) | belki |
| *can't* | yapamaz, yasak | olamaz: *She can't be at home.* |
## Tahmin merdiveni
Yukarıdan aşağı eminlik azalır:
*must* (neredeyse eminim) → *should* → *may, could, might* (belki) → *can't* (eminim ki değil)
## Geçmişe bakan modal: modal + have V3
| Yapı | Anlamı | Aklında kalsın |
| *must have V3* | -mış olmalı | kanıttan tahmin |
| *can't have V3* | -mış olamaz | imkânsız |
| *may / might / could have V3* | -mış olabilir | belki |
| *should have V3* | yapmalıydı, yapmadı | pişmanlık |
| *could have V3* | yapabilirdi, yapmadı | kaçan fırsat |
| *needn't have V3* | gerek yoktu ama yaptı | boşa emek |
| *would have V3* | yapardı, koşul olmadı | hayalî geçmiş |
*The ground is wet. It must have rained.* Yağmuru görmedim, yerden anladım.
*I should have studied harder.* Çalışmadım, pişmanım.
## İki eş sanılan, ters çıkan
| *mustn't* | yapma, yasak |
| *don't have to / needn't* | yapmana gerek yok, istersen yap |
! *must* geçmiş zorunlulukta *had to* olur. *must have V3* zorunluluk değil, tahmindir. *I must have gone to school* "okula gitmek zorundaydım" demek değildir.
## Sınavda nasıl düşünürsün?
Soru: *The streets are empty; everyone ---- home before the storm.*
1. Kural mı, tahmin mi? Sokaklar boş: elde kanıt var, tahmin.
2. Ne zamana ait? Eve gidiş geçmişte: modal + have V3.
3. Kanıt güçlü: *must have gone*.
4. *should have gone* "gitmeliydi ama gitmedi" der, kanıtla çelişir.
? He didn't answer my calls this morning. He ---- asleep.
+ might have been
- should have been
- needn't have been
- must be
- had to be
= Geçmiş hakkında belki: might have been. must be bugünü anlatır; should have been pişmanlık bildirir.
? You ---- an umbrella after all; it didn't rain a single drop.
+ needn't have brought
- mustn't bring
- can't have brought
- must have brought
- should have brought
= Getirdin ama gereksizmiş: needn't have V3.
? Visitors ---- touch the paintings, because even a light contact can damage them.
+ must not
- don't have to
- need not
- might not
- would not
= Yasak: must not. don't have to ve need not "gerek yok, istersen yap" demektir.
? The pilot acted quickly; otherwise, the plane ----.
+ could have crashed
- must have crashed
- should have crashed
- can crash
- had crashed
= Olmamış ama olabilecek bir geçmiş: could have V3. otherwise "yapmasaydı" demektir.
? She ---- the letter, because it is still in its sealed envelope.
+ can't have read
- must have read
- should have read
- may read
- had to read
= Zarf kapalı, kanıt kesin: okumuş olamaz.

# conditionals | Conditionals: gerçek mi, hayal mi? | Conditionals, Inversion & conditionals, Koşul bağlacı
> "Yağmur yağarsa ıslanırız" gerçek olabilir. "Kuş olsaydım uçardım" hayaldir. İngilizce hayali göstermek için zamanı bir adım geriye çeker. Geçmiş zaman burada geçmişi değil, uzaklığı anlatır: gerçeklikten uzaklaştık.
## Dört basamak
| Tip | If tarafı | Sonuç tarafı | Anlamı |
| 0 | V1 | V1 | her zaman böyle |
| 1 | V1 | will, can, may + V1 | olabilir |
| 2 | V2 | would, could, might + V1 | bugünün hayali |
| 3 | had V3 | would, could, might have V3 | geçmişin hayali |
*If you heat ice, it melts.* (0)
*If it rains, we will stay at home.* (1)
*If I were you, I would accept the offer.* (2) Ben sen değilim.
*If she had studied, she would have passed.* (3) Çalışmadı, geçemedi.
## Karma tip
Geçmişteki sebep, bugünkü sonuç:
*If I had slept well last night, I would not be so tired now.*
İşaret *now* ya da *today* sözcüğüdür.
## if yerine geçenler
| Yapı | Anlamı |
| *unless* | -medikçe: zaten olumsuz, yanına not koyma |
| *provided that, as long as, on condition that* | yeter ki |
| *even if* | -se bile |
| *in case* | -ir diye, önlem |
| *otherwise* | yoksa |
| *but for, without + isim* | olmasaydı |
## If düşerse: devrik yapı
| If'li | If'siz |
| If I had known | *Had I known* |
| If I were rich | *Were I rich* |
| If you should need help | *Should you need help* |
## wish ve if only
Hayal oldukları için onlar da bir adım geri çekilir: *I wish I knew* (bugün bilmiyorum), *I wish I had known* (o gün bilmiyordum).
! if'in hemen yanına *will* ya da *would* gelmez. *If it will rain* ve *If I would have known* seçeneklerini gördüğün an sil.
## Sınavda nasıl düşünürsün?
Soru: *The fire ---- so quickly if the building had been made of stone.*
1. Verilen tarafa bak: *had been made*, yani had V3.
2. Had V3 gördüysen karşısı *would have V3*. *today, now* var mı? Yok, karma değil.
3. Bina taş değildi, yangın hızla yayıldı. Hayal tersi: yayılmazdı.
4. Cevap: *would not have spread*.
? If the temperature ---- below zero tonight, the pipes may freeze.
+ falls
- will fall
- fell
- had fallen
- would fall
= Karşı tarafta may + V1: tip 1. if yanına will gelmez, V1.
? If I ---- more free time, I would learn to play the piano.
+ had
- have
- will have
- had had
- would have
= would learn: tip 2, if tarafı V2. have'in V2'si had.
? ---- about the delay, we would have taken a later train.
+ Had we known
- If we knew
- Were we to know
- Should we know
- If we know
= would have taken: tip 3. If düşünce Had we known.
? The tourists will be allowed to enter the cave ---- they are accompanied by a guide.
+ provided that
- unless
- in case
- otherwise
- so as to
= Rehber varsa girebilirler: yeter ki. unless anlamı ters çevirirdi.
? I wish I ---- that message yesterday; it caused a lot of trouble.
+ had not sent
- did not send
- do not send
- would not send
- have not sent
= yesterday: geçmişin hayali, wish + had V3.

# fiilimsi | Gerund & infinitive: -ing mi, to mu? | Fiil
> Bir fiil ikinci bir fiilin yanına çıplak gidemez, bir kıyafet giyer: ya -ing ya to. Hangisini giyeceğini kendisi değil, yanındaki arkadaşı (ilk fiil) seçer. Küçük bir ipucu: to ileriye bakan oktur (yapmak için, yapacak), -ing ise olan ya da olmuş şeydir.
## To giydirenler: gözü ileride
*want, hope, plan, decide, agree, promise, refuse, expect, offer, manage, afford, intend, tend, fail, seem, learn, threaten*
*She decided to leave.* Karar önce, gidiş sonra: ok ileriyi gösterir.
## -ing giydirenler: yaşanan şey
*enjoy, avoid, finish, deny, admit, suggest, consider, mind, keep, postpone, risk, practise, miss, imagine, involve*
*He denied stealing the money.* İnkâr ettiği şey geride.
## Preposition'dan sonra hep -ing
*good at cooking, interested in learning, without saying, before leaving, instead of going*
Bu kuralın istisnası yoktur.
## to'nun iki yüzü
Bazı to'lar ok değil, preposition'dır; ardından -ing gelir:
*look forward to seeing, be used to living, object to paying, be devoted to helping, in addition to working*
## Anlam değiştirenler
| Fiil | to | -ing |
| *stop* | durup yapmak | yapmayı bırakmak |
| *remember* | yapmayı unutmamak | yaptığını hatırlamak |
| *forget* | yapmayı unutmak | yaptığını unutmak |
| *regret* | üzülerek bildirmek | yaptığına pişman olmak |
| *try* | çabalamak | denemek |
*He stopped smoking.* Sigarayı bıraktı. *He stopped to smoke.* Sigara içmek için durdu.
## Araya insan girince
*want / allow / enable / encourage / cause + kişi + to*: *The law allows people to vote.*
*make / let + kişi + yalın fiil*: *She made him apologise.*
*see / hear / watch + kişi + V1 ya da -ing*
## Özne olunca
Cümlenin başında özne gerekiyorsa -ing al: *Learning a language takes time.* Amaç bildiriyorsan to: *To learn a language, you must practise.*
! *used to live* (eskiden yaşardı) ile *be used to living* (yaşamaya alışkın) farklıdır. Önünde *be / get* varsa -ing.
## Sınavda nasıl düşünürsün?
Soru: *The new software enables doctors ---- diseases earlier.*
1. Boşluğun önündeki fiile git: *enables*.
2. Araya kişi girmiş: *enable + kişi + to*.
3. Doktor teşhis eder (active): *to detect*. *to be detected* gider.
? The minister refused ---- any questions about the scandal.
+ to answer
- answering
- answer
- to be answered
- having answered
= refuse to giydirir.
? Most experts suggest ---- the old bridge instead of repairing it.
+ replacing
- to replace
- replace
- to be replaced
- replaced
= suggest -ing giydirir. instead of repairing de paralel ipucu.
? The villagers are not used to ---- so many visitors in winter.
+ seeing
- see
- saw
- be seen
- have seen
= be used to (alışkın olmak) içindeki to preposition'dır: -ing.
? After driving for five hours, we stopped ---- some coffee at a small café.
+ to drink
- drinking
- drink
- drank
- to be drunk
= Kahve içmek için durdular: stop to. stop drinking "içmeyi bırakmak" olurdu.
? The teacher made the students ---- the experiment again.
+ repeat
- to repeat
- repeating
- repeated
- be repeated
= make + kişi + yalın fiil.

# noun-clause | Noun clause: cümleyi kutuya koymak | Noun clause
> Bir cümleyi alıp kutuya koyarsan artık tek bir isim gibi taşınır. "Geldi" cümlesini kutula: "geldiğini". "Geldiğini biliyorum." İngilizcede kutunun kapağı that, what, whether gibi sözcüklerdir.
## Hangi kapak?
| Kapak | Ne zaman | Örnek |
| *that* | bilgi tam, kesin | *I know that he left.* |
| *whether / if* | evet mi hayır mı belli değil | *I don't know whether he left.* |
| *what* | içeride bir parça eksik (ne, şey) | *I know what he wants.* |
| *who, where, when, why, how* | o bilgi soruluyor | *I know where he lives.* |
| *how + sıfat/zarf* | ne kadar | *I know how hard it is.* |
## that mi, what mı?
Kapaktan sonraki cümleyi tek başına oku:
• Tam bir cümleyse: *that*. *(he left early)* eksik yok.
• Bir parça eksikse: *what*. *(he wants ...)* neyi istiyor? Eksik.
Bu küçük deney *that* ile *what* ayrımını çözer.
## Kutu nerede durur?
| Yer | Örnek |
| Özne | *What she said surprised everyone.* |
| Nesne | *I believe that he is right.* |
| Preposition'dan sonra | *It depends on whether it rains.* |
| İsimden sonra | *the fact that the Earth is round* |
Özne olan kutu tek bir şey sayılır, fiil tekil olur: *What they need is time.*
## Kutunun içi düz cümledir
Soru gibi devrilmez: *I wonder where he is.* doğru, *where is he* yanlış.
! Preposition'dan sonra *that* ve *if* gelmez: *about that he left* yanlış. Orada *whether, what, how* ararsın.
## Sınavda nasıl düşünürsün?
Soru: *---- surprised the scientists most was the age of the skeleton.*
1. Cümlenin iki fiili var: *surprised* ve *was*. İlki bir kutunun içinde.
2. Kutunun içini oku: *---- surprised the scientists*. Kim, ne şaşırttı? Özne eksik.
3. Eksik parça var: *what*. *That* tam cümle isterdi.
? The report confirms ---- the river has become safer for swimmers.
+ that
- what
- which
- whose
- whom
= Ardı tam cümle ve bilgi kesin: that.
? ---- the company needs is a clear plan for the future.
+ What
- That
- Whether
- Which
- Why
= the company needs ...: neye ihtiyacı var? Nesne eksik: what. Kutunun tamamı is'in öznesi.
? There is still disagreement about ---- the ancient city was destroyed by fire or by an earthquake.
+ whether
- that
- if
- what
- which
= ... or ... iki seçenek ve önünde preposition (about): whether. if preposition'dan sonra gelmez.
? Few people realise ---- much water is needed to produce a pair of jeans.
+ how
- what
- that
- whether
- which
= how much: ne kadar.
? The fact ---- the species survived the ice age still puzzles biologists.
+ that
- what
- whether
- how
- whose
= the fact that + tam cümle.
`;function $t(e,t=`g`){let n=[],r,i,a=(e,t)=>{let n=r.blocks.at(-1);n?.k===e?n.items.push(t):r.blocks.push({k:e,items:[t]})};for(let o of e.split(`
`).map(e=>e.trim()).filter(Boolean)){let e=o.slice(2).trim();if(o.startsWith(`## `))r.blocks.push({k:`h`,text:o.slice(3)});else if(o.startsWith(`# `)){let[t,i,a]=e.split(`|`).map(e=>e.trim());n.push(r={id:t,title:i,topics:(a??``).split(`,`).map(e=>e.trim()).filter(Boolean),core:``,blocks:[],qs:[],extra:[]})}else if(o.startsWith(`> `))r.core=e;else if(o.startsWith(`• `))a(`ul`,e);else if(/^\d\. /.test(o))a(`ol`,o.slice(3));else if(o.startsWith(`! `))r.blocks.push({k:`trap`,text:e});else if(o.startsWith(`|`)){let e=o.replace(/^\||\|$/g,``).split(`|`).map(e=>e.trim()),t=r.blocks.at(-1);t?.k===`table`?t.rows.push(e):r.blocks.push({k:`table`,rows:[e]})}else o.startsWith(`? `)?r.qs.push(i={id:`${t}-${r.id}-${r.qs.length+1}`,p:`gramer`,t:r.title,q:e,a:[],why:``}):o.startsWith(`+ `)?i.a.unshift(e):o.startsWith(`- `)?i.a.push(e):o.startsWith(`= `)?i.why=e:r.blocks.push({k:`p`,text:o})}return n}var j=$t(Qt+Zt);for(let e of $t(Xt,`e`)){let t=j.find(t=>t.id===e.id);t.extra=e.qs.map(e=>({...e,t:t.title}))}var en=e=>j.find(t=>t.id===e),tn=e=>j.find(t=>t.title===e||t.topics.includes(e)),nn={kelime:[`Kelime bilgisi`,6],gramer:[`Dil bilgisi`,10],cloze:[`Cloze test`,10],tamamlama:[`Cümle tamamlama`,10],ceviri:[`Çeviri`,6],paragraf:[`Paragraf`,20],diyalog:[`Diyalog tamamlama`,5],yakin:[`Anlamca en yakın cümle`,4],partamam:[`Paragraf tamamlama`,4],butunluk:[`Anlatım bütünlüğü`,5]},rn=[{id:`seviye`,title:`Seviye testi`,minutes:180,qs:Yt}],an=e=>rn.find(t=>t.id===e),on=new Map([...rn,...j].flatMap(e=>e.qs).map(e=>[e.id,e])),sn=(e=te())=>Math.max(0,(Date.parse(oe)-Date.parse(e))/864e5),cn=()=>({runs:[],miss:{}}),ln=e=>e.c??0,un=(e,t)=>t[e.id]===ln(e),dn=e=>e.c===void 0?S(e.a.map((e,t)=>String(t)),e.id).map(Number):e.a.map((e,t)=>t);function fn(e,t){let n=e.filter(e=>un(e,t)).length;return{right:n,total:e.length,points:n/e.length*100}}var pn=e=>e.start+an(e.test).minutes*6e4;function mn(e,t=Date.now()){if(!e.run)return e;let{test:n,start:r,ans:i}=e.run,a={...e.miss};for(let e of an(n).qs)un(e,i)||(a[e.id]=vt(a[e.id],!1,new Date(t)));return{runs:[...e.runs,{test:n,start:r,at:Math.min(t,pn(e.run)),ans:i}],miss:a}}var hn=[`gramer`,`cloze`,`tamamlama`,`yakin`],gn=e=>hn.includes(e.p)?tn(e.t):void 0;function _n(e,t){let n=on.get(t),r=gn(n);if(!r)return n;let i=t=>e.seen?.[t.id]??0;return[...r.extra,...r.qs].filter(e=>e.id!==t).reduce((e,t)=>i(t)<i(e)?t:e)}var vn=(e,t=te())=>Object.keys(e.miss).filter(n=>on.has(n)&&e.miss[n].due<ne(t)).sort((t,n)=>e.miss[t].due-e.miss[n].due),yn=`kotoba.v3`,bn=`kotoba.v2`,xn=()=>({seed:Math.random().toString(36).slice(2,10),day:te(),done:[],cards:{},log:{},exam:cn(),drill:Bt(),lessons:{},settings:{perDay:20,theme:`light`}});function Sn(e){let t=xn();return{...t,seed:e.seed||t.seed,cards:Object.fromEntries(Object.entries(e.cards).filter(([,e])=>e.reps>0)),log:Object.fromEntries(Object.entries(e.log??{}).map(([e,t])=>[e,t.reviews])),settings:{perDay:e.settings?.newPerDay??t.settings.perDay,theme:e.settings?.theme??t.settings.theme}}}function Cn(e){try{let t=JSON.parse(e||`null`);if(!t)return null;if(t.cards&&!t.done)return Sn(t);let n=xn();if(t.known){let{known:e,start:r,...i}=t,a=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,vt(void 0,!!t)]));return{...n,...i,cards:a,settings:{...n.settings,...t.settings}}}if(t.settings)return{...n,...t,settings:{...n.settings,...t.settings}}}catch{}return null}var wn=(e,t=te())=>e.day===t?e:{...e,day:t,done:[]},Tn=wn(Cn(localStorage.getItem(yn))??Cn(localStorage.getItem(bn))??xn()),En=new Set,Dn=()=>{localStorage.setItem(yn,JSON.stringify(Tn)),document.documentElement.dataset.theme=Tn.settings.theme};Dn();function On(e){Tn=e,Dn(),En.forEach(e=>e())}var kn=()=>Tn,An=()=>(0,d.useSyncExternalStore)(e=>(En.add(e),()=>En.delete(e)),()=>Tn),jn=()=>{Tn=wn(Cn(localStorage.getItem(yn))??Tn),document.documentElement.dataset.theme=Tn.settings.theme,En.forEach(e=>e())};addEventListener(`pageshow`,e=>e.persisted&&jn()),addEventListener(`storage`,e=>e.key===yn&&jn());function Mn(){let e=wn(Tn);e!==Tn&&On(e)}function Nn(){let{run:e}=Tn.exam;return!e||Date.now()<pn(e)?!1:(On({...Tn,exam:mn(Tn.exam)}),!0)}var Pn=!1;function Fn(e,t){let n=Tn;On({...n,done:[...n.done,e],cards:{...n.cards,[e]:t},log:{...n.log,[n.day]:(n.log[n.day]??0)+1}}),Pn||(Pn=!0,navigator.storage?.persist?.().catch(()=>{}))}var In={known:`biliniyor`,learning:`öğreniliyor`,new:`yeni`},Ln=(e,t)=>e.cards[t]?e.cards[t].stability>=7?`known`:`learning`:`new`;function Rn(e){let t=0,n=e.day;for(e.log[n]||(n=re(n));e.log[n];)t++,n=re(n);return t}var zn=[[`/`,`Bugün`,`今日`],[`/lesson`,`Gramer`,`文法`],[`/words`,`Kelimeler`,`単語`],[`/drill`,`Kalıplar`,`型`],[`/exam`,`Sınav`,`試験`],[`/settings`,`Ayarlar`,`設定`]],Bn=`/${g[0]===`study`?`words`:g[0]??``}`;function Vn(){let e=kn();On({...e,settings:{...e.settings,theme:e.settings.theme===`dark`?`light`:`dark`}})}function Hn({children:e}){let{settings:t}=An();return(0,d.useEffect)(()=>{let e=()=>{Mn(),Nn()};e();let t=setInterval(e,3e4);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[]),(0,p.jsxs)(`div`,{className:`shell`,children:[(0,p.jsxs)(`header`,{className:`top`,children:[(0,p.jsxs)(`div`,{className:`top-left`,children:[(0,p.jsxs)(v,{className:`brand`,to:`/`,children:[`kotoba `,(0,p.jsx)(`span`,{className:`jp`,children:`言葉`})]}),(0,p.jsx)(`a`,{className:`by`,href:`https://lxppyter.github.io/`,children:`by lxppyter`})]}),(0,p.jsx)(`nav`,{children:zn.map(([e,t,n])=>(0,p.jsxs)(v,{to:e,"aria-current":e===Bn?`page`:void 0,children:[(0,p.jsx)(`span`,{className:`jp`,"aria-hidden":!0,children:n}),t]},e))}),(0,p.jsx)(`button`,{className:`theme`,onClick:Vn,"aria-label":`Temayı değiştir`,title:`Tema`,children:t.theme===`dark`?`☀`:`☾`})]}),(0,p.jsx)(`main`,{children:e})]})}var Un=e=>(0,f.createRoot)(document.getElementById(`root`)).render((0,p.jsx)(d.StrictMode,{children:(0,p.jsx)(Hn,{children:(0,p.jsx)(e,{})})}));function Wn(e){if(!(`speechSynthesis`in window))return;speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang=`en-US`;let n=speechSynthesis.getVoices().find(e=>/^en[-_](US|GB)/.test(e.lang));n&&(t.voice=n),speechSynthesis.speak(t)}var Gn={今日:`kyō`,練習:`renshū`,単語:`tango`,設定:`settei`,完了:`kanryō`,試験:`shiken`,結果:`kekka`,復習:`fukushū`,型:`kata`,文法:`bunpō`};function Kn({jp:e,title:t,sub:n}){return(0,p.jsxs)(`header`,{className:`ph`,children:[(0,p.jsxs)(`p`,{className:`kanji`,children:[(0,p.jsx)(`span`,{className:`jp`,children:e}),Gn[e]??``]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h1`,{children:t}),n&&(0,p.jsx)(`p`,{className:`sub`,children:n})]})]})}function qn({text:e,label:t=`Dinle`}){return(0,p.jsx)(`button`,{className:`speak`,onClick:t=>{t.stopPropagation(),Wn(e)},"aria-label":`${e} dinle`,children:t})}function Jn({w:e,children:t}){return(0,p.jsxs)(`div`,{className:`tags`,children:[e.lvl&&(0,p.jsx)(`span`,{className:`lvl`,children:e.lvl}),e.pos&&(0,p.jsx)(`span`,{children:e.pos}),e.src.map(e=>(0,p.jsx)(`span`,{children:e},e)),t]})}function Yn({w:e}){let t=[[`Eş anlamlılar`,e.syn],[`Zıt anlamlılar`,e.ant],[`Eş sesliler`,e.hom],[`Phrasal verb'ler`,e.pv],[`Idiomlar`,e.idiom]];return t.some(([,e])=>e?.length)||e.note||e.ex?(0,p.jsxs)(`div`,{className:`extra`,children:[t.map(([e,t])=>t?.length?(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`span`,{className:`label`,children:e}),` `,t.join(`, `)]},e):null),e.note&&(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`span`,{className:`label`,children:`Kullanım farkı`}),` `,e.note]}),e.ex&&(0,p.jsxs)(`p`,{className:`muted`,children:[`“`,e.ex,`”`]})]}):null}export{u as $,an as A,zt as B,vn as C,gn as D,un as E,Dt as F,oe as G,Tt as H,Ot as I,S as J,te as K,Ht as L,en as M,bt as N,dn as O,xt as P,_ as Q,Vt as R,sn as S,mn as T,yt as U,It as V,vt as W,v as X,ae as Y,g as Z,An as _,Wn as a,_n as b,Fn as c,Cn as d,n as et,wn as f,Rn as g,Ln as h,Jn as i,j,fn as k,xn as l,Nn as m,Kn as n,Un as o,On as p,ne as q,qn as r,In as s,Yn as t,kn as u,nn as v,pn as w,ln as x,rn as y,Rt as z};