(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var Sd={exports:{}},aa={},Md={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zm;function Ny(){if(Zm)return dt;Zm=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.iterator;function x(D){return D===null||typeof D!="object"?null:(D=g&&D[g]||D["@@iterator"],typeof D=="function"?D:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,A={};function E(D,te,ke){this.props=D,this.context=te,this.refs=A,this.updater=ke||y}E.prototype.isReactComponent={},E.prototype.setState=function(D,te){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,te,"setState")},E.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function _(){}_.prototype=E.prototype;function O(D,te,ke){this.props=D,this.context=te,this.refs=A,this.updater=ke||y}var I=O.prototype=new _;I.constructor=O,T(I,E.prototype),I.isPureReactComponent=!0;var R=Array.isArray,B=Object.prototype.hasOwnProperty,F={current:null},V={key:!0,ref:!0,__self:!0,__source:!0};function j(D,te,ke){var Fe,Z={},pe=null,de=null;if(te!=null)for(Fe in te.ref!==void 0&&(de=te.ref),te.key!==void 0&&(pe=""+te.key),te)B.call(te,Fe)&&!V.hasOwnProperty(Fe)&&(Z[Fe]=te[Fe]);var Ae=arguments.length-2;if(Ae===1)Z.children=ke;else if(1<Ae){for(var Pe=Array(Ae),Ze=0;Ze<Ae;Ze++)Pe[Ze]=arguments[Ze+2];Z.children=Pe}if(D&&D.defaultProps)for(Fe in Ae=D.defaultProps,Ae)Z[Fe]===void 0&&(Z[Fe]=Ae[Fe]);return{$$typeof:n,type:D,key:pe,ref:de,props:Z,_owner:F.current}}function b(D,te){return{$$typeof:n,type:D.type,key:te,ref:D.ref,props:D.props,_owner:D._owner}}function C(D){return typeof D=="object"&&D!==null&&D.$$typeof===n}function N(D){var te={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(ke){return te[ke]})}var ce=/\/+/g;function ne(D,te){return typeof D=="object"&&D!==null&&D.key!=null?N(""+D.key):te.toString(36)}function re(D,te,ke,Fe,Z){var pe=typeof D;(pe==="undefined"||pe==="boolean")&&(D=null);var de=!1;if(D===null)de=!0;else switch(pe){case"string":case"number":de=!0;break;case"object":switch(D.$$typeof){case n:case e:de=!0}}if(de)return de=D,Z=Z(de),D=Fe===""?"."+ne(de,0):Fe,R(Z)?(ke="",D!=null&&(ke=D.replace(ce,"$&/")+"/"),re(Z,te,ke,"",function(Ze){return Ze})):Z!=null&&(C(Z)&&(Z=b(Z,ke+(!Z.key||de&&de.key===Z.key?"":(""+Z.key).replace(ce,"$&/")+"/")+D)),te.push(Z)),1;if(de=0,Fe=Fe===""?".":Fe+":",R(D))for(var Ae=0;Ae<D.length;Ae++){pe=D[Ae];var Pe=Fe+ne(pe,Ae);de+=re(pe,te,ke,Pe,Z)}else if(Pe=x(D),typeof Pe=="function")for(D=Pe.call(D),Ae=0;!(pe=D.next()).done;)pe=pe.value,Pe=Fe+ne(pe,Ae++),de+=re(pe,te,ke,Pe,Z);else if(pe==="object")throw te=String(D),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return de}function fe(D,te,ke){if(D==null)return D;var Fe=[],Z=0;return re(D,Fe,"","",function(pe){return te.call(ke,pe,Z++)}),Fe}function se(D){if(D._status===-1){var te=D._result;te=te(),te.then(function(ke){(D._status===0||D._status===-1)&&(D._status=1,D._result=ke)},function(ke){(D._status===0||D._status===-1)&&(D._status=2,D._result=ke)}),D._status===-1&&(D._status=0,D._result=te)}if(D._status===1)return D._result.default;throw D._result}var he={current:null},z={transition:null},ae={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:z,ReactCurrentOwner:F};function ie(){throw Error("act(...) is not supported in production builds of React.")}return dt.Children={map:fe,forEach:function(D,te,ke){fe(D,function(){te.apply(this,arguments)},ke)},count:function(D){var te=0;return fe(D,function(){te++}),te},toArray:function(D){return fe(D,function(te){return te})||[]},only:function(D){if(!C(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},dt.Component=E,dt.Fragment=t,dt.Profiler=a,dt.PureComponent=O,dt.StrictMode=s,dt.Suspense=p,dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,dt.act=ie,dt.cloneElement=function(D,te,ke){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var Fe=T({},D.props),Z=D.key,pe=D.ref,de=D._owner;if(te!=null){if(te.ref!==void 0&&(pe=te.ref,de=F.current),te.key!==void 0&&(Z=""+te.key),D.type&&D.type.defaultProps)var Ae=D.type.defaultProps;for(Pe in te)B.call(te,Pe)&&!V.hasOwnProperty(Pe)&&(Fe[Pe]=te[Pe]===void 0&&Ae!==void 0?Ae[Pe]:te[Pe])}var Pe=arguments.length-2;if(Pe===1)Fe.children=ke;else if(1<Pe){Ae=Array(Pe);for(var Ze=0;Ze<Pe;Ze++)Ae[Ze]=arguments[Ze+2];Fe.children=Ae}return{$$typeof:n,type:D.type,key:Z,ref:pe,props:Fe,_owner:de}},dt.createContext=function(D){return D={$$typeof:u,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:l,_context:D},D.Consumer=D},dt.createElement=j,dt.createFactory=function(D){var te=j.bind(null,D);return te.type=D,te},dt.createRef=function(){return{current:null}},dt.forwardRef=function(D){return{$$typeof:d,render:D}},dt.isValidElement=C,dt.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:se}},dt.memo=function(D,te){return{$$typeof:f,type:D,compare:te===void 0?null:te}},dt.startTransition=function(D){var te=z.transition;z.transition={};try{D()}finally{z.transition=te}},dt.unstable_act=ie,dt.useCallback=function(D,te){return he.current.useCallback(D,te)},dt.useContext=function(D){return he.current.useContext(D)},dt.useDebugValue=function(){},dt.useDeferredValue=function(D){return he.current.useDeferredValue(D)},dt.useEffect=function(D,te){return he.current.useEffect(D,te)},dt.useId=function(){return he.current.useId()},dt.useImperativeHandle=function(D,te,ke){return he.current.useImperativeHandle(D,te,ke)},dt.useInsertionEffect=function(D,te){return he.current.useInsertionEffect(D,te)},dt.useLayoutEffect=function(D,te){return he.current.useLayoutEffect(D,te)},dt.useMemo=function(D,te){return he.current.useMemo(D,te)},dt.useReducer=function(D,te,ke){return he.current.useReducer(D,te,ke)},dt.useRef=function(D){return he.current.useRef(D)},dt.useState=function(D){return he.current.useState(D)},dt.useSyncExternalStore=function(D,te,ke){return he.current.useSyncExternalStore(D,te,ke)},dt.useTransition=function(){return he.current.useTransition()},dt.version="18.3.1",dt}var Km;function ef(){return Km||(Km=1,Md.exports=Ny()),Md.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qm;function Oy(){if(Qm)return aa;Qm=1;var n=ef(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,p,f){var v,g={},x=null,y=null;f!==void 0&&(x=""+f),p.key!==void 0&&(x=""+p.key),p.ref!==void 0&&(y=p.ref);for(v in p)s.call(p,v)&&!l.hasOwnProperty(v)&&(g[v]=p[v]);if(d&&d.defaultProps)for(v in p=d.defaultProps,p)g[v]===void 0&&(g[v]=p[v]);return{$$typeof:e,type:d,key:x,ref:y,props:g,_owner:a.current}}return aa.Fragment=t,aa.jsx=u,aa.jsxs=u,aa}var Jm;function Fy(){return Jm||(Jm=1,Sd.exports=Oy()),Sd.exports}var St=Fy(),Oi=ef(),Yl={},wd={exports:{}},kn={},Td={exports:{}},Ad={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ev;function ky(){return ev||(ev=1,(function(n){function e(z,ae){var ie=z.length;z.push(ae);e:for(;0<ie;){var D=ie-1>>>1,te=z[D];if(0<a(te,ae))z[D]=ae,z[ie]=te,ie=D;else break e}}function t(z){return z.length===0?null:z[0]}function s(z){if(z.length===0)return null;var ae=z[0],ie=z.pop();if(ie!==ae){z[0]=ie;e:for(var D=0,te=z.length,ke=te>>>1;D<ke;){var Fe=2*(D+1)-1,Z=z[Fe],pe=Fe+1,de=z[pe];if(0>a(Z,ie))pe<te&&0>a(de,Z)?(z[D]=de,z[pe]=ie,D=pe):(z[D]=Z,z[Fe]=ie,D=Fe);else if(pe<te&&0>a(de,ie))z[D]=de,z[pe]=ie,D=pe;else break e}}return ae}function a(z,ae){var ie=z.sortIndex-ae.sortIndex;return ie!==0?ie:z.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();n.unstable_now=function(){return u.now()-d}}var p=[],f=[],v=1,g=null,x=3,y=!1,T=!1,A=!1,E=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(z){for(var ae=t(f);ae!==null;){if(ae.callback===null)s(f);else if(ae.startTime<=z)s(f),ae.sortIndex=ae.expirationTime,e(p,ae);else break;ae=t(f)}}function R(z){if(A=!1,I(z),!T)if(t(p)!==null)T=!0,se(B);else{var ae=t(f);ae!==null&&he(R,ae.startTime-z)}}function B(z,ae){T=!1,A&&(A=!1,_(j),j=-1),y=!0;var ie=x;try{for(I(ae),g=t(p);g!==null&&(!(g.expirationTime>ae)||z&&!N());){var D=g.callback;if(typeof D=="function"){g.callback=null,x=g.priorityLevel;var te=D(g.expirationTime<=ae);ae=n.unstable_now(),typeof te=="function"?g.callback=te:g===t(p)&&s(p),I(ae)}else s(p);g=t(p)}if(g!==null)var ke=!0;else{var Fe=t(f);Fe!==null&&he(R,Fe.startTime-ae),ke=!1}return ke}finally{g=null,x=ie,y=!1}}var F=!1,V=null,j=-1,b=5,C=-1;function N(){return!(n.unstable_now()-C<b)}function ce(){if(V!==null){var z=n.unstable_now();C=z;var ae=!0;try{ae=V(!0,z)}finally{ae?ne():(F=!1,V=null)}}else F=!1}var ne;if(typeof O=="function")ne=function(){O(ce)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,fe=re.port2;re.port1.onmessage=ce,ne=function(){fe.postMessage(null)}}else ne=function(){E(ce,0)};function se(z){V=z,F||(F=!0,ne())}function he(z,ae){j=E(function(){z(n.unstable_now())},ae)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){T||y||(T=!0,se(B))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return x},n.unstable_getFirstCallbackNode=function(){return t(p)},n.unstable_next=function(z){switch(x){case 1:case 2:case 3:var ae=3;break;default:ae=x}var ie=x;x=ae;try{return z()}finally{x=ie}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,ae){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var ie=x;x=z;try{return ae()}finally{x=ie}},n.unstable_scheduleCallback=function(z,ae,ie){var D=n.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?D+ie:D):ie=D,z){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=ie+te,z={id:v++,callback:ae,priorityLevel:z,startTime:ie,expirationTime:te,sortIndex:-1},ie>D?(z.sortIndex=ie,e(f,z),t(p)===null&&z===t(f)&&(A?(_(j),j=-1):A=!0,he(R,ie-D))):(z.sortIndex=te,e(p,z),T||y||(T=!0,se(B))),z},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(z){var ae=x;return function(){var ie=x;x=ae;try{return z.apply(this,arguments)}finally{x=ie}}}})(Ad)),Ad}var tv;function zy(){return tv||(tv=1,Td.exports=ky()),Td.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nv;function By(){if(nv)return kn;nv=1;var n=ef(),e=zy();function t(i){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+i,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+i+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function l(i,r){u(i,r),u(i+"Capture",r)}function u(i,r){for(a[i]=r,i=0;i<r.length;i++)s.add(r[i])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},g={};function x(i){return p.call(g,i)?!0:p.call(v,i)?!1:f.test(i)?g[i]=!0:(v[i]=!0,!1)}function y(i,r,o,c){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function T(i,r,o,c){if(r===null||typeof r>"u"||y(i,r,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function A(i,r,o,c,h,m,S){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=i,this.type=r,this.sanitizeURL=m,this.removeEmptyString=S}var E={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){E[i]=new A(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var r=i[0];E[r]=new A(r,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){E[i]=new A(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){E[i]=new A(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){E[i]=new A(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){E[i]=new A(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){E[i]=new A(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){E[i]=new A(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){E[i]=new A(i,5,!1,i.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function O(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var r=i.replace(_,O);E[r]=new A(r,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var r=i.replace(_,O);E[r]=new A(r,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var r=i.replace(_,O);E[r]=new A(r,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){E[i]=new A(i,1,!1,i.toLowerCase(),null,!1,!1)}),E.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){E[i]=new A(i,1,!1,i.toLowerCase(),null,!0,!0)});function I(i,r,o,c){var h=E.hasOwnProperty(r)?E[r]:null;(h!==null?h.type!==0:c||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(T(r,o,h,c)&&(o=null),c||h===null?x(r)&&(o===null?i.removeAttribute(r):i.setAttribute(r,""+o)):h.mustUseProperty?i[h.propertyName]=o===null?h.type===3?!1:"":o:(r=h.attributeName,c=h.attributeNamespace,o===null?i.removeAttribute(r):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?i.setAttributeNS(c,r,o):i.setAttribute(r,o))))}var R=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),F=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),N=Symbol.for("react.context"),ce=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),fe=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),z=Symbol.iterator;function ae(i){return i===null||typeof i!="object"?null:(i=z&&i[z]||i["@@iterator"],typeof i=="function"?i:null)}var ie=Object.assign,D;function te(i){if(D===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);D=r&&r[1]||""}return`
`+D+i}var ke=!1;function Fe(i,r){if(!i||ke)return"";ke=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(Q){var c=Q}Reflect.construct(i,[],r)}else{try{r.call()}catch(Q){c=Q}i.call(r.prototype)}else{try{throw Error()}catch(Q){c=Q}i()}}catch(Q){if(Q&&c&&typeof Q.stack=="string"){for(var h=Q.stack.split(`
`),m=c.stack.split(`
`),S=h.length-1,L=m.length-1;1<=S&&0<=L&&h[S]!==m[L];)L--;for(;1<=S&&0<=L;S--,L--)if(h[S]!==m[L]){if(S!==1||L!==1)do if(S--,L--,0>L||h[S]!==m[L]){var k=`
`+h[S].replace(" at new "," at ");return i.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",i.displayName)),k}while(1<=S&&0<=L);break}}}finally{ke=!1,Error.prepareStackTrace=o}return(i=i?i.displayName||i.name:"")?te(i):""}function Z(i){switch(i.tag){case 5:return te(i.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return i=Fe(i.type,!1),i;case 11:return i=Fe(i.type.render,!1),i;case 1:return i=Fe(i.type,!0),i;default:return""}}function pe(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case V:return"Fragment";case F:return"Portal";case b:return"Profiler";case j:return"StrictMode";case ne:return"Suspense";case re:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case N:return(i.displayName||"Context")+".Consumer";case C:return(i._context.displayName||"Context")+".Provider";case ce:var r=i.render;return i=i.displayName,i||(i=r.displayName||r.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case fe:return r=i.displayName||null,r!==null?r:pe(i.type)||"Memo";case se:r=i._payload,i=i._init;try{return pe(i(r))}catch{}}return null}function de(i){var r=i.type;switch(i.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=r.render,i=i.displayName||i.name||"",r.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(r);case 8:return r===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Ae(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Pe(i){var r=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Ze(i){var r=Pe(i)?"checked":"value",o=Object.getOwnPropertyDescriptor(i.constructor.prototype,r),c=""+i[r];if(!i.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,m=o.set;return Object.defineProperty(i,r,{configurable:!0,get:function(){return h.call(this)},set:function(S){c=""+S,m.call(this,S)}}),Object.defineProperty(i,r,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(S){c=""+S},stopTracking:function(){i._valueTracker=null,delete i[r]}}}}function Ft(i){i._valueTracker||(i._valueTracker=Ze(i))}function pt(i){if(!i)return!1;var r=i._valueTracker;if(!r)return!0;var o=r.getValue(),c="";return i&&(c=Pe(i)?i.checked?"true":"false":i.value),i=c,i!==o?(r.setValue(i),!0):!1}function U(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function Mt(i,r){var o=r.checked;return ie({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??i._wrapperState.initialChecked})}function Ke(i,r){var o=r.defaultValue==null?"":r.defaultValue,c=r.checked!=null?r.checked:r.defaultChecked;o=Ae(r.value!=null?r.value:o),i._wrapperState={initialChecked:c,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function vt(i,r){r=r.checked,r!=null&&I(i,"checked",r,!1)}function qe(i,r){vt(i,r);var o=Ae(r.value),c=r.type;if(o!=null)c==="number"?(o===0&&i.value===""||i.value!=o)&&(i.value=""+o):i.value!==""+o&&(i.value=""+o);else if(c==="submit"||c==="reset"){i.removeAttribute("value");return}r.hasOwnProperty("value")?Ne(i,r.type,o):r.hasOwnProperty("defaultValue")&&Ne(i,r.type,Ae(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(i.defaultChecked=!!r.defaultChecked)}function Ut(i,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var c=r.type;if(!(c!=="submit"&&c!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+i._wrapperState.initialValue,o||r===i.value||(i.value=r),i.defaultValue=r}o=i.name,o!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,o!==""&&(i.name=o)}function Ne(i,r,o){(r!=="number"||U(i.ownerDocument)!==i)&&(o==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+o&&(i.defaultValue=""+o))}var at=Array.isArray;function zt(i,r,o,c){if(i=i.options,r){r={};for(var h=0;h<o.length;h++)r["$"+o[h]]=!0;for(o=0;o<i.length;o++)h=r.hasOwnProperty("$"+i[o].value),i[o].selected!==h&&(i[o].selected=h),h&&c&&(i[o].defaultSelected=!0)}else{for(o=""+Ae(o),r=null,h=0;h<i.length;h++){if(i[h].value===o){i[h].selected=!0,c&&(i[h].defaultSelected=!0);return}r!==null||i[h].disabled||(r=i[h])}r!==null&&(r.selected=!0)}}function Bt(i,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ie({},r,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function P(i,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(t(92));if(at(o)){if(1<o.length)throw Error(t(93));o=o[0]}r=o}r==null&&(r=""),o=r}i._wrapperState={initialValue:Ae(o)}}function M(i,r){var o=Ae(r.value),c=Ae(r.defaultValue);o!=null&&(o=""+o,o!==i.value&&(i.value=o),r.defaultValue==null&&i.defaultValue!==o&&(i.defaultValue=o)),c!=null&&(i.defaultValue=""+c)}function q(i){var r=i.textContent;r===i._wrapperState.initialValue&&r!==""&&r!==null&&(i.value=r)}function le(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ge(i,r){return i==null||i==="http://www.w3.org/1999/xhtml"?le(r):i==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var oe,je=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,c,h){MSApp.execUnsafeLocalFunction(function(){return i(r,o,c,h)})}:i})(function(i,r){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=r;else{for(oe=oe||document.createElement("div"),oe.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=oe.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;r.firstChild;)i.appendChild(r.firstChild)}});function we(i,r){if(r){var o=i.firstChild;if(o&&o===i.lastChild&&o.nodeType===3){o.nodeValue=r;return}}i.textContent=r}var ze={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ye=["Webkit","ms","Moz","O"];Object.keys(ze).forEach(function(i){Ye.forEach(function(r){r=r+i.charAt(0).toUpperCase()+i.substring(1),ze[r]=ze[i]})});function Se(i,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||ze.hasOwnProperty(i)&&ze[i]?(""+r).trim():r+"px"}function Le(i,r){i=i.style;for(var o in r)if(r.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=Se(o,r[o],c);o==="float"&&(o="cssFloat"),c?i.setProperty(o,h):i[o]=h}}var nt=ie({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function We(i,r){if(r){if(nt[i]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Ce(i,r){if(i.indexOf("-")===-1)return typeof r.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lt=null;function H(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var ye=null,Te=null,Ie=null;function xe(i){if(i=jo(i)){if(typeof ye!="function")throw Error(t(280));var r=i.stateNode;r&&(r=ll(r),ye(i.stateNode,i.type,r))}}function ue(i){Te?Ie?Ie.push(i):Ie=[i]:Te=i}function Ve(){if(Te){var i=Te,r=Ie;if(Ie=Te=null,xe(i),r)for(i=0;i<r.length;i++)xe(r[i])}}function ot(i,r){return i(r)}function Ct(){}var gt=!1;function Kn(i,r,o){if(gt)return i(r,o);gt=!0;try{return ot(i,r,o)}finally{gt=!1,(Te!==null||Ie!==null)&&(Ct(),Ve())}}function vn(i,r){var o=i.stateNode;if(o===null)return null;var c=ll(o);if(c===null)return null;o=c[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(o&&typeof o!="function")throw Error(t(231,r,typeof o));return o}var Ms=!1;if(d)try{var Hn={};Object.defineProperty(Hn,"passive",{get:function(){Ms=!0}}),window.addEventListener("test",Hn,Hn),window.removeEventListener("test",Hn,Hn)}catch{Ms=!1}function bo(i,r,o,c,h,m,S,L,k){var Q=Array.prototype.slice.call(arguments,3);try{r.apply(o,Q)}catch(ve){this.onError(ve)}}var lr=!1,Yr=null,Bi=!1,ws=null,Ts={onError:function(i){lr=!0,Yr=i}};function Ha(i,r,o,c,h,m,S,L,k){lr=!1,Yr=null,bo.apply(Ts,arguments)}function Va(i,r,o,c,h,m,S,L,k){if(Ha.apply(this,arguments),lr){if(lr){var Q=Yr;lr=!1,Yr=null}else throw Error(t(198));Bi||(Bi=!0,ws=Q)}}function Hi(i){var r=i,o=i;if(i.alternate)for(;r.return;)r=r.return;else{i=r;do r=i,(r.flags&4098)!==0&&(o=r.return),i=r.return;while(i)}return r.tag===3?o:null}function Ga(i){if(i.tag===13){var r=i.memoizedState;if(r===null&&(i=i.alternate,i!==null&&(r=i.memoizedState)),r!==null)return r.dehydrated}return null}function Wa(i){if(Hi(i)!==i)throw Error(t(188))}function Xc(i){var r=i.alternate;if(!r){if(r=Hi(i),r===null)throw Error(t(188));return r!==i?null:i}for(var o=i,c=r;;){var h=o.return;if(h===null)break;var m=h.alternate;if(m===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===o)return Wa(h),i;if(m===c)return Wa(h),r;m=m.sibling}throw Error(t(188))}if(o.return!==c.return)o=h,c=m;else{for(var S=!1,L=h.child;L;){if(L===o){S=!0,o=h,c=m;break}if(L===c){S=!0,c=h,o=m;break}L=L.sibling}if(!S){for(L=m.child;L;){if(L===o){S=!0,o=m,c=h;break}if(L===c){S=!0,c=m,o=h;break}L=L.sibling}if(!S)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?i:r}function Xa(i){return i=Xc(i),i!==null?ja(i):null}function ja(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var r=ja(i);if(r!==null)return r;i=i.sibling}return null}var w=e.unstable_scheduleCallback,X=e.unstable_cancelCallback,J=e.unstable_shouldYield,ee=e.unstable_requestPaint,G=e.unstable_now,Ee=e.unstable_getCurrentPriorityLevel,Re=e.unstable_ImmediatePriority,Be=e.unstable_UserBlockingPriority,De=e.unstable_NormalPriority,tt=e.unstable_LowPriority,it=e.unstable_IdlePriority,$e=null,rt=null;function wt(i){if(rt&&typeof rt.onCommitFiberRoot=="function")try{rt.onCommitFiberRoot($e,i,void 0,(i.current.flags&128)===128)}catch{}}var _t=Math.clz32?Math.clz32:Qe,Nt=Math.log,Rt=Math.LN2;function Qe(i){return i>>>=0,i===0?32:31-(Nt(i)/Rt|0)|0}var Lt=64,ht=4194304;function en(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function ui(i,r){var o=i.pendingLanes;if(o===0)return 0;var c=0,h=i.suspendedLanes,m=i.pingedLanes,S=o&268435455;if(S!==0){var L=S&~h;L!==0?c=en(L):(m&=S,m!==0&&(c=en(m)))}else S=o&~h,S!==0?c=en(S):m!==0&&(c=en(m));if(c===0)return 0;if(r!==0&&r!==c&&(r&h)===0&&(h=c&-c,m=r&-r,h>=m||h===16&&(m&4194240)!==0))return r;if((c&4)!==0&&(c|=o&16),r=i.entangledLanes,r!==0)for(i=i.entanglements,r&=c;0<r;)o=31-_t(r),h=1<<o,c|=i[o],r&=~h;return c}function Tn(i,r){switch(i){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qr(i,r){for(var o=i.suspendedLanes,c=i.pingedLanes,h=i.expirationTimes,m=i.pendingLanes;0<m;){var S=31-_t(m),L=1<<S,k=h[S];k===-1?((L&o)===0||(L&c)!==0)&&(h[S]=Tn(L,r)):k<=r&&(i.expiredLanes|=L),m&=~L}}function Ot(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function An(){var i=Lt;return Lt<<=1,(Lt&4194240)===0&&(Lt=64),i}function gn(i){for(var r=[],o=0;31>o;o++)r.push(i);return r}function Yt(i,r,o){i.pendingLanes|=r,r!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,r=31-_t(r),i[r]=o}function _n(i,r){var o=i.pendingLanes&~r;i.pendingLanes=r,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=r,i.mutableReadLanes&=r,i.entangledLanes&=r,r=i.entanglements;var c=i.eventTimes;for(i=i.expirationTimes;0<o;){var h=31-_t(o),m=1<<h;r[h]=0,c[h]=-1,i[h]=-1,o&=~m}}function $r(i,r){var o=i.entangledLanes|=r;for(i=i.entanglements;o;){var c=31-_t(o),h=1<<c;h&r|i[c]&r&&(i[c]|=r),o&=~h}}var ft=0;function Rf(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var bf,jc,Pf,Lf,If,Yc=!1,Ya=[],cr=null,ur=null,dr=null,Po=new Map,Lo=new Map,hr=[],ix="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Df(i,r){switch(i){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":Po.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(r.pointerId)}}function Io(i,r,o,c,h,m){return i===null||i.nativeEvent!==m?(i={blockedOn:r,domEventName:o,eventSystemFlags:c,nativeEvent:m,targetContainers:[h]},r!==null&&(r=jo(r),r!==null&&jc(r)),i):(i.eventSystemFlags|=c,r=i.targetContainers,h!==null&&r.indexOf(h)===-1&&r.push(h),i)}function rx(i,r,o,c,h){switch(r){case"focusin":return cr=Io(cr,i,r,o,c,h),!0;case"dragenter":return ur=Io(ur,i,r,o,c,h),!0;case"mouseover":return dr=Io(dr,i,r,o,c,h),!0;case"pointerover":var m=h.pointerId;return Po.set(m,Io(Po.get(m)||null,i,r,o,c,h)),!0;case"gotpointercapture":return m=h.pointerId,Lo.set(m,Io(Lo.get(m)||null,i,r,o,c,h)),!0}return!1}function Uf(i){var r=Zr(i.target);if(r!==null){var o=Hi(r);if(o!==null){if(r=o.tag,r===13){if(r=Ga(o),r!==null){i.blockedOn=r,If(i.priority,function(){Pf(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){i.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}i.blockedOn=null}function qa(i){if(i.blockedOn!==null)return!1;for(var r=i.targetContainers;0<r.length;){var o=$c(i.domEventName,i.eventSystemFlags,r[0],i.nativeEvent);if(o===null){o=i.nativeEvent;var c=new o.constructor(o.type,o);lt=c,o.target.dispatchEvent(c),lt=null}else return r=jo(o),r!==null&&jc(r),i.blockedOn=o,!1;r.shift()}return!0}function Nf(i,r,o){qa(i)&&o.delete(r)}function sx(){Yc=!1,cr!==null&&qa(cr)&&(cr=null),ur!==null&&qa(ur)&&(ur=null),dr!==null&&qa(dr)&&(dr=null),Po.forEach(Nf),Lo.forEach(Nf)}function Do(i,r){i.blockedOn===r&&(i.blockedOn=null,Yc||(Yc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,sx)))}function Uo(i){function r(h){return Do(h,i)}if(0<Ya.length){Do(Ya[0],i);for(var o=1;o<Ya.length;o++){var c=Ya[o];c.blockedOn===i&&(c.blockedOn=null)}}for(cr!==null&&Do(cr,i),ur!==null&&Do(ur,i),dr!==null&&Do(dr,i),Po.forEach(r),Lo.forEach(r),o=0;o<hr.length;o++)c=hr[o],c.blockedOn===i&&(c.blockedOn=null);for(;0<hr.length&&(o=hr[0],o.blockedOn===null);)Uf(o),o.blockedOn===null&&hr.shift()}var As=R.ReactCurrentBatchConfig,$a=!0;function ox(i,r,o,c){var h=ft,m=As.transition;As.transition=null;try{ft=1,qc(i,r,o,c)}finally{ft=h,As.transition=m}}function ax(i,r,o,c){var h=ft,m=As.transition;As.transition=null;try{ft=4,qc(i,r,o,c)}finally{ft=h,As.transition=m}}function qc(i,r,o,c){if($a){var h=$c(i,r,o,c);if(h===null)hu(i,r,c,Za,o),Df(i,c);else if(rx(h,i,r,o,c))c.stopPropagation();else if(Df(i,c),r&4&&-1<ix.indexOf(i)){for(;h!==null;){var m=jo(h);if(m!==null&&bf(m),m=$c(i,r,o,c),m===null&&hu(i,r,c,Za,o),m===h)break;h=m}h!==null&&c.stopPropagation()}else hu(i,r,c,null,o)}}var Za=null;function $c(i,r,o,c){if(Za=null,i=H(c),i=Zr(i),i!==null)if(r=Hi(i),r===null)i=null;else if(o=r.tag,o===13){if(i=Ga(r),i!==null)return i;i=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;i=null}else r!==i&&(i=null);return Za=i,null}function Of(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ee()){case Re:return 1;case Be:return 4;case De:case tt:return 16;case it:return 536870912;default:return 16}default:return 16}}var fr=null,Zc=null,Ka=null;function Ff(){if(Ka)return Ka;var i,r=Zc,o=r.length,c,h="value"in fr?fr.value:fr.textContent,m=h.length;for(i=0;i<o&&r[i]===h[i];i++);var S=o-i;for(c=1;c<=S&&r[o-c]===h[m-c];c++);return Ka=h.slice(i,1<c?1-c:void 0)}function Qa(i){var r=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&r===13&&(i=13)):i=r,i===10&&(i=13),32<=i||i===13?i:0}function Ja(){return!0}function kf(){return!1}function Vn(i){function r(o,c,h,m,S){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=m,this.target=S,this.currentTarget=null;for(var L in i)i.hasOwnProperty(L)&&(o=i[L],this[L]=o?o(m):m[L]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Ja:kf,this.isPropagationStopped=kf,this}return ie(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),r}var Cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kc=Vn(Cs),No=ie({},Cs,{view:0,detail:0}),lx=Vn(No),Qc,Jc,Oo,el=ie({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tu,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Oo&&(Oo&&i.type==="mousemove"?(Qc=i.screenX-Oo.screenX,Jc=i.screenY-Oo.screenY):Jc=Qc=0,Oo=i),Qc)},movementY:function(i){return"movementY"in i?i.movementY:Jc}}),zf=Vn(el),cx=ie({},el,{dataTransfer:0}),ux=Vn(cx),dx=ie({},No,{relatedTarget:0}),eu=Vn(dx),hx=ie({},Cs,{animationName:0,elapsedTime:0,pseudoElement:0}),fx=Vn(hx),px=ie({},Cs,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),mx=Vn(px),vx=ie({},Cs,{data:0}),Bf=Vn(vx),gx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_x={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(i){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(i):(i=xx[i])?!!r[i]:!1}function tu(){return yx}var Ex=ie({},No,{key:function(i){if(i.key){var r=gx[i.key]||i.key;if(r!=="Unidentified")return r}return i.type==="keypress"?(i=Qa(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?_x[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tu,charCode:function(i){return i.type==="keypress"?Qa(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Qa(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),Sx=Vn(Ex),Mx=ie({},el,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hf=Vn(Mx),wx=ie({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tu}),Tx=Vn(wx),Ax=ie({},Cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cx=Vn(Ax),Rx=ie({},el,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),bx=Vn(Rx),Px=[9,13,27,32],nu=d&&"CompositionEvent"in window,Fo=null;d&&"documentMode"in document&&(Fo=document.documentMode);var Lx=d&&"TextEvent"in window&&!Fo,Vf=d&&(!nu||Fo&&8<Fo&&11>=Fo),Gf=" ",Wf=!1;function Xf(i,r){switch(i){case"keyup":return Px.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jf(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Rs=!1;function Ix(i,r){switch(i){case"compositionend":return jf(r);case"keypress":return r.which!==32?null:(Wf=!0,Gf);case"textInput":return i=r.data,i===Gf&&Wf?null:i;default:return null}}function Dx(i,r){if(Rs)return i==="compositionend"||!nu&&Xf(i,r)?(i=Ff(),Ka=Zc=fr=null,Rs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Vf&&r.locale!=="ko"?null:r.data;default:return null}}var Ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yf(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r==="input"?!!Ux[i.type]:r==="textarea"}function qf(i,r,o,c){ue(c),r=sl(r,"onChange"),0<r.length&&(o=new Kc("onChange","change",null,o,c),i.push({event:o,listeners:r}))}var ko=null,zo=null;function Nx(i){hp(i,0)}function tl(i){var r=Ds(i);if(pt(r))return i}function Ox(i,r){if(i==="change")return r}var $f=!1;if(d){var iu;if(d){var ru="oninput"in document;if(!ru){var Zf=document.createElement("div");Zf.setAttribute("oninput","return;"),ru=typeof Zf.oninput=="function"}iu=ru}else iu=!1;$f=iu&&(!document.documentMode||9<document.documentMode)}function Kf(){ko&&(ko.detachEvent("onpropertychange",Qf),zo=ko=null)}function Qf(i){if(i.propertyName==="value"&&tl(zo)){var r=[];qf(r,zo,i,H(i)),Kn(Nx,r)}}function Fx(i,r,o){i==="focusin"?(Kf(),ko=r,zo=o,ko.attachEvent("onpropertychange",Qf)):i==="focusout"&&Kf()}function kx(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return tl(zo)}function zx(i,r){if(i==="click")return tl(r)}function Bx(i,r){if(i==="input"||i==="change")return tl(r)}function Hx(i,r){return i===r&&(i!==0||1/i===1/r)||i!==i&&r!==r}var di=typeof Object.is=="function"?Object.is:Hx;function Bo(i,r){if(di(i,r))return!0;if(typeof i!="object"||i===null||typeof r!="object"||r===null)return!1;var o=Object.keys(i),c=Object.keys(r);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!p.call(r,h)||!di(i[h],r[h]))return!1}return!0}function Jf(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function ep(i,r){var o=Jf(i);i=0;for(var c;o;){if(o.nodeType===3){if(c=i+o.textContent.length,i<=r&&c>=r)return{node:o,offset:r-i};i=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Jf(o)}}function tp(i,r){return i&&r?i===r?!0:i&&i.nodeType===3?!1:r&&r.nodeType===3?tp(i,r.parentNode):"contains"in i?i.contains(r):i.compareDocumentPosition?!!(i.compareDocumentPosition(r)&16):!1:!1}function np(){for(var i=window,r=U();r instanceof i.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)i=r.contentWindow;else break;r=U(i.document)}return r}function su(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r&&(r==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||r==="textarea"||i.contentEditable==="true")}function Vx(i){var r=np(),o=i.focusedElem,c=i.selectionRange;if(r!==o&&o&&o.ownerDocument&&tp(o.ownerDocument.documentElement,o)){if(c!==null&&su(o)){if(r=c.start,i=c.end,i===void 0&&(i=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(i,o.value.length);else if(i=(r=o.ownerDocument||document)&&r.defaultView||window,i.getSelection){i=i.getSelection();var h=o.textContent.length,m=Math.min(c.start,h);c=c.end===void 0?m:Math.min(c.end,h),!i.extend&&m>c&&(h=c,c=m,m=h),h=ep(o,m);var S=ep(o,c);h&&S&&(i.rangeCount!==1||i.anchorNode!==h.node||i.anchorOffset!==h.offset||i.focusNode!==S.node||i.focusOffset!==S.offset)&&(r=r.createRange(),r.setStart(h.node,h.offset),i.removeAllRanges(),m>c?(i.addRange(r),i.extend(S.node,S.offset)):(r.setEnd(S.node,S.offset),i.addRange(r)))}}for(r=[],i=o;i=i.parentNode;)i.nodeType===1&&r.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)i=r[o],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var Gx=d&&"documentMode"in document&&11>=document.documentMode,bs=null,ou=null,Ho=null,au=!1;function ip(i,r,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;au||bs==null||bs!==U(c)||(c=bs,"selectionStart"in c&&su(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ho&&Bo(Ho,c)||(Ho=c,c=sl(ou,"onSelect"),0<c.length&&(r=new Kc("onSelect","select",null,r,o),i.push({event:r,listeners:c}),r.target=bs)))}function nl(i,r){var o={};return o[i.toLowerCase()]=r.toLowerCase(),o["Webkit"+i]="webkit"+r,o["Moz"+i]="moz"+r,o}var Ps={animationend:nl("Animation","AnimationEnd"),animationiteration:nl("Animation","AnimationIteration"),animationstart:nl("Animation","AnimationStart"),transitionend:nl("Transition","TransitionEnd")},lu={},rp={};d&&(rp=document.createElement("div").style,"AnimationEvent"in window||(delete Ps.animationend.animation,delete Ps.animationiteration.animation,delete Ps.animationstart.animation),"TransitionEvent"in window||delete Ps.transitionend.transition);function il(i){if(lu[i])return lu[i];if(!Ps[i])return i;var r=Ps[i],o;for(o in r)if(r.hasOwnProperty(o)&&o in rp)return lu[i]=r[o];return i}var sp=il("animationend"),op=il("animationiteration"),ap=il("animationstart"),lp=il("transitionend"),cp=new Map,up="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(i,r){cp.set(i,r),l(r,[i])}for(var cu=0;cu<up.length;cu++){var uu=up[cu],Wx=uu.toLowerCase(),Xx=uu[0].toUpperCase()+uu.slice(1);pr(Wx,"on"+Xx)}pr(sp,"onAnimationEnd"),pr(op,"onAnimationIteration"),pr(ap,"onAnimationStart"),pr("dblclick","onDoubleClick"),pr("focusin","onFocus"),pr("focusout","onBlur"),pr(lp,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jx=new Set("cancel close invalid load scroll toggle".split(" ").concat(Vo));function dp(i,r,o){var c=i.type||"unknown-event";i.currentTarget=o,Va(c,r,void 0,i),i.currentTarget=null}function hp(i,r){r=(r&4)!==0;for(var o=0;o<i.length;o++){var c=i[o],h=c.event;c=c.listeners;e:{var m=void 0;if(r)for(var S=c.length-1;0<=S;S--){var L=c[S],k=L.instance,Q=L.currentTarget;if(L=L.listener,k!==m&&h.isPropagationStopped())break e;dp(h,L,Q),m=k}else for(S=0;S<c.length;S++){if(L=c[S],k=L.instance,Q=L.currentTarget,L=L.listener,k!==m&&h.isPropagationStopped())break e;dp(h,L,Q),m=k}}}if(Bi)throw i=ws,Bi=!1,ws=null,i}function Ht(i,r){var o=r[_u];o===void 0&&(o=r[_u]=new Set);var c=i+"__bubble";o.has(c)||(fp(r,i,2,!1),o.add(c))}function du(i,r,o){var c=0;r&&(c|=4),fp(o,i,c,r)}var rl="_reactListening"+Math.random().toString(36).slice(2);function Go(i){if(!i[rl]){i[rl]=!0,s.forEach(function(o){o!=="selectionchange"&&(jx.has(o)||du(o,!1,i),du(o,!0,i))});var r=i.nodeType===9?i:i.ownerDocument;r===null||r[rl]||(r[rl]=!0,du("selectionchange",!1,r))}}function fp(i,r,o,c){switch(Of(r)){case 1:var h=ox;break;case 4:h=ax;break;default:h=qc}o=h.bind(null,r,o,i),h=void 0,!Ms||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(h=!0),c?h!==void 0?i.addEventListener(r,o,{capture:!0,passive:h}):i.addEventListener(r,o,!0):h!==void 0?i.addEventListener(r,o,{passive:h}):i.addEventListener(r,o,!1)}function hu(i,r,o,c,h){var m=c;if((r&1)===0&&(r&2)===0&&c!==null)e:for(;;){if(c===null)return;var S=c.tag;if(S===3||S===4){var L=c.stateNode.containerInfo;if(L===h||L.nodeType===8&&L.parentNode===h)break;if(S===4)for(S=c.return;S!==null;){var k=S.tag;if((k===3||k===4)&&(k=S.stateNode.containerInfo,k===h||k.nodeType===8&&k.parentNode===h))return;S=S.return}for(;L!==null;){if(S=Zr(L),S===null)return;if(k=S.tag,k===5||k===6){c=m=S;continue e}L=L.parentNode}}c=c.return}Kn(function(){var Q=m,ve=H(o),_e=[];e:{var me=cp.get(i);if(me!==void 0){var Ue=Kc,He=i;switch(i){case"keypress":if(Qa(o)===0)break e;case"keydown":case"keyup":Ue=Sx;break;case"focusin":He="focus",Ue=eu;break;case"focusout":He="blur",Ue=eu;break;case"beforeblur":case"afterblur":Ue=eu;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ue=zf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ue=ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ue=Tx;break;case sp:case op:case ap:Ue=fx;break;case lp:Ue=Cx;break;case"scroll":Ue=lx;break;case"wheel":Ue=bx;break;case"copy":case"cut":case"paste":Ue=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ue=Hf}var Ge=(r&4)!==0,qt=!Ge&&i==="scroll",Y=Ge?me!==null?me+"Capture":null:me;Ge=[];for(var W=Q,$;W!==null;){$=W;var Me=$.stateNode;if($.tag===5&&Me!==null&&($=Me,Y!==null&&(Me=vn(W,Y),Me!=null&&Ge.push(Wo(W,Me,$)))),qt)break;W=W.return}0<Ge.length&&(me=new Ue(me,He,null,o,ve),_e.push({event:me,listeners:Ge}))}}if((r&7)===0){e:{if(me=i==="mouseover"||i==="pointerover",Ue=i==="mouseout"||i==="pointerout",me&&o!==lt&&(He=o.relatedTarget||o.fromElement)&&(Zr(He)||He[Vi]))break e;if((Ue||me)&&(me=ve.window===ve?ve:(me=ve.ownerDocument)?me.defaultView||me.parentWindow:window,Ue?(He=o.relatedTarget||o.toElement,Ue=Q,He=He?Zr(He):null,He!==null&&(qt=Hi(He),He!==qt||He.tag!==5&&He.tag!==6)&&(He=null)):(Ue=null,He=Q),Ue!==He)){if(Ge=zf,Me="onMouseLeave",Y="onMouseEnter",W="mouse",(i==="pointerout"||i==="pointerover")&&(Ge=Hf,Me="onPointerLeave",Y="onPointerEnter",W="pointer"),qt=Ue==null?me:Ds(Ue),$=He==null?me:Ds(He),me=new Ge(Me,W+"leave",Ue,o,ve),me.target=qt,me.relatedTarget=$,Me=null,Zr(ve)===Q&&(Ge=new Ge(Y,W+"enter",He,o,ve),Ge.target=$,Ge.relatedTarget=qt,Me=Ge),qt=Me,Ue&&He)t:{for(Ge=Ue,Y=He,W=0,$=Ge;$;$=Ls($))W++;for($=0,Me=Y;Me;Me=Ls(Me))$++;for(;0<W-$;)Ge=Ls(Ge),W--;for(;0<$-W;)Y=Ls(Y),$--;for(;W--;){if(Ge===Y||Y!==null&&Ge===Y.alternate)break t;Ge=Ls(Ge),Y=Ls(Y)}Ge=null}else Ge=null;Ue!==null&&pp(_e,me,Ue,Ge,!1),He!==null&&qt!==null&&pp(_e,qt,He,Ge,!0)}}e:{if(me=Q?Ds(Q):window,Ue=me.nodeName&&me.nodeName.toLowerCase(),Ue==="select"||Ue==="input"&&me.type==="file")var Xe=Ox;else if(Yf(me))if($f)Xe=Bx;else{Xe=kx;var Je=Fx}else(Ue=me.nodeName)&&Ue.toLowerCase()==="input"&&(me.type==="checkbox"||me.type==="radio")&&(Xe=zx);if(Xe&&(Xe=Xe(i,Q))){qf(_e,Xe,o,ve);break e}Je&&Je(i,me,Q),i==="focusout"&&(Je=me._wrapperState)&&Je.controlled&&me.type==="number"&&Ne(me,"number",me.value)}switch(Je=Q?Ds(Q):window,i){case"focusin":(Yf(Je)||Je.contentEditable==="true")&&(bs=Je,ou=Q,Ho=null);break;case"focusout":Ho=ou=bs=null;break;case"mousedown":au=!0;break;case"contextmenu":case"mouseup":case"dragend":au=!1,ip(_e,o,ve);break;case"selectionchange":if(Gx)break;case"keydown":case"keyup":ip(_e,o,ve)}var et;if(nu)e:{switch(i){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else Rs?Xf(i,o)&&(st="onCompositionEnd"):i==="keydown"&&o.keyCode===229&&(st="onCompositionStart");st&&(Vf&&o.locale!=="ko"&&(Rs||st!=="onCompositionStart"?st==="onCompositionEnd"&&Rs&&(et=Ff()):(fr=ve,Zc="value"in fr?fr.value:fr.textContent,Rs=!0)),Je=sl(Q,st),0<Je.length&&(st=new Bf(st,i,null,o,ve),_e.push({event:st,listeners:Je}),et?st.data=et:(et=jf(o),et!==null&&(st.data=et)))),(et=Lx?Ix(i,o):Dx(i,o))&&(Q=sl(Q,"onBeforeInput"),0<Q.length&&(ve=new Bf("onBeforeInput","beforeinput",null,o,ve),_e.push({event:ve,listeners:Q}),ve.data=et))}hp(_e,r)})}function Wo(i,r,o){return{instance:i,listener:r,currentTarget:o}}function sl(i,r){for(var o=r+"Capture",c=[];i!==null;){var h=i,m=h.stateNode;h.tag===5&&m!==null&&(h=m,m=vn(i,o),m!=null&&c.unshift(Wo(i,m,h)),m=vn(i,r),m!=null&&c.push(Wo(i,m,h))),i=i.return}return c}function Ls(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function pp(i,r,o,c,h){for(var m=r._reactName,S=[];o!==null&&o!==c;){var L=o,k=L.alternate,Q=L.stateNode;if(k!==null&&k===c)break;L.tag===5&&Q!==null&&(L=Q,h?(k=vn(o,m),k!=null&&S.unshift(Wo(o,k,L))):h||(k=vn(o,m),k!=null&&S.push(Wo(o,k,L)))),o=o.return}S.length!==0&&i.push({event:r,listeners:S})}var Yx=/\r\n?/g,qx=/\u0000|\uFFFD/g;function mp(i){return(typeof i=="string"?i:""+i).replace(Yx,`
`).replace(qx,"")}function ol(i,r,o){if(r=mp(r),mp(i)!==r&&o)throw Error(t(425))}function al(){}var fu=null,pu=null;function mu(i,r){return i==="textarea"||i==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var vu=typeof setTimeout=="function"?setTimeout:void 0,$x=typeof clearTimeout=="function"?clearTimeout:void 0,vp=typeof Promise=="function"?Promise:void 0,Zx=typeof queueMicrotask=="function"?queueMicrotask:typeof vp<"u"?function(i){return vp.resolve(null).then(i).catch(Kx)}:vu;function Kx(i){setTimeout(function(){throw i})}function gu(i,r){var o=r,c=0;do{var h=o.nextSibling;if(i.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){i.removeChild(h),Uo(r);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);Uo(r)}function mr(i){for(;i!=null;i=i.nextSibling){var r=i.nodeType;if(r===1||r===3)break;if(r===8){if(r=i.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return i}function gp(i){i=i.previousSibling;for(var r=0;i;){if(i.nodeType===8){var o=i.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return i;r--}else o==="/$"&&r++}i=i.previousSibling}return null}var Is=Math.random().toString(36).slice(2),Ai="__reactFiber$"+Is,Xo="__reactProps$"+Is,Vi="__reactContainer$"+Is,_u="__reactEvents$"+Is,Qx="__reactListeners$"+Is,Jx="__reactHandles$"+Is;function Zr(i){var r=i[Ai];if(r)return r;for(var o=i.parentNode;o;){if(r=o[Vi]||o[Ai]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(i=gp(i);i!==null;){if(o=i[Ai])return o;i=gp(i)}return r}i=o,o=i.parentNode}return null}function jo(i){return i=i[Ai]||i[Vi],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Ds(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function ll(i){return i[Xo]||null}var xu=[],Us=-1;function vr(i){return{current:i}}function Vt(i){0>Us||(i.current=xu[Us],xu[Us]=null,Us--)}function kt(i,r){Us++,xu[Us]=i.current,i.current=r}var gr={},xn=vr(gr),Dn=vr(!1),Kr=gr;function Ns(i,r){var o=i.type.contextTypes;if(!o)return gr;var c=i.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===r)return c.__reactInternalMemoizedMaskedChildContext;var h={},m;for(m in o)h[m]=r[m];return c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=r,i.__reactInternalMemoizedMaskedChildContext=h),h}function Un(i){return i=i.childContextTypes,i!=null}function cl(){Vt(Dn),Vt(xn)}function _p(i,r,o){if(xn.current!==gr)throw Error(t(168));kt(xn,r),kt(Dn,o)}function xp(i,r,o){var c=i.stateNode;if(r=r.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in r))throw Error(t(108,de(i)||"Unknown",h));return ie({},o,c)}function ul(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||gr,Kr=xn.current,kt(xn,i),kt(Dn,Dn.current),!0}function yp(i,r,o){var c=i.stateNode;if(!c)throw Error(t(169));o?(i=xp(i,r,Kr),c.__reactInternalMemoizedMergedChildContext=i,Vt(Dn),Vt(xn),kt(xn,i)):Vt(Dn),kt(Dn,o)}var Gi=null,dl=!1,yu=!1;function Ep(i){Gi===null?Gi=[i]:Gi.push(i)}function ey(i){dl=!0,Ep(i)}function _r(){if(!yu&&Gi!==null){yu=!0;var i=0,r=ft;try{var o=Gi;for(ft=1;i<o.length;i++){var c=o[i];do c=c(!0);while(c!==null)}Gi=null,dl=!1}catch(h){throw Gi!==null&&(Gi=Gi.slice(i+1)),w(Re,_r),h}finally{ft=r,yu=!1}}return null}var Os=[],Fs=0,hl=null,fl=0,Qn=[],Jn=0,Qr=null,Wi=1,Xi="";function Jr(i,r){Os[Fs++]=fl,Os[Fs++]=hl,hl=i,fl=r}function Sp(i,r,o){Qn[Jn++]=Wi,Qn[Jn++]=Xi,Qn[Jn++]=Qr,Qr=i;var c=Wi;i=Xi;var h=32-_t(c)-1;c&=~(1<<h),o+=1;var m=32-_t(r)+h;if(30<m){var S=h-h%5;m=(c&(1<<S)-1).toString(32),c>>=S,h-=S,Wi=1<<32-_t(r)+h|o<<h|c,Xi=m+i}else Wi=1<<m|o<<h|c,Xi=i}function Eu(i){i.return!==null&&(Jr(i,1),Sp(i,1,0))}function Su(i){for(;i===hl;)hl=Os[--Fs],Os[Fs]=null,fl=Os[--Fs],Os[Fs]=null;for(;i===Qr;)Qr=Qn[--Jn],Qn[Jn]=null,Xi=Qn[--Jn],Qn[Jn]=null,Wi=Qn[--Jn],Qn[Jn]=null}var Gn=null,Wn=null,Gt=!1,hi=null;function Mp(i,r){var o=ii(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=i,r=i.deletions,r===null?(i.deletions=[o],i.flags|=16):r.push(o)}function wp(i,r){switch(i.tag){case 5:var o=i.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(i.stateNode=r,Gn=i,Wn=mr(r.firstChild),!0):!1;case 6:return r=i.pendingProps===""||r.nodeType!==3?null:r,r!==null?(i.stateNode=r,Gn=i,Wn=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=Qr!==null?{id:Wi,overflow:Xi}:null,i.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=ii(18,null,null,0),o.stateNode=r,o.return=i,i.child=o,Gn=i,Wn=null,!0):!1;default:return!1}}function Mu(i){return(i.mode&1)!==0&&(i.flags&128)===0}function wu(i){if(Gt){var r=Wn;if(r){var o=r;if(!wp(i,r)){if(Mu(i))throw Error(t(418));r=mr(o.nextSibling);var c=Gn;r&&wp(i,r)?Mp(c,o):(i.flags=i.flags&-4097|2,Gt=!1,Gn=i)}}else{if(Mu(i))throw Error(t(418));i.flags=i.flags&-4097|2,Gt=!1,Gn=i}}}function Tp(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Gn=i}function pl(i){if(i!==Gn)return!1;if(!Gt)return Tp(i),Gt=!0,!1;var r;if((r=i.tag!==3)&&!(r=i.tag!==5)&&(r=i.type,r=r!=="head"&&r!=="body"&&!mu(i.type,i.memoizedProps)),r&&(r=Wn)){if(Mu(i))throw Ap(),Error(t(418));for(;r;)Mp(i,r),r=mr(r.nextSibling)}if(Tp(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,r=0;i;){if(i.nodeType===8){var o=i.data;if(o==="/$"){if(r===0){Wn=mr(i.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}i=i.nextSibling}Wn=null}}else Wn=Gn?mr(i.stateNode.nextSibling):null;return!0}function Ap(){for(var i=Wn;i;)i=mr(i.nextSibling)}function ks(){Wn=Gn=null,Gt=!1}function Tu(i){hi===null?hi=[i]:hi.push(i)}var ty=R.ReactCurrentBatchConfig;function Yo(i,r,o){if(i=o.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,i));var h=c,m=""+i;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===m?r.ref:(r=function(S){var L=h.refs;S===null?delete L[m]:L[m]=S},r._stringRef=m,r)}if(typeof i!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,i))}return i}function ml(i,r){throw i=Object.prototype.toString.call(r),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":i))}function Cp(i){var r=i._init;return r(i._payload)}function Rp(i){function r(Y,W){if(i){var $=Y.deletions;$===null?(Y.deletions=[W],Y.flags|=16):$.push(W)}}function o(Y,W){if(!i)return null;for(;W!==null;)r(Y,W),W=W.sibling;return null}function c(Y,W){for(Y=new Map;W!==null;)W.key!==null?Y.set(W.key,W):Y.set(W.index,W),W=W.sibling;return Y}function h(Y,W){return Y=Ar(Y,W),Y.index=0,Y.sibling=null,Y}function m(Y,W,$){return Y.index=$,i?($=Y.alternate,$!==null?($=$.index,$<W?(Y.flags|=2,W):$):(Y.flags|=2,W)):(Y.flags|=1048576,W)}function S(Y){return i&&Y.alternate===null&&(Y.flags|=2),Y}function L(Y,W,$,Me){return W===null||W.tag!==6?(W=vd($,Y.mode,Me),W.return=Y,W):(W=h(W,$),W.return=Y,W)}function k(Y,W,$,Me){var Xe=$.type;return Xe===V?ve(Y,W,$.props.children,Me,$.key):W!==null&&(W.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===se&&Cp(Xe)===W.type)?(Me=h(W,$.props),Me.ref=Yo(Y,W,$),Me.return=Y,Me):(Me=zl($.type,$.key,$.props,null,Y.mode,Me),Me.ref=Yo(Y,W,$),Me.return=Y,Me)}function Q(Y,W,$,Me){return W===null||W.tag!==4||W.stateNode.containerInfo!==$.containerInfo||W.stateNode.implementation!==$.implementation?(W=gd($,Y.mode,Me),W.return=Y,W):(W=h(W,$.children||[]),W.return=Y,W)}function ve(Y,W,$,Me,Xe){return W===null||W.tag!==7?(W=as($,Y.mode,Me,Xe),W.return=Y,W):(W=h(W,$),W.return=Y,W)}function _e(Y,W,$){if(typeof W=="string"&&W!==""||typeof W=="number")return W=vd(""+W,Y.mode,$),W.return=Y,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case B:return $=zl(W.type,W.key,W.props,null,Y.mode,$),$.ref=Yo(Y,null,W),$.return=Y,$;case F:return W=gd(W,Y.mode,$),W.return=Y,W;case se:var Me=W._init;return _e(Y,Me(W._payload),$)}if(at(W)||ae(W))return W=as(W,Y.mode,$,null),W.return=Y,W;ml(Y,W)}return null}function me(Y,W,$,Me){var Xe=W!==null?W.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return Xe!==null?null:L(Y,W,""+$,Me);if(typeof $=="object"&&$!==null){switch($.$$typeof){case B:return $.key===Xe?k(Y,W,$,Me):null;case F:return $.key===Xe?Q(Y,W,$,Me):null;case se:return Xe=$._init,me(Y,W,Xe($._payload),Me)}if(at($)||ae($))return Xe!==null?null:ve(Y,W,$,Me,null);ml(Y,$)}return null}function Ue(Y,W,$,Me,Xe){if(typeof Me=="string"&&Me!==""||typeof Me=="number")return Y=Y.get($)||null,L(W,Y,""+Me,Xe);if(typeof Me=="object"&&Me!==null){switch(Me.$$typeof){case B:return Y=Y.get(Me.key===null?$:Me.key)||null,k(W,Y,Me,Xe);case F:return Y=Y.get(Me.key===null?$:Me.key)||null,Q(W,Y,Me,Xe);case se:var Je=Me._init;return Ue(Y,W,$,Je(Me._payload),Xe)}if(at(Me)||ae(Me))return Y=Y.get($)||null,ve(W,Y,Me,Xe,null);ml(W,Me)}return null}function He(Y,W,$,Me){for(var Xe=null,Je=null,et=W,st=W=0,ln=null;et!==null&&st<$.length;st++){et.index>st?(ln=et,et=null):ln=et.sibling;var Et=me(Y,et,$[st],Me);if(Et===null){et===null&&(et=ln);break}i&&et&&Et.alternate===null&&r(Y,et),W=m(Et,W,st),Je===null?Xe=Et:Je.sibling=Et,Je=Et,et=ln}if(st===$.length)return o(Y,et),Gt&&Jr(Y,st),Xe;if(et===null){for(;st<$.length;st++)et=_e(Y,$[st],Me),et!==null&&(W=m(et,W,st),Je===null?Xe=et:Je.sibling=et,Je=et);return Gt&&Jr(Y,st),Xe}for(et=c(Y,et);st<$.length;st++)ln=Ue(et,Y,st,$[st],Me),ln!==null&&(i&&ln.alternate!==null&&et.delete(ln.key===null?st:ln.key),W=m(ln,W,st),Je===null?Xe=ln:Je.sibling=ln,Je=ln);return i&&et.forEach(function(Cr){return r(Y,Cr)}),Gt&&Jr(Y,st),Xe}function Ge(Y,W,$,Me){var Xe=ae($);if(typeof Xe!="function")throw Error(t(150));if($=Xe.call($),$==null)throw Error(t(151));for(var Je=Xe=null,et=W,st=W=0,ln=null,Et=$.next();et!==null&&!Et.done;st++,Et=$.next()){et.index>st?(ln=et,et=null):ln=et.sibling;var Cr=me(Y,et,Et.value,Me);if(Cr===null){et===null&&(et=ln);break}i&&et&&Cr.alternate===null&&r(Y,et),W=m(Cr,W,st),Je===null?Xe=Cr:Je.sibling=Cr,Je=Cr,et=ln}if(Et.done)return o(Y,et),Gt&&Jr(Y,st),Xe;if(et===null){for(;!Et.done;st++,Et=$.next())Et=_e(Y,Et.value,Me),Et!==null&&(W=m(Et,W,st),Je===null?Xe=Et:Je.sibling=Et,Je=Et);return Gt&&Jr(Y,st),Xe}for(et=c(Y,et);!Et.done;st++,Et=$.next())Et=Ue(et,Y,st,Et.value,Me),Et!==null&&(i&&Et.alternate!==null&&et.delete(Et.key===null?st:Et.key),W=m(Et,W,st),Je===null?Xe=Et:Je.sibling=Et,Je=Et);return i&&et.forEach(function(Uy){return r(Y,Uy)}),Gt&&Jr(Y,st),Xe}function qt(Y,W,$,Me){if(typeof $=="object"&&$!==null&&$.type===V&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case B:e:{for(var Xe=$.key,Je=W;Je!==null;){if(Je.key===Xe){if(Xe=$.type,Xe===V){if(Je.tag===7){o(Y,Je.sibling),W=h(Je,$.props.children),W.return=Y,Y=W;break e}}else if(Je.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===se&&Cp(Xe)===Je.type){o(Y,Je.sibling),W=h(Je,$.props),W.ref=Yo(Y,Je,$),W.return=Y,Y=W;break e}o(Y,Je);break}else r(Y,Je);Je=Je.sibling}$.type===V?(W=as($.props.children,Y.mode,Me,$.key),W.return=Y,Y=W):(Me=zl($.type,$.key,$.props,null,Y.mode,Me),Me.ref=Yo(Y,W,$),Me.return=Y,Y=Me)}return S(Y);case F:e:{for(Je=$.key;W!==null;){if(W.key===Je)if(W.tag===4&&W.stateNode.containerInfo===$.containerInfo&&W.stateNode.implementation===$.implementation){o(Y,W.sibling),W=h(W,$.children||[]),W.return=Y,Y=W;break e}else{o(Y,W);break}else r(Y,W);W=W.sibling}W=gd($,Y.mode,Me),W.return=Y,Y=W}return S(Y);case se:return Je=$._init,qt(Y,W,Je($._payload),Me)}if(at($))return He(Y,W,$,Me);if(ae($))return Ge(Y,W,$,Me);ml(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,W!==null&&W.tag===6?(o(Y,W.sibling),W=h(W,$),W.return=Y,Y=W):(o(Y,W),W=vd($,Y.mode,Me),W.return=Y,Y=W),S(Y)):o(Y,W)}return qt}var zs=Rp(!0),bp=Rp(!1),vl=vr(null),gl=null,Bs=null,Au=null;function Cu(){Au=Bs=gl=null}function Ru(i){var r=vl.current;Vt(vl),i._currentValue=r}function bu(i,r,o){for(;i!==null;){var c=i.alternate;if((i.childLanes&r)!==r?(i.childLanes|=r,c!==null&&(c.childLanes|=r)):c!==null&&(c.childLanes&r)!==r&&(c.childLanes|=r),i===o)break;i=i.return}}function Hs(i,r){gl=i,Au=Bs=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&r)!==0&&(Nn=!0),i.firstContext=null)}function ei(i){var r=i._currentValue;if(Au!==i)if(i={context:i,memoizedValue:r,next:null},Bs===null){if(gl===null)throw Error(t(308));Bs=i,gl.dependencies={lanes:0,firstContext:i}}else Bs=Bs.next=i;return r}var es=null;function Pu(i){es===null?es=[i]:es.push(i)}function Pp(i,r,o,c){var h=r.interleaved;return h===null?(o.next=o,Pu(r)):(o.next=h.next,h.next=o),r.interleaved=o,ji(i,c)}function ji(i,r){i.lanes|=r;var o=i.alternate;for(o!==null&&(o.lanes|=r),o=i,i=i.return;i!==null;)i.childLanes|=r,o=i.alternate,o!==null&&(o.childLanes|=r),o=i,i=i.return;return o.tag===3?o.stateNode:null}var xr=!1;function Lu(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lp(i,r){i=i.updateQueue,r.updateQueue===i&&(r.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Yi(i,r){return{eventTime:i,lane:r,tag:0,payload:null,callback:null,next:null}}function yr(i,r,o){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(xt&2)!==0){var h=c.pending;return h===null?r.next=r:(r.next=h.next,h.next=r),c.pending=r,ji(i,o)}return h=c.interleaved,h===null?(r.next=r,Pu(c)):(r.next=h.next,h.next=r),c.interleaved=r,ji(i,o)}function _l(i,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var c=r.lanes;c&=i.pendingLanes,o|=c,r.lanes=o,$r(i,o)}}function Ip(i,r){var o=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var S={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?h=m=S:m=m.next=S,o=o.next}while(o!==null);m===null?h=m=r:m=m.next=r}else h=m=r;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:c.shared,effects:c.effects},i.updateQueue=o;return}i=o.lastBaseUpdate,i===null?o.firstBaseUpdate=r:i.next=r,o.lastBaseUpdate=r}function xl(i,r,o,c){var h=i.updateQueue;xr=!1;var m=h.firstBaseUpdate,S=h.lastBaseUpdate,L=h.shared.pending;if(L!==null){h.shared.pending=null;var k=L,Q=k.next;k.next=null,S===null?m=Q:S.next=Q,S=k;var ve=i.alternate;ve!==null&&(ve=ve.updateQueue,L=ve.lastBaseUpdate,L!==S&&(L===null?ve.firstBaseUpdate=Q:L.next=Q,ve.lastBaseUpdate=k))}if(m!==null){var _e=h.baseState;S=0,ve=Q=k=null,L=m;do{var me=L.lane,Ue=L.eventTime;if((c&me)===me){ve!==null&&(ve=ve.next={eventTime:Ue,lane:0,tag:L.tag,payload:L.payload,callback:L.callback,next:null});e:{var He=i,Ge=L;switch(me=r,Ue=o,Ge.tag){case 1:if(He=Ge.payload,typeof He=="function"){_e=He.call(Ue,_e,me);break e}_e=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ge.payload,me=typeof He=="function"?He.call(Ue,_e,me):He,me==null)break e;_e=ie({},_e,me);break e;case 2:xr=!0}}L.callback!==null&&L.lane!==0&&(i.flags|=64,me=h.effects,me===null?h.effects=[L]:me.push(L))}else Ue={eventTime:Ue,lane:me,tag:L.tag,payload:L.payload,callback:L.callback,next:null},ve===null?(Q=ve=Ue,k=_e):ve=ve.next=Ue,S|=me;if(L=L.next,L===null){if(L=h.shared.pending,L===null)break;me=L,L=me.next,me.next=null,h.lastBaseUpdate=me,h.shared.pending=null}}while(!0);if(ve===null&&(k=_e),h.baseState=k,h.firstBaseUpdate=Q,h.lastBaseUpdate=ve,r=h.shared.interleaved,r!==null){h=r;do S|=h.lane,h=h.next;while(h!==r)}else m===null&&(h.shared.lanes=0);is|=S,i.lanes=S,i.memoizedState=_e}}function Dp(i,r,o){if(i=r.effects,r.effects=null,i!==null)for(r=0;r<i.length;r++){var c=i[r],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var qo={},Ci=vr(qo),$o=vr(qo),Zo=vr(qo);function ts(i){if(i===qo)throw Error(t(174));return i}function Iu(i,r){switch(kt(Zo,r),kt($o,i),kt(Ci,qo),i=r.nodeType,i){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:ge(null,"");break;default:i=i===8?r.parentNode:r,r=i.namespaceURI||null,i=i.tagName,r=ge(r,i)}Vt(Ci),kt(Ci,r)}function Vs(){Vt(Ci),Vt($o),Vt(Zo)}function Up(i){ts(Zo.current);var r=ts(Ci.current),o=ge(r,i.type);r!==o&&(kt($o,i),kt(Ci,o))}function Du(i){$o.current===i&&(Vt(Ci),Vt($o))}var Wt=vr(0);function yl(i){for(var r=i;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Uu=[];function Nu(){for(var i=0;i<Uu.length;i++)Uu[i]._workInProgressVersionPrimary=null;Uu.length=0}var El=R.ReactCurrentDispatcher,Ou=R.ReactCurrentBatchConfig,ns=0,Xt=null,tn=null,on=null,Sl=!1,Ko=!1,Qo=0,ny=0;function yn(){throw Error(t(321))}function Fu(i,r){if(r===null)return!1;for(var o=0;o<r.length&&o<i.length;o++)if(!di(i[o],r[o]))return!1;return!0}function ku(i,r,o,c,h,m){if(ns=m,Xt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,El.current=i===null||i.memoizedState===null?oy:ay,i=o(c,h),Ko){m=0;do{if(Ko=!1,Qo=0,25<=m)throw Error(t(301));m+=1,on=tn=null,r.updateQueue=null,El.current=ly,i=o(c,h)}while(Ko)}if(El.current=Tl,r=tn!==null&&tn.next!==null,ns=0,on=tn=Xt=null,Sl=!1,r)throw Error(t(300));return i}function zu(){var i=Qo!==0;return Qo=0,i}function Ri(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Xt.memoizedState=on=i:on=on.next=i,on}function ti(){if(tn===null){var i=Xt.alternate;i=i!==null?i.memoizedState:null}else i=tn.next;var r=on===null?Xt.memoizedState:on.next;if(r!==null)on=r,tn=i;else{if(i===null)throw Error(t(310));tn=i,i={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},on===null?Xt.memoizedState=on=i:on=on.next=i}return on}function Jo(i,r){return typeof r=="function"?r(i):r}function Bu(i){var r=ti(),o=r.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=i;var c=tn,h=c.baseQueue,m=o.pending;if(m!==null){if(h!==null){var S=h.next;h.next=m.next,m.next=S}c.baseQueue=h=m,o.pending=null}if(h!==null){m=h.next,c=c.baseState;var L=S=null,k=null,Q=m;do{var ve=Q.lane;if((ns&ve)===ve)k!==null&&(k=k.next={lane:0,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),c=Q.hasEagerState?Q.eagerState:i(c,Q.action);else{var _e={lane:ve,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null};k===null?(L=k=_e,S=c):k=k.next=_e,Xt.lanes|=ve,is|=ve}Q=Q.next}while(Q!==null&&Q!==m);k===null?S=c:k.next=L,di(c,r.memoizedState)||(Nn=!0),r.memoizedState=c,r.baseState=S,r.baseQueue=k,o.lastRenderedState=c}if(i=o.interleaved,i!==null){h=i;do m=h.lane,Xt.lanes|=m,is|=m,h=h.next;while(h!==i)}else h===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Hu(i){var r=ti(),o=r.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=i;var c=o.dispatch,h=o.pending,m=r.memoizedState;if(h!==null){o.pending=null;var S=h=h.next;do m=i(m,S.action),S=S.next;while(S!==h);di(m,r.memoizedState)||(Nn=!0),r.memoizedState=m,r.baseQueue===null&&(r.baseState=m),o.lastRenderedState=m}return[m,c]}function Np(){}function Op(i,r){var o=Xt,c=ti(),h=r(),m=!di(c.memoizedState,h);if(m&&(c.memoizedState=h,Nn=!0),c=c.queue,Vu(zp.bind(null,o,c,i),[i]),c.getSnapshot!==r||m||on!==null&&on.memoizedState.tag&1){if(o.flags|=2048,ea(9,kp.bind(null,o,c,h,r),void 0,null),an===null)throw Error(t(349));(ns&30)!==0||Fp(o,r,h)}return h}function Fp(i,r,o){i.flags|=16384,i={getSnapshot:r,value:o},r=Xt.updateQueue,r===null?(r={lastEffect:null,stores:null},Xt.updateQueue=r,r.stores=[i]):(o=r.stores,o===null?r.stores=[i]:o.push(i))}function kp(i,r,o,c){r.value=o,r.getSnapshot=c,Bp(r)&&Hp(i)}function zp(i,r,o){return o(function(){Bp(r)&&Hp(i)})}function Bp(i){var r=i.getSnapshot;i=i.value;try{var o=r();return!di(i,o)}catch{return!0}}function Hp(i){var r=ji(i,1);r!==null&&vi(r,i,1,-1)}function Vp(i){var r=Ri();return typeof i=="function"&&(i=i()),r.memoizedState=r.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jo,lastRenderedState:i},r.queue=i,i=i.dispatch=sy.bind(null,Xt,i),[r.memoizedState,i]}function ea(i,r,o,c){return i={tag:i,create:r,destroy:o,deps:c,next:null},r=Xt.updateQueue,r===null?(r={lastEffect:null,stores:null},Xt.updateQueue=r,r.lastEffect=i.next=i):(o=r.lastEffect,o===null?r.lastEffect=i.next=i:(c=o.next,o.next=i,i.next=c,r.lastEffect=i)),i}function Gp(){return ti().memoizedState}function Ml(i,r,o,c){var h=Ri();Xt.flags|=i,h.memoizedState=ea(1|r,o,void 0,c===void 0?null:c)}function wl(i,r,o,c){var h=ti();c=c===void 0?null:c;var m=void 0;if(tn!==null){var S=tn.memoizedState;if(m=S.destroy,c!==null&&Fu(c,S.deps)){h.memoizedState=ea(r,o,m,c);return}}Xt.flags|=i,h.memoizedState=ea(1|r,o,m,c)}function Wp(i,r){return Ml(8390656,8,i,r)}function Vu(i,r){return wl(2048,8,i,r)}function Xp(i,r){return wl(4,2,i,r)}function jp(i,r){return wl(4,4,i,r)}function Yp(i,r){if(typeof r=="function")return i=i(),r(i),function(){r(null)};if(r!=null)return i=i(),r.current=i,function(){r.current=null}}function qp(i,r,o){return o=o!=null?o.concat([i]):null,wl(4,4,Yp.bind(null,r,i),o)}function Gu(){}function $p(i,r){var o=ti();r=r===void 0?null:r;var c=o.memoizedState;return c!==null&&r!==null&&Fu(r,c[1])?c[0]:(o.memoizedState=[i,r],i)}function Zp(i,r){var o=ti();r=r===void 0?null:r;var c=o.memoizedState;return c!==null&&r!==null&&Fu(r,c[1])?c[0]:(i=i(),o.memoizedState=[i,r],i)}function Kp(i,r,o){return(ns&21)===0?(i.baseState&&(i.baseState=!1,Nn=!0),i.memoizedState=o):(di(o,r)||(o=An(),Xt.lanes|=o,is|=o,i.baseState=!0),r)}function iy(i,r){var o=ft;ft=o!==0&&4>o?o:4,i(!0);var c=Ou.transition;Ou.transition={};try{i(!1),r()}finally{ft=o,Ou.transition=c}}function Qp(){return ti().memoizedState}function ry(i,r,o){var c=wr(i);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Jp(i))em(r,o);else if(o=Pp(i,r,o,c),o!==null){var h=Rn();vi(o,i,c,h),tm(o,r,c)}}function sy(i,r,o){var c=wr(i),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Jp(i))em(r,h);else{var m=i.alternate;if(i.lanes===0&&(m===null||m.lanes===0)&&(m=r.lastRenderedReducer,m!==null))try{var S=r.lastRenderedState,L=m(S,o);if(h.hasEagerState=!0,h.eagerState=L,di(L,S)){var k=r.interleaved;k===null?(h.next=h,Pu(r)):(h.next=k.next,k.next=h),r.interleaved=h;return}}catch{}finally{}o=Pp(i,r,h,c),o!==null&&(h=Rn(),vi(o,i,c,h),tm(o,r,c))}}function Jp(i){var r=i.alternate;return i===Xt||r!==null&&r===Xt}function em(i,r){Ko=Sl=!0;var o=i.pending;o===null?r.next=r:(r.next=o.next,o.next=r),i.pending=r}function tm(i,r,o){if((o&4194240)!==0){var c=r.lanes;c&=i.pendingLanes,o|=c,r.lanes=o,$r(i,o)}}var Tl={readContext:ei,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},oy={readContext:ei,useCallback:function(i,r){return Ri().memoizedState=[i,r===void 0?null:r],i},useContext:ei,useEffect:Wp,useImperativeHandle:function(i,r,o){return o=o!=null?o.concat([i]):null,Ml(4194308,4,Yp.bind(null,r,i),o)},useLayoutEffect:function(i,r){return Ml(4194308,4,i,r)},useInsertionEffect:function(i,r){return Ml(4,2,i,r)},useMemo:function(i,r){var o=Ri();return r=r===void 0?null:r,i=i(),o.memoizedState=[i,r],i},useReducer:function(i,r,o){var c=Ri();return r=o!==void 0?o(r):r,c.memoizedState=c.baseState=r,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:r},c.queue=i,i=i.dispatch=ry.bind(null,Xt,i),[c.memoizedState,i]},useRef:function(i){var r=Ri();return i={current:i},r.memoizedState=i},useState:Vp,useDebugValue:Gu,useDeferredValue:function(i){return Ri().memoizedState=i},useTransition:function(){var i=Vp(!1),r=i[0];return i=iy.bind(null,i[1]),Ri().memoizedState=i,[r,i]},useMutableSource:function(){},useSyncExternalStore:function(i,r,o){var c=Xt,h=Ri();if(Gt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=r(),an===null)throw Error(t(349));(ns&30)!==0||Fp(c,r,o)}h.memoizedState=o;var m={value:o,getSnapshot:r};return h.queue=m,Wp(zp.bind(null,c,m,i),[i]),c.flags|=2048,ea(9,kp.bind(null,c,m,o,r),void 0,null),o},useId:function(){var i=Ri(),r=an.identifierPrefix;if(Gt){var o=Xi,c=Wi;o=(c&~(1<<32-_t(c)-1)).toString(32)+o,r=":"+r+"R"+o,o=Qo++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=ny++,r=":"+r+"r"+o.toString(32)+":";return i.memoizedState=r},unstable_isNewReconciler:!1},ay={readContext:ei,useCallback:$p,useContext:ei,useEffect:Vu,useImperativeHandle:qp,useInsertionEffect:Xp,useLayoutEffect:jp,useMemo:Zp,useReducer:Bu,useRef:Gp,useState:function(){return Bu(Jo)},useDebugValue:Gu,useDeferredValue:function(i){var r=ti();return Kp(r,tn.memoizedState,i)},useTransition:function(){var i=Bu(Jo)[0],r=ti().memoizedState;return[i,r]},useMutableSource:Np,useSyncExternalStore:Op,useId:Qp,unstable_isNewReconciler:!1},ly={readContext:ei,useCallback:$p,useContext:ei,useEffect:Vu,useImperativeHandle:qp,useInsertionEffect:Xp,useLayoutEffect:jp,useMemo:Zp,useReducer:Hu,useRef:Gp,useState:function(){return Hu(Jo)},useDebugValue:Gu,useDeferredValue:function(i){var r=ti();return tn===null?r.memoizedState=i:Kp(r,tn.memoizedState,i)},useTransition:function(){var i=Hu(Jo)[0],r=ti().memoizedState;return[i,r]},useMutableSource:Np,useSyncExternalStore:Op,useId:Qp,unstable_isNewReconciler:!1};function fi(i,r){if(i&&i.defaultProps){r=ie({},r),i=i.defaultProps;for(var o in i)r[o]===void 0&&(r[o]=i[o]);return r}return r}function Wu(i,r,o,c){r=i.memoizedState,o=o(c,r),o=o==null?r:ie({},r,o),i.memoizedState=o,i.lanes===0&&(i.updateQueue.baseState=o)}var Al={isMounted:function(i){return(i=i._reactInternals)?Hi(i)===i:!1},enqueueSetState:function(i,r,o){i=i._reactInternals;var c=Rn(),h=wr(i),m=Yi(c,h);m.payload=r,o!=null&&(m.callback=o),r=yr(i,m,h),r!==null&&(vi(r,i,h,c),_l(r,i,h))},enqueueReplaceState:function(i,r,o){i=i._reactInternals;var c=Rn(),h=wr(i),m=Yi(c,h);m.tag=1,m.payload=r,o!=null&&(m.callback=o),r=yr(i,m,h),r!==null&&(vi(r,i,h,c),_l(r,i,h))},enqueueForceUpdate:function(i,r){i=i._reactInternals;var o=Rn(),c=wr(i),h=Yi(o,c);h.tag=2,r!=null&&(h.callback=r),r=yr(i,h,c),r!==null&&(vi(r,i,c,o),_l(r,i,c))}};function nm(i,r,o,c,h,m,S){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,m,S):r.prototype&&r.prototype.isPureReactComponent?!Bo(o,c)||!Bo(h,m):!0}function im(i,r,o){var c=!1,h=gr,m=r.contextType;return typeof m=="object"&&m!==null?m=ei(m):(h=Un(r)?Kr:xn.current,c=r.contextTypes,m=(c=c!=null)?Ns(i,h):gr),r=new r(o,m),i.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Al,i.stateNode=r,r._reactInternals=i,c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=h,i.__reactInternalMemoizedMaskedChildContext=m),r}function rm(i,r,o,c){i=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,c),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,c),r.state!==i&&Al.enqueueReplaceState(r,r.state,null)}function Xu(i,r,o,c){var h=i.stateNode;h.props=o,h.state=i.memoizedState,h.refs={},Lu(i);var m=r.contextType;typeof m=="object"&&m!==null?h.context=ei(m):(m=Un(r)?Kr:xn.current,h.context=Ns(i,m)),h.state=i.memoizedState,m=r.getDerivedStateFromProps,typeof m=="function"&&(Wu(i,r,m,o),h.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(r=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),r!==h.state&&Al.enqueueReplaceState(h,h.state,null),xl(i,o,h,c),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308)}function Gs(i,r){try{var o="",c=r;do o+=Z(c),c=c.return;while(c);var h=o}catch(m){h=`
Error generating stack: `+m.message+`
`+m.stack}return{value:i,source:r,stack:h,digest:null}}function ju(i,r,o){return{value:i,source:null,stack:o??null,digest:r??null}}function Yu(i,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var cy=typeof WeakMap=="function"?WeakMap:Map;function sm(i,r,o){o=Yi(-1,o),o.tag=3,o.payload={element:null};var c=r.value;return o.callback=function(){Dl||(Dl=!0,ld=c),Yu(i,r)},o}function om(i,r,o){o=Yi(-1,o),o.tag=3;var c=i.type.getDerivedStateFromError;if(typeof c=="function"){var h=r.value;o.payload=function(){return c(h)},o.callback=function(){Yu(i,r)}}var m=i.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Yu(i,r),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var S=r.stack;this.componentDidCatch(r.value,{componentStack:S!==null?S:""})}),o}function am(i,r,o){var c=i.pingCache;if(c===null){c=i.pingCache=new cy;var h=new Set;c.set(r,h)}else h=c.get(r),h===void 0&&(h=new Set,c.set(r,h));h.has(o)||(h.add(o),i=My.bind(null,i,r,o),r.then(i,i))}function lm(i){do{var r;if((r=i.tag===13)&&(r=i.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return i;i=i.return}while(i!==null);return null}function cm(i,r,o,c,h){return(i.mode&1)===0?(i===r?i.flags|=65536:(i.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=Yi(-1,1),r.tag=2,yr(o,r,1))),o.lanes|=1),i):(i.flags|=65536,i.lanes=h,i)}var uy=R.ReactCurrentOwner,Nn=!1;function Cn(i,r,o,c){r.child=i===null?bp(r,null,o,c):zs(r,i.child,o,c)}function um(i,r,o,c,h){o=o.render;var m=r.ref;return Hs(r,h),c=ku(i,r,o,c,m,h),o=zu(),i!==null&&!Nn?(r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~h,qi(i,r,h)):(Gt&&o&&Eu(r),r.flags|=1,Cn(i,r,c,h),r.child)}function dm(i,r,o,c,h){if(i===null){var m=o.type;return typeof m=="function"&&!md(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=m,hm(i,r,m,c,h)):(i=zl(o.type,null,c,r,r.mode,h),i.ref=r.ref,i.return=r,r.child=i)}if(m=i.child,(i.lanes&h)===0){var S=m.memoizedProps;if(o=o.compare,o=o!==null?o:Bo,o(S,c)&&i.ref===r.ref)return qi(i,r,h)}return r.flags|=1,i=Ar(m,c),i.ref=r.ref,i.return=r,r.child=i}function hm(i,r,o,c,h){if(i!==null){var m=i.memoizedProps;if(Bo(m,c)&&i.ref===r.ref)if(Nn=!1,r.pendingProps=c=m,(i.lanes&h)!==0)(i.flags&131072)!==0&&(Nn=!0);else return r.lanes=i.lanes,qi(i,r,h)}return qu(i,r,o,c,h)}function fm(i,r,o){var c=r.pendingProps,h=c.children,m=i!==null?i.memoizedState:null;if(c.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(Xs,Xn),Xn|=o;else{if((o&1073741824)===0)return i=m!==null?m.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:i,cachePool:null,transitions:null},r.updateQueue=null,kt(Xs,Xn),Xn|=i,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:o,kt(Xs,Xn),Xn|=c}else m!==null?(c=m.baseLanes|o,r.memoizedState=null):c=o,kt(Xs,Xn),Xn|=c;return Cn(i,r,h,o),r.child}function pm(i,r){var o=r.ref;(i===null&&o!==null||i!==null&&i.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function qu(i,r,o,c,h){var m=Un(o)?Kr:xn.current;return m=Ns(r,m),Hs(r,h),o=ku(i,r,o,c,m,h),c=zu(),i!==null&&!Nn?(r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~h,qi(i,r,h)):(Gt&&c&&Eu(r),r.flags|=1,Cn(i,r,o,h),r.child)}function mm(i,r,o,c,h){if(Un(o)){var m=!0;ul(r)}else m=!1;if(Hs(r,h),r.stateNode===null)Rl(i,r),im(r,o,c),Xu(r,o,c,h),c=!0;else if(i===null){var S=r.stateNode,L=r.memoizedProps;S.props=L;var k=S.context,Q=o.contextType;typeof Q=="object"&&Q!==null?Q=ei(Q):(Q=Un(o)?Kr:xn.current,Q=Ns(r,Q));var ve=o.getDerivedStateFromProps,_e=typeof ve=="function"||typeof S.getSnapshotBeforeUpdate=="function";_e||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(L!==c||k!==Q)&&rm(r,S,c,Q),xr=!1;var me=r.memoizedState;S.state=me,xl(r,c,S,h),k=r.memoizedState,L!==c||me!==k||Dn.current||xr?(typeof ve=="function"&&(Wu(r,o,ve,c),k=r.memoizedState),(L=xr||nm(r,o,L,c,me,k,Q))?(_e||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount()),typeof S.componentDidMount=="function"&&(r.flags|=4194308)):(typeof S.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=c,r.memoizedState=k),S.props=c,S.state=k,S.context=Q,c=L):(typeof S.componentDidMount=="function"&&(r.flags|=4194308),c=!1)}else{S=r.stateNode,Lp(i,r),L=r.memoizedProps,Q=r.type===r.elementType?L:fi(r.type,L),S.props=Q,_e=r.pendingProps,me=S.context,k=o.contextType,typeof k=="object"&&k!==null?k=ei(k):(k=Un(o)?Kr:xn.current,k=Ns(r,k));var Ue=o.getDerivedStateFromProps;(ve=typeof Ue=="function"||typeof S.getSnapshotBeforeUpdate=="function")||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(L!==_e||me!==k)&&rm(r,S,c,k),xr=!1,me=r.memoizedState,S.state=me,xl(r,c,S,h);var He=r.memoizedState;L!==_e||me!==He||Dn.current||xr?(typeof Ue=="function"&&(Wu(r,o,Ue,c),He=r.memoizedState),(Q=xr||nm(r,o,Q,c,me,He,k)||!1)?(ve||typeof S.UNSAFE_componentWillUpdate!="function"&&typeof S.componentWillUpdate!="function"||(typeof S.componentWillUpdate=="function"&&S.componentWillUpdate(c,He,k),typeof S.UNSAFE_componentWillUpdate=="function"&&S.UNSAFE_componentWillUpdate(c,He,k)),typeof S.componentDidUpdate=="function"&&(r.flags|=4),typeof S.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof S.componentDidUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(r.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(r.flags|=1024),r.memoizedProps=c,r.memoizedState=He),S.props=c,S.state=He,S.context=k,c=Q):(typeof S.componentDidUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(r.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(r.flags|=1024),c=!1)}return $u(i,r,o,c,m,h)}function $u(i,r,o,c,h,m){pm(i,r);var S=(r.flags&128)!==0;if(!c&&!S)return h&&yp(r,o,!1),qi(i,r,m);c=r.stateNode,uy.current=r;var L=S&&typeof o.getDerivedStateFromError!="function"?null:c.render();return r.flags|=1,i!==null&&S?(r.child=zs(r,i.child,null,m),r.child=zs(r,null,L,m)):Cn(i,r,L,m),r.memoizedState=c.state,h&&yp(r,o,!0),r.child}function vm(i){var r=i.stateNode;r.pendingContext?_p(i,r.pendingContext,r.pendingContext!==r.context):r.context&&_p(i,r.context,!1),Iu(i,r.containerInfo)}function gm(i,r,o,c,h){return ks(),Tu(h),r.flags|=256,Cn(i,r,o,c),r.child}var Zu={dehydrated:null,treeContext:null,retryLane:0};function Ku(i){return{baseLanes:i,cachePool:null,transitions:null}}function _m(i,r,o){var c=r.pendingProps,h=Wt.current,m=!1,S=(r.flags&128)!==0,L;if((L=S)||(L=i!==null&&i.memoizedState===null?!1:(h&2)!==0),L?(m=!0,r.flags&=-129):(i===null||i.memoizedState!==null)&&(h|=1),kt(Wt,h&1),i===null)return wu(r),i=r.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((r.mode&1)===0?r.lanes=1:i.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(S=c.children,i=c.fallback,m?(c=r.mode,m=r.child,S={mode:"hidden",children:S},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=S):m=Bl(S,c,0,null),i=as(i,c,o,null),m.return=r,i.return=r,m.sibling=i,r.child=m,r.child.memoizedState=Ku(o),r.memoizedState=Zu,i):Qu(r,S));if(h=i.memoizedState,h!==null&&(L=h.dehydrated,L!==null))return dy(i,r,S,c,L,h,o);if(m){m=c.fallback,S=r.mode,h=i.child,L=h.sibling;var k={mode:"hidden",children:c.children};return(S&1)===0&&r.child!==h?(c=r.child,c.childLanes=0,c.pendingProps=k,r.deletions=null):(c=Ar(h,k),c.subtreeFlags=h.subtreeFlags&14680064),L!==null?m=Ar(L,m):(m=as(m,S,o,null),m.flags|=2),m.return=r,c.return=r,c.sibling=m,r.child=c,c=m,m=r.child,S=i.child.memoizedState,S=S===null?Ku(o):{baseLanes:S.baseLanes|o,cachePool:null,transitions:S.transitions},m.memoizedState=S,m.childLanes=i.childLanes&~o,r.memoizedState=Zu,c}return m=i.child,i=m.sibling,c=Ar(m,{mode:"visible",children:c.children}),(r.mode&1)===0&&(c.lanes=o),c.return=r,c.sibling=null,i!==null&&(o=r.deletions,o===null?(r.deletions=[i],r.flags|=16):o.push(i)),r.child=c,r.memoizedState=null,c}function Qu(i,r){return r=Bl({mode:"visible",children:r},i.mode,0,null),r.return=i,i.child=r}function Cl(i,r,o,c){return c!==null&&Tu(c),zs(r,i.child,null,o),i=Qu(r,r.pendingProps.children),i.flags|=2,r.memoizedState=null,i}function dy(i,r,o,c,h,m,S){if(o)return r.flags&256?(r.flags&=-257,c=ju(Error(t(422))),Cl(i,r,S,c)):r.memoizedState!==null?(r.child=i.child,r.flags|=128,null):(m=c.fallback,h=r.mode,c=Bl({mode:"visible",children:c.children},h,0,null),m=as(m,h,S,null),m.flags|=2,c.return=r,m.return=r,c.sibling=m,r.child=c,(r.mode&1)!==0&&zs(r,i.child,null,S),r.child.memoizedState=Ku(S),r.memoizedState=Zu,m);if((r.mode&1)===0)return Cl(i,r,S,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var L=c.dgst;return c=L,m=Error(t(419)),c=ju(m,c,void 0),Cl(i,r,S,c)}if(L=(S&i.childLanes)!==0,Nn||L){if(c=an,c!==null){switch(S&-S){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|S))!==0?0:h,h!==0&&h!==m.retryLane&&(m.retryLane=h,ji(i,h),vi(c,i,h,-1))}return pd(),c=ju(Error(t(421))),Cl(i,r,S,c)}return h.data==="$?"?(r.flags|=128,r.child=i.child,r=wy.bind(null,i),h._reactRetry=r,null):(i=m.treeContext,Wn=mr(h.nextSibling),Gn=r,Gt=!0,hi=null,i!==null&&(Qn[Jn++]=Wi,Qn[Jn++]=Xi,Qn[Jn++]=Qr,Wi=i.id,Xi=i.overflow,Qr=r),r=Qu(r,c.children),r.flags|=4096,r)}function xm(i,r,o){i.lanes|=r;var c=i.alternate;c!==null&&(c.lanes|=r),bu(i.return,r,o)}function Ju(i,r,o,c,h){var m=i.memoizedState;m===null?i.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(m.isBackwards=r,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=o,m.tailMode=h)}function ym(i,r,o){var c=r.pendingProps,h=c.revealOrder,m=c.tail;if(Cn(i,r,c.children,o),c=Wt.current,(c&2)!==0)c=c&1|2,r.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=r.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&xm(i,o,r);else if(i.tag===19)xm(i,o,r);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}if(kt(Wt,c),(r.mode&1)===0)r.memoizedState=null;else switch(h){case"forwards":for(o=r.child,h=null;o!==null;)i=o.alternate,i!==null&&yl(i)===null&&(h=o),o=o.sibling;o=h,o===null?(h=r.child,r.child=null):(h=o.sibling,o.sibling=null),Ju(r,!1,h,o,m);break;case"backwards":for(o=null,h=r.child,r.child=null;h!==null;){if(i=h.alternate,i!==null&&yl(i)===null){r.child=h;break}i=h.sibling,h.sibling=o,o=h,h=i}Ju(r,!0,o,null,m);break;case"together":Ju(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Rl(i,r){(r.mode&1)===0&&i!==null&&(i.alternate=null,r.alternate=null,r.flags|=2)}function qi(i,r,o){if(i!==null&&(r.dependencies=i.dependencies),is|=r.lanes,(o&r.childLanes)===0)return null;if(i!==null&&r.child!==i.child)throw Error(t(153));if(r.child!==null){for(i=r.child,o=Ar(i,i.pendingProps),r.child=o,o.return=r;i.sibling!==null;)i=i.sibling,o=o.sibling=Ar(i,i.pendingProps),o.return=r;o.sibling=null}return r.child}function hy(i,r,o){switch(r.tag){case 3:vm(r),ks();break;case 5:Up(r);break;case 1:Un(r.type)&&ul(r);break;case 4:Iu(r,r.stateNode.containerInfo);break;case 10:var c=r.type._context,h=r.memoizedProps.value;kt(vl,c._currentValue),c._currentValue=h;break;case 13:if(c=r.memoizedState,c!==null)return c.dehydrated!==null?(kt(Wt,Wt.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?_m(i,r,o):(kt(Wt,Wt.current&1),i=qi(i,r,o),i!==null?i.sibling:null);kt(Wt,Wt.current&1);break;case 19:if(c=(o&r.childLanes)!==0,(i.flags&128)!==0){if(c)return ym(i,r,o);r.flags|=128}if(h=r.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),kt(Wt,Wt.current),c)break;return null;case 22:case 23:return r.lanes=0,fm(i,r,o)}return qi(i,r,o)}var Em,ed,Sm,Mm;Em=function(i,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},ed=function(){},Sm=function(i,r,o,c){var h=i.memoizedProps;if(h!==c){i=r.stateNode,ts(Ci.current);var m=null;switch(o){case"input":h=Mt(i,h),c=Mt(i,c),m=[];break;case"select":h=ie({},h,{value:void 0}),c=ie({},c,{value:void 0}),m=[];break;case"textarea":h=Bt(i,h),c=Bt(i,c),m=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(i.onclick=al)}We(o,c);var S;o=null;for(Q in h)if(!c.hasOwnProperty(Q)&&h.hasOwnProperty(Q)&&h[Q]!=null)if(Q==="style"){var L=h[Q];for(S in L)L.hasOwnProperty(S)&&(o||(o={}),o[S]="")}else Q!=="dangerouslySetInnerHTML"&&Q!=="children"&&Q!=="suppressContentEditableWarning"&&Q!=="suppressHydrationWarning"&&Q!=="autoFocus"&&(a.hasOwnProperty(Q)?m||(m=[]):(m=m||[]).push(Q,null));for(Q in c){var k=c[Q];if(L=h!=null?h[Q]:void 0,c.hasOwnProperty(Q)&&k!==L&&(k!=null||L!=null))if(Q==="style")if(L){for(S in L)!L.hasOwnProperty(S)||k&&k.hasOwnProperty(S)||(o||(o={}),o[S]="");for(S in k)k.hasOwnProperty(S)&&L[S]!==k[S]&&(o||(o={}),o[S]=k[S])}else o||(m||(m=[]),m.push(Q,o)),o=k;else Q==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,L=L?L.__html:void 0,k!=null&&L!==k&&(m=m||[]).push(Q,k)):Q==="children"?typeof k!="string"&&typeof k!="number"||(m=m||[]).push(Q,""+k):Q!=="suppressContentEditableWarning"&&Q!=="suppressHydrationWarning"&&(a.hasOwnProperty(Q)?(k!=null&&Q==="onScroll"&&Ht("scroll",i),m||L===k||(m=[])):(m=m||[]).push(Q,k))}o&&(m=m||[]).push("style",o);var Q=m;(r.updateQueue=Q)&&(r.flags|=4)}},Mm=function(i,r,o,c){o!==c&&(r.flags|=4)};function ta(i,r){if(!Gt)switch(i.tailMode){case"hidden":r=i.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?i.tail=null:o.sibling=null;break;case"collapsed":o=i.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?r||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function En(i){var r=i.alternate!==null&&i.alternate.child===i.child,o=0,c=0;if(r)for(var h=i.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=i,h=h.sibling;else for(h=i.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=i,h=h.sibling;return i.subtreeFlags|=c,i.childLanes=o,r}function fy(i,r,o){var c=r.pendingProps;switch(Su(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(r),null;case 1:return Un(r.type)&&cl(),En(r),null;case 3:return c=r.stateNode,Vs(),Vt(Dn),Vt(xn),Nu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(i===null||i.child===null)&&(pl(r)?r.flags|=4:i===null||i.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,hi!==null&&(dd(hi),hi=null))),ed(i,r),En(r),null;case 5:Du(r);var h=ts(Zo.current);if(o=r.type,i!==null&&r.stateNode!=null)Sm(i,r,o,c,h),i.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!c){if(r.stateNode===null)throw Error(t(166));return En(r),null}if(i=ts(Ci.current),pl(r)){c=r.stateNode,o=r.type;var m=r.memoizedProps;switch(c[Ai]=r,c[Xo]=m,i=(r.mode&1)!==0,o){case"dialog":Ht("cancel",c),Ht("close",c);break;case"iframe":case"object":case"embed":Ht("load",c);break;case"video":case"audio":for(h=0;h<Vo.length;h++)Ht(Vo[h],c);break;case"source":Ht("error",c);break;case"img":case"image":case"link":Ht("error",c),Ht("load",c);break;case"details":Ht("toggle",c);break;case"input":Ke(c,m),Ht("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Ht("invalid",c);break;case"textarea":P(c,m),Ht("invalid",c)}We(o,m),h=null;for(var S in m)if(m.hasOwnProperty(S)){var L=m[S];S==="children"?typeof L=="string"?c.textContent!==L&&(m.suppressHydrationWarning!==!0&&ol(c.textContent,L,i),h=["children",L]):typeof L=="number"&&c.textContent!==""+L&&(m.suppressHydrationWarning!==!0&&ol(c.textContent,L,i),h=["children",""+L]):a.hasOwnProperty(S)&&L!=null&&S==="onScroll"&&Ht("scroll",c)}switch(o){case"input":Ft(c),Ut(c,m,!0);break;case"textarea":Ft(c),q(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=al)}c=h,r.updateQueue=c,c!==null&&(r.flags|=4)}else{S=h.nodeType===9?h:h.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=le(o)),i==="http://www.w3.org/1999/xhtml"?o==="script"?(i=S.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof c.is=="string"?i=S.createElement(o,{is:c.is}):(i=S.createElement(o),o==="select"&&(S=i,c.multiple?S.multiple=!0:c.size&&(S.size=c.size))):i=S.createElementNS(i,o),i[Ai]=r,i[Xo]=c,Em(i,r,!1,!1),r.stateNode=i;e:{switch(S=Ce(o,c),o){case"dialog":Ht("cancel",i),Ht("close",i),h=c;break;case"iframe":case"object":case"embed":Ht("load",i),h=c;break;case"video":case"audio":for(h=0;h<Vo.length;h++)Ht(Vo[h],i);h=c;break;case"source":Ht("error",i),h=c;break;case"img":case"image":case"link":Ht("error",i),Ht("load",i),h=c;break;case"details":Ht("toggle",i),h=c;break;case"input":Ke(i,c),h=Mt(i,c),Ht("invalid",i);break;case"option":h=c;break;case"select":i._wrapperState={wasMultiple:!!c.multiple},h=ie({},c,{value:void 0}),Ht("invalid",i);break;case"textarea":P(i,c),h=Bt(i,c),Ht("invalid",i);break;default:h=c}We(o,h),L=h;for(m in L)if(L.hasOwnProperty(m)){var k=L[m];m==="style"?Le(i,k):m==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&je(i,k)):m==="children"?typeof k=="string"?(o!=="textarea"||k!=="")&&we(i,k):typeof k=="number"&&we(i,""+k):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?k!=null&&m==="onScroll"&&Ht("scroll",i):k!=null&&I(i,m,k,S))}switch(o){case"input":Ft(i),Ut(i,c,!1);break;case"textarea":Ft(i),q(i);break;case"option":c.value!=null&&i.setAttribute("value",""+Ae(c.value));break;case"select":i.multiple=!!c.multiple,m=c.value,m!=null?zt(i,!!c.multiple,m,!1):c.defaultValue!=null&&zt(i,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(i.onclick=al)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return En(r),null;case 6:if(i&&r.stateNode!=null)Mm(i,r,i.memoizedProps,c);else{if(typeof c!="string"&&r.stateNode===null)throw Error(t(166));if(o=ts(Zo.current),ts(Ci.current),pl(r)){if(c=r.stateNode,o=r.memoizedProps,c[Ai]=r,(m=c.nodeValue!==o)&&(i=Gn,i!==null))switch(i.tag){case 3:ol(c.nodeValue,o,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&ol(c.nodeValue,o,(i.mode&1)!==0)}m&&(r.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Ai]=r,r.stateNode=c}return En(r),null;case 13:if(Vt(Wt),c=r.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Gt&&Wn!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Ap(),ks(),r.flags|=98560,m=!1;else if(m=pl(r),c!==null&&c.dehydrated!==null){if(i===null){if(!m)throw Error(t(318));if(m=r.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ai]=r}else ks(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;En(r),m=!1}else hi!==null&&(dd(hi),hi=null),m=!0;if(!m)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(c=c!==null,c!==(i!==null&&i.memoizedState!==null)&&c&&(r.child.flags|=8192,(r.mode&1)!==0&&(i===null||(Wt.current&1)!==0?nn===0&&(nn=3):pd())),r.updateQueue!==null&&(r.flags|=4),En(r),null);case 4:return Vs(),ed(i,r),i===null&&Go(r.stateNode.containerInfo),En(r),null;case 10:return Ru(r.type._context),En(r),null;case 17:return Un(r.type)&&cl(),En(r),null;case 19:if(Vt(Wt),m=r.memoizedState,m===null)return En(r),null;if(c=(r.flags&128)!==0,S=m.rendering,S===null)if(c)ta(m,!1);else{if(nn!==0||i!==null&&(i.flags&128)!==0)for(i=r.child;i!==null;){if(S=yl(i),S!==null){for(r.flags|=128,ta(m,!1),c=S.updateQueue,c!==null&&(r.updateQueue=c,r.flags|=4),r.subtreeFlags=0,c=o,o=r.child;o!==null;)m=o,i=c,m.flags&=14680066,S=m.alternate,S===null?(m.childLanes=0,m.lanes=i,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=S.childLanes,m.lanes=S.lanes,m.child=S.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=S.memoizedProps,m.memoizedState=S.memoizedState,m.updateQueue=S.updateQueue,m.type=S.type,i=S.dependencies,m.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),o=o.sibling;return kt(Wt,Wt.current&1|2),r.child}i=i.sibling}m.tail!==null&&G()>js&&(r.flags|=128,c=!0,ta(m,!1),r.lanes=4194304)}else{if(!c)if(i=yl(S),i!==null){if(r.flags|=128,c=!0,o=i.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),ta(m,!0),m.tail===null&&m.tailMode==="hidden"&&!S.alternate&&!Gt)return En(r),null}else 2*G()-m.renderingStartTime>js&&o!==1073741824&&(r.flags|=128,c=!0,ta(m,!1),r.lanes=4194304);m.isBackwards?(S.sibling=r.child,r.child=S):(o=m.last,o!==null?o.sibling=S:r.child=S,m.last=S)}return m.tail!==null?(r=m.tail,m.rendering=r,m.tail=r.sibling,m.renderingStartTime=G(),r.sibling=null,o=Wt.current,kt(Wt,c?o&1|2:o&1),r):(En(r),null);case 22:case 23:return fd(),c=r.memoizedState!==null,i!==null&&i.memoizedState!==null!==c&&(r.flags|=8192),c&&(r.mode&1)!==0?(Xn&1073741824)!==0&&(En(r),r.subtreeFlags&6&&(r.flags|=8192)):En(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function py(i,r){switch(Su(r),r.tag){case 1:return Un(r.type)&&cl(),i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 3:return Vs(),Vt(Dn),Vt(xn),Nu(),i=r.flags,(i&65536)!==0&&(i&128)===0?(r.flags=i&-65537|128,r):null;case 5:return Du(r),null;case 13:if(Vt(Wt),i=r.memoizedState,i!==null&&i.dehydrated!==null){if(r.alternate===null)throw Error(t(340));ks()}return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 19:return Vt(Wt),null;case 4:return Vs(),null;case 10:return Ru(r.type._context),null;case 22:case 23:return fd(),null;case 24:return null;default:return null}}var bl=!1,Sn=!1,my=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Ws(i,r){var o=i.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){jt(i,r,c)}else o.current=null}function td(i,r,o){try{o()}catch(c){jt(i,r,c)}}var wm=!1;function vy(i,r){if(fu=$a,i=np(),su(i)){if("selectionStart"in i)var o={start:i.selectionStart,end:i.selectionEnd};else e:{o=(o=i.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var S=0,L=-1,k=-1,Q=0,ve=0,_e=i,me=null;t:for(;;){for(var Ue;_e!==o||h!==0&&_e.nodeType!==3||(L=S+h),_e!==m||c!==0&&_e.nodeType!==3||(k=S+c),_e.nodeType===3&&(S+=_e.nodeValue.length),(Ue=_e.firstChild)!==null;)me=_e,_e=Ue;for(;;){if(_e===i)break t;if(me===o&&++Q===h&&(L=S),me===m&&++ve===c&&(k=S),(Ue=_e.nextSibling)!==null)break;_e=me,me=_e.parentNode}_e=Ue}o=L===-1||k===-1?null:{start:L,end:k}}else o=null}o=o||{start:0,end:0}}else o=null;for(pu={focusedElem:i,selectionRange:o},$a=!1,Oe=r;Oe!==null;)if(r=Oe,i=r.child,(r.subtreeFlags&1028)!==0&&i!==null)i.return=r,Oe=i;else for(;Oe!==null;){r=Oe;try{var He=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var Ge=He.memoizedProps,qt=He.memoizedState,Y=r.stateNode,W=Y.getSnapshotBeforeUpdate(r.elementType===r.type?Ge:fi(r.type,Ge),qt);Y.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var $=r.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Me){jt(r,r.return,Me)}if(i=r.sibling,i!==null){i.return=r.return,Oe=i;break}Oe=r.return}return He=wm,wm=!1,He}function na(i,r,o){var c=r.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&i)===i){var m=h.destroy;h.destroy=void 0,m!==void 0&&td(r,o,m)}h=h.next}while(h!==c)}}function Pl(i,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&i)===i){var c=o.create;o.destroy=c()}o=o.next}while(o!==r)}}function nd(i){var r=i.ref;if(r!==null){var o=i.stateNode;switch(i.tag){case 5:i=o;break;default:i=o}typeof r=="function"?r(i):r.current=i}}function Tm(i){var r=i.alternate;r!==null&&(i.alternate=null,Tm(r)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(r=i.stateNode,r!==null&&(delete r[Ai],delete r[Xo],delete r[_u],delete r[Qx],delete r[Jx])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Am(i){return i.tag===5||i.tag===3||i.tag===4}function Cm(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||Am(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function id(i,r,o){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(i,r):o.insertBefore(i,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(i,o)):(r=o,r.appendChild(i)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=al));else if(c!==4&&(i=i.child,i!==null))for(id(i,r,o),i=i.sibling;i!==null;)id(i,r,o),i=i.sibling}function rd(i,r,o){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?o.insertBefore(i,r):o.appendChild(i);else if(c!==4&&(i=i.child,i!==null))for(rd(i,r,o),i=i.sibling;i!==null;)rd(i,r,o),i=i.sibling}var hn=null,pi=!1;function Er(i,r,o){for(o=o.child;o!==null;)Rm(i,r,o),o=o.sibling}function Rm(i,r,o){if(rt&&typeof rt.onCommitFiberUnmount=="function")try{rt.onCommitFiberUnmount($e,o)}catch{}switch(o.tag){case 5:Sn||Ws(o,r);case 6:var c=hn,h=pi;hn=null,Er(i,r,o),hn=c,pi=h,hn!==null&&(pi?(i=hn,o=o.stateNode,i.nodeType===8?i.parentNode.removeChild(o):i.removeChild(o)):hn.removeChild(o.stateNode));break;case 18:hn!==null&&(pi?(i=hn,o=o.stateNode,i.nodeType===8?gu(i.parentNode,o):i.nodeType===1&&gu(i,o),Uo(i)):gu(hn,o.stateNode));break;case 4:c=hn,h=pi,hn=o.stateNode.containerInfo,pi=!0,Er(i,r,o),hn=c,pi=h;break;case 0:case 11:case 14:case 15:if(!Sn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var m=h,S=m.destroy;m=m.tag,S!==void 0&&((m&2)!==0||(m&4)!==0)&&td(o,r,S),h=h.next}while(h!==c)}Er(i,r,o);break;case 1:if(!Sn&&(Ws(o,r),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(L){jt(o,r,L)}Er(i,r,o);break;case 21:Er(i,r,o);break;case 22:o.mode&1?(Sn=(c=Sn)||o.memoizedState!==null,Er(i,r,o),Sn=c):Er(i,r,o);break;default:Er(i,r,o)}}function bm(i){var r=i.updateQueue;if(r!==null){i.updateQueue=null;var o=i.stateNode;o===null&&(o=i.stateNode=new my),r.forEach(function(c){var h=Ty.bind(null,i,c);o.has(c)||(o.add(c),c.then(h,h))})}}function mi(i,r){var o=r.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var m=i,S=r,L=S;e:for(;L!==null;){switch(L.tag){case 5:hn=L.stateNode,pi=!1;break e;case 3:hn=L.stateNode.containerInfo,pi=!0;break e;case 4:hn=L.stateNode.containerInfo,pi=!0;break e}L=L.return}if(hn===null)throw Error(t(160));Rm(m,S,h),hn=null,pi=!1;var k=h.alternate;k!==null&&(k.return=null),h.return=null}catch(Q){jt(h,r,Q)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Pm(r,i),r=r.sibling}function Pm(i,r){var o=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(mi(r,i),bi(i),c&4){try{na(3,i,i.return),Pl(3,i)}catch(Ge){jt(i,i.return,Ge)}try{na(5,i,i.return)}catch(Ge){jt(i,i.return,Ge)}}break;case 1:mi(r,i),bi(i),c&512&&o!==null&&Ws(o,o.return);break;case 5:if(mi(r,i),bi(i),c&512&&o!==null&&Ws(o,o.return),i.flags&32){var h=i.stateNode;try{we(h,"")}catch(Ge){jt(i,i.return,Ge)}}if(c&4&&(h=i.stateNode,h!=null)){var m=i.memoizedProps,S=o!==null?o.memoizedProps:m,L=i.type,k=i.updateQueue;if(i.updateQueue=null,k!==null)try{L==="input"&&m.type==="radio"&&m.name!=null&&vt(h,m),Ce(L,S);var Q=Ce(L,m);for(S=0;S<k.length;S+=2){var ve=k[S],_e=k[S+1];ve==="style"?Le(h,_e):ve==="dangerouslySetInnerHTML"?je(h,_e):ve==="children"?we(h,_e):I(h,ve,_e,Q)}switch(L){case"input":qe(h,m);break;case"textarea":M(h,m);break;case"select":var me=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!m.multiple;var Ue=m.value;Ue!=null?zt(h,!!m.multiple,Ue,!1):me!==!!m.multiple&&(m.defaultValue!=null?zt(h,!!m.multiple,m.defaultValue,!0):zt(h,!!m.multiple,m.multiple?[]:"",!1))}h[Xo]=m}catch(Ge){jt(i,i.return,Ge)}}break;case 6:if(mi(r,i),bi(i),c&4){if(i.stateNode===null)throw Error(t(162));h=i.stateNode,m=i.memoizedProps;try{h.nodeValue=m}catch(Ge){jt(i,i.return,Ge)}}break;case 3:if(mi(r,i),bi(i),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Uo(r.containerInfo)}catch(Ge){jt(i,i.return,Ge)}break;case 4:mi(r,i),bi(i);break;case 13:mi(r,i),bi(i),h=i.child,h.flags&8192&&(m=h.memoizedState!==null,h.stateNode.isHidden=m,!m||h.alternate!==null&&h.alternate.memoizedState!==null||(ad=G())),c&4&&bm(i);break;case 22:if(ve=o!==null&&o.memoizedState!==null,i.mode&1?(Sn=(Q=Sn)||ve,mi(r,i),Sn=Q):mi(r,i),bi(i),c&8192){if(Q=i.memoizedState!==null,(i.stateNode.isHidden=Q)&&!ve&&(i.mode&1)!==0)for(Oe=i,ve=i.child;ve!==null;){for(_e=Oe=ve;Oe!==null;){switch(me=Oe,Ue=me.child,me.tag){case 0:case 11:case 14:case 15:na(4,me,me.return);break;case 1:Ws(me,me.return);var He=me.stateNode;if(typeof He.componentWillUnmount=="function"){c=me,o=me.return;try{r=c,He.props=r.memoizedProps,He.state=r.memoizedState,He.componentWillUnmount()}catch(Ge){jt(c,o,Ge)}}break;case 5:Ws(me,me.return);break;case 22:if(me.memoizedState!==null){Dm(_e);continue}}Ue!==null?(Ue.return=me,Oe=Ue):Dm(_e)}ve=ve.sibling}e:for(ve=null,_e=i;;){if(_e.tag===5){if(ve===null){ve=_e;try{h=_e.stateNode,Q?(m=h.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(L=_e.stateNode,k=_e.memoizedProps.style,S=k!=null&&k.hasOwnProperty("display")?k.display:null,L.style.display=Se("display",S))}catch(Ge){jt(i,i.return,Ge)}}}else if(_e.tag===6){if(ve===null)try{_e.stateNode.nodeValue=Q?"":_e.memoizedProps}catch(Ge){jt(i,i.return,Ge)}}else if((_e.tag!==22&&_e.tag!==23||_e.memoizedState===null||_e===i)&&_e.child!==null){_e.child.return=_e,_e=_e.child;continue}if(_e===i)break e;for(;_e.sibling===null;){if(_e.return===null||_e.return===i)break e;ve===_e&&(ve=null),_e=_e.return}ve===_e&&(ve=null),_e.sibling.return=_e.return,_e=_e.sibling}}break;case 19:mi(r,i),bi(i),c&4&&bm(i);break;case 21:break;default:mi(r,i),bi(i)}}function bi(i){var r=i.flags;if(r&2){try{e:{for(var o=i.return;o!==null;){if(Am(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(we(h,""),c.flags&=-33);var m=Cm(i);rd(i,m,h);break;case 3:case 4:var S=c.stateNode.containerInfo,L=Cm(i);id(i,L,S);break;default:throw Error(t(161))}}catch(k){jt(i,i.return,k)}i.flags&=-3}r&4096&&(i.flags&=-4097)}function gy(i,r,o){Oe=i,Lm(i)}function Lm(i,r,o){for(var c=(i.mode&1)!==0;Oe!==null;){var h=Oe,m=h.child;if(h.tag===22&&c){var S=h.memoizedState!==null||bl;if(!S){var L=h.alternate,k=L!==null&&L.memoizedState!==null||Sn;L=bl;var Q=Sn;if(bl=S,(Sn=k)&&!Q)for(Oe=h;Oe!==null;)S=Oe,k=S.child,S.tag===22&&S.memoizedState!==null?Um(h):k!==null?(k.return=S,Oe=k):Um(h);for(;m!==null;)Oe=m,Lm(m),m=m.sibling;Oe=h,bl=L,Sn=Q}Im(i)}else(h.subtreeFlags&8772)!==0&&m!==null?(m.return=h,Oe=m):Im(i)}}function Im(i){for(;Oe!==null;){var r=Oe;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Sn||Pl(5,r);break;case 1:var c=r.stateNode;if(r.flags&4&&!Sn)if(o===null)c.componentDidMount();else{var h=r.elementType===r.type?o.memoizedProps:fi(r.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=r.updateQueue;m!==null&&Dp(r,m,c);break;case 3:var S=r.updateQueue;if(S!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}Dp(r,S,o)}break;case 5:var L=r.stateNode;if(o===null&&r.flags&4){o=L;var k=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&o.focus();break;case"img":k.src&&(o.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var Q=r.alternate;if(Q!==null){var ve=Q.memoizedState;if(ve!==null){var _e=ve.dehydrated;_e!==null&&Uo(_e)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Sn||r.flags&512&&nd(r)}catch(me){jt(r,r.return,me)}}if(r===i){Oe=null;break}if(o=r.sibling,o!==null){o.return=r.return,Oe=o;break}Oe=r.return}}function Dm(i){for(;Oe!==null;){var r=Oe;if(r===i){Oe=null;break}var o=r.sibling;if(o!==null){o.return=r.return,Oe=o;break}Oe=r.return}}function Um(i){for(;Oe!==null;){var r=Oe;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{Pl(4,r)}catch(k){jt(r,o,k)}break;case 1:var c=r.stateNode;if(typeof c.componentDidMount=="function"){var h=r.return;try{c.componentDidMount()}catch(k){jt(r,h,k)}}var m=r.return;try{nd(r)}catch(k){jt(r,m,k)}break;case 5:var S=r.return;try{nd(r)}catch(k){jt(r,S,k)}}}catch(k){jt(r,r.return,k)}if(r===i){Oe=null;break}var L=r.sibling;if(L!==null){L.return=r.return,Oe=L;break}Oe=r.return}}var _y=Math.ceil,Ll=R.ReactCurrentDispatcher,sd=R.ReactCurrentOwner,ni=R.ReactCurrentBatchConfig,xt=0,an=null,Kt=null,fn=0,Xn=0,Xs=vr(0),nn=0,ia=null,is=0,Il=0,od=0,ra=null,On=null,ad=0,js=1/0,$i=null,Dl=!1,ld=null,Sr=null,Ul=!1,Mr=null,Nl=0,sa=0,cd=null,Ol=-1,Fl=0;function Rn(){return(xt&6)!==0?G():Ol!==-1?Ol:Ol=G()}function wr(i){return(i.mode&1)===0?1:(xt&2)!==0&&fn!==0?fn&-fn:ty.transition!==null?(Fl===0&&(Fl=An()),Fl):(i=ft,i!==0||(i=window.event,i=i===void 0?16:Of(i.type)),i)}function vi(i,r,o,c){if(50<sa)throw sa=0,cd=null,Error(t(185));Yt(i,o,c),((xt&2)===0||i!==an)&&(i===an&&((xt&2)===0&&(Il|=o),nn===4&&Tr(i,fn)),Fn(i,c),o===1&&xt===0&&(r.mode&1)===0&&(js=G()+500,dl&&_r()))}function Fn(i,r){var o=i.callbackNode;qr(i,r);var c=ui(i,i===an?fn:0);if(c===0)o!==null&&X(o),i.callbackNode=null,i.callbackPriority=0;else if(r=c&-c,i.callbackPriority!==r){if(o!=null&&X(o),r===1)i.tag===0?ey(Om.bind(null,i)):Ep(Om.bind(null,i)),Zx(function(){(xt&6)===0&&_r()}),o=null;else{switch(Rf(c)){case 1:o=Re;break;case 4:o=Be;break;case 16:o=De;break;case 536870912:o=it;break;default:o=De}o=Wm(o,Nm.bind(null,i))}i.callbackPriority=r,i.callbackNode=o}}function Nm(i,r){if(Ol=-1,Fl=0,(xt&6)!==0)throw Error(t(327));var o=i.callbackNode;if(Ys()&&i.callbackNode!==o)return null;var c=ui(i,i===an?fn:0);if(c===0)return null;if((c&30)!==0||(c&i.expiredLanes)!==0||r)r=kl(i,c);else{r=c;var h=xt;xt|=2;var m=km();(an!==i||fn!==r)&&($i=null,js=G()+500,ss(i,r));do try{Ey();break}catch(L){Fm(i,L)}while(!0);Cu(),Ll.current=m,xt=h,Kt!==null?r=0:(an=null,fn=0,r=nn)}if(r!==0){if(r===2&&(h=Ot(i),h!==0&&(c=h,r=ud(i,h))),r===1)throw o=ia,ss(i,0),Tr(i,c),Fn(i,G()),o;if(r===6)Tr(i,c);else{if(h=i.current.alternate,(c&30)===0&&!xy(h)&&(r=kl(i,c),r===2&&(m=Ot(i),m!==0&&(c=m,r=ud(i,m))),r===1))throw o=ia,ss(i,0),Tr(i,c),Fn(i,G()),o;switch(i.finishedWork=h,i.finishedLanes=c,r){case 0:case 1:throw Error(t(345));case 2:os(i,On,$i);break;case 3:if(Tr(i,c),(c&130023424)===c&&(r=ad+500-G(),10<r)){if(ui(i,0)!==0)break;if(h=i.suspendedLanes,(h&c)!==c){Rn(),i.pingedLanes|=i.suspendedLanes&h;break}i.timeoutHandle=vu(os.bind(null,i,On,$i),r);break}os(i,On,$i);break;case 4:if(Tr(i,c),(c&4194240)===c)break;for(r=i.eventTimes,h=-1;0<c;){var S=31-_t(c);m=1<<S,S=r[S],S>h&&(h=S),c&=~m}if(c=h,c=G()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*_y(c/1960))-c,10<c){i.timeoutHandle=vu(os.bind(null,i,On,$i),c);break}os(i,On,$i);break;case 5:os(i,On,$i);break;default:throw Error(t(329))}}}return Fn(i,G()),i.callbackNode===o?Nm.bind(null,i):null}function ud(i,r){var o=ra;return i.current.memoizedState.isDehydrated&&(ss(i,r).flags|=256),i=kl(i,r),i!==2&&(r=On,On=o,r!==null&&dd(r)),i}function dd(i){On===null?On=i:On.push.apply(On,i)}function xy(i){for(var r=i;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],m=h.getSnapshot;h=h.value;try{if(!di(m(),h))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Tr(i,r){for(r&=~od,r&=~Il,i.suspendedLanes|=r,i.pingedLanes&=~r,i=i.expirationTimes;0<r;){var o=31-_t(r),c=1<<o;i[o]=-1,r&=~c}}function Om(i){if((xt&6)!==0)throw Error(t(327));Ys();var r=ui(i,0);if((r&1)===0)return Fn(i,G()),null;var o=kl(i,r);if(i.tag!==0&&o===2){var c=Ot(i);c!==0&&(r=c,o=ud(i,c))}if(o===1)throw o=ia,ss(i,0),Tr(i,r),Fn(i,G()),o;if(o===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=r,os(i,On,$i),Fn(i,G()),null}function hd(i,r){var o=xt;xt|=1;try{return i(r)}finally{xt=o,xt===0&&(js=G()+500,dl&&_r())}}function rs(i){Mr!==null&&Mr.tag===0&&(xt&6)===0&&Ys();var r=xt;xt|=1;var o=ni.transition,c=ft;try{if(ni.transition=null,ft=1,i)return i()}finally{ft=c,ni.transition=o,xt=r,(xt&6)===0&&_r()}}function fd(){Xn=Xs.current,Vt(Xs)}function ss(i,r){i.finishedWork=null,i.finishedLanes=0;var o=i.timeoutHandle;if(o!==-1&&(i.timeoutHandle=-1,$x(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(Su(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&cl();break;case 3:Vs(),Vt(Dn),Vt(xn),Nu();break;case 5:Du(c);break;case 4:Vs();break;case 13:Vt(Wt);break;case 19:Vt(Wt);break;case 10:Ru(c.type._context);break;case 22:case 23:fd()}o=o.return}if(an=i,Kt=i=Ar(i.current,null),fn=Xn=r,nn=0,ia=null,od=Il=is=0,On=ra=null,es!==null){for(r=0;r<es.length;r++)if(o=es[r],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,m=o.pending;if(m!==null){var S=m.next;m.next=h,c.next=S}o.pending=c}es=null}return i}function Fm(i,r){do{var o=Kt;try{if(Cu(),El.current=Tl,Sl){for(var c=Xt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Sl=!1}if(ns=0,on=tn=Xt=null,Ko=!1,Qo=0,sd.current=null,o===null||o.return===null){nn=1,ia=r,Kt=null;break}e:{var m=i,S=o.return,L=o,k=r;if(r=fn,L.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var Q=k,ve=L,_e=ve.tag;if((ve.mode&1)===0&&(_e===0||_e===11||_e===15)){var me=ve.alternate;me?(ve.updateQueue=me.updateQueue,ve.memoizedState=me.memoizedState,ve.lanes=me.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Ue=lm(S);if(Ue!==null){Ue.flags&=-257,cm(Ue,S,L,m,r),Ue.mode&1&&am(m,Q,r),r=Ue,k=Q;var He=r.updateQueue;if(He===null){var Ge=new Set;Ge.add(k),r.updateQueue=Ge}else He.add(k);break e}else{if((r&1)===0){am(m,Q,r),pd();break e}k=Error(t(426))}}else if(Gt&&L.mode&1){var qt=lm(S);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),cm(qt,S,L,m,r),Tu(Gs(k,L));break e}}m=k=Gs(k,L),nn!==4&&(nn=2),ra===null?ra=[m]:ra.push(m),m=S;do{switch(m.tag){case 3:m.flags|=65536,r&=-r,m.lanes|=r;var Y=sm(m,k,r);Ip(m,Y);break e;case 1:L=k;var W=m.type,$=m.stateNode;if((m.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(Sr===null||!Sr.has($)))){m.flags|=65536,r&=-r,m.lanes|=r;var Me=om(m,L,r);Ip(m,Me);break e}}m=m.return}while(m!==null)}Bm(o)}catch(Xe){r=Xe,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function km(){var i=Ll.current;return Ll.current=Tl,i===null?Tl:i}function pd(){(nn===0||nn===3||nn===2)&&(nn=4),an===null||(is&268435455)===0&&(Il&268435455)===0||Tr(an,fn)}function kl(i,r){var o=xt;xt|=2;var c=km();(an!==i||fn!==r)&&($i=null,ss(i,r));do try{yy();break}catch(h){Fm(i,h)}while(!0);if(Cu(),xt=o,Ll.current=c,Kt!==null)throw Error(t(261));return an=null,fn=0,nn}function yy(){for(;Kt!==null;)zm(Kt)}function Ey(){for(;Kt!==null&&!J();)zm(Kt)}function zm(i){var r=Gm(i.alternate,i,Xn);i.memoizedProps=i.pendingProps,r===null?Bm(i):Kt=r,sd.current=null}function Bm(i){var r=i;do{var o=r.alternate;if(i=r.return,(r.flags&32768)===0){if(o=fy(o,r,Xn),o!==null){Kt=o;return}}else{if(o=py(o,r),o!==null){o.flags&=32767,Kt=o;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{nn=6,Kt=null;return}}if(r=r.sibling,r!==null){Kt=r;return}Kt=r=i}while(r!==null);nn===0&&(nn=5)}function os(i,r,o){var c=ft,h=ni.transition;try{ni.transition=null,ft=1,Sy(i,r,o,c)}finally{ni.transition=h,ft=c}return null}function Sy(i,r,o,c){do Ys();while(Mr!==null);if((xt&6)!==0)throw Error(t(327));o=i.finishedWork;var h=i.finishedLanes;if(o===null)return null;if(i.finishedWork=null,i.finishedLanes=0,o===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var m=o.lanes|o.childLanes;if(_n(i,m),i===an&&(Kt=an=null,fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ul||(Ul=!0,Wm(De,function(){return Ys(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=ni.transition,ni.transition=null;var S=ft;ft=1;var L=xt;xt|=4,sd.current=null,vy(i,o),Pm(o,i),Vx(pu),$a=!!fu,pu=fu=null,i.current=o,gy(o),ee(),xt=L,ft=S,ni.transition=m}else i.current=o;if(Ul&&(Ul=!1,Mr=i,Nl=h),m=i.pendingLanes,m===0&&(Sr=null),wt(o.stateNode),Fn(i,G()),r!==null)for(c=i.onRecoverableError,o=0;o<r.length;o++)h=r[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(Dl)throw Dl=!1,i=ld,ld=null,i;return(Nl&1)!==0&&i.tag!==0&&Ys(),m=i.pendingLanes,(m&1)!==0?i===cd?sa++:(sa=0,cd=i):sa=0,_r(),null}function Ys(){if(Mr!==null){var i=Rf(Nl),r=ni.transition,o=ft;try{if(ni.transition=null,ft=16>i?16:i,Mr===null)var c=!1;else{if(i=Mr,Mr=null,Nl=0,(xt&6)!==0)throw Error(t(331));var h=xt;for(xt|=4,Oe=i.current;Oe!==null;){var m=Oe,S=m.child;if((Oe.flags&16)!==0){var L=m.deletions;if(L!==null){for(var k=0;k<L.length;k++){var Q=L[k];for(Oe=Q;Oe!==null;){var ve=Oe;switch(ve.tag){case 0:case 11:case 15:na(8,ve,m)}var _e=ve.child;if(_e!==null)_e.return=ve,Oe=_e;else for(;Oe!==null;){ve=Oe;var me=ve.sibling,Ue=ve.return;if(Tm(ve),ve===Q){Oe=null;break}if(me!==null){me.return=Ue,Oe=me;break}Oe=Ue}}}var He=m.alternate;if(He!==null){var Ge=He.child;if(Ge!==null){He.child=null;do{var qt=Ge.sibling;Ge.sibling=null,Ge=qt}while(Ge!==null)}}Oe=m}}if((m.subtreeFlags&2064)!==0&&S!==null)S.return=m,Oe=S;else e:for(;Oe!==null;){if(m=Oe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:na(9,m,m.return)}var Y=m.sibling;if(Y!==null){Y.return=m.return,Oe=Y;break e}Oe=m.return}}var W=i.current;for(Oe=W;Oe!==null;){S=Oe;var $=S.child;if((S.subtreeFlags&2064)!==0&&$!==null)$.return=S,Oe=$;else e:for(S=W;Oe!==null;){if(L=Oe,(L.flags&2048)!==0)try{switch(L.tag){case 0:case 11:case 15:Pl(9,L)}}catch(Xe){jt(L,L.return,Xe)}if(L===S){Oe=null;break e}var Me=L.sibling;if(Me!==null){Me.return=L.return,Oe=Me;break e}Oe=L.return}}if(xt=h,_r(),rt&&typeof rt.onPostCommitFiberRoot=="function")try{rt.onPostCommitFiberRoot($e,i)}catch{}c=!0}return c}finally{ft=o,ni.transition=r}}return!1}function Hm(i,r,o){r=Gs(o,r),r=sm(i,r,1),i=yr(i,r,1),r=Rn(),i!==null&&(Yt(i,1,r),Fn(i,r))}function jt(i,r,o){if(i.tag===3)Hm(i,i,o);else for(;r!==null;){if(r.tag===3){Hm(r,i,o);break}else if(r.tag===1){var c=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){i=Gs(o,i),i=om(r,i,1),r=yr(r,i,1),i=Rn(),r!==null&&(Yt(r,1,i),Fn(r,i));break}}r=r.return}}function My(i,r,o){var c=i.pingCache;c!==null&&c.delete(r),r=Rn(),i.pingedLanes|=i.suspendedLanes&o,an===i&&(fn&o)===o&&(nn===4||nn===3&&(fn&130023424)===fn&&500>G()-ad?ss(i,0):od|=o),Fn(i,r)}function Vm(i,r){r===0&&((i.mode&1)===0?r=1:(r=ht,ht<<=1,(ht&130023424)===0&&(ht=4194304)));var o=Rn();i=ji(i,r),i!==null&&(Yt(i,r,o),Fn(i,o))}function wy(i){var r=i.memoizedState,o=0;r!==null&&(o=r.retryLane),Vm(i,o)}function Ty(i,r){var o=0;switch(i.tag){case 13:var c=i.stateNode,h=i.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=i.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(r),Vm(i,o)}var Gm;Gm=function(i,r,o){if(i!==null)if(i.memoizedProps!==r.pendingProps||Dn.current)Nn=!0;else{if((i.lanes&o)===0&&(r.flags&128)===0)return Nn=!1,hy(i,r,o);Nn=(i.flags&131072)!==0}else Nn=!1,Gt&&(r.flags&1048576)!==0&&Sp(r,fl,r.index);switch(r.lanes=0,r.tag){case 2:var c=r.type;Rl(i,r),i=r.pendingProps;var h=Ns(r,xn.current);Hs(r,o),h=ku(null,r,c,i,h,o);var m=zu();return r.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Un(c)?(m=!0,ul(r)):m=!1,r.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Lu(r),h.updater=Al,r.stateNode=h,h._reactInternals=r,Xu(r,c,i,o),r=$u(null,r,c,!0,m,o)):(r.tag=0,Gt&&m&&Eu(r),Cn(null,r,h,o),r=r.child),r;case 16:c=r.elementType;e:{switch(Rl(i,r),i=r.pendingProps,h=c._init,c=h(c._payload),r.type=c,h=r.tag=Cy(c),i=fi(c,i),h){case 0:r=qu(null,r,c,i,o);break e;case 1:r=mm(null,r,c,i,o);break e;case 11:r=um(null,r,c,i,o);break e;case 14:r=dm(null,r,c,fi(c.type,i),o);break e}throw Error(t(306,c,""))}return r;case 0:return c=r.type,h=r.pendingProps,h=r.elementType===c?h:fi(c,h),qu(i,r,c,h,o);case 1:return c=r.type,h=r.pendingProps,h=r.elementType===c?h:fi(c,h),mm(i,r,c,h,o);case 3:e:{if(vm(r),i===null)throw Error(t(387));c=r.pendingProps,m=r.memoizedState,h=m.element,Lp(i,r),xl(r,c,null,o);var S=r.memoizedState;if(c=S.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:S.cache,pendingSuspenseBoundaries:S.pendingSuspenseBoundaries,transitions:S.transitions},r.updateQueue.baseState=m,r.memoizedState=m,r.flags&256){h=Gs(Error(t(423)),r),r=gm(i,r,c,o,h);break e}else if(c!==h){h=Gs(Error(t(424)),r),r=gm(i,r,c,o,h);break e}else for(Wn=mr(r.stateNode.containerInfo.firstChild),Gn=r,Gt=!0,hi=null,o=bp(r,null,c,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ks(),c===h){r=qi(i,r,o);break e}Cn(i,r,c,o)}r=r.child}return r;case 5:return Up(r),i===null&&wu(r),c=r.type,h=r.pendingProps,m=i!==null?i.memoizedProps:null,S=h.children,mu(c,h)?S=null:m!==null&&mu(c,m)&&(r.flags|=32),pm(i,r),Cn(i,r,S,o),r.child;case 6:return i===null&&wu(r),null;case 13:return _m(i,r,o);case 4:return Iu(r,r.stateNode.containerInfo),c=r.pendingProps,i===null?r.child=zs(r,null,c,o):Cn(i,r,c,o),r.child;case 11:return c=r.type,h=r.pendingProps,h=r.elementType===c?h:fi(c,h),um(i,r,c,h,o);case 7:return Cn(i,r,r.pendingProps,o),r.child;case 8:return Cn(i,r,r.pendingProps.children,o),r.child;case 12:return Cn(i,r,r.pendingProps.children,o),r.child;case 10:e:{if(c=r.type._context,h=r.pendingProps,m=r.memoizedProps,S=h.value,kt(vl,c._currentValue),c._currentValue=S,m!==null)if(di(m.value,S)){if(m.children===h.children&&!Dn.current){r=qi(i,r,o);break e}}else for(m=r.child,m!==null&&(m.return=r);m!==null;){var L=m.dependencies;if(L!==null){S=m.child;for(var k=L.firstContext;k!==null;){if(k.context===c){if(m.tag===1){k=Yi(-1,o&-o),k.tag=2;var Q=m.updateQueue;if(Q!==null){Q=Q.shared;var ve=Q.pending;ve===null?k.next=k:(k.next=ve.next,ve.next=k),Q.pending=k}}m.lanes|=o,k=m.alternate,k!==null&&(k.lanes|=o),bu(m.return,o,r),L.lanes|=o;break}k=k.next}}else if(m.tag===10)S=m.type===r.type?null:m.child;else if(m.tag===18){if(S=m.return,S===null)throw Error(t(341));S.lanes|=o,L=S.alternate,L!==null&&(L.lanes|=o),bu(S,o,r),S=m.sibling}else S=m.child;if(S!==null)S.return=m;else for(S=m;S!==null;){if(S===r){S=null;break}if(m=S.sibling,m!==null){m.return=S.return,S=m;break}S=S.return}m=S}Cn(i,r,h.children,o),r=r.child}return r;case 9:return h=r.type,c=r.pendingProps.children,Hs(r,o),h=ei(h),c=c(h),r.flags|=1,Cn(i,r,c,o),r.child;case 14:return c=r.type,h=fi(c,r.pendingProps),h=fi(c.type,h),dm(i,r,c,h,o);case 15:return hm(i,r,r.type,r.pendingProps,o);case 17:return c=r.type,h=r.pendingProps,h=r.elementType===c?h:fi(c,h),Rl(i,r),r.tag=1,Un(c)?(i=!0,ul(r)):i=!1,Hs(r,o),im(r,c,h),Xu(r,c,h,o),$u(null,r,c,!0,i,o);case 19:return ym(i,r,o);case 22:return fm(i,r,o)}throw Error(t(156,r.tag))};function Wm(i,r){return w(i,r)}function Ay(i,r,o,c){this.tag=i,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(i,r,o,c){return new Ay(i,r,o,c)}function md(i){return i=i.prototype,!(!i||!i.isReactComponent)}function Cy(i){if(typeof i=="function")return md(i)?1:0;if(i!=null){if(i=i.$$typeof,i===ce)return 11;if(i===fe)return 14}return 2}function Ar(i,r){var o=i.alternate;return o===null?(o=ii(i.tag,r,i.key,i.mode),o.elementType=i.elementType,o.type=i.type,o.stateNode=i.stateNode,o.alternate=i,i.alternate=o):(o.pendingProps=r,o.type=i.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=i.flags&14680064,o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,r=i.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=i.sibling,o.index=i.index,o.ref=i.ref,o}function zl(i,r,o,c,h,m){var S=2;if(c=i,typeof i=="function")md(i)&&(S=1);else if(typeof i=="string")S=5;else e:switch(i){case V:return as(o.children,h,m,r);case j:S=8,h|=8;break;case b:return i=ii(12,o,r,h|2),i.elementType=b,i.lanes=m,i;case ne:return i=ii(13,o,r,h),i.elementType=ne,i.lanes=m,i;case re:return i=ii(19,o,r,h),i.elementType=re,i.lanes=m,i;case he:return Bl(o,h,m,r);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case C:S=10;break e;case N:S=9;break e;case ce:S=11;break e;case fe:S=14;break e;case se:S=16,c=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return r=ii(S,o,r,h),r.elementType=i,r.type=c,r.lanes=m,r}function as(i,r,o,c){return i=ii(7,i,c,r),i.lanes=o,i}function Bl(i,r,o,c){return i=ii(22,i,c,r),i.elementType=he,i.lanes=o,i.stateNode={isHidden:!1},i}function vd(i,r,o){return i=ii(6,i,null,r),i.lanes=o,i}function gd(i,r,o){return r=ii(4,i.children!==null?i.children:[],i.key,r),r.lanes=o,r.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},r}function Ry(i,r,o,c,h){this.tag=r,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gn(0),this.expirationTimes=gn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function _d(i,r,o,c,h,m,S,L,k){return i=new Ry(i,r,o,L,k),r===1?(r=1,m===!0&&(r|=8)):r=0,m=ii(3,null,null,r),i.current=m,m.stateNode=i,m.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lu(m),i}function by(i,r,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:c==null?null:""+c,children:i,containerInfo:r,implementation:o}}function Xm(i){if(!i)return gr;i=i._reactInternals;e:{if(Hi(i)!==i||i.tag!==1)throw Error(t(170));var r=i;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Un(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(i.tag===1){var o=i.type;if(Un(o))return xp(i,o,r)}return r}function jm(i,r,o,c,h,m,S,L,k){return i=_d(o,c,!0,i,h,m,S,L,k),i.context=Xm(null),o=i.current,c=Rn(),h=wr(o),m=Yi(c,h),m.callback=r??null,yr(o,m,h),i.current.lanes=h,Yt(i,h,c),Fn(i,c),i}function Hl(i,r,o,c){var h=r.current,m=Rn(),S=wr(h);return o=Xm(o),r.context===null?r.context=o:r.pendingContext=o,r=Yi(m,S),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=yr(h,r,S),i!==null&&(vi(i,h,S,m),_l(i,h,S)),S}function Vl(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Ym(i,r){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var o=i.retryLane;i.retryLane=o!==0&&o<r?o:r}}function xd(i,r){Ym(i,r),(i=i.alternate)&&Ym(i,r)}function Py(){return null}var qm=typeof reportError=="function"?reportError:function(i){console.error(i)};function yd(i){this._internalRoot=i}Gl.prototype.render=yd.prototype.render=function(i){var r=this._internalRoot;if(r===null)throw Error(t(409));Hl(i,r,null,null)},Gl.prototype.unmount=yd.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var r=i.containerInfo;rs(function(){Hl(null,i,null,null)}),r[Vi]=null}};function Gl(i){this._internalRoot=i}Gl.prototype.unstable_scheduleHydration=function(i){if(i){var r=Lf();i={blockedOn:null,target:i,priority:r};for(var o=0;o<hr.length&&r!==0&&r<hr[o].priority;o++);hr.splice(o,0,i),o===0&&Uf(i)}};function Ed(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function Wl(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function $m(){}function Ly(i,r,o,c,h){if(h){if(typeof c=="function"){var m=c;c=function(){var Q=Vl(S);m.call(Q)}}var S=jm(r,c,i,0,null,!1,!1,"",$m);return i._reactRootContainer=S,i[Vi]=S.current,Go(i.nodeType===8?i.parentNode:i),rs(),S}for(;h=i.lastChild;)i.removeChild(h);if(typeof c=="function"){var L=c;c=function(){var Q=Vl(k);L.call(Q)}}var k=_d(i,0,!1,null,null,!1,!1,"",$m);return i._reactRootContainer=k,i[Vi]=k.current,Go(i.nodeType===8?i.parentNode:i),rs(function(){Hl(r,k,o,c)}),k}function Xl(i,r,o,c,h){var m=o._reactRootContainer;if(m){var S=m;if(typeof h=="function"){var L=h;h=function(){var k=Vl(S);L.call(k)}}Hl(r,S,i,h)}else S=Ly(o,r,i,h,c);return Vl(S)}bf=function(i){switch(i.tag){case 3:var r=i.stateNode;if(r.current.memoizedState.isDehydrated){var o=en(r.pendingLanes);o!==0&&($r(r,o|1),Fn(r,G()),(xt&6)===0&&(js=G()+500,_r()))}break;case 13:rs(function(){var c=ji(i,1);if(c!==null){var h=Rn();vi(c,i,1,h)}}),xd(i,1)}},jc=function(i){if(i.tag===13){var r=ji(i,134217728);if(r!==null){var o=Rn();vi(r,i,134217728,o)}xd(i,134217728)}},Pf=function(i){if(i.tag===13){var r=wr(i),o=ji(i,r);if(o!==null){var c=Rn();vi(o,i,r,c)}xd(i,r)}},Lf=function(){return ft},If=function(i,r){var o=ft;try{return ft=i,r()}finally{ft=o}},ye=function(i,r,o){switch(r){case"input":if(qe(i,o),r=o.name,o.type==="radio"&&r!=null){for(o=i;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var c=o[r];if(c!==i&&c.form===i.form){var h=ll(c);if(!h)throw Error(t(90));pt(c),qe(c,h)}}}break;case"textarea":M(i,o);break;case"select":r=o.value,r!=null&&zt(i,!!o.multiple,r,!1)}},ot=hd,Ct=rs;var Iy={usingClientEntryPoint:!1,Events:[jo,Ds,ll,ue,Ve,hd]},oa={findFiberByHostInstance:Zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Dy={bundleType:oa.bundleType,version:oa.version,rendererPackageName:oa.rendererPackageName,rendererConfig:oa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Xa(i),i===null?null:i.stateNode},findFiberByHostInstance:oa.findFiberByHostInstance||Py,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jl.isDisabled&&jl.supportsFiber)try{$e=jl.inject(Dy),rt=jl}catch{}}return kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Iy,kn.createPortal=function(i,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ed(r))throw Error(t(200));return by(i,r,null,o)},kn.createRoot=function(i,r){if(!Ed(i))throw Error(t(299));var o=!1,c="",h=qm;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(c=r.identifierPrefix),r.onRecoverableError!==void 0&&(h=r.onRecoverableError)),r=_d(i,1,!1,null,null,o,!1,c,h),i[Vi]=r.current,Go(i.nodeType===8?i.parentNode:i),new yd(r)},kn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var r=i._reactInternals;if(r===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Xa(r),i=i===null?null:i.stateNode,i},kn.flushSync=function(i){return rs(i)},kn.hydrate=function(i,r,o){if(!Wl(r))throw Error(t(200));return Xl(null,i,r,!0,o)},kn.hydrateRoot=function(i,r,o){if(!Ed(i))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,h=!1,m="",S=qm;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(S=o.onRecoverableError)),r=jm(r,null,i,1,o??null,h,!1,m,S),i[Vi]=r.current,Go(i),c)for(i=0;i<c.length;i++)o=c[i],h=o._getVersion,h=h(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,h]:r.mutableSourceEagerHydrationData.push(o,h);return new Gl(r)},kn.render=function(i,r,o){if(!Wl(r))throw Error(t(200));return Xl(null,i,r,!1,o)},kn.unmountComponentAtNode=function(i){if(!Wl(i))throw Error(t(40));return i._reactRootContainer?(rs(function(){Xl(null,null,i,!1,function(){i._reactRootContainer=null,i[Vi]=null})}),!0):!1},kn.unstable_batchedUpdates=hd,kn.unstable_renderSubtreeIntoContainer=function(i,r,o,c){if(!Wl(o))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return Xl(i,r,o,!1,c)},kn.version="18.3.1-next-f1338f8080-20240426",kn}var iv;function Hy(){if(iv)return wd.exports;iv=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),wd.exports=By(),wd.exports}var rv;function Vy(){if(rv)return Yl;rv=1;var n=Hy();return Yl.createRoot=n.createRoot,Yl.hydrateRoot=n.hydrateRoot,Yl}var Gy=Vy();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tf="179",Wy=0,sv=1,Xy=2,hg=1,jy=2,nr=3,Vr=0,zn=1,ir=2,Or=0,mo=1,ov=2,av=3,lv=4,Yy=5,vs=100,qy=101,$y=102,Zy=103,Ky=104,Qy=200,Jy=201,eE=202,tE=203,ih=204,rh=205,nE=206,iE=207,rE=208,sE=209,oE=210,aE=211,lE=212,cE=213,uE=214,sh=0,oh=1,ah=2,xo=3,lh=4,ch=5,uh=6,dh=7,fg=0,dE=1,hE=2,Fr=0,pg=1,fE=2,pE=3,mE=4,vE=5,gE=6,_E=7,mg=300,yo=301,Eo=302,hh=303,fh=304,Dc=306,ph=1e3,_s=1001,mh=1002,wi=1003,xE=1004,ql=1005,Si=1006,Cd=1007,Nr=1008,ar=1009,vg=1010,gg=1011,Ca=1012,nf=1013,xs=1014,rr=1015,Ua=1016,rf=1017,sf=1018,Ra=1020,_g=35902,xg=1021,yg=1022,Mi=1023,ba=1026,Pa=1027,Eg=1028,of=1029,Sg=1030,af=1031,lf=1033,gc=33776,_c=33777,xc=33778,yc=33779,vh=35840,gh=35841,_h=35842,xh=35843,yh=36196,Eh=37492,Sh=37496,Mh=37808,wh=37809,Th=37810,Ah=37811,Ch=37812,Rh=37813,bh=37814,Ph=37815,Lh=37816,Ih=37817,Dh=37818,Uh=37819,Nh=37820,Oh=37821,Ec=36492,Fh=36494,kh=36495,Mg=36283,zh=36284,Bh=36285,Hh=36286,yE=3200,EE=3201,SE=0,ME=1,Ur="",oi="srgb",ys="srgb-linear",Tc="linear",It="srgb",qs=7680,cv=519,wE=512,TE=513,AE=514,wg=515,CE=516,RE=517,bE=518,PE=519,uv=35044,dv="300 es",Ui=2e3,Ac=2001;class wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const a=s[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hv=1234567;const ma=Math.PI/180,La=180/Math.PI;function To(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function cf(n,e){return(n%e+e)%e}function LE(n,e,t,s,a){return s+(n-e)*(a-s)/(t-e)}function IE(n,e,t){return n!==e?(t-n)/(e-n):0}function va(n,e,t){return(1-t)*n+t*e}function DE(n,e,t,s){return va(n,e,1-Math.exp(-t*s))}function UE(n,e=1){return e-Math.abs(cf(n,e*2)-e)}function NE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function OE(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function FE(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kE(n,e){return n+Math.random()*(e-n)}function zE(n){return n*(.5-Math.random())}function BE(n){n!==void 0&&(hv=n);let e=hv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function HE(n){return n*ma}function VE(n){return n*La}function GE(n){return(n&n-1)===0&&n!==0}function WE(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function XE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jE(n,e,t,s,a){const l=Math.cos,u=Math.sin,d=l(t/2),p=u(t/2),f=l((e+s)/2),v=u((e+s)/2),g=l((e-s)/2),x=u((e-s)/2),y=l((s-e)/2),T=u((s-e)/2);switch(a){case"XYX":n.set(d*v,p*g,p*x,d*f);break;case"YZY":n.set(p*x,d*v,p*g,d*f);break;case"ZXZ":n.set(p*g,p*x,d*v,d*f);break;case"XZX":n.set(d*v,p*T,p*y,d*f);break;case"YXY":n.set(p*y,d*v,p*T,d*f);break;case"ZYZ":n.set(p*T,p*y,d*v,d*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function co(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const bt={DEG2RAD:ma,RAD2DEG:La,generateUUID:To,clamp:mt,euclideanModulo:cf,mapLinear:LE,inverseLerp:IE,lerp:va,damp:DE,pingpong:UE,smoothstep:NE,smootherstep:OE,randInt:FE,randFloat:kE,randFloatSpread:zE,seededRandom:BE,degToRad:HE,radToDeg:VE,isPowerOfTwo:GE,ceilPowerOfTwo:WE,floorPowerOfTwo:XE,setQuaternionFromProperEuler:jE,normalize:bn,denormalize:co};class Pt{constructor(e=0,t=0){Pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(mt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*a+e.x,this.y=l*a+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ao{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,u,d){let p=s[a+0],f=s[a+1],v=s[a+2],g=s[a+3];const x=l[u+0],y=l[u+1],T=l[u+2],A=l[u+3];if(d===0){e[t+0]=p,e[t+1]=f,e[t+2]=v,e[t+3]=g;return}if(d===1){e[t+0]=x,e[t+1]=y,e[t+2]=T,e[t+3]=A;return}if(g!==A||p!==x||f!==y||v!==T){let E=1-d;const _=p*x+f*y+v*T+g*A,O=_>=0?1:-1,I=1-_*_;if(I>Number.EPSILON){const B=Math.sqrt(I),F=Math.atan2(B,_*O);E=Math.sin(E*F)/B,d=Math.sin(d*F)/B}const R=d*O;if(p=p*E+x*R,f=f*E+y*R,v=v*E+T*R,g=g*E+A*R,E===1-d){const B=1/Math.sqrt(p*p+f*f+v*v+g*g);p*=B,f*=B,v*=B,g*=B}}e[t]=p,e[t+1]=f,e[t+2]=v,e[t+3]=g}static multiplyQuaternionsFlat(e,t,s,a,l,u){const d=s[a],p=s[a+1],f=s[a+2],v=s[a+3],g=l[u],x=l[u+1],y=l[u+2],T=l[u+3];return e[t]=d*T+v*g+p*y-f*x,e[t+1]=p*T+v*x+f*g-d*y,e[t+2]=f*T+v*y+d*x-p*g,e[t+3]=v*T-d*g-p*x-f*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,p=Math.sin,f=d(s/2),v=d(a/2),g=d(l/2),x=p(s/2),y=p(a/2),T=p(l/2);switch(u){case"XYZ":this._x=x*v*g+f*y*T,this._y=f*y*g-x*v*T,this._z=f*v*T+x*y*g,this._w=f*v*g-x*y*T;break;case"YXZ":this._x=x*v*g+f*y*T,this._y=f*y*g-x*v*T,this._z=f*v*T-x*y*g,this._w=f*v*g+x*y*T;break;case"ZXY":this._x=x*v*g-f*y*T,this._y=f*y*g+x*v*T,this._z=f*v*T+x*y*g,this._w=f*v*g-x*y*T;break;case"ZYX":this._x=x*v*g-f*y*T,this._y=f*y*g+x*v*T,this._z=f*v*T-x*y*g,this._w=f*v*g+x*y*T;break;case"YZX":this._x=x*v*g+f*y*T,this._y=f*y*g+x*v*T,this._z=f*v*T-x*y*g,this._w=f*v*g-x*y*T;break;case"XZY":this._x=x*v*g-f*y*T,this._y=f*y*g-x*v*T,this._z=f*v*T+x*y*g,this._w=f*v*g+x*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],u=t[1],d=t[5],p=t[9],f=t[2],v=t[6],g=t[10],x=s+d+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(v-p)*y,this._y=(l-f)*y,this._z=(u-a)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(v-p)/y,this._x=.25*y,this._y=(a+u)/y,this._z=(l+f)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(l-f)/y,this._x=(a+u)/y,this._y=.25*y,this._z=(p+v)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(u-a)/y,this._x=(l+f)/y,this._y=(p+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,u=e._w,d=t._x,p=t._y,f=t._z,v=t._w;return this._x=s*v+u*d+a*f-l*p,this._y=a*v+u*p+l*d-s*f,this._z=l*v+u*f+s*p-a*d,this._w=u*v-s*d-a*p-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+s*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=s,this._y=a,this._z=l,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*s+t*this._x,this._y=y*a+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const f=Math.sqrt(p),v=Math.atan2(f,d),g=Math.sin((1-t)*v)/f,x=Math.sin(t*v)/f;return this._w=u*g+this._w*x,this._x=s*g+this._x*x,this._y=a*g+this._y*x,this._z=l*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,s=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fv.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,u=e.y,d=e.z,p=e.w,f=2*(u*a-d*s),v=2*(d*t-l*a),g=2*(l*s-u*t);return this.x=t+p*f+u*g-d*v,this.y=s+p*v+d*f-l*g,this.z=a+p*g+l*v-u*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,u=t.x,d=t.y,p=t.z;return this.x=a*p-l*d,this.y=l*u-s*p,this.z=s*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Rd.copy(this).projectOnVector(e),this.sub(Rd)}reflect(e){return this.sub(Rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(mt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rd=new K,fv=new Ao;class ct{constructor(e,t,s,a,l,u,d,p,f){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,d,p,f)}set(e,t,s,a,l,u,d,p,f){const v=this.elements;return v[0]=e,v[1]=a,v[2]=d,v[3]=t,v[4]=l,v[5]=p,v[6]=s,v[7]=u,v[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],d=s[3],p=s[6],f=s[1],v=s[4],g=s[7],x=s[2],y=s[5],T=s[8],A=a[0],E=a[3],_=a[6],O=a[1],I=a[4],R=a[7],B=a[2],F=a[5],V=a[8];return l[0]=u*A+d*O+p*B,l[3]=u*E+d*I+p*F,l[6]=u*_+d*R+p*V,l[1]=f*A+v*O+g*B,l[4]=f*E+v*I+g*F,l[7]=f*_+v*R+g*V,l[2]=x*A+y*O+T*B,l[5]=x*E+y*I+T*F,l[8]=x*_+y*R+T*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],d=e[5],p=e[6],f=e[7],v=e[8];return t*u*v-t*d*f-s*l*v+s*d*p+a*l*f-a*u*p}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],d=e[5],p=e[6],f=e[7],v=e[8],g=v*u-d*f,x=d*p-v*l,y=f*l-u*p,T=t*g+s*x+a*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=g*A,e[1]=(a*f-v*s)*A,e[2]=(d*s-a*u)*A,e[3]=x*A,e[4]=(v*t-a*p)*A,e[5]=(a*l-d*t)*A,e[6]=y*A,e[7]=(s*p-f*t)*A,e[8]=(u*t-s*l)*A,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,u,d){const p=Math.cos(l),f=Math.sin(l);return this.set(s*p,s*f,-s*(p*u+f*d)+u+e,-a*f,a*p,-a*(-f*u+p*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(bd.makeScale(e,t)),this}rotate(e){return this.premultiply(bd.makeRotation(-e)),this}translate(e,t){return this.premultiply(bd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bd=new ct;function Tg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function YE(){const n=Ia("canvas");return n.style.display="block",n}const pv={};function vo(n){n in pv||(pv[n]=!0,console.warn(n))}function qE(n,e,t){return new Promise(function(s,a){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const mv=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vv=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const n={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===It&&(a.r=sr(a.r),a.g=sr(a.g),a.b=sr(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===It&&(a.r=go(a.r),a.g=go(a.g),a.b=go(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ur?Tc:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[ys]:{primaries:e,whitePoint:s,transfer:Tc,toXYZ:mv,fromXYZ:vv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:s,transfer:It,toXYZ:mv,fromXYZ:vv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}const yt=$E();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let $s;class ZE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{$s===void 0&&($s=Ia("canvas")),$s.width=e.width,$s.height=e.height;const a=$s.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),s=$s}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=sr(l[u]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(sr(t[s]/255)*255):t[s]=sr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let KE=0;class uf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=To(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(Pd(a[u].image)):l.push(Pd(a[u]))}else l=Pd(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function Pd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ZE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let QE=0;const Ld=new K;class In extends wo{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,s=_s,a=_s,l=Si,u=Nr,d=Mi,p=ar,f=In.DEFAULT_ANISOTROPY,v=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=To(),this.name="",this.source=new uf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=f,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&s&&a.isVector2&&s.isVector2||a&&s&&a.isVector3&&s.isVector3||a&&s&&a.isMatrix3&&s.isMatrix3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ph:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ph:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=mg;In.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,s=0,a=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const p=e.elements,f=p[0],v=p[4],g=p[8],x=p[1],y=p[5],T=p[9],A=p[2],E=p[6],_=p[10];if(Math.abs(v-x)<.01&&Math.abs(g-A)<.01&&Math.abs(T-E)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+A)<.1&&Math.abs(T+E)<.1&&Math.abs(f+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(f+1)/2,R=(y+1)/2,B=(_+1)/2,F=(v+x)/4,V=(g+A)/4,j=(T+E)/4;return I>R&&I>B?I<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(I),a=F/s,l=V/s):R>B?R<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(R),s=F/a,l=j/a):B<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(B),s=V/l,a=j/l),this.set(s,a,l,t),this}let O=Math.sqrt((E-T)*(E-T)+(g-A)*(g-A)+(x-v)*(x-v));return Math.abs(O)<.001&&(O=1),this.x=(E-T)/O,this.y=(g-A)/O,this.z=(x-v)/O,this.w=Math.acos((f+y+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class JE extends wo{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const a={width:e,height:t,depth:s.depth},l=new In(a);this.textures=[];const u=s.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=s,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new uf(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gr extends JE{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Ag extends In{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=wi,this.minFilter=wi,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class eS extends In{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=wi,this.minFilter=wi,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Co{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,gi):gi.fromBufferAttribute(l,u),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),$l.copy(s.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),Zl.subVectors(this.max,la),Zs.subVectors(e.a,la),Ks.subVectors(e.b,la),Qs.subVectors(e.c,la),Rr.subVectors(Ks,Zs),br.subVectors(Qs,Ks),ls.subVectors(Zs,Qs);let t=[0,-Rr.z,Rr.y,0,-br.z,br.y,0,-ls.z,ls.y,Rr.z,0,-Rr.x,br.z,0,-br.x,ls.z,0,-ls.x,-Rr.y,Rr.x,0,-br.y,br.x,0,-ls.y,ls.x,0];return!Id(t,Zs,Ks,Qs,Zl)||(t=[1,0,0,0,1,0,0,0,1],!Id(t,Zs,Ks,Qs,Zl))?!1:(Kl.crossVectors(Rr,br),t=[Kl.x,Kl.y,Kl.z],Id(t,Zs,Ks,Qs,Zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new K,new K,new K,new K,new K,new K,new K,new K],gi=new K,$l=new Co,Zs=new K,Ks=new K,Qs=new K,Rr=new K,br=new K,ls=new K,la=new K,Zl=new K,Kl=new K,cs=new K;function Id(n,e,t,s,a){for(let l=0,u=n.length-3;l<=u;l+=3){cs.fromArray(n,l);const d=a.x*Math.abs(cs.x)+a.y*Math.abs(cs.y)+a.z*Math.abs(cs.z),p=e.dot(cs),f=t.dot(cs),v=s.dot(cs);if(Math.max(-Math.max(p,f,v),Math.min(p,f,v))>d)return!1}return!0}const tS=new Co,ca=new K,Dd=new K;class df{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):tS.setFromPoints(e).getCenter(s);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);const t=ca.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(ca,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(Dd)),this.expandByPoint(ca.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ki=new K,Ud=new K,Ql=new K,Pr=new K,Nd=new K,Jl=new K,Od=new K;class Cg{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){Ud.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Ud);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Ql),d=Pr.dot(this.direction),p=-Pr.dot(Ql),f=Pr.lengthSq(),v=Math.abs(1-u*u);let g,x,y,T;if(v>0)if(g=u*p-d,x=u*d-p,T=l*v,g>=0)if(x>=-T)if(x<=T){const A=1/v;g*=A,x*=A,y=g*(g+u*x+2*d)+x*(u*g+x+2*p)+f}else x=l,g=Math.max(0,-(u*x+d)),y=-g*g+x*(x+2*p)+f;else x=-l,g=Math.max(0,-(u*x+d)),y=-g*g+x*(x+2*p)+f;else x<=-T?(g=Math.max(0,-(-u*l+d)),x=g>0?-l:Math.min(Math.max(-l,-p),l),y=-g*g+x*(x+2*p)+f):x<=T?(g=0,x=Math.min(Math.max(-l,-p),l),y=x*(x+2*p)+f):(g=Math.max(0,-(u*l+d)),x=g>0?l:Math.min(Math.max(-l,-p),l),y=-g*g+x*(x+2*p)+f);else x=u>0?-l:l,g=Math.max(0,-(u*x+d)),y=-g*g+x*(x+2*p)+f;return s&&s.copy(this.origin).addScaledVector(this.direction,g),a&&a.copy(Ud).addScaledVector(Ql,x),y}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const s=Ki.dot(this.direction),a=Ki.dot(Ki)-s*s,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=s-u,p=s+u;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,u,d,p;const f=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return f>=0?(s=(e.min.x-x.x)*f,a=(e.max.x-x.x)*f):(s=(e.max.x-x.x)*f,a=(e.min.x-x.x)*f),v>=0?(l=(e.min.y-x.y)*v,u=(e.max.y-x.y)*v):(l=(e.max.y-x.y)*v,u=(e.min.y-x.y)*v),s>u||l>a||((l>s||isNaN(s))&&(s=l),(u<a||isNaN(a))&&(a=u),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),s>p||d>a)||((d>s||s!==s)&&(s=d),(p<a||a!==a)&&(a=p),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,s,a,l){Nd.subVectors(t,e),Jl.subVectors(s,e),Od.crossVectors(Nd,Jl);let u=this.direction.dot(Od),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Pr.subVectors(this.origin,e);const p=d*this.direction.dot(Jl.crossVectors(Pr,Jl));if(p<0)return null;const f=d*this.direction.dot(Nd.cross(Pr));if(f<0||p+f>u)return null;const v=-d*Pr.dot(Od);return v<0?null:this.at(v/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(e,t,s,a,l,u,d,p,f,v,g,x,y,T,A,E){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,d,p,f,v,g,x,y,T,A,E)}set(e,t,s,a,l,u,d,p,f,v,g,x,y,T,A,E){const _=this.elements;return _[0]=e,_[4]=t,_[8]=s,_[12]=a,_[1]=l,_[5]=u,_[9]=d,_[13]=p,_[2]=f,_[6]=v,_[10]=g,_[14]=x,_[3]=y,_[7]=T,_[11]=A,_[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,a=1/Js.setFromMatrixColumn(e,0).length(),l=1/Js.setFromMatrixColumn(e,1).length(),u=1/Js.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,u=Math.cos(s),d=Math.sin(s),p=Math.cos(a),f=Math.sin(a),v=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const x=u*v,y=u*g,T=d*v,A=d*g;t[0]=p*v,t[4]=-p*g,t[8]=f,t[1]=y+T*f,t[5]=x-A*f,t[9]=-d*p,t[2]=A-x*f,t[6]=T+y*f,t[10]=u*p}else if(e.order==="YXZ"){const x=p*v,y=p*g,T=f*v,A=f*g;t[0]=x+A*d,t[4]=T*d-y,t[8]=u*f,t[1]=u*g,t[5]=u*v,t[9]=-d,t[2]=y*d-T,t[6]=A+x*d,t[10]=u*p}else if(e.order==="ZXY"){const x=p*v,y=p*g,T=f*v,A=f*g;t[0]=x-A*d,t[4]=-u*g,t[8]=T+y*d,t[1]=y+T*d,t[5]=u*v,t[9]=A-x*d,t[2]=-u*f,t[6]=d,t[10]=u*p}else if(e.order==="ZYX"){const x=u*v,y=u*g,T=d*v,A=d*g;t[0]=p*v,t[4]=T*f-y,t[8]=x*f+A,t[1]=p*g,t[5]=A*f+x,t[9]=y*f-T,t[2]=-f,t[6]=d*p,t[10]=u*p}else if(e.order==="YZX"){const x=u*p,y=u*f,T=d*p,A=d*f;t[0]=p*v,t[4]=A-x*g,t[8]=T*g+y,t[1]=g,t[5]=u*v,t[9]=-d*v,t[2]=-f*v,t[6]=y*g+T,t[10]=x-A*g}else if(e.order==="XZY"){const x=u*p,y=u*f,T=d*p,A=d*f;t[0]=p*v,t[4]=-g,t[8]=f*v,t[1]=x*g+A,t[5]=u*v,t[9]=y*g-T,t[2]=T*g-y,t[6]=d*v,t[10]=A*g+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nS,e,iS)}lookAt(e,t,s){const a=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Lr.crossVectors(s,jn),Lr.lengthSq()===0&&(Math.abs(s.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Lr.crossVectors(s,jn)),Lr.normalize(),ec.crossVectors(jn,Lr),a[0]=Lr.x,a[4]=ec.x,a[8]=jn.x,a[1]=Lr.y,a[5]=ec.y,a[9]=jn.y,a[2]=Lr.z,a[6]=ec.z,a[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],d=s[4],p=s[8],f=s[12],v=s[1],g=s[5],x=s[9],y=s[13],T=s[2],A=s[6],E=s[10],_=s[14],O=s[3],I=s[7],R=s[11],B=s[15],F=a[0],V=a[4],j=a[8],b=a[12],C=a[1],N=a[5],ce=a[9],ne=a[13],re=a[2],fe=a[6],se=a[10],he=a[14],z=a[3],ae=a[7],ie=a[11],D=a[15];return l[0]=u*F+d*C+p*re+f*z,l[4]=u*V+d*N+p*fe+f*ae,l[8]=u*j+d*ce+p*se+f*ie,l[12]=u*b+d*ne+p*he+f*D,l[1]=v*F+g*C+x*re+y*z,l[5]=v*V+g*N+x*fe+y*ae,l[9]=v*j+g*ce+x*se+y*ie,l[13]=v*b+g*ne+x*he+y*D,l[2]=T*F+A*C+E*re+_*z,l[6]=T*V+A*N+E*fe+_*ae,l[10]=T*j+A*ce+E*se+_*ie,l[14]=T*b+A*ne+E*he+_*D,l[3]=O*F+I*C+R*re+B*z,l[7]=O*V+I*N+R*fe+B*ae,l[11]=O*j+I*ce+R*se+B*ie,l[15]=O*b+I*ne+R*he+B*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],u=e[1],d=e[5],p=e[9],f=e[13],v=e[2],g=e[6],x=e[10],y=e[14],T=e[3],A=e[7],E=e[11],_=e[15];return T*(+l*p*g-a*f*g-l*d*x+s*f*x+a*d*y-s*p*y)+A*(+t*p*y-t*f*x+l*u*x-a*u*y+a*f*v-l*p*v)+E*(+t*f*g-t*d*y-l*u*g+s*u*y+l*d*v-s*f*v)+_*(-a*d*v-t*p*g+t*d*x+a*u*g-s*u*x+s*p*v)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],d=e[5],p=e[6],f=e[7],v=e[8],g=e[9],x=e[10],y=e[11],T=e[12],A=e[13],E=e[14],_=e[15],O=g*E*f-A*x*f+A*p*y-d*E*y-g*p*_+d*x*_,I=T*x*f-v*E*f-T*p*y+u*E*y+v*p*_-u*x*_,R=v*A*f-T*g*f+T*d*y-u*A*y-v*d*_+u*g*_,B=T*g*p-v*A*p-T*d*x+u*A*x+v*d*E-u*g*E,F=t*O+s*I+a*R+l*B;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/F;return e[0]=O*V,e[1]=(A*x*l-g*E*l-A*a*y+s*E*y+g*a*_-s*x*_)*V,e[2]=(d*E*l-A*p*l+A*a*f-s*E*f-d*a*_+s*p*_)*V,e[3]=(g*p*l-d*x*l-g*a*f+s*x*f+d*a*y-s*p*y)*V,e[4]=I*V,e[5]=(v*E*l-T*x*l+T*a*y-t*E*y-v*a*_+t*x*_)*V,e[6]=(T*p*l-u*E*l-T*a*f+t*E*f+u*a*_-t*p*_)*V,e[7]=(u*x*l-v*p*l+v*a*f-t*x*f-u*a*y+t*p*y)*V,e[8]=R*V,e[9]=(T*g*l-v*A*l-T*s*y+t*A*y+v*s*_-t*g*_)*V,e[10]=(u*A*l-T*d*l+T*s*f-t*A*f-u*s*_+t*d*_)*V,e[11]=(v*d*l-u*g*l-v*s*f+t*g*f+u*s*y-t*d*y)*V,e[12]=B*V,e[13]=(v*A*a-T*g*a+T*s*x-t*A*x-v*s*E+t*g*E)*V,e[14]=(T*d*a-u*A*a-T*s*p+t*A*p+u*s*E-t*d*E)*V,e[15]=(u*g*a-v*d*a+v*s*p-t*g*p-u*s*x+t*d*x)*V,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,u=e.x,d=e.y,p=e.z,f=l*u,v=l*d;return this.set(f*u+s,f*d-a*p,f*p+a*d,0,f*d+a*p,v*d+s,v*p-a*u,0,f*p-a*d,v*p+a*u,l*p*p+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,u){return this.set(1,s,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,u=t._y,d=t._z,p=t._w,f=l+l,v=u+u,g=d+d,x=l*f,y=l*v,T=l*g,A=u*v,E=u*g,_=d*g,O=p*f,I=p*v,R=p*g,B=s.x,F=s.y,V=s.z;return a[0]=(1-(A+_))*B,a[1]=(y+R)*B,a[2]=(T-I)*B,a[3]=0,a[4]=(y-R)*F,a[5]=(1-(x+_))*F,a[6]=(E+O)*F,a[7]=0,a[8]=(T+I)*V,a[9]=(E-O)*V,a[10]=(1-(x+A))*V,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;let l=Js.set(a[0],a[1],a[2]).length();const u=Js.set(a[4],a[5],a[6]).length(),d=Js.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],_i.copy(this);const f=1/l,v=1/u,g=1/d;return _i.elements[0]*=f,_i.elements[1]*=f,_i.elements[2]*=f,_i.elements[4]*=v,_i.elements[5]*=v,_i.elements[6]*=v,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,t.setFromRotationMatrix(_i),s.x=l,s.y=u,s.z=d,this}makePerspective(e,t,s,a,l,u,d=Ui,p=!1){const f=this.elements,v=2*l/(t-e),g=2*l/(s-a),x=(t+e)/(t-e),y=(s+a)/(s-a);let T,A;if(p)T=l/(u-l),A=u*l/(u-l);else if(d===Ui)T=-(u+l)/(u-l),A=-2*u*l/(u-l);else if(d===Ac)T=-u/(u-l),A=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=v,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=g,f[9]=y,f[13]=0,f[2]=0,f[6]=0,f[10]=T,f[14]=A,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,s,a,l,u,d=Ui,p=!1){const f=this.elements,v=2/(t-e),g=2/(s-a),x=-(t+e)/(t-e),y=-(s+a)/(s-a);let T,A;if(p)T=1/(u-l),A=u/(u-l);else if(d===Ui)T=-2/(u-l),A=-(u+l)/(u-l);else if(d===Ac)T=-1/(u-l),A=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=v,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=g,f[9]=0,f[13]=y,f[2]=0,f[6]=0,f[10]=T,f[14]=A,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Js=new K,_i=new Zt,nS=new K(0,0,0),iS=new K(1,1,1),Lr=new K,ec=new K,jn=new K,gv=new Zt,_v=new Ao;class zi{constructor(e=0,t=0,s=0,a=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],p=a[1],f=a[5],v=a[9],g=a[2],x=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,f)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(mt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-mt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,f),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return gv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gv,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _v.setFromEuler(this),this.setFromQuaternion(_v,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class hf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rS=0;const xv=new K,eo=new Ao,Qi=new Zt,tc=new K,ua=new K,sS=new K,oS=new Ao,yv=new K(1,0,0),Ev=new K(0,1,0),Sv=new K(0,0,1),Mv={type:"added"},aS={type:"removed"},to={type:"childadded",child:null},Fd={type:"childremoved",child:null};class Zn extends wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rS++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();const e=new K,t=new zi,s=new Ao,a=new K(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ct}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(yv,e)}rotateY(e){return this.rotateOnAxis(Ev,e)}rotateZ(e){return this.rotateOnAxis(Sv,e)}translateOnAxis(e,t){return xv.copy(e).applyQuaternion(this.quaternion),this.position.add(xv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yv,e)}translateY(e){return this.translateOnAxis(Ev,e)}translateZ(e){return this.translateOnAxis(Sv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?tc.copy(e):tc.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ua,tc,this.up):Qi.lookAt(tc,ua,this.up),this.quaternion.setFromRotationMatrix(Qi),a&&(Qi.extractRotation(a.matrixWorld),eo.setFromRotationMatrix(Qi),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mv),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(aS),Fd.child=e,this.dispatchEvent(Fd),Fd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mv),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,sS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,oS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let f=0,v=p.length;f<v;f++){const g=p[f];l(e.shapes,g)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,f=this.material.length;p<f;p++)d.push(l(e.materials,this.material[p]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];a.animations.push(l(e.animations,p))}}if(t){const d=u(e.geometries),p=u(e.materials),f=u(e.textures),v=u(e.images),g=u(e.shapes),x=u(e.skeletons),y=u(e.animations),T=u(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),f.length>0&&(s.textures=f),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),T.length>0&&(s.nodes=T)}return s.object=a,s;function u(d){const p=[];for(const f in d){const v=d[f];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}Zn.DEFAULT_UP=new K(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new K,Ji=new K,kd=new K,er=new K,no=new K,io=new K,wv=new K,zd=new K,Bd=new K,Hd=new K,Vd=new $t,Gd=new $t,Wd=new $t;class Ei{constructor(e=new K,t=new K,s=new K){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),xi.subVectors(e,t),a.cross(xi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){xi.subVectors(a,t),Ji.subVectors(s,t),kd.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(Ji),p=xi.dot(kd),f=Ji.dot(Ji),v=Ji.dot(kd),g=u*f-d*d;if(g===0)return l.set(0,0,0),null;const x=1/g,y=(f*p-d*v)*x,T=(u*v-d*p)*x;return l.set(1-y-T,T,y)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,s,a,l,u,d,p){return this.getBarycoord(e,t,s,a,er)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,er.x),p.addScaledVector(u,er.y),p.addScaledVector(d,er.z),p)}static getInterpolatedAttribute(e,t,s,a,l,u){return Vd.setScalar(0),Gd.setScalar(0),Wd.setScalar(0),Vd.fromBufferAttribute(e,t),Gd.fromBufferAttribute(e,s),Wd.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Vd,l.x),u.addScaledVector(Gd,l.y),u.addScaledVector(Wd,l.z),u}static isFrontFacing(e,t,s,a){return xi.subVectors(s,t),Ji.subVectors(e,t),xi.cross(Ji).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,a,l){return Ei.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let u,d;no.subVectors(a,s),io.subVectors(l,s),zd.subVectors(e,s);const p=no.dot(zd),f=io.dot(zd);if(p<=0&&f<=0)return t.copy(s);Bd.subVectors(e,a);const v=no.dot(Bd),g=io.dot(Bd);if(v>=0&&g<=v)return t.copy(a);const x=p*g-v*f;if(x<=0&&p>=0&&v<=0)return u=p/(p-v),t.copy(s).addScaledVector(no,u);Hd.subVectors(e,l);const y=no.dot(Hd),T=io.dot(Hd);if(T>=0&&y<=T)return t.copy(l);const A=y*f-p*T;if(A<=0&&f>=0&&T<=0)return d=f/(f-T),t.copy(s).addScaledVector(io,d);const E=v*T-y*g;if(E<=0&&g-v>=0&&y-T>=0)return wv.subVectors(l,a),d=(g-v)/(g-v+(y-T)),t.copy(a).addScaledVector(wv,d);const _=1/(E+A+x);return u=A*_,d=x*_,t.copy(s).addScaledVector(no,u).addScaledVector(io,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Xd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Dt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,s,a=yt.workingColorSpace){return this.r=e,this.g=t,this.b=s,yt.colorSpaceToWorking(this,a),this}setHSL(e,t,s,a=yt.workingColorSpace){if(e=cf(e,1),t=mt(t,0,1),s=mt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=Xd(u,l,e+1/3),this.g=Xd(u,l,e),this.b=Xd(u,l,e-1/3)}return yt.colorSpaceToWorking(this,a),this}setStyle(e,t=oi){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const s=Rg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return yt.workingToColorSpace(wn.copy(this),e),Math.round(mt(wn.r*255,0,255))*65536+Math.round(mt(wn.g*255,0,255))*256+Math.round(mt(wn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(wn.copy(this),t);const s=wn.r,a=wn.g,l=wn.b,u=Math.max(s,a,l),d=Math.min(s,a,l);let p,f;const v=(d+u)/2;if(d===u)p=0,f=0;else{const g=u-d;switch(f=v<=.5?g/(u+d):g/(2-u-d),u){case s:p=(a-l)/g+(a<l?6:0);break;case a:p=(l-s)/g+2;break;case l:p=(s-a)/g+4;break}p/=6}return e.h=p,e.s=f,e.l=v,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=oi){yt.workingToColorSpace(wn.copy(this),e);const t=wn.r,s=wn.g,a=wn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(nc);const s=va(Ir.h,nc.h,t),a=va(Ir.s,nc.s,t),l=va(Ir.l,nc.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Dt;Dt.NAMES=Rg;let lS=0;class Uc extends wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=To(),this.name="",this.type="Material",this.blending=mo,this.side=Vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=rh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(s.blending=this.blending),this.side!==Vr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ih&&(s.blendSrc=this.blendSrc),this.blendDst!==rh&&(s.blendDst=this.blendDst),this.blendEquation!==vs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==xo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const u=[];for(const d in l){const p=l[d];delete p.metadata,u.push(p)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Na extends Uc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=fg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new K,ic=new Pt;let cS=0;class Fi{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=uv,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=co(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=bn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=co(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=co(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=co(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=co(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),s=bn(s,this.array),a=bn(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),s=bn(s,this.array),a=bn(a,this.array),l=bn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uv&&(e.usage=this.usage),e}}class bg extends Fi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Pg extends Fi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class ki extends Fi{constructor(e,t,s){super(new Float32Array(e),t,s)}}let uS=0;const ri=new Zt,jd=new Zn,ro=new K,Yn=new Co,da=new Co,cn=new K;class jr extends wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uS++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tg(e)?Pg:bg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new ct().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,s){return ri.makeTranslation(e,t,s),this.applyMatrix4(ri),this}scale(e,t,s){return ri.makeScale(e,t,s),this.applyMatrix4(ri),this}lookAt(e){return jd.lookAt(e),jd.updateMatrix(),this.applyMatrix4(jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new ki(s,3))}else{const s=Math.min(e.length,t.count);for(let a=0;a<s;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Co);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new df);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const s=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];da.setFromBufferAttribute(d),this.morphTargetsRelative?(cn.addVectors(Yn.min,da.min),Yn.expandByPoint(cn),cn.addVectors(Yn.max,da.max),Yn.expandByPoint(cn)):(Yn.expandByPoint(da.min),Yn.expandByPoint(da.max))}Yn.getCenter(s);let a=0;for(let l=0,u=e.count;l<u;l++)cn.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared(cn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],p=this.morphTargetsRelative;for(let f=0,v=d.count;f<v;f++)cn.fromBufferAttribute(d,f),p&&(ro.fromBufferAttribute(e,f),cn.add(ro)),a=Math.max(a,s.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fi(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),d=[],p=[];for(let j=0;j<s.count;j++)d[j]=new K,p[j]=new K;const f=new K,v=new K,g=new K,x=new Pt,y=new Pt,T=new Pt,A=new K,E=new K;function _(j,b,C){f.fromBufferAttribute(s,j),v.fromBufferAttribute(s,b),g.fromBufferAttribute(s,C),x.fromBufferAttribute(l,j),y.fromBufferAttribute(l,b),T.fromBufferAttribute(l,C),v.sub(f),g.sub(f),y.sub(x),T.sub(x);const N=1/(y.x*T.y-T.x*y.y);isFinite(N)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(N),E.copy(g).multiplyScalar(y.x).addScaledVector(v,-T.x).multiplyScalar(N),d[j].add(A),d[b].add(A),d[C].add(A),p[j].add(E),p[b].add(E),p[C].add(E))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let j=0,b=O.length;j<b;++j){const C=O[j],N=C.start,ce=C.count;for(let ne=N,re=N+ce;ne<re;ne+=3)_(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const I=new K,R=new K,B=new K,F=new K;function V(j){B.fromBufferAttribute(a,j),F.copy(B);const b=d[j];I.copy(b),I.sub(B.multiplyScalar(B.dot(b))).normalize(),R.crossVectors(F,b);const N=R.dot(p[j])<0?-1:1;u.setXYZW(j,I.x,I.y,I.z,N)}for(let j=0,b=O.length;j<b;++j){const C=O[j],N=C.start,ce=C.count;for(let ne=N,re=N+ce;ne<re;ne+=3)V(e.getX(ne+0)),V(e.getX(ne+1)),V(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Fi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const a=new K,l=new K,u=new K,d=new K,p=new K,f=new K,v=new K,g=new K;if(e)for(let x=0,y=e.count;x<y;x+=3){const T=e.getX(x+0),A=e.getX(x+1),E=e.getX(x+2);a.fromBufferAttribute(t,T),l.fromBufferAttribute(t,A),u.fromBufferAttribute(t,E),v.subVectors(u,l),g.subVectors(a,l),v.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,E),d.add(v),p.add(v),f.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(E,f.x,f.y,f.z)}else for(let x=0,y=t.count;x<y;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),v.subVectors(u,l),g.subVectors(a,l),v.cross(g),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(d,p){const f=d.array,v=d.itemSize,g=d.normalized,x=new f.constructor(p.length*v);let y=0,T=0;for(let A=0,E=p.length;A<E;A++){d.isInterleavedBufferAttribute?y=p[A]*d.data.stride+d.offset:y=p[A]*v;for(let _=0;_<v;_++)x[T++]=f[y++]}return new Fi(x,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jr,s=this.index.array,a=this.attributes;for(const d in a){const p=a[d],f=e(p,s);t.setAttribute(d,f)}const l=this.morphAttributes;for(const d in l){const p=[],f=l[d];for(let v=0,g=f.length;v<g;v++){const x=f[v],y=e(x,s);p.push(y)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,p=u.length;d<p;d++){const f=u[d];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const f in p)p[f]!==void 0&&(e[f]=p[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const p in s){const f=s[p];e.data.attributes[p]=f.toJSON(e.data)}const a={};let l=!1;for(const p in this.morphAttributes){const f=this.morphAttributes[p],v=[];for(let g=0,x=f.length;g<x;g++){const y=f[g];v.push(y.toJSON(e.data))}v.length>0&&(a[p]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const a=e.attributes;for(const f in a){const v=a[f];this.setAttribute(f,v.clone(t))}const l=e.morphAttributes;for(const f in l){const v=[],g=l[f];for(let x=0,y=g.length;x<y;x++)v.push(g[x].clone(t));this.morphAttributes[f]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let f=0,v=u.length;f<v;f++){const g=u[f];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tv=new Zt,us=new Cg,rc=new df,Av=new K,sc=new K,oc=new K,ac=new K,Yd=new K,lc=new K,Cv=new K,cc=new K;class li extends Zn{constructor(e=new jr,t=new Na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){lc.set(0,0,0);for(let p=0,f=l.length;p<f;p++){const v=d[p],g=l[p];v!==0&&(Yd.fromBufferAttribute(g,e),u?lc.addScaledVector(Yd,v):lc.addScaledVector(Yd.sub(t),v))}t.add(lc)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(l),us.copy(e.ray).recast(e.near),!(rc.containsPoint(us.origin)===!1&&(us.intersectSphere(rc,Av)===null||us.origin.distanceToSquared(Av)>(e.far-e.near)**2))&&(Tv.copy(l).invert(),us.copy(e.ray).applyMatrix4(Tv),!(s.boundingBox!==null&&us.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,s){let a;const l=this.geometry,u=this.material,d=l.index,p=l.attributes.position,f=l.attributes.uv,v=l.attributes.uv1,g=l.attributes.normal,x=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(u))for(let T=0,A=x.length;T<A;T++){const E=x[T],_=u[E.materialIndex],O=Math.max(E.start,y.start),I=Math.min(d.count,Math.min(E.start+E.count,y.start+y.count));for(let R=O,B=I;R<B;R+=3){const F=d.getX(R),V=d.getX(R+1),j=d.getX(R+2);a=uc(this,_,e,s,f,v,g,F,V,j),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=E.materialIndex,t.push(a))}}else{const T=Math.max(0,y.start),A=Math.min(d.count,y.start+y.count);for(let E=T,_=A;E<_;E+=3){const O=d.getX(E),I=d.getX(E+1),R=d.getX(E+2);a=uc(this,u,e,s,f,v,g,O,I,R),a&&(a.faceIndex=Math.floor(E/3),t.push(a))}}else if(p!==void 0)if(Array.isArray(u))for(let T=0,A=x.length;T<A;T++){const E=x[T],_=u[E.materialIndex],O=Math.max(E.start,y.start),I=Math.min(p.count,Math.min(E.start+E.count,y.start+y.count));for(let R=O,B=I;R<B;R+=3){const F=R,V=R+1,j=R+2;a=uc(this,_,e,s,f,v,g,F,V,j),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=E.materialIndex,t.push(a))}}else{const T=Math.max(0,y.start),A=Math.min(p.count,y.start+y.count);for(let E=T,_=A;E<_;E+=3){const O=E,I=E+1,R=E+2;a=uc(this,u,e,s,f,v,g,O,I,R),a&&(a.faceIndex=Math.floor(E/3),t.push(a))}}}}function dS(n,e,t,s,a,l,u,d){let p;if(e.side===zn?p=s.intersectTriangle(u,l,a,!0,d):p=s.intersectTriangle(a,l,u,e.side===Vr,d),p===null)return null;cc.copy(d),cc.applyMatrix4(n.matrixWorld);const f=t.ray.origin.distanceTo(cc);return f<t.near||f>t.far?null:{distance:f,point:cc.clone(),object:n}}function uc(n,e,t,s,a,l,u,d,p,f){n.getVertexPosition(d,sc),n.getVertexPosition(p,oc),n.getVertexPosition(f,ac);const v=dS(n,e,t,s,sc,oc,ac,Cv);if(v){const g=new K;Ei.getBarycoord(Cv,sc,oc,ac,g),a&&(v.uv=Ei.getInterpolatedAttribute(a,d,p,f,g,new Pt)),l&&(v.uv1=Ei.getInterpolatedAttribute(l,d,p,f,g,new Pt)),u&&(v.normal=Ei.getInterpolatedAttribute(u,d,p,f,g,new K),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:f,normal:new K,materialIndex:0};Ei.getNormal(sc,oc,ac,x.normal),v.face=x,v.barycoord=g}return v}class Oa extends jr{constructor(e=1,t=1,s=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const p=[],f=[],v=[],g=[];let x=0,y=0;T("z","y","x",-1,-1,s,t,e,u,l,0),T("z","y","x",1,-1,s,t,-e,u,l,1),T("x","z","y",1,1,e,s,t,a,u,2),T("x","z","y",1,-1,e,s,-t,a,u,3),T("x","y","z",1,-1,e,t,s,a,l,4),T("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(p),this.setAttribute("position",new ki(f,3)),this.setAttribute("normal",new ki(v,3)),this.setAttribute("uv",new ki(g,2));function T(A,E,_,O,I,R,B,F,V,j,b){const C=R/V,N=B/j,ce=R/2,ne=B/2,re=F/2,fe=V+1,se=j+1;let he=0,z=0;const ae=new K;for(let ie=0;ie<se;ie++){const D=ie*N-ne;for(let te=0;te<fe;te++){const ke=te*C-ce;ae[A]=ke*O,ae[E]=D*I,ae[_]=re,f.push(ae.x,ae.y,ae.z),ae[A]=0,ae[E]=0,ae[_]=F>0?1:-1,v.push(ae.x,ae.y,ae.z),g.push(te/V),g.push(1-ie/j),he+=1}}for(let ie=0;ie<j;ie++)for(let D=0;D<V;D++){const te=x+D+fe*ie,ke=x+D+fe*(ie+1),Fe=x+(D+1)+fe*(ie+1),Z=x+(D+1)+fe*ie;p.push(te,ke,Z),p.push(ke,Fe,Z),z+=6}d.addGroup(y,z,b),y+=z,x+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function So(n){const e={};for(const t in n){e[t]={};for(const s in n[t]){const a=n[t][s];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone():Array.isArray(a)?e[t][s]=a.slice():e[t][s]=a}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const s=So(n[t]);for(const a in s)e[a]=s[a]}return e}function hS(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const fS={clone:So,merge:Pn};var pS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wr extends Uc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pS,this.fragmentShader=mS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=hS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class Ig extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new K,Rv=new Pt,bv=new Pt;class ai extends Ig{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,Rv,bv),t.subVectors(bv,Rv)}setViewOffset(e,t,s,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ma*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,f=u.fullHeight;l+=u.offsetX*a/p,t-=u.offsetY*s/f,a*=u.width/p,s*=u.height/f}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const so=-90,oo=1;class vS extends Zn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ai(so,oo,e,t);a.layers=this.layers,this.add(a);const l=new ai(so,oo,e,t);l.layers=this.layers,this.add(l);const u=new ai(so,oo,e,t);u.layers=this.layers,this.add(u);const d=new ai(so,oo,e,t);d.layers=this.layers,this.add(d);const p=new ai(so,oo,e,t);p.layers=this.layers,this.add(p);const f=new ai(so,oo,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,u,d,p]=t;for(const f of t)this.remove(f);if(e===Ui)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ac)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,p,f,v]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,a),e.render(t,l),e.setRenderTarget(s,1,a),e.render(t,u),e.setRenderTarget(s,2,a),e.render(t,d),e.setRenderTarget(s,3,a),e.render(t,p),e.setRenderTarget(s,4,a),e.render(t,f),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,a),e.render(t,v),e.setRenderTarget(g,x,y),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Dg extends In{constructor(e=[],t=yo,s,a,l,u,d,p,f,v){super(e,t,s,a,l,u,d,p,f,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gS extends Gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];this.texture=new Dg(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Oa(5,5,5),l=new Wr({name:"CubemapFromEquirect",uniforms:So(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:zn,blending:Or});l.uniforms.tEquirect.value=t;const u=new li(a,l),d=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Si),new vS(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,s=!0,a=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,a);e.setRenderTarget(l)}}class ho extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _S={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,u=null;const d=this._targetRay,p=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){u=!0;for(const A of e.hand.values()){const E=t.getJointPose(A,s),_=this._getHandJoint(f,A);E!==null&&(_.matrix.fromArray(E.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=E.radius),_.visible=E!==null}const v=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],x=v.position.distanceTo(g.position),y=.02,T=.005;f.inputState.pinching&&x>y+T?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&x<=y-T&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(_S)))}return d!==null&&(d.visible=a!==null),p!==null&&(p.visible=l!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new ho;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}class Pv extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $d=new K,xS=new K,yS=new ct;class ps{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=$d.subVectors(s,t).cross(xS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta($d),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||yS.getNormalMatrix(e),a=this.coplanarPoint($d).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new df,ES=new Pt(.5,.5),dc=new K;class ff{constructor(e=new ps,t=new ps,s=new ps,a=new ps,l=new ps,u=new ps){this.planes=[e,t,s,a,l,u]}set(e,t,s,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Ui,s=!1){const a=this.planes,l=e.elements,u=l[0],d=l[1],p=l[2],f=l[3],v=l[4],g=l[5],x=l[6],y=l[7],T=l[8],A=l[9],E=l[10],_=l[11],O=l[12],I=l[13],R=l[14],B=l[15];if(a[0].setComponents(f-u,y-v,_-T,B-O).normalize(),a[1].setComponents(f+u,y+v,_+T,B+O).normalize(),a[2].setComponents(f+d,y+g,_+A,B+I).normalize(),a[3].setComponents(f-d,y-g,_-A,B-I).normalize(),s)a[4].setComponents(p,x,E,R).normalize(),a[5].setComponents(f-p,y-x,_-E,B-R).normalize();else if(a[4].setComponents(f-p,y-x,_-E,B-R).normalize(),t===Ui)a[5].setComponents(f+p,y+x,_+E,B+R).normalize();else if(t===Ac)a[5].setComponents(p,x,E,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);const t=ES.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(dc.x=a.normal.x>0?e.max.x:e.min.x,dc.y=a.normal.y>0?e.max.y:e.min.y,dc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ug extends In{constructor(e,t,s=xs,a,l,u,d=wi,p=wi,f,v=ba,g=1){if(v!==ba&&v!==Pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:g};super(x,a,l,u,d,p,v,s,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Nc extends jr{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(s),p=Math.floor(a),f=d+1,v=p+1,g=e/d,x=t/p,y=[],T=[],A=[],E=[];for(let _=0;_<v;_++){const O=_*x-u;for(let I=0;I<f;I++){const R=I*g-l;T.push(R,-O,0),A.push(0,0,1),E.push(I/d),E.push(1-_/p)}}for(let _=0;_<p;_++)for(let O=0;O<d;O++){const I=O+f*_,R=O+f*(_+1),B=O+1+f*(_+1),F=O+1+f*_;y.push(I,R,F),y.push(R,B,F)}this.setIndex(y),this.setAttribute("position",new ki(T,3)),this.setAttribute("normal",new ki(A,3)),this.setAttribute("uv",new ki(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fa extends jr{constructor(e=1,t=32,s=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const p=Math.min(u+d,Math.PI);let f=0;const v=[],g=new K,x=new K,y=[],T=[],A=[],E=[];for(let _=0;_<=s;_++){const O=[],I=_/s;let R=0;_===0&&u===0?R=.5/t:_===s&&p===Math.PI&&(R=-.5/t);for(let B=0;B<=t;B++){const F=B/t;g.x=-e*Math.cos(a+F*l)*Math.sin(u+I*d),g.y=e*Math.cos(u+I*d),g.z=e*Math.sin(a+F*l)*Math.sin(u+I*d),T.push(g.x,g.y,g.z),x.copy(g).normalize(),A.push(x.x,x.y,x.z),E.push(F+R,1-I),O.push(f++)}v.push(O)}for(let _=0;_<s;_++)for(let O=0;O<t;O++){const I=v[_][O+1],R=v[_][O],B=v[_+1][O],F=v[_+1][O+1];(_!==0||u>0)&&y.push(I,R,F),(_!==s-1||p<Math.PI)&&y.push(R,B,F)}this.setIndex(y),this.setAttribute("position",new ki(T,3)),this.setAttribute("normal",new ki(A,3)),this.setAttribute("uv",new ki(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class SS extends Uc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class MS extends Uc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class wS{constructor(e,t,s){const a=this;let l=!1,u=0,d=0,p;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this.abortController=new AbortController,this.itemStart=function(v){d++,l===!1&&a.onStart!==void 0&&a.onStart(v,u,d),l=!0},this.itemEnd=function(v){u++,a.onProgress!==void 0&&a.onProgress(v,u,d),u===d&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(v){a.onError!==void 0&&a.onError(v)},this.resolveURL=function(v){return p?p(v):v},this.setURLModifier=function(v){return p=v,this},this.addHandler=function(v,g){return f.push(v,g),this},this.removeHandler=function(v){const g=f.indexOf(v);return g!==-1&&f.splice(g,2),this},this.getHandler=function(v){for(let g=0,x=f.length;g<x;g+=2){const y=f[g],T=f[g+1];if(y.global&&(y.lastIndex=0),y.test(v))return T}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const TS=new wS;let pf=class{constructor(e){this.manager=e!==void 0?e:TS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const s=this;return new Promise(function(a,l){s.load(e,a,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pf.DEFAULT_MATERIAL_NAME="__DEFAULT";const tr={};class AS extends Error{constructor(e,t){super(e),this.response=t}}class CS extends pf{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,s,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=kr.get(`file:${e}`);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(tr[e]!==void 0){tr[e].push({onLoad:t,onProgress:s,onError:a});return}tr[e]=[],tr[e].push({onLoad:t,onProgress:s,onError:a});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),d=this.mimeType,p=this.responseType;fetch(u).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const v=tr[e],g=f.body.getReader(),x=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),y=x?parseInt(x):0,T=y!==0;let A=0;const E=new ReadableStream({start(_){O();function O(){g.read().then(({done:I,value:R})=>{if(I)_.close();else{A+=R.byteLength;const B=new ProgressEvent("progress",{lengthComputable:T,loaded:A,total:y});for(let F=0,V=v.length;F<V;F++){const j=v[F];j.onProgress&&j.onProgress(B)}_.enqueue(R),O()}},I=>{_.error(I)})}}});return new Response(E)}else throw new AS(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(p){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(v=>new DOMParser().parseFromString(v,d));case"json":return f.json();default:if(d==="")return f.text();{const g=/charset="?([^;"\s]*)"?/i.exec(d),x=g&&g[1]?g[1].toLowerCase():void 0,y=new TextDecoder(x);return f.arrayBuffer().then(T=>y.decode(T))}}}).then(f=>{kr.add(`file:${e}`,f);const v=tr[e];delete tr[e];for(let g=0,x=v.length;g<x;g++){const y=v[g];y.onLoad&&y.onLoad(f)}}).catch(f=>{const v=tr[e];if(v===void 0)throw this.manager.itemError(e),f;delete tr[e];for(let g=0,x=v.length;g<x;g++){const y=v[g];y.onError&&y.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ao=new WeakMap;class RS extends pf{constructor(e){super(e)}load(e,t,s,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,u=kr.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)l.manager.itemStart(e),setTimeout(function(){t&&t(u),l.manager.itemEnd(e)},0);else{let g=ao.get(u);g===void 0&&(g=[],ao.set(u,g)),g.push({onLoad:t,onError:a})}return u}const d=Ia("img");function p(){v(),t&&t(this);const g=ao.get(this)||[];for(let x=0;x<g.length;x++){const y=g[x];y.onLoad&&y.onLoad(this)}ao.delete(this),l.manager.itemEnd(e)}function f(g){v(),a&&a(g),kr.remove(`image:${e}`);const x=ao.get(this)||[];for(let y=0;y<x.length;y++){const T=x[y];T.onError&&T.onError(g)}ao.delete(this),l.manager.itemError(e),l.manager.itemEnd(e)}function v(){d.removeEventListener("load",p,!1),d.removeEventListener("error",f,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),kr.add(`image:${e}`,d),l.manager.itemStart(e),d.src=e,d}}class bS extends Ig{constructor(e=-1,t=1,s=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,u=s+e,d=a+t,p=a-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,u=l+f*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class PS extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Lv=new Zt;class LS{constructor(e,t,s=0,a=1/0){this.ray=new Cg(e,t),this.near=s,this.far=a,this.camera=null,this.layers=new hf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lv),this}intersectObject(e,t=!0,s=[]){return Vh(e,this,s,t),s.sort(Iv),s}intersectObjects(e,t=!0,s=[]){for(let a=0,l=e.length;a<l;a++)Vh(e[a],this,s,t);return s.sort(Iv),s}}function Iv(n,e){return n.distance-e.distance}function Vh(n,e,t,s){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&s===!0){const l=n.children;for(let u=0,d=l.length;u<d;u++)Vh(l[u],e,t,!0)}}function Dv(n,e,t,s){const a=IS(s);switch(t){case xg:return n*e;case Eg:return n*e/a.components*a.byteLength;case of:return n*e/a.components*a.byteLength;case Sg:return n*e*2/a.components*a.byteLength;case af:return n*e*2/a.components*a.byteLength;case yg:return n*e*3/a.components*a.byteLength;case Mi:return n*e*4/a.components*a.byteLength;case lf:return n*e*4/a.components*a.byteLength;case gc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:case xh:return Math.max(n,16)*Math.max(e,8)/4;case vh:case _h:return Math.max(n,8)*Math.max(e,8)/2;case yh:case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Fh:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mg:case zh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bh:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function IS(n){switch(n){case ar:case vg:return{byteLength:1,components:1};case Ca:case gg:case Ua:return{byteLength:2,components:1};case rf:case sf:return{byteLength:2,components:4};case xs:case nf:case rr:return{byteLength:4,components:1};case _g:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ng(){let n=null,e=!1,t=null,s=null;function a(l,u){t(l,u),s=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(s=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function DS(n){const e=new WeakMap;function t(d,p){const f=d.array,v=d.usage,g=f.byteLength,x=n.createBuffer();n.bindBuffer(p,x),n.bufferData(p,f,v),d.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=n.HALF_FLOAT;else if(f instanceof Uint16Array)d.isFloat16BufferAttribute?y=n.HALF_FLOAT:y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,f){const v=p.array,g=p.updateRanges;if(n.bindBuffer(f,d),g.length===0)n.bufferSubData(f,0,v);else{g.sort((y,T)=>y.start-T.start);let x=0;for(let y=1;y<g.length;y++){const T=g[x],A=g[y];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++x,g[x]=A)}g.length=x+1;for(let y=0,T=g.length;y<T;y++){const A=g[y];n.bufferSubData(f,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(n.deleteBuffer(p.buffer),e.delete(d))}function u(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const f=e.get(d);if(f===void 0)e.set(d,t(d,p));else if(f.version<d.version){if(f.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,d,p),f.version=d.version}}return{get:a,remove:l,update:u}}var US=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NS=`#ifdef USE_ALPHAHASH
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
#endif`,OS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BS=`#ifdef USE_AOMAP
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
#endif`,HS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VS=`#ifdef USE_BATCHING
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
#endif`,GS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,YS=`#ifdef USE_IRIDESCENCE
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
#endif`,qS=`#ifdef USE_BUMPMAP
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
#endif`,$S=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iM=`#define PI 3.141592653589793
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
} // validated`,rM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sM=`vec3 transformedNormal = objectNormal;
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
#endif`,oM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uM="gl_FragColor = linearToOutputTexel( gl_FragColor );",dM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vM=`#ifdef USE_ENVMAP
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
#endif`,gM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_M=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EM=`#ifdef USE_GRADIENTMAP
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
}`,SM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TM=`uniform bool receiveShadow;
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
#endif`,AM=`#ifdef USE_ENVMAP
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
#endif`,CM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LM=`PhysicalMaterial material;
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
#endif`,IM=`struct PhysicalMaterial {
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
}`,DM=`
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
#endif`,UM=`#if defined( RE_IndirectDiffuse )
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
#endif`,NM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GM=`#if defined( USE_POINTS_UV )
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
#endif`,WM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$M=`#ifdef USE_MORPHTARGETS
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
#endif`,ZM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ew=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nw=`#ifdef USE_NORMALMAP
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
#endif`,iw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ow=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,vw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_w=`float getShadowMask() {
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
}`,xw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yw=`#ifdef USE_SKINNING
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
#endif`,Ew=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sw=`#ifdef USE_SKINNING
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
#endif`,Mw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ww=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Aw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cw=`#ifdef USE_TRANSMISSION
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
#endif`,Rw=`#ifdef USE_TRANSMISSION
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uw=`uniform sampler2D t2D;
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
}`,Nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ow=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zw=`#include <common>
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
}`,Bw=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,Hw=`#define DISTANCE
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
}`,Vw=`#define DISTANCE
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
}`,Gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xw=`uniform float scale;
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
}`,jw=`uniform vec3 diffuse;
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
}`,Yw=`#include <common>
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
}`,qw=`uniform vec3 diffuse;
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
}`,$w=`#define LAMBERT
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
}`,Zw=`#define LAMBERT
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
}`,Kw=`#define MATCAP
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
}`,Qw=`#define MATCAP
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
}`,Jw=`#define NORMAL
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
}`,eT=`#define NORMAL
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
}`,tT=`#define PHONG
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
}`,nT=`#define PHONG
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
}`,iT=`#define STANDARD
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
}`,rT=`#define STANDARD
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
}`,sT=`#define TOON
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
}`,oT=`#define TOON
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
}`,aT=`uniform float size;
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
}`,lT=`uniform vec3 diffuse;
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
}`,cT=`#include <common>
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
}`,uT=`uniform vec3 color;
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
}`,dT=`uniform float rotation;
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
}`,hT=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:US,alphahash_pars_fragment:NS,alphamap_fragment:OS,alphamap_pars_fragment:FS,alphatest_fragment:kS,alphatest_pars_fragment:zS,aomap_fragment:BS,aomap_pars_fragment:HS,batching_pars_vertex:VS,batching_vertex:GS,begin_vertex:WS,beginnormal_vertex:XS,bsdfs:jS,iridescence_fragment:YS,bumpmap_pars_fragment:qS,clipping_planes_fragment:$S,clipping_planes_pars_fragment:ZS,clipping_planes_pars_vertex:KS,clipping_planes_vertex:QS,color_fragment:JS,color_pars_fragment:eM,color_pars_vertex:tM,color_vertex:nM,common:iM,cube_uv_reflection_fragment:rM,defaultnormal_vertex:sM,displacementmap_pars_vertex:oM,displacementmap_vertex:aM,emissivemap_fragment:lM,emissivemap_pars_fragment:cM,colorspace_fragment:uM,colorspace_pars_fragment:dM,envmap_fragment:hM,envmap_common_pars_fragment:fM,envmap_pars_fragment:pM,envmap_pars_vertex:mM,envmap_physical_pars_fragment:AM,envmap_vertex:vM,fog_vertex:gM,fog_pars_vertex:_M,fog_fragment:xM,fog_pars_fragment:yM,gradientmap_pars_fragment:EM,lightmap_pars_fragment:SM,lights_lambert_fragment:MM,lights_lambert_pars_fragment:wM,lights_pars_begin:TM,lights_toon_fragment:CM,lights_toon_pars_fragment:RM,lights_phong_fragment:bM,lights_phong_pars_fragment:PM,lights_physical_fragment:LM,lights_physical_pars_fragment:IM,lights_fragment_begin:DM,lights_fragment_maps:UM,lights_fragment_end:NM,logdepthbuf_fragment:OM,logdepthbuf_pars_fragment:FM,logdepthbuf_pars_vertex:kM,logdepthbuf_vertex:zM,map_fragment:BM,map_pars_fragment:HM,map_particle_fragment:VM,map_particle_pars_fragment:GM,metalnessmap_fragment:WM,metalnessmap_pars_fragment:XM,morphinstance_vertex:jM,morphcolor_vertex:YM,morphnormal_vertex:qM,morphtarget_pars_vertex:$M,morphtarget_vertex:ZM,normal_fragment_begin:KM,normal_fragment_maps:QM,normal_pars_fragment:JM,normal_pars_vertex:ew,normal_vertex:tw,normalmap_pars_fragment:nw,clearcoat_normal_fragment_begin:iw,clearcoat_normal_fragment_maps:rw,clearcoat_pars_fragment:sw,iridescence_pars_fragment:ow,opaque_fragment:aw,packing:lw,premultiplied_alpha_fragment:cw,project_vertex:uw,dithering_fragment:dw,dithering_pars_fragment:hw,roughnessmap_fragment:fw,roughnessmap_pars_fragment:pw,shadowmap_pars_fragment:mw,shadowmap_pars_vertex:vw,shadowmap_vertex:gw,shadowmask_pars_fragment:_w,skinbase_vertex:xw,skinning_pars_vertex:yw,skinning_vertex:Ew,skinnormal_vertex:Sw,specularmap_fragment:Mw,specularmap_pars_fragment:ww,tonemapping_fragment:Tw,tonemapping_pars_fragment:Aw,transmission_fragment:Cw,transmission_pars_fragment:Rw,uv_pars_fragment:bw,uv_pars_vertex:Pw,uv_vertex:Lw,worldpos_vertex:Iw,background_vert:Dw,background_frag:Uw,backgroundCube_vert:Nw,backgroundCube_frag:Ow,cube_vert:Fw,cube_frag:kw,depth_vert:zw,depth_frag:Bw,distanceRGBA_vert:Hw,distanceRGBA_frag:Vw,equirect_vert:Gw,equirect_frag:Ww,linedashed_vert:Xw,linedashed_frag:jw,meshbasic_vert:Yw,meshbasic_frag:qw,meshlambert_vert:$w,meshlambert_frag:Zw,meshmatcap_vert:Kw,meshmatcap_frag:Qw,meshnormal_vert:Jw,meshnormal_frag:eT,meshphong_vert:tT,meshphong_frag:nT,meshphysical_vert:iT,meshphysical_frag:rT,meshtoon_vert:sT,meshtoon_frag:oT,points_vert:aT,points_frag:lT,shadow_vert:cT,shadow_frag:uT,sprite_vert:dT,sprite_frag:hT},be={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Di={basic:{uniforms:Pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Pn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Pn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Pn([be.points,be.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Pn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Pn([be.common,be.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Pn([be.sprite,be.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Pn([be.common,be.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Pn([be.lights,be.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Di.physical={uniforms:Pn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const hc={r:0,b:0,g:0},hs=new zi,fT=new Zt;function pT(n,e,t,s,a,l,u){const d=new Dt(0);let p=l===!0?0:1,f,v,g=null,x=0,y=null;function T(I){let R=I.isScene===!0?I.background:null;return R&&R.isTexture&&(R=(I.backgroundBlurriness>0?t:e).get(R)),R}function A(I){let R=!1;const B=T(I);B===null?_(d,p):B&&B.isColor&&(_(B,1),R=!0);const F=n.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(n.autoClear||R)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(I,R){const B=T(R);B&&(B.isCubeTexture||B.mapping===Dc)?(v===void 0&&(v=new li(new Oa(1,1,1),new Wr({name:"BackgroundCubeMaterial",uniforms:So(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,V,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(v)),hs.copy(R.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),v.material.uniforms.envMap.value=B,v.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(fT.makeRotationFromEuler(hs)),v.material.toneMapped=yt.getTransfer(B.colorSpace)!==It,(g!==B||x!==B.version||y!==n.toneMapping)&&(v.material.needsUpdate=!0,g=B,x=B.version,y=n.toneMapping),v.layers.enableAll(),I.unshift(v,v.geometry,v.material,0,0,null)):B&&B.isTexture&&(f===void 0&&(f=new li(new Nc(2,2),new Wr({name:"BackgroundMaterial",uniforms:So(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=B,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.toneMapped=yt.getTransfer(B.colorSpace)!==It,B.matrixAutoUpdate===!0&&B.updateMatrix(),f.material.uniforms.uvTransform.value.copy(B.matrix),(g!==B||x!==B.version||y!==n.toneMapping)&&(f.material.needsUpdate=!0,g=B,x=B.version,y=n.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null))}function _(I,R){I.getRGB(hc,Lg(n)),s.buffers.color.setClear(hc.r,hc.g,hc.b,R,u)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return d},setClearColor:function(I,R=1){d.set(I),p=R,_(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,_(d,p)},render:A,addToRenderList:E,dispose:O}}function mT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},a=x(null);let l=a,u=!1;function d(C,N,ce,ne,re){let fe=!1;const se=g(ne,ce,N);l!==se&&(l=se,f(l.object)),fe=y(C,ne,ce,re),fe&&T(C,ne,ce,re),re!==null&&e.update(re,n.ELEMENT_ARRAY_BUFFER),(fe||u)&&(u=!1,R(C,N,ce,ne),re!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function p(){return n.createVertexArray()}function f(C){return n.bindVertexArray(C)}function v(C){return n.deleteVertexArray(C)}function g(C,N,ce){const ne=ce.wireframe===!0;let re=s[C.id];re===void 0&&(re={},s[C.id]=re);let fe=re[N.id];fe===void 0&&(fe={},re[N.id]=fe);let se=fe[ne];return se===void 0&&(se=x(p()),fe[ne]=se),se}function x(C){const N=[],ce=[],ne=[];for(let re=0;re<t;re++)N[re]=0,ce[re]=0,ne[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:ce,attributeDivisors:ne,object:C,attributes:{},index:null}}function y(C,N,ce,ne){const re=l.attributes,fe=N.attributes;let se=0;const he=ce.getAttributes();for(const z in he)if(he[z].location>=0){const ie=re[z];let D=fe[z];if(D===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(D=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(D=C.instanceColor)),ie===void 0||ie.attribute!==D||D&&ie.data!==D.data)return!0;se++}return l.attributesNum!==se||l.index!==ne}function T(C,N,ce,ne){const re={},fe=N.attributes;let se=0;const he=ce.getAttributes();for(const z in he)if(he[z].location>=0){let ie=fe[z];ie===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));const D={};D.attribute=ie,ie&&ie.data&&(D.data=ie.data),re[z]=D,se++}l.attributes=re,l.attributesNum=se,l.index=ne}function A(){const C=l.newAttributes;for(let N=0,ce=C.length;N<ce;N++)C[N]=0}function E(C){_(C,0)}function _(C,N){const ce=l.newAttributes,ne=l.enabledAttributes,re=l.attributeDivisors;ce[C]=1,ne[C]===0&&(n.enableVertexAttribArray(C),ne[C]=1),re[C]!==N&&(n.vertexAttribDivisor(C,N),re[C]=N)}function O(){const C=l.newAttributes,N=l.enabledAttributes;for(let ce=0,ne=N.length;ce<ne;ce++)N[ce]!==C[ce]&&(n.disableVertexAttribArray(ce),N[ce]=0)}function I(C,N,ce,ne,re,fe,se){se===!0?n.vertexAttribIPointer(C,N,ce,re,fe):n.vertexAttribPointer(C,N,ce,ne,re,fe)}function R(C,N,ce,ne){A();const re=ne.attributes,fe=ce.getAttributes(),se=N.defaultAttributeValues;for(const he in fe){const z=fe[he];if(z.location>=0){let ae=re[he];if(ae===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),ae!==void 0){const ie=ae.normalized,D=ae.itemSize,te=e.get(ae);if(te===void 0)continue;const ke=te.buffer,Fe=te.type,Z=te.bytesPerElement,pe=Fe===n.INT||Fe===n.UNSIGNED_INT||ae.gpuType===nf;if(ae.isInterleavedBufferAttribute){const de=ae.data,Ae=de.stride,Pe=ae.offset;if(de.isInstancedInterleavedBuffer){for(let Ze=0;Ze<z.locationSize;Ze++)_(z.location+Ze,de.meshPerAttribute);C.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ze=0;Ze<z.locationSize;Ze++)E(z.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let Ze=0;Ze<z.locationSize;Ze++)I(z.location+Ze,D/z.locationSize,Fe,ie,Ae*Z,(Pe+D/z.locationSize*Ze)*Z,pe)}else{if(ae.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)_(z.location+de,ae.meshPerAttribute);C.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let de=0;de<z.locationSize;de++)E(z.location+de);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let de=0;de<z.locationSize;de++)I(z.location+de,D/z.locationSize,Fe,ie,D*Z,D/z.locationSize*de*Z,pe)}}else if(se!==void 0){const ie=se[he];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(z.location,ie);break;case 3:n.vertexAttrib3fv(z.location,ie);break;case 4:n.vertexAttrib4fv(z.location,ie);break;default:n.vertexAttrib1fv(z.location,ie)}}}}O()}function B(){j();for(const C in s){const N=s[C];for(const ce in N){const ne=N[ce];for(const re in ne)v(ne[re].object),delete ne[re];delete N[ce]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const N=s[C.id];for(const ce in N){const ne=N[ce];for(const re in ne)v(ne[re].object),delete ne[re];delete N[ce]}delete s[C.id]}function V(C){for(const N in s){const ce=s[N];if(ce[C.id]===void 0)continue;const ne=ce[C.id];for(const re in ne)v(ne[re].object),delete ne[re];delete ce[C.id]}}function j(){b(),u=!0,l!==a&&(l=a,f(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:j,resetDefaultState:b,dispose:B,releaseStatesOfGeometry:F,releaseStatesOfProgram:V,initAttributes:A,enableAttribute:E,disableUnusedAttributes:O}}function vT(n,e,t){let s;function a(f){s=f}function l(f,v){n.drawArrays(s,f,v),t.update(v,s,1)}function u(f,v,g){g!==0&&(n.drawArraysInstanced(s,f,v,g),t.update(v,s,g))}function d(f,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,f,0,v,0,g);let y=0;for(let T=0;T<g;T++)y+=v[T];t.update(y,s,1)}function p(f,v,g,x){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<f.length;T++)u(f[T],v[T],x[T]);else{y.multiDrawArraysInstancedWEBGL(s,f,0,v,0,x,0,g);let T=0;for(let A=0;A<g;A++)T+=v[A]*x[A];t.update(T,s,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function gT(n,e,t,s){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const V=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(V){return!(V!==Mi&&s.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(V){const j=V===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==ar&&s.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==rr&&!j)}function p(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const v=p(f);v!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);const g=t.logarithmicDepthBuffer===!0,x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),E=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),O=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=T>0,F=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:d,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:E,maxAttributes:_,maxVertexUniforms:O,maxVaryings:I,maxFragmentUniforms:R,vertexTextures:B,maxSamples:F}}function _T(n){const e=this;let t=null,s=0,a=!1,l=!1;const u=new ps,d=new ct,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||s!==0||a;return a=x,s=g.length,y},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,x){t=v(g,x,0)},this.setState=function(g,x,y){const T=g.clippingPlanes,A=g.clipIntersection,E=g.clipShadows,_=n.get(g);if(!a||T===null||T.length===0||l&&!E)l?v(null):f();else{const O=l?0:s,I=O*4;let R=_.clippingState||null;p.value=R,R=v(T,x,I,y);for(let B=0;B!==I;++B)R[B]=t[B];_.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=O}};function f(){p.value!==t&&(p.value=t,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,x,y,T){const A=g!==null?g.length:0;let E=null;if(A!==0){if(E=p.value,T!==!0||E===null){const _=y+A*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(E===null||E.length<_)&&(E=new Float32Array(_));for(let I=0,R=y;I!==A;++I,R+=4)u.copy(g[I]).applyMatrix4(O,d),u.normal.toArray(E,R),E[R+3]=u.constant}p.value=E,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,E}}function xT(n){let e=new WeakMap;function t(u,d){return d===hh?u.mapping=yo:d===fh&&(u.mapping=Eo),u}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===hh||d===fh)if(e.has(u)){const p=e.get(u).texture;return t(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const f=new gS(p.height);return f.fromEquirectangularTexture(n,u),e.set(u,f),u.addEventListener("dispose",a),t(f.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}const fo=4,Uv=[.125,.215,.35,.446,.526,.582],gs=20,Zd=new bS,Nv=new Dt;let Kd=null,Qd=0,Jd=0,eh=!1;const ms=(1+Math.sqrt(5))/2,lo=1/ms,Ov=[new K(-ms,lo,0),new K(ms,lo,0),new K(-lo,0,ms),new K(lo,0,ms),new K(0,ms,-lo),new K(0,ms,lo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],yT=new K;class Fv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,a=100,l={}){const{size:u=256,position:d=yT}=l;Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,a,p,d),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Qd,Jd),this._renderer.xr.enabled=eh,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yo||e.mapping===Eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Ua,format:Mi,colorSpace:ys,depthBuffer:!1},a=kv(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kv(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ET(l)),this._blurMaterial=ST(l,e,t)}return a}_compileMaterial(e){const t=new li(this._lodPlanes[0],e);this._renderer.compile(t,Zd)}_sceneToCubeUV(e,t,s,a,l){const p=new ai(90,1,t,s),f=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(Nv),g.toneMapping=Fr,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(a),g.clearDepth(),g.setRenderTarget(null));const A=new Na({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),E=new li(new Oa,A);let _=!1;const O=e.background;O?O.isColor&&(A.color.copy(O),e.background=null,_=!0):(A.color.copy(Nv),_=!0);for(let I=0;I<6;I++){const R=I%3;R===0?(p.up.set(0,f[I],0),p.position.set(l.x,l.y,l.z),p.lookAt(l.x+v[I],l.y,l.z)):R===1?(p.up.set(0,0,f[I]),p.position.set(l.x,l.y,l.z),p.lookAt(l.x,l.y+v[I],l.z)):(p.up.set(0,f[I],0),p.position.set(l.x,l.y,l.z),p.lookAt(l.x,l.y,l.z+v[I]));const B=this._cubeSize;fc(a,R*B,I>2?B:0,B,B),g.setRenderTarget(a),_&&g.render(E,p),g.render(e,p)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=y,g.autoClear=x,e.background=O}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===yo||e.mapping===Eo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zv());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new li(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const p=this._cubeSize;fc(t,0,0,3*p,2*p),s.setRenderTarget(t),s.render(u,Zd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Ov[(a-l-1)%Ov.length];this._blur(e,l-1,l,u,d)}t.autoClear=s}_blur(e,t,s,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,a,"latitudinal",l),this._halfBlur(u,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,u,d){const p=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new li(this._lodPlanes[a],f),x=f.uniforms,y=this._sizeLods[s]-1,T=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*gs-1),A=l/T,E=isFinite(l)?1+Math.floor(v*A):gs;E>gs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${gs}`);const _=[];let O=0;for(let V=0;V<gs;++V){const j=V/A,b=Math.exp(-j*j/2);_.push(b),V===0?O+=b:V<E&&(O+=2*b)}for(let V=0;V<_.length;V++)_[V]=_[V]/O;x.envMap.value=e.texture,x.samples.value=E,x.weights.value=_,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:I}=this;x.dTheta.value=T,x.mipInt.value=I-s;const R=this._sizeLods[a],B=3*R*(a>I-fo?a-I+fo:0),F=4*(this._cubeSize-R);fc(t,B,F,3*R,2*R),p.setRenderTarget(t),p.render(g,Zd)}}function ET(n){const e=[],t=[],s=[];let a=n;const l=n-fo+1+Uv.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let p=1/d;u>n-fo?p=Uv[u-n+fo-1]:u===0&&(p=0),s.push(p);const f=1/(d-2),v=-f,g=1+f,x=[v,v,g,v,g,g,v,v,g,g,v,g],y=6,T=6,A=3,E=2,_=1,O=new Float32Array(A*T*y),I=new Float32Array(E*T*y),R=new Float32Array(_*T*y);for(let F=0;F<y;F++){const V=F%3*2/3-1,j=F>2?0:-1,b=[V,j,0,V+2/3,j,0,V+2/3,j+1,0,V,j,0,V+2/3,j+1,0,V,j+1,0];O.set(b,A*T*F),I.set(x,E*T*F);const C=[F,F,F,F,F,F];R.set(C,_*T*F)}const B=new jr;B.setAttribute("position",new Fi(O,A)),B.setAttribute("uv",new Fi(I,E)),B.setAttribute("faceIndex",new Fi(R,_)),e.push(B),a>fo&&a--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function kv(n,e,t){const s=new Gr(n,e,t);return s.texture.mapping=Dc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fc(n,e,t,s,a){n.viewport.set(e,t,s,a),n.scissor.set(e,t,s,a)}function ST(n,e,t){const s=new Float32Array(gs),a=new K(0,1,0);return new Wr({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function zv(){return new Wr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function Bv(){return new Wr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function MT(n){let e=new WeakMap,t=null;function s(d){if(d&&d.isTexture){const p=d.mapping,f=p===hh||p===fh,v=p===yo||p===Eo;if(f||v){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new Fv(n)),g=f?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return f&&y&&y.height>0||v&&y&&a(y)?(t===null&&(t=new Fv(n)),g=f?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function a(d){let p=0;const f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function l(d){const p=d.target;p.removeEventListener("dispose",l);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function wT(n){const e={};function t(s){if(e[s]!==void 0)return e[s];let a;switch(s){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(s)}return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const a=t(s);return a===null&&vo("THREE.WebGLRenderer: "+s+" extension not supported."),a}}}function TT(n,e,t,s){const a={},l=new WeakMap;function u(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",u),delete a[x.id];const y=l.get(x);y&&(e.remove(y),l.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(g,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,t.memory.geometries++),x}function p(g){const x=g.attributes;for(const y in x)e.update(x[y],n.ARRAY_BUFFER)}function f(g){const x=[],y=g.index,T=g.attributes.position;let A=0;if(y!==null){const O=y.array;A=y.version;for(let I=0,R=O.length;I<R;I+=3){const B=O[I+0],F=O[I+1],V=O[I+2];x.push(B,F,F,V,V,B)}}else if(T!==void 0){const O=T.array;A=T.version;for(let I=0,R=O.length/3-1;I<R;I+=3){const B=I+0,F=I+1,V=I+2;x.push(B,F,F,V,V,B)}}else return;const E=new(Tg(x)?Pg:bg)(x,1);E.version=A;const _=l.get(g);_&&e.remove(_),l.set(g,E)}function v(g){const x=l.get(g);if(x){const y=g.index;y!==null&&x.version<y.version&&f(g)}else f(g);return l.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function AT(n,e,t){let s;function a(x){s=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function p(x,y){n.drawElements(s,y,l,x*u),t.update(y,s,1)}function f(x,y,T){T!==0&&(n.drawElementsInstanced(s,y,l,x*u,T),t.update(y,s,T))}function v(x,y,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,l,x,0,T);let E=0;for(let _=0;_<T;_++)E+=y[_];t.update(E,s,1)}function g(x,y,T,A){if(T===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let _=0;_<x.length;_++)f(x[_]/u,y[_],A[_]);else{E.multiDrawElementsInstancedWEBGL(s,y,0,l,x,0,A,0,T);let _=0;for(let O=0;O<T;O++)_+=y[O]*A[O];t.update(_,s,1)}}this.setMode=a,this.setIndex=d,this.render=p,this.renderInstances=f,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function CT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,d){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=d*(l/3);break;case n.LINES:t.lines+=d*(l/2);break;case n.LINE_STRIP:t.lines+=d*(l-1);break;case n.LINE_LOOP:t.lines+=d*l;break;case n.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function RT(n,e,t){const s=new WeakMap,a=new $t;function l(u,d,p){const f=u.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let b=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",b)};x!==void 0&&x.texture.dispose();const y=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,A=d.morphAttributes.color!==void 0,E=d.morphAttributes.position||[],_=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let I=0;y===!0&&(I=1),T===!0&&(I=2),A===!0&&(I=3);let R=d.attributes.position.count*I,B=1;R>e.maxTextureSize&&(B=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const F=new Float32Array(R*B*4*g),V=new Ag(F,R,B,g);V.type=rr,V.needsUpdate=!0;const j=I*4;for(let C=0;C<g;C++){const N=E[C],ce=_[C],ne=O[C],re=R*B*4*C;for(let fe=0;fe<N.count;fe++){const se=fe*j;y===!0&&(a.fromBufferAttribute(N,fe),F[re+se+0]=a.x,F[re+se+1]=a.y,F[re+se+2]=a.z,F[re+se+3]=0),T===!0&&(a.fromBufferAttribute(ce,fe),F[re+se+4]=a.x,F[re+se+5]=a.y,F[re+se+6]=a.z,F[re+se+7]=0),A===!0&&(a.fromBufferAttribute(ne,fe),F[re+se+8]=a.x,F[re+se+9]=a.y,F[re+se+10]=a.z,F[re+se+11]=ne.itemSize===4?a.w:1)}}x={count:g,texture:V,size:new Pt(R,B)},s.set(d,x),d.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let y=0;for(let A=0;A<f.length;A++)y+=f[A];const T=d.morphTargetsRelative?1:1-y;p.getUniforms().setValue(n,"morphTargetBaseInfluence",T),p.getUniforms().setValue(n,"morphTargetInfluences",f)}p.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),p.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:l}}function bT(n,e,t,s){let a=new WeakMap;function l(p){const f=s.render.frame,v=p.geometry,g=e.get(p,v);if(a.get(g)!==f&&(e.update(g),a.set(g,f)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),a.get(p)!==f&&(t.update(p.instanceMatrix,n.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,n.ARRAY_BUFFER),a.set(p,f))),p.isSkinnedMesh){const x=p.skeleton;a.get(x)!==f&&(x.update(),a.set(x,f))}return g}function u(){a=new WeakMap}function d(p){const f=p.target;f.removeEventListener("dispose",d),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:u}}const Og=new In,Hv=new Ug(1,1),Fg=new Ag,kg=new eS,zg=new Dg,Vv=[],Gv=[],Wv=new Float32Array(16),Xv=new Float32Array(9),jv=new Float32Array(4);function Ro(n,e,t){const s=n[0];if(s<=0||s>0)return n;const a=e*t;let l=Vv[a];if(l===void 0&&(l=new Float32Array(a),Vv[a]=l),e!==0){s.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,n[u].toArray(l,d)}return l}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function Oc(n,e){let t=Gv[e];t===void 0&&(t=new Int32Array(e),Gv[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function PT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function LT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function IT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function DT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function UT(n,e){const t=this.cache,s=e.elements;if(s===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,s))return;jv.set(s),n.uniformMatrix2fv(this.addr,!1,jv),sn(t,s)}}function NT(n,e){const t=this.cache,s=e.elements;if(s===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,s))return;Xv.set(s),n.uniformMatrix3fv(this.addr,!1,Xv),sn(t,s)}}function OT(n,e){const t=this.cache,s=e.elements;if(s===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,s))return;Wv.set(s),n.uniformMatrix4fv(this.addr,!1,Wv),sn(t,s)}}function FT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function zT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function BT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function HT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function VT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function GT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function WT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function XT(n,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a);let l;this.type===n.SAMPLER_2D_SHADOW?(Hv.compareFunction=wg,l=Hv):l=Og,t.setTexture2D(e||l,a)}function jT(n,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||kg,a)}function YT(n,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||zg,a)}function qT(n,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||Fg,a)}function $T(n){switch(n){case 5126:return PT;case 35664:return LT;case 35665:return IT;case 35666:return DT;case 35674:return UT;case 35675:return NT;case 35676:return OT;case 5124:case 35670:return FT;case 35667:case 35671:return kT;case 35668:case 35672:return zT;case 35669:case 35673:return BT;case 5125:return HT;case 36294:return VT;case 36295:return GT;case 36296:return WT;case 35678:case 36198:case 36298:case 36306:case 35682:return XT;case 35679:case 36299:case 36307:return jT;case 35680:case 36300:case 36308:case 36293:return YT;case 36289:case 36303:case 36311:case 36292:return qT}}function ZT(n,e){n.uniform1fv(this.addr,e)}function KT(n,e){const t=Ro(e,this.size,2);n.uniform2fv(this.addr,t)}function QT(n,e){const t=Ro(e,this.size,3);n.uniform3fv(this.addr,t)}function JT(n,e){const t=Ro(e,this.size,4);n.uniform4fv(this.addr,t)}function e1(n,e){const t=Ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function t1(n,e){const t=Ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function n1(n,e){const t=Ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function i1(n,e){n.uniform1iv(this.addr,e)}function r1(n,e){n.uniform2iv(this.addr,e)}function s1(n,e){n.uniform3iv(this.addr,e)}function o1(n,e){n.uniform4iv(this.addr,e)}function a1(n,e){n.uniform1uiv(this.addr,e)}function l1(n,e){n.uniform2uiv(this.addr,e)}function c1(n,e){n.uniform3uiv(this.addr,e)}function u1(n,e){n.uniform4uiv(this.addr,e)}function d1(n,e,t){const s=this.cache,a=e.length,l=Oc(t,a);rn(s,l)||(n.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||Og,l[u])}function h1(n,e,t){const s=this.cache,a=e.length,l=Oc(t,a);rn(s,l)||(n.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||kg,l[u])}function f1(n,e,t){const s=this.cache,a=e.length,l=Oc(t,a);rn(s,l)||(n.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||zg,l[u])}function p1(n,e,t){const s=this.cache,a=e.length,l=Oc(t,a);rn(s,l)||(n.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||Fg,l[u])}function m1(n){switch(n){case 5126:return ZT;case 35664:return KT;case 35665:return QT;case 35666:return JT;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return r1;case 35668:case 35672:return s1;case 35669:case 35673:return o1;case 5125:return a1;case 36294:return l1;case 36295:return c1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}class v1{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=$T(t.type)}}class g1{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m1(t.type)}}class _1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],s)}}}const th=/(\w+)(\])?(\[|\.)?/g;function Yv(n,e){n.seq.push(e),n.map[e.id]=e}function x1(n,e,t){const s=n.name,a=s.length;for(th.lastIndex=0;;){const l=th.exec(s),u=th.lastIndex;let d=l[1];const p=l[2]==="]",f=l[3];if(p&&(d=d|0),f===void 0||f==="["&&u+2===a){Yv(t,f===void 0?new v1(d,n,e):new g1(d,n,e));break}else{let g=t.map[d];g===void 0&&(g=new _1(d),Yv(t,g)),t=g}}}class Sc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<s;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);x1(l,u,this)}}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&s.push(u)}return s}}function qv(n,e,t){const s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}const y1=37297;let E1=0;function S1(n,e){const t=n.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;s.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return s.join(`
`)}const $v=new ct;function M1(n){yt._getMatrix($v,yt.workingColorSpace,n);const e=`mat3( ${$v.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Tc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zv(n,e,t){const s=n.getShaderParameter(e,n.COMPILE_STATUS),l=(n.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+S1(n.getShaderSource(e),d)}else return l}function w1(n,e){const t=M1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T1(n,e){let t;switch(e){case pg:t="Linear";break;case fE:t="Reinhard";break;case pE:t="Cineon";break;case mE:t="ACESFilmic";break;case gE:t="AgX";break;case _E:t="Neutral";break;case vE:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pc=new K;function A1(){yt.getLuminanceCoefficients(pc);const n=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function R1(n){const e=[];for(const t in n){const s=n[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function b1(n,e){const t={},s=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=n.getActiveAttrib(e,a),u=l.name;let d=1;l.type===n.FLOAT_MAT2&&(d=2),l.type===n.FLOAT_MAT3&&(d=3),l.type===n.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:d}}return t}function fa(n){return n!==""}function Kv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(n){return n.replace(P1,I1)}const L1=new Map;function I1(n,e){let t=ut[e];if(t===void 0){const s=L1.get(e);if(s!==void 0)t=ut[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}const D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jv(n){return n.replace(D1,U1)}function U1(n,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function eg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function N1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hg?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jy?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===nr&&(e="SHADOWMAP_TYPE_VSM"),e}function O1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yo:case Eo:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Eo:e="ENVMAP_MODE_REFRACTION";break}return e}function k1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fg:e="ENVMAP_BLENDING_MULTIPLY";break;case dE:e="ENVMAP_BLENDING_MIX";break;case hE:e="ENVMAP_BLENDING_ADD";break}return e}function z1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function B1(n,e,t,s){const a=n.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const p=N1(t),f=O1(t),v=F1(t),g=k1(t),x=z1(t),y=C1(t),T=R1(l),A=a.createProgram();let E,_,O=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(fa).join(`
`),E.length>0&&(E+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(fa).join(`
`),_.length>0&&(_+=`
`)):(E=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),_=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+v:"",t.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?ut.tonemapping_pars_fragment:"",t.toneMapping!==Fr?T1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,w1("linearToOutputTexel",t.outputColorSpace),A1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),u=Gh(u),u=Kv(u,t),u=Qv(u,t),d=Gh(d),d=Kv(d,t),d=Qv(d,t),u=Jv(u),d=Jv(d),t.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,E=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["#define varying in",t.glslVersion===dv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const I=O+E+u,R=O+_+d,B=qv(a,a.VERTEX_SHADER,I),F=qv(a,a.FRAGMENT_SHADER,R);a.attachShader(A,B),a.attachShader(A,F),t.index0AttributeName!==void 0?a.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(A,0,"position"),a.linkProgram(A);function V(N){if(n.debug.checkShaderErrors){const ce=a.getProgramInfoLog(A)||"",ne=a.getShaderInfoLog(B)||"",re=a.getShaderInfoLog(F)||"",fe=ce.trim(),se=ne.trim(),he=re.trim();let z=!0,ae=!0;if(a.getProgramParameter(A,a.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,A,B,F);else{const ie=Zv(a,B,"vertex"),D=Zv(a,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(A,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+fe+`
`+ie+`
`+D)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(se===""||he==="")&&(ae=!1);ae&&(N.diagnostics={runnable:z,programLog:fe,vertexShader:{log:se,prefix:E},fragmentShader:{log:he,prefix:_}})}a.deleteShader(B),a.deleteShader(F),j=new Sc(a,A),b=b1(a,A)}let j;this.getUniforms=function(){return j===void 0&&V(this),j};let b;this.getAttributes=function(){return b===void 0&&V(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(A,y1)),C},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E1++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=B,this.fragmentShader=F,this}let H1=0;class V1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new G1(e),t.set(e,s)),s}}class G1{constructor(e){this.id=H1++,this.code=e,this.usedTimes=0}}function W1(n,e,t,s,a,l,u){const d=new hf,p=new V1,f=new Set,v=[],g=a.logarithmicDepthBuffer,x=a.vertexTextures;let y=a.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(b){return f.add(b),b===0?"uv":`uv${b}`}function E(b,C,N,ce,ne){const re=ce.fog,fe=ne.geometry,se=b.isMeshStandardMaterial?ce.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||se),z=he&&he.mapping===Dc?he.image.height:null,ae=T[b.type];b.precision!==null&&(y=a.getMaxPrecision(b.precision),y!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",y,"instead."));const ie=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,D=ie!==void 0?ie.length:0;let te=0;fe.morphAttributes.position!==void 0&&(te=1),fe.morphAttributes.normal!==void 0&&(te=2),fe.morphAttributes.color!==void 0&&(te=3);let ke,Fe,Z,pe;if(ae){const gt=Di[ae];ke=gt.vertexShader,Fe=gt.fragmentShader}else ke=b.vertexShader,Fe=b.fragmentShader,p.update(b),Z=p.getVertexShaderID(b),pe=p.getFragmentShaderID(b);const de=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Pe=ne.isInstancedMesh===!0,Ze=ne.isBatchedMesh===!0,Ft=!!b.map,pt=!!b.matcap,U=!!he,Mt=!!b.aoMap,Ke=!!b.lightMap,vt=!!b.bumpMap,qe=!!b.normalMap,Ut=!!b.displacementMap,Ne=!!b.emissiveMap,at=!!b.metalnessMap,zt=!!b.roughnessMap,Bt=b.anisotropy>0,P=b.clearcoat>0,M=b.dispersion>0,q=b.iridescence>0,le=b.sheen>0,ge=b.transmission>0,oe=Bt&&!!b.anisotropyMap,je=P&&!!b.clearcoatMap,we=P&&!!b.clearcoatNormalMap,ze=P&&!!b.clearcoatRoughnessMap,Ye=q&&!!b.iridescenceMap,Se=q&&!!b.iridescenceThicknessMap,Le=le&&!!b.sheenColorMap,nt=le&&!!b.sheenRoughnessMap,We=!!b.specularMap,Ce=!!b.specularColorMap,lt=!!b.specularIntensityMap,H=ge&&!!b.transmissionMap,ye=ge&&!!b.thicknessMap,Te=!!b.gradientMap,Ie=!!b.alphaMap,xe=b.alphaTest>0,ue=!!b.alphaHash,Ve=!!b.extensions;let ot=Fr;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ot=n.toneMapping);const Ct={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:Fe,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:pe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:y,batching:Ze,batchingColor:Ze&&ne._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&ne.instanceColor!==null,instancingMorph:Pe&&ne.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ys,alphaToCoverage:!!b.alphaToCoverage,map:Ft,matcap:pt,envMap:U,envMapMode:U&&he.mapping,envMapCubeUVHeight:z,aoMap:Mt,lightMap:Ke,bumpMap:vt,normalMap:qe,displacementMap:x&&Ut,emissiveMap:Ne,normalMapObjectSpace:qe&&b.normalMapType===ME,normalMapTangentSpace:qe&&b.normalMapType===SE,metalnessMap:at,roughnessMap:zt,anisotropy:Bt,anisotropyMap:oe,clearcoat:P,clearcoatMap:je,clearcoatNormalMap:we,clearcoatRoughnessMap:ze,dispersion:M,iridescence:q,iridescenceMap:Ye,iridescenceThicknessMap:Se,sheen:le,sheenColorMap:Le,sheenRoughnessMap:nt,specularMap:We,specularColorMap:Ce,specularIntensityMap:lt,transmission:ge,transmissionMap:H,thicknessMap:ye,gradientMap:Te,opaque:b.transparent===!1&&b.blending===mo&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:xe,alphaHash:ue,combine:b.combine,mapUv:Ft&&A(b.map.channel),aoMapUv:Mt&&A(b.aoMap.channel),lightMapUv:Ke&&A(b.lightMap.channel),bumpMapUv:vt&&A(b.bumpMap.channel),normalMapUv:qe&&A(b.normalMap.channel),displacementMapUv:Ut&&A(b.displacementMap.channel),emissiveMapUv:Ne&&A(b.emissiveMap.channel),metalnessMapUv:at&&A(b.metalnessMap.channel),roughnessMapUv:zt&&A(b.roughnessMap.channel),anisotropyMapUv:oe&&A(b.anisotropyMap.channel),clearcoatMapUv:je&&A(b.clearcoatMap.channel),clearcoatNormalMapUv:we&&A(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&A(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&A(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&A(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&A(b.sheenColorMap.channel),sheenRoughnessMapUv:nt&&A(b.sheenRoughnessMap.channel),specularMapUv:We&&A(b.specularMap.channel),specularColorMapUv:Ce&&A(b.specularColorMap.channel),specularIntensityMapUv:lt&&A(b.specularIntensityMap.channel),transmissionMapUv:H&&A(b.transmissionMap.channel),thicknessMapUv:ye&&A(b.thicknessMap.channel),alphaMapUv:Ie&&A(b.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(qe||Bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!fe.attributes.uv&&(Ft||Ie),fog:!!re,useFog:b.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ae,skinning:ne.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:te,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ft&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===It,decodeVideoTextureEmissive:Ne&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===It,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ir,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Ze)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=f.has(1),Ct.vertexUv2s=f.has(2),Ct.vertexUv3s=f.has(3),f.clear(),Ct}function _(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)C.push(N),C.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(O(C,b),I(C,b),C.push(n.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function O(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function I(b,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),b.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),b.push(d.mask)}function R(b){const C=T[b.type];let N;if(C){const ce=Di[C];N=fS.clone(ce.uniforms)}else N=b.uniforms;return N}function B(b,C){let N;for(let ce=0,ne=v.length;ce<ne;ce++){const re=v[ce];if(re.cacheKey===C){N=re,++N.usedTimes;break}}return N===void 0&&(N=new B1(n,C,b,l),v.push(N)),N}function F(b){if(--b.usedTimes===0){const C=v.indexOf(b);v[C]=v[v.length-1],v.pop(),b.destroy()}}function V(b){p.remove(b)}function j(){p.dispose()}return{getParameters:E,getProgramCacheKey:_,getUniforms:R,acquireProgram:B,releaseProgram:F,releaseShaderCache:V,programs:v,dispose:j}}function X1(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let d=n.get(u);return d===void 0&&(d={},n.set(u,d)),d}function s(u){n.delete(u)}function a(u,d,p){n.get(u)[d]=p}function l(){n=new WeakMap}return{has:e,get:t,remove:s,update:a,dispose:l}}function j1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ng(){const n=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function u(g,x,y,T,A,E){let _=n[e];return _===void 0?(_={id:g.id,object:g,geometry:x,material:y,groupOrder:T,renderOrder:g.renderOrder,z:A,group:E},n[e]=_):(_.id=g.id,_.object=g,_.geometry=x,_.material=y,_.groupOrder=T,_.renderOrder=g.renderOrder,_.z=A,_.group=E),e++,_}function d(g,x,y,T,A,E){const _=u(g,x,y,T,A,E);y.transmission>0?s.push(_):y.transparent===!0?a.push(_):t.push(_)}function p(g,x,y,T,A,E){const _=u(g,x,y,T,A,E);y.transmission>0?s.unshift(_):y.transparent===!0?a.unshift(_):t.unshift(_)}function f(g,x){t.length>1&&t.sort(g||j1),s.length>1&&s.sort(x||tg),a.length>1&&a.sort(x||tg)}function v(){for(let g=e,x=n.length;g<x;g++){const y=n[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:d,unshift:p,finish:v,sort:f}}function Y1(){let n=new WeakMap;function e(s,a){const l=n.get(s);let u;return l===void 0?(u=new ng,n.set(s,[u])):a>=l.length?(u=new ng,l.push(u)):u=l[a],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function q1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Dt};break;case"SpotLight":t={position:new K,direction:new K,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":t={color:new Dt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function $1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Z1=0;function K1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q1(n){const e=new q1,t=$1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new K);const a=new K,l=new Zt,u=new Zt;function d(f){let v=0,g=0,x=0;for(let b=0;b<9;b++)s.probe[b].set(0,0,0);let y=0,T=0,A=0,E=0,_=0,O=0,I=0,R=0,B=0,F=0,V=0;f.sort(K1);for(let b=0,C=f.length;b<C;b++){const N=f[b],ce=N.color,ne=N.intensity,re=N.distance,fe=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)v+=ce.r*ne,g+=ce.g*ne,x+=ce.b*ne;else if(N.isLightProbe){for(let se=0;se<9;se++)s.probe[se].addScaledVector(N.sh.coefficients[se],ne);V++}else if(N.isDirectionalLight){const se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const he=N.shadow,z=t.get(N);z.shadowIntensity=he.intensity,z.shadowBias=he.bias,z.shadowNormalBias=he.normalBias,z.shadowRadius=he.radius,z.shadowMapSize=he.mapSize,s.directionalShadow[y]=z,s.directionalShadowMap[y]=fe,s.directionalShadowMatrix[y]=N.shadow.matrix,O++}s.directional[y]=se,y++}else if(N.isSpotLight){const se=e.get(N);se.position.setFromMatrixPosition(N.matrixWorld),se.color.copy(ce).multiplyScalar(ne),se.distance=re,se.coneCos=Math.cos(N.angle),se.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),se.decay=N.decay,s.spot[A]=se;const he=N.shadow;if(N.map&&(s.spotLightMap[B]=N.map,B++,he.updateMatrices(N),N.castShadow&&F++),s.spotLightMatrix[A]=he.matrix,N.castShadow){const z=t.get(N);z.shadowIntensity=he.intensity,z.shadowBias=he.bias,z.shadowNormalBias=he.normalBias,z.shadowRadius=he.radius,z.shadowMapSize=he.mapSize,s.spotShadow[A]=z,s.spotShadowMap[A]=fe,R++}A++}else if(N.isRectAreaLight){const se=e.get(N);se.color.copy(ce).multiplyScalar(ne),se.halfWidth.set(N.width*.5,0,0),se.halfHeight.set(0,N.height*.5,0),s.rectArea[E]=se,E++}else if(N.isPointLight){const se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),se.distance=N.distance,se.decay=N.decay,N.castShadow){const he=N.shadow,z=t.get(N);z.shadowIntensity=he.intensity,z.shadowBias=he.bias,z.shadowNormalBias=he.normalBias,z.shadowRadius=he.radius,z.shadowMapSize=he.mapSize,z.shadowCameraNear=he.camera.near,z.shadowCameraFar=he.camera.far,s.pointShadow[T]=z,s.pointShadowMap[T]=fe,s.pointShadowMatrix[T]=N.shadow.matrix,I++}s.point[T]=se,T++}else if(N.isHemisphereLight){const se=e.get(N);se.skyColor.copy(N.color).multiplyScalar(ne),se.groundColor.copy(N.groundColor).multiplyScalar(ne),s.hemi[_]=se,_++}}E>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=be.LTC_FLOAT_1,s.rectAreaLTC2=be.LTC_FLOAT_2):(s.rectAreaLTC1=be.LTC_HALF_1,s.rectAreaLTC2=be.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=x;const j=s.hash;(j.directionalLength!==y||j.pointLength!==T||j.spotLength!==A||j.rectAreaLength!==E||j.hemiLength!==_||j.numDirectionalShadows!==O||j.numPointShadows!==I||j.numSpotShadows!==R||j.numSpotMaps!==B||j.numLightProbes!==V)&&(s.directional.length=y,s.spot.length=A,s.rectArea.length=E,s.point.length=T,s.hemi.length=_,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=R+B-F,s.spotLightMap.length=B,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=V,j.directionalLength=y,j.pointLength=T,j.spotLength=A,j.rectAreaLength=E,j.hemiLength=_,j.numDirectionalShadows=O,j.numPointShadows=I,j.numSpotShadows=R,j.numSpotMaps=B,j.numLightProbes=V,s.version=Z1++)}function p(f,v){let g=0,x=0,y=0,T=0,A=0;const E=v.matrixWorldInverse;for(let _=0,O=f.length;_<O;_++){const I=f[_];if(I.isDirectionalLight){const R=s.directional[g];R.direction.setFromMatrixPosition(I.matrixWorld),a.setFromMatrixPosition(I.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(E),g++}else if(I.isSpotLight){const R=s.spot[y];R.position.setFromMatrixPosition(I.matrixWorld),R.position.applyMatrix4(E),R.direction.setFromMatrixPosition(I.matrixWorld),a.setFromMatrixPosition(I.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(E),y++}else if(I.isRectAreaLight){const R=s.rectArea[T];R.position.setFromMatrixPosition(I.matrixWorld),R.position.applyMatrix4(E),u.identity(),l.copy(I.matrixWorld),l.premultiply(E),u.extractRotation(l),R.halfWidth.set(I.width*.5,0,0),R.halfHeight.set(0,I.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),T++}else if(I.isPointLight){const R=s.point[x];R.position.setFromMatrixPosition(I.matrixWorld),R.position.applyMatrix4(E),x++}else if(I.isHemisphereLight){const R=s.hemi[A];R.direction.setFromMatrixPosition(I.matrixWorld),R.direction.transformDirection(E),A++}}}return{setup:d,setupView:p,state:s}}function ig(n){const e=new Q1(n),t=[],s=[];function a(v){f.camera=v,t.length=0,s.length=0}function l(v){t.push(v)}function u(v){s.push(v)}function d(){e.setup(t)}function p(v){e.setupView(t,v)}const f={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:d,setupLightsView:p,pushLight:l,pushShadow:u}}function J1(n){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new ig(n),e.set(a,[d])):l>=u.length?(d=new ig(n),u.push(d)):d=u[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}const eA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tA=`uniform sampler2D shadow_pass;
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
}`;function nA(n,e,t){let s=new ff;const a=new Pt,l=new Pt,u=new $t,d=new SS({depthPacking:EE}),p=new MS,f={},v=t.maxTextureSize,g={[Vr]:zn,[zn]:Vr,[ir]:ir},x=new Wr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:eA,fragmentShader:tA}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const T=new jr;T.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new li(T,x),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hg;let _=this.type;this.render=function(F,V,j){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||F.length===0)return;const b=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),ce=n.state;ce.setBlending(Or),ce.buffers.depth.getReversed()?ce.buffers.color.setClear(0,0,0,0):ce.buffers.color.setClear(1,1,1,1),ce.buffers.depth.setTest(!0),ce.setScissorTest(!1);const ne=_!==nr&&this.type===nr,re=_===nr&&this.type!==nr;for(let fe=0,se=F.length;fe<se;fe++){const he=F[fe],z=he.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);const ae=z.getFrameExtents();if(a.multiply(ae),l.copy(z.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/ae.x),a.x=l.x*ae.x,z.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/ae.y),a.y=l.y*ae.y,z.mapSize.y=l.y)),z.map===null||ne===!0||re===!0){const D=this.type!==nr?{minFilter:wi,magFilter:wi}:{};z.map!==null&&z.map.dispose(),z.map=new Gr(a.x,a.y,D),z.map.texture.name=he.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const ie=z.getViewportCount();for(let D=0;D<ie;D++){const te=z.getViewport(D);u.set(l.x*te.x,l.y*te.y,l.x*te.z,l.y*te.w),ce.viewport(u),z.updateMatrices(he,D),s=z.getFrustum(),R(V,j,z.camera,he,this.type)}z.isPointLightShadow!==!0&&this.type===nr&&O(z,j),z.needsUpdate=!1}_=this.type,E.needsUpdate=!1,n.setRenderTarget(b,C,N)};function O(F,V){const j=e.update(A);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Gr(a.x,a.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(V,null,j,x,A,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(V,null,j,y,A,null)}function I(F,V,j,b){let C=null;const N=j.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(N!==void 0)C=N;else if(C=j.isPointLight===!0?p:d,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){const ce=C.uuid,ne=V.uuid;let re=f[ce];re===void 0&&(re={},f[ce]=re);let fe=re[ne];fe===void 0&&(fe=C.clone(),re[ne]=fe,V.addEventListener("dispose",B)),C=fe}if(C.visible=V.visible,C.wireframe=V.wireframe,b===nr?C.side=V.shadowSide!==null?V.shadowSide:V.side:C.side=V.shadowSide!==null?V.shadowSide:g[V.side],C.alphaMap=V.alphaMap,C.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,C.map=V.map,C.clipShadows=V.clipShadows,C.clippingPlanes=V.clippingPlanes,C.clipIntersection=V.clipIntersection,C.displacementMap=V.displacementMap,C.displacementScale=V.displacementScale,C.displacementBias=V.displacementBias,C.wireframeLinewidth=V.wireframeLinewidth,C.linewidth=V.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ce=n.properties.get(C);ce.light=j}return C}function R(F,V,j,b,C){if(F.visible===!1)return;if(F.layers.test(V.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===nr)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,F.matrixWorld);const ne=e.update(F),re=F.material;if(Array.isArray(re)){const fe=ne.groups;for(let se=0,he=fe.length;se<he;se++){const z=fe[se],ae=re[z.materialIndex];if(ae&&ae.visible){const ie=I(F,ae,b,C);F.onBeforeShadow(n,F,V,j,ne,ie,z),n.renderBufferDirect(j,null,ne,ie,F,z),F.onAfterShadow(n,F,V,j,ne,ie,z)}}}else if(re.visible){const fe=I(F,re,b,C);F.onBeforeShadow(n,F,V,j,ne,fe,null),n.renderBufferDirect(j,null,ne,fe,F,null),F.onAfterShadow(n,F,V,j,ne,fe,null)}}const ce=F.children;for(let ne=0,re=ce.length;ne<re;ne++)R(ce[ne],V,j,b,C)}function B(F){F.target.removeEventListener("dispose",B);for(const j in f){const b=f[j],C=F.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}const iA={[sh]:oh,[ah]:uh,[lh]:dh,[xo]:ch,[oh]:sh,[uh]:ah,[dh]:lh,[ch]:xo};function rA(n,e){function t(){let H=!1;const ye=new $t;let Te=null;const Ie=new $t(0,0,0,0);return{setMask:function(xe){Te!==xe&&!H&&(n.colorMask(xe,xe,xe,xe),Te=xe)},setLocked:function(xe){H=xe},setClear:function(xe,ue,Ve,ot,Ct){Ct===!0&&(xe*=ot,ue*=ot,Ve*=ot),ye.set(xe,ue,Ve,ot),Ie.equals(ye)===!1&&(n.clearColor(xe,ue,Ve,ot),Ie.copy(ye))},reset:function(){H=!1,Te=null,Ie.set(-1,0,0,0)}}}function s(){let H=!1,ye=!1,Te=null,Ie=null,xe=null;return{setReversed:function(ue){if(ye!==ue){const Ve=e.get("EXT_clip_control");ue?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ye=ue;const ot=xe;xe=null,this.setClear(ot)}},getReversed:function(){return ye},setTest:function(ue){ue?de(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ue){Te!==ue&&!H&&(n.depthMask(ue),Te=ue)},setFunc:function(ue){if(ye&&(ue=iA[ue]),Ie!==ue){switch(ue){case sh:n.depthFunc(n.NEVER);break;case oh:n.depthFunc(n.ALWAYS);break;case ah:n.depthFunc(n.LESS);break;case xo:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case ch:n.depthFunc(n.GEQUAL);break;case uh:n.depthFunc(n.GREATER);break;case dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=ue}},setLocked:function(ue){H=ue},setClear:function(ue){xe!==ue&&(ye&&(ue=1-ue),n.clearDepth(ue),xe=ue)},reset:function(){H=!1,Te=null,Ie=null,xe=null,ye=!1}}}function a(){let H=!1,ye=null,Te=null,Ie=null,xe=null,ue=null,Ve=null,ot=null,Ct=null;return{setTest:function(gt){H||(gt?de(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(gt){ye!==gt&&!H&&(n.stencilMask(gt),ye=gt)},setFunc:function(gt,Kn,vn){(Te!==gt||Ie!==Kn||xe!==vn)&&(n.stencilFunc(gt,Kn,vn),Te=gt,Ie=Kn,xe=vn)},setOp:function(gt,Kn,vn){(ue!==gt||Ve!==Kn||ot!==vn)&&(n.stencilOp(gt,Kn,vn),ue=gt,Ve=Kn,ot=vn)},setLocked:function(gt){H=gt},setClear:function(gt){Ct!==gt&&(n.clearStencil(gt),Ct=gt)},reset:function(){H=!1,ye=null,Te=null,Ie=null,xe=null,ue=null,Ve=null,ot=null,Ct=null}}}const l=new t,u=new s,d=new a,p=new WeakMap,f=new WeakMap;let v={},g={},x=new WeakMap,y=[],T=null,A=!1,E=null,_=null,O=null,I=null,R=null,B=null,F=null,V=new Dt(0,0,0),j=0,b=!1,C=null,N=null,ce=null,ne=null,re=null;const fe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,he=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(z)[1]),se=he>=1):z.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),se=he>=2);let ae=null,ie={};const D=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),ke=new $t().fromArray(D),Fe=new $t().fromArray(te);function Z(H,ye,Te,Ie){const xe=new Uint8Array(4),ue=n.createTexture();n.bindTexture(H,ue),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<Te;Ve++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ye+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ue}const pe={};pe[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),de(n.DEPTH_TEST),u.setFunc(xo),vt(!1),qe(sv),de(n.CULL_FACE),Mt(Or);function de(H){v[H]!==!0&&(n.enable(H),v[H]=!0)}function Ae(H){v[H]!==!1&&(n.disable(H),v[H]=!1)}function Pe(H,ye){return g[H]!==ye?(n.bindFramebuffer(H,ye),g[H]=ye,H===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=ye),H===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ze(H,ye){let Te=y,Ie=!1;if(H){Te=x.get(ye),Te===void 0&&(Te=[],x.set(ye,Te));const xe=H.textures;if(Te.length!==xe.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ve=xe.length;ue<Ve;ue++)Te[ue]=n.COLOR_ATTACHMENT0+ue;Te.length=xe.length,Ie=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(Te)}function Ft(H){return T!==H?(n.useProgram(H),T=H,!0):!1}const pt={[vs]:n.FUNC_ADD,[qy]:n.FUNC_SUBTRACT,[$y]:n.FUNC_REVERSE_SUBTRACT};pt[Zy]=n.MIN,pt[Ky]=n.MAX;const U={[Qy]:n.ZERO,[Jy]:n.ONE,[eE]:n.SRC_COLOR,[ih]:n.SRC_ALPHA,[oE]:n.SRC_ALPHA_SATURATE,[rE]:n.DST_COLOR,[nE]:n.DST_ALPHA,[tE]:n.ONE_MINUS_SRC_COLOR,[rh]:n.ONE_MINUS_SRC_ALPHA,[sE]:n.ONE_MINUS_DST_COLOR,[iE]:n.ONE_MINUS_DST_ALPHA,[aE]:n.CONSTANT_COLOR,[lE]:n.ONE_MINUS_CONSTANT_COLOR,[cE]:n.CONSTANT_ALPHA,[uE]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(H,ye,Te,Ie,xe,ue,Ve,ot,Ct,gt){if(H===Or){A===!0&&(Ae(n.BLEND),A=!1);return}if(A===!1&&(de(n.BLEND),A=!0),H!==Yy){if(H!==E||gt!==b){if((_!==vs||R!==vs)&&(n.blendEquation(n.FUNC_ADD),_=vs,R=vs),gt)switch(H){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ov:n.blendFunc(n.ONE,n.ONE);break;case av:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lv:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ov:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case av:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}O=null,I=null,B=null,F=null,V.set(0,0,0),j=0,E=H,b=gt}return}xe=xe||ye,ue=ue||Te,Ve=Ve||Ie,(ye!==_||xe!==R)&&(n.blendEquationSeparate(pt[ye],pt[xe]),_=ye,R=xe),(Te!==O||Ie!==I||ue!==B||Ve!==F)&&(n.blendFuncSeparate(U[Te],U[Ie],U[ue],U[Ve]),O=Te,I=Ie,B=ue,F=Ve),(ot.equals(V)===!1||Ct!==j)&&(n.blendColor(ot.r,ot.g,ot.b,Ct),V.copy(ot),j=Ct),E=H,b=!1}function Ke(H,ye){H.side===ir?Ae(n.CULL_FACE):de(n.CULL_FACE);let Te=H.side===zn;ye&&(Te=!Te),vt(Te),H.blending===mo&&H.transparent===!1?Mt(Or):Mt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),u.setFunc(H.depthFunc),u.setTest(H.depthTest),u.setMask(H.depthWrite),l.setMask(H.colorWrite);const Ie=H.stencilWrite;d.setTest(Ie),Ie&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(H){C!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),C=H)}function qe(H){H!==Wy?(de(n.CULL_FACE),H!==N&&(H===sv?n.cullFace(n.BACK):H===Xy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),N=H}function Ut(H){H!==ce&&(se&&n.lineWidth(H),ce=H)}function Ne(H,ye,Te){H?(de(n.POLYGON_OFFSET_FILL),(ne!==ye||re!==Te)&&(n.polygonOffset(ye,Te),ne=ye,re=Te)):Ae(n.POLYGON_OFFSET_FILL)}function at(H){H?de(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function zt(H){H===void 0&&(H=n.TEXTURE0+fe-1),ae!==H&&(n.activeTexture(H),ae=H)}function Bt(H,ye,Te){Te===void 0&&(ae===null?Te=n.TEXTURE0+fe-1:Te=ae);let Ie=ie[Te];Ie===void 0&&(Ie={type:void 0,texture:void 0},ie[Te]=Ie),(Ie.type!==H||Ie.texture!==ye)&&(ae!==Te&&(n.activeTexture(Te),ae=Te),n.bindTexture(H,ye||pe[H]),Ie.type=H,Ie.texture=ye)}function P(){const H=ie[ae];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(H){ke.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ke.copy(H))}function nt(H){Fe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Fe.copy(H))}function We(H,ye){let Te=f.get(ye);Te===void 0&&(Te=new WeakMap,f.set(ye,Te));let Ie=Te.get(H);Ie===void 0&&(Ie=n.getUniformBlockIndex(ye,H.name),Te.set(H,Ie))}function Ce(H,ye){const Ie=f.get(ye).get(H);p.get(ye)!==Ie&&(n.uniformBlockBinding(ye,Ie,H.__bindingPointIndex),p.set(ye,Ie))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),v={},ae=null,ie={},g={},x=new WeakMap,y=[],T=null,A=!1,E=null,_=null,O=null,I=null,R=null,B=null,F=null,V=new Dt(0,0,0),j=0,b=!1,C=null,N=null,ce=null,ne=null,re=null,ke.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:de,disable:Ae,bindFramebuffer:Pe,drawBuffers:Ze,useProgram:Ft,setBlending:Mt,setMaterial:Ke,setFlipSided:vt,setCullFace:qe,setLineWidth:Ut,setPolygonOffset:Ne,setScissorTest:at,activeTexture:zt,bindTexture:Bt,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:Ye,texImage3D:Se,updateUBOMapping:We,uniformBlockBinding:Ce,texStorage2D:we,texStorage3D:ze,texSubImage2D:le,texSubImage3D:ge,compressedTexSubImage2D:oe,compressedTexSubImage3D:je,scissor:Le,viewport:nt,reset:lt}}function sA(n,e,t,s,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Pt,v=new WeakMap;let g;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,M){return y?new OffscreenCanvas(P,M):Ia("canvas")}function A(P,M,q){let le=1;const ge=Bt(P);if((ge.width>q||ge.height>q)&&(le=q/Math.max(ge.width,ge.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const oe=Math.floor(le*ge.width),je=Math.floor(le*ge.height);g===void 0&&(g=T(oe,je));const we=M?T(oe,je):g;return we.width=oe,we.height=je,we.getContext("2d").drawImage(P,0,0,oe,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+oe+"x"+je+")."),we}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),P;return P}function E(P){return P.generateMipmaps}function _(P){n.generateMipmap(P)}function O(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(P,M,q,le,ge=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe=M;if(M===n.RED&&(q===n.FLOAT&&(oe=n.R32F),q===n.HALF_FLOAT&&(oe=n.R16F),q===n.UNSIGNED_BYTE&&(oe=n.R8)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.R8UI),q===n.UNSIGNED_SHORT&&(oe=n.R16UI),q===n.UNSIGNED_INT&&(oe=n.R32UI),q===n.BYTE&&(oe=n.R8I),q===n.SHORT&&(oe=n.R16I),q===n.INT&&(oe=n.R32I)),M===n.RG&&(q===n.FLOAT&&(oe=n.RG32F),q===n.HALF_FLOAT&&(oe=n.RG16F),q===n.UNSIGNED_BYTE&&(oe=n.RG8)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.RG8UI),q===n.UNSIGNED_SHORT&&(oe=n.RG16UI),q===n.UNSIGNED_INT&&(oe=n.RG32UI),q===n.BYTE&&(oe=n.RG8I),q===n.SHORT&&(oe=n.RG16I),q===n.INT&&(oe=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),q===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),q===n.UNSIGNED_INT&&(oe=n.RGB32UI),q===n.BYTE&&(oe=n.RGB8I),q===n.SHORT&&(oe=n.RGB16I),q===n.INT&&(oe=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),q===n.UNSIGNED_INT&&(oe=n.RGBA32UI),q===n.BYTE&&(oe=n.RGBA8I),q===n.SHORT&&(oe=n.RGBA16I),q===n.INT&&(oe=n.RGBA32I)),M===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),M===n.RGBA){const je=ge?Tc:yt.getTransfer(le);q===n.FLOAT&&(oe=n.RGBA32F),q===n.HALF_FLOAT&&(oe=n.RGBA16F),q===n.UNSIGNED_BYTE&&(oe=je===It?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function R(P,M){let q;return P?M===null||M===xs||M===Ra?q=n.DEPTH24_STENCIL8:M===rr?q=n.DEPTH32F_STENCIL8:M===Ca&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xs||M===Ra?q=n.DEPTH_COMPONENT24:M===rr?q=n.DEPTH_COMPONENT32F:M===Ca&&(q=n.DEPTH_COMPONENT16),q}function B(P,M){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==wi&&P.minFilter!==Si?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function F(P){const M=P.target;M.removeEventListener("dispose",F),j(M),M.isVideoTexture&&v.delete(M)}function V(P){const M=P.target;M.removeEventListener("dispose",V),C(M)}function j(P){const M=s.get(P);if(M.__webglInit===void 0)return;const q=P.source,le=x.get(q);if(le){const ge=le[M.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(P),Object.keys(le).length===0&&x.delete(q)}s.remove(P)}function b(P){const M=s.get(P);n.deleteTexture(M.__webglTexture);const q=P.source,le=x.get(q);delete le[M.__cacheKey],u.memory.textures--}function C(P){const M=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let ge=0;ge<M.__webglFramebuffer[le].length;ge++)n.deleteFramebuffer(M.__webglFramebuffer[le][ge]);else n.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)n.deleteFramebuffer(M.__webglFramebuffer[le]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const q=P.textures;for(let le=0,ge=q.length;le<ge;le++){const oe=s.get(q[le]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),u.memory.textures--),s.remove(q[le])}s.remove(P)}let N=0;function ce(){N=0}function ne(){const P=N;return P>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+a.maxTextures),N+=1,P}function re(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function fe(P,M){const q=s.get(P);if(P.isVideoTexture&&at(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const le=P.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function se(P,M){const q=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){pe(q,P,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function he(P,M){const q=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){pe(q,P,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function z(P,M){const q=s.get(P);if(P.version>0&&q.__version!==P.version){de(q,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}const ae={[ph]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[mh]:n.MIRRORED_REPEAT},ie={[wi]:n.NEAREST,[xE]:n.NEAREST_MIPMAP_NEAREST,[ql]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[Cd]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},D={[wE]:n.NEVER,[PE]:n.ALWAYS,[TE]:n.LESS,[wg]:n.LEQUAL,[AE]:n.EQUAL,[bE]:n.GEQUAL,[CE]:n.GREATER,[RE]:n.NOTEQUAL};function te(P,M){if(M.type===rr&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Si||M.magFilter===Cd||M.magFilter===ql||M.magFilter===Nr||M.minFilter===Si||M.minFilter===Cd||M.minFilter===ql||M.minFilter===Nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ae[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ae[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ae[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ie[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ie[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,D[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wi||M.minFilter!==ql&&M.minFilter!==Nr||M.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||s.get(M).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),s.get(M).__currentAnisotropy=M.anisotropy}}}function ke(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",F));const le=M.source;let ge=x.get(le);ge===void 0&&(ge={},x.set(le,ge));const oe=re(M);if(oe!==P.__cacheKey){ge[oe]===void 0&&(ge[oe]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,q=!0),ge[oe].usedTimes++;const je=ge[P.__cacheKey];je!==void 0&&(ge[P.__cacheKey].usedTimes--,je.usedTimes===0&&b(M)),P.__cacheKey=oe,P.__webglTexture=ge[oe].texture}return q}function Fe(P,M,q){return Math.floor(Math.floor(P/q)/M)}function Z(P,M,q,le){const oe=P.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,le,M.data);else{oe.sort((Se,Le)=>Se.start-Le.start);let je=0;for(let Se=1;Se<oe.length;Se++){const Le=oe[je],nt=oe[Se],We=Le.start+Le.count,Ce=Fe(nt.start,M.width,4),lt=Fe(Le.start,M.width,4);nt.start<=We+1&&Ce===lt&&Fe(nt.start+nt.count-1,M.width,4)===Ce?Le.count=Math.max(Le.count,nt.start+nt.count-Le.start):(++je,oe[je]=nt)}oe.length=je+1;const we=n.getParameter(n.UNPACK_ROW_LENGTH),ze=n.getParameter(n.UNPACK_SKIP_PIXELS),Ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Se=0,Le=oe.length;Se<Le;Se++){const nt=oe[Se],We=Math.floor(nt.start/4),Ce=Math.ceil(nt.count/4),lt=We%M.width,H=Math.floor(We/M.width),ye=Ce,Te=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,lt,H,ye,Te,q,le,M.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,we),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ye)}}function pe(P,M,q){let le=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=n.TEXTURE_3D);const ge=ke(P,M),oe=M.source;t.bindTexture(le,P.__webglTexture,n.TEXTURE0+q);const je=s.get(oe);if(oe.version!==je.__version||ge===!0){t.activeTexture(n.TEXTURE0+q);const we=yt.getPrimaries(yt.workingColorSpace),ze=M.colorSpace===Ur?null:yt.getPrimaries(M.colorSpace),Ye=M.colorSpace===Ur||we===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Se=A(M.image,!1,a.maxTextureSize);Se=zt(M,Se);const Le=l.convert(M.format,M.colorSpace),nt=l.convert(M.type);let We=I(M.internalFormat,Le,nt,M.colorSpace,M.isVideoTexture);te(le,M);let Ce;const lt=M.mipmaps,H=M.isVideoTexture!==!0,ye=je.__version===void 0||ge===!0,Te=oe.dataReady,Ie=B(M,Se);if(M.isDepthTexture)We=R(M.format===Pa,M.type),ye&&(H?t.texStorage2D(n.TEXTURE_2D,1,We,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,We,Se.width,Se.height,0,Le,nt,null));else if(M.isDataTexture)if(lt.length>0){H&&ye&&t.texStorage2D(n.TEXTURE_2D,Ie,We,lt[0].width,lt[0].height);for(let xe=0,ue=lt.length;xe<ue;xe++)Ce=lt[xe],H?Te&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ce.width,Ce.height,Le,nt,Ce.data):t.texImage2D(n.TEXTURE_2D,xe,We,Ce.width,Ce.height,0,Le,nt,Ce.data);M.generateMipmaps=!1}else H?(ye&&t.texStorage2D(n.TEXTURE_2D,Ie,We,Se.width,Se.height),Te&&Z(M,Se,Le,nt)):t.texImage2D(n.TEXTURE_2D,0,We,Se.width,Se.height,0,Le,nt,Se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,We,lt[0].width,lt[0].height,Se.depth);for(let xe=0,ue=lt.length;xe<ue;xe++)if(Ce=lt[xe],M.format!==Mi)if(Le!==null)if(H){if(Te)if(M.layerUpdates.size>0){const Ve=Dv(Ce.width,Ce.height,M.format,M.type);for(const ot of M.layerUpdates){const Ct=Ce.data.subarray(ot*Ve/Ce.data.BYTES_PER_ELEMENT,(ot+1)*Ve/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,ot,Ce.width,Ce.height,1,Le,Ct)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Ce.width,Ce.height,Se.depth,Le,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,We,Ce.width,Ce.height,Se.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Ce.width,Ce.height,Se.depth,Le,nt,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,We,Ce.width,Ce.height,Se.depth,0,Le,nt,Ce.data)}else{H&&ye&&t.texStorage2D(n.TEXTURE_2D,Ie,We,lt[0].width,lt[0].height);for(let xe=0,ue=lt.length;xe<ue;xe++)Ce=lt[xe],M.format!==Mi?Le!==null?H?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,Ce.width,Ce.height,Le,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,We,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Te&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ce.width,Ce.height,Le,nt,Ce.data):t.texImage2D(n.TEXTURE_2D,xe,We,Ce.width,Ce.height,0,Le,nt,Ce.data)}else if(M.isDataArrayTexture)if(H){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,We,Se.width,Se.height,Se.depth),Te)if(M.layerUpdates.size>0){const xe=Dv(Se.width,Se.height,M.format,M.type);for(const ue of M.layerUpdates){const Ve=Se.data.subarray(ue*xe/Se.data.BYTES_PER_ELEMENT,(ue+1)*xe/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,Se.width,Se.height,1,Le,nt,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Le,nt,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,Se.width,Se.height,Se.depth,0,Le,nt,Se.data);else if(M.isData3DTexture)H?(ye&&t.texStorage3D(n.TEXTURE_3D,Ie,We,Se.width,Se.height,Se.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Le,nt,Se.data)):t.texImage3D(n.TEXTURE_3D,0,We,Se.width,Se.height,Se.depth,0,Le,nt,Se.data);else if(M.isFramebufferTexture){if(ye)if(H)t.texStorage2D(n.TEXTURE_2D,Ie,We,Se.width,Se.height);else{let xe=Se.width,ue=Se.height;for(let Ve=0;Ve<Ie;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,We,xe,ue,0,Le,nt,null),xe>>=1,ue>>=1}}else if(lt.length>0){if(H&&ye){const xe=Bt(lt[0]);t.texStorage2D(n.TEXTURE_2D,Ie,We,xe.width,xe.height)}for(let xe=0,ue=lt.length;xe<ue;xe++)Ce=lt[xe],H?Te&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Le,nt,Ce):t.texImage2D(n.TEXTURE_2D,xe,We,Le,nt,Ce);M.generateMipmaps=!1}else if(H){if(ye){const xe=Bt(Se);t.texStorage2D(n.TEXTURE_2D,Ie,We,xe.width,xe.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,nt,Se)}else t.texImage2D(n.TEXTURE_2D,0,We,Le,nt,Se);E(M)&&_(le),je.__version=oe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function de(P,M,q){if(M.image.length!==6)return;const le=ke(P,M),ge=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const oe=s.get(ge);if(ge.version!==oe.__version||le===!0){t.activeTexture(n.TEXTURE0+q);const je=yt.getPrimaries(yt.workingColorSpace),we=M.colorSpace===Ur?null:yt.getPrimaries(M.colorSpace),ze=M.colorSpace===Ur||je===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const Ye=M.isCompressedTexture||M.image[0].isCompressedTexture,Se=M.image[0]&&M.image[0].isDataTexture,Le=[];for(let ue=0;ue<6;ue++)!Ye&&!Se?Le[ue]=A(M.image[ue],!0,a.maxCubemapSize):Le[ue]=Se?M.image[ue].image:M.image[ue],Le[ue]=zt(M,Le[ue]);const nt=Le[0],We=l.convert(M.format,M.colorSpace),Ce=l.convert(M.type),lt=I(M.internalFormat,We,Ce,M.colorSpace),H=M.isVideoTexture!==!0,ye=oe.__version===void 0||le===!0,Te=ge.dataReady;let Ie=B(M,nt);te(n.TEXTURE_CUBE_MAP,M);let xe;if(Ye){H&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,lt,nt.width,nt.height);for(let ue=0;ue<6;ue++){xe=Le[ue].mipmaps;for(let Ve=0;Ve<xe.length;Ve++){const ot=xe[Ve];M.format!==Mi?We!==null?H?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,0,0,ot.width,ot.height,We,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,lt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,0,0,ot.width,ot.height,We,Ce,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,lt,ot.width,ot.height,0,We,Ce,ot.data)}}}else{if(xe=M.mipmaps,H&&ye){xe.length>0&&Ie++;const ue=Bt(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,lt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Se){H?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le[ue].width,Le[ue].height,We,Ce,Le[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,lt,Le[ue].width,Le[ue].height,0,We,Ce,Le[ue].data);for(let Ve=0;Ve<xe.length;Ve++){const Ct=xe[Ve].image[ue].image;H?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,0,0,Ct.width,Ct.height,We,Ce,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,lt,Ct.width,Ct.height,0,We,Ce,Ct.data)}}else{H?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,We,Ce,Le[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,lt,We,Ce,Le[ue]);for(let Ve=0;Ve<xe.length;Ve++){const ot=xe[Ve];H?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,0,0,We,Ce,ot.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,lt,We,Ce,ot.image[ue])}}}E(M)&&_(n.TEXTURE_CUBE_MAP),oe.__version=ge.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ae(P,M,q,le,ge,oe){const je=l.convert(q.format,q.colorSpace),we=l.convert(q.type),ze=I(q.internalFormat,je,we,q.colorSpace),Ye=s.get(M),Se=s.get(q);if(Se.__renderTarget=M,!Ye.__hasExternalTextures){const Le=Math.max(1,M.width>>oe),nt=Math.max(1,M.height>>oe);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,oe,ze,Le,nt,M.depth,0,je,we,null):t.texImage2D(ge,oe,ze,Le,nt,0,je,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ne(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ge,Se.__webglTexture,0,Ut(M)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ge,Se.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(P,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){const le=M.depthTexture,ge=le&&le.isDepthTexture?le.type:null,oe=R(M.stencilBuffer,ge),je=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=Ut(M);Ne(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,oe,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,oe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,oe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,je,n.RENDERBUFFER,P)}else{const le=M.textures;for(let ge=0;ge<le.length;ge++){const oe=le[ge],je=l.convert(oe.format,oe.colorSpace),we=l.convert(oe.type),ze=I(oe.internalFormat,je,we,oe.colorSpace),Ye=Ut(M);q&&Ne(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,ze,M.width,M.height):Ne(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,ze,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ze,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ze(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=s.get(M.depthTexture);le.__renderTarget=M,(!le.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),fe(M.depthTexture,0);const ge=le.__webglTexture,oe=Ut(M);if(M.depthTexture.format===ba)Ne(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(M.depthTexture.format===Pa)Ne(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Ft(P){const M=s.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){const ge=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ge)};le.addEventListener("dispose",ge),M.__depthDisposeCallback=ge}M.__boundDepthTexture=le}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const le=P.texture.mipmaps;le&&le.length>0?Ze(M.__webglFramebuffer[0],P):Ze(M.__webglFramebuffer,P)}else if(q){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=n.createRenderbuffer(),Pe(M.__webglDepthbuffer[le],P,!1);else{const ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,oe)}}else{const le=P.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Pe(M.__webglDepthbuffer,P,!1);else{const ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,oe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(P,M,q){const le=s.get(P);M!==void 0&&Ae(le.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ft(P)}function U(P){const M=P.texture,q=s.get(P),le=s.get(M);P.addEventListener("dispose",V);const ge=P.textures,oe=P.isWebGLCubeRenderTarget===!0,je=ge.length>1;if(je||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=M.version,u.memory.textures++),oe){q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[we]=[];for(let ze=0;ze<M.mipmaps.length;ze++)q.__webglFramebuffer[we][ze]=n.createFramebuffer()}else q.__webglFramebuffer[we]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let we=0;we<M.mipmaps.length;we++)q.__webglFramebuffer[we]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(je)for(let we=0,ze=ge.length;we<ze;we++){const Ye=s.get(ge[we]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),u.memory.textures++)}if(P.samples>0&&Ne(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let we=0;we<ge.length;we++){const ze=ge[we];q.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[we]);const Ye=l.convert(ze.format,ze.colorSpace),Se=l.convert(ze.type),Le=I(ze.internalFormat,Ye,Se,ze.colorSpace,P.isXRRenderTarget===!0),nt=Ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Le,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,q.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),te(n.TEXTURE_CUBE_MAP,M);for(let we=0;we<6;we++)if(M.mipmaps&&M.mipmaps.length>0)for(let ze=0;ze<M.mipmaps.length;ze++)Ae(q.__webglFramebuffer[we][ze],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze);else Ae(q.__webglFramebuffer[we],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);E(M)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let we=0,ze=ge.length;we<ze;we++){const Ye=ge[we],Se=s.get(Ye);let Le=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Le=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,Se.__webglTexture),te(Le,Ye),Ae(q.__webglFramebuffer,P,Ye,n.COLOR_ATTACHMENT0+we,Le,0),E(Ye)&&_(Le)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,le.__webglTexture),te(we,M),M.mipmaps&&M.mipmaps.length>0)for(let ze=0;ze<M.mipmaps.length;ze++)Ae(q.__webglFramebuffer[ze],P,M,n.COLOR_ATTACHMENT0,we,ze);else Ae(q.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,we,0);E(M)&&_(we),t.unbindTexture()}P.depthBuffer&&Ft(P)}function Mt(P){const M=P.textures;for(let q=0,le=M.length;q<le;q++){const ge=M[q];if(E(ge)){const oe=O(P),je=s.get(ge).__webglTexture;t.bindTexture(oe,je),_(oe),t.unbindTexture()}}}const Ke=[],vt=[];function qe(P){if(P.samples>0){if(Ne(P)===!1){const M=P.textures,q=P.width,le=P.height;let ge=n.COLOR_BUFFER_BIT;const oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,je=s.get(P),we=M.length>1;if(we)for(let Ye=0;Ye<M.length;Ye++)t.bindFramebuffer(n.FRAMEBUFFER,je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);const ze=P.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Ye=0;Ye<M.length;Ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,je.__webglColorRenderbuffer[Ye]);const Se=s.get(M[Ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,q,le,0,0,q,le,ge,n.NEAREST),p===!0&&(Ke.length=0,vt.length=0,Ke.push(n.COLOR_ATTACHMENT0+Ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ke.push(oe),vt.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Ye=0;Ye<M.length;Ye++){t.bindFramebuffer(n.FRAMEBUFFER,je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,je.__webglColorRenderbuffer[Ye]);const Se=s.get(M[Ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ut(P){return Math.min(a.maxSamples,P.samples)}function Ne(P){const M=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function at(P){const M=u.render.frame;v.get(P)!==M&&(v.set(P,M),P.update())}function zt(P,M){const q=P.colorSpace,le=P.format,ge=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ys&&q!==Ur&&(yt.getTransfer(q)===It?(le!==Mi||ge!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(f.width=P.naturalWidth||P.width,f.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(f.width=P.displayWidth,f.height=P.displayHeight):(f.width=P.width,f.height=P.height),f}this.allocateTextureUnit=ne,this.resetTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=se,this.setTexture3D=he,this.setTextureCube=z,this.rebindTextures=pt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ne}function oA(n,e){function t(s,a=Ur){let l;const u=yt.getTransfer(a);if(s===ar)return n.UNSIGNED_BYTE;if(s===rf)return n.UNSIGNED_SHORT_4_4_4_4;if(s===sf)return n.UNSIGNED_SHORT_5_5_5_1;if(s===_g)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===vg)return n.BYTE;if(s===gg)return n.SHORT;if(s===Ca)return n.UNSIGNED_SHORT;if(s===nf)return n.INT;if(s===xs)return n.UNSIGNED_INT;if(s===rr)return n.FLOAT;if(s===Ua)return n.HALF_FLOAT;if(s===xg)return n.ALPHA;if(s===yg)return n.RGB;if(s===Mi)return n.RGBA;if(s===ba)return n.DEPTH_COMPONENT;if(s===Pa)return n.DEPTH_STENCIL;if(s===Eg)return n.RED;if(s===of)return n.RED_INTEGER;if(s===Sg)return n.RG;if(s===af)return n.RG_INTEGER;if(s===lf)return n.RGBA_INTEGER;if(s===gc||s===_c||s===xc||s===yc)if(u===It)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===gc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===_c)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===xc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===yc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===gc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===_c)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===xc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===yc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vh||s===gh||s===_h||s===xh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===vh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===gh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===_h)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===xh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===yh||s===Eh||s===Sh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===yh||s===Eh)return u===It?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Sh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Mh||s===wh||s===Th||s===Ah||s===Ch||s===Rh||s===bh||s===Ph||s===Lh||s===Ih||s===Dh||s===Uh||s===Nh||s===Oh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Mh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===wh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Th)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ah)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ch)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===bh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ph)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Lh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ih)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Dh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Uh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Nh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Oh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ec||s===Fh||s===kh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Ec)return u===It?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Fh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===kh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Mg||s===zh||s===Bh||s===Hh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Ec)return l.COMPRESSED_RED_RGTC1_EXT;if(s===zh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Bh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Hh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ra?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:t}}class Bg extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const aA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lA=`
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

}`;class cA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new Bg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Wr({vertexShader:aA,fragmentShader:lA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new li(new Nc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uA extends wo{constructor(e,t){super();const s=this;let a=null,l=1,u=null,d="local-floor",p=1,f=null,v=null,g=null,x=null,y=null,T=null;const A=new cA,E={},_=t.getContextAttributes();let O=null,I=null;const R=[],B=[],F=new Pt;let V=null;const j=new ai;j.viewport=new $t;const b=new ai;b.viewport=new $t;const C=[j,b],N=new PS;let ce=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=R[Z];return pe===void 0&&(pe=new qd,R[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=R[Z];return pe===void 0&&(pe=new qd,R[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=R[Z];return pe===void 0&&(pe=new qd,R[Z]=pe),pe.getHandSpace()};function re(Z){const pe=B.indexOf(Z.inputSource);if(pe===-1)return;const de=R[pe];de!==void 0&&(de.update(Z.inputSource,Z.frame,f||u),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function fe(){a.removeEventListener("select",re),a.removeEventListener("selectstart",re),a.removeEventListener("selectend",re),a.removeEventListener("squeeze",re),a.removeEventListener("squeezestart",re),a.removeEventListener("squeezeend",re),a.removeEventListener("end",fe),a.removeEventListener("inputsourceschange",se);for(let Z=0;Z<R.length;Z++){const pe=B[Z];pe!==null&&(B[Z]=null,R[Z].disconnect(pe))}ce=null,ne=null,A.reset();for(const Z in E)delete E[Z];e.setRenderTarget(O),y=null,x=null,g=null,a=null,I=null,Fe.stop(),s.isPresenting=!1,e.setPixelRatio(V),e.setSize(F.width,F.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(O=e.getRenderTarget(),a.addEventListener("select",re),a.addEventListener("selectstart",re),a.addEventListener("selectend",re),a.addEventListener("squeeze",re),a.addEventListener("squeezestart",re),a.addEventListener("squeezeend",re),a.addEventListener("end",fe),a.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(F),typeof XRWebGLBinding<"u"&&(g=new XRWebGLBinding(a,t)),g!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ae=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?Pa:ba,Ae=_.stencil?Ra:xs);const Ze={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:l};x=g.createProjectionLayer(Ze),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),I=new Gr(x.textureWidth,x.textureHeight,{format:Mi,type:ar,depthTexture:new Ug(x.textureWidth,x.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,de),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),I=new Gr(y.framebufferWidth,y.framebufferHeight,{format:Mi,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),f=null,u=await a.requestReferenceSpace(d),Fe.setContext(a),Fe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function se(Z){for(let pe=0;pe<Z.removed.length;pe++){const de=Z.removed[pe],Ae=B.indexOf(de);Ae>=0&&(B[Ae]=null,R[Ae].disconnect(de))}for(let pe=0;pe<Z.added.length;pe++){const de=Z.added[pe];let Ae=B.indexOf(de);if(Ae===-1){for(let Ze=0;Ze<R.length;Ze++)if(Ze>=B.length){B.push(de),Ae=Ze;break}else if(B[Ze]===null){B[Ze]=de,Ae=Ze;break}if(Ae===-1)break}const Pe=R[Ae];Pe&&Pe.connect(de)}}const he=new K,z=new K;function ae(Z,pe,de){he.setFromMatrixPosition(pe.matrixWorld),z.setFromMatrixPosition(de.matrixWorld);const Ae=he.distanceTo(z),Pe=pe.projectionMatrix.elements,Ze=de.projectionMatrix.elements,Ft=Pe[14]/(Pe[10]-1),pt=Pe[14]/(Pe[10]+1),U=(Pe[9]+1)/Pe[5],Mt=(Pe[9]-1)/Pe[5],Ke=(Pe[8]-1)/Pe[0],vt=(Ze[8]+1)/Ze[0],qe=Ft*Ke,Ut=Ft*vt,Ne=Ae/(-Ke+vt),at=Ne*-Ke;if(pe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(at),Z.translateZ(Ne),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pe[10]===-1)Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const zt=Ft+Ne,Bt=pt+Ne,P=qe-at,M=Ut+(Ae-at),q=U*pt/Bt*zt,le=Mt*pt/Bt*zt;Z.projectionMatrix.makePerspective(P,M,q,le,zt,Bt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let pe=Z.near,de=Z.far;A.texture!==null&&(A.depthNear>0&&(pe=A.depthNear),A.depthFar>0&&(de=A.depthFar)),N.near=b.near=j.near=pe,N.far=b.far=j.far=de,(ce!==N.near||ne!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),ce=N.near,ne=N.far),N.layers.mask=Z.layers.mask|6,j.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;const Ae=Z.parent,Pe=N.cameras;ie(N,Ae);for(let Ze=0;Ze<Pe.length;Ze++)ie(Pe[Ze],Ae);Pe.length===2?ae(N,j,b):N.projectionMatrix.copy(j.projectionMatrix),D(Z,N,Ae)};function D(Z,pe,de){de===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(de.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=La*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(Z){p=Z,x!==null&&(x.fixedFoveation=Z),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Z)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(N)},this.getCameraTexture=function(Z){return E[Z]};let te=null;function ke(Z,pe){if(v=pe.getViewerPose(f||u),T=pe,v!==null){const de=v.views;y!==null&&(e.setRenderTargetFramebuffer(I,y.framebuffer),e.setRenderTarget(I));let Ae=!1;de.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let pt=0;pt<de.length;pt++){const U=de[pt];let Mt=null;if(y!==null)Mt=y.getViewport(U);else{const vt=g.getViewSubImage(x,U);Mt=vt.viewport,pt===0&&(e.setRenderTargetTextures(I,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(I))}let Ke=C[pt];Ke===void 0&&(Ke=new ai,Ke.layers.enable(pt),Ke.viewport=new $t,C[pt]=Ke),Ke.matrix.fromArray(U.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(U.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),pt===0&&(N.matrix.copy(Ke.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(Ke)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&g){const pt=g.getDepthInformation(de[0]);pt&&pt.isValid&&pt.texture&&A.init(pt,a.renderState)}if(Pe&&Pe.includes("camera-access")&&(e.state.unbindTexture(),g))for(let pt=0;pt<de.length;pt++){const U=de[pt].camera;if(U){let Mt=E[U];Mt||(Mt=new Bg,E[U]=Mt);const Ke=g.getCameraImage(U);Mt.sourceTexture=Ke}}}for(let de=0;de<R.length;de++){const Ae=B[de],Pe=R[de];Ae!==null&&Pe!==void 0&&Pe.update(Ae,pe,f||u)}te&&te(Z,pe),pe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:pe}),T=null}const Fe=new Ng;Fe.setAnimationLoop(ke),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}}const fs=new zi,dA=new Zt;function hA(n,e){function t(E,_){E.matrixAutoUpdate===!0&&E.updateMatrix(),_.value.copy(E.matrix)}function s(E,_){_.color.getRGB(E.fogColor.value,Lg(n)),_.isFog?(E.fogNear.value=_.near,E.fogFar.value=_.far):_.isFogExp2&&(E.fogDensity.value=_.density)}function a(E,_,O,I,R){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(E,_):_.isMeshToonMaterial?(l(E,_),g(E,_)):_.isMeshPhongMaterial?(l(E,_),v(E,_)):_.isMeshStandardMaterial?(l(E,_),x(E,_),_.isMeshPhysicalMaterial&&y(E,_,R)):_.isMeshMatcapMaterial?(l(E,_),T(E,_)):_.isMeshDepthMaterial?l(E,_):_.isMeshDistanceMaterial?(l(E,_),A(E,_)):_.isMeshNormalMaterial?l(E,_):_.isLineBasicMaterial?(u(E,_),_.isLineDashedMaterial&&d(E,_)):_.isPointsMaterial?p(E,_,O,I):_.isSpriteMaterial?f(E,_):_.isShadowMaterial?(E.color.value.copy(_.color),E.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(E,_){E.opacity.value=_.opacity,_.color&&E.diffuse.value.copy(_.color),_.emissive&&E.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(E.map.value=_.map,t(_.map,E.mapTransform)),_.alphaMap&&(E.alphaMap.value=_.alphaMap,t(_.alphaMap,E.alphaMapTransform)),_.bumpMap&&(E.bumpMap.value=_.bumpMap,t(_.bumpMap,E.bumpMapTransform),E.bumpScale.value=_.bumpScale,_.side===zn&&(E.bumpScale.value*=-1)),_.normalMap&&(E.normalMap.value=_.normalMap,t(_.normalMap,E.normalMapTransform),E.normalScale.value.copy(_.normalScale),_.side===zn&&E.normalScale.value.negate()),_.displacementMap&&(E.displacementMap.value=_.displacementMap,t(_.displacementMap,E.displacementMapTransform),E.displacementScale.value=_.displacementScale,E.displacementBias.value=_.displacementBias),_.emissiveMap&&(E.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,E.emissiveMapTransform)),_.specularMap&&(E.specularMap.value=_.specularMap,t(_.specularMap,E.specularMapTransform)),_.alphaTest>0&&(E.alphaTest.value=_.alphaTest);const O=e.get(_),I=O.envMap,R=O.envMapRotation;I&&(E.envMap.value=I,fs.copy(R),fs.x*=-1,fs.y*=-1,fs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),E.envMapRotation.value.setFromMatrix4(dA.makeRotationFromEuler(fs)),E.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=_.reflectivity,E.ior.value=_.ior,E.refractionRatio.value=_.refractionRatio),_.lightMap&&(E.lightMap.value=_.lightMap,E.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,E.lightMapTransform)),_.aoMap&&(E.aoMap.value=_.aoMap,E.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,E.aoMapTransform))}function u(E,_){E.diffuse.value.copy(_.color),E.opacity.value=_.opacity,_.map&&(E.map.value=_.map,t(_.map,E.mapTransform))}function d(E,_){E.dashSize.value=_.dashSize,E.totalSize.value=_.dashSize+_.gapSize,E.scale.value=_.scale}function p(E,_,O,I){E.diffuse.value.copy(_.color),E.opacity.value=_.opacity,E.size.value=_.size*O,E.scale.value=I*.5,_.map&&(E.map.value=_.map,t(_.map,E.uvTransform)),_.alphaMap&&(E.alphaMap.value=_.alphaMap,t(_.alphaMap,E.alphaMapTransform)),_.alphaTest>0&&(E.alphaTest.value=_.alphaTest)}function f(E,_){E.diffuse.value.copy(_.color),E.opacity.value=_.opacity,E.rotation.value=_.rotation,_.map&&(E.map.value=_.map,t(_.map,E.mapTransform)),_.alphaMap&&(E.alphaMap.value=_.alphaMap,t(_.alphaMap,E.alphaMapTransform)),_.alphaTest>0&&(E.alphaTest.value=_.alphaTest)}function v(E,_){E.specular.value.copy(_.specular),E.shininess.value=Math.max(_.shininess,1e-4)}function g(E,_){_.gradientMap&&(E.gradientMap.value=_.gradientMap)}function x(E,_){E.metalness.value=_.metalness,_.metalnessMap&&(E.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,E.metalnessMapTransform)),E.roughness.value=_.roughness,_.roughnessMap&&(E.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,E.roughnessMapTransform)),_.envMap&&(E.envMapIntensity.value=_.envMapIntensity)}function y(E,_,O){E.ior.value=_.ior,_.sheen>0&&(E.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),E.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(E.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,E.sheenColorMapTransform)),_.sheenRoughnessMap&&(E.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,E.sheenRoughnessMapTransform))),_.clearcoat>0&&(E.clearcoat.value=_.clearcoat,E.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(E.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,E.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(E.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&E.clearcoatNormalScale.value.negate())),_.dispersion>0&&(E.dispersion.value=_.dispersion),_.iridescence>0&&(E.iridescence.value=_.iridescence,E.iridescenceIOR.value=_.iridescenceIOR,E.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(E.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,E.iridescenceMapTransform)),_.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),_.transmission>0&&(E.transmission.value=_.transmission,E.transmissionSamplerMap.value=O.texture,E.transmissionSamplerSize.value.set(O.width,O.height),_.transmissionMap&&(E.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,E.transmissionMapTransform)),E.thickness.value=_.thickness,_.thicknessMap&&(E.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=_.attenuationDistance,E.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(E.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(E.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=_.specularIntensity,E.specularColor.value.copy(_.specularColor),_.specularColorMap&&(E.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,E.specularColorMapTransform)),_.specularIntensityMap&&(E.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,E.specularIntensityMapTransform))}function T(E,_){_.matcap&&(E.matcap.value=_.matcap)}function A(E,_){const O=e.get(_).light;E.referencePosition.value.setFromMatrixPosition(O.matrixWorld),E.nearDistance.value=O.shadow.camera.near,E.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function fA(n,e,t,s){let a={},l={},u=[];const d=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,I){const R=I.program;s.uniformBlockBinding(O,R)}function f(O,I){let R=a[O.id];R===void 0&&(T(O),R=v(O),a[O.id]=R,O.addEventListener("dispose",E));const B=I.program;s.updateUBOMapping(O,B);const F=e.render.frame;l[O.id]!==F&&(x(O),l[O.id]=F)}function v(O){const I=g();O.__bindingPointIndex=I;const R=n.createBuffer(),B=O.__size,F=O.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,B,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,R),R}function g(){for(let O=0;O<d;O++)if(u.indexOf(O)===-1)return u.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const I=a[O.id],R=O.uniforms,B=O.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let F=0,V=R.length;F<V;F++){const j=Array.isArray(R[F])?R[F]:[R[F]];for(let b=0,C=j.length;b<C;b++){const N=j[b];if(y(N,F,b,B)===!0){const ce=N.__offset,ne=Array.isArray(N.value)?N.value:[N.value];let re=0;for(let fe=0;fe<ne.length;fe++){const se=ne[fe],he=A(se);typeof se=="number"||typeof se=="boolean"?(N.__data[0]=se,n.bufferSubData(n.UNIFORM_BUFFER,ce+re,N.__data)):se.isMatrix3?(N.__data[0]=se.elements[0],N.__data[1]=se.elements[1],N.__data[2]=se.elements[2],N.__data[3]=0,N.__data[4]=se.elements[3],N.__data[5]=se.elements[4],N.__data[6]=se.elements[5],N.__data[7]=0,N.__data[8]=se.elements[6],N.__data[9]=se.elements[7],N.__data[10]=se.elements[8],N.__data[11]=0):(se.toArray(N.__data,re),re+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ce,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function y(O,I,R,B){const F=O.value,V=I+"_"+R;if(B[V]===void 0)return typeof F=="number"||typeof F=="boolean"?B[V]=F:B[V]=F.clone(),!0;{const j=B[V];if(typeof F=="number"||typeof F=="boolean"){if(j!==F)return B[V]=F,!0}else if(j.equals(F)===!1)return j.copy(F),!0}return!1}function T(O){const I=O.uniforms;let R=0;const B=16;for(let V=0,j=I.length;V<j;V++){const b=Array.isArray(I[V])?I[V]:[I[V]];for(let C=0,N=b.length;C<N;C++){const ce=b[C],ne=Array.isArray(ce.value)?ce.value:[ce.value];for(let re=0,fe=ne.length;re<fe;re++){const se=ne[re],he=A(se),z=R%B,ae=z%he.boundary,ie=z+ae;R+=ae,ie!==0&&B-ie<he.storage&&(R+=B-ie),ce.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),ce.__offset=R,R+=he.storage}}}const F=R%B;return F>0&&(R+=B-F),O.__size=R,O.__cache={},this}function A(O){const I={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(I.boundary=4,I.storage=4):O.isVector2?(I.boundary=8,I.storage=8):O.isVector3||O.isColor?(I.boundary=16,I.storage=12):O.isVector4?(I.boundary=16,I.storage=16):O.isMatrix3?(I.boundary=48,I.storage=48):O.isMatrix4?(I.boundary=64,I.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),I}function E(O){const I=O.target;I.removeEventListener("dispose",E);const R=u.indexOf(I.__bindingPointIndex);u.splice(R,1),n.deleteBuffer(a[I.id]),delete a[I.id],delete l[I.id]}function _(){for(const O in a)n.deleteBuffer(a[O]);u=[],a={},l={}}return{bind:p,update:f,dispose:_}}class pA{constructor(e={}){const{canvas:t=YE(),context:s=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:f=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=u;const T=new Uint32Array(4),A=new Int32Array(4);let E=null,_=null;const O=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let B=!1;this._outputColorSpace=oi;let F=0,V=0,j=null,b=-1,C=null;const N=new $t,ce=new $t;let ne=null;const re=new Dt(0);let fe=0,se=t.width,he=t.height,z=1,ae=null,ie=null;const D=new $t(0,0,se,he),te=new $t(0,0,se,he);let ke=!1;const Fe=new ff;let Z=!1,pe=!1;const de=new Zt,Ae=new K,Pe=new $t,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function pt(){return j===null?z:1}let U=s;function Mt(w,X){return t.getContext(w,X)}try{const w={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:f,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tf}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const X="webgl2";if(U=Mt(X,w),U===null)throw Mt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ke,vt,qe,Ut,Ne,at,zt,Bt,P,M,q,le,ge,oe,je,we,ze,Ye,Se,Le,nt,We,Ce,lt;function H(){Ke=new wT(U),Ke.init(),We=new oA(U,Ke),vt=new gT(U,Ke,e,We),qe=new rA(U,Ke),vt.reversedDepthBuffer&&x&&qe.buffers.depth.setReversed(!0),Ut=new CT(U),Ne=new X1,at=new sA(U,Ke,qe,Ne,vt,We,Ut),zt=new xT(R),Bt=new MT(R),P=new DS(U),Ce=new mT(U,P),M=new TT(U,P,Ut,Ce),q=new bT(U,M,P,Ut),Se=new RT(U,vt,at),we=new _T(Ne),le=new W1(R,zt,Bt,Ke,vt,Ce,we),ge=new hA(R,Ne),oe=new Y1,je=new J1(Ke),Ye=new pT(R,zt,Bt,qe,q,y,p),ze=new nA(R,q,vt),lt=new fA(U,Ut,vt,qe),Le=new vT(U,Ke,Ut),nt=new AT(U,Ke,Ut),Ut.programs=le.programs,R.capabilities=vt,R.extensions=Ke,R.properties=Ne,R.renderLists=oe,R.shadowMap=ze,R.state=qe,R.info=Ut}H();const ye=new uA(R,U);this.xr=ye,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Ke.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ke.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(se,he,!1))},this.getSize=function(w){return w.set(se,he)},this.setSize=function(w,X,J=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=w,he=X,t.width=Math.floor(w*z),t.height=Math.floor(X*z),J===!0&&(t.style.width=w+"px",t.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(se*z,he*z).floor()},this.setDrawingBufferSize=function(w,X,J){se=w,he=X,z=J,t.width=Math.floor(w*J),t.height=Math.floor(X*J),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(D)},this.setViewport=function(w,X,J,ee){w.isVector4?D.set(w.x,w.y,w.z,w.w):D.set(w,X,J,ee),qe.viewport(N.copy(D).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,X,J,ee){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,X,J,ee),qe.scissor(ce.copy(te).multiplyScalar(z).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(w){qe.setScissorTest(ke=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,J=!0){let ee=0;if(w){let G=!1;if(j!==null){const Ee=j.texture.format;G=Ee===lf||Ee===af||Ee===of}if(G){const Ee=j.texture.type,Re=Ee===ar||Ee===xs||Ee===Ca||Ee===Ra||Ee===rf||Ee===sf,Be=Ye.getClearColor(),De=Ye.getClearAlpha(),tt=Be.r,it=Be.g,$e=Be.b;Re?(T[0]=tt,T[1]=it,T[2]=$e,T[3]=De,U.clearBufferuiv(U.COLOR,0,T)):(A[0]=tt,A[1]=it,A[2]=$e,A[3]=De,U.clearBufferiv(U.COLOR,0,A))}else ee|=U.COLOR_BUFFER_BIT}X&&(ee|=U.DEPTH_BUFFER_BIT),J&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ye.dispose(),oe.dispose(),je.dispose(),Ne.dispose(),zt.dispose(),Bt.dispose(),q.dispose(),Ce.dispose(),lt.dispose(),le.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",vn),ye.removeEventListener("sessionend",Ms),Hn.stop()};function Te(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const w=Ut.autoReset,X=ze.enabled,J=ze.autoUpdate,ee=ze.needsUpdate,G=ze.type;H(),Ut.autoReset=w,ze.enabled=X,ze.autoUpdate=J,ze.needsUpdate=ee,ze.type=G}function xe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){const X=w.target;X.removeEventListener("dispose",ue),Ve(X)}function Ve(w){ot(w),Ne.remove(w)}function ot(w){const X=Ne.get(w).programs;X!==void 0&&(X.forEach(function(J){le.releaseProgram(J)}),w.isShaderMaterial&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,J,ee,G,Ee){X===null&&(X=Ze);const Re=G.isMesh&&G.matrixWorld.determinant()<0,Be=Hi(w,X,J,ee,G);qe.setMaterial(ee,Re);let De=J.index,tt=1;if(ee.wireframe===!0){if(De=M.getWireframeAttribute(J),De===void 0)return;tt=2}const it=J.drawRange,$e=J.attributes.position;let rt=it.start*tt,wt=(it.start+it.count)*tt;Ee!==null&&(rt=Math.max(rt,Ee.start*tt),wt=Math.min(wt,(Ee.start+Ee.count)*tt)),De!==null?(rt=Math.max(rt,0),wt=Math.min(wt,De.count)):$e!=null&&(rt=Math.max(rt,0),wt=Math.min(wt,$e.count));const _t=wt-rt;if(_t<0||_t===1/0)return;Ce.setup(G,ee,Be,J,De);let Nt,Rt=Le;if(De!==null&&(Nt=P.get(De),Rt=nt,Rt.setIndex(Nt)),G.isMesh)ee.wireframe===!0?(qe.setLineWidth(ee.wireframeLinewidth*pt()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(G.isLine){let Qe=ee.linewidth;Qe===void 0&&(Qe=1),qe.setLineWidth(Qe*pt()),G.isLineSegments?Rt.setMode(U.LINES):G.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else G.isPoints?Rt.setMode(U.POINTS):G.isSprite&&Rt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))Rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Qe=G._multiDrawStarts,Lt=G._multiDrawCounts,ht=G._multiDrawCount,en=De?P.get(De).bytesPerElement:1,ui=Ne.get(ee).currentProgram.getUniforms();for(let Tn=0;Tn<ht;Tn++)ui.setValue(U,"_gl_DrawID",Tn),Rt.render(Qe[Tn]/en,Lt[Tn])}else if(G.isInstancedMesh)Rt.renderInstances(rt,_t,G.count);else if(J.isInstancedBufferGeometry){const Qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Lt=Math.min(J.instanceCount,Qe);Rt.renderInstances(rt,_t,Lt)}else Rt.render(rt,_t)};function Ct(w,X,J){w.transparent===!0&&w.side===ir&&w.forceSinglePass===!1?(w.side=zn,w.needsUpdate=!0,Ts(w,X,J),w.side=Vr,w.needsUpdate=!0,Ts(w,X,J),w.side=ir):Ts(w,X,J)}this.compile=function(w,X,J=null){J===null&&(J=w),_=je.get(J),_.init(X),I.push(_),J.traverseVisible(function(G){G.isLight&&G.layers.test(X.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),w!==J&&w.traverseVisible(function(G){G.isLight&&G.layers.test(X.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights();const ee=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const Ee=G.material;if(Ee)if(Array.isArray(Ee))for(let Re=0;Re<Ee.length;Re++){const Be=Ee[Re];Ct(Be,J,G),ee.add(Be)}else Ct(Ee,J,G),ee.add(Ee)}),_=I.pop(),ee},this.compileAsync=function(w,X,J=null){const ee=this.compile(w,X,J);return new Promise(G=>{function Ee(){if(ee.forEach(function(Re){Ne.get(Re).currentProgram.isReady()&&ee.delete(Re)}),ee.size===0){G(w);return}setTimeout(Ee,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let gt=null;function Kn(w){gt&&gt(w)}function vn(){Hn.stop()}function Ms(){Hn.start()}const Hn=new Ng;Hn.setAnimationLoop(Kn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(w){gt=w,ye.setAnimationLoop(w),w===null?Hn.stop():Hn.start()},ye.addEventListener("sessionstart",vn),ye.addEventListener("sessionend",Ms),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,X,j),_=je.get(w,I.length),_.init(X),I.push(_),de.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Fe.setFromProjectionMatrix(de,Ui,X.reversedDepth),pe=this.localClippingEnabled,Z=we.init(this.clippingPlanes,pe),E=oe.get(w,O.length),E.init(),O.push(E),ye.enabled===!0&&ye.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&bo(Ee,X,-1/0,R.sortObjects)}bo(w,X,0,R.sortObjects),E.finish(),R.sortObjects===!0&&E.sort(ae,ie),Ft=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ft&&Ye.addToRenderList(E,w),this.info.render.frame++,Z===!0&&we.beginShadows();const J=_.state.shadowsArray;ze.render(J,w,X),Z===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=E.opaque,G=E.transmissive;if(_.setupLights(),X.isArrayCamera){const Ee=X.cameras;if(G.length>0)for(let Re=0,Be=Ee.length;Re<Be;Re++){const De=Ee[Re];Yr(ee,G,w,De)}Ft&&Ye.render(w);for(let Re=0,Be=Ee.length;Re<Be;Re++){const De=Ee[Re];lr(E,w,De,De.viewport)}}else G.length>0&&Yr(ee,G,w,X),Ft&&Ye.render(w),lr(E,w,X);j!==null&&V===0&&(at.updateMultisampleRenderTarget(j),at.updateRenderTargetMipmap(j)),w.isScene===!0&&w.onAfterRender(R,w,X),Ce.resetDefaultState(),b=-1,C=null,I.pop(),I.length>0?(_=I[I.length-1],Z===!0&&we.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,O.pop(),O.length>0?E=O[O.length-1]:E=null};function bo(w,X,J,ee){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Fe.intersectsSprite(w)){ee&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);const Re=q.update(w),Be=w.material;Be.visible&&E.push(w,Re,Be,J,Pe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Fe.intersectsObject(w))){const Re=q.update(w),Be=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Pe.copy(Re.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(Be)){const De=Re.groups;for(let tt=0,it=De.length;tt<it;tt++){const $e=De[tt],rt=Be[$e.materialIndex];rt&&rt.visible&&E.push(w,Re,rt,J,Pe.z,$e)}}else Be.visible&&E.push(w,Re,Be,J,Pe.z,null)}}const Ee=w.children;for(let Re=0,Be=Ee.length;Re<Be;Re++)bo(Ee[Re],X,J,ee)}function lr(w,X,J,ee){const G=w.opaque,Ee=w.transmissive,Re=w.transparent;_.setupLightsView(J),Z===!0&&we.setGlobalState(R.clippingPlanes,J),ee&&qe.viewport(N.copy(ee)),G.length>0&&Bi(G,X,J),Ee.length>0&&Bi(Ee,X,J),Re.length>0&&Bi(Re,X,J),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function Yr(w,X,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ee.id]===void 0&&(_.state.transmissionRenderTarget[ee.id]=new Gr(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Ua:ar,minFilter:Nr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const Ee=_.state.transmissionRenderTarget[ee.id],Re=ee.viewport||N;Ee.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);const Be=R.getRenderTarget(),De=R.getActiveCubeFace(),tt=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(re),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),Ft&&Ye.render(J);const it=R.toneMapping;R.toneMapping=Fr;const $e=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),_.setupLightsView(ee),Z===!0&&we.setGlobalState(R.clippingPlanes,ee),Bi(w,J,ee),at.updateMultisampleRenderTarget(Ee),at.updateRenderTargetMipmap(Ee),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let wt=0,_t=X.length;wt<_t;wt++){const Nt=X[wt],Rt=Nt.object,Qe=Nt.geometry,Lt=Nt.material,ht=Nt.group;if(Lt.side===ir&&Rt.layers.test(ee.layers)){const en=Lt.side;Lt.side=zn,Lt.needsUpdate=!0,ws(Rt,J,ee,Qe,Lt,ht),Lt.side=en,Lt.needsUpdate=!0,rt=!0}}rt===!0&&(at.updateMultisampleRenderTarget(Ee),at.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Be,De,tt),R.setClearColor(re,fe),$e!==void 0&&(ee.viewport=$e),R.toneMapping=it}function Bi(w,X,J){const ee=X.isScene===!0?X.overrideMaterial:null;for(let G=0,Ee=w.length;G<Ee;G++){const Re=w[G],Be=Re.object,De=Re.geometry,tt=Re.group;let it=Re.material;it.allowOverride===!0&&ee!==null&&(it=ee),Be.layers.test(J.layers)&&ws(Be,X,J,De,it,tt)}}function ws(w,X,J,ee,G,Ee){w.onBeforeRender(R,X,J,ee,G,Ee),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,X,J,ee,w,Ee),G.transparent===!0&&G.side===ir&&G.forceSinglePass===!1?(G.side=zn,G.needsUpdate=!0,R.renderBufferDirect(J,X,ee,G,w,Ee),G.side=Vr,G.needsUpdate=!0,R.renderBufferDirect(J,X,ee,G,w,Ee),G.side=ir):R.renderBufferDirect(J,X,ee,G,w,Ee),w.onAfterRender(R,X,J,ee,G,Ee)}function Ts(w,X,J){X.isScene!==!0&&(X=Ze);const ee=Ne.get(w),G=_.state.lights,Ee=_.state.shadowsArray,Re=G.state.version,Be=le.getParameters(w,G.state,Ee,X,J),De=le.getProgramCacheKey(Be);let tt=ee.programs;ee.environment=w.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(w.isMeshStandardMaterial?Bt:zt).get(w.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",ue),tt=new Map,ee.programs=tt);let it=tt.get(De);if(it!==void 0){if(ee.currentProgram===it&&ee.lightsStateVersion===Re)return Va(w,Be),it}else Be.uniforms=le.getUniforms(w),w.onBeforeCompile(Be,R),it=le.acquireProgram(Be,De),tt.set(De,it),ee.uniforms=Be.uniforms;const $e=ee.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=we.uniform),Va(w,Be),ee.needsLights=Wa(w),ee.lightsStateVersion=Re,ee.needsLights&&($e.ambientLightColor.value=G.state.ambient,$e.lightProbe.value=G.state.probe,$e.directionalLights.value=G.state.directional,$e.directionalLightShadows.value=G.state.directionalShadow,$e.spotLights.value=G.state.spot,$e.spotLightShadows.value=G.state.spotShadow,$e.rectAreaLights.value=G.state.rectArea,$e.ltc_1.value=G.state.rectAreaLTC1,$e.ltc_2.value=G.state.rectAreaLTC2,$e.pointLights.value=G.state.point,$e.pointLightShadows.value=G.state.pointShadow,$e.hemisphereLights.value=G.state.hemi,$e.directionalShadowMap.value=G.state.directionalShadowMap,$e.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$e.spotShadowMap.value=G.state.spotShadowMap,$e.spotLightMatrix.value=G.state.spotLightMatrix,$e.spotLightMap.value=G.state.spotLightMap,$e.pointShadowMap.value=G.state.pointShadowMap,$e.pointShadowMatrix.value=G.state.pointShadowMatrix),ee.currentProgram=it,ee.uniformsList=null,it}function Ha(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=Sc.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Va(w,X){const J=Ne.get(w);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Hi(w,X,J,ee,G){X.isScene!==!0&&(X=Ze),at.resetTextureUnits();const Ee=X.fog,Re=ee.isMeshStandardMaterial?X.environment:null,Be=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ys,De=(ee.isMeshStandardMaterial?Bt:zt).get(ee.envMap||Re),tt=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),$e=!!J.morphAttributes.position,rt=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color;let _t=Fr;ee.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_t=R.toneMapping);const Nt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rt=Nt!==void 0?Nt.length:0,Qe=Ne.get(ee),Lt=_.state.lights;if(Z===!0&&(pe===!0||w!==C)){const Yt=w===C&&ee.id===b;we.setState(ee,w,Yt)}let ht=!1;ee.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Lt.state.version||Qe.outputColorSpace!==Be||G.isBatchedMesh&&Qe.batching===!1||!G.isBatchedMesh&&Qe.batching===!0||G.isBatchedMesh&&Qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Qe.instancing===!1||!G.isInstancedMesh&&Qe.instancing===!0||G.isSkinnedMesh&&Qe.skinning===!1||!G.isSkinnedMesh&&Qe.skinning===!0||G.isInstancedMesh&&Qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Qe.instancingMorph===!1&&G.morphTexture!==null||Qe.envMap!==De||ee.fog===!0&&Qe.fog!==Ee||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==we.numPlanes||Qe.numIntersection!==we.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==it||Qe.morphTargets!==$e||Qe.morphNormals!==rt||Qe.morphColors!==wt||Qe.toneMapping!==_t||Qe.morphTargetsCount!==Rt)&&(ht=!0):(ht=!0,Qe.__version=ee.version);let en=Qe.currentProgram;ht===!0&&(en=Ts(ee,X,G));let ui=!1,Tn=!1,qr=!1;const Ot=en.getUniforms(),An=Qe.uniforms;if(qe.useProgram(en.program)&&(ui=!0,Tn=!0,qr=!0),ee.id!==b&&(b=ee.id,Tn=!0),ui||C!==w){qe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ot.setValue(U,"projectionMatrix",w.projectionMatrix),Ot.setValue(U,"viewMatrix",w.matrixWorldInverse);const _n=Ot.map.cameraPosition;_n!==void 0&&_n.setValue(U,Ae.setFromMatrixPosition(w.matrixWorld)),vt.logarithmicDepthBuffer&&Ot.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ot.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,Tn=!0,qr=!0)}if(G.isSkinnedMesh){Ot.setOptional(U,G,"bindMatrix"),Ot.setOptional(U,G,"bindMatrixInverse");const Yt=G.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Ot.setValue(U,"boneTexture",Yt.boneTexture,at))}G.isBatchedMesh&&(Ot.setOptional(U,G,"batchingTexture"),Ot.setValue(U,"batchingTexture",G._matricesTexture,at),Ot.setOptional(U,G,"batchingIdTexture"),Ot.setValue(U,"batchingIdTexture",G._indirectTexture,at),Ot.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ot.setValue(U,"batchingColorTexture",G._colorsTexture,at));const gn=J.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Se.update(G,J,en),(Tn||Qe.receiveShadow!==G.receiveShadow)&&(Qe.receiveShadow=G.receiveShadow,Ot.setValue(U,"receiveShadow",G.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(An.envMap.value=De,An.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(An.envMapIntensity.value=X.environmentIntensity),Tn&&(Ot.setValue(U,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&Ga(An,qr),Ee&&ee.fog===!0&&ge.refreshFogUniforms(An,Ee),ge.refreshMaterialUniforms(An,ee,z,he,_.state.transmissionRenderTarget[w.id]),Sc.upload(U,Ha(Qe),An,at)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Sc.upload(U,Ha(Qe),An,at),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ot.setValue(U,"center",G.center),Ot.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ot.setValue(U,"normalMatrix",G.normalMatrix),Ot.setValue(U,"modelMatrix",G.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Yt=ee.uniformsGroups;for(let _n=0,$r=Yt.length;_n<$r;_n++){const ft=Yt[_n];lt.update(ft,en),lt.bind(ft,en)}}return en}function Ga(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function Wa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,X,J){const ee=Ne.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ne.get(w.texture).__webglTexture=X,Ne.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const J=Ne.get(w);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};const Xc=U.createFramebuffer();this.setRenderTarget=function(w,X=0,J=0){j=w,F=X,V=J;let ee=!0,G=null,Ee=!1,Re=!1;if(w){const De=Ne.get(w);if(De.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(U.FRAMEBUFFER,null),ee=!1;else if(De.__webglFramebuffer===void 0)at.setupRenderTarget(w);else if(De.__hasExternalTextures)at.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $e=w.depthTexture;if(De.__boundDepthTexture!==$e){if($e!==null&&Ne.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(w)}}const tt=w.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Re=!0);const it=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[X])?G=it[X][J]:G=it[X],Ee=!0):w.samples>0&&at.useMultisampledRTT(w)===!1?G=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?G=it[J]:G=it,N.copy(w.viewport),ce.copy(w.scissor),ne=w.scissorTest}else N.copy(D).multiplyScalar(z).floor(),ce.copy(te).multiplyScalar(z).floor(),ne=ke;if(J!==0&&(G=Xc),qe.bindFramebuffer(U.FRAMEBUFFER,G)&&ee&&qe.drawBuffers(w,G),qe.viewport(N),qe.scissor(ce),qe.setScissorTest(ne),Ee){const De=Ne.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,J)}else if(Re){const De=X;for(let tt=0;tt<w.textures.length;tt++){const it=Ne.get(w.textures[tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+tt,it.__webglTexture,J,De)}}else if(w!==null&&J!==0){const De=Ne.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(w,X,J,ee,G,Ee,Re,Be=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){qe.bindFramebuffer(U.FRAMEBUFFER,De);try{const tt=w.textures[Be],it=tt.format,$e=tt.type;if(!vt.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-ee&&J>=0&&J<=w.height-G&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(X,J,ee,G,We.convert(it),We.convert($e),Ee))}finally{const tt=j!==null?Ne.get(j).__webglFramebuffer:null;qe.bindFramebuffer(U.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(w,X,J,ee,G,Ee,Re,Be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De)if(X>=0&&X<=w.width-ee&&J>=0&&J<=w.height-G){qe.bindFramebuffer(U.FRAMEBUFFER,De);const tt=w.textures[Be],it=tt.format,$e=tt.type;if(!vt.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.bufferData(U.PIXEL_PACK_BUFFER,Ee.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(X,J,ee,G,We.convert(it),We.convert($e),0);const wt=j!==null?Ne.get(j).__webglFramebuffer:null;qe.bindFramebuffer(U.FRAMEBUFFER,wt);const _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qE(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ee),U.deleteBuffer(rt),U.deleteSync(_t),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,J=0){const ee=Math.pow(2,-J),G=Math.floor(w.image.width*ee),Ee=Math.floor(w.image.height*ee),Re=X!==null?X.x:0,Be=X!==null?X.y:0;at.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Re,Be,G,Ee),qe.unbindTexture()};const Xa=U.createFramebuffer(),ja=U.createFramebuffer();this.copyTextureToTexture=function(w,X,J=null,ee=null,G=0,Ee=null){Ee===null&&(G!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=G,G=0):Ee=0);let Re,Be,De,tt,it,$e,rt,wt,_t;const Nt=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(J!==null)Re=J.max.x-J.min.x,Be=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,tt=J.min.x,it=J.min.y,$e=J.isBox3?J.min.z:0;else{const gn=Math.pow(2,-G);Re=Math.floor(Nt.width*gn),Be=Math.floor(Nt.height*gn),w.isDataArrayTexture?De=Nt.depth:w.isData3DTexture?De=Math.floor(Nt.depth*gn):De=1,tt=0,it=0,$e=0}ee!==null?(rt=ee.x,wt=ee.y,_t=ee.z):(rt=0,wt=0,_t=0);const Rt=We.convert(X.format),Qe=We.convert(X.type);let Lt;X.isData3DTexture?(at.setTexture3D(X,0),Lt=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(at.setTexture2DArray(X,0),Lt=U.TEXTURE_2D_ARRAY):(at.setTexture2D(X,0),Lt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);const ht=U.getParameter(U.UNPACK_ROW_LENGTH),en=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ui=U.getParameter(U.UNPACK_SKIP_PIXELS),Tn=U.getParameter(U.UNPACK_SKIP_ROWS),qr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,tt),U.pixelStorei(U.UNPACK_SKIP_ROWS,it),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$e);const Ot=w.isDataArrayTexture||w.isData3DTexture,An=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const gn=Ne.get(w),Yt=Ne.get(X),_n=Ne.get(gn.__renderTarget),$r=Ne.get(Yt.__renderTarget);qe.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let ft=0;ft<De;ft++)Ot&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,G,$e+ft),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(X).__webglTexture,Ee,_t+ft)),U.blitFramebuffer(tt,it,Re,Be,rt,wt,Re,Be,U.DEPTH_BUFFER_BIT,U.NEAREST);qe.bindFramebuffer(U.READ_FRAMEBUFFER,null),qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Ne.has(w)){const gn=Ne.get(w),Yt=Ne.get(X);qe.bindFramebuffer(U.READ_FRAMEBUFFER,Xa),qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ja);for(let _n=0;_n<De;_n++)Ot?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,G,$e+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,G),An?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,Ee,_t+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,Ee),G!==0?U.blitFramebuffer(tt,it,Re,Be,rt,wt,Re,Be,U.COLOR_BUFFER_BIT,U.NEAREST):An?U.copyTexSubImage3D(Lt,Ee,rt,wt,_t+_n,tt,it,Re,Be):U.copyTexSubImage2D(Lt,Ee,rt,wt,tt,it,Re,Be);qe.bindFramebuffer(U.READ_FRAMEBUFFER,null),qe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else An?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Lt,Ee,rt,wt,_t,Re,Be,De,Rt,Qe,Nt.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,Ee,rt,wt,_t,Re,Be,De,Rt,Nt.data):U.texSubImage3D(Lt,Ee,rt,wt,_t,Re,Be,De,Rt,Qe,Nt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ee,rt,wt,Re,Be,Rt,Qe,Nt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ee,rt,wt,Nt.width,Nt.height,Rt,Nt.data):U.texSubImage2D(U.TEXTURE_2D,Ee,rt,wt,Re,Be,Rt,Qe,Nt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,en),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ui),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qr),Ee===0&&X.generateMipmaps&&U.generateMipmap(Lt),qe.unbindTexture()},this.copyTextureToTexture3D=function(w,X,J=null,ee=null,G=0){return vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,X,J,ee,G)},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&at.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?at.setTextureCube(w,0):w.isData3DTexture?at.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?at.setTexture2DArray(w,0):at.setTexture2D(w,0),qe.unbindTexture()},this.resetState=function(){F=0,V=0,j=null,qe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}/*!
 * Photo Sphere Viewer 5.14.1
 * @copyright 2014-2015 Jérémy Heleine
 * @copyright 2015-2026 Damien "Mistic" Sorel
 * @licence MIT (https://opensource.org/licenses/MIT)
 */var mA=Object.defineProperty,vf=(n,e)=>{for(var t in e)mA(n,t,{get:e[t],enumerable:!0})},vA={};vf(vA,{ACTIONS:()=>jg,ANIMATION_MIN_DURATION:()=>Wh,CAPTURE_EVENTS_CLASS:()=>ka,CTRLZOOM_TIMEOUT:()=>Xg,DBLCLICK_DELAY:()=>Vg,EASINGS:()=>Mc,ICONS:()=>Ti,IDS:()=>pn,KEY_CODES:()=>un,LONGTOUCH_DELAY:()=>Gg,MOVE_THRESHOLD:()=>Hg,SPHERE_RADIUS:()=>Es,TWOFINGERSOVERLAY_DELAY:()=>Wg,VIEWER_DATA:()=>Xr});var gA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 40 432 432"><g transform="rotate(0, 256, 256)"><path fill="currentColor" d="M425.23 210.55H227.39a5 5 0 01-3.53-8.53l56.56-56.57a45.5 45.5 0 000-64.28 45.15 45.15 0 00-32.13-13.3 45.15 45.15 0 00-32.14 13.3L41.32 256l174.83 174.83a45.15 45.15 0 0032.14 13.3 45.15 45.15 0 0032.13-13.3 45.5 45.5 0 000-64.28l-56.57-56.57a5 5 0 013.54-8.53h197.84c25.06 0 45.45-20.39 45.45-45.45s-20.4-45.45-45.45-45.45z"/></g><!-- Created by Flatart from the Noun Project --></svg>
`,_A='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="currentColor" transform=" translate(50, 50) rotate(45)"><rect x="-5" y="-65" width="10" height="130"/><rect x="-65" y="-5" width="130" height="10"/></g></svg>',xA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M83.3 35.6h-17V3H32.2v32.6H16.6l33.6 32.7 33-32.7z"/><path fill="currentColor" d="M83.3 64.2v16.3H16.6V64.2H-.1v32.6H100V64.2H83.3z"/><!--Created by Michael Zenaty from the Noun Project--></svg>
`,yA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M100 40H87.1V18.8h-21V6H100zM100 93.2H66V80.3h21.1v-21H100zM34 93.2H0v-34h12.9v21.1h21zM12.9 40H0V6h34v12.9H12.8z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`,EA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M66 7h13v21h21v13H66zM66 60.3h34v12.9H79v21H66zM0 60.3h34v34H21V73.1H0zM21 7h13v34H0V28h21z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`,SA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="currentColor" d="M28.3 26.1c-1 2.6-1.9 4.8-2.6 7-2.5 7.4-5 14.7-7.2 22-1.3 4.4.5 7.2 4.3 7.8 1.3.2 2.8.2 4.2-.1 8.2-2 11.9-8.6 15.7-15.2l-2.2 2a18.8 18.8 0 0 1-7.4 5.2 2 2 0 0 1-1.6-.2c-.2-.1 0-1 0-1.4l.8-1.8L41.9 28c.5-1.4.9-3 .7-4.4-.2-2.6-3-4.4-6.3-4.4-8.8.2-15 4.5-19.5 11.8-.2.3-.2.6-.3 1.3 3.7-2.8 6.8-6.1 11.8-6.2z"/><circle fill="currentColor" cx="39.3" cy="9.2" r="8.2"/><!--Created by Arafat Uddin from the Noun Project--></svg>
`,MA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 10 80 80"><g fill="currentColor"><circle r="10" cx="20" cy="20"/><circle r="10" cx="50" cy="20"/><circle r="10" cx="80" cy="20"/><circle r="10" cx="20" cy="50"/><circle r="10" cx="50" cy="50"/><circle r="10" cx="80" cy="50"/><circle r="10" cx="20" cy="80"/><circle r="10" cx="50" cy="80"/><circle r="10" cx="80" cy="80"/></g><!-- Created by Richard Kunák from the Noun Project--></svg>
`,wA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M8.728 4.009H6.744v2.737H4.006V8.73h2.738v2.736h1.984V8.73h2.737V6.746H8.728z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`,TA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M4.006 6.746h7.459V8.73H4.006z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`,Wh=500,Hg=4,Vg=300,Gg=500,Wg=100,Xg=2e3,Es=10,Xr="photoSphereViewer",ka="psv--capture-event",jg=(n=>(n.ROTATE_UP="ROTATE_UP",n.ROTATE_DOWN="ROTATE_DOWN",n.ROTATE_RIGHT="ROTATE_RIGHT",n.ROTATE_LEFT="ROTATE_LEFT",n.ZOOM_IN="ZOOM_IN",n.ZOOM_OUT="ZOOM_OUT",n))(jg||{}),pn={MENU:"menu",TWO_FINGERS:"twoFingers",CTRL_ZOOM:"ctrlZoom",ERROR:"error",DESCRIPTION:"description"},un={Enter:"Enter",Control:"Control",Escape:"Escape",Space:" ",PageUp:"PageUp",PageDown:"PageDown",ArrowLeft:"ArrowLeft",ArrowUp:"ArrowUp",ArrowRight:"ArrowRight",ArrowDown:"ArrowDown",Delete:"Delete",Plus:"+",Minus:"-"},Ti={arrow:gA,close:_A,download:xA,fullscreenIn:yA,fullscreenOut:EA,info:SA,menu:MA,zoomIn:wA,zoomOut:TA},Mc={linear:n=>n,inQuad:n=>n*n,outQuad:n=>n*(2-n),inOutQuad:n=>n<.5?2*n*n:-1+(4-2*n)*n,inCubic:n=>n*n*n,outCubic:n=>--n*n*n+1,inOutCubic:n=>n<.5?4*n*n*n:(n-1)*(2*n-2)*(2*n-2)+1,inQuart:n=>n*n*n*n,outQuart:n=>1- --n*n*n*n,inOutQuart:n=>n<.5?8*n*n*n*n:1-8*--n*n*n*n,inQuint:n=>n*n*n*n*n,outQuint:n=>1+--n*n*n*n*n,inOutQuint:n=>n<.5?16*n*n*n*n*n:1+16*--n*n*n*n*n,inSine:n=>1-Math.cos(n*(Math.PI/2)),outSine:n=>Math.sin(n*(Math.PI/2)),inOutSine:n=>.5-.5*Math.cos(Math.PI*n),inExpo:n=>Math.pow(2,10*(n-1)),outExpo:n=>1-Math.pow(2,-10*n),inOutExpo:n=>(n=n*2-1)<0?.5*Math.pow(2,10*n):1-.5*Math.pow(2,-10*n),inCirc:n=>1-Math.sqrt(1-n*n),outCirc:n=>Math.sqrt(1-(n-1)*(n-1)),inOutCirc:n=>(n*=2)<1?.5-.5*Math.sqrt(1-n*n):.5+.5*Math.sqrt(1-(n-=2)*n)},AA={};vf(AA,{Animation:()=>Lc,Dynamic:()=>pa,MultiDynamic:()=>m_,PressHandler:()=>Hc,Slider:()=>g_,SliderDirection:()=>v_,addClasses:()=>gf,angle:()=>qg,applyEulerInverse:()=>$h,checkClosedShadowDom:()=>f_,checkStylesheet:()=>h_,checkVersion:()=>Mf,cleanCssPosition:()=>u_,clone:()=>kc,createTexture:()=>qh,cssPositionIsOrdered:()=>Sf,dasherize:()=>LA,deepEqual:()=>a_,deepmerge:()=>s_,distance:()=>Yg,exitFullscreen:()=>i_,firstNonNull:()=>Li,getAbortError:()=>jh,getAngle:()=>Zg,getClosest:()=>Qg,getConfigParser:()=>Bc,getElement:()=>Kg,getEventTarget:()=>Cc,getMatchingTarget:()=>Jg,getPosition:()=>e_,getShortestArc:()=>$g,getStyleProperty:()=>Ni,getTouchData:()=>Xh,getXMPValue:()=>qn,greatArcDistance:()=>RA,hasParent:()=>PA,invertResolvableBoolean:()=>zc,isAbortError:()=>c_,isEmpty:()=>o_,isExtendedPosition:()=>Ef,isFullscreenEnabled:()=>t_,isNil:()=>dn,isPlainObject:()=>xf,keyPressMatch:()=>_f,logWarn:()=>mn,mergePanoData:()=>p_,parseAngle:()=>Ii,parsePoint:()=>IA,parseSpeed:()=>d_,removeClasses:()=>bA,requestFullscreen:()=>n_,resolveBoolean:()=>yf,speedToDuration:()=>Yh,sum:()=>CA,throttle:()=>r_,toggleClass:()=>Fc,wrap:()=>ga});function ga(n,e){let t=n%e;return t<0&&(t+=e),t}function CA(n){return n.reduce((e,t)=>e+t,0)}function Yg(n,e){return Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2))}function qg(n,e){return Math.atan2(e.y-n.y,e.x-n.x)}function $g(n,e){return[0,Math.PI*2,-Math.PI*2].reduce((s,a)=>{const l=e-n+a;return Math.abs(l)<Math.abs(s)?l:s},1/0)}function Zg(n,e){return Math.acos(Math.cos(n.pitch)*Math.cos(e.pitch)*Math.cos(n.yaw-e.yaw)+Math.sin(n.pitch)*Math.sin(e.pitch))}function RA([n,e],[t,s]){n-t>Math.PI?n-=2*Math.PI:n-t<-Math.PI&&(n+=2*Math.PI);const a=(t-n)*Math.cos((e+s)/2),l=s-e;return Math.sqrt(a*a+l*l)}function Kg(n){return typeof n=="string"?n.match(/^[a-z]/i)?document.getElementById(n):document.querySelector(n):n}function Fc(n,e,t){t===void 0?n.classList.toggle(e):t?n.classList.add(e):t||n.classList.remove(e)}function gf(n,e){n.classList.add(...e.split(" ").filter(t=>!!t))}function bA(n,e){n.classList.remove(...e.split(" ").filter(t=>!!t))}function PA(n,e){let t=n;do{if(t===e)return!0;t=t.parentElement}while(t);return!1}function Qg(n,e){if(!(n!=null&&n.matches))return null;let t=n;do{if(t.matches(e))return t;t=t.parentElement}while(t);return null}function Cc(n){return(n==null?void 0:n.composedPath()[0])||null}function Jg(n,e){return n?n.composedPath().find(t=>!(t instanceof HTMLElement)&&!(t instanceof SVGElement)?!1:t.matches(e)):null}function e_(n){let e=0,t=0,s=n;for(;s;)e+=s.offsetLeft-s.scrollLeft+s.clientLeft,t+=s.offsetTop-s.scrollTop+s.clientTop,s=s.offsetParent;return e-=window.scrollX,t-=window.scrollY,{x:e,y:t}}function Ni(n,e){return window.getComputedStyle(n).getPropertyValue(e)}function Xh(n){if(n.touches.length<2)return null;const e={x:n.touches[0].clientX,y:n.touches[0].clientY},t={x:n.touches[1].clientX,y:n.touches[1].clientY};return{distance:Yg(e,t),angle:qg(e,t),center:{x:(e.x+t.x)/2,y:(e.y+t.y)/2}}}var Rc;function t_(n,e=!1){return e?n===Rc:document.fullscreenElement===n}function n_(n,e=!1){e?(Rc=n,n.classList.add("psv-fullscreen-emulation"),document.dispatchEvent(new Event("fullscreenchange"))):n.requestFullscreen()}function i_(n=!1){n?(Rc.classList.remove("psv-fullscreen-emulation"),Rc=null,document.dispatchEvent(new Event("fullscreenchange"))):document.exitFullscreen()}function _f(n,e){let t,s=!1,a=!1,l=!1,u=!1;return e==="+"?t=e:e.split("+").forEach(d=>{switch(d){case"Shift":s=!0;break;case"Ctrl":a=!0;break;case"Alt":l=!0;break;case"Meta":u=!0;break;case"Space":t=" ";break;case"Plus":t="+";break;case"Minus":t="-";break;default:t=d;break}}),s===n.shiftKey&&a===n.ctrlKey&&l===n.altKey&&u===n.metaKey&&t===n.key}function LA(n){return n.replace(/[A-Z](?:(?=[^A-Z])|[A-Z]*(?=[A-Z][^A-Z]|$))/g,(e,t)=>(t>0?"-":"")+e.toLowerCase())}function r_(n,e){let t=!1;return function(...s){t||(t=!0,setTimeout(()=>{n.apply(this,s),t=!1},e))}}function xf(n){if(typeof n!="object"||n===null||Object.prototype.toString.call(n)!=="[object Object]")return!1;if(Object.getPrototypeOf(n)===null)return!0;let e=n;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(n)===e}function s_(n,e){const t=e;return(function s(a,l){return Array.isArray(l)?(!a||!Array.isArray(a)?a=[]:a.length=0,l.forEach((u,d)=>{a[d]=s(null,u)})):typeof l=="object"?((!a||Array.isArray(a))&&(a={}),Object.keys(l).forEach(u=>{u!=="__proto__"&&(typeof l[u]!="object"||!l[u]||!xf(l[u])?a[u]=l[u]:l[u]!==t&&(a[u]?s(a[u],l[u]):a[u]=s(null,l[u])))})):a=l,a})(n,e)}function kc(n){return s_(null,n)}function o_(n){return!n||Object.keys(n).length===0&&n.constructor===Object}function dn(n){return n==null}function Li(...n){for(const e of n)if(!dn(e))return e;return null}function a_(n,e){if(n===e)return!0;if(rg(n)&&rg(e)){if(Object.keys(n).length!==Object.keys(e).length)return!1;for(const t of Object.keys(n))if(!a_(n[t],e[t]))return!1;return!0}else return!1}function rg(n){return typeof n=="object"&&n!==null}var Tt=class l_ extends Error{constructor(e,t){var s;super(t&&t instanceof Error?`${e}: ${t.message}`:e),this.name="PSVError",(s=Error.captureStackTrace)==null||s.call(Error,this,l_)}};function yf(n,e){xf(n)?(e(n.initial,!0),n.promise.then(t=>e(t,!1))):e(n,!0)}function zc(n){return{initial:!n.initial,promise:n.promise.then(e=>!e)}}function jh(){const n=new Error("Loading was aborted.");return n.name="AbortError",n}function c_(n){return(n==null?void 0:n.name)==="AbortError"}function mn(n){console.warn(`PhotoSphereViewer: ${n}`)}function Ef(n){return!n||Array.isArray(n)?!1:[["textureX","textureY"],["yaw","pitch"]].some(([e,t])=>n[e]!==void 0&&n[t]!==void 0)}function qn(n,e,t=!0){let s=n.match("<GPano:"+e+">(.*)</GPano:"+e+">");if(s!==null){const a=t?parseInt(s[1],10):parseFloat(s[1]);return isNaN(a)?null:a}if(s=n.match("GPano:"+e+'="(.*?)"'),s!==null){const a=t?parseInt(s[1],10):parseFloat(s[1]);return isNaN(a)?null:a}return null}var sg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bc=["left","center","right"],Pc=["top","center","bottom"],og=[...bc,...Pc],si="center";function IA(n){if(!n)return{x:.5,y:.5};if(typeof n=="object")return n;let e=n.toLocaleLowerCase().split(" ").slice(0,2);e.length===1&&(sg[e[0]]?e=[e[0],si]:e=[e[0],e[0]]);const t=e[1]!=="left"&&e[1]!=="right"&&e[0]!=="top"&&e[0]!=="bottom";e=e.map(a=>sg[a]||a),t||e.reverse();const s=e.join(" ").match(/^([0-9.]+)% ([0-9.]+)%$/);return s?{x:parseFloat(s[1])/100,y:parseFloat(s[2])/100}:{x:.5,y:.5}}function u_(n,{allowCenter:e,cssOrder:t}={allowCenter:!0,cssOrder:!0}){return n?(typeof n=="string"&&(n=n.split(" ")),n.length===1&&(n[0]===si?n=[si,si]:bc.indexOf(n[0])!==-1?n=[si,n[0]]:Pc.indexOf(n[0])!==-1&&(n=[n[0],si])),n.length!==2||og.indexOf(n[0])===-1||og.indexOf(n[1])===-1?(mn(`Unparsable position ${n}`),null):!e&&n[0]===si&&n[1]===si?(mn("Invalid position center center"),null):(t&&!Sf(n)&&(n=[n[1],n[0]]),n[1]===si&&bc.indexOf(n[0])!==-1&&(n=[si,n[0]]),n[0]===si&&Pc.indexOf(n[1])!==-1&&(n=[n[1],si]),n)):null}function Sf(n){return Pc.indexOf(n[0])!==-1&&bc.indexOf(n[1])!==-1}function d_(n){let e;if(typeof n=="string"){const t=n.toString().trim();let s=parseFloat(t.replace(/^(-?[0-9]+(?:\.[0-9]*)?).*$/,"$1"));const a=t.replace(/^-?[0-9]+(?:\.[0-9]*)?(.*)$/,"$1").trim();switch(a.match(/(pm|per minute)$/)&&(s/=60),a){case"dpm":case"degrees per minute":case"dps":case"degrees per second":e=bt.degToRad(s);break;case"rdpm":case"radians per minute":case"rdps":case"radians per second":e=s;break;case"rpm":case"revolutions per minute":case"rps":case"revolutions per second":e=s*Math.PI*2;break;default:throw new Tt(`Unknown speed unit "${a}"`)}}else e=n;return e}function Yh(n,e){if(typeof n!="number"){const t=d_(n);return e/Math.abs(t)*1e3}else return Math.abs(n)}function Ii(n,e=!1,t=e){let s;if(typeof n=="string"){const a=n.toLowerCase().trim().match(/^(-?[0-9]+(?:\.[0-9]*)?)(.*)$/);if(!a)throw new Tt(`Unknown angle "${n}"`);const l=parseFloat(a[1]),u=a[2];if(u)switch(u){case"deg":case"degs":s=bt.degToRad(l);break;case"rad":case"rads":s=l;break;default:throw new Tt(`Unknown angle unit "${u}"`)}else s=l}else if(typeof n=="number"&&!isNaN(n))s=n;else throw new Tt(`Unknown angle "${n}"`);return s=ga(e?s+Math.PI:s,Math.PI*2),e?bt.clamp(s-Math.PI,-Math.PI/(t?2:1),Math.PI/(t?2:1)):s}function qh(n,e=!1){const t=new In(n);return t.needsUpdate=!0,t.minFilter=e?Nr:Si,t.generateMipmaps=e,t.anisotropy=e?2:1,t}var ag=new Ao;function $h(n,e){ag.setFromEuler(e).invert(),n.applyQuaternion(ag)}function Bc(n,e){const t=function(s){const a=kc({...n,...s}),l={};for(let[u,d]of Object.entries(a)){if(e&&u in e)d=e[u](d,{rawConfig:a,defValue:n[u]});else if(!(u in n)){mn(`Unknown option ${u}`);continue}l[u]=d}return l};return t.defaults=n,t.parsers=e||{},t}function h_(n,e){Ni(n,`--psv-${e}-loaded`)!=="true"&&console.error(`PhotoSphereViewer: stylesheet "@photo-sphere-viewer/${e}/index.css" is not loaded`)}function Mf(n,e,t){e&&e!==t&&console.error(`PhotoSphereViewer: @photo-sphere-viewer/${n} is in version ${e} but @photo-sphere-viewer/core is in version ${t}`)}function f_(n){do{if(n instanceof ShadowRoot&&n.mode==="closed"){console.error("PhotoSphereViewer: closed shadow DOM detected, the viewer might not work as expected");return}n=n.parentNode}while(n)}function p_(n,e,t,s){const a={isEquirectangular:!0,fullWidth:Li(t==null?void 0:t.fullWidth,s==null?void 0:s.fullWidth),fullHeight:Li(t==null?void 0:t.fullHeight,s==null?void 0:s.fullHeight),croppedWidth:Li(t==null?void 0:t.croppedWidth,s==null?void 0:s.croppedWidth,n),croppedHeight:Li(t==null?void 0:t.croppedHeight,s==null?void 0:s.croppedHeight,e),croppedX:Li(t==null?void 0:t.croppedX,s==null?void 0:s.croppedX),croppedY:Li(t==null?void 0:t.croppedY,s==null?void 0:s.croppedY),poseHeading:Li(t==null?void 0:t.poseHeading,s==null?void 0:s.poseHeading,0),posePitch:Li(t==null?void 0:t.posePitch,s==null?void 0:s.posePitch,0),poseRoll:Li(t==null?void 0:t.poseRoll,s==null?void 0:s.poseRoll,0),initialHeading:s==null?void 0:s.initialHeading,initialPitch:s==null?void 0:s.initialPitch,initialFov:s==null?void 0:s.initialFov};if(a.croppedWidth!==n){const l=n/a.croppedWidth;["fullWidth","fullHeight","croppedWidth","croppedHeight","croppedX","croppedY"].forEach(u=>{a[u]&&(a[u]=Math.round(a[u]*l))})}return!a.fullWidth&&!a.fullHeight&&(a.fullWidth=Math.max(a.croppedWidth,a.croppedHeight*2),a.fullHeight=Math.round(a.fullWidth/2)),a.fullWidth||(a.fullWidth=a.fullHeight*2),a.fullHeight||(a.fullHeight=Math.round(a.fullWidth/2)),a.croppedX===null&&(a.croppedX=Math.round((a.fullWidth-n)/2)),a.croppedY===null&&(a.croppedY=Math.round((a.fullHeight-e)/2)),Math.abs(a.fullWidth-a.fullHeight*2)>1&&(mn("Invalid panoData, fullWidth should be twice fullHeight"),a.fullHeight=Math.round(a.fullWidth/2)),a.croppedX+a.croppedWidth>a.fullWidth&&(mn("Invalid panoData, croppedX + croppedWidth > fullWidth"),a.croppedX=a.fullWidth-a.croppedWidth),a.croppedY+a.croppedHeight>a.fullHeight&&(mn("Invalid panoData, croppedY + croppedHeight > fullHeight"),a.croppedY=a.fullHeight-a.croppedHeight),a.croppedX<0&&(mn("Invalid panoData, croppedX < 0"),a.croppedX=0),a.croppedY<0&&(mn("Invalid panoData, croppedY < 0"),a.croppedY=0),a}var Lc=class{constructor(n){this.easing=Mc.linear,this.callbacks=[],this.resolved=!1,this.cancelled=!1,this.options=n,n?(n.easing&&(this.easing=typeof n.easing=="function"?n.easing:Mc[n.easing]||Mc.linear),this.delayTimeout=setTimeout(()=>{this.delayTimeout=void 0,this.animationFrame=window.requestAnimationFrame(e=>this.__run(e))},n.delay||0)):this.resolved=!0}__run(n){if(this.cancelled)return;this.start||(this.start=n);const e=(n-this.start)/this.options.duration,t={};if(e<1){for(const[s,a]of Object.entries(this.options.properties))if(a){const l=a.start+(a.end-a.start)*this.easing(e);t[s]=l}this.options.onTick(t,e),this.animationFrame=window.requestAnimationFrame(s=>this.__run(s))}else{for(const[s,a]of Object.entries(this.options.properties))a&&(t[s]=a.end);this.options.onTick(t,1),this.__resolve(!0),this.animationFrame=void 0}}__resolve(n){n?this.resolved=!0:this.cancelled=!0,this.callbacks.forEach(e=>e(n)),this.callbacks.length=0}then(n){return this.resolved||this.cancelled?Promise.resolve(this.resolved).then(n):new Promise(e=>{this.callbacks.push(e)}).then(n)}cancel(){!this.cancelled&&!this.resolved&&(this.__resolve(!1),this.delayTimeout&&(window.clearTimeout(this.delayTimeout),this.delayTimeout=void 0),this.animationFrame&&(window.cancelAnimationFrame(this.animationFrame),this.animationFrame=void 0))}},pa=class{constructor(n,e){if(this.fn=n,this.mode=0,this.speed=0,this.speedMult=0,this.currentSpeed=0,this.target=0,this.__current=0,this.min=e.min,this.max=e.max,this.wrap=e.wrap,this.current=e.defaultValue,this.wrap&&this.min!==0)throw new Tt("invalid config");this.fn&&this.fn(this.current)}get current(){return this.__current}set current(n){this.__current=n}setSpeed(n){this.speed=n}goto(n,e=1){this.mode=2,this.target=this.wrap?ga(n,this.max):bt.clamp(n,this.min,this.max),this.speedMult=e}step(n,e=1){e===0?this.setValue(this.current+n):(this.mode!==2&&(this.target=this.current),this.goto(this.target+n,e))}roll(n=!1,e=1){this.mode=1,this.target=n?-1/0:1/0,this.speedMult=e}stop(){this.mode=0}setValue(n){return this.target=this.wrap?ga(n,this.max):bt.clamp(n,this.min,this.max),this.mode=0,this.currentSpeed=0,this.target!==this.current?(this.current=this.target,this.fn&&this.fn(this.current),!0):!1}update(n){if(this.mode===2){this.wrap&&Math.abs(this.target-this.current)>this.max/2&&(this.current=this.current<this.target?this.current+this.max:this.current-this.max);const s=this.currentSpeed*this.currentSpeed/(this.speed*this.speedMult*4);Math.abs(this.target-this.current)<=s&&(this.mode=0)}let e=this.mode===0?0:this.speed*this.speedMult;this.target<this.current&&(e=-e),this.currentSpeed<e?this.currentSpeed=Math.min(e,this.currentSpeed+n/1e3*this.speed*this.speedMult*2):this.currentSpeed>e&&(this.currentSpeed=Math.max(e,this.currentSpeed-n/1e3*this.speed*this.speedMult*2));let t=null;return this.current>this.target&&this.currentSpeed?t=Math.max(this.target,this.current+this.currentSpeed*n/1e3):this.current<this.target&&this.currentSpeed&&(t=Math.min(this.target,this.current+this.currentSpeed*n/1e3)),t!==null&&(t=this.wrap?ga(t,this.max):bt.clamp(t,this.min,this.max),t!==this.current)?(this.current=t,this.fn&&this.fn(this.current),!0):!1}},m_=class{constructor(n,e){this.fn=n,this.dynamics=e,this.fn&&this.fn(this.current)}get current(){return Object.entries(this.dynamics).reduce((n,[e,t])=>(n[e]=t.current,n),{})}setSpeed(n){for(const e of Object.values(this.dynamics))e.setSpeed(n)}goto(n,e=1){for(const[t,s]of Object.entries(n))this.dynamics[t].goto(s,e)}step(n,e=1){if(e===0)this.setValue(Object.keys(n).reduce((t,s)=>(t[s]=n[s]+this.dynamics[s].current,t),{}));else for(const[t,s]of Object.entries(n))this.dynamics[t].step(s,e)}roll(n,e=1){for(const[t,s]of Object.entries(n))this.dynamics[t].roll(s,e)}stop(){for(const n of Object.values(this.dynamics))n.stop()}setValue(n){let e=!1;for(const[t,s]of Object.entries(n))e=this.dynamics[t].setValue(s)||e;return e&&this.fn&&this.fn(this.current),e}update(n){let e=!1;for(const t of Object.values(this.dynamics))e=t.update(n)||e;return e&&this.fn&&this.fn(this.current),e}},Hc=class{constructor(n=200){this.delay=n,this.time=0,this.delay=n}get pending(){return this.time!==0}down(n){this.timeout&&(clearTimeout(this.timeout),this.timeout=void 0),this.time=new Date().getTime(),this.data=n}up(n){if(!this.time)return;Date.now()-this.time<this.delay?this.timeout=setTimeout(()=>{n(this.data),this.timeout=void 0,this.time=0,this.data=void 0},this.delay):(n(this.data),this.time=0,this.data=void 0)}},v_=(n=>(n.VERTICAL="VERTICAL",n.HORIZONTAL="HORIZONTAL",n))(v_||{}),g_=class{constructor(n,e,t){this.container=n,this.direction=e,this.listener=t,this.mousedown=!1,this.mouseover=!1,this.container.addEventListener("click",this),this.container.addEventListener("mousedown",this),this.container.addEventListener("mouseenter",this),this.container.addEventListener("mouseleave",this),this.container.addEventListener("touchstart",this),this.container.addEventListener("mousemove",this,!0),this.container.addEventListener("touchmove",this,!0),window.addEventListener("mouseup",this),window.addEventListener("touchend",this)}get isVertical(){return this.direction==="VERTICAL"}get isHorizontal(){return this.direction==="HORIZONTAL"}destroy(){window.removeEventListener("mouseup",this),window.removeEventListener("touchend",this)}handleEvent(n){switch(n.type){case"click":n.stopPropagation();break;case"mousedown":this.__onMouseDown(n);break;case"mouseenter":this.__onMouseEnter(n);break;case"mouseleave":this.__onMouseLeave(n);break;case"touchstart":this.__onTouchStart(n);break;case"mousemove":this.__onMouseMove(n);break;case"touchmove":this.__onTouchMove(n);break;case"mouseup":this.__onMouseUp(n);break;case"touchend":this.__onTouchEnd(n);break}}__onMouseDown(n){this.mousedown=!0,this.__update(n.clientX,n.clientY,!0)}__onMouseEnter(n){this.mouseover=!0,this.__update(n.clientX,n.clientY,!0)}__onTouchStart(n){this.mouseover=!0,this.mousedown=!0;const e=n.changedTouches[0];this.__update(e.clientX,e.clientY,!0)}__onMouseMove(n){(this.mousedown||this.mouseover)&&(n.stopPropagation(),this.__update(n.clientX,n.clientY,!0))}__onTouchMove(n){if(this.mousedown||this.mouseover){n.stopPropagation();const e=n.changedTouches[0];this.__update(e.clientX,e.clientY,!0)}}__onMouseUp(n){this.mousedown&&(this.mousedown=!1,this.__update(n.clientX,n.clientY,!1))}__onMouseLeave(n){this.mouseover&&(this.mouseover=!1,this.__update(n.clientX,n.clientY,!0))}__onTouchEnd(n){if(this.mousedown){this.mouseover=!1,this.mousedown=!1;const e=n.changedTouches[0];this.__update(e.clientX,e.clientY,!1)}}__update(n,e,t){const s=this.container.getBoundingClientRect();let a;this.isVertical?a=bt.clamp((s.bottom-e)/s.height,0,1):a=bt.clamp((n-s.left)/s.width,0,1),this.listener({value:a,click:!t,mousedown:this.mousedown,mouseover:this.mouseover,cursor:{clientX:n,clientY:e}})}},DA={};vf(DA,{BeforeAnimateEvent:()=>wf,BeforeRenderEvent:()=>_a,BeforeRotateEvent:()=>T_,ClickEvent:()=>R_,ConfigChangedEvent:()=>Bn,DoubleClickEvent:()=>D_,FullscreenEvent:()=>xa,HideNotificationEvent:()=>ya,HideOverlayEvent:()=>B_,HidePanelEvent:()=>zr,HideTooltipEvent:()=>X_,KeypressEvent:()=>Br,LoadProgressEvent:()=>Z_,ObjectEnterEvent:()=>N0,ObjectEvent:()=>Vc,ObjectHoverEvent:()=>B0,ObjectLeaveEvent:()=>Zh,PanoramaErrorEvent:()=>r0,PanoramaLoadEvent:()=>J_,PanoramaLoadedEvent:()=>_o,PositionUpdatedEvent:()=>Ea,ReadyEvent:()=>Ma,RenderEvent:()=>v0,RollUpdatedEvent:()=>Sa,ShowNotificationEvent:()=>wa,ShowOverlayEvent:()=>E0,ShowPanelEvent:()=>Hr,ShowTooltipEvent:()=>A0,SizeUpdatedEvent:()=>Ta,StopAllEvent:()=>Aa,TransitionDoneEvent:()=>a0,ViewerEvent:()=>At,ZoomUpdatedEvent:()=>or});var UA=class extends Event{constructor(n,e=!1){super(n,{cancelable:e})}},__=class extends EventTarget{dispatchEvent(n){return super.dispatchEvent(n)}addEventListener(n,e,t){super.addEventListener(n,e,t)}removeEventListener(n,e,t){super.removeEventListener(n,e,t)}},At=class extends UA{},x_=class y_ extends At{constructor(e,t){super(y_.type,!0),this.position=e,this.zoomLevel=t}};x_.type="before-animate";var wf=x_,E_=class S_ extends At{constructor(e,t){super(S_.type),this.timestamp=e,this.elapsed=t}};E_.type="before-render";var _a=E_,M_=class w_ extends At{constructor(e){super(w_.type,!0),this.position=e}};M_.type="before-rotate";var T_=M_,A_=class C_ extends At{constructor(e){super(C_.type),this.data=e}};A_.type="click";var R_=A_,b_=class P_ extends At{constructor(e){super(P_.type),this.options=e}containsOptions(...e){return e.some(t=>this.options.includes(t))}};b_.type="config-changed";var Bn=b_,L_=class I_ extends At{constructor(e){super(I_.type),this.data=e}};L_.type="dblclick";var D_=L_,U_=class N_ extends At{constructor(e){super(N_.type),this.fullscreenEnabled=e}};U_.type="fullscreen";var xa=U_,O_=class F_ extends At{constructor(e){super(F_.type),this.notificationId=e}};O_.type="hide-notification";var ya=O_,k_=class z_ extends At{constructor(e){super(z_.type),this.overlayId=e}};k_.type="hide-overlay";var B_=k_,H_=class V_ extends At{constructor(e){super(V_.type),this.panelId=e}};H_.type="hide-panel";var zr=H_,G_=class W_ extends At{constructor(e){super(W_.type),this.tooltipData=e}};G_.type="hide-tooltip";var X_=G_,j_=class Y_ extends At{constructor(e,t){super(Y_.type,!0),this.key=e,this.originalEvent=t}matches(e){return _f(this.originalEvent,e)}};j_.type="key-press";var Br=j_,q_=class $_ extends At{constructor(e){super($_.type),this.progress=e}};q_.type="load-progress";var Z_=q_,K_=class Q_ extends At{constructor(e){super(Q_.type),this.panorama=e}};K_.type="panorama-load";var J_=K_,e0=class t0 extends At{constructor(e){super(t0.type),this.data=e}};e0.type="panorama-loaded";var _o=e0,n0=class i0 extends At{constructor(e,t){super(i0.type),this.panorama=e,this.error=t}};n0.type="panorama-error";var r0=n0,s0=class o0 extends At{constructor(e){super(o0.type),this.completed=e}};s0.type="transition-done";var a0=s0,l0=class c0 extends At{constructor(e){super(c0.type),this.position=e}};l0.type="position-updated";var Ea=l0,u0=class d0 extends At{constructor(e){super(d0.type),this.roll=e}};u0.type="roll-updated";var Sa=u0,h0=class f0 extends At{constructor(){super(f0.type)}};h0.type="ready";var Ma=h0,p0=class m0 extends At{constructor(){super(m0.type)}};p0.type="render";var v0=p0,g0=class _0 extends At{constructor(e){super(_0.type),this.notificationId=e}};g0.type="show-notification";var wa=g0,x0=class y0 extends At{constructor(e){super(y0.type),this.overlayId=e}};x0.type="show-overlay";var E0=x0,S0=class M0 extends At{constructor(e){super(M0.type),this.panelId=e}};S0.type="show-panel";var Hr=S0,w0=class T0 extends At{constructor(e,t){super(T0.type),this.tooltip=e,this.tooltipData=t}};w0.type="show-tooltip";var A0=w0,C0=class R0 extends At{constructor(e){super(R0.type),this.size=e}};C0.type="size-updated";var Ta=C0,b0=class P0 extends At{constructor(){super(P0.type)}};b0.type="stop-all";var Aa=b0,L0=class I0 extends At{constructor(e){super(I0.type),this.zoomLevel=e}};L0.type="zoom-updated";var or=L0,Vc=class extends At{constructor(n,e,t,s,a){super(n),this.originalEvent=e,this.object=t,this.viewerPoint=s,this.userDataKey=a}},D0=class U0 extends Vc{constructor(e,t,s,a){super(U0.type,e,t,s,a)}};D0.type="enter-object";var N0=D0,O0=class F0 extends Vc{constructor(e,t,s,a){super(F0.type,e,t,s,a)}};O0.type="leave-object";var Zh=O0,k0=class z0 extends Vc{constructor(e,t,s,a){super(z0.type,e,t,s,a)}};k0.type="hover-object";var B0=k0,Tf=class{constructor(n){this.viewer=n}init(){}destroy(){}supportsTransition(n){return!1}supportsPreload(n){return!1}textureCoordsToSphericalCoords(n,e){throw new Tt("Current adapter does not support texture coordinates.")}sphericalCoordsToTextureCoords(n,e){throw new Tt("Current adapter does not support texture coordinates.")}};Tf.supportsDownload=!1;function lg(n){if(n){for(const[,e]of[["_",n],...Object.entries(n)])if(e.prototype instanceof Tf)return Mf(e.id,e.VERSION,"5.14.1"),e}return null}var ha=`${Xr}_touchSupport`,Ln={loaded:!1,pixelRatio:1,isWebGLSupported:!1,maxTextureWidth:0,isTouchEnabled:null,__maxCanvasWidth:null,isIphone:!1,get maxCanvasWidth(){return this.__maxCanvasWidth===null&&(this.__maxCanvasWidth=FA(this.maxTextureWidth)),this.__maxCanvasWidth},load(){if(!this.loaded){const n=NA();this.pixelRatio=window.devicePixelRatio||1,this.isWebGLSupported=!!n,this.maxTextureWidth=n?n.getParameter(n.MAX_TEXTURE_SIZE):0,this.isTouchEnabled=OA(),this.isIphone=/iPhone/i.test(navigator.userAgent),this.loaded=!0}if(!Ln.isWebGLSupported)throw new Tt("WebGL 2 is not supported.");if(Ln.maxTextureWidth===0)throw new Tt("Unable to detect system capabilities")}};function NA(){try{return document.createElement("canvas").getContext("webgl2")}catch{return null}}function OA(){let n="ontouchstart"in window||navigator.maxTouchPoints>0;ha in localStorage&&(n=localStorage[ha]==="true");const e=new Promise(t=>{const s=()=>{window.removeEventListener("mousedown",a),window.removeEventListener("touchstart",l),clearTimeout(d)},a=()=>{s(),localStorage[ha]=!1,t(!1)},l=()=>{s(),localStorage[ha]=!0,t(!0)},u=()=>{s(),localStorage[ha]=n,t(n)};window.addEventListener("mousedown",a,!1),window.addEventListener("touchstart",l,!1);const d=setTimeout(u,1e4)});return{initial:n,promise:e}}function FA(n){let e=n,t=!1;const s=document.createElement("canvas"),a=s.getContext("2d");for(s.width=1,s.height=1;e>1024&&!t;){const l=document.createElement("canvas"),u=l.getContext("2d");l.width=e,l.height=e/2;try{u.fillStyle="white",u.fillRect(e-1,e/2-1,1,1),a.drawImage(l,e-1,e/2-1,1,1,0,0,1,1),a.getImageData(0,0,1,1).data[0]>0&&(t=!0)}catch{}l.width=0,l.height=0,t||(e/=2)}if(t)return e;throw new Tt("Unable to detect system capabilities")}var kA=Bc({resolution:64,useXmpData:!0,blur:!1},{resolution:n=>{if(!n||!bt.isPowerOfTwo(n))throw new Tt("EquirectangularAdapter resolution must be power of two.");return n}}),Gc=class H0 extends Tf{static withConfig(e){return[H0,e]}constructor(e,t){super(e),this.config=kA(t),this.SPHERE_SEGMENTS=this.config.resolution,this.SPHERE_HORIZONTAL_SEGMENTS=this.SPHERE_SEGMENTS/2}supportsTransition(){return!0}supportsPreload(){return!0}textureCoordsToSphericalCoords(e,t){if(dn(e.textureX)||dn(e.textureY))throw new Tt("Texture position is missing 'textureX' or 'textureY'");const s=(e.textureX+t.croppedX)/t.fullWidth*Math.PI*2,a=(e.textureY+t.croppedY)/t.fullHeight*Math.PI;return{yaw:s>=Math.PI?s-Math.PI:s+Math.PI,pitch:Math.PI/2-a}}sphericalCoordsToTextureCoords(e,t){const s=e.yaw/Math.PI/2*t.fullWidth,a=e.pitch/Math.PI*t.fullHeight;let l=Math.round(e.yaw<Math.PI?s+t.fullWidth/2:s-t.fullWidth/2)-t.croppedX,u=Math.round(t.fullHeight/2-a)-t.croppedY;return(l<0||l>t.croppedWidth||u<0||u>t.croppedHeight)&&(l=u=void 0),{textureX:l,textureY:u}}async loadTexture(e,t=!0,s,a=this.config.useXmpData){if(typeof e!="string"&&(typeof e!="object"||!e.path))return Promise.reject(new Tt("Invalid panorama url, are you using the right adapter?"));let l;typeof e=="string"?l={path:e,data:s}:l={data:s,...e};const u=await this.viewer.textureLoader.loadFile(l.path,t?g=>this.viewer.textureLoader.dispatchProgress(g):null,l.path),d=a?await this.loadXMP(u):null,p=await this.viewer.textureLoader.blobToImage(u);typeof l.data=="function"&&(l.data=l.data(p,d));const f=p_(p.width,p.height,l.data,d),v=this.createEquirectangularTexture(p);return{panorama:e,texture:v,panoData:f,cacheKey:l.path}}async loadXMP(e){const t=await this.loadBlobAsString(e),s=t.indexOf("<x:xmpmeta");if(s===-1)return null;const a=t.indexOf("</x:xmpmeta>",s);if(a===-1)return null;const l=t.substring(s,a);return l.includes("GPano:")?{fullWidth:qn(l,"FullPanoWidthPixels"),fullHeight:qn(l,"FullPanoHeightPixels"),croppedWidth:qn(l,"CroppedAreaImageWidthPixels"),croppedHeight:qn(l,"CroppedAreaImageHeightPixels"),croppedX:qn(l,"CroppedAreaLeftPixels"),croppedY:qn(l,"CroppedAreaTopPixels"),poseHeading:qn(l,"PoseHeadingDegrees",!1),posePitch:qn(l,"PosePitchDegrees",!1),poseRoll:qn(l,"PoseRollDegrees",!1),initialHeading:qn(l,"InitialViewHeadingDegrees",!1),initialPitch:qn(l,"InitialViewPitchDegrees",!1),initialFov:qn(l,"InitialHorizontalFOVDegrees",!1)}:null}loadBlobAsString(e){return new Promise((t,s)=>{const a=new FileReader;a.onload=()=>t(a.result),a.onerror=s,a.readAsText(e)})}createEquirectangularTexture(e){if(this.config.blur||e.width>Ln.maxTextureWidth){const t=Math.min(1,Ln.maxCanvasWidth/e.width),s=new OffscreenCanvas(Math.floor(e.width*t),Math.floor(e.height*t)),a=s.getContext("2d");return this.config.blur&&(a.filter=`blur(${s.width/2048}px)`),a.drawImage(e,0,0,s.width,s.height),qh(s)}return qh(e)}createMesh(e){const t=e.croppedX/e.fullWidth*2*Math.PI,s=e.croppedWidth/e.fullWidth*2*Math.PI,a=e.croppedY/e.fullHeight*Math.PI,l=e.croppedHeight/e.fullHeight*Math.PI,u=new Fa(Es,Math.round(this.SPHERE_SEGMENTS/(2*Math.PI)*s),Math.round(this.SPHERE_HORIZONTAL_SEGMENTS/Math.PI*l),-Math.PI/2+t,s,a,l).scale(-1,1,1),d=new Na({depthTest:!1,depthWrite:!1});return new li(u,d)}setTexture(e,t){e.material.map=t.texture}setTextureOpacity(e,t){e.material.opacity=t,e.material.transparent=t<1}disposeTexture({texture:e}){e.dispose()}disposeMesh(e){e.geometry.dispose(),e.material.dispose()}};Gc.id="equirectangular";Gc.VERSION="5.14.1";Gc.supportsDownload=!0;var V0=Gc,G0=class W0 extends V0{static withConfig(e){return[W0,e]}constructor(e,t){super(e,{resolution:(t==null?void 0:t.resolution)??64,useXmpData:!1})}async loadTexture(e,t){const s=await super.loadTexture(e,t,null,!1);return s.panoData=null,s}createMesh(){const e=new Fa(Es,this.SPHERE_SEGMENTS,this.SPHERE_HORIZONTAL_SEGMENTS).scale(-1,1,1).toNonIndexed(),t=e.getAttribute("uv"),s=e.getAttribute("normal");for(let l=0;l<t.count;l++)for(let u=0;u<3;u++){const d=l*3+u,p=s.getX(d),f=s.getY(d),v=s.getZ(d),g=.947;if(l<t.count/6){const x=p===0&&v===0?1:Math.acos(f)/Math.sqrt(p*p+v*v)*(2/Math.PI);t.setXY(d,p*(g/4)*x+1/4,v*(g/2)*x+1/2)}else{const x=p===0&&v===0?1:Math.acos(-f)/Math.sqrt(p*p+v*v)*(2/Math.PI);t.setXY(d,-p*(g/4)*x+3/4,v*(g/2)*x+1/2)}}e.rotateX(-Math.PI/2),e.rotateY(Math.PI);const a=new Na({depthTest:!1,depthWrite:!1});return new li(e,a)}};G0.id="dual-fisheye";G0.VERSION="5.14.1";var Ss=class X0{constructor(e,t){this.parent=e,this.children=[],this.state={visible:!0},this.viewer=e instanceof X0?e.viewer:e,this.container=document.createElement(t.tagName??"div"),this.container.className=t.className||"",this.parent.children.push(this),this.parent.container.appendChild(this.container)}destroy(){this.parent.container.removeChild(this.container);const e=this.parent.children.indexOf(this);e!==-1&&this.parent.children.splice(e,1),this.children.slice().forEach(t=>t.destroy()),this.children.length=0}toggle(e=!this.isVisible()){e?this.show():this.hide()}hide(e){this.container.style.display="none",this.state.visible=!1}show(e){this.container.style.display="",this.state.visible=!0}isVisible(){return this.state.visible}},zA=Bc({id:null,tagName:null,className:null,title:null,hoverScale:!1,collapsable:!1,tabbable:!0,icon:null,iconActive:null}),$n=class extends Ss{constructor(n,e){super(n,{tagName:e.tagName,className:`psv-button ${e.hoverScale?"psv-button--hover-scale":""} ${e.className||""}`}),this.state={visible:!0,enabled:!0,supported:!0,collapsed:!1,active:!1,width:0},this.config=zA(e),e.id||(this.config.id=this.constructor.id),e.icon&&this.__setIcon(e.icon),this.state.width=this.container.offsetWidth,this.config.title?this.container.title=this.viewer.config.lang[this.config.title]??this.config.title:this.id&&this.id in this.viewer.config.lang&&(this.container.title=this.viewer.config.lang[this.id]),e.tabbable&&(this.container.tabIndex=0),this.container.addEventListener("click",t=>{this.state.enabled&&this.onClick(),t.stopPropagation()}),this.container.addEventListener("keydown",t=>{t.key===un.Enter&&this.state.enabled&&(this.onClick(),t.stopPropagation())})}get id(){return this.config.id}get title(){return this.container.title}get content(){return this.container.innerHTML}get width(){return this.state.width}get collapsable(){return this.config.collapsable}show(n=!0){this.isVisible()||(this.state.visible=!0,this.state.collapsed||(this.container.style.display=""),n&&this.viewer.navbar.autoSize())}hide(n=!0){this.isVisible()&&(this.state.visible=!1,this.container.style.display="none",n&&this.viewer.navbar.autoSize())}checkSupported(){yf(this.isSupported(),(n,e)=>{this.state&&(this.state.supported=n,e?n||this.hide():this.toggle(n))})}autoSize(){}isSupported(){return!0}toggleActive(n=!this.state.active){n!==this.state.active&&(this.state.active=n,Fc(this.container,"psv-button--active",this.state.active),this.config.iconActive&&this.__setIcon(this.state.active?this.config.iconActive:this.config.icon))}disable(){this.container.classList.add("psv-button--disabled"),this.state.enabled=!1}enable(){this.container.classList.remove("psv-button--disabled"),this.state.enabled=!0}collapse(){this.state.collapsed=!0,this.container.style.display="none"}uncollapse(){this.state.collapsed=!1,this.state.visible&&(this.container.style.display="")}__setIcon(n){this.container.innerHTML=n,gf(this.container.querySelector("svg"),"psv-button-svg")}},BA=class extends $n{constructor(n,e){var t,s;super(n,{id:e.id??`psvButton-${Math.random().toString(36).substring(2)}`,className:`psv-custom-button ${e.className||""}`,hoverScale:!1,collapsable:e.collapsable!==!1,tabbable:e.tabbable!==!1,title:e.title}),this.customOnClick=e.onClick,e.content&&(typeof e.content=="string"?this.container.innerHTML=e.content:(this.container.classList.add("psv-custom-button--no-padding"),e.content.style.height="100%",(s=(t=e.content).attachViewer)==null||s.call(t,this.viewer),this.container.appendChild(e.content))),this.state.width=this.container.offsetWidth,e.disabled&&this.disable(),e.visible===!1&&this.hide()}onClick(){var n;(n=this.customOnClick)==null||n.call(this,this.viewer)}},Da=class extends $n{constructor(n){super(n,{className:"psv-description-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Ti.info}),this.mode=0,this.viewer.addEventListener(ya.type,this),this.viewer.addEventListener(wa.type,this),this.viewer.addEventListener(zr.type,this),this.viewer.addEventListener(Hr.type,this),this.viewer.addEventListener(Bn.type,this)}destroy(){this.viewer.removeEventListener(ya.type,this),this.viewer.removeEventListener(wa.type,this),this.viewer.removeEventListener(zr.type,this),this.viewer.removeEventListener(Hr.type,this),this.viewer.removeEventListener(Bn.type,this),super.destroy()}handleEvent(n){if(n instanceof Bn){n.containsOptions("description")&&this.autoSize(!0);return}if(!this.mode)return;let e=!1;n instanceof ya?e=this.mode===1:n instanceof wa?e=this.mode===1&&n.notificationId!==pn.DESCRIPTION:n instanceof zr?e=this.mode===2:n instanceof Hr&&(e=this.mode===2&&n.panelId!==pn.DESCRIPTION),e&&(this.toggleActive(!1),this.mode=0)}onClick(){this.mode?this.__close():this.__open()}hide(n){super.hide(n),this.mode&&this.__close()}autoSize(n=!1){if(n){const e=this.viewer.navbar.getButton("caption",!1),t=e&&!e.isVisible(),s=!!this.viewer.config.description;t||s?this.show(!1):this.hide(!1)}}__close(){switch(this.mode){case 1:this.viewer.notification.hide(pn.DESCRIPTION);break;case 2:this.viewer.panel.hide(pn.DESCRIPTION);break}}__open(){this.toggleActive(!0),this.viewer.config.description?(this.mode=2,this.viewer.panel.show({id:pn.DESCRIPTION,content:`${this.viewer.config.caption?`<p>${this.viewer.config.caption}</p>`:""}${this.viewer.config.description}`})):(this.mode=1,this.viewer.notification.show({id:pn.DESCRIPTION,content:this.viewer.config.caption}))}};Da.id="description";var j0=class extends $n{constructor(n){super(n,{tagName:"a",className:"psv-download-button",hoverScale:!0,collapsable:!0,tabbable:!0,icon:Ti.download}),this.viewer.addEventListener(Bn.type,this),this.viewer.addEventListener(_o.type,this)}destroy(){this.viewer.removeEventListener(Bn.type,this),this.viewer.removeEventListener(_o.type,this),super.destroy()}handleEvent(n){n instanceof Bn?(n.containsOptions("downloadUrl")&&this.checkSupported(),n.containsOptions("downloadUrl","downloadName")&&this.__update()):n instanceof _o&&this.__update()}onClick(){}checkSupported(){this.viewer.adapter.constructor.supportsDownload||this.viewer.config.downloadUrl?this.show():this.hide()}__update(){const n=this.container;n.href=this.viewer.config.downloadUrl||this.viewer.config.panorama,n.target="_blank",n.href.startsWith("data:")&&!this.viewer.config.downloadName?n.download="panorama."+n.href.substring(0,n.href.indexOf(";")).split("/").pop():n.download=this.viewer.config.downloadName||n.href.split("/").pop()}};j0.id="download";var Y0=class extends $n{constructor(n){super(n,{className:"psv-fullscreen-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Ti.fullscreenIn,iconActive:Ti.fullscreenOut}),this.viewer.addEventListener(xa.type,this)}destroy(){this.viewer.removeEventListener(xa.type,this),super.destroy()}handleEvent(n){n instanceof xa&&this.toggleActive(n.fullscreenEnabled)}onClick(){this.viewer.toggleFullscreen()}};Y0.id="fullscreen";var HA="psvButton",VA=(n,e)=>`
<div class="psv-panel-menu psv-panel-menu--stripped">
  <h1 class="psv-panel-menu-title">${Ti.menu} ${e}</h1>
  <ul class="psv-panel-menu-list">
    ${n.map(t=>`
    <li data-psv-button="${t.id}" class="psv-panel-menu-item" tabindex="0">
      <span class="psv-panel-menu-item-icon">${t.content}</span>
      <span class="psv-panel-menu-item-label">${t.title}</span>
    </li>
    `).join("")}
  </ul>
</div>
`,wc=class extends $n{constructor(n){super(n,{className:"psv-menu-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Ti.menu}),this.viewer.addEventListener(Hr.type,this),this.viewer.addEventListener(zr.type,this),super.hide()}destroy(){this.viewer.removeEventListener(Hr.type,this),this.viewer.removeEventListener(zr.type,this),super.destroy()}handleEvent(n){n instanceof Hr?this.toggleActive(n.panelId===pn.MENU):n instanceof zr&&this.toggleActive(!1)}onClick(){this.state.active?this.__hideMenu():this.__showMenu()}hide(n){super.hide(n),this.__hideMenu()}show(n){super.show(n),this.state.active&&this.__showMenu()}__showMenu(){this.viewer.panel.show({id:pn.MENU,content:VA(this.viewer.navbar.collapsed,this.viewer.config.lang.menu),noMargin:!0,clickHandler:n=>{const e=n?Qg(n,".psv-panel-menu-item"):void 0,t=e?e.dataset[HA]:void 0;t&&(this.viewer.navbar.getButton(t).onClick(),this.__hideMenu())}})}__hideMenu(){this.viewer.panel.hide(pn.MENU)}};wc.id="menu";function GA(n){let e=0;switch(n){case 0:e=90;break;case 1:e=-90;break;case 3:e=180;break;default:e=0;break}return Ti.arrow.replace("rotate(0",`rotate(${e}`)}var za=class extends $n{constructor(n,e){super(n,{className:"psv-move-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:GA(e)}),this.direction=e,this.handler=new Hc,this.container.addEventListener("mousedown",this),this.container.addEventListener("keydown",this),this.container.addEventListener("keyup",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this)}destroy(){this.__onMouseUp(),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(n){switch(n.type){case"mousedown":this.__onMouseDown();break;case"mouseup":this.__onMouseUp();break;case"touchend":this.__onMouseUp();break;case"keydown":n.key===un.Enter&&this.__onMouseDown();break;case"keyup":n.key===un.Enter&&this.__onMouseUp();break}}onClick(){}isSupported(){return zc(Ln.isTouchEnabled)}__onMouseDown(){if(!this.state.enabled)return;const n={};switch(this.direction){case 0:n.pitch=!1;break;case 1:n.pitch=!0;break;case 3:n.yaw=!1;break;default:n.yaw=!0;break}this.viewer.stopAll(),this.viewer.dynamics.position.roll(n),this.handler.down()}__onMouseUp(){this.state.enabled&&this.handler.up(()=>{this.viewer.dynamics.position.stop(),this.viewer.resetIdleTimer()})}};za.groupId="move";var q0=class extends za{constructor(n){super(n,1)}};q0.id="moveDown";var $0=class extends za{constructor(n){super(n,2)}};$0.id="moveLeft";var Z0=class extends za{constructor(n){super(n,3)}};Z0.id="moveRight";var K0=class extends za{constructor(n){super(n,0)}};K0.id="moveUp";var Af=class extends $n{constructor(n,e,t){super(n,{className:"psv-zoom-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:e}),this.direction=t,this.handler=new Hc,this.container.addEventListener("mousedown",this),this.container.addEventListener("keydown",this),this.container.addEventListener("keyup",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this)}destroy(){this.__onMouseUp(),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(n){switch(n.type){case"mousedown":this.__onMouseDown();break;case"mouseup":this.__onMouseUp();break;case"touchend":this.__onMouseUp();break;case"keydown":n.key===un.Enter&&this.__onMouseDown();break;case"keyup":n.key===un.Enter&&this.__onMouseUp();break}}onClick(){}isSupported(){return zc(Ln.isTouchEnabled)}__onMouseDown(){this.state.enabled&&(this.viewer.dynamics.zoom.roll(this.direction===1),this.handler.down())}__onMouseUp(){this.state.enabled&&this.handler.up(()=>this.viewer.dynamics.zoom.stop())}};Af.groupId="zoom";var Q0=class extends Af{constructor(n){super(n,Ti.zoomIn,0)}};Q0.id="zoomIn";var J0=class extends Af{constructor(n){super(n,Ti.zoomOut,1)}};J0.id="zoomOut";var Cf=class extends $n{constructor(n){super(n,{className:"psv-zoom-range",hoverScale:!1,collapsable:!1,tabbable:!1}),this.zoomRange=document.createElement("div"),this.zoomRange.className="psv-zoom-range-line",this.container.appendChild(this.zoomRange),this.zoomValue=document.createElement("div"),this.zoomValue.className="psv-zoom-range-handle",this.zoomRange.appendChild(this.zoomValue),this.slider=new g_(this.container,"HORIZONTAL",e=>this.__onSliderUpdate(e)),this.mediaMinWidth=parseInt(Ni(this.container,"max-width"),10),this.viewer.addEventListener(or.type,this),this.viewer.state.ready?this.__moveZoomValue(this.viewer.getZoomLevel()):this.viewer.addEventListener(Ma.type,this)}destroy(){this.slider.destroy(),this.viewer.removeEventListener(or.type,this),this.viewer.removeEventListener(Ma.type,this),super.destroy()}handleEvent(n){n instanceof or?this.__moveZoomValue(n.zoomLevel):n instanceof Ma&&this.__moveZoomValue(this.viewer.getZoomLevel())}onClick(){}isSupported(){return zc(Ln.isTouchEnabled)}autoSize(){this.state.supported&&(this.viewer.state.size.width<=this.mediaMinWidth&&this.state.visible?this.hide(!1):this.viewer.state.size.width>this.mediaMinWidth&&!this.state.visible&&this.show(!1))}__moveZoomValue(n){this.zoomValue.style.left=n/100*this.zoomRange.offsetWidth-this.zoomValue.offsetWidth/2+"px"}__onSliderUpdate(n){n.mousedown&&this.viewer.zoom(n.value*100)}};Cf.id="zoomRange";Cf.groupId="zoom";var ex=class extends __{constructor(n){super(),this.viewer=n}init(){}destroy(){}},WA=class extends ex{constructor(n,e){super(n),this.config=this.constructor.configParser(e)}setOption(n,e){this.setOptions({[n]:e})}setOptions(n){const e={...this.config,...n},t=this.constructor,s=t.configParser,a=t.readonlyOptions,l=t.id;for(let[u,d]of Object.entries(n)){if(!(u in s.defaults)){mn(`${l}: Unknown option "${u}"`);continue}if(a.includes(u)){mn(`${l}: Option "${u}" cannot be updated`);continue}u in s.parsers&&(d=s.parsers[u](d,{rawConfig:e,defValue:s.defaults[u]})),this.config[u]=d}}};WA.readonlyOptions=[];function Kh(n){if(n){for(const[,e]of[["_",n],...Object.entries(n)])if(e.prototype instanceof ex)return Mf(e.id,e.VERSION,"5.14.1"),e}return null}var Mo={panorama:null,container:null,adapter:[V0,null],plugins:[],caption:null,description:null,downloadUrl:null,downloadName:null,loadingImg:null,loadingTxt:"",size:null,fisheye:0,minFov:30,maxFov:90,defaultZoomLvl:50,defaultYaw:0,defaultPitch:0,sphereCorrection:null,moveSpeed:1,zoomSpeed:1,moveInertia:.8,mousewheel:!0,mousemove:!0,mousewheelCtrlKey:!1,touchmoveTwoFingers:!1,panoData:null,requestHeaders:null,canvasBackground:"#000",defaultTransition:{speed:1500,rotation:!0,effect:"fade"},rendererParameters:{alpha:!0,antialias:!0},withCredentials:()=>!1,navbar:["zoom","move","download","description","caption","fullscreen"],lang:{zoom:"Zoom",zoomOut:"Zoom out",zoomIn:"Zoom in",moveUp:"Move up",moveDown:"Move down",moveLeft:"Move left",moveRight:"Move right",description:"Description",download:"Download",fullscreen:"Fullscreen",loading:"Loading...",menu:"Menu",close:"Close",twoFingers:"Use two fingers to navigate",ctrlZoom:"Use ctrl + scroll to zoom the image",loadError:"The panorama cannot be loaded",webglError:"Your browser does not seem to support WebGL"},keyboard:"fullscreen",keyboardActions:{[un.ArrowUp]:"ROTATE_UP",[un.ArrowDown]:"ROTATE_DOWN",[un.ArrowRight]:"ROTATE_RIGHT",[un.ArrowLeft]:"ROTATE_LEFT",[un.PageUp]:"ZOOM_IN",[un.PageDown]:"ZOOM_OUT",[un.Plus]:"ZOOM_IN",[un.Minus]:"ZOOM_OUT"}},cg={panorama:"Use setPanorama method to change the panorama",panoData:"Use setPanorama method to change the panorama",container:"Cannot change viewer container",adapter:"Cannot change adapter",plugins:"Cannot change plugins"},Qh={container:n=>{if(!n)throw new Tt("No value given for container.");return n},adapter:(n,{defValue:e})=>{if(n?Array.isArray(n)?n=[lg(n[0]),n[1]]:n=[lg(n),null]:n=e,!n[0])throw new Tt("An undefined value was given for adapter.");if(!n[0].id)throw new Tt("Adapter has no id.");return n},defaultYaw:n=>Ii(n),defaultPitch:n=>Ii(n,!0),defaultZoomLvl:n=>bt.clamp(n,0,100),minFov:(n,{rawConfig:e})=>(e.maxFov<n&&(mn("maxFov cannot be lower than minFov"),n=e.maxFov),bt.clamp(n,1,179)),maxFov:(n,{rawConfig:e})=>(n<e.minFov&&(n=e.minFov),bt.clamp(n,1,179)),moveInertia:(n,{defValue:e})=>n===!0?e:n===!1?0:n,lang:n=>({...Mo.lang,...n}),fisheye:n=>n===!0?1:n===!1?0:n,requestHeaders:n=>n&&typeof n=="object"?()=>n:typeof n=="function"?n:null,withCredentials:n=>typeof n=="boolean"?()=>n:typeof n=="function"?n:()=>!1,defaultTransition:(n,{defValue:e})=>n===null||n.speed===0?null:{...e,...n},rendererParameters:(n,{defValue:e})=>({...n,...e}),plugins:n=>n.map((e,t)=>{if(Array.isArray(e)?e=[Kh(e[0]),e[1]]:e=[Kh(e),null],!e[0])throw new Tt(`An undefined value was given for plugin ${t}.`);if(!e[0].id)throw new Tt(`Plugin ${t} has no id.`);return e}),navbar:n=>n===!1?null:n===!0?kc(Mo.navbar):typeof n=="string"?n.split(/[ ,]/):n},XA=Bc(Mo,Qh),po=class extends $n{constructor(n){super(n,{className:"psv-caption",hoverScale:!1,collapsable:!1,tabbable:!0}),this.contentWidth=0,this.state.width=0,this.contentElt=document.createElement("div"),this.contentElt.className="psv-caption-content",this.container.appendChild(this.contentElt),this.setCaption(this.viewer.config.caption)}hide(){this.contentElt.style.display="none",this.state.visible=!1}show(){this.contentElt.style.display="",this.state.visible=!0}onClick(){}setCaption(n){this.show(),this.contentElt.innerHTML=n??"",this.contentElt.innerHTML?this.contentWidth=this.contentElt.offsetWidth:this.contentWidth=0,this.autoSize()}autoSize(){this.toggle(this.container.offsetWidth>=this.contentWidth),this.__refreshButton()}__refreshButton(){var n;(n=this.viewer.navbar.getButton(Da.id,!1))==null||n.autoSize(!0)}};po.id="caption";var Jh={},Ic={};function jA(n,e){if(!n.id)throw new Tt("Button id is required");Jh[n.id]=n,n.groupId&&(Ic[n.groupId]=Ic[n.groupId]||[]).push(n)}[J0,Cf,Q0,Da,po,j0,Y0,$0,Z0,K0,q0].forEach(n=>jA(n));var YA=class extends Ss{constructor(n){super(n,{className:`psv-navbar ${ka}`}),this.collapsed=[],this.state.visible=!1}show(){this.viewer.container.classList.add("psv--has-navbar"),this.container.classList.add("psv-navbar--open"),this.state.visible=!0}hide(){this.viewer.container.classList.remove("psv--has-navbar"),this.container.classList.remove("psv-navbar--open"),this.state.visible=!1}setButtons(n){this.children.slice().forEach(e=>e.destroy()),this.children.length=0,n.indexOf(po.id)!==-1&&n.indexOf(Da.id)===-1&&n.splice(n.indexOf(po.id),0,Da.id),n.forEach(e=>{typeof e=="object"?new BA(this,e):Jh[e]?new Jh[e](this):Ic[e]?Ic[e].forEach(t=>{new t(this)}):mn(`Unknown button ${e}`)}),new wc(this),this.children.forEach(e=>{e instanceof $n&&e.checkSupported()}),this.autoSize()}setCaption(n){this.children.some(e=>e instanceof po?(e.setCaption(n),!0):!1)}getButton(n,e=!0){const t=this.children.find(s=>s instanceof $n&&s.id===n);return!t&&e&&mn(`button "${n}" not found in the navbar`),t}focusButton(n){var e,t;this.isVisible()&&((t=((e=this.getButton(n,!1))==null?void 0:e.container)||this.container.firstElementChild)==null||t.focus())}autoSize(){var s;this.children.forEach(a=>{a instanceof $n&&a.autoSize()});const n=this.container.offsetWidth;let e=0;const t=[];this.children.forEach(a=>{a.isVisible()&&a instanceof $n&&(e+=a.width,a.collapsable&&t.push(a))}),e!==0&&(n<e&&t.length>0?(t.forEach(a=>a.collapse()),this.collapsed=t,this.getButton(wc.id).show(!1)):n>=e&&this.collapsed.length>0&&(this.collapsed.forEach(a=>a.uncollapse()),this.collapsed=[],this.getButton(wc.id).hide(!1)),(s=this.getButton(po.id,!1))==null||s.autoSize())}};kr.enabled=!1;var uo={enabled:!0,maxItems:10,ttl:600,items:{},purgeInterval:null,init(){kr.enabled&&(mn("ThreeJS cache should be disabled"),kr.enabled=!1),!this.purgeInterval&&this.enabled&&(this.purgeInterval=setInterval(()=>this.purge(),60*1e3))},add(n,e,t){this.enabled&&e&&(this.items[e]=this.items[e]??{files:{},lastAccess:null},this.items[e].files[n]=t,this.items[e].lastAccess=Date.now())},get(n,e){if(this.enabled&&e&&this.items[e])return this.items[e].lastAccess=Date.now(),this.items[e].files[n]},remove(n,e){this.enabled&&e&&this.items[e]&&(delete this.items[e].files[n],Object.keys(this.items[e].files).length===0&&delete this.items[e])},purge(){Object.entries(this.items).sort(([,n],[,e])=>e.lastAccess-n.lastAccess).forEach(([n,{lastAccess:e}],t)=>{t>0&&(Date.now()-e>=this.ttl*1e3||t>=this.maxItems)&&delete this.items[n]})}},qA=class extends Ss{constructor(n){super(n,{className:"psv-loader-container"}),this.loader=document.createElement("div"),this.loader.className="psv-loader",this.container.appendChild(this.loader),this.size=this.loader.offsetWidth,this.canvas=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.canvas.setAttribute("class","psv-loader-canvas"),this.canvas.setAttribute("viewBox",`0 0 ${this.size} ${this.size}`),this.loader.appendChild(this.canvas),this.textColor=Ni(this.loader,"color"),this.color=Ni(this.canvas,"color"),this.border=parseInt(Ni(this.loader,"--psv-loader-border"),10),this.thickness=parseInt(Ni(this.loader,"--psv-loader-tickness"),10);const e=this.size/2;this.canvas.innerHTML=`
            <circle cx="${e}" cy="${e}" r="${e}" fill="${this.color}"/>
            <path d="" fill="none" stroke="${this.textColor}" stroke-width="${this.thickness}" stroke-linecap="round"/>
        `,this.viewer.addEventListener(Bn.type,this),this.__updateContent(),this.hide()}destroy(){this.viewer.removeEventListener(Bn.type,this),super.destroy()}handleEvent(n){n instanceof Bn&&n.containsOptions("loadingImg","loadingTxt","lang")&&this.__updateContent()}setProgress(n){this.container.classList.remove("psv-loader--undefined");const e=bt.clamp(n,0,99.999)/100*Math.PI*2,t=this.size/2,s=t,a=this.thickness/2+this.border,l=(this.size-this.thickness)/2-this.border,u=Math.sin(e)*l+t,d=-Math.cos(e)*l+t,p=n>50?"1":"0";this.canvas.querySelector("path").setAttributeNS(null,"d",`M ${s} ${a} A ${l} ${l} 0 ${p} 1 ${u} ${d}`)}showUndefined(){this.show(),this.setProgress(25),this.container.classList.add("psv-loader--undefined")}__updateContent(){const n=this.loader.querySelector(".psv-loader-image, .psv-loader-text");n&&this.loader.removeChild(n);let e;if(this.viewer.config.loadingImg?(e=document.createElement("img"),e.className="psv-loader-image",e.src=this.viewer.config.loadingImg):this.viewer.config.loadingTxt!==null&&(e=document.createElement("div"),e.className="psv-loader-text",e.innerHTML=this.viewer.config.loadingTxt||this.viewer.config.lang.loading),e){const t=Math.round(Math.sqrt(2*Math.pow(this.size/2-this.thickness/2-this.border,2)));e.style.maxWidth=t+"px",e.style.maxHeight=t+"px",this.loader.appendChild(e)}}},$A=class extends Ss{constructor(n){super(n,{className:"psv-notification"}),this.state={visible:!1,contentId:null,timeout:null},this.content=document.createElement("div"),this.content.className="psv-notification-content",this.container.appendChild(this.content),this.content.addEventListener("click",()=>this.hide())}isVisible(n){return this.state.visible&&(!n||!this.state.contentId||this.state.contentId===n)}toggle(){throw new Tt("Notification cannot be toggled")}show(n){this.state.timeout&&(clearTimeout(this.state.timeout),this.state.timeout=null),typeof n=="string"&&(n={content:n}),this.state.contentId=n.id||null,this.content.innerHTML=n.content,this.container.classList.add("psv-notification--visible"),this.state.visible=!0,this.viewer.dispatchEvent(new wa(this.state.contentId)),n.timeout&&(this.state.timeout=setTimeout(()=>this.hide(this.state.contentId),n.timeout))}hide(n){if(this.isVisible(n)){const e=this.state.contentId;this.container.classList.remove("psv-notification--visible"),this.state.visible=!1,this.state.contentId=null,this.viewer.dispatchEvent(new ya(e))}}},ZA=class extends Ss{constructor(n){super(n,{className:`psv-overlay ${ka}`}),this.state={visible:!1,contentId:null,dismissible:!0},this.image=document.createElement("div"),this.image.className="psv-overlay-image",this.container.appendChild(this.image),this.title=document.createElement("div"),this.title.className="psv-overlay-title",this.container.appendChild(this.title),this.text=document.createElement("div"),this.text.className="psv-overlay-text",this.container.appendChild(this.text),this.container.addEventListener("click",this),this.viewer.addEventListener(Br.type,this),super.hide()}destroy(){this.viewer.removeEventListener(Br.type,this),super.destroy()}handleEvent(n){n.type==="click"?this.isVisible()&&this.state.dismissible&&(this.hide(),n.stopPropagation()):n instanceof Br&&this.isVisible()&&this.state.dismissible&&n.matches(un.Escape)&&(this.hide(),n.preventDefault())}isVisible(n){return this.state.visible&&(!n||!this.state.contentId||this.state.contentId===n)}toggle(){throw new Tt("Overlay cannot be toggled")}show(n){typeof n=="string"&&(n={title:n}),this.state.contentId=n.id||null,this.state.dismissible=n.dismissible!==!1,this.image.innerHTML=n.image||"",this.title.innerHTML=n.title||"",this.text.innerHTML=n.text||"",super.show(),this.viewer.dispatchEvent(new E0(this.state.contentId))}hide(n){if(this.isVisible(n)){const e=this.state.contentId;super.hide(),this.state.contentId=null,this.viewer.dispatchEvent(new B_(e))}}},KA=200,nh="psv-panel-content--no-interaction",QA=class extends Ss{constructor(n){super(n,{className:`psv-panel ${ka}`}),this.state={visible:!1,contentId:null,mouseX:0,mouseY:0,mousedown:!1,clickHandler:null,keyHandler:null,width:{}};const e=document.createElement("div");e.className="psv-panel-resizer",this.container.appendChild(e);const t=document.createElement("div");t.className="psv-panel-close-button",t.innerHTML=Ti.close,t.title=n.config.lang.close,this.container.appendChild(t),this.content=document.createElement("div"),this.content.className="psv-panel-content",this.container.appendChild(this.content),t.addEventListener("click",()=>this.hide()),e.addEventListener("mousedown",this),e.addEventListener("touchstart",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this),this.viewer.container.addEventListener("mousemove",this),this.viewer.container.addEventListener("touchmove",this),this.viewer.addEventListener(Br.type,this)}destroy(){this.viewer.removeEventListener(Br.type,this),this.viewer.container.removeEventListener("mousemove",this),this.viewer.container.removeEventListener("touchmove",this),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(n){switch(n.type){case"mousedown":this.__onMouseDown(n);break;case"touchstart":this.__onTouchStart(n);break;case"mousemove":this.__onMouseMove(n);break;case"touchmove":this.__onTouchMove(n);break;case"mouseup":this.__onMouseUp(n);break;case"touchend":this.__onTouchEnd(n);break;case Br.type:this.__onKeyPress(n);break}}isVisible(n){return this.state.visible&&(!n||!this.state.contentId||this.state.contentId===n)}toggle(){throw new Tt("Panel cannot be toggled")}show(n){typeof n=="string"&&(n={content:n});const e=this.isVisible(n.id);this.state.contentId=n.id||null,this.state.visible=!0,this.state.clickHandler&&(this.content.removeEventListener("click",this.state.clickHandler),this.content.removeEventListener("keydown",this.state.keyHandler),this.state.clickHandler=null,this.state.keyHandler=null),n.id&&this.state.width[n.id]?this.container.style.width=this.state.width[n.id]:n.width?this.container.style.width=n.width:this.container.style.width=null,this.content.innerHTML=n.content,this.content.scrollTop=0,this.container.classList.add("psv-panel--open"),Fc(this.content,"psv-panel-content--no-margin",n.noMargin===!0),n.clickHandler&&(this.state.clickHandler=t=>{n.clickHandler(Cc(t))},this.state.keyHandler=t=>{t.key===un.Enter&&n.clickHandler(Cc(t))},this.content.addEventListener("click",this.state.clickHandler),this.content.addEventListener("keydown",this.state.keyHandler),e||setTimeout(()=>{var t;(t=this.content.querySelector("a,button,[tabindex]"))==null||t.focus()},300)),this.viewer.dispatchEvent(new Hr(this.state.contentId))}hide(n){if(this.isVisible(n)){const e=this.state.contentId;this.state.visible=!1,this.state.contentId=null,this.content.innerHTML=null,this.container.classList.remove("psv-panel--open"),this.state.clickHandler&&(this.content.removeEventListener("click",this.state.clickHandler),this.content.removeEventListener("keydown",this.state.keyHandler),this.state.clickHandler=null,this.state.keyHandler=null),this.viewer.dispatchEvent(new zr(e))}}__onMouseDown(n){n.stopPropagation(),this.__startResize(n.clientX,n.clientY)}__onTouchStart(n){if(n.stopPropagation(),n.touches.length===1){const e=n.touches[0];this.__startResize(e.clientX,e.clientY)}}__onMouseUp(n){this.state.mousedown&&(n.stopPropagation(),this.state.mousedown=!1,this.content.classList.remove(nh))}__onTouchEnd(n){this.state.mousedown&&(n.stopPropagation(),n.touches.length===0&&(this.state.mousedown=!1,this.content.classList.remove(nh)))}__onMouseMove(n){this.state.mousedown&&(n.stopPropagation(),this.__resize(n.clientX,n.clientY))}__onTouchMove(n){if(this.state.mousedown){const e=n.touches[0];this.__resize(e.clientX,e.clientY)}}__onKeyPress(n){this.isVisible()&&n.matches(un.Escape)&&(this.hide(),n.preventDefault())}__startResize(n,e){this.state.mouseX=n,this.state.mouseY=e,this.state.mousedown=!0,this.content.classList.add(nh)}__resize(n,e){const t=n,s=e,a=Math.max(KA,this.container.offsetWidth-(t-this.state.mouseX))+"px";this.state.contentId&&(this.state.width[this.state.contentId]=a),this.container.style.width=a,this.state.mouseX=t,this.state.mouseY=s}},JA=class extends Ss{constructor(n,e){super(n,{className:"psv-tooltip"}),this.state={visible:!0,arrow:0,border:0,state:0,width:0,height:0,pos:"",config:null,data:null,hideTimeout:null},this.content=document.createElement("div"),this.content.className="psv-tooltip-content",this.container.appendChild(this.content),this.arrow=document.createElement("div"),this.arrow.className="psv-tooltip-arrow",this.container.appendChild(this.arrow),this.container.addEventListener("transitionend",this),this.container.addEventListener("touchdown",t=>t.stopPropagation()),this.container.addEventListener("mousedown",t=>t.stopPropagation()),this.container.style.top="-1000px",this.container.style.left="-1000px",this.show(e)}handleEvent(n){n.type==="transitionend"&&this.__onTransitionEnd(n)}destroy(){clearTimeout(this.state.hideTimeout),delete this.state.data,super.destroy()}toggle(){throw new Tt("Tooltip cannot be toggled")}show(n){if(this.state.state!==0)throw new Tt("Initialized tooltip cannot be re-initialized");n.className&&gf(this.container,n.className),n.style&&Object.assign(this.container.style,n.style),this.state.state=3,this.update(n.content,n),this.state.data=n.data,this.state.state=1,this.viewer.dispatchEvent(new A0(this,this.state.data)),this.__waitImages()}update(n,e){this.content.innerHTML=n;const t=this.container.getBoundingClientRect();this.state.width=t.right-t.left,this.state.height=t.bottom-t.top,this.state.arrow=parseInt(Ni(this.arrow,"border-top-width"),10),this.state.border=parseInt(Ni(this.container,"border-top-left-radius"),10),this.move(e??this.state.config),this.__waitImages()}move(n){var d;if(this.state.state!==1&&this.state.state!==3)throw new Tt("Uninitialized tooltip cannot be moved");n.box=n.box??((d=this.state.config)==null?void 0:d.box)??{width:0,height:0},this.state.config=n;const e=this.container,t=this.arrow,s={posClass:u_(n.position,{allowCenter:!1,cssOrder:!1})||["top","center"],width:this.state.width,height:this.state.height,top:0,left:0,arrowTop:0,arrowLeft:0};this.__computeTooltipPosition(s,n);let a=null,l=null;if(s.top<0?a="bottom":s.top+s.height>this.viewer.state.size.height&&(a="top"),s.left<0?l="right":s.left+s.width>this.viewer.state.size.width&&(l="left"),l||a){const p=Sf(s.posClass);a&&(s.posClass[p?0:1]=a),l&&(s.posClass[p?1:0]=l),this.__computeTooltipPosition(s,n)}e.style.top=s.top+"px",e.style.left=s.left+"px",t.style.top=s.arrowTop+"px",t.style.left=s.arrowLeft+"px";const u=s.posClass.join("-");u!==this.state.pos&&(e.classList.remove(`psv-tooltip--${this.state.pos}`),this.state.pos=u,e.classList.add(`psv-tooltip--${this.state.pos}`))}hide(){this.container.classList.remove("psv-tooltip--visible"),this.state.state=2,this.viewer.dispatchEvent(new X_(this.state.data));const n=parseFloat(Ni(this.container,"transition-duration"));this.state.hideTimeout=setTimeout(()=>{this.destroy()},n*2)}__onTransitionEnd(n){if(n.propertyName==="transform")switch(this.state.state){case 1:this.container.classList.add("psv-tooltip--visible"),this.state.state=3;break;case 2:this.state.state=0,this.destroy();break}}__computeTooltipPosition(n,e){const t=this.state.arrow,s=e.top,a=n.height,l=e.left,u=n.width,d=t+this.state.border,p=e.box.width/2+t*2,f=e.box.height/2+t*2;switch(n.posClass.join("-")){case"top-left":n.top=s-f-a,n.left=l+d-u,n.arrowTop=a,n.arrowLeft=u-d-t;break;case"top-center":n.top=s-f-a,n.left=l-u/2,n.arrowTop=a,n.arrowLeft=u/2-t;break;case"top-right":n.top=s-f-a,n.left=l-d,n.arrowTop=a,n.arrowLeft=t;break;case"bottom-left":n.top=s+f,n.left=l+d-u,n.arrowTop=-t*2,n.arrowLeft=u-d-t;break;case"bottom-center":n.top=s+f,n.left=l-u/2,n.arrowTop=-t*2,n.arrowLeft=u/2-t;break;case"bottom-right":n.top=s+f,n.left=l-d,n.arrowTop=-t*2,n.arrowLeft=t;break;case"left-top":n.top=s+d-a,n.left=l-p-u,n.arrowTop=a-d-t,n.arrowLeft=u;break;case"center-left":n.top=s-a/2,n.left=l-p-u,n.arrowTop=a/2-t,n.arrowLeft=u;break;case"left-bottom":n.top=s-d,n.left=l-p-u,n.arrowTop=t,n.arrowLeft=u;break;case"right-top":n.top=s+d-a,n.left=l+p,n.arrowTop=a-d-t,n.arrowLeft=-t*2;break;case"center-right":n.top=s-a/2,n.left=l+p,n.arrowTop=a/2-t,n.arrowLeft=-t*2;break;case"right-bottom":n.top=s-d,n.left=l+p,n.arrowTop=t,n.arrowLeft=-t*2;break}}__waitImages(){const n=this.content.querySelectorAll("img");if(n.length>0){const e=[];n.forEach(t=>{t.complete||e.push(new Promise(s=>{t.onload=s,t.onerror=s}))}),e.length&&Promise.all(e).then(()=>{if(this.state.state===1||this.state.state===3){const t=this.container.getBoundingClientRect();this.state.width=t.right-t.left,this.state.height=t.bottom-t.top,this.move(this.state.config)}})}}},eC=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 15 70 70"><path fill="currentColor" d="M50,16.2c-18.6,0-33.8,15.1-33.8,33.8S31.4,83.7,50,83.7S83.8,68.6,83.8,50S68.6,16.2,50,16.2z M50,80.2c-16.7,0-30.2-13.6-30.2-30.2S33.3,19.7,50,19.7S80.3,33.3,80.3,50S66.7,80.2,50,80.2z"/><rect fill="currentColor" x="48" y="31.7" width="4" height="28"/><rect fill="currentColor" x="48" y="63.2" width="4" height="5"/><!--Created by Shastry from the Noun Project--></svg>
`,Ba=class{constructor(n){this.viewer=n,this.config=n.config,this.state=n.state}destroy(){}},yi=new K,mc=new zi(0,0,0,"ZXY"),tC=class extends Ba{constructor(n){super(n)}fovToZoomLevel(n){const e=Math.round((n-this.config.minFov)/(this.config.maxFov-this.config.minFov)*100);return bt.clamp(e-2*(e-50),0,100)}zoomLevelToFov(n){return this.config.maxFov+n/100*(this.config.minFov-this.config.maxFov)}vFovToHFov(n){return bt.radToDeg(2*Math.atan(Math.tan(bt.degToRad(n)/2)*this.state.aspect))}hFovToVFov(n){return bt.radToDeg(2*Math.atan(Math.tan(bt.degToRad(n)/2)/this.state.aspect))}getAnimationProperties(n,e,t){const s=!dn(e),a=!dn(t),l={};let u=null;if(s){const d=this.viewer.getPosition(),p=$g(d.yaw,e.yaw);l.yaw={start:d.yaw,end:d.yaw+p},l.pitch={start:d.pitch,end:e.pitch},u=Yh(n,Zg(d,e))}if(a){const d=this.viewer.getZoomLevel(),p=Math.abs(t-d);l.zoom={start:d,end:t},u===null&&(u=Yh(n,Math.PI/4*p/100))}return u===null?typeof n=="number"?u=n:u=Wh:u=Math.max(Wh,u),{duration:u,properties:l}}getTransitionOptions(n){let e;const t=this.config.defaultTransition??Mo.defaultTransition;return n.transition===!1||n.transition===null?e=null:n.transition===!0?e={...t}:typeof n.transition=="object"?e={...t,...n.transition}:e=this.config.defaultTransition,e}textureCoordsToSphericalCoords(n){var t;if(!((t=this.state.textureData)!=null&&t.panoData))throw new Tt("Current adapter does not support texture coordinates or no texture has been loaded");const e=this.viewer.adapter.textureCoordsToSphericalCoords(n,this.state.textureData.panoData);return!mc.equals(this.viewer.renderer.panoramaPose)||!mc.equals(this.viewer.renderer.sphereCorrection)?(this.sphericalCoordsToVector3(e,yi),yi.applyEuler(this.viewer.renderer.panoramaPose),yi.applyEuler(this.viewer.renderer.sphereCorrection),this.vector3ToSphericalCoords(yi)):e}sphericalCoordsToTextureCoords(n){var e;if(!((e=this.state.textureData)!=null&&e.panoData))throw new Tt("Current adapter does not support texture coordinates or no texture has been loaded");return(!mc.equals(this.viewer.renderer.panoramaPose)||!mc.equals(this.viewer.renderer.sphereCorrection))&&(this.sphericalCoordsToVector3(n,yi),$h(yi,this.viewer.renderer.sphereCorrection),$h(yi,this.viewer.renderer.panoramaPose),n=this.vector3ToSphericalCoords(yi)),this.viewer.adapter.sphericalCoordsToTextureCoords(n,this.state.textureData.panoData)}sphericalCoordsToVector3(n,e,t=Es){return e||(e=new K),e.x=t*-Math.cos(n.pitch)*Math.sin(n.yaw),e.y=t*Math.sin(n.pitch),e.z=t*Math.cos(n.pitch)*Math.cos(n.yaw),e}vector3ToSphericalCoords(n){const e=Math.acos(n.y/Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)),t=Math.atan2(n.x,n.z);return{yaw:t<0?-t:Math.PI*2-t,pitch:Math.PI/2-e}}viewerCoordsToVector3(n){const e=this.viewer.renderer.getIntersections(n).filter(t=>t.object.userData[Xr]);return e.length?e[0].point:null}viewerCoordsToSphericalCoords(n){const e=this.viewerCoordsToVector3(n);return e?this.vector3ToSphericalCoords(e):null}vector3ToViewerCoords(n){const e=n.clone();return e.project(this.viewer.renderer.camera),{x:Math.round((e.x+1)/2*this.state.size.width),y:Math.round((1-e.y)/2*this.state.size.height)}}sphericalCoordsToViewerCoords(n){return this.sphericalCoordsToVector3(n,yi),this.vector3ToViewerCoords(yi)}isPointVisible(n){let e,t;if(n instanceof K)e=n,t=this.vector3ToViewerCoords(n);else if(Ef(n))e=this.sphericalCoordsToVector3(n,yi),t=this.vector3ToViewerCoords(e);else return!1;return e.dot(this.viewer.state.direction)>0&&t.x>=0&&t.x<=this.viewer.state.size.width&&t.y>=0&&t.y<=this.viewer.state.size.height}cleanPosition(n){if("yaw"in n||"pitch"in n){if(!("yaw"in n)||!("pitch"in n))throw new Tt("Position is missing 'yaw' or 'pitch'");return{yaw:Ii(n.yaw),pitch:Ii(n.pitch,!0)}}else return this.textureCoordsToSphericalCoords(n)}cleanSphereCorrection(n){return{pan:Ii((n==null?void 0:n.pan)||0),tilt:Ii((n==null?void 0:n.tilt)||0,!0),roll:Ii((n==null?void 0:n.roll)||0,!0,!1)}}cleanPanoramaPose(n){return{pan:bt.degToRad((n==null?void 0:n.poseHeading)||0),tilt:bt.degToRad((n==null?void 0:n.posePitch)||0),roll:bt.degToRad((n==null?void 0:n.poseRoll)||0)}}cleanPanoramaOptions(n,e){return e!=null&&e.isEquirectangular&&(dn(n.zoom)&&!dn(e.initialFov)&&(n={...n,zoom:this.fovToZoomLevel(this.hFovToVFov(e.initialFov))}),dn(n.position)&&!dn(e.initialHeading)&&!dn(e.initialPitch)&&(n={...n,position:{yaw:Ii(e.initialHeading),pitch:Ii(e.initialPitch,!0)}})),n}},nC=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M33.38 33.2a1.96 1.96 0 0 0 1.5-3.23 10.61 10.61 0 0 1 7.18-17.51c.7-.06 1.31-.49 1.61-1.12a13.02 13.02 0 0 1 11.74-7.43c7.14 0 12.96 5.8 12.96 12.9 0 3.07-1.1 6.05-3.1 8.38-.7.82-.61 2.05.21 2.76.83.7 2.07.6 2.78-.22a16.77 16.77 0 0 0 4.04-10.91C72.3 7.54 64.72 0 55.4 0a16.98 16.98 0 0 0-14.79 8.7 14.6 14.6 0 0 0-12.23 14.36c0 3.46 1.25 6.82 3.5 9.45.4.45.94.69 1.5.69m45.74 43.55a22.13 22.13 0 0 1-5.23 12.4c-4 4.55-9.53 6.86-16.42 6.86-12.6 0-20.1-10.8-20.17-10.91a1.82 1.82 0 0 0-.08-.1c-5.3-6.83-14.55-23.82-17.27-28.87-.05-.1 0-.21.02-.23a6.3 6.3 0 0 1 8.24 1.85l9.38 12.59a1.97 1.97 0 0 0 3.54-1.17V25.34a4 4 0 0 1 1.19-2.87 3.32 3.32 0 0 1 2.4-.95c1.88.05 3.4 1.82 3.4 3.94v24.32a1.96 1.96 0 0 0 3.93 0v-33.1a3.5 3.5 0 0 1 7 0v35.39a1.96 1.96 0 0 0 3.93 0v-.44c.05-2.05 1.6-3.7 3.49-3.7 1.93 0 3.5 1.7 3.5 3.82v5.63c0 .24.04.48.13.71l.1.26a1.97 1.97 0 0 0 3.76-.37c.33-1.78 1.77-3.07 3.43-3.07 1.9 0 3.45 1.67 3.5 3.74l-1.77 18.1zM77.39 51c-1.25 0-2.45.32-3.5.9v-.15c0-4.27-3.33-7.74-7.42-7.74-1.26 0-2.45.33-3.5.9V16.69a7.42 7.42 0 0 0-14.85 0v1.86a7 7 0 0 0-3.28-.94 7.21 7.21 0 0 0-5.26 2.07 7.92 7.92 0 0 0-2.38 5.67v37.9l-5.83-7.82a10.2 10.2 0 0 0-13.35-2.92 4.1 4.1 0 0 0-1.53 5.48C20 64.52 28.74 80.45 34.07 87.34c.72 1.04 9.02 12.59 23.4 12.59 7.96 0 14.66-2.84 19.38-8.2a26.06 26.06 0 0 0 6.18-14.6l1.78-18.2v-.2c0-4.26-3.32-7.73-7.42-7.73z"/><!--Created by AomAm from the Noun Project--></svg>
`,iC=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 17 79 79"><path fill="currentColor" d="M38.1 29.27c-.24 0-.44.2-.44.45v10.7a.45.45 0 00.9 0v-10.7c0-.25-.2-.45-.45-.45zm10.2 26.66a11.54 11.54 0 01-8.48-6.14.45.45 0 10-.8.41 12.45 12.45 0 009.22 6.62.45.45 0 00.07-.9zm24.55-13.08a23.04 23.04 0 00-22.56-23v7.07l-.01.05a2.83 2.83 0 012.39 2.78v14.03l.09-.02h8.84v-9.22a.45.45 0 11.9 0v9.22h10.35v-.9zm0 27.33V44.66H62.5c-.02 2.01-.52 4-1.47 5.76a.45.45 0 01-.61.18.45.45 0 01-.19-.61 11.54 11.54 0 001.36-5.33h-8.83l-.1-.01a2.83 2.83 0 01-2.83 2.84h-.04-.04a2.83 2.83 0 01-2.83-2.83v-14.9a2.82 2.82 0 012.47-2.8v-7.11a23.04 23.04 0 00-22.57 23v.91h14.72V29.88a8.2 8.2 0 015.02-7.57c.22-.1.5.01.59.24.1.23-.01.5-.24.6a7.3 7.3 0 00-4.47 6.73v13.88h3.9a.45.45 0 110 .9h-3.9v.15a7.32 7.32 0 0011.23 6.17.45.45 0 01.49.76 8.22 8.22 0 01-12.62-6.93v-.15H26.82v25.52a23.04 23.04 0 0023.01 23.01 23.04 23.04 0 0023.02-23.01zm1.8-27.33v27.33A24.85 24.85 0 0149.84 95a24.85 24.85 0 01-24.82-24.82V42.85a24.85 24.85 0 0124.82-24.82 24.85 24.85 0 0124.83 24.82zM57.98 29.88v9.36a.45.45 0 11-.9 0v-9.36a7.28 7.28 0 00-3.4-6.17.45.45 0 01.49-.76 8.18 8.18 0 013.8 6.93z"/><!-- Created by Icon Island from the Noun Project --></svg>
`,Wc=class tx{constructor(){this.$=tx.IDLE}is(...e){return e.some(t=>this.$&t)}set(e){this.$=e}add(e){this.$|=e}remove(e){this.$&=~e}};Wc.IDLE=0;Wc.CLICK=1;Wc.MOVING=2;var Jt=Wc,rC=class extends Ba{constructor(n){super(n),this.data={startMouseX:0,startMouseY:0,mouseX:0,mouseY:0,pinchDist:0,moveDelta:{yaw:0,pitch:0,zoom:0},accumulatorFactor:0,ctrlKeyDown:!1,dblclickData:null,dblclickTimeout:null,longtouchTimeout:null,twofingersTimeout:null,ctrlZoomTimeout:null},this.step=new Jt,this.keyHandler=new Hc,this.resizeObserver=new ResizeObserver(r_(()=>this.viewer.autoSize(),50)),this.moveThreshold=Hg*Ln.pixelRatio}init(){window.addEventListener("keydown",this,{passive:!1}),window.addEventListener("keyup",this),this.viewer.container.addEventListener("mousedown",this),window.addEventListener("mousemove",this,{passive:!1}),window.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchstart",this,{passive:!1}),window.addEventListener("touchmove",this,{passive:!1}),window.addEventListener("touchend",this,{passive:!1}),this.viewer.container.addEventListener("wheel",this,{passive:!1}),document.addEventListener("fullscreenchange",this),this.resizeObserver.observe(this.viewer.container),this.viewer.addEventListener(_a.type,this),this.viewer.addEventListener(Aa.type,this)}destroy(){window.removeEventListener("keydown",this),window.removeEventListener("keyup",this),this.viewer.container.removeEventListener("mousedown",this),window.removeEventListener("mousemove",this),window.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchstart",this),window.removeEventListener("touchmove",this),window.removeEventListener("touchend",this),this.viewer.container.removeEventListener("wheel",this),document.removeEventListener("fullscreenchange",this),this.resizeObserver.disconnect(),this.viewer.removeEventListener(_a.type,this),this.viewer.removeEventListener(Aa.type,this),clearTimeout(this.data.dblclickTimeout),clearTimeout(this.data.longtouchTimeout),clearTimeout(this.data.twofingersTimeout),clearTimeout(this.data.ctrlZoomTimeout),super.destroy()}handleEvent(n){switch(n.type){case"keydown":this.__onKeyDown(n);break;case"keyup":this.__onKeyUp();break;case"mousemove":this.__onMouseMove(n);break;case"mouseup":this.__onMouseUp(n);break;case"touchmove":this.__onTouchMove(n);break;case"touchend":this.__onTouchEnd(n);break;case"fullscreenchange":this.__onFullscreenChange();break;case _a.type:this.__applyMoveDelta();break;case Aa.type:this.__clearMoveDelta();break}if(!Jg(n,"."+ka))switch(n.type){case"mousedown":this.__onMouseDown(n);break;case"touchstart":this.__onTouchStart(n);break;case"wheel":this.__onMouseWheel(n);break}}__onKeyDown(n){if(this.config.mousewheelCtrlKey&&(this.data.ctrlKeyDown=n.key===un.Control,this.data.ctrlKeyDown&&(clearTimeout(this.data.ctrlZoomTimeout),this.viewer.overlay.hide(pn.CTRL_ZOOM))),!!this.viewer.dispatchEvent(new Br(n.key,n))&&!(!this.state.keyboardEnabled||!this.config.keyboardActions||this.keyHandler.pending)){for(const[e,t]of Object.entries(this.config.keyboardActions))if(_f(n,e)){if(typeof t=="function")t(this.viewer,n);else{switch(t!=="ZOOM_IN"&&t!=="ZOOM_OUT"&&this.viewer.stopAll(),t){case"ROTATE_UP":this.viewer.dynamics.position.roll({pitch:!1});break;case"ROTATE_DOWN":this.viewer.dynamics.position.roll({pitch:!0});break;case"ROTATE_RIGHT":this.viewer.dynamics.position.roll({yaw:!1});break;case"ROTATE_LEFT":this.viewer.dynamics.position.roll({yaw:!0});break;case"ZOOM_IN":this.viewer.dynamics.zoom.roll(!1);break;case"ZOOM_OUT":this.viewer.dynamics.zoom.roll(!0);break}this.keyHandler.down(t)}n.preventDefault();return}}}__onKeyUp(){this.data.ctrlKeyDown=!1,this.state.keyboardEnabled&&this.keyHandler.up(n=>{n==="ZOOM_IN"||n==="ZOOM_OUT"?this.viewer.dynamics.zoom.stop():(this.viewer.dynamics.position.stop(),this.viewer.resetIdleTimer())})}__onMouseDown(n){this.step.add(Jt.CLICK),this.data.startMouseX=n.clientX,this.data.startMouseY=n.clientY,this.config.mousemove&&n.preventDefault()}__onMouseUp(n){this.step.is(Jt.CLICK,Jt.MOVING)&&this.__stopMove(n.clientX,n.clientY,n,n.button===2)}__onMouseMove(n){this.config.mousemove&&this.step.is(Jt.CLICK,Jt.MOVING)&&(n.preventDefault(),this.__doMove(n.clientX,n.clientY)),this.__handleObjectsEvents(n)}__onTouchStart(n){n.touches.length===1?(this.step.add(Jt.CLICK),this.data.startMouseX=n.touches[0].clientX,this.data.startMouseY=n.touches[0].clientY,this.data.longtouchTimeout||(this.data.longtouchTimeout=setTimeout(()=>{const e=n.touches[0];this.__stopMove(e.clientX,e.clientY,n,!0),this.data.longtouchTimeout=null},Gg))):n.touches.length===2&&(this.step.set(Jt.IDLE),this.__cancelLongTouch(),this.config.mousemove&&(this.__cancelTwoFingersOverlay(),this.__startMoveZoom(n),n.preventDefault()))}__onTouchEnd(n){if(this.__cancelLongTouch(),this.step.is(Jt.CLICK,Jt.MOVING)){if(n.preventDefault(),this.__cancelTwoFingersOverlay(),n.touches.length===1)this.__stopMove(this.data.mouseX,this.data.mouseY);else if(n.touches.length===0){const e=n.changedTouches[0];this.__stopMove(e.clientX,e.clientY,n)}}}__onTouchMove(n){if(this.__cancelLongTouch(),!!this.config.mousemove)if(n.touches.length===1){if(this.config.touchmoveTwoFingers)this.step.is(Jt.CLICK)&&!this.data.twofingersTimeout&&(this.data.twofingersTimeout=setTimeout(()=>{this.viewer.overlay.show({id:pn.TWO_FINGERS,image:nC,title:this.config.lang.twoFingers})},Wg));else if(this.step.is(Jt.CLICK,Jt.MOVING)){n.preventDefault();const e=n.touches[0];this.__doMove(e.clientX,e.clientY)}}else this.__doMoveZoom(n),this.__cancelTwoFingersOverlay()}__cancelLongTouch(){this.data.longtouchTimeout&&(clearTimeout(this.data.longtouchTimeout),this.data.longtouchTimeout=null)}__cancelTwoFingersOverlay(){this.config.touchmoveTwoFingers&&(this.data.twofingersTimeout&&(clearTimeout(this.data.twofingersTimeout),this.data.twofingersTimeout=null),this.viewer.overlay.hide(pn.TWO_FINGERS))}__onMouseWheel(n){if(!this.config.mousewheel||!n.deltaY)return;if(this.config.mousewheelCtrlKey&&!this.data.ctrlKeyDown){this.viewer.overlay.show({id:pn.CTRL_ZOOM,image:iC,title:this.config.lang.ctrlZoom}),clearTimeout(this.data.ctrlZoomTimeout),this.data.ctrlZoomTimeout=setTimeout(()=>this.viewer.overlay.hide(pn.CTRL_ZOOM),Xg);return}n.preventDefault(),n.stopPropagation();const e=n.deltaY/Math.abs(n.deltaY)*5*this.config.zoomSpeed;e!==0&&this.viewer.dynamics.zoom.step(-e,5)}__onFullscreenChange(){const n=this.viewer.isFullscreenEnabled();this.config.keyboard==="fullscreen"&&(n?this.viewer.startKeyboardControl():this.viewer.stopKeyboardControl()),this.viewer.dispatchEvent(new xa(n))}__resetMove(){this.step.set(Jt.IDLE),this.data.mouseX=0,this.data.mouseY=0,this.data.startMouseX=0,this.data.startMouseY=0}__startMoveZoom(n){this.viewer.stopAll(),this.__resetMove();const e=Xh(n);this.step.set(Jt.MOVING),this.data.accumulatorFactor=this.config.moveInertia,{distance:this.data.pinchDist,center:{x:this.data.mouseX,y:this.data.mouseY}}=e}__stopMove(n,e,t,s=!1){this.step.is(Jt.CLICK)&&!this.__moveThresholdReached(n,e)&&this.__doClick(n,e,t,s),this.config.moveInertia&&(this.data.accumulatorFactor=Math.pow(this.config.moveInertia,.5)),this.__resetMove(),this.viewer.resetIdleTimer()}__doClick(n,e,t,s=!1){const a=this.viewer.container.getBoundingClientRect(),l=n-a.left,u=e-a.top,d=this.viewer.renderer.getIntersections({x:l,y:u}),p=d.find(f=>f.object.userData[Xr]);if(p){const f=this.viewer.dataHelper.vector3ToSphericalCoords(p.point),v={rightclick:s,originalEvent:t,target:Cc(t),clientX:n,clientY:e,viewerX:l,viewerY:u,yaw:f.yaw,pitch:f.pitch,objects:d.map(g=>g.object).filter(g=>!g.userData[Xr])};try{const g=this.viewer.dataHelper.sphericalCoordsToTextureCoords(v);Object.assign(v,g)}catch{}this.data.dblclickTimeout?(Math.abs(this.data.dblclickData.clientX-v.clientX)<this.moveThreshold&&Math.abs(this.data.dblclickData.clientY-v.clientY)<this.moveThreshold&&this.viewer.dispatchEvent(new D_(this.data.dblclickData)),clearTimeout(this.data.dblclickTimeout),this.data.dblclickTimeout=null,this.data.dblclickData=null):(this.viewer.dispatchEvent(new R_(v)),this.data.dblclickData=kc(v),this.data.dblclickTimeout=setTimeout(()=>{this.data.dblclickTimeout=null,this.data.dblclickData=null},Vg))}}__handleObjectsEvents(n){if(!o_(this.state.objectsObservers)&&n.composedPath().includes(this.viewer.container)){const e=e_(this.viewer.container),t={x:n.clientX-e.x,y:n.clientY-e.y},s=this.viewer.renderer.getIntersections(t),a=(l,u,d)=>{this.viewer.dispatchEvent(new d(n,l,t,u))};for(const[l,u]of Object.entries(this.state.objectsObservers)){const d=s.find(p=>p.object.userData[l]);d?(u&&d.object!==u&&(a(u,l,Zh),this.state.objectsObservers[l]=null),u?a(d.object,l,B0):(this.state.objectsObservers[l]=d.object,a(d.object,l,N0))):u&&(a(u,l,Zh),this.state.objectsObservers[l]=null)}}}__doMove(n,e){if(this.step.is(Jt.CLICK)&&this.__moveThresholdReached(n,e))this.viewer.stopAll(),this.__resetMove(),this.step.set(Jt.MOVING),this.data.mouseX=n,this.data.mouseY=e,this.data.accumulatorFactor=this.config.moveInertia;else if(this.step.is(Jt.MOVING)){const t=(n-this.data.mouseX)*Math.cos(this.state.roll)-(e-this.data.mouseY)*Math.sin(this.state.roll),s=(e-this.data.mouseY)*Math.cos(this.state.roll)+(n-this.data.mouseX)*Math.sin(this.state.roll),a={yaw:this.config.moveSpeed*(t/this.state.size.width)*bt.degToRad(this.state.hFov),pitch:this.config.moveSpeed*(s/this.state.size.height)*bt.degToRad(this.state.vFov)};this.data.moveDelta.yaw+=a.yaw,this.data.moveDelta.pitch+=a.pitch,this.data.mouseX=n,this.data.mouseY=e}}__moveThresholdReached(n,e){return Math.abs(n-this.data.startMouseX)>=this.moveThreshold||Math.abs(e-this.data.startMouseY)>=this.moveThreshold}__doMoveZoom(n){if(this.step.is(Jt.MOVING)){n.preventDefault();const e=Xh(n);this.__doMove(e.center.x,e.center.y),this.data.moveDelta.zoom+=this.config.zoomSpeed*((e.distance-this.data.pinchDist)/Ln.pixelRatio),this.data.pinchDist=e.distance}}__applyMoveDelta(){if(Math.abs(this.data.moveDelta.yaw)>0||Math.abs(this.data.moveDelta.pitch)>0){const e=this.viewer.getPosition();this.viewer.rotate({yaw:e.yaw-this.data.moveDelta.yaw*(1-this.config.moveInertia),pitch:e.pitch+this.data.moveDelta.pitch*(1-this.config.moveInertia)}),this.data.moveDelta.yaw*=this.data.accumulatorFactor,this.data.moveDelta.pitch*=this.data.accumulatorFactor,Math.abs(this.data.moveDelta.yaw)<=.001&&(this.data.moveDelta.yaw=0),Math.abs(this.data.moveDelta.pitch)<=.001&&(this.data.moveDelta.pitch=0)}if(Math.abs(this.data.moveDelta.zoom)>0){const e=this.viewer.getZoomLevel();this.viewer.zoom(e+this.data.moveDelta.zoom*(1-this.config.moveInertia)),this.data.moveDelta.zoom*=this.config.moveInertia,Math.abs(this.data.moveDelta.zoom)<=.001&&(this.data.moveDelta.zoom=0)}}__clearMoveDelta(){this.data.moveDelta.yaw=0,this.data.moveDelta.pitch=0,this.data.moveDelta.zoom=0}};yt.enabled=!1;var vc=new Pt,ug=new Zt,dg=new Co,sC=class extends Ba{constructor(n){super(n),this.frustumNeedsUpdate=!0,this.renderer=new pA(this.config.rendererParameters),this.renderer.setPixelRatio(Ln.pixelRatio),this.renderer.outputColorSpace=ys,this.renderer.toneMapping=pg,this.renderer.domElement.className="psv-canvas",this.renderer.domElement.style.background=this.config.canvasBackground,this.scene=new Pv,this.camera=new ai(50,16/9,.1,2*Es),this.camera.matrixAutoUpdate=!1;const e=new li(new Fa(Es).scale(-1,1,1),new Na({opacity:0,transparent:!0,depthTest:!1,depthWrite:!1}));e.userData={[Xr]:!0},this.scene.add(e),this.raycaster=new LS,this.frustum=new ff,this.container=document.createElement("div"),this.container.className="psv-canvas-container",this.container.appendChild(this.renderer.domElement),this.viewer.container.appendChild(this.container),this.container.addEventListener("contextmenu",t=>t.preventDefault()),this.viewer.addEventListener(Ta.type,this),this.viewer.addEventListener(or.type,this),this.viewer.addEventListener(Ea.type,this),this.viewer.addEventListener(Sa.type,this),this.viewer.addEventListener(Bn.type,this),this.hide()}get panoramaPose(){return this.mesh.rotation}get sphereCorrection(){return this.meshContainer.rotation}init(){this.show(),this.renderer.setAnimationLoop(n=>this.__renderLoop(n))}destroy(){this.renderer.setAnimationLoop(null),this.cleanScene(this.scene),this.renderer.dispose(),this.viewer.container.removeChild(this.container),this.viewer.removeEventListener(Ta.type,this),this.viewer.removeEventListener(or.type,this),this.viewer.removeEventListener(Ea.type,this),this.viewer.removeEventListener(Sa.type,this),this.viewer.removeEventListener(Bn.type,this),super.destroy()}handleEvent(n){switch(n.type){case Ta.type:this.__onSizeUpdated();break;case or.type:this.__onZoomUpdated();break;case Ea.type:this.__onPositionUpdated();break;case Sa.type:this.__onPositionUpdated();break;case Bn.type:n.containsOptions("fisheye")&&this.__onPositionUpdated(),n.containsOptions("canvasBackground")&&(this.renderer.domElement.style.background=this.config.canvasBackground);break}}hide(){this.container.style.opacity="0"}show(){this.container.style.opacity="1"}setCustomRenderer(n){n?this.customRenderer=n(this.renderer):this.customRenderer=null,this.viewer.needsUpdate()}__onSizeUpdated(){this.renderer.setSize(this.state.size.width,this.state.size.height),this.camera.aspect=this.state.aspect,this.camera.updateProjectionMatrix(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__onZoomUpdated(){this.camera.fov=this.state.vFov,this.camera.updateProjectionMatrix(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__onPositionUpdated(){this.camera.position.set(0,0,0),this.camera.lookAt(this.state.direction),this.config.fisheye&&this.camera.position.copy(this.state.direction).multiplyScalar(this.config.fisheye/2).negate(),this.camera.rotateZ(-this.state.roll),this.camera.updateMatrix(),this.camera.updateMatrixWorld(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__renderLoop(n){const e=this.timestamp?n-this.timestamp:0;this.timestamp=n,this.viewer.dispatchEvent(new _a(n,e)),this.viewer.dynamics.update(e),(this.state.needsUpdate||this.state.continuousUpdateCount>0)&&(this.state.needsUpdate=!1,(this.customRenderer||this.renderer).render(this.scene,this.camera),this.viewer.dispatchEvent(new v0))}setTexture(n){this.meshContainer||(this.meshContainer=new ho,this.scene.add(this.meshContainer)),this.state.textureData&&this.viewer.adapter.disposeTexture(this.state.textureData),this.mesh&&(this.meshContainer.remove(this.mesh),this.viewer.adapter.disposeMesh(this.mesh)),this.mesh=this.viewer.adapter.createMesh(n.panoData),this.viewer.adapter.setTexture(this.mesh,n,!1),this.meshContainer.add(this.mesh),this.state.textureData=n,this.viewer.needsUpdate()}setPanoramaPose(n,e=this.mesh){const t=this.viewer.dataHelper.cleanPanoramaPose(n);e.rotation.set(-t.tilt,t.pan,t.roll,"YXZ")}setSphereCorrection(n,e=this.meshContainer){const t=this.viewer.dataHelper.cleanSphereCorrection(n);e.rotation.set(t.tilt,t.pan,t.roll,"YXZ")}transition(n,e,t){const s=t.effect==="fade"||t.rotation,a=!dn(e.position),l=!dn(e.zoom),u=new wf(a?this.viewer.dataHelper.cleanPosition(e.position):void 0,e.zoom);this.viewer.dispatchEvent(u);const d=new ho,p=this.viewer.adapter.createMesh(n.panoData);if(this.viewer.adapter.setTexture(p,n,!0),this.viewer.adapter.setTextureOpacity(p,0),this.setPanoramaPose(n.panoData,p),this.setSphereCorrection(e.sphereCorrection,d),a&&!t.rotation){const x=this.viewer.getPosition(),y=new K(0,1,0);d.rotateOnWorldAxis(y,u.position.yaw-x.yaw);const T=new K(0,1,0).cross(this.camera.getWorldDirection(new K)).normalize();d.rotateOnWorldAxis(T,u.position.pitch-x.pitch)}d.add(p),this.scene.add(d),this.renderer.setRenderTarget(new Gr),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null);const{duration:f,properties:v}=this.viewer.dataHelper.getAnimationProperties(t.speed,t.rotation?u.position:null,s?u.zoomLevel:null),g=new Lc({properties:{...v,opacity:{start:0,end:1}},duration:f,easing:"inOutCubic",onTick:x=>{switch(t.effect){case"fade":this.viewer.adapter.setTextureOpacity(p,x.opacity);break;case"black":case"white":x.opacity<.5?this.renderer.toneMappingExposure=t.effect==="black"?bt.mapLinear(x.opacity,0,.5,1,0):bt.mapLinear(x.opacity,0,.5,1,5):(this.renderer.toneMappingExposure=t.effect==="black"?bt.mapLinear(x.opacity,.5,1,0,1):bt.mapLinear(x.opacity,.5,1,5,1),this.mesh.visible=!1,this.viewer.adapter.setTextureOpacity(p,1),l&&!s&&this.viewer.dynamics.zoom.setValue(u.zoomLevel));break}a&&t.rotation&&this.viewer.dynamics.position.setValue({yaw:x.yaw,pitch:x.pitch}),l&&s&&this.viewer.dynamics.zoom.setValue(x.zoom),this.viewer.needsUpdate()}});return g.then(x=>{d.remove(p),this.scene.remove(d),x?(this.viewer.adapter.disposeTexture(this.state.textureData),this.meshContainer.remove(this.mesh),this.viewer.adapter.disposeMesh(this.mesh),this.mesh=p,this.meshContainer.add(p),this.state.textureData=n,this.setPanoramaPose(n.panoData),this.setSphereCorrection(e.sphereCorrection),a&&!t.rotation&&this.viewer.rotate(e.position)):(this.viewer.adapter.disposeTexture(n),this.viewer.adapter.disposeMesh(p))}),g}getIntersections(n){var t;vc.x=2*n.x/this.state.size.width-1,vc.y=-2*n.y/this.state.size.height+1,this.raycaster.setFromCamera(vc,this.camera);const e=this.raycaster.intersectObjects(this.scene.children,!0).filter(s=>s.object.visible).filter(s=>s.object.isMesh&&!!s.object.userData);return(t=this.customRenderer)!=null&&t.getIntersections&&e.push(...this.customRenderer.getIntersections(this.raycaster,vc)),e}isObjectVisible(n){if(!n)return!1;if(this.frustumNeedsUpdate&&(ug.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(ug),this.frustumNeedsUpdate=!1),n.isVector3)return this.frustum.containsPoint(n);if(n.isMesh&&n.geometry){const e=n;return e.geometry.boundingBox||e.geometry.computeBoundingBox(),dg.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),this.frustum.intersectsBox(dg)}else return n.isObject3D?this.frustum.intersectsObject(n):!1}addObject(n){this.scene.add(n)}removeObject(n){this.scene.remove(n)}cleanScene(n){const e=t=>{var s;(s=t.map)==null||s.dispose(),t.uniforms&&Object.values(t.uniforms).forEach(a=>{var l,u;(u=(l=a.value)==null?void 0:l.dispose)==null||u.call(l)}),t.dispose()};n.traverse(t=>{var s,a;(s=t.geometry)==null||s.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(l=>{e(l)}):e(t.material)),t instanceof Pv||(a=t.dispose)==null||a.call(t),t!==n&&this.cleanScene(t)})}},oC=class extends RS{constructor(){super(...arguments),this._abortController=new AbortController}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}load(n,e,t,s){const a=this._abortController.signal,l=super.load(n,p=>{d(),e(p)},t,p=>{if(d(),a.aborted){const f=new Error;f.name="AbortError",f.message="The operation was aborted.",s(f)}else s(p)});function u(){l.src=""}function d(){a.removeEventListener("abort",u,!1)}return a.addEventListener("abort",u,!1),l}},aC=class extends Ba{constructor(n){super(n),this.fileLoader=new CS,this.fileLoader.setResponseType("blob"),this.imageLoader=new oC}destroy(){this.abortLoading(),super.destroy()}abortLoading(){var n,e;(e=(n=this.fileLoader).abort)==null||e.call(n),this.imageLoader.abort()}loadFile(n,e,t){const s=uo.get(n,t);if(s){if(s instanceof Blob)return e==null||e(100),Promise.resolve(s);uo.remove(n,t)}this.config.requestHeaders&&this.fileLoader.setRequestHeader(this.config.requestHeaders(n)),this.fileLoader.setWithCredentials(this.config.withCredentials(n));let a=0;return e==null||e(a),this.fileLoader.loadAsync(n,l=>{if(l.lengthComputable){const u=l.loaded/l.total*100;u>a&&(a=u,e==null||e(a))}}).then(l=>(a=100,e==null||e(a),uo.add(n,t,l),l))}loadImage(n,e,t){const s=uo.get(n,t);return s?(e==null||e(100),s instanceof Blob?this.blobToImage(s):Promise.resolve(s)):!e&&!this.config.requestHeaders?(this.imageLoader.setWithCredentials(this.config.withCredentials(n)),this.imageLoader.loadAsync(n).then(a=>(uo.add(n,t,a),a))):this.loadFile(n,e,t).then(a=>this.blobToImage(a))}blobToImage(n){return new Promise((e,t)=>{const s=document.createElement("img");s.onload=()=>{URL.revokeObjectURL(s.src),e(s)},s.onerror=t,s.src=URL.createObjectURL(n)})}preloadPanorama(n){return this.viewer.adapter.supportsPreload(n)?this.viewer.adapter.loadTexture(n,!1):Promise.reject(new Tt("Current adapter does not support preload"))}dispatchProgress(n){this.viewer.loader.setProgress(n),this.viewer.dispatchEvent(new Z_(Math.round(n)))}},lC=class extends Ba{constructor(n){super(n),this.zoom=new pa(e=>{this.viewer.state.vFov=this.viewer.dataHelper.zoomLevelToFov(e),this.viewer.state.hFov=this.viewer.dataHelper.vFovToHFov(this.viewer.state.vFov),this.viewer.dispatchEvent(new or(e))},{defaultValue:this.viewer.config.defaultZoomLvl,min:0,max:100,wrap:!1}),this.position=new m_(e=>{this.viewer.dataHelper.sphericalCoordsToVector3(e,this.viewer.state.direction),this.viewer.dispatchEvent(new Ea(e))},{yaw:new pa(null,{defaultValue:this.config.defaultYaw,min:0,max:2*Math.PI,wrap:!0}),pitch:new pa(null,{defaultValue:this.config.defaultPitch,min:-Math.PI/2,max:Math.PI/2,wrap:!1})}),this.roll=new pa(e=>{this.viewer.state.roll=e,this.viewer.dispatchEvent(new Sa(e))},{defaultValue:0,min:-Math.PI,max:Math.PI,wrap:!1}),this.updateSpeeds()}updateSpeeds(){this.zoom.setSpeed(this.config.zoomSpeed*50),this.position.setSpeed(bt.degToRad(this.config.moveSpeed*50)),this.roll.setSpeed(bt.degToRad(this.config.moveSpeed*50))}update(n){this.zoom.update(n),this.position.update(n),this.roll.update(n)}},cC=class{constructor(){this.ready=!1,this.needsUpdate=!1,this.continuousUpdateCount=0,this.keyboardEnabled=!1,this.direction=new K(0,0,Es),this.roll=0,this.vFov=60,this.hFov=60,this.aspect=1,this.animation=null,this.transitionAnimation=null,this.loadingPromise=null,this.idleTime=-1,this.objectsObservers={},this.size={width:0,height:0}}},uC=class extends __{constructor(n){var e,t,s;if(super(),this.plugins={},this.children=[],this.parent=Kg(n.container),!this.parent)throw new Tt('"container" element not found.');this.parent[Xr]=this,this.container=document.createElement("div"),this.container.classList.add("psv-container"),this.parent.appendChild(this.container),f_(this.parent),h_(this.container,"core"),this.state=new cC,this.config=XA(n),this.__setSize(this.config.size),this.overlay=new ZA(this);try{Ln.load()}catch(a){console.error(a),this.showError(this.config.lang.webglError);return}uo.init(),this.adapter=new this.config.adapter[0](this,this.config.adapter[1]),this.renderer=new sC(this),this.textureLoader=new aC(this),this.eventsHandler=new rC(this),this.dataHelper=new tC(this),this.dynamics=new lC(this),(t=(e=this.adapter).init)==null||t.call(e),this.loader=new qA(this),this.navbar=new YA(this),this.panel=new QA(this),this.notification=new $A(this),this.autoSize(),this.setCursor(null),yf(Ln.isTouchEnabled,a=>{Fc(this.container,"psv--is-touch",a)}),this.config.plugins.forEach(([a,l])=>{this.plugins[a.id]=new a(this,l)});for(const a of Object.values(this.plugins))(s=a.init)==null||s.call(a);this.config.navbar&&this.navbar.setButtons(this.config.navbar),this.state.loadingPromise||(this.config.panorama?this.setPanorama(this.config.panorama,{sphereCorrection:this.config.sphereCorrection,panoData:this.config.panoData}):this.loader.show())}destroy(){var n,e,t,s,a,l;this.stopAll(),this.stopKeyboardControl(),this.exitFullscreen();for(const[u,d]of Object.entries(this.plugins))d.destroy(),delete this.plugins[u];this.children.slice().forEach(u=>u.destroy()),this.children.length=0,(n=this.eventsHandler)==null||n.destroy(),(e=this.renderer)==null||e.destroy(),(t=this.textureLoader)==null||t.destroy(),(s=this.dataHelper)==null||s.destroy(),(a=this.adapter)==null||a.destroy(),(l=this.dynamics)==null||l.destroy(),this.parent.removeChild(this.container),delete this.parent[Xr]}init(){this.eventsHandler.init(),this.renderer.init(),this.config.navbar&&this.navbar.show(),this.config.keyboard==="always"&&this.startKeyboardControl(),this.resetIdleTimer(),this.state.ready=!0,this.dispatchEvent(new Ma)}resetIdleTimer(){this.state.idleTime=performance.now()}disableIdleTimer(){this.state.idleTime=-1}getPlugin(n){if(typeof n=="string")return this.plugins[n];{const e=Kh(n);return e?this.plugins[e.id]:null}}getPosition(){return this.dataHelper.cleanPosition(this.dynamics.position.current)}getZoomLevel(){return this.dynamics.zoom.current}getSize(){return{...this.state.size}}isFullscreenEnabled(){return t_(this.parent,Ln.isIphone)}needsUpdate(){this.state.needsUpdate=!0}needsContinuousUpdate(n){n?this.state.continuousUpdateCount++:this.state.continuousUpdateCount>0&&this.state.continuousUpdateCount--}autoSize(){(this.container.clientWidth!==this.state.size.width||this.container.clientHeight!==this.state.size.height)&&(this.state.size.width=Math.round(this.container.clientWidth),this.state.size.height=Math.round(this.container.clientHeight),this.state.aspect=this.state.size.width/this.state.size.height,this.state.hFov=this.dataHelper.vFovToHFov(this.state.vFov),this.dispatchEvent(new Ta(this.getSize())),this.navbar.autoSize())}setPanorama(n,e={}){var l;this.textureLoader.abortLoading(),(l=this.state.transitionAnimation)==null||l.cancel();const t=this.dataHelper.getTransitionOptions(e);e.showLoader===void 0&&(e.showLoader=!0),e.caption===void 0&&(e.caption=this.config.caption),e.description===void 0&&(e.description=this.config.description),!e.panoData&&typeof this.config.panoData=="function"&&(e.panoData=this.config.panoData),this.hideError(),this.resetIdleTimer(),this.config.panorama=n,this.config.caption=e.caption,this.config.description=e.description,this.config.sphereCorrection=e.sphereCorrection,(typeof this.config.panoData!="function"||typeof e.panoData=="function")&&(this.config.panoData=e.panoData);const s=u=>{if(c_(u))return!1;if(this.loader.hide(),this.state.loadingPromise=null,u)throw this.navbar.setCaption(null),this.showError(this.config.lang.loadError),console.error(u),this.dispatchEvent(new r0(n,u)),u;return this.navbar.setCaption(this.config.caption),!0};this.navbar.setCaption(`<em>${this.config.lang.loading}</em>`),(e.showLoader||!this.state.ready)&&this.loader.show(),this.dispatchEvent(new J_(n));const a=this.adapter.loadTexture(this.config.panorama,!0,e.panoData).then(u=>{if(u.panorama!==this.config.panorama)throw this.adapter.disposeTexture(u),jh();const d=this.dataHelper.cleanPanoramaOptions(e,u.panoData);return(!dn(d.zoom)||!dn(d.position))&&this.stopAll(),{textureData:u,cleanOptions:d}});return!t||!this.state.ready||!this.adapter.supportsTransition(this.config.panorama)?this.state.loadingPromise=a.then(({textureData:u,cleanOptions:d})=>{this.renderer.show(),this.renderer.setTexture(u),this.renderer.setPanoramaPose(u.panoData),this.renderer.setSphereCorrection(e.sphereCorrection),this.state.ready||this.init(),this.dispatchEvent(new _o(u)),dn(d.zoom)||this.zoom(d.zoom),dn(d.position)||this.rotate(d.position)}).then(()=>s(),u=>s(u)):this.state.loadingPromise=a.then(({textureData:u,cleanOptions:d})=>(this.loader.hide(),this.dispatchEvent(new _o(u)),this.state.transitionAnimation=this.renderer.transition(u,d,t),this.state.transitionAnimation)).then(u=>{if(this.state.transitionAnimation=null,this.dispatchEvent(new a0(u)),!u)throw jh()}).then(()=>s(),u=>s(u)),this.state.loadingPromise}setOptions(n){const e={...this.config,...n};for(let[t,s]of Object.entries(n)){if(!(t in Mo)){mn(`Unknown option ${t}`);continue}if(t in cg){mn(cg[t]);continue}switch(t in Qh&&(s=Qh[t](s,{rawConfig:e,defValue:Mo[t]})),this.config[t]=s,t){case"mousemove":this.state.cursorOverride||this.setCursor(null);break;case"caption":this.navbar.setCaption(this.config.caption);break;case"size":this.resize(this.config.size);break;case"sphereCorrection":this.renderer.setSphereCorrection(this.config.sphereCorrection);break;case"navbar":case"lang":this.navbar.setButtons(this.config.navbar);break;case"moveSpeed":case"zoomSpeed":this.dynamics.updateSpeeds();break;case"minFov":case"maxFov":this.dynamics.zoom.setValue(this.dataHelper.fovToZoomLevel(this.state.vFov)),this.dispatchEvent(new or(this.getZoomLevel()));break;case"keyboard":this.config.keyboard==="always"?this.startKeyboardControl():this.stopKeyboardControl();break}}this.needsUpdate(),this.dispatchEvent(new Bn(Object.keys(n)))}setOption(n,e){this.setOptions({[n]:e})}showError(n){this.overlay.show({id:pn.ERROR,image:eC,title:n,dismissible:!1})}hideError(){this.overlay.hide(pn.ERROR)}rotate(n){const e=new T_(this.dataHelper.cleanPosition(n));this.dispatchEvent(e),!e.defaultPrevented&&this.dynamics.position.setValue(e.position)}zoom(n){this.dynamics.zoom.setValue(n)}zoomIn(n=1){this.dynamics.zoom.step(n)}zoomOut(n=1){this.dynamics.zoom.step(-n)}animate(n){const e=Ef(n),t=!dn(n.zoom),s=new wf(e?this.dataHelper.cleanPosition(n):void 0,n.zoom);if(this.dispatchEvent(s),s.defaultPrevented)return;this.stopAll();const{duration:a,properties:l}=this.dataHelper.getAnimationProperties(n.speed,s.position,s.zoomLevel);return a?(this.state.animation=new Lc({properties:l,duration:a,easing:n.easing||"inOutSine",onTick:u=>{e&&this.dynamics.position.setValue({yaw:u.yaw,pitch:u.pitch}),t&&this.dynamics.zoom.setValue(u.zoom)}}),this.state.animation.then(()=>{this.state.animation=null,this.resetIdleTimer()}),this.state.animation):(e&&this.rotate(s.position),t&&this.zoom(s.zoomLevel),new Lc(null))}stopAnimation(){return this.state.animation?(this.state.animation.cancel(),this.state.animation):Promise.resolve()}resize(n){this.__setSize(n),this.autoSize()}__setSize(n){["width","height"].forEach(e=>{n!=null&&n[e]&&(/^[0-9.]+$/.test(n[e])&&(n[e]+="px"),this.parent.style[e]=n[e])})}enterFullscreen(){this.isFullscreenEnabled()||n_(this.parent,Ln.isIphone)}exitFullscreen(){this.isFullscreenEnabled()&&i_(Ln.isIphone)}toggleFullscreen(){this.isFullscreenEnabled()?this.exitFullscreen():this.enterFullscreen()}startKeyboardControl(){this.state.keyboardEnabled=!0}stopKeyboardControl(){this.state.keyboardEnabled=!1}createTooltip(n){return new JA(this,n)}setCursor(n){this.state.cursorOverride=n,n?this.container.style.cursor=n:this.container.style.cursor=this.config.mousemove?"move":"default"}observeObjects(n){this.state.objectsObservers[n]||(this.state.objectsObservers[n]=null)}unobserveObjects(n){delete this.state.objectsObservers[n]}stopAll(){return this.dispatchEvent(new Aa),this.disableIdleTimer(),this.stopAnimation()}};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dC=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),nx=(...n)=>n.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hC={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fC=Oi.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:a="",children:l,iconNode:u,...d},p)=>Oi.createElement("svg",{ref:p,...hC,width:e,height:e,stroke:n,strokeWidth:s?Number(t)*24/Number(e):t,className:nx("lucide",a),...d},[...u.map(([f,v])=>Oi.createElement(f,v)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ci=(n,e)=>{const t=Oi.forwardRef(({className:s,...a},l)=>Oi.createElement(fC,{ref:l,iconNode:e,className:nx(`lucide-${dC(n)}`,s),...a}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pC=ci("Bath",[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mC=ci("BedDouble",[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vC=ci("BriefcaseBusiness",[["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",key:"1ksdt3"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0",key:"12hx5q"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gC=ci("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _C=ci("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xC=ci("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yC=ci("DoorOpen",[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EC=ci("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SC=ci("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MC=ci("Sofa",[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wC=ci("Trees",[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z",key:"1l6gj6"}],["path",{d:"M7 16v6",key:"1a82de"}],["path",{d:"M13 19v3",key:"13sx9i"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",key:"1sj9kv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TC=ci("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]),AC=""+new URL("balcony-hall-BI-Gg8yS.jpg",import.meta.url).href,CC=""+new URL("balcony-0r0lzyQK.jpg",import.meta.url).href,RC=""+new URL("bathroom-BaE8u5WI.jpg",import.meta.url).href,bC=""+new URL("bedroom-D7xInSNb.jpg",import.meta.url).href,PC=""+new URL("hall-CgChJPRI.jpg",import.meta.url).href,LC=""+new URL("office-DJTpZ57A.jpg",import.meta.url).href,IC=""+new URL("kitchen-CjcGcNng.jpg",import.meta.url).href,DC=""+new URL("livingroom-Cg-SdOlC.jpg",import.meta.url).href,Pi=[{id:"hall",name:"Hall",image:PC,icon:yC,description:"Entry and circulation"},{id:"bathroom",name:"Bathroom",image:RC,icon:pC,description:"Bathroom view"},{id:"kitchen",name:"Kitchen",image:IC,icon:TC,description:"Dining and cooking"},{id:"livingroom",name:"Living Room",image:DC,icon:MC,description:"Bright main space"},{id:"office",name:"Office",image:LC,icon:vC,description:"Work and storage"},{id:"bedroom",name:"Bedroom",image:bC,icon:mC,description:"Quiet private room"},{id:"balcony-hall",name:"Balcony Hall",image:AC,icon:gC,description:"Transition to outside"},{id:"balcony",name:"Balcony",image:CC,icon:wC,description:"Outdoor view"}];function UC({room:n}){const e=Oi.useRef(null),t=Oi.useRef(null);return Oi.useEffect(()=>{if(e.current)return t.current=new uC({container:e.current,panorama:n.image,defaultZoomLvl:0,touchmoveTwoFingers:!0,mousewheelCtrlKey:!1,navbar:!1}),()=>{var s;(s=t.current)==null||s.destroy(),t.current=null}},[n]),St.jsx("div",{ref:e,className:"h-full min-h-[520px] w-full overflow-hidden bg-black md:min-h-0"})}function NC(){const[n,e]=Oi.useState(Pi[0].id),t=Pi.findIndex(d=>d.id===n),s=Pi[t],a=()=>e(Pi[(t+1)%Pi.length].id),l=()=>e(Pi[(t-1+Pi.length)%Pi.length].id),u=Oi.useMemo(()=>`${t+1} of ${Pi.length}`,[t]);return St.jsx("main",{className:"min-h-screen bg-background text-foreground",children:St.jsxs("div",{className:"flex min-h-screen flex-col lg:grid lg:grid-cols-[320px_minmax(0,1fr)]",children:[St.jsxs("aside",{className:"border-b border-border bg-white/86 px-5 py-5 backdrop-blur lg:border-b-0 lg:border-r",children:[St.jsx("div",{className:"flex items-center justify-between gap-4",children:St.jsxs("div",{children:[St.jsx("div",{className:"mb-2 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-white shadow-sm",children:St.jsx(EC,{className:"h-4 w-4","aria-hidden":"true"})}),St.jsx("h1",{className:"text-2xl font-semibold tracking-normal",children:"Peppargatan 12"}),St.jsx("p",{className:"mt-1 text-sm text-muted-foreground",children:"360 apartment tour"})]})}),St.jsx("nav",{className:"mt-6 grid grid-cols-2 gap-2 lg:grid-cols-1","aria-label":"Rooms",children:Pi.map(d=>{const p=d.icon,f=d.id===n;return St.jsxs("button",{type:"button",onClick:()=>e(d.id),className:`group flex min-h-16 items-center gap-3 rounded-md border px-3 py-2 text-left transition ${f?"border-slate-950 bg-slate-950 text-white shadow-soft":"border-border bg-white text-foreground hover:border-slate-300 hover:bg-slate-50"}`,"aria-current":f?"page":void 0,children:[St.jsx("span",{className:`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${f?"border-white/20 bg-white/10":"border-border bg-muted"}`,children:St.jsx(p,{className:"h-4 w-4","aria-hidden":"true"})}),St.jsxs("span",{className:"min-w-0",children:[St.jsx("span",{className:"block truncate text-sm font-medium",children:d.name}),St.jsx("span",{className:`block truncate text-xs ${f?"text-white/70":"text-muted-foreground"}`,children:d.description})]})]},d.id)})})]}),St.jsxs("section",{className:"relative min-h-[calc(100vh-120px)] overflow-hidden bg-black lg:min-h-screen",children:[St.jsx(UC,{room:s}),St.jsxs("div",{className:"pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-3 p-4 sm:p-6",children:[St.jsxs("div",{className:"pointer-events-auto max-w-[min(360px,calc(100vw-2rem))] rounded-lg border border-white/15 bg-slate-950/70 px-4 py-3 text-white shadow-soft backdrop-blur-md",children:[St.jsx("p",{className:"text-xs font-medium uppercase text-white/65",children:u}),St.jsx("h2",{className:"truncate text-xl font-semibold",children:s.name})]}),St.jsxs("div",{className:"pointer-events-auto flex items-center gap-2 rounded-lg border border-white/15 bg-slate-950/70 p-1.5 shadow-soft backdrop-blur-md",children:[St.jsx("button",{type:"button",className:"overlay-button",onClick:l,"aria-label":"Previous room",title:"Previous room",children:St.jsx(_C,{className:"h-4 w-4","aria-hidden":"true"})}),St.jsx("button",{type:"button",className:"overlay-button",onClick:a,"aria-label":"Next room",title:"Next room",children:St.jsx(xC,{className:"h-4 w-4","aria-hidden":"true"})}),St.jsx("button",{type:"button",className:"overlay-button",onClick:()=>{var d;return(d=document.querySelector(".psv-container"))==null?void 0:d.requestFullscreen()},"aria-label":"Fullscreen",title:"Fullscreen",children:St.jsx(SC,{className:"h-4 w-4","aria-hidden":"true"})})]})]})]})]})})}Gy.createRoot(document.getElementById("root")).render(St.jsx(NC,{}));
