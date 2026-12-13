/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$5=globalThis,e$3=t$5.ShadowRoot&&(void 0===t$5.ShadyCSS||t$5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$5=Symbol(),o$7=new WeakMap;let n$8 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$3&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$7.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$7.set(s,t));}return t}toString(){return this.cssText}};const r$6=t=>new n$8("string"==typeof t?t:t+"",void 0,s$5),i$8=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$8(o,t,s$5)},S$1=(s,o)=>{if(e$3)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$5.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$5=e$3?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$6(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$7,defineProperty:e$2,getOwnPropertyDescriptor:h$4,getOwnPropertyNames:r$5,getOwnPropertySymbols:o$6,getPrototypeOf:n$7}=Object,a$1=globalThis,c$4=a$1.trustedTypes,l$1=c$4?c$4.emptyScript:"",p$2=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$3={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$2=(t,s)=>!i$7(t,s),b$1={attribute:true,type:String,converter:u$3,reflect:false,useDefault:false,hasChanged:f$2};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$2(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$4(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$7(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$5(t),...o$6(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$5(s));}else void 0!==s&&i.push(c$5(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$3).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$3;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$2)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$2?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$4=globalThis,i$6=t=>t,s$4=t$4.trustedTypes,e$1=s$4?s$4.createPolicy("lit-html",{createHTML:t=>t}):void 0,h$3="$lit$",o$5=`lit$${Math.random().toFixed(9).slice(2)}$`,n$6="?"+o$5,r$4=`<${n$6}>`,l=document,c$3=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u$2=Array.isArray,d=t=>u$2(t)||"function"==typeof t?.[Symbol.iterator],f$1="[ \t\n\f\r]",v$1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m$2=/>/g,p$1=RegExp(`>|${f$1}(?:([^\\s"'>=/]+)(${f$1}*=${f$1}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u$2(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$1?e$1.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v$1;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v$1?"!--"===u[1]?c=_:void 0!==u[1]?c=m$2:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p$1):void 0!==u[3]&&(c=p$1):c===p$1?">"===u[0]?(c=n??v$1,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p$1:'"'===u[3]?$:g):c===$||c===g?c=p$1:c===_||c===m$2?c=v$1:(c=p$1,n=void 0);const x=c===p$1&&t[i+1].startsWith("/>")?" ":"";l+=c===v$1?s+r$4:d>=0?(e.push(a),s.slice(0,d)+h$3+s.slice(d)+o$5+x):s+o$5+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h$3)){const i=v[a++],s=r.getAttribute(t).split(o$5),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$5)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$5),i=t.length-1;if(i>0){r.textContent=s$4?s$4.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c$3()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c$3());}}}else if(8===r.nodeType)if(r.data===n$6)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$5,t+1));)d.push({type:7,index:l}),t+=o$5.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M$1(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M$1(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M$1(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u$2(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c$3()),this.O(c$3()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$6(t).nextSibling;i$6(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M$1(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M$1(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M$1(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M$1(this,t);}}const j={I:k},B=t$4.litHtmlPolyfillSupport;B?.(S,k),(t$4.litHtmlVersions??=[]).push("3.3.2");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c$3(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s$3=globalThis;let i$5 = class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}};i$5._$litElement$=true,i$5["finalized"]=true,s$3.litElementHydrateSupport?.({LitElement:i$5});const o$4=s$3.litElementPolyfillSupport;o$4?.({LitElement:i$5});(s$3.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$3=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o$3={attribute:true,type:String,converter:u$3,reflect:false,hasChanged:f$2},r$3=(t=o$3,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n$5(t){return (e,o)=>"object"==typeof o?r$3(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r$2(r){return n$5({...r,state:true,attribute:false})}

const CONFIG_DEFAULTS = {
    week_start: "sunday",
    height_mode: "auto",
    fixed_height: "640px",
    dim_past_events: true,
    show_event_time: true,
    time_format: "12h",
    visible_start_hour: 6,
    visible_end_hour: 22,
    event_font_size: 14,
    event_font_auto_fit: false,
    event_font_unbounded_below_width: 0,
    event_font_min_size: 14,
    event_font_family: "inherit",
    event_styles: [],
    day_styles: [],
    day_media: [],
    day_media_badge_size: 30,
    day_media_badge_gap: 4,
    day_media_max_badges: 3,
    event_font_weight: 800,
    event_line_height: 1.18,
    event_letter_spacing: 0,
    event_time_font_size: 12,
    event_time_font_weight: 500,
    month_day_font_size: 27,
    month_day_font_weight: 800,
    month_day_font_family: "inherit",
    month_weekday_font_size: 11,
    month_weekday_font_weight: 600,
    month_weekday_font_family: "inherit",
    view_title_font_size: 23,
    view_title_font_weight: 800,
    view_title_font_family: "inherit",
    font_stylesheet_url: "",
    show_calendar_grid_lines: true,
    keep_all_day_events_visible: false,
    wrap_event_titles: false,
    glass_background: false,
    card_opacity: 100,
    background_media: null,
    background_image: "",
    background_image_opacity: 35,
    background_blur: 0,
    show_weather: true,
    weather_icon_style: "static",
    tap_day_opens_day_view: true,
};

const TYPOGRAPHY_RANGES = {
    event_font_size: [11, 24, 1],
    event_font_min_size: [10, 24, 1],
    event_font_weight: [400, 900, 100],
    event_line_height: [1, 1.5, 0.05],
    event_letter_spacing: [-1, 2, 0.1],
    event_time_font_size: [9, 24, 1],
    event_time_font_weight: [400, 800, 100],
    month_day_font_size: [18, 40, 1],
    month_day_font_weight: [400, 900, 100],
    month_weekday_font_size: [8, 20, 1],
    month_weekday_font_weight: [400, 900, 100],
    view_title_font_size: [16, 36, 1],
    view_title_font_weight: [400, 900, 100],
};
const FAMILY_FIELDS = [
    "event_font_family", "month_day_font_family", "month_weekday_font_family", "view_title_font_family",
];
const NUMBER_FIELDS = Object.keys(TYPOGRAPHY_RANGES);
const STYLE_FIELDS = [...NUMBER_FIELDS, ...FAMILY_FIELDS];
function normalizeTypography(config) {
    const result = { ...config };
    for (const field of NUMBER_FIELDS) {
        const raw = config[field];
        const value = typeof raw === "number" || (typeof raw === "string" && raw.trim()) ? Number(raw) : NaN;
        const [min, max, step] = TYPOGRAPHY_RANGES[field];
        // YAML can supply intermediate decimal values, including the 1.18 default.
        const clamped = Math.min(max, Math.max(min, value));
        result[field] = Number.isFinite(value)
            ? (step >= 1 ? min + Math.round((clamped - min) / step) * step : clamped)
            : CONFIG_DEFAULTS[field];
    }
    for (const field of FAMILY_FIELDS) {
        result[field] = typeof config[field] === "string" && config[field].trim()
            ? config[field] : CONFIG_DEFAULTS[field];
    }
    result.event_font_auto_fit = config.event_font_auto_fit === true;
    const rawBreakpoint = config.event_font_unbounded_below_width;
    const breakpoint = typeof rawBreakpoint === "number" || typeof rawBreakpoint === "string"
        ? Number(rawBreakpoint) : NaN;
    result.event_font_unbounded_below_width = Number.isFinite(breakpoint)
        ? Math.min(4000, Math.max(0, breakpoint)) : 0;
    result.event_font_min_size = Math.min(result.event_font_min_size, result.event_font_size);
    result.font_stylesheet_url = typeof config.font_stylesheet_url === "string" &&
        resolveFontStylesheet(config.font_stylesheet_url) ? config.font_stylesheet_url.trim() : "";
    return result;
}
function applyTypography(element, config, prefix) {
    for (const field of STYLE_FIELDS) {
        if (!field.startsWith(prefix) || field === "event_font_min_size")
            continue;
        const unit = field.endsWith("_size") || field === "event_letter_spacing" ? "px" : "";
        element.style.setProperty(`--aurora-${field.replace(/_/g, "-")}`, `${config[field]}${unit}`);
    }
}
function resolveFontStylesheet(value) {
    const input = value.trim();
    if (/[\\\u0000-\u001f\u007f]/.test(input))
        return;
    try {
        const local = input.startsWith("/local/");
        if (!local && !/^https:\/\//i.test(input))
            return;
        const url = local ? new URL(input, document.location.origin) : new URL(input);
        if (url.username || url.password)
            return;
        if (!local && url.protocol !== "https:")
            return;
        if (local && (url.origin !== document.location.origin || !url.pathname.startsWith("/local/") ||
            /%(?:2f|5c|25)/i.test(url.pathname)))
            return;
        url.hash = "";
        return url.href;
    }
    catch {
        return;
    }
}
function loadFontStylesheet(value) {
    const href = resolveFontStylesheet(value);
    if (!href || Array.from(document.querySelectorAll('link[rel~="stylesheet"]'))
        .some((link) => link.href === href))
        return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.referrerPolicy = "no-referrer";
    document.head.append(link);
}

function eventHasConcluded(event, now = new Date()) {
    if (event.all_day) {
        return new Date(`${event.end}T00:00:00`).getTime() <= now.getTime();
    }
    return new Date(event.end).getTime() <= now.getTime();
}
async function fetchEventsForRange(hass, calendars, start, end, endIsExclusive = false) {
    if (calendars.length === 0)
        return [];
    const s = encodeURIComponent(start.toISOString());
    const fetchEnd = new Date(end);
    if (!endIsExclusive)
        fetchEnd.setDate(fetchEnd.getDate() + 1);
    const e = encodeURIComponent(fetchEnd.toISOString());
    const results = await Promise.all(calendars.map(async (cal) => {
        try {
            const raw = await hass.callApi("GET", `calendars/${cal.entity_id}?start=${s}&end=${e}`);
            return raw.map((ev, i) => ({
                id: ev.uid ??
                    `${cal.entity_id}:${i}:${ev.start.dateTime ?? ev.start.date ?? ""}`,
                title: ev.summary ?? "(no title)",
                start: ev.start.dateTime ?? ev.start.date ?? "",
                end: ev.end.dateTime ?? ev.end.date ?? "",
                all_day: !ev.start.dateTime,
                person: cal.person,
                color: cal.color,
                description: ev.description,
                location: ev.location,
                calendarEntity: cal.entity_id,
                calendarName: cal.person,
                uid: ev.uid,
                recurrenceId: ev.recurrence_id ?? ev.recurrenceId,
            }));
        }
        catch {
            return [];
        }
    }));
    return results.flat();
}

const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function matchRule(rule, field, depth = 0) {
    if (depth > 12 || !isRecord(rule))
        return undefined;
    let matches = true;
    for (const [key, value] of Object.entries(rule)) {
        let result;
        if (key === "any" || key === "all" || key === "and") {
            if (!Array.isArray(value) || value.length === 0)
                return undefined;
            const results = value.map((child) => matchRule(child, field, depth + 1));
            if (results.includes(undefined))
                return undefined;
            result = key === "any" ? results.some(Boolean) : results.every(Boolean);
        }
        else if (key === "not") {
            const nested = matchRule(value, field, depth + 1);
            result = nested === undefined ? undefined : !nested;
        }
        else {
            result = field(key, value, depth);
        }
        if (result === undefined)
            return undefined;
        matches && (matches = result);
    }
    return matches;
}
function matchText(text, query) {
    const lower = text.toLowerCase();
    if (typeof query === "string")
        return lower.includes(query.toLowerCase());
    if (!isRecord(query) || !Object.keys(query).length)
        return undefined;
    let matches = true;
    for (const [key, value] of Object.entries(query)) {
        if (typeof value !== "string")
            return undefined;
        if (key === "exact")
            matches = lower === value.toLowerCase() && matches;
        else if (key === "contains")
            matches = lower.includes(value.toLowerCase()) && matches;
        else if (key === "regex") {
            // Bound inputs and reject backreferences and quantified groups.
            if (value.length > 128 || /\\[1-9]|\)[*+?{]/.test(value) ||
                (value.match(/[*+{]/g)?.length ?? 0) > 3)
                return undefined;
            try {
                matches = new RegExp(value, "i").test(text.slice(0, 1024)) && matches;
            }
            catch {
                return undefined;
            }
        }
        else
            return undefined;
    }
    return matches;
}
function booleanMatch(expected, actual) {
    return typeof expected === "boolean" ? expected === actual : undefined;
}
function eventField(key, value, event, now) {
    switch (key) {
        case "calendar": return matchText(event.calendarEntity, value);
        case "title": return matchText(event.title, value);
        case "description": return matchText(event.description ?? "", value);
        case "location": return matchText(event.location ?? "", value);
        case "all_day": return booleanMatch(value, event.all_day);
        case "past": return booleanMatch(value, eventHasConcluded(event, now));
        default: return undefined;
    }
}
function matchEvent(rule, event, now, depth = 0) {
    return matchRule(rule, (key, value) => eventField(key, value, event, now), depth);
}
function matchesEvent(rule, event, now = new Date()) {
    return matchEvent(rule, event, now) === true;
}
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
function weekdayIndex(value) {
    if (typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 6)
        return value;
    if (typeof value !== "string")
        return -1;
    const name = value.trim().toLowerCase();
    return WEEKDAYS.findIndex((day) => name === day || name === day.slice(0, 3));
}
function matchesDay(rule, day, events, now = new Date()) {
    return matchDayContext(rule, day, events, now);
}
function matchDayContext(rule, day, events, now, event) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const date = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
    const weekday = day.getDay();
    const weekend = weekday === 0 || weekday === 6;
    return matchRule(rule, (key, value, depth) => {
        switch (key) {
            case "today": return booleanMatch(value, date === today);
            case "past": return event ? eventField(key, value, event, now) : booleanMatch(value, date < today);
            case "future": return booleanMatch(value, date > today);
            case "weekend": return booleanMatch(value, weekend);
            case "weekday": return booleanMatch(value, !weekend);
            case "day_of_week": {
                const days = (Array.isArray(value) ? value : [value]).map(weekdayIndex);
                return days.length && !days.includes(-1) ? days.includes(weekday) : undefined;
            }
            case "has_event":
            case "no_event": {
                const none = key === "no_event";
                if (typeof value === "boolean")
                    return booleanMatch(value, none ? events.length === 0 : events.length > 0);
                if (!isRecord(value))
                    return undefined;
                const results = events.map((event) => matchEvent(value, event, now, depth + 1));
                if (results.includes(undefined))
                    return undefined;
                return results.some(Boolean) !== none;
            }
            default: return event ? eventField(key, value, event, now) : undefined;
        }
    }) === true;
}
function safeColor(value) {
    if (typeof value !== "string")
        return;
    const color = value.trim();
    if (/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(color) ||
        /^var\(--[a-z][\w-]*\)$/i.test(color))
        return color;
    if (/^(?:[a-z]+|(?:rgb|rgba|hsl|hsla)\([\d.%, /+-]+\))$/i.test(color) &&
        !/^(inherit|initial|unset|revert)$/i.test(color) &&
        typeof CSS !== "undefined" && CSS.supports("color", color))
        return color;
}
function bounded$1(value, max) {
    if (typeof value === "number" && Number.isFinite(value))
        return Math.max(0, Math.min(max, value));
}
function defined(style) {
    return Object.fromEntries(Object.entries(style).filter(([, value]) => value !== undefined));
}
function sanitizeEventStyle(style) {
    if (!isRecord(style))
        return {};
    const fontSize = bounded$1(style.font_size, 24);
    return defined({
        font_size: fontSize === undefined ? undefined : Math.max(11, Math.round(fontSize)),
        background_color: safeColor(style.background_color) ?? safeColor(style.color),
        font_color: safeColor(style.font_color),
        opacity: bounded$1(style.opacity, 1),
        border_color: safeColor(style.border_color),
        border_width: bounded$1(style.border_width, 8),
        border_radius: bounded$1(style.border_radius, 32),
        accent_color: safeColor(style.accent_color),
        icon: typeof style.icon === "string" && /^mdi:[a-z0-9-]+$/.test(style.icon) ? style.icon : undefined,
        icon_position: style.icon_position === "before_title" || style.icon_position === "corner"
            ? style.icon_position : undefined,
        hide: typeof style.hide === "boolean" ? style.hide : undefined,
        hide_time: typeof style.hide_time === "boolean" ? style.hide_time : undefined,
    });
}
function sanitizeDayStyle(style) {
    if (!isRecord(style))
        return {};
    return defined({
        background_color: style.background_color === "auto" ? "auto" : safeColor(style.background_color),
        background_opacity: bounded$1(style.background_opacity, 1),
        opacity: bounded$1(style.opacity, 1),
        border_color: safeColor(style.border_color),
        border_width: bounded$1(style.border_width, 8),
    });
}
function priority(rule) {
    return typeof rule.priority === "number" && Number.isSafeInteger(rule.priority) ? rule.priority : 0;
}
function resolveStyle(rules, matches, sanitize) {
    if (!Array.isArray(rules))
        return {};
    const matching = rules.filter(isRecord).filter((rule) => rule.enabled !== false && matches(rule.match))
        .sort((a, b) => priority(b) - priority(a));
    const result = {};
    // Apply weakest first. Stable sorting plus reversal gives earlier ties precedence.
    for (const rule of matching.reverse()) {
        Object.assign(result, sanitize(rule.style));
    }
    return result;
}
function resolveEventStyle(rules, event, now = new Date()) {
    return {
        ...sanitizeEventStyle({ icon: event.appearanceIcon, icon_position: event.appearanceIcon ? "before_title" : undefined }),
        ...resolveStyle(rules, (rule) => matchEvent(rule, event, now) === true, sanitizeEventStyle),
    };
}
function resolveDayStyle(rules, day, events, now = new Date()) {
    return resolveStyle(rules, (rule) => matchesDay(rule, day, events, now), sanitizeDayStyle);
}

const TRANSLATIONS = {
    en: {
        allDay: "all-day",
        animated: "Animated",
        appearance: "Appearance",
        backgroundBlur: "Background blur",
        backgroundImage: "Background image URL",
        backgroundImageHelper: "Optional. Example: /local/family-background.jpg",
        backgroundImageOpacity: "Background image opacity",
        backgroundMedia: "Background image",
        backgroundMediaHelper: "Choose an image from Home Assistant media. Manual URL below remains available as a fallback.",
        background: "Background",
        calendarFilters: "Calendar filters",
        calendarGridLines: "Calendar grid lines",
        calendarGridLinesDesc: "Show dividers in Month, Week, and Biweek views.",
        calendarNavigation: "Calendar navigation",
        calendarView: "Calendar view",
        close: "Close",
        noEvents: "No events",
        cleanDashboard: "Clean dashboard",
        date: "Date",
        default: "Default",
        description: "Description",
        dimPastEvents: "Dim past events",
        dimPastEventsDesc: "Reduces opacity once an event has ended.",
        eventFont: "Event font",
        eventFontSize: "Event font size",
        eventFontAutoFit: "Auto-fit event title size",
        eventFontAutoFitDesc: "When auto-fit is enabled, Aurora keeps words intact and reduces the whole event title only when needed, between the configured maximum and minimum sizes.",
        eventFontUnboundedWidth: "Remove min below width",
        eventFontUnboundedWidthDesc: "Auto-fit normally respects the configured minimum title size. Below this calendar width, Aurora may shrink the whole event title below that minimum as needed to keep words intact. Use 0 to always keep the minimum.",
        eventFontMinSize: "Minimum event title size",
        eventFontWeight: "Event title weight",
        eventLineHeight: "Event line height",
        eventLetterSpacing: "Event letter spacing",
        eventTimeFontSize: "Event time size",
        eventTimeFontWeight: "Event time weight",
        monthTypography: "Month typography",
        monthDayFontSize: "Day number size",
        monthDayFontWeight: "Day number weight",
        monthDayFontFamily: "Day number font family",
        monthWeekdayFontSize: "Weekday header size",
        monthWeekdayFontWeight: "Weekday header weight",
        monthWeekdayFontFamily: "Weekday header font family",
        viewTitleTypography: "Calendar title typography",
        viewTitleFontSize: "Title size",
        viewTitleFontWeight: "Title weight",
        viewTitleFontFamily: "Title font family",
        fontSource: "Font source",
        fontStylesheetUrl: "Font stylesheet URL",
        fontStylesheetHelp: "Paste a Google Fonts CSS URL or use a /local/ stylesheet. Leave blank to use fonts already available in the browser or Home Assistant.",
        fontFamilyHelp: "Web fonts need a font stylesheet URL or a Home Assistant dashboard stylesheet resource.",
        customFont: "Custom",
        customFontStack: "CSS font-family stack",
        eventDisplay: "Event display",
        extraLarge: "Extra large",
        features: "Features",
        filters: "Filters",
        friendlyRounded: "Friendly rounded",
        general: "General",
        fixedHeight: "Fixed calendar height",
        fixedHeightHelper: "Use any CSS height, for example 640px, 70vh, or 42rem.",
        heightAuto: "Auto fit screen",
        heightFixed: "Fixed height",
        heightHomeAssistant: "Home Assistant layout",
        heightMode: "Height mode",
        heightNatural: "Natural height",
        hi: "HI",
        integration: "Integration",
        integrationHelper: "Domain of your Aurora Calendar integration (usually aurora_calendar)",
        jumpTo: "Jump To",
        keepAllDayEventsVisible: "Keep all-day events visible",
        keepAllDayEventsVisibleDesc: "Always keep all-day events pinned at the top instead of hiding them when active events reach them.",
        large: "Large",
        loading: "Loading...",
        lo: "LO",
        medium: "Medium",
        monday: "Monday",
        next: "Next",
        nextWeek: "Next Week",
        openWeatherForecast: "Open weather forecast",
        previous: "Previous",
        removeBackgroundImage: "Remove selected image",
        serif: "Serif",
        showCalendars: "Show calendars",
        showEventTimes: "Show event times",
        showEventTimesDesc: "Display start time on event chips.",
        scheduleWindow: "Schedule window",
        small: "Small",
        static: "Static",
        sunday: "Sunday",
        timeFormat: "Time format",
        time: "Time",
        today: "Today",
        twelveHour: "12 hour",
        twentyFourHour: "24 hour",
        unconfigured: "Open Settings -> Integrations -> Aurora Calendar -> Configure to add your calendars.",
        viewBiweek: "Biweek",
        viewMonth: "Month",
        viewNext7Days: "Next 7 Days",
        viewToday: "Day",
        viewWeek: "Week",
        tapDayOpensDayView: "Tap day to open day view",
        tapDayOpensDayViewDesc: "Clicking a date number opens that day's detail view",
        wrapEventTitles: "Wrap event titles",
        wrapEventTitlesDesc: "Wrap long event titles onto multiple lines instead of truncating them to one line.",
        tapDayAria: "Open day view",
        calendar: "Calendar",
        addEvent: "Add event",
        allDayLabel: "All day",
        cardOpacity: "Card opacity",
        cancel: "Cancel",
        createEvent: "Create event",
        deleteEvent: "Delete event",
        deleteEventConfirm: "Delete this event?",
        deleteEventUnavailable: "This calendar event cannot be deleted from Aurora.",
        editEvent: "Edit event",
        end: "End",
        glassBackground: "Glass background",
        glassBackgroundDesc: "Adds a soft translucent surface so dashboard backgrounds or images can show through.",
        location: "Location",
        noWritableCalendars: "No configured calendars currently report event creation support.",
        save: "Save",
        start: "Start",
        title: "Title",
        updateEvent: "Update event",
        visibleEndHour: "Visible end hour",
        visibleEndHourHelper: "Exclusive end; 22:00 shows through 9:59 PM.",
        visibleStartHour: "Visible start hour",
        weatherForecast: "Weather forecast",
        weatherForecastDesc: "Show daily condition icon and temperature on each day cell.",
        weatherIconStyle: "Weather icon style",
        weekStartsOn: "Week starts on",
        visualBehavior: "Visual behavior",
    },
    es: {
        allDay: "todo el dia",
        animated: "Animado",
        appearance: "Apariencia",
        backgroundBlur: "Desenfoque del fondo",
        backgroundImage: "URL de imagen de fondo",
        backgroundImageHelper: "Opcional. Ejemplo: /local/family-background.jpg",
        backgroundImageOpacity: "Opacidad de imagen de fondo",
        backgroundMedia: "Imagen de fondo",
        backgroundMediaHelper: "Elige una imagen desde medios de Home Assistant. La URL manual queda disponible como respaldo.",
        background: "Fondo",
        calendarFilters: "Filtros del calendario",
        calendarGridLines: "Lineas del calendario",
        calendarGridLinesDesc: "Mostrar divisores en las vistas Mes, Semana y Quincena.",
        calendarNavigation: "Navegacion del calendario",
        calendarView: "Vista del calendario",
        cleanDashboard: "Panel limpio",
        default: "Predeterminado",
        dimPastEvents: "Atenuar eventos pasados",
        dimPastEventsDesc: "Reduce la opacidad cuando un evento ha terminado.",
        eventFont: "Fuente de eventos",
        eventFontSize: "Tamano de fuente de eventos",
        eventDisplay: "Visualizacion de eventos",
        extraLarge: "Extra grande",
        features: "Funciones",
        filters: "Filtros",
        friendlyRounded: "Redondeada amigable",
        general: "General",
        fixedHeight: "Altura fija del calendario",
        fixedHeightHelper: "Usa cualquier altura CSS, por ejemplo 640px, 70vh o 42rem.",
        heightAuto: "Ajustar a la pantalla",
        heightFixed: "Altura fija",
        heightHomeAssistant: "Diseno de Home Assistant",
        heightMode: "Modo de altura",
        heightNatural: "Altura natural",
        hi: "MAX",
        integration: "Integracion",
        integrationHelper: "Dominio de tu integracion Aurora Calendar (normalmente aurora_calendar)",
        jumpTo: "Ir a",
        keepAllDayEventsVisible: "Mantener visibles los eventos de todo el dia",
        keepAllDayEventsVisibleDesc: "Mantiene los eventos de todo el dia fijos arriba en vez de ocultarlos cuando llegan eventos activos.",
        large: "Grande",
        loading: "Cargando...",
        lo: "MIN",
        medium: "Mediano",
        monday: "Lunes",
        next: "Siguiente",
        nextWeek: "Proxima semana",
        openWeatherForecast: "Abrir pronostico del tiempo",
        previous: "Anterior",
        removeBackgroundImage: "Quitar imagen seleccionada",
        serif: "Serif",
        showCalendars: "Mostrar calendarios",
        showEventTimes: "Mostrar horas de eventos",
        showEventTimesDesc: "Muestra la hora de inicio en las tarjetas de eventos.",
        scheduleWindow: "Horario visible",
        small: "Pequeno",
        static: "Estatico",
        sunday: "Domingo",
        timeFormat: "Formato de hora",
        today: "Hoy",
        twelveHour: "12 horas",
        twentyFourHour: "24 horas",
        unconfigured: "Abre Ajustes -> Integraciones -> Aurora Calendar -> Configurar para agregar tus calendarios.",
        viewBiweek: "Quincena",
        viewMonth: "Mes",
        viewNext7Days: "Proximos 7 dias",
        viewToday: "Día",
        viewWeek: "Semana",
        tapDayOpensDayView: "Tocar el día para abrir la vista diaria",
        tapDayOpensDayViewDesc: "Al hacer clic en un número de fecha se abre la vista detallada de ese día",
        tapDayAria: "Abrir vista diaria",
        cardOpacity: "Opacidad de la tarjeta",
        glassBackground: "Fondo tipo cristal",
        glassBackgroundDesc: "Agrega una superficie translucida para mostrar fondos o imagenes del panel.",
        visibleEndHour: "Hora final visible",
        visibleEndHourHelper: "Fin exclusivo; 22:00 muestra hasta las 9:59 PM.",
        visibleStartHour: "Hora inicial visible",
        weatherForecast: "Pronostico del tiempo",
        weatherForecastDesc: "Muestra condicion diaria y temperatura en cada dia.",
        weatherIconStyle: "Estilo de icono del tiempo",
        weekStartsOn: "La semana empieza el",
        visualBehavior: "Comportamiento visual",
    },
    de: {
        allDay: "ganztägig",
        animated: "Animiert",
        appearance: "Darstellung",
        calendarFilters: "Kalenderfilter",
        calendarGridLines: "Kalender-Rasterlinien",
        calendarGridLinesDesc: "Trennlinien in Monats-, Wochen- und Zweiwochenansicht anzeigen.",
        calendarNavigation: "Kalendernavigation",
        calendarView: "Kalenderansicht",
        cleanDashboard: "Klares Dashboard",
        default: "Standard",
        dimPastEvents: "Vergangene Ereignisse abdunkeln",
        dimPastEventsDesc: "Verringert die Deckkraft, sobald ein Ereignis beendet ist.",
        eventFont: "Ereignisschrift",
        eventFontSize: "Ereignis-Schriftgroesse",
        extraLarge: "Extra gross",
        features: "Funktionen",
        filters: "Filter",
        friendlyRounded: "Freundlich gerundet",
        general: "Allgemein",
        hi: "MAX",
        integration: "Integration",
        integrationHelper: "Domain deiner Aurora Calendar Integration (normalerweise aurora_calendar)",
        jumpTo: "Springen zu",
        large: "Gross",
        loading: "Wird geladen...",
        lo: "MIN",
        medium: "Mittel",
        monday: "Montag",
        next: "Weiter",
        nextWeek: "Nächste Woche",
        openWeatherForecast: "Wettervorhersage öffnen",
        previous: "Zurück",
        serif: "Serif",
        showCalendars: "Kalender anzeigen",
        showEventTimes: "Ereigniszeiten anzeigen",
        showEventTimesDesc: "Startzeit auf Ereignis-Chips anzeigen.",
        small: "Klein",
        static: "Statisch",
        sunday: "Sonntag",
        timeFormat: "Zeitformat",
        today: "Heute",
        twelveHour: "12 Stunden",
        twentyFourHour: "24 Stunden",
        unconfigured: "Öffne Einstellungen -> Integrationen -> Aurora Calendar -> Konfigurieren, um deine Kalender hinzuzufügen.",
        viewBiweek: "Zwei Wochen",
        viewMonth: "Monat",
        viewNext7Days: "Nächste 7 Tage",
        viewToday: "Tag",
        viewWeek: "Woche",
        tapDayOpensDayView: "Tag antippen, um die Tagesansicht zu öffnen",
        tapDayOpensDayViewDesc: "Ein Klick auf eine Datumszahl öffnet die Detailansicht des Tages",
        tapDayAria: "Tagesansicht öffnen",
        visibleEndHour: "Sichtbare Endstunde",
        visibleEndHourHelper: "Exklusives Ende; 22:00 zeigt bis 21:59.",
        visibleStartHour: "Sichtbare Startstunde",
        weatherForecast: "Wettervorhersage",
        weatherForecastDesc: "Tägliches Wettersymbol und Temperatur in jeder Tageszelle anzeigen.",
        weatherIconStyle: "Wettericon-Stil",
        weekStartsOn: "Woche beginnt am",
    },
    fr: {
        allDay: "toute la journee",
        animated: "Anime",
        appearance: "Apparence",
        calendarFilters: "Filtres du calendrier",
        calendarGridLines: "Lignes de grille du calendrier",
        calendarGridLinesDesc: "Afficher les separateurs dans les vues Mois, Semaine et Deux semaines.",
        calendarNavigation: "Navigation du calendrier",
        calendarView: "Vue du calendrier",
        cleanDashboard: "Tableau de bord epure",
        default: "Par defaut",
        dimPastEvents: "Attenuer les evenements passes",
        dimPastEventsDesc: "Reduit l'opacite lorsqu'un evenement est termine.",
        eventFont: "Police des evenements",
        eventFontSize: "Taille de police des evenements",
        extraLarge: "Tres grand",
        features: "Fonctionnalites",
        filters: "Filtres",
        friendlyRounded: "Arrondie conviviale",
        general: "General",
        hi: "MAX",
        integration: "Integration",
        integrationHelper: "Domaine de votre integration Aurora Calendar (generalement aurora_calendar)",
        jumpTo: "Aller a",
        large: "Grand",
        loading: "Chargement...",
        lo: "MIN",
        medium: "Moyen",
        monday: "Lundi",
        next: "Suivant",
        nextWeek: "Semaine suivante",
        openWeatherForecast: "Ouvrir les previsions meteo",
        previous: "Precedent",
        serif: "Serif",
        showCalendars: "Afficher les calendriers",
        showEventTimes: "Afficher les heures des evenements",
        showEventTimesDesc: "Afficher l'heure de debut sur les cartes d'evenement.",
        small: "Petit",
        static: "Statique",
        sunday: "Dimanche",
        timeFormat: "Format de l'heure",
        today: "Aujourd'hui",
        twelveHour: "12 heures",
        twentyFourHour: "24 heures",
        unconfigured: "Ouvrez Parametres -> Integrations -> Aurora Calendar -> Configurer pour ajouter vos calendriers.",
        viewBiweek: "Deux semaines",
        viewMonth: "Mois",
        viewNext7Days: "7 prochains jours",
        viewToday: "Jour",
        viewWeek: "Semaine",
        tapDayOpensDayView: "Appuyer sur un jour pour ouvrir la vue journalière",
        tapDayOpensDayViewDesc: "Cliquer sur un numéro de date ouvre la vue détaillée du jour",
        tapDayAria: "Ouvrir la vue journalière",
        visibleEndHour: "Heure de fin visible",
        visibleEndHourHelper: "Fin exclusive; 22:00 affiche jusqu'a 21:59.",
        visibleStartHour: "Heure de debut visible",
        weatherForecast: "Previsions meteo",
        weatherForecastDesc: "Afficher l'icone de condition quotidienne et la temperature sur chaque jour.",
        weatherIconStyle: "Style d'icone meteo",
        weekStartsOn: "La semaine commence le",
    },
    it: {
        allDay: "tutto il giorno",
        animated: "Animato",
        appearance: "Aspetto",
        calendarFilters: "Filtri calendario",
        calendarGridLines: "Linee griglia calendario",
        calendarGridLinesDesc: "Mostra divisori nelle viste Mese, Settimana e Bisettimanale.",
        calendarNavigation: "Navigazione calendario",
        calendarView: "Vista calendario",
        cleanDashboard: "Dashboard pulita",
        default: "Predefinito",
        dimPastEvents: "Attenua eventi passati",
        dimPastEventsDesc: "Riduce l'opacita quando un evento e terminato.",
        eventFont: "Carattere eventi",
        eventFontSize: "Dimensione carattere eventi",
        extraLarge: "Molto grande",
        features: "Funzioni",
        filters: "Filtri",
        friendlyRounded: "Arrotondato amichevole",
        general: "Generale",
        hi: "MAX",
        integration: "Integrazione",
        integrationHelper: "Dominio della tua integrazione Aurora Calendar (di solito aurora_calendar)",
        jumpTo: "Vai a",
        large: "Grande",
        loading: "Caricamento...",
        lo: "MIN",
        medium: "Medio",
        monday: "Lunedi",
        next: "Avanti",
        nextWeek: "Prossima settimana",
        openWeatherForecast: "Apri previsioni meteo",
        previous: "Indietro",
        serif: "Serif",
        showCalendars: "Mostra calendari",
        showEventTimes: "Mostra orari eventi",
        showEventTimesDesc: "Mostra l'ora di inizio sulle schede evento.",
        small: "Piccolo",
        static: "Statico",
        sunday: "Domenica",
        timeFormat: "Formato ora",
        today: "Oggi",
        twelveHour: "12 ore",
        twentyFourHour: "24 ore",
        unconfigured: "Apri Impostazioni -> Integrazioni -> Aurora Calendar -> Configura per aggiungere i calendari.",
        viewBiweek: "Due settimane",
        viewMonth: "Mese",
        viewNext7Days: "Prossimi 7 giorni",
        viewToday: "Giorno",
        viewWeek: "Settimana",
        tapDayOpensDayView: "Tocca il giorno per aprire la vista giornaliera",
        tapDayOpensDayViewDesc: "Facendo clic su un numero di data si apre la vista dettagliata del giorno",
        tapDayAria: "Apri vista giornaliera",
        visibleEndHour: "Ora finale visibile",
        visibleEndHourHelper: "Fine esclusiva; 22:00 mostra fino alle 21:59.",
        visibleStartHour: "Ora iniziale visibile",
        weatherForecast: "Previsioni meteo",
        weatherForecastDesc: "Mostra icona condizione giornaliera e temperatura in ogni giorno.",
        weatherIconStyle: "Stile icona meteo",
        weekStartsOn: "La settimana inizia di",
    },
    nl: {
        allDay: "hele dag",
        animated: "Geanimeerd",
        appearance: "Uiterlijk",
        calendarFilters: "Kalenderfilters",
        calendarGridLines: "Kalenderrasterlijnen",
        calendarGridLinesDesc: "Toon scheidingslijnen in maand-, week- en tweewekenweergave.",
        calendarNavigation: "Kalendernavigatie",
        calendarView: "Kalenderweergave",
        cleanDashboard: "Strak dashboard",
        default: "Standaard",
        dimPastEvents: "Afgelopen gebeurtenissen dimmen",
        dimPastEventsDesc: "Vermindert de dekking zodra een gebeurtenis is afgelopen.",
        eventFont: "Lettertype gebeurtenissen",
        eventFontSize: "Lettergrootte gebeurtenissen",
        extraLarge: "Extra groot",
        features: "Functies",
        filters: "Filters",
        friendlyRounded: "Vriendelijk afgerond",
        general: "Algemeen",
        hi: "MAX",
        integration: "Integratie",
        integrationHelper: "Domein van je Aurora Calendar-integratie (meestal aurora_calendar)",
        jumpTo: "Ga naar",
        large: "Groot",
        loading: "Laden...",
        lo: "MIN",
        medium: "Gemiddeld",
        monday: "Maandag",
        next: "Volgende",
        nextWeek: "Volgende week",
        openWeatherForecast: "Weersverwachting openen",
        previous: "Vorige",
        serif: "Serif",
        showCalendars: "Kalenders tonen",
        showEventTimes: "Tijden van gebeurtenissen tonen",
        showEventTimesDesc: "Starttijd op gebeurteniskaarten tonen.",
        small: "Klein",
        static: "Statisch",
        sunday: "Zondag",
        timeFormat: "Tijdnotatie",
        today: "Vandaag",
        twelveHour: "12 uur",
        twentyFourHour: "24 uur",
        unconfigured: "Open Instellingen -> Integraties -> Aurora Calendar -> Configureren om je kalenders toe te voegen.",
        viewBiweek: "Twee weken",
        viewMonth: "Maand",
        viewNext7Days: "Volgende 7 dagen",
        viewToday: "Dag",
        viewWeek: "Week",
        tapDayOpensDayView: "Tik op de dag om de dagweergave te openen",
        tapDayOpensDayViewDesc: "Klikken op een datumnummer opent de dagweergave",
        tapDayAria: "Dagweergave openen",
        visibleEndHour: "Zichtbare eindtijd",
        visibleEndHourHelper: "Exclusief einde; 22:00 toont tot 21:59.",
        visibleStartHour: "Zichtbare starttijd",
        weatherForecast: "Weersverwachting",
        weatherForecastDesc: "Toon dagelijkse conditie-icoon en temperatuur in elke dagcel.",
        weatherIconStyle: "Stijl weericoon",
        weekStartsOn: "Week begint op",
    },
    pt: {
        allDay: "dia inteiro",
        animated: "Animado",
        appearance: "Aparencia",
        calendarFilters: "Filtros do calendario",
        calendarGridLines: "Linhas da grelha do calendario",
        calendarGridLinesDesc: "Mostrar divisorias nas vistas Mes, Semana e Quinzenal.",
        calendarNavigation: "Navegacao do calendario",
        calendarView: "Vista do calendario",
        cleanDashboard: "Painel limpo",
        default: "Predefinido",
        dimPastEvents: "Atenuar eventos passados",
        dimPastEventsDesc: "Reduz a opacidade quando um evento termina.",
        eventFont: "Tipo de letra dos eventos",
        eventFontSize: "Tamanho do texto dos eventos",
        extraLarge: "Extra grande",
        features: "Funcionalidades",
        filters: "Filtros",
        friendlyRounded: "Arredondado amigavel",
        general: "Geral",
        hi: "MAX",
        integration: "Integracao",
        integrationHelper: "Dominio da integracao Aurora Calendar (normalmente aurora_calendar)",
        jumpTo: "Ir para",
        large: "Grande",
        loading: "A carregar...",
        lo: "MIN",
        medium: "Medio",
        monday: "Segunda-feira",
        next: "Seguinte",
        nextWeek: "Proxima semana",
        openWeatherForecast: "Abrir previsao meteorologica",
        previous: "Anterior",
        serif: "Serif",
        showCalendars: "Mostrar calendarios",
        showEventTimes: "Mostrar horas dos eventos",
        showEventTimesDesc: "Mostra a hora de inicio nos cartoes de evento.",
        small: "Pequeno",
        static: "Estatico",
        sunday: "Domingo",
        timeFormat: "Formato da hora",
        today: "Hoje",
        twelveHour: "12 horas",
        twentyFourHour: "24 horas",
        unconfigured: "Abra Definicoes -> Integracoes -> Aurora Calendar -> Configurar para adicionar os calendarios.",
        viewBiweek: "Quinzenal",
        viewMonth: "Mes",
        viewNext7Days: "Proximos 7 dias",
        viewToday: "Dia",
        viewWeek: "Semana",
        tapDayOpensDayView: "Tocar no dia para abrir a vista diária",
        tapDayOpensDayViewDesc: "Clicar num número de data abre a vista detalhada desse dia",
        tapDayAria: "Abrir vista diária",
        visibleEndHour: "Hora final visivel",
        visibleEndHourHelper: "Fim exclusivo; 22:00 mostra ate 21:59.",
        visibleStartHour: "Hora inicial visivel",
        weatherForecast: "Previsao meteorologica",
        weatherForecastDesc: "Mostrar icone da condicao diaria e temperatura em cada dia.",
        weatherIconStyle: "Estilo do icone meteorologico",
        weekStartsOn: "A semana comeca em",
    },
    "pt-BR": {
        allDay: "dia inteiro",
        animated: "Animado",
        appearance: "Aparencia",
        calendarFilters: "Filtros do calendario",
        calendarGridLines: "Linhas do calendario",
        calendarGridLinesDesc: "Mostrar divisorias nas visualizacoes Mes, Semana e Quinzenal.",
        calendarNavigation: "Navegacao do calendario",
        calendarView: "Visualizacao do calendario",
        cleanDashboard: "Painel limpo",
        default: "Padrao",
        dimPastEvents: "Escurecer eventos passados",
        dimPastEventsDesc: "Reduz a opacidade quando um evento termina.",
        eventFont: "Fonte dos eventos",
        eventFontSize: "Tamanho da fonte dos eventos",
        extraLarge: "Extra grande",
        features: "Recursos",
        filters: "Filtros",
        friendlyRounded: "Arredondada amigavel",
        general: "Geral",
        hi: "MAX",
        integration: "Integracao",
        integrationHelper: "Dominio da integracao Aurora Calendar (normalmente aurora_calendar)",
        jumpTo: "Ir para",
        large: "Grande",
        loading: "Carregando...",
        lo: "MIN",
        medium: "Medio",
        monday: "Segunda-feira",
        next: "Proximo",
        nextWeek: "Proxima semana",
        openWeatherForecast: "Abrir previsao do tempo",
        previous: "Anterior",
        serif: "Serif",
        showCalendars: "Mostrar calendarios",
        showEventTimes: "Mostrar horarios dos eventos",
        showEventTimesDesc: "Mostra o horario de inicio nos cartoes de evento.",
        small: "Pequeno",
        static: "Estatico",
        sunday: "Domingo",
        timeFormat: "Formato de hora",
        today: "Hoje",
        twelveHour: "12 horas",
        twentyFourHour: "24 horas",
        unconfigured: "Abra Configuracoes -> Integracoes -> Aurora Calendar -> Configurar para adicionar seus calendarios.",
        viewBiweek: "Quinzenal",
        viewMonth: "Mes",
        viewNext7Days: "Proximos 7 dias",
        viewToday: "Dia",
        viewWeek: "Semana",
        tapDayOpensDayView: "Toque no dia para abrir a visualização diária",
        tapDayOpensDayViewDesc: "Clicar em um número de data abre a visualização detalhada do dia",
        tapDayAria: "Abrir visualização diária",
        visibleEndHour: "Hora final visivel",
        visibleEndHourHelper: "Fim exclusivo; 22:00 mostra ate 21:59.",
        visibleStartHour: "Hora inicial visivel",
        weatherForecast: "Previsao do tempo",
        weatherForecastDesc: "Mostra icone da condicao diaria e temperatura em cada dia.",
        weatherIconStyle: "Estilo do icone do tempo",
        weekStartsOn: "A semana comeca em",
    },
    pl: {
        allDay: "caly dzien",
        animated: "Animowana",
        appearance: "Wyglad",
        calendarFilters: "Filtry kalendarza",
        calendarGridLines: "Linie siatki kalendarza",
        calendarGridLinesDesc: "Pokazuj linie w widokach miesiaca, tygodnia i dwoch tygodni.",
        calendarNavigation: "Nawigacja kalendarza",
        calendarView: "Widok kalendarza",
        cleanDashboard: "Czysty pulpit",
        default: "Domyslne",
        dimPastEvents: "Przyciemnij minione wydarzenia",
        dimPastEventsDesc: "Zmniejsza krycie po zakonczeniu wydarzenia.",
        eventFont: "Czcionka wydarzen",
        eventFontSize: "Rozmiar czcionki wydarzen",
        extraLarge: "Bardzo duzy",
        features: "Funkcje",
        filters: "Filtry",
        friendlyRounded: "Przyjaznie zaokraglona",
        general: "Ogolne",
        hi: "MAX",
        integration: "Integracja",
        integrationHelper: "Domena integracji Aurora Calendar (zwykle aurora_calendar)",
        jumpTo: "Przejdz do",
        large: "Duzy",
        loading: "Ladowanie...",
        lo: "MIN",
        medium: "Sredni",
        monday: "Poniedzialek",
        next: "Nastepny",
        nextWeek: "Nastepny tydzien",
        openWeatherForecast: "Otworz prognoze pogody",
        previous: "Poprzedni",
        serif: "Szeryfowa",
        showCalendars: "Pokaz kalendarze",
        showEventTimes: "Pokaz godziny wydarzen",
        showEventTimesDesc: "Pokazuj czas rozpoczecia na kartach wydarzen.",
        small: "Maly",
        static: "Statyczna",
        sunday: "Niedziela",
        timeFormat: "Format czasu",
        today: "Dzisiaj",
        twelveHour: "12-godzinny",
        twentyFourHour: "24-godzinny",
        unconfigured: "Otworz Ustawienia -> Integracje -> Aurora Calendar -> Konfiguruj, aby dodac kalendarze.",
        viewBiweek: "Dwa tygodnie",
        viewMonth: "Miesiac",
        viewNext7Days: "Nastepne 7 dni",
        viewToday: "Dzień",
        viewWeek: "Tydzien",
        tapDayOpensDayView: "Dotknij dnia, aby otworzyć widok dnia",
        tapDayOpensDayViewDesc: "Kliknięcie numeru daty otwiera szczegółowy widok tego dnia",
        tapDayAria: "Otwórz widok dnia",
        visibleEndHour: "Widoczna godzina koncowa",
        visibleEndHourHelper: "Koniec wylaczny; 22:00 pokazuje do 21:59.",
        visibleStartHour: "Widoczna godzina poczatkowa",
        weatherForecast: "Prognoza pogody",
        weatherForecastDesc: "Pokazuj ikone warunkow i temperature w kazdej komorce dnia.",
        weatherIconStyle: "Styl ikony pogody",
        weekStartsOn: "Tydzien zaczyna sie w",
    },
    sv: {
        allDay: "hela dagen",
        animated: "Animerad",
        appearance: "Utseende",
        calendarFilters: "Kalenderfilter",
        calendarGridLines: "Kalenderrutnat",
        calendarGridLinesDesc: "Visa avdelare i manads-, vecko- och tvaveckorsvyer.",
        calendarNavigation: "Kalendernavigering",
        calendarView: "Kalendervy",
        cleanDashboard: "Ren instrumentpanel",
        default: "Standard",
        dimPastEvents: "Tona ned tidigare handelser",
        dimPastEventsDesc: "Minskar opaciteten nar en handelse har slutat.",
        eventFont: "Handelsetypsnitt",
        eventFontSize: "Textstorlek for handelser",
        extraLarge: "Extra stor",
        features: "Funktioner",
        filters: "Filter",
        friendlyRounded: "Vanligt rundad",
        general: "Allmant",
        hi: "MAX",
        integration: "Integration",
        integrationHelper: "Doman for din Aurora Calendar-integration (vanligtvis aurora_calendar)",
        jumpTo: "Ga till",
        large: "Stor",
        loading: "Laddar...",
        lo: "MIN",
        medium: "Medium",
        monday: "Mandag",
        next: "Nasta",
        nextWeek: "Nasta vecka",
        openWeatherForecast: "Oppna vaderprognos",
        previous: "Foregaende",
        serif: "Serif",
        showCalendars: "Visa kalendrar",
        showEventTimes: "Visa tider for handelser",
        showEventTimesDesc: "Visa starttid pa handelsekort.",
        small: "Liten",
        static: "Statisk",
        sunday: "Sondag",
        timeFormat: "Tidsformat",
        today: "Idag",
        twelveHour: "12 timmar",
        twentyFourHour: "24 timmar",
        unconfigured: "Oppna Installningar -> Integrationer -> Aurora Calendar -> Konfigurera for att lagga till dina kalendrar.",
        viewBiweek: "Tva veckor",
        viewMonth: "Manad",
        viewNext7Days: "Nasta 7 dagarna",
        viewToday: "Dag",
        viewWeek: "Vecka",
        tapDayOpensDayView: "Tryck på dagen för att öppna dagsvyn",
        tapDayOpensDayViewDesc: "Klick på ett datumnummer öppnar dagens detaljvy",
        tapDayAria: "Öppna dagsvy",
        visibleEndHour: "Synlig sluttimme",
        visibleEndHourHelper: "Exklusivt slut; 22:00 visar till 21:59.",
        visibleStartHour: "Synlig starttimme",
        weatherForecast: "Vaderprognos",
        weatherForecastDesc: "Visa daglig vaderikon och temperatur i varje dagruta.",
        weatherIconStyle: "Stil for vaderikon",
        weekStartsOn: "Veckan borjar pa",
    },
};
const VIEW_LABEL_KEYS = {
    Month: "viewMonth",
    Week: "viewWeek",
    Biweek: "viewBiweek",
    Today: "viewToday",
    "Next 7 Days": "viewNext7Days",
};
function localeFromHass(hass) {
    return (hass?.locale?.language ||
        navigator.languages?.[0] ||
        navigator.language ||
        "en");
}
function t$2(locale, key) {
    const normalized = normalizeLocale(locale);
    return (TRANSLATIONS[normalized]?.[key] ||
        TRANSLATIONS[baseLocale(normalized)]?.[key] ||
        TRANSLATIONS.en[key] || key);
}
function viewModeLabel(locale, mode) {
    return t$2(locale, VIEW_LABEL_KEYS[mode]);
}
function formatWeekday(locale, date, width = "short") {
    return new Intl.DateTimeFormat(locale, { weekday: width }).format(date);
}
function formatMonth(locale, date, width = "short") {
    return new Intl.DateTimeFormat(locale, { month: width }).format(date);
}
function formatMonthTitle(locale, date) {
    return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(date);
}
function formatTodayTitle(locale, date) {
    return new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
    }).format(date);
}
function formatRangeTitle(locale, start, end) {
    const s = formatMonthDay(locale, start);
    const e = sameMonth(start, end)
        ? new Intl.DateTimeFormat(locale, { day: "numeric" }).format(end)
        : formatMonthDay(locale, end);
    return `${s} - ${e}`;
}
function formatFullWeekRange(locale, start, end) {
    const s = formatMonthDay(locale, start, "long");
    const e = sameMonth(start, end)
        ? new Intl.DateTimeFormat(locale, { day: "numeric" }).format(end)
        : formatMonthDay(locale, end, "long");
    return `${s} - ${e}`;
}
function formatMonthDay(locale, date, month = "short") {
    return new Intl.DateTimeFormat(locale, { month, day: "numeric" }).format(date);
}
function sameMonth(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}
function normalizeLocale(locale) {
    let canonical = "en";
    try {
        canonical = Intl.getCanonicalLocales(locale || "en")[0] || "en";
    }
    catch {
        canonical = "en";
    }
    if (canonical.toLowerCase() === "pt-br")
        return "pt-BR";
    return baseLocale(canonical);
}
function baseLocale(locale) {
    return locale.split("-")[0];
}

const VIEW_MODES = [
    "Month",
    "Week",
    "Biweek",
    "Today",
    "Next 7 Days",
];
function normalizeViewMode(value) {
    return VIEW_MODES.find((view) => view === value) ?? "Month";
}
function localToday(now = new Date(), zone) {
    if (zone) {
        try {
            const parts = new Intl.DateTimeFormat("en-US", {
                timeZone: zone, year: "numeric", month: "numeric", day: "numeric",
            }).formatToParts(now);
            const number = (name) => Number(parts.find((part) => part.type === name)?.value);
            return new Date(number("year"), number("month") - 1, number("day"));
        }
        catch {
            // An unavailable Home Assistant time zone falls back to the browser date.
        }
    }
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    return d;
}
function dateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}
function weekStartDay(weekStart) {
    return weekStart === "monday" ? 1 : 0;
}
function startOfWeek(date, weekStart) {
    const startDay = weekStartDay(weekStart);
    const d = new Date(date);
    const diff = (d.getDay() - startDay + 7) % 7;
    d.setDate(d.getDate() - diff);
    return d;
}
function endOfWeek(date, weekStart) {
    const end = startOfWeek(date, weekStart);
    end.setDate(end.getDate() + 6);
    return end;
}
function getDateRange(mode, offset, weekStart = "sunday", reference) {
    const anchor = reference ?? localToday();
    if (mode === "Month") {
        // JS Date handles month overflow automatically (e.g. month 13 → Jan next year)
        const first = new Date(anchor.getFullYear(), anchor.getMonth() + offset, 1);
        const last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
        return [startOfWeek(first, weekStart), endOfWeek(last, weekStart)];
    }
    if (mode === "Week") {
        const start = startOfWeek(anchor, weekStart);
        start.setDate(start.getDate() + offset * 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return [start, end];
    }
    if (mode === "Biweek") {
        const start = startOfWeek(anchor, weekStart);
        start.setDate(start.getDate() + offset * 14);
        const end = new Date(start);
        end.setDate(start.getDate() + 13);
        return [start, end];
    }
    if (mode === "Today") {
        const d = new Date(anchor);
        d.setDate(anchor.getDate() + offset);
        return [d, new Date(d)];
    }
    // Next 7 Days
    const start = new Date(anchor);
    start.setDate(anchor.getDate() + offset * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return [start, end];
}
function getViewTitle(mode, offset, start, end, locale = "en", monthReference) {
    if (mode === "Month") {
        // Use offset to find the actual displayed month (start may be prior-month padding)
        const today = localToday();
        const ref = monthReference ?? new Date(today.getFullYear(), today.getMonth() + offset, 1);
        return formatMonthTitle(locale, ref);
    }
    if (mode === "Today") {
        return formatTodayTitle(locale, start);
    }
    return formatRangeTitle(locale, start, end);
}
function loadPersistedView(key) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw)
            return null;
        const parsed = JSON.parse(raw);
        return VIEW_MODES.includes(parsed.viewMode)
            ? parsed.viewMode
            : null;
    }
    catch {
        return null;
    }
}
function persistView(key, viewMode) {
    try {
        localStorage.setItem(key, JSON.stringify({ viewMode }));
    }
    catch {
        // Storage full or unavailable — silently ignore
    }
}

function stableLocalPhoto(input) {
    if (typeof input !== "string" || !/^media-source:\/\/(?:image_upload|media_source)\/[^?#\\\s]+$/.test(input))
        return false;
    try {
        const path = decodeURIComponent(input.slice(input.indexOf("/", "media-source://".length) + 1));
        return !/[\\\u0000-\u001f\u007f]/.test(path) && !path.split("/").includes("..");
    }
    catch {
        return false;
    }
}
const cache = new WeakMap();
function resolveFamilyMedia(hass, source) {
    if (!stableLocalPhoto(source)) {
        if (/^(?:\/local\/|https:\/\/)/i.test(source) && !/[\\\u0000-\u001f]/.test(source))
            return source;
        return;
    }
    if (!hass)
        return;
    const key = hass.connection ?? hass;
    let entries = cache.get(key);
    if (!entries) {
        entries = new Map();
        cache.set(key, entries);
    }
    const old = entries.get(source);
    if (old && old.expiry > Date.now())
        return old.result;
    const result = hass.callWS({ type: "media_source/resolve_media", media_content_id: source })
        .then(({ url }) => {
        if (typeof url !== "string" || !/^\/(?!\/)/.test(url) || url.includes("\\"))
            return undefined;
        return hass.hassUrl?.(url) ?? url;
    }).catch(() => undefined);
    if (entries.size >= 100)
        entries.clear();
    entries.set(source, { expiry: Date.now() + 10 * 60000, result });
    return result;
}

const BADGE_POSITIONS = ["top_right", "top_left", "bottom_right", "bottom_left"];
const BACKGROUND_POSITIONS = ["center", "top", "bottom", "left", "right"];
const WATERMARK_POSITIONS = [...BACKGROUND_POSITIONS, "top_left", "top_right", "bottom_left", "bottom_right"];
const BACKGROUND_MODES = ["watermark", "fill"];
const DEFAULT_WATERMARK_OPACITY = 0.07;
const NEW_DAY_IMAGE_OPACITY = 0.2;
const BADGE_SHAPES = ["circle", "rounded", "square"];
const OBJECT_FITS = ["cover", "contain"];
const SPAN_MODES = ["all_days", "first_day", "last_day"];
const BACKGROUND_SIZES = ["cover", "contain", "auto"];
const BACKGROUND_REPEATS = ["no-repeat", "repeat", "repeat-x", "repeat-y"];
const BLEND_MODES = ["normal", "multiply", "screen", "overlay", "soft-light"];
const record$2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const number = (value, min, max, fallback) => typeof value === "number" && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
const dayImageOpacity = (value, fallback) => number(value, 0, 1, fallback);
function option(value, choices, fallback) {
    return typeof value === "string" && choices.some((choice) => choice === value) ? value : fallback;
}
function safeMediaSource(source) {
    if (stableLocalPhoto(source))
        return source;
    if (typeof source !== "string" || /[\\\u0000-\u001f\u007f]/.test(source))
        return;
    const input = source.trim();
    try {
        if (input.startsWith("/local/")) {
            if (/%(?:2f|5c|25)/i.test(input))
                return;
            const url = new URL(input, "https://aurora.invalid");
            if (url.pathname.startsWith("/local/") && url.pathname.length > 7)
                return url.pathname + url.search + url.hash;
        }
        else if (/^https:\/\//i.test(input)) {
            const url = new URL(input);
            if (url.hostname && !url.username && !url.password)
                return url.href;
        }
    }
    catch {
        // Invalid URLs are ignored.
    }
}
function usesEventFields(match, depth = 0) {
    if (depth > 12)
        return false;
    return Object.entries(match).some(([key, value]) => {
        if (["calendar", "title", "description", "location", "all_day"].includes(key))
            return true;
        if (key === "not" && record$2(value))
            return usesEventFields(value, depth + 1);
        return ["any", "all", "and"].includes(key) && Array.isArray(value) &&
            value.some((item) => record$2(item) && usesEventFields(item, depth + 1));
    });
}
function normalizeDayMedia(config) {
    const badgeSize = number(config.day_media_badge_size, 16, 64, 30);
    const badgeGap = number(config.day_media_badge_gap, 0, 12, 4);
    const maxBadges = Math.round(number(config.day_media_max_badges, 1, 5, 3));
    const rules = [];
    const configured = Array.isArray(config.day_media) ? config.day_media : [];
    configured.forEach((rule, index) => {
        if (!record$2(rule) || rule.enabled === false || !record$2(rule.match) || !record$2(rule.media))
            return;
        const media = rule.media;
        const source = safeMediaSource(media.source);
        if (!source)
            return;
        const base = {
            source,
            object_fit: option(media.object_fit, OBJECT_FITS, "cover"),
            span_mode: option(media.span_mode, SPAN_MODES, "all_days"),
        };
        let appearance;
        if (media.type === "badge") {
            appearance = {
                ...base, type: "badge",
                size: number(media.size, 16, 64, badgeSize),
                opacity: dayImageOpacity(media.opacity, 1),
                position: option(media.position, BADGE_POSITIONS, "top_right"),
                shape: option(media.shape, BADGE_SHAPES, "circle"),
                border_width: number(media.border_width, 0, 4, 0),
                border_color: safeColor(media.border_color) ?? "transparent",
                offset_x: number(media.offset_x, -20, 20, 0),
                offset_y: number(media.offset_y, -20, 20, 0),
            };
        }
        else if (media.type === "background") {
            const renderMode = option(media.render_mode, BACKGROUND_MODES, "watermark");
            const watermark = renderMode === "watermark";
            const opacity = dayImageOpacity(config.day_media_background_opacity, watermark ? DEFAULT_WATERMARK_OPACITY : 0.08);
            const objectFit = option(media.object_fit, OBJECT_FITS, watermark ? "contain" : "cover");
            appearance = {
                ...base, type: "background", render_mode: renderMode,
                scale: number(media.scale, 20, 90, 50),
                object_fit: objectFit,
                size: watermark ? objectFit : option(media.size, BACKGROUND_SIZES, objectFit),
                opacity: dayImageOpacity(media.opacity, opacity),
                focal_x: typeof media.focal_x === "number" ? number(media.focal_x, 0, 100, 50) : undefined,
                focal_y: typeof media.focal_y === "number" ? number(media.focal_y, 0, 100, 50) : undefined,
                position: watermark
                    ? option(media.position, WATERMARK_POSITIONS, "bottom_right")
                    : option(media.position, BACKGROUND_POSITIONS, "center"),
                repeat: watermark ? "no-repeat" : option(media.repeat, BACKGROUND_REPEATS, "no-repeat"),
                blend_mode: option(media.blend_mode, BLEND_MODES, "normal"),
            };
        }
        else
            return;
        rules.push({
            match: rule.match, media: appearance, index,
            priority: number(rule.priority, -Infinity, Infinity, 0),
            eventMatch: usesEventFields(rule.match),
        });
    });
    rules.sort((a, b) => b.priority - a.priority || a.index - b.index);
    return { rules, badgeGap, maxBadges };
}
function withinSpan(event, day, visibleStart, visibleEnd, mode) {
    if (mode === "all_days")
        return true;
    const first = dateKey(visibleStart);
    const last = dateKey(visibleEnd);
    const start = event.all_day ? event.start : dateKey(new Date(event.start));
    const end = event.all_day ? new Date(event.end + "T00:00:00") : new Date(event.end);
    const inclusiveEnd = dateKey(new Date(end.getTime() - 1));
    const endpoint = mode === "first_day" ? (start < first ? first : start) : (inclusiveEnd > last ? last : inclusiveEnd);
    return dateKey(day) === endpoint;
}
function resolveDayMedia(config, day, events, from, to, now = new Date(), managedDate = false) {
    const result = { badges: [] };
    let backgroundPriority = -Infinity;
    for (const rule of config.rules) {
        // Local Dev seeds demonstration badges in this namespace. Managed dates use their own photo choices.
        if (managedDate && rule.media.type === "badge" && rule.media.source.startsWith("/local/aurora-fixtures/"))
            continue;
        const eligible = rule.media.span_mode === "all_days" ? events
            : events.filter((event) => withinSpan(event, day, from, to, rule.media.span_mode));
        const matches = rule.eventMatch
            ? eligible.some((event) => matchDayContext(rule.match, day, eligible, now, event))
            : matchDayContext(rule.match, day, eligible, now);
        if (!matches)
            continue;
        if (rule.media.type === "badge") {
            if (result.badges.length < config.maxBadges)
                result.badges.push(rule.media);
        }
        else if (rule.priority >= backgroundPriority) {
            result.background = rule.media;
            backgroundPriority = rule.priority;
        }
    }
    return result;
}

function dayImageOpacityControl(value, update) {
    const percent = Math.round(value * 10000) / 100;
    return b `<label class="selector-control"><span>Opacity <output>${percent}%</output></span>
    <input type="range" min="0" max="100" step="1" .value=${String(Math.round(percent))}
      @input=${(event) => update(event.target.valueAsNumber / 100)}>
  </label>`;
}
function renderDayMediaEditor(rules, update, imageEditor, backgroundOpacity) {
    return b `<section class="editor-section">
    <h3>Day Media</h3>
    ${rules.map((rule, index) => {
        if (!rule || typeof rule !== "object" || !rule.media)
            return b `
        <button type="button" @click=${() => update(rules.filter((_, i) => i !== index))}>Remove invalid rule</button>`;
        const media = rule.media;
        const watermark = media.type === "background" && media.render_mode !== "fill";
        const display = media.type === "badge" ? "badge" : watermark ? "watermark" : "fill";
        const opacity = dayImageOpacity(media.opacity, display === "badge" ? 1
            : dayImageOpacity(backgroundOpacity, watermark ? DEFAULT_WATERMARK_OPACITY : 0.08));
        const replace = (next) => update(rules.map((item, i) => i === index ? next : item));
        const field = (key, value) => replace({ ...rule, media: { ...media, [key]: value } });
        const textField = (label, key, value = "") => b `<label class="selector-control">
        <span>${label}</span><input .value=${value} @change=${(e) => field(key, e.target.value)}>
      </label>`;
        const numeric = (label, key, value, min, max, step = 1) => b `<label class="selector-control">
        <span>${label}</span><input type="number" min=${min} max=${max} step=${step} .value=${String(value)}
          @change=${(e) => {
            const input = e.target;
            if (input.validity.valid && Number.isFinite(input.valueAsNumber))
                field(key, input.valueAsNumber);
            else
                input.reportValidity();
        }}>
      </label>`;
        const select = (label, key, value, values) => b `<label class="selector-control">
        <span>${label}</span><select @change=${(e) => field(key, e.target.value)}>
          ${values.map((choice) => b `<option value=${choice} ?selected=${value === choice}>${choice.replace(/_/g, " ")}</option>`)}
        </select>
      </label>`;
        return b `<fieldset>
        <legend>${rule.name || `Day Media rule ${index + 1}`}</legend>
        <label class="selector-control"><span>Name</span>
          <input .value=${rule.name ?? ""} @change=${(e) => replace({ ...rule, name: e.target.value })}>
        </label>
        <label><input type="checkbox" .checked=${rule.enabled !== false}
          @change=${(e) => replace({ ...rule, enabled: e.target.checked })}> Enabled</label>
        <label class="selector-control"><span>Priority</span>
          <input type="number" step="any" .value=${String(rule.priority ?? 0)} @change=${(e) => {
            const priority = e.target.valueAsNumber;
            if (Number.isFinite(priority))
                replace({ ...rule, priority });
        }}>
        </label>
        <label class="selector-control"><span>Match (JSON)</span>
          <textarea rows="3" .value=${JSON.stringify(rule.match ?? {}, null, 2)}
            @input=${(e) => e.target.setCustomValidity("")}
            @change=${(e) => {
            const input = e.target;
            try {
                const match = JSON.parse(input.value);
                if (!match || typeof match !== "object" || Array.isArray(match))
                    throw new Error();
                replace({ ...rule, match: match });
            }
            catch {
                input.setCustomValidity("Enter a JSON object for the shared matcher.");
                input.reportValidity();
            }
        }}></textarea>
        </label>
        <label class="selector-control"><span>Display style</span>
          <select @change=${(e) => {
            const mode = e.target.value;
            const shared = { source: media.source, span_mode: media.span_mode, opacity: media.opacity ?? opacity };
            const next = mode === "badge" ? { ...shared, type: "badge" }
                : { ...(media.type === "background" ? media : shared), type: "background",
                    render_mode: mode === "fill" ? "fill" : "watermark", opacity: shared.opacity,
                    object_fit: mode === "fill" ? "cover" : "contain",
                    ...(mode === "fill" && imageEditor ? { focal_x: 50, focal_y: 50 } : {}) };
            replace({ ...rule, media: next });
        }}>
            <option value="badge" ?selected=${display === "badge"}>Badge</option>
            <option value="watermark" ?selected=${display === "watermark"}>Watermark</option>
            <option value="fill" ?selected=${display === "fill"}>Full background</option>
          </select>
        </label>
        ${imageEditor ? imageEditor(media, (source) => field("source", source)) : textField("Image source (/local/ or HTTPS)", "source", media.source)}
        ${imageEditor && display === "fill"
            ? b `<label><span>Object fit</span><select @change=${(e) => {
                const fit = e.target.value;
                replace({ ...rule, media: { ...media, type: "background", object_fit: fit, size: fit } });
            }}>${OBJECT_FITS.map(fit => b `<option ?selected=${(media.object_fit ?? "cover") === fit}>${fit}</option>`)}</select></label>`
            : select("Object fit", "object_fit", media.object_fit ?? (watermark ? "contain" : "cover"), OBJECT_FITS)}
        ${select("Span mode", "span_mode", media.span_mode ?? "all_days", SPAN_MODES)}
        ${dayImageOpacityControl(opacity, (value) => field("opacity", value))}
        ${media.type === "badge" ? b `
          ${select("Shape", "shape", media.shape ?? "circle", BADGE_SHAPES)}
          ${select("Position", "position", media.position ?? "top_right", BADGE_POSITIONS)}
          ${numeric("Size (px)", "size", media.size ?? 30, 16, 64)}
          ${numeric("Border width (px)", "border_width", media.border_width ?? 0, 0, 4)}
          ${textField("Border color", "border_color", media.border_color)}
          ${numeric("Horizontal offset (px)", "offset_x", media.offset_x ?? 0, -20, 20)}
          ${numeric("Vertical offset (px)", "offset_y", media.offset_y ?? 0, -20, 20)}
        ` : b `
          ${watermark ? b `
            ${numeric("Scale (%)", "scale", media.scale ?? 50, 20, 90)}
            ${select("Position", "position", media.position ?? "bottom_right", WATERMARK_POSITIONS)}
          ` : imageEditor ? b `
            ${numeric("Horizontal focal point (%)", "focal_x", media.focal_x ?? (media.position === "left" ? 0 : media.position === "right" ? 100 : 50), 0, 100)}
            ${numeric("Vertical focal point (%)", "focal_y", media.focal_y ?? (media.position === "top" ? 0 : media.position === "bottom" ? 100 : 50), 0, 100)}
          ` : b `
            ${select("Position", "position", media.position ?? "center", BACKGROUND_POSITIONS)}
            ${select("Background size", "size", media.size ?? media.object_fit ?? "cover", BACKGROUND_SIZES)}
            ${select("Repeat", "repeat", media.repeat ?? "no-repeat", BACKGROUND_REPEATS)}
          `}
          ${select("Blend mode", "blend_mode", media.blend_mode ?? "normal", BLEND_MODES)}
        `}
        <button type="button" @click=${() => update(rules.filter((_, i) => i !== index))}>Remove rule</button>
      </fieldset>`;
    })}
    <button type="button" @click=${() => update([...rules, { match: {}, media: { type: "badge", source: "", opacity: NEW_DAY_IMAGE_OPACITY } }])}>
      Add Day Media rule
    </button>
  </section>`;
}

/**
 * Pure helpers for working with the create/edit-event draft state.
 *
 * Extracted from `aurora-calendar-card.ts` so they can be unit-tested
 * without instantiating the full Lit element. Anything in this module
 * MUST be a pure function — no `this`, no DOM, no `hass`.
 */
/**
 * Auto-correct silently-fixable issues on the draft. Currently:
 *   - end date < start date  →  bumped to equal start date
 *
 * Times are NOT auto-corrected: validation surfaces them inline so the
 * user can see and fix what they typed.
 */
function normalizeDraft(draft) {
    if (!draft.startDate)
        return draft;
    if (!draft.endDate || draft.endDate < draft.startDate) {
        return { ...draft, endDate: draft.startDate };
    }
    return draft;
}
/**
 * Returns a user-facing error string when the draft is invalid, or
 * empty string when it's OK. Used to disable the Save button and show
 * an inline message in the dialog.
 */
function draftError(draft) {
    if (!draft.startDate || !draft.endDate)
        return "";
    if (draft.allDay) {
        return draft.endDate < draft.startDate
            ? "End date must be on or after start date."
            : "";
    }
    if (!draft.startTime || !draft.endTime)
        return "";
    const start = `${draft.startDate} ${draft.startTime}`;
    const end = `${draft.endDate} ${draft.endTime}`;
    if (end <= start)
        return "End time must be after start time.";
    return "";
}

async function fetchDailyWeather(hass, weatherEntity) {
    if (!weatherEntity)
        return {};
    const state = hass.states[weatherEntity];
    const temperatureUnit = String(state?.attributes.temperature_unit ?? "");
    try {
        const result = await hass.callWS({
            type: "call_service",
            domain: "weather",
            service: "get_forecasts",
            service_data: { type: "daily" },
            target: { entity_id: weatherEntity },
            return_response: true,
        });
        const forecast = result.response?.[weatherEntity]?.forecast ?? [];
        return forecast.reduce((acc, item) => {
            const day = normalizeForecast(item, temperatureUnit);
            if (!day)
                return acc;
            acc[dateKey(new Date(item.datetime))] = day;
            return acc;
        }, {});
    }
    catch {
        return {};
    }
}
function normalizeForecast(forecast, temperatureUnit) {
    if (!forecast.datetime || !forecast.condition)
        return null;
    return {
        condition: forecast.condition,
        temperature: forecast.temperature,
        templow: forecast.templow,
        temperatureUnit,
    };
}
function weatherSvgUrl(condition, style = "static") {
    const icon = weatherSvgName(condition);
    return `/aurora_calendar_static/weather-icons/${style}/${icon}.svg`;
}
function weatherSvgName(condition) {
    switch (condition) {
        case "clear-night":
            return "clear-night";
        case "cloudy":
            return "cloudy";
        case "fog":
            return "fog";
        case "hail":
            return "hail";
        case "lightning":
            return "thunderstorms";
        case "lightning-rainy":
            return "scattered-thunderstorms";
        case "partlycloudy":
            return "cloudy-2-day";
        case "pouring":
            return "rainy-3";
        case "rainy":
            return "rainy-2";
        case "snowy":
            return "snowy-2";
        case "snowy-rainy":
            return "rain-and-snow-mix";
        case "sunny":
            return "clear-day";
        case "windy":
        case "windy-variant":
            return "wind";
        case "exceptional":
            return "severe-thunderstorm";
        default:
            return "cloudy";
    }
}
function weatherTempLabel(day) {
    const high = formatTemp(day.temperature, day.temperatureUnit);
    const low = formatTemp(day.templow, day.temperatureUnit);
    if (high !== "" && low !== "")
        return `${high}/${low}`;
    if (high !== "")
        return high;
    if (low !== "")
        return low;
    return "";
}
function weatherTempParts(day) {
    return {
        high: formatTemp(day.temperature, day.temperatureUnit),
        low: formatTemp(day.templow, day.temperatureUnit),
    };
}
function formatTemp(value, unit) {
    if (typeof value !== "number")
        return "";
    return `${Math.round(value)}${normalizeTempUnit(unit)}`;
}
function normalizeTempUnit(unit) {
    if (!unit)
        return "";
    if (unit === "C" || unit === "F")
        return `°${unit}`;
    return unit;
}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1={ATTRIBUTE:1,CHILD:2},e=t=>(...e)=>({_$litDirective$:t,values:e});let i$4 = class i{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i;}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};

/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const n$4="important",i$3=" !"+n$4,o$2=e(class extends i$4{constructor(t){if(super(t),t.type!==t$1.ATTRIBUTE||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const s=t[r];return null==s?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[r]){const{style:s}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(r)),this.render(r);for(const t of this.ft)null==r[t]&&(this.ft.delete(t),t.includes("-")?s.removeProperty(t):s[t]=null);for(const t in r){const e=r[t];if(null!=e){this.ft.add(t);const r="string"==typeof e&&e.endsWith(i$3);t.includes("-")||r?s.setProperty(t,r?e.slice(0,-11):e,r?n$4:""):s[t]=e;}}return E}});

function titleFitMinimum(normalMin, max, threshold, width) {
    return width > 1 && width < threshold ? 1 : Math.min(normalMin, max);
}
function fitTitleSize(title, width, min, max, hasInlineIcon, measure) {
    const words = title.trim().split(/\s+/u);
    for (let size = max; size > min; size--) {
        if (words.every((word, index) => measure(word, size) + (index === 0 && hasInlineIcon ? size * 1.25 : 0) <= width))
            return size;
    }
    return min;
}
/** Measures rendered title boxes together after layout, then applies one size per title. */
class EventTitleFit {
    constructor(host, layoutSelector, additionalTargets, afterFit) {
        this.host = host;
        this.layoutSelector = layoutSelector;
        this.additionalTargets = additionalTargets;
        this.afterFit = afterFit;
        this.observedWidths = new Map();
        this.hasFittedTitles = false;
        // Glyph measurements are layout-independent. Fitted sizes are never cached.
        this.wordWidths = new Map();
        this.onResize = (entries) => {
            let changed = false;
            for (const { target, contentRect } of entries) {
                const previous = this.observedWidths.get(target);
                if (previous === undefined)
                    continue;
                const width = contentRect.width;
                // Keep the last accepted width so fractional jitter is ignored but real changes accumulate.
                if (Math.abs(width - previous) < 1 && (width > 1) === (previous > 1))
                    continue;
                this.observedWidths.set(target, width);
                changed = true;
            }
            if (changed && this.host.config?.event_font_auto_fit)
                this.schedule();
        };
        this.onFontsLoaded = () => {
            this.wordWidths.clear();
            this.schedule();
        };
        this.schedule = () => {
            if (this.frame === undefined && this.host.isConnected) {
                this.frame = requestAnimationFrame(() => {
                    this.frame = undefined;
                    this.fitTitles();
                    this.afterFit?.();
                });
            }
        };
        host.addController(this);
    }
    hostConnected() {
        if (typeof ResizeObserver !== "undefined") {
            this.observer = new ResizeObserver(this.onResize);
            this.observeLayout();
        }
        this.host.ownerDocument.fonts?.addEventListener("loadingdone", this.onFontsLoaded);
        this.schedule();
    }
    hostDisconnected() {
        this.observer?.disconnect();
        this.observer = undefined;
        this.observedWidths.clear();
        this.layout = undefined;
        this.wordWidths.clear();
        this.host.ownerDocument.fonts?.removeEventListener("loadingdone", this.onFontsLoaded);
        if (this.frame !== undefined)
            cancelAnimationFrame(this.frame);
        this.frame = undefined;
    }
    hostUpdated() {
        this.observeLayout();
        this.schedule();
    }
    observeLayout() {
        const root = this.host.shadowRoot;
        this.layout = root?.querySelector(this.layoutSelector) ?? undefined;
        const observer = this.observer;
        if (!observer)
            return;
        const targets = new Set([
            this.host,
            ...Array.from(root?.querySelectorAll(this.additionalTargets) ?? []),
        ]);
        if (this.layout)
            targets.add(this.layout);
        for (const target of this.observedWidths.keys()) {
            if (!targets.has(target)) {
                observer.unobserve(target);
                this.observedWidths.delete(target);
            }
        }
        for (const target of targets) {
            if (!this.observedWidths.has(target)) {
                this.observedWidths.set(target, NaN);
                observer.observe(target);
            }
        }
    }
    fitTitles() {
        const config = this.host.config;
        const root = this.host.shadowRoot;
        if (!config || !root)
            return;
        if (!config.event_font_auto_fit) {
            if (this.hasFittedTitles) {
                root.querySelectorAll("[data-event-title]").forEach((title) => {
                    title.style.removeProperty("--aurora-fitted-title-size");
                });
                this.hasFittedTitles = false;
            }
            return;
        }
        const titles = Array.from(root.querySelectorAll("[data-event-title]"));
        this.canvas ?? (this.canvas = this.host.ownerDocument.createElement("canvas").getContext("2d"));
        const canvas = this.canvas;
        if (!canvas)
            return;
        const layoutWidth = this.layout ? this.observedWidths.get(this.layout) ?? this.layout.clientWidth : 0;
        const sizes = titles.map((title) => {
            const style = getComputedStyle(title);
            // The title box already excludes chip borders, padding, and reserved avatar/overlay space.
            const width = title.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
            if (width <= 1)
                return undefined;
            const chip = title.closest(".aurora-event-chip");
            const styledMax = parseFloat(chip?.style.getPropertyValue("--aurora-rule-font-size") ?? "");
            const max = styledMax || config.event_font_size;
            const min = titleFitMinimum(config.event_font_min_size, max, config.event_font_unbounded_below_width, layoutWidth);
            return fitTitleSize(title.dataset.eventTitle ?? "", width, min, max, title.querySelector(".before-title") !== null, (word, size) => {
                const font = `${style.fontStyle || "normal"} ${style.fontWeight || "400"} ${size}px ${style.fontFamily || "sans-serif"}`;
                const spacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing || "0px";
                const key = JSON.stringify([font, spacing, word]);
                const cached = this.wordWidths.get(key);
                if (cached !== undefined)
                    return cached;
                canvas.font = font;
                if ("letterSpacing" in canvas)
                    canvas.letterSpacing = spacing;
                const measured = canvas.measureText(word).width +
                    ("letterSpacing" in canvas ? 0 : (parseFloat(spacing) || 0) * [...word].length);
                if (this.wordWidths.size >= 2048)
                    this.wordWidths.clear();
                this.wordWidths.set(key, measured);
                return measured;
            });
        });
        titles.forEach((title, index) => {
            const size = sizes[index];
            if (size === undefined)
                return;
            this.hasFittedTitles = true;
            const value = `${size}px`;
            if (title.style.getPropertyValue("--aurora-fitted-title-size") !== value) {
                title.style.setProperty("--aurora-fitted-title-size", value);
            }
        });
    }
}

const WALL_CONTROLS = [
    "show_filters", "show_view_selector", "show_jump_to", "show_today", "show_navigation", "show_calendar_title",
];
function wallDisplayOptions(config) {
    const wall = config.wall_display;
    const enabled = wall?.enabled === true;
    const controls = Object.fromEntries(WALL_CONTROLS.map((key) => {
        const value = enabled ? wall?.[key] ?? config[key] : config[key];
        return [key, typeof value === "boolean" ? value : !enabled];
    }));
    return {
        ...controls,
        enabled,
        showToolbar: WALL_CONTROLS.some((key) => controls[key]),
        showActions: controls.show_view_selector || controls.show_jump_to || controls.show_navigation || controls.show_today,
    };
}
function wallRowHeights(available, required) {
    if (!required.length)
        return [];
    const minimum = Math.min(72, available / required.length);
    const demand = required.map((height) => Math.max(minimum, height));
    const total = demand.reduce((sum, height) => sum + height, 0);
    if (total > available) {
        const fixed = minimum * demand.length;
        return demand.map((height) => minimum + (height - minimum) * (available - fixed) / (total - fixed));
    }
    const sorted = [...demand].sort((a, b) => b - a);
    let remaining = available;
    let share = remaining / sorted.length;
    for (const [index, height] of sorted.entries()) {
        if (height <= share || index === sorted.length - 1)
            break;
        remaining -= height;
        share = remaining / (sorted.length - index - 1);
    }
    return demand.map((height) => Math.max(height, share));
}
function completeWallItems(bottoms, available, overflowHeight) {
    if (bottoms.every((bottom) => bottom <= available))
        return bottoms.length;
    const firstOverflow = bottoms.findIndex((bottom) => bottom > available - overflowHeight);
    return firstOverflow < 0 ? bottoms.length : firstOverflow;
}

const DAY = 86400000;
const record$1 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : {};
const bounded = (value, min, max, fallback) => typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
const list = (value) => Array.isArray(value) ? value : [];
const position = (value) => {
    if (typeof value !== "string")
        return;
    const text = value.trim();
    const token = /^(?:center|top|bottom|left|right|(?:100|\d{1,2})(?:\.\d+)?%)$/;
    const parts = text.split(/\s+/);
    if (parts.length <= 2 && parts.every((part) => token.test(part)) &&
        (typeof CSS === "undefined" || CSS.supports("object-position", text)))
        return text;
};
function normalizeHeroConfig(input) {
    const config = record$1(input);
    const rotation = record$1(config.rotation);
    const overlay = record$1(config.period_overlay);
    const min = bounded(config.min_height, 100, 1200, 260);
    const max = bounded(config.max_height, min, 1600, Math.max(min, 600));
    const proposedHeight = typeof config.height === "string" ? config.height.trim() : "";
    const height = /^(?:\d{1,4})(?:\.\d+)?(?:px|vh|dvh)$/.test(proposedHeight) ? proposedHeight : "32vh";
    const overrides = list(config.overrides).flatMap((value) => {
        const rule = record$1(value);
        const image = safeMediaSource(rule.image);
        if (!image || rule.enabled === false || !rule.match || rule.match !== record$1(rule.match))
            return [];
        return [{
                name: typeof rule.name === "string" && rule.name.trim() ? rule.name.trim() : "Event photo",
                priority: bounded(rule.priority, -Infinity, Infinity, 0),
                scope: rule.scope === "day" ? "day" : "week",
                match: rule.match,
                image,
                position: position(rule.image_position),
            }];
    });
    return {
        height: `clamp(${min}px, ${height}, ${max}px)`,
        imageFit: config.image_fit === "contain" ? "contain" : "cover",
        imagePosition: position(config.image_position) ?? "center",
        transition: bounded(config.transition_ms, 0, 2000, 400),
        weekStart: rotation.week_start === "sunday" ? 0 : 1,
        images: list(rotation.images).map(safeMediaSource).filter((image) => !!image),
        fallback: safeMediaSource(config.fallback_image),
        entities: [...new Set(list(config.entities).filter((entity) => typeof entity === "string" && /^calendar\.[a-z0-9_]+$/.test(entity)))],
        overrides,
        debug: config.debug === true,
        caption: config.show_caption === true,
        periodOverlay: {
            enabled: overlay.enabled === true,
            source: "current",
            format: overlay.format === "MMM yyyy" ? "MMM yyyy" : "MMMM yyyy",
            position: overlay.position === "bottom_center" || overlay.position === "bottom_right" ? overlay.position : "bottom_left",
            fontSize: bounded(overlay.font_size, 18, 64, 34),
            fontWeight: bounded(overlay.font_weight, 400, 900, 700),
        },
    };
}
function formatHeroPeriod(overlay, now, locale, zone) {
    const options = { month: overlay.format === "MMM yyyy" ? "short" : "long", year: "numeric" };
    try {
        return new Intl.DateTimeFormat(locale, { ...options, timeZone: zone }).format(now);
    }
    catch {
        return new Intl.DateTimeFormat(undefined, options).format(now);
    }
}
function heroPeriod(now, weekStart, requestedZone) {
    let formatter;
    try {
        formatter = new Intl.DateTimeFormat("en-US", { timeZone: requestedZone, year: "numeric", month: "numeric", day: "numeric" });
    }
    catch {
        formatter = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "numeric", day: "numeric" });
    }
    const civilDay = (time) => {
        const parts = formatter.formatToParts(time);
        const part = (type) => Number(parts.find((item) => item.type === type)?.value);
        return Date.UTC(part("year"), part("month") - 1, part("day")) / DAY;
    };
    const midnight = (day) => {
        // Find the first instant of the civil date, including daylight-saving changes.
        let lo = (day - 2) * 86400;
        let hi = (day + 2) * 86400;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (civilDay(mid * 1000) < day)
                lo = mid + 1;
            else
                hi = mid;
        }
        return new Date(lo * 1000);
    };
    const day = civilDay(now.getTime());
    const week = day - (new Date(day * DAY).getUTCDay() - weekStart + 7) % 7;
    // A continuous civil-week index advances once across year boundaries, including a week 53.
    const index = Math.floor((week + (4 - weekStart + 7) % 7) / 7);
    const midpoint = new Date((week + (4 - weekStart + 7) % 7) * DAY);
    const year = midpoint.getUTCFullYear();
    const january = Date.UTC(year, 0, 4) / DAY;
    const firstWeek = january - (new Date(january * DAY).getUTCDay() - weekStart + 7) % 7;
    return {
        day, week, index,
        label: `Week ${1 + Math.floor((week - firstWeek) / 7)}`,
        start: midnight(week), end: midnight(week + 7),
        today: midnight(day), nextDay: midnight(day + 1),
    };
}
function selectHero(config, period, events, now = new Date(), manualMonth) {
    const overlaps = (event, scope) => {
        if (manualMonth) {
            if (scope === "day")
                return false;
            const boundary = (date) => event.all_day
                ? Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) : date.getTime();
            return Date.parse(event.start) < boundary(manualMonth.end) && Date.parse(event.end) > boundary(manualMonth.start);
        }
        const today = scope === "day";
        const start = event.all_day ? (today ? period.day : period.week) * DAY : (today ? period.today : period.start).getTime();
        const end = event.all_day ? (today ? period.day + 1 : period.week + 7) * DAY : (today ? period.nextDay : period.end).getTime();
        return Date.parse(event.start) < end && Date.parse(event.end) > start;
    };
    for (const scope of ["day", "week"]) {
        let winner;
        for (const rule of config.overrides) {
            if (rule.scope === scope && (!winner || rule.priority >= winner.priority) &&
                events.some((event) => overlaps(event, scope) && matchesEvent(rule.match, event, now)))
                winner = rule;
        }
        if (winner)
            return {
                image: winner.image, position: winner.position ?? config.imagePosition,
                caption: winner.name, diagnostic: `${winner.name} • override`,
            };
    }
    if (config.images.length) {
        const i = ((period.index % config.images.length) + config.images.length) % config.images.length;
        return { image: config.images[i], position: config.imagePosition, caption: "This Week",
            diagnostic: `${period.label} • rotation ${i + 1}/${config.images.length}` };
    }
    return config.fallback ? heroFallback(config.fallback, config.imagePosition) : undefined;
}
function heroFallback(image, position) {
    return { image, position, caption: "This Week", diagnostic: "Fallback photo" };
}

const FAMILY_EVENT_DEFAULTS = {
    event_font_size: 18,
    event_font_min_size: 12,
    event_font_auto_fit: true,
};
function displayedMonth(display, now = new Date(), zone) {
    if (display && !display.follow_current_month)
        return display;
    try {
        const parts = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "numeric", timeZone: zone }).formatToParts(now);
        const year = Number(parts.find((part) => part.type === "year")?.value);
        const month = Number(parts.find((part) => part.type === "month")?.value);
        return { year, month, follow_current_month: true };
    }
    catch {
        return { year: now.getFullYear(), month: now.getMonth() + 1, follow_current_month: true };
    }
}
function stepDisplay(period, direction) {
    const date = new Date(Date.UTC(period.year, period.month - 1 + direction, 1));
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, follow_current_month: false };
}
class FamilyDisplayClock {
    constructor(host, active) {
        this.host = host;
        this.active = active;
        host.addController(this);
    }
    hostUpdated() {
        const zone = this.host.hass?.config?.time_zone;
        if (!this.active()) {
            this.hostDisconnected();
            return;
        }
        if (this.timer !== undefined && zone === this.zone)
            return;
        this.hostDisconnected();
        this.zone = zone;
        const now = new Date();
        this.timer = setTimeout(() => {
            this.timer = undefined;
            this.host.requestUpdate();
        }, heroPeriod(now, 0, zone).nextDay.getTime() - now.getTime() + 50);
    }
    hostDisconnected() { clearTimeout(this.timer); this.timer = undefined; }
}
const familyRequest = (action, profile) => ({ type: `aurora_calendar/family/${action}`, profile });
class FamilySubscription {
    constructor(host, name, received, failed) {
        this.host = host;
        this.name = name;
        this.received = received;
        this.failed = failed;
        this.generation = 0;
        host.addController(this);
    }
    hostConnected() { this.hostUpdated(); }
    hostDisconnected() {
        this.generation++;
        this.stop?.();
        this.stop = undefined;
        this.key = undefined;
    }
    hostUpdated() {
        const name = this.name();
        const hass = this.host.hass;
        if (!name || !hass) {
            if (this.key)
                this.hostDisconnected();
            return;
        }
        if (this.key === name && this.connection === hass.connection)
            return;
        this.hostDisconnected();
        this.key = name;
        this.connection = hass.connection;
        const generation = this.generation;
        const receive = (snapshot) => { if (generation === this.generation)
            this.received(snapshot); };
        const fail = () => { if (generation === this.generation)
            this.failed?.(); };
        if (hass.connection?.subscribeMessage) {
            void hass.connection.subscribeMessage(receive, familyRequest("subscribe", name)).then((stop) => {
                if (generation === this.generation)
                    this.stop = stop;
                else
                    stop();
            }).catch(fail);
        }
        else
            void hass.callWS(familyRequest("get", name)).then(receive).catch(fail);
    }
}
function occursOn(entry, day) {
    if (entry.enabled === false || !/^\d{4}-\d{2}-\d{2}$/.test(entry.start_date))
        return false;
    const key = dateKey(day);
    if (key < entry.start_date)
        return false;
    const elapsed = (Date.parse(key) - Date.parse(entry.start_date)) / 86400000;
    switch (entry.recurrence) {
        case "weekly": return elapsed % 7 === 0;
        case "monthly": return key.slice(-2) === entry.start_date.slice(-2);
        case "yearly": return key.slice(5) === entry.start_date.slice(5);
        default: return key === entry.start_date;
    }
}
function familyEvents(entries, start, end) {
    const events = [];
    for (const day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
        for (const rule of entries) {
            if (rule.display_mode === "day_accent" || !occursOn(rule, day))
                continue;
            const next = new Date(day);
            next.setDate(next.getDate() + 1);
            events.push({ id: `family:${rule.id}:${dateKey(day)}`, title: rule.title || "Special date", start: dateKey(day),
                end: dateKey(next), all_day: true, calendarEntity: "calendar.aurora_family", person: "Aurora Family",
                color: rule.color || "#a9634b", appearanceIcon: rule.icon });
        }
    }
    return events;
}
function familyMedia(profile, day) {
    return [...(profile?.badges ?? []), ...(profile?.recurring_dates ?? [])].flatMap((rule) => {
        const source = safeMediaSource(rule.photo?.source);
        if (!source || !occursOn(rule, day))
            return [];
        const fill = rule.photo_mode === "fill";
        const media = fill || rule.photo_mode === "watermark"
            ? { type: "background", source, render_mode: fill ? "fill" : "watermark", opacity: rule.photo_opacity,
                scale: rule.photo_scale, position: rule.photo_position, object_fit: rule.photo_fit,
                focal_x: fill ? rule.photo?.position_x ?? 50 : undefined, focal_y: fill ? rule.photo?.position_y ?? 50 : undefined }
            : { type: "badge", source, shape: rule.shape, position: rule.position, size: rule.size, opacity: rule.photo_opacity };
        return [{ match: {}, priority: rule.priority, media }];
    });
}
function hasManagedDayMedia(profile, day) {
    return [...(profile?.badges ?? []), ...(profile?.recurring_dates ?? [])]
        .some((rule) => occursOn(rule, day));
}

/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const {I:t}=j,i$2=o=>o,n$3=o=>null===o||"object"!=typeof o&&"function"!=typeof o,r$1=o=>void 0===o.strings,s$2=()=>document.createComment(""),v=(o,n,e)=>{const l=o._$AA.parentNode,d=void 0===n?o._$AB:n._$AA;if(void 0===e){const i=l.insertBefore(s$2(),d),n=l.insertBefore(s$2(),d);e=new t(i,n,o,o.options);}else {const t=e._$AB.nextSibling,n=e._$AM,c=n!==o;if(c){let t;e._$AQ?.(o),e._$AM=o,void 0!==e._$AP&&(t=o._$AU)!==n._$AU&&e._$AP(t);}if(t!==d||c){let o=e._$AA;for(;o!==t;){const t=i$2(o).nextSibling;i$2(l).insertBefore(o,d),o=t;}}}return e},u$1=(o,t,i=o)=>(o._$AI(t,i),o),m$1={},p=(o,t=m$1)=>o._$AH=t,M=o=>o._$AH,h$2=o=>{o._$AR(),o._$AA.remove();};

/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const i$1=e(class extends i$4{constructor(){super(...arguments),this.key=A;}render(r,t){return this.key=r,t}update(r,[t,e]){return t!==this.key&&(p(r),this.key=t),e}});

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s$1=(i,t)=>{const e=i._$AN;if(void 0===e)return  false;for(const i of e)i._$AO?.(t,false),s$1(i,t);return  true},o$1=i=>{let t,e;do{if(void 0===(t=i._$AM))break;e=t._$AN,e.delete(i),i=t;}while(0===e?.size)},r=i=>{for(let t;t=i._$AM;i=t){let e=t._$AN;if(void 0===e)t._$AN=e=new Set;else if(e.has(i))break;e.add(i),c$2(t);}};function h$1(i){ void 0!==this._$AN?(o$1(this),this._$AM=i,r(this)):this._$AM=i;}function n$2(i,t=false,e=0){const r=this._$AH,h=this._$AN;if(void 0!==h&&0!==h.size)if(t)if(Array.isArray(r))for(let i=e;i<r.length;i++)s$1(r[i],false),o$1(r[i]);else null!=r&&(s$1(r,false),o$1(r));else s$1(this,i);}const c$2=i=>{i.type==t$1.CHILD&&(i._$AP??=n$2,i._$AQ??=h$1);};class f extends i$4{constructor(){super(...arguments),this._$AN=void 0;}_$AT(i,t,e){super._$AT(i,t,e),r(this),this.isConnected=i._$AU;}_$AO(i,t=true){i!==this.isConnected&&(this.isConnected=i,i?this.reconnected?.():this.disconnected?.()),t&&(s$1(this,i),o$1(this));}setValue(t){if(r$1(this._$Ct))this._$Ct._$AI(t,this);else {const i=[...this._$Ct._$AH];i[this._$Ci]=t,this._$Ct._$AI(i,this,0);}}disconnected(){}reconnected(){}}

const o=new WeakMap,n$1=e(class extends f{render(i){return A}update(i,[s]){const e=s!==this.G;return e&&void 0!==this.G&&this.rt(void 0),(e||this.lt!==this.ct)&&(this.G=s,this.ht=i.options?.host,this.rt(this.ct=i.element)),A}rt(t){if(this.isConnected||(t=void 0),"function"==typeof this.G){const i=this.ht??globalThis;let s=o.get(i);void 0===s&&(s=new WeakMap,o.set(i,s)),void 0!==s.get(this.G)&&this.G.call(this.ht,void 0),s.set(this.G,t),void 0!==t&&this.G.call(this.ht,t);}else this.G.value=t;}get lt(){return "function"==typeof this.G?o.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0);}reconnected(){this.rt(this.ct);}});

/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class s{constructor(t){this.G=t;}disconnect(){this.G=void 0;}reconnect(t){this.G=t;}deref(){return this.G}}class i{constructor(){this.Y=void 0,this.Z=void 0;}get(){return this.Y}pause(){this.Y??=new Promise(t=>this.Z=t);}resume(){this.Z?.(),this.Y=this.Z=void 0;}}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const n=t=>!n$3(t)&&"function"==typeof t.then,h=1073741823;let c$1 = class c extends f{constructor(){super(...arguments),this._$Cwt=h,this._$Cbt=[],this._$CK=new s(this),this._$CX=new i;}render(...s){return s.find(t=>!n(t))??E}update(s,i){const e=this._$Cbt;let r=e.length;this._$Cbt=i;const o=this._$CK,c=this._$CX;this.isConnected||this.disconnected();for(let t=0;t<i.length&&!(t>this._$Cwt);t++){const s=i[t];if(!n(s))return this._$Cwt=t,s;t<r&&s===e[t]||(this._$Cwt=h,r=0,Promise.resolve(s).then(async t=>{for(;c.get();)await c.get();const i=o.deref();if(void 0!==i){const e=i._$Cbt.indexOf(s);e>-1&&e<i._$Cwt&&(i._$Cwt=e,i.setValue(t));}}));}return E}disconnected(){this._$CK.disconnect(),this._$CX.pause();}reconnected(){this._$CK.reconnect(this),this._$CX.resume();}};const m=e(c$1);

function markCachedImage(element) {
    if (element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0) {
        element.parentElement?.setAttribute("data-loaded", "");
    }
}
function renderDayBackground(media, hass) {
    if (!media)
        return A;
    const url = resolveFamilyMedia(hass, media.source);
    return typeof url === "string" ? renderBackground({ ...media, source: url })
        : url ? m(url.then((source) => source ? renderBackground({ ...media, source }) : A), A) : A;
}
function renderBackground(media) {
    if (!media)
        return A;
    const watermark = media.render_mode === "watermark";
    const x = media.position.includes("left") ? 0 : media.position.includes("right") ? 100 : 50;
    const y = media.position.includes("top") ? 0 : media.position.includes("bottom") ? 100 : 50;
    return i$1(`${media.render_mode}:${media.source}`, b `
    <div class="day-media-background" aria-hidden="true"
      data-mode=${media.render_mode} style=${o$2({ mixBlendMode: media.blend_mode, opacity: media.opacity })}>
      ${watermark ? b `<img class="day-media-watermark" alt="" src=${media.source} style=${o$2({
        "--day-media-scale": `${media.scale}%`,
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-${x}%, -${y}%)`,
        objectPosition: `${x}% ${y}%`,
        objectFit: media.object_fit,
    })}
        @error=${(event) => { event.currentTarget.hidden = true; }}
      >` : media.focal_x !== undefined || media.focal_y !== undefined ? b `
        <img class="day-media-full-image" alt="" src=${media.source} style=${o$2({
        objectFit: media.object_fit,
        objectPosition: `${media.focal_x ?? x}% ${media.focal_y ?? y}%`,
    })}
          @error=${(event) => { event.currentTarget.hidden = true; }}>
      ` : b `<span class="day-media-fill" style=${o$2({
        "--day-media-image": `url(${JSON.stringify(media.source)})`,
        backgroundPosition: media.position,
        backgroundSize: media.size,
        backgroundRepeat: media.repeat,
    })}></span><img hidden alt="" src=${media.source}
    @load=${(event) => event.currentTarget.parentElement?.setAttribute("data-loaded", "")}
    ${n$1(markCachedImage)}
  >`}
    </div>`);
}
function renderDayBadges(badges, edge, gap, hass) {
    const image = (badge, source) => i$1(source, b `<img class="day-media-badge" alt="" src=${source}
      data-side=${badge.position.endsWith("_right") ? "right" : "left"}
      @error=${(event) => { event.currentTarget.hidden = true; }}
      style=${o$2({
        "--day-media-badge-size": `${badge.size}px`,
        opacity: badge.opacity,
        borderRadius: badge.shape === "circle" ? "50%" : badge.shape === "rounded" ? "8px" : "0",
        borderWidth: `${badge.border_width}px`,
        borderColor: badge.border_color,
        objectFit: badge.object_fit,
        marginLeft: `${Math.max(0, badge.offset_x)}px`,
        marginRight: `${Math.max(0, -badge.offset_x)}px`,
        marginTop: `${Math.max(0, badge.offset_y)}px`,
        marginBottom: `${Math.max(0, -badge.offset_y)}px`,
    })}
    >`);
    const entries = badges.filter((badge) => badge.position.startsWith(`${edge}_`))
        .sort((a, b) => a.position.localeCompare(b.position))
        .flatMap((badge) => {
        const url = resolveFamilyMedia(hass, badge.source);
        return url ? [{ badge, url }] : [];
    });
    const group = (urls) => {
        const images = urls.flatMap((url, index) => url ? [image(entries[index].badge, url)] : []);
        return images.length ? b `<div class="day-media-badges ${edge}" aria-hidden="true"
      style=${o$2({ gap: `${gap}px` })}>${images}</div>` : A;
    };
    const urls = entries.map((entry) => entry.url);
    return urls.every((url) => typeof url === "string") ? group(urls)
        : m(Promise.all(urls).then(group), A);
}
const dayMediaCss = i$8 `
  .cell.has-day-media { isolation: isolate; }
  .cell.has-day-media::before { z-index: 1; }
  .cell.has-day-media > .events-wrap { z-index: 2; }
  .cell.has-day-media > .day-meta { z-index: 3; }
  .cell.has-day-media > .day-media-badges { position: relative; z-index: 3; }
  .cell > .day-media-background {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .day-media-fill {
    position: absolute;
    inset: 0;
  }
  .day-media-full-image { position: absolute; inset: 0; width: 100%; height: 100%; }
  .day-media-full-image[hidden] { display: none; }
  .day-media-watermark {
    position: absolute;
    width: clamp(min(12px, 100%), var(--day-media-scale), 100%);
    height: clamp(min(12px, 100%), var(--day-media-scale), 100%);
  }
  .day-media-watermark[hidden] { display: none; }
  .day-media-background[data-loaded] .day-media-fill { background-image: var(--day-media-image); }
  .day-meta:has(.day-media-badge:not([hidden])):not(.has-weather) {
    display: flex;
    align-items: center;
    column-gap: 2px;
  }
  .day-meta:has(.day-media-badge:not([hidden])) .day-num { flex: none; }
  .day-media-badges {
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    overflow: hidden;
    pointer-events: none;
  }
  .day-meta.has-weather .day-media-badges { margin-top: 4px; }
  .day-media-badges.bottom { flex: none; margin-top: 2px; }
  .day-media-badges:not(:has(.day-media-badge:not([hidden]))) { display: none; }
  .day-media-badge:nth-child(1 of [data-side="right"]:not([hidden])) {
    margin-inline-start: auto;
  }
  .day-media-badge {
    display: block;
    width: var(--day-media-badge-size);
    height: auto;
    aspect-ratio: 1;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
    border-style: solid;
  }
  .day-media-badge[hidden] { display: none; }
`;

function hexToRgb(color) {
    const raw = color.trim().replace(/^#/, "");
    const hex = raw.length === 3
        ? raw.split("").map((char) => char + char).join("")
        : raw;
    if (!/^[0-9a-fA-F]{6}$/.test(hex))
        return null;
    const value = Number.parseInt(hex, 16);
    return {
        r: (value >> 16) & 255,
        g: (value >> 8) & 255,
        b: value & 255,
    };
}
function toHex(value) {
    return Math.min(255, Math.max(0, value)).toString(16).padStart(2, "0");
}
function contrastText(color) {
    const rgb = hexToRgb(color);
    if (!rgb)
        return "var(--primary-text-color)";
    const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    return brightness > 150 ? "#1f2933" : "#ffffff";
}
function shadeColor(color, amount) {
    const rgb = hexToRgb(color);
    if (!rgb)
        return color;
    return `#${toHex(rgb.r + amount)}${toHex(rgb.g + amount)}${toHex(rgb.b + amount)}`;
}

function eventAppearanceMap(events, rules, now = new Date()) {
    return new Map(events.map((event) => [event, resolveEventStyle(rules, event, now)]));
}
function eventChipStyle(event, appearance = {}) {
    const color = safeColor(event.color) ?? "#3b82f6";
    const background = appearance.background_color ?? color;
    return {
        "--aurora-chip-bg": background,
        "--aurora-chip-fg": appearance.font_color ?? contrastText(background),
        "--aurora-rule-font-size": appearance.font_size === undefined ? undefined : `${appearance.font_size}px`,
        "--aurora-chip-border-color": appearance.accent_color ?? appearance.border_color ?? shadeColor(color, -32),
        "--aurora-rule-border-width": appearance.border_width === undefined ? undefined : `${appearance.border_width}px`,
        "--aurora-rule-radius": appearance.border_radius === undefined ? undefined : `${appearance.border_radius}px`,
        "--aurora-rule-opacity": appearance.opacity,
        // If both colors are provided, retain the left accent and outline the remaining edges.
        "box-shadow": appearance.accent_color && appearance.border_color
            ? `inset 0 0 0 1px ${appearance.border_color}` : undefined,
    };
}
function cornerIconClass(appearance) {
    return appearance?.icon && appearance.icon_position === "corner" ? "has-corner-icon" : "";
}
function eventTitle(title, appearance) {
    if (!appearance?.icon)
        return title;
    return b `<ha-icon
    class="aurora-style-icon ${appearance.icon_position === "corner" ? "corner" : "before-title"}"
    icon=${appearance.icon} aria-hidden="true"
  ></ha-icon>${title}`;
}
function dayCellStyle(appearance, eventColor) {
    const color = appearance.background_color === "auto"
        ? safeColor(eventColor) : appearance.background_color;
    const strength = appearance.background_opacity ?? (appearance.background_color === "auto" ? 0.12 : 1);
    return {
        "--aurora-day-tint": color ? `color-mix(in srgb, ${color} ${strength * 100}%, transparent)` : undefined,
        "--aurora-day-border": appearance.border_color,
        "--aurora-day-border-width": appearance.border_width === undefined
            ? undefined : `${appearance.border_width}px`,
        opacity: appearance.opacity,
    };
}
const eventAppearanceCss = i$8 `
  .aurora-event-chip {
    opacity: var(--aurora-rule-opacity, 1);
  }
  .aurora-event-chip.has-corner-icon {
    padding-inline-start: max(25px, 1.6em);
  }
  .aurora-event-chip [data-event-title] {
    font-size: var(--aurora-fitted-title-size, var(--aurora-rule-font-size, var(--aurora-event-font-size)));
  }
  .wrap-titles .aurora-event-chip [data-event-title] {
    white-space: normal;
    word-break: normal;
    overflow-wrap: normal;
    hyphens: none;
    overflow: hidden;
  }
  .aurora-style-icon {
    --mdc-icon-size: 1em;
    color: inherit;
    pointer-events: none;
  }
  .aurora-style-icon.before-title {
    display: inline-block;
    width: 1em;
    height: 1em;
    vertical-align: -0.12em;
    margin-inline-end: 0.25em;
  }
  .aurora-style-icon.corner {
    position: absolute;
    inset-inline-start: 0.4em;
    inset-block-start: 0.2em;
  }
`;

function sameDay$2(a, b) {
    return (a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate());
}
function fillsFullDay$1(event, day) {
    if (event.all_day)
        return true;
    const s = new Date(event.start);
    const en = new Date(event.end);
    const dayStart = new Date(day);
    dayStart.setHours(0, 0, 0, 0);
    const nextDay = new Date(day);
    nextDay.setHours(24, 0, 0, 0);
    return s <= dayStart && en >= nextDay;
}
function fmtTime$2(d, format) {
    if (format === "24h") {
        return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
    }
    const h = d.getHours() % 12 || 12;
    const m = d.getMinutes();
    const ap = d.getHours() >= 12 ? "pm" : "am";
    return m ? `${h}:${m.toString().padStart(2, "0")}${ap}` : `${h}${ap}`;
}
function fmtTimeRange$1(event, format, locale) {
    const s = new Date(event.start);
    const en = new Date(event.end);
    const startT = fmtTime$2(s, format);
    const endT = fmtTime$2(en, format);
    if (sameDay$2(s, en)) {
        return `${startT} - ${endT}`;
    }
    const dateOpts = { month: "numeric", day: "numeric" };
    const sD = s.toLocaleDateString(locale, dateOpts);
    const enD = en.toLocaleDateString(locale, dateOpts);
    return `${sD} ${startT} - ${enD} ${endT}`;
}
let AuroraCalendarMonth = class AuroraCalendarMonth extends i$5 {
    constructor() {
        super(...arguments);
        this._titleFit = new EventTitleFit(this, ".cells", ".cell:first-child", () => {
            if (this.wallDisplay)
                this._fitWallRows();
        });
        this.events = [];
        this.dimOtherMonths = true;
        this.weekStart = "sunday";
        this.weatherByDate = {};
        this.weatherEntity = "";
        this.locale = "en";
        this.persons = [];
        this.dayClickable = false;
        this.wallDisplay = false;
        this._autoScrollKey = "";
        this._eventAppearance = new Map();
        this._dayMedia = normalizeDayMedia({});
    }
    connectedCallback() {
        super.connectedCallback();
        if (this.hasUpdated && this.wallDisplay)
            this.requestUpdate();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._stopWallLayout();
    }
    willUpdate(changed) {
        if (changed.has("config"))
            this._dayMedia = normalizeDayMedia(this.config);
    }
    updated() {
        this._applyAppearanceVars();
        if (this.wallDisplay) {
            if (!this._wallObserver && typeof ResizeObserver !== "undefined") {
                this._wallObserver = new ResizeObserver(this._titleFit.schedule);
                const grid = this.shadowRoot?.querySelector(".cells");
                if (grid)
                    this._wallObserver.observe(grid);
            }
            return;
        }
        if (this._wallObserver) {
            this._stopWallLayout();
        }
        this.shadowRoot?.querySelector(".cells")?.style.removeProperty("grid-template-rows");
        this._syncScrollFades();
        this._autoScrollCurrentDayEvents();
    }
    _stopWallLayout() {
        this._wallObserver?.disconnect();
        this._wallObserver = undefined;
    }
    _fitWallRows() {
        const grid = this.shadowRoot?.querySelector(".cells");
        if (!grid || !grid.clientHeight)
            return;
        const available = grid.clientHeight;
        const cells = Array.from(grid.querySelectorAll(".cell")).map((cell) => {
            const scroller = cell.querySelector(".events-scroll");
            const chips = Array.from(scroller.querySelectorAll(".aurora-event-chip"));
            const titles = this.config.event_font_auto_fit
                ? Array.from(scroller.querySelectorAll("[data-event-title]"), (title) => ({
                    title, preferred: parseFloat(title.style.getPropertyValue("--aurora-fitted-title-size")),
                })).filter(({ preferred }) => Number.isFinite(preferred))
                : [];
            const last = chips[chips.length - 1];
            const bottom = () => last ? last.getBoundingClientRect().bottom : scroller.getBoundingClientRect().top;
            const demand = () => cell.getBoundingClientRect().height + bottom() - scroller.getBoundingClientRect().bottom;
            const cap = (size) => {
                for (const { title, preferred } of titles) {
                    title.style.setProperty("--aurora-fitted-title-size", Math.min(size, preferred) + "px");
                }
            };
            return { cell, scroller, chips, bottom, demand, cap, titles };
        });
        const measureRows = () => {
            const required = [];
            cells.forEach(({ demand }, index) => {
                const row = Math.floor(index / 7);
                required[row] = Math.max(required[row] ?? 0, Math.ceil(demand()));
            });
            return required;
        };
        // Allocate from actual compact card heights when preferred sizes exceed the grid.
        // Width fitting alone can go below the normal floor on emergency narrow screens.
        const min = this.config.event_font_min_size;
        let required = measureRows();
        const flexible = cells.filter(({ titles }) => titles.some(({ preferred }) => preferred > min));
        if (flexible.length && required.reduce((sum, h) => sum + Math.max(72, h), 0) > available) {
            flexible.forEach(({ cap }) => cap(min));
            required = measureRows();
            flexible.forEach(({ cap }) => cap(Infinity));
        }
        const rows = wallRowHeights(available, required).map((height) => `${height}px`).join(" ");
        if (grid.style.gridTemplateRows !== rows)
            grid.style.gridTemplateRows = rows;
        // Find the largest whole-title cap that fits each constrained cell. Batch all
        // reads before writes at each step. No Lit updates or per-chip observers.
        const pending = flexible.map(({ titles, cap, bottom, scroller }) => ({
            cap, bottom, limit: scroller.getBoundingClientRect().bottom,
            low: min, high: Math.max(...titles.map(({ preferred }) => preferred)),
        })).filter(({ bottom, limit }) => bottom() > limit);
        while (pending.length) {
            for (const item of pending)
                item.cap(Math.ceil((item.low + item.high) / 2));
            for (const item of pending) {
                const mid = Math.ceil((item.low + item.high) / 2);
                if (item.bottom() <= item.limit)
                    item.low = mid;
                else
                    item.high = mid - 1;
            }
            for (let i = pending.length - 1; i >= 0; i--) {
                if (pending[i].low >= pending[i].high) {
                    pending[i].cap(pending[i].low);
                    pending.splice(i, 1);
                }
            }
        }
        const results = cells.map(({ cell, scroller, chips }) => {
            const bounds = scroller.getBoundingClientRect();
            const available = Math.min(bounds.bottom, cell.getBoundingClientRect().bottom) - bounds.top;
            const bottoms = chips.map((chip) => chip.getBoundingClientRect().bottom - bounds.top);
            const overflow = cell.querySelector(".wall-overflow");
            const visible = completeWallItems(bottoms, available, parseFloat(getComputedStyle(overflow).height) || 18);
            return { chips, visible, overflow };
        });
        for (const { chips, visible, overflow } of results) {
            for (const [chipIndex, chip] of chips.entries()) {
                chip.toggleAttribute("data-wall-omitted", chipIndex >= visible);
            }
            const hiddenCount = chips.length - visible;
            overflow.hidden = hiddenCount <= 0;
            overflow.textContent = hiddenCount > 0 ? `+${hiddenCount}` : "";
        }
    }
    _applyAppearanceVars() {
        if (!this.config)
            return;
        applyTypography(this, this.config, "event_");
        applyTypography(this, this.config, "month_");
    }
    render() {
        const now = new Date();
        this._eventAppearance = eventAppearanceMap(this.events, this.config.event_styles, now);
        const today = localToday();
        const days = this._days();
        const firstHeader = this.weekStart === "monday" ? 1 : 0;
        const dayHeaders = Array.from({ length: 7 }, (_, i) => {
            const date = new Date(2026, 1, 1 + ((firstHeader + i) % 7));
            return formatWeekday(this.locale, date, "short");
        });
        return b `
      <div class="month-grid ${this.config.show_calendar_grid_lines ? "" : "no-grid"} ${this.config.wrap_event_titles ? "wrap-titles" : ""} ${this.wallDisplay ? "wall-grid" : ""}">
        <div class="col-headers">
          ${dayHeaders.map((d) => b `<div class="col-header">${d}</div>`)}
        </div>
        <div class="cells">
          ${days.map((day) => {
            const isToday = sameDay$2(day, today);
            const isCurrent = !this.dimOtherMonths ||
                (day.getMonth() === this.currentMonth &&
                    day.getFullYear() === this.currentYear);
            const isPast = day < today && !isToday;
            const events = this._eventsOn(day);
            const media = resolveDayMedia(this._dayMedia, day, events, days[0], days[days.length - 1], now, hasManagedDayMedia(this.family, day));
            const supplemental = familyMedia(this.family, day);
            if (supplemental.length) {
                const managed = resolveDayMedia(normalizeDayMedia({ ...this.config, day_media: supplemental }), day, events, day, day, now);
                media.badges = [...managed.badges, ...media.badges].slice(0, this._dayMedia.maxBadges);
                media.background = managed.background ?? media.background;
            }
            const dayStyle = resolveDayStyle(this.config.day_styles, day, events, now);
            const accent = this.family?.recurring_dates?.find((item) => item.display_mode === "day_accent" && occursOn(item, day));
            const tintStyle = accent?.color && /^#[0-9a-f]{6}$/i.test(accent.color)
                ? { background_color: accent.color, background_opacity: 0.18, ...dayStyle } : dayStyle;
            const topBadges = renderDayBadges(media.badges, "top", this._dayMedia.badgeGap, this.hass);
            const first = events[0];
            const tint = first ? this._eventAppearance.get(first)?.background_color ?? first.color : undefined;
            const grouped = this._groupEvents(events, day);
            const focusEventId = isToday && !this.wallDisplay ? this._focusEventId(events, day) : "";
            const weather = this.weatherByDate[dateKey(day)];
            const temps = weather ? weatherTempParts(weather) : null;
            const shouldDimOtherMonth = this.dimOtherMonths && !isCurrent;
            return b `
              <div
                style=${o$2(dayCellStyle(tintStyle, tint))}
                class="cell ${isToday ? "today" : ""} ${!isCurrent ? "other-month" : ""} ${isPast ? "past" : ""} ${media.background ? "has-day-media" : ""}"
                @click=${this.wallDisplay ? (event) => {
                if (event.target instanceof Element && !event.target.closest("button, .aurora-event-chip")) {
                    this._selectDay(day, events);
                }
            } : A}
              >
                ${renderDayBackground(media.background, this.hass)}
                <div class="day-meta ${weather ? "has-weather" : ""}">
                  ${this.dayClickable || this.wallDisplay
                ? b `<button
                        class="day-num clickable ${isToday ? "circle" : ""}"
                        aria-label=${t$2(this.locale, "tapDayAria")}
                        @click=${() => this._selectDay(day, this.wallDisplay ? events : undefined)}
                      >${day.getDate()}</button>`
                : b `<div class="day-num ${isToday ? "circle" : ""}">
                        ${day.getDate()}
                      </div>`}
                  ${weather ? b `
                    <button
                      class="weather-pill"
                      title="${weather.condition}"
                      aria-label=${t$2(this.locale, "openWeatherForecast")}
                      @click=${this._openWeatherMoreInfo}
                    >
                      <span class="weather-temps">
                        <span>${t$2(this.locale, "hi")}: ${temps?.high || "--"}</span>
                        <span>${t$2(this.locale, "lo")}: ${temps?.low || "--"}</span>
                      </span>
                      <img src=${weatherSvgUrl(weather.condition, this.config.weather_icon_style)} alt="${weather.condition}" />
                    </button>
                  ` : ""}
                  ${topBadges}
                  ${accent?.icon && /^mdi:[a-z0-9-]+$/.test(accent.icon)
                ? b `<ha-icon .icon=${accent.icon} title=${accent.title ?? "Special date"}></ha-icon>` : A}
                </div>
                <div class="events-wrap">
                  <div
                    class="events-scroll"
                    data-current-day=${isToday ? "true" : "false"}
                    @scroll=${this._handleEventScroll}
                  >
                  ${grouped.allDay.length ? b `
                    <div class="all-day-stack ${focusEventId ? "yields-to-focus" : ""}">
                      <div class="all-day-label">All day</div>
                      ${grouped.allDay.map((e) => this._renderEventChip(e, focusEventId, shouldDimOtherMonth, true))}
                    </div>
                  ` : ""}
                  ${grouped.expiredTimed.map((e) => this._renderEventChip(e, focusEventId, shouldDimOtherMonth, false))}
                  ${grouped.activeTimed.map((e) => this._renderEventChip(e, focusEventId, shouldDimOtherMonth, false))}
                  </div>
                  ${this.wallDisplay ? b `<button type="button" class="wall-overflow" hidden
                    aria-label=${t$2(this.locale, "tapDayAria")} @click=${() => this._selectDay(day, events)}></button>` : ""}
                </div>
                ${renderDayBadges(media.badges, "bottom", this._dayMedia.badgeGap, this.hass)}
              </div>
            `;
        })}
        </div>
      </div>
    `;
    }
    _renderEventChip(e, focusEventId, shouldDimOtherMonth, asAllDay) {
        const appearance = this._eventAppearance.get(e);
        const concluded = eventHasConcluded(e);
        const dim = this.config.dim_past_events && concluded;
        const time = this.config.show_event_time && !appearance?.hide_time && !e.all_day && !asAllDay
            ? fmtTimeRange$1(e, this.config.time_format, this.locale)
            : "";
        const avatar = this._personAvatar(e);
        return b `
      <div
        class="chip aurora-event-chip ${cornerIconClass(appearance)} ${e.all_day ? "all-day-chip" : ""} ${dim || shouldDimOtherMonth ? "dim" : ""}"
        data-focus-event=${e.id === focusEventId ? "true" : "false"}
        data-event-concluded=${concluded ? "true" : "false"}
        @click=${() => this._openEvent(e)}
        style="${o$2(eventChipStyle(e, appearance))}"
      >
        <div class="chip-title" data-event-title=${e.title}>${eventTitle(e.title, appearance)}</div>
        ${time ? b `<div class="chip-time">${time}</div>` : ""}
        ${avatar}
      </div>
    `;
    }
    _days() {
        const days = [];
        const cur = new Date(this.start);
        while (cur <= this.end) {
            days.push(new Date(cur));
            cur.setDate(cur.getDate() + 1);
        }
        return days;
    }
    _eventsOn(day) {
        return this.events
            .filter((e) => {
            if (this._eventAppearance.get(e)?.hide)
                return false;
            if (e.all_day) {
                // HA all-day end is exclusive (next day midnight)
                const s = new Date(e.start + "T00:00:00");
                const en = new Date(e.end + "T00:00:00");
                return s <= day && day < en;
            }
            // Timed: show on any day the event spans (cross-midnight and multi-day)
            const s = new Date(e.start);
            const en = new Date(e.end);
            const dayStart = new Date(day);
            dayStart.setHours(0, 0, 0, 0);
            const dayEnd = new Date(day);
            dayEnd.setHours(23, 59, 59, 999);
            return s <= dayEnd && en > dayStart;
        })
            .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
    }
    _handleEventScroll(event) {
        this._updateScrollFade(event.currentTarget);
    }
    _syncScrollFades() {
        this.shadowRoot
            ?.querySelectorAll(".events-scroll")
            .forEach((el) => this._updateScrollFade(el));
    }
    _updateScrollFade(el) {
        const canScrollUp = el.scrollTop > 1;
        const canScrollDown = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
        el.classList.toggle("can-scroll-up", canScrollUp);
        el.classList.toggle("can-scroll-down", canScrollDown);
        this._updateAllDayStickiness(el);
        this._updateFadeOffset(el);
        this._updateUnderAllDayDimming(el);
    }
    _updateAllDayStickiness(el) {
        const stack = el.querySelector(".all-day-stack.yields-to-focus");
        const target = el.querySelector('.chip[data-focus-event="true"]');
        if (!stack || !target) {
            // Today: keep sticky (no focus event yet, or no timed events). Non-today: always static.
            if (el.dataset.currentDay === "true") {
                el.classList.remove("all-day-static");
            }
            else {
                el.classList.add("all-day-static");
            }
            el.querySelectorAll(".all-day-stack").forEach((stackEl) => {
                stackEl.style.setProperty("--all-day-shift", "0px");
                stackEl.style.setProperty("--all-day-collapse", "0px");
                stackEl.style.setProperty("--all-day-progress", "0");
                stackEl.style.pointerEvents = "auto";
            });
            return;
        }
        if (this.config.keep_all_day_events_visible) {
            el.classList.remove("all-day-static");
            stack.style.setProperty("--all-day-shift", "0px");
            stack.style.setProperty("--all-day-collapse", "0px");
            stack.style.setProperty("--all-day-progress", "0");
            stack.style.pointerEvents = "auto";
            return;
        }
        const stackHeight = Math.max(1, stack.offsetHeight);
        const targetCollisionPoint = Math.max(0, target.offsetTop - stackHeight - 1);
        const targetHasReachedAllDay = el.scrollTop >= targetCollisionPoint;
        // Size-based fallback is disabled while we validate the collision-based flow.
        const needsStaticFlow = targetHasReachedAllDay;
        if (needsStaticFlow) {
            el.classList.add("all-day-static");
            stack.style.setProperty("--all-day-shift", "0px");
            stack.style.setProperty("--all-day-collapse", "0px");
            stack.style.setProperty("--all-day-progress", "0");
            stack.style.pointerEvents = "auto";
            return;
        }
        el.classList.remove("all-day-static");
        stack.style.setProperty("--all-day-shift", "0px");
        stack.style.setProperty("--all-day-collapse", "0px");
        stack.style.setProperty("--all-day-progress", "0");
        stack.style.pointerEvents = "auto";
    }
    _updateFadeOffset(el) {
        const stack = el.querySelector(".all-day-stack");
        const rawProgress = stack ? Number(stack.style.getPropertyValue("--all-day-progress") || "0") : 1;
        const progress = Number.isFinite(rawProgress) ? rawProgress : 1;
        const offset = stack && getComputedStyle(stack).position === "sticky"
            ? Math.max(0, stack.offsetHeight * (1 - progress) - 2)
            : 0;
        el.style.setProperty("--fade-top-offset", `${offset}px`);
    }
    _updateUnderAllDayDimming(el) {
        const stack = el.querySelector(".all-day-stack");
        const stackIsSticky = stack &&
            !el.classList.contains("all-day-static") &&
            getComputedStyle(stack).position === "sticky";
        const stackHeight = stackIsSticky ? stack.offsetHeight : 0;
        el.querySelectorAll(".chip:not(.all-day-chip)").forEach((chip) => {
            const top = chip.offsetTop - el.scrollTop;
            const bottom = top + chip.offsetHeight;
            const chipHeight = Math.max(1, chip.offsetHeight);
            const fadeStartTop = stackHeight - chipHeight * 0.25;
            const fullyHiddenTop = stackHeight - chipHeight;
            if (stackHeight <= 0 || bottom <= 0 || top >= fadeStartTop) {
                chip.classList.remove("under-all-day");
                chip.classList.remove("under-all-day-hidden");
                chip.style.removeProperty("--under-all-day-opacity");
                return;
            }
            const baseOpacity = chip.classList.contains("dim") ? 0.35 : 1;
            const ratio = bottom <= stackHeight
                ? 1
                : Math.min(1, Math.max(0, (fadeStartTop - top) / Math.max(1, fadeStartTop - fullyHiddenTop)));
            const opacity = ratio >= 1 ? 0 : Math.max(0.06, baseOpacity * (1 - ratio * 0.94));
            chip.classList.add("under-all-day");
            chip.classList.toggle("under-all-day-hidden", opacity === 0);
            chip.style.setProperty("--under-all-day-opacity", opacity.toFixed(2));
        });
    }
    _autoScrollCurrentDayEvents() {
        const today = localToday();
        const events = this._eventsOn(today);
        const focusEventId = this._focusEventId(events, today);
        const key = `${dateKey(today)}|${focusEventId}|${events.map((event) => event.id).join(",")}`;
        if (!focusEventId || key === this._autoScrollKey)
            return;
        requestAnimationFrame(() => {
            const scroll = this.shadowRoot?.querySelector('.events-scroll[data-current-day="true"]');
            const target = scroll?.querySelector('.chip[data-focus-event="true"]');
            if (!scroll || !target)
                return;
            const allDayStack = scroll.querySelector(".all-day-stack");
            const shouldReserveAllDaySpace = allDayStack && !target.classList.contains("all-day-chip");
            const scrollOffset = shouldReserveAllDaySpace
                ? allDayStack.offsetHeight + 6
                : 4;
            scroll.scrollTop = Math.max(0, target.offsetTop - scrollOffset);
            this._autoScrollKey = key;
            this._updateScrollFade(scroll);
        });
    }
    _focusEventId(events, day) {
        if (events.length === 0)
            return "";
        // Exclude events rendered as all-day chips (either native all-day or spanning the full day),
        // since their offsetTop is relative to the sticky stack, not the scroll container.
        const timed = events.filter((event) => !event.all_day && !fillsFullDay$1(event, day));
        return timed.find((event) => !eventHasConcluded(event))?.id || "";
    }
    _groupEvents(events, day) {
        return {
            allDay: events.filter((event) => fillsFullDay$1(event, day)),
            expiredTimed: events.filter((event) => !fillsFullDay$1(event, day) && eventHasConcluded(event)),
            activeTimed: events.filter((event) => !fillsFullDay$1(event, day) && !eventHasConcluded(event)),
        };
    }
    _openEvent(event) {
        this.dispatchEvent(new CustomEvent("aurora-event-open", {
            detail: { event },
            bubbles: true,
            composed: true,
        }));
    }
    _selectDay(day, events) {
        this.dispatchEvent(new CustomEvent("aurora-day-select", {
            detail: events ? { date: day, events } : { date: day },
            bubbles: true,
            composed: true,
        }));
    }
    _personAvatar(event) {
        const person = this.persons.find((p) => p.person === event.person);
        const color = person?.color || event.color;
        const initial = (person?.person || event.person || "?").charAt(0).toUpperCase();
        return b `
      <span class="event-avatar" style="--event-avatar-color: ${color}" title="${event.person}">
        ${person?.avatar
            ? b `<img src="${person.avatar}" alt="${event.person}" />`
            : b `${initial}`}
      </span>
    `;
    }
    _openWeatherMoreInfo(event) {
        event.stopPropagation();
        if (!this.weatherEntity)
            return;
        const moreInfoEvent = new Event("hass-more-info", {
            bubbles: true,
            composed: true,
        });
        moreInfoEvent.detail = { entityId: this.weatherEntity };
        this.dispatchEvent(moreInfoEvent);
    }
};
AuroraCalendarMonth.styles = i$8 `
    ${eventAppearanceCss}
    ${dayMediaCss}
    :host {
      display: block;
      height: 100%;
    }

    .month-grid {
      display: flex;
      flex-direction: column;
      height: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      overflow: hidden;
      box-shadow:
        inset 0 -1px 0 var(--divider-color, #e0e0e0),
        inset 0 0 0 1px var(--divider-color, #e0e0e0);
    }

    .col-headers {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      background: var(--secondary-background-color);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    .col-header {
      text-align: center;
      padding: 8px 0 6px;
      font-size: var(--aurora-month-weekday-font-size);
      font-weight: var(--aurora-month-weekday-font-weight);
      font-family: var(--aurora-month-weekday-font-family, inherit);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--secondary-text-color);
    }

    .cells {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      grid-auto-rows: 1fr;
      flex: 1;
      min-height: 0;
    }

    .cell {
      min-height: 72px;
      padding: 6px;
      border-right: 1px solid var(--divider-color, #e0e0e0);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
    }

    .events-wrap {
      position: relative;
      flex: 1;
      min-height: 0;
    }

    .events-scroll {
      height: 100%;
      flex: 1;
      overflow-y: auto;
      min-height: 0;
      scrollbar-width: none;
      overscroll-behavior: contain;
      overflow-anchor: none;
      padding-bottom: 18px;
      --fade-top-offset: 0px;
      --fade-top-size: 12px;
      --fade-bottom-size: 22px;
    }

    .wall-grid .cell { min-height: 0; padding-block: 4px; }
    .wall-grid .cells, .wall-grid .col-headers { grid-template-columns: repeat(7, minmax(0, 1fr)); }
    .wall-grid .cell, .wall-grid .col-header { min-width: 0; }
    .wall-grid .day-meta { min-height: 38px; margin-bottom: 2px; }
    .wall-grid .all-day-label { display: none; }
    .wall-grid .events-scroll {
      position: absolute;
      inset: 0;
      height: auto;
      isolation: isolate;
      overflow: clip;
      padding-bottom: 0;
      mask-image: none !important;
    }
    .wall-grid .all-day-stack { position: relative; top: auto; transform: none; }
    .wall-grid .chip {
      box-sizing: border-box;
      min-height: 24px;
      padding-block: 2px;
      margin-bottom: 2px;
    }
    .wall-grid .chip.all-day-chip { min-height: 24px; padding-block: 2px; }
    .wall-grid [data-wall-omitted] { visibility: hidden; }
    .wall-overflow {
      position: absolute;
      inset: auto 0 0;
      z-index: 1;
      height: 18px;
      padding: 0;
      border: 0;
      background: var(--card-background-color, #fff);
      font-size: 12px;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .wall-overflow[hidden] { display: none; }

    @media (hover: none) and (pointer: coarse) {
      .wall-overflow { height: 24px; }
    }

    .events-scroll.can-scroll-down {
      -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - var(--fade-bottom-size)), transparent);
      mask-image: linear-gradient(to bottom, #000 calc(100% - var(--fade-bottom-size)), transparent);
    }

    .events-scroll.can-scroll-up {
      -webkit-mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 100%
      );
      mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 100%
      );
    }

    .events-scroll.can-scroll-up.can-scroll-down {
      -webkit-mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 calc(100% - var(--fade-bottom-size)),
        transparent
      );
      mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 calc(100% - var(--fade-bottom-size)),
        transparent
      );
    }

    .events-scroll::-webkit-scrollbar {
      display: none;
    }

    .all-day-stack {
      --all-day-shift: 0px;
      --all-day-collapse: 0px;
      --all-day-progress: 0;
      position: sticky;
      top: 0;
      z-index: 3;
      padding: 0 0 4px;
      margin: 0;
      margin-bottom: calc(var(--all-day-collapse, 0px) * -1);
      background: transparent;
      transform: translateY(var(--all-day-shift, 0px));
      transition: none;
      will-change: transform, margin-bottom;
    }

    .events-scroll.all-day-static .all-day-stack {
      position: relative;
      top: auto;
      z-index: 1;
      margin-bottom: 0;
      transform: none;
      will-change: auto;
    }

    .all-day-label {
      margin: 0 0 2px 2px;
      color: var(--secondary-text-color);
      font-size: 0.58rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      line-height: 1;
      text-transform: uppercase;
    }

    .cell:nth-child(7n) {
      border-right: none;
    }

    .cell.other-month .day-num {
      color: var(--disabled-text-color, #bbb);
    }

    .cell.other-month .day-meta,
    .cell.other-month .events-wrap {
      opacity: 0.48;
    }

    .day-num {
      font-size: var(--aurora-month-day-font-size);
      font-weight: var(--aurora-month-day-font-weight);
      font-family: var(--aurora-month-day-font-family, inherit);
      width: 1.4em;
      height: 1.4em;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      color: var(--primary-text-color);
      line-height: 1;
    }

    .cell::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: var(--aurora-day-tint, transparent);
      box-shadow: inset 0 0 0 var(--aurora-day-border-width, 0px) var(--aurora-day-border, transparent);
    }

    .day-meta {
      position: relative;
      min-height: 42px;
      margin-bottom: 6px;
      min-width: 0;
    }

    .day-num.circle {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border-radius: 6px;
    }

    button.day-num {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
    }

    button.day-num.clickable:hover:not(.circle) {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.08));
    }

    button.day-num.clickable.circle:hover {
      filter: brightness(1.1);
    }

    .chip {
      display: block;
      position: relative;
      min-height: 34px;
      padding: var(--aurora-event-padding, 4px 26px 4px 6px);
      border-radius: var(--aurora-rule-radius, var(--aurora-event-radius, 7px));
      margin-bottom: 4px;
      overflow: hidden;
      line-height: 1.18;
      box-shadow: var(--aurora-event-shadow, 0 1px 2px rgba(0, 0, 0, 0.16));
      cursor: pointer;
      background: var(--aurora-chip-bg);
      border-left: var(--aurora-rule-border-width, var(--aurora-event-border-width, 4px)) solid var(--aurora-chip-border-color);
      color: var(--aurora-chip-fg);
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
    }

    .chip.all-day-chip {
      min-height: 0;
      height: 28px;
      padding-top: 3px;
      padding-bottom: 3px;
      margin-bottom: 2px;
      font-size: var(--aurora-event-font-size);
      line-height: 1.05;
    }

    .wrap-titles .chip.all-day-chip {
      height: auto;
      min-height: 28px;
      overflow: visible;
    }

    .all-day-stack .chip.all-day-chip:last-child {
      margin-bottom: 0;
    }

    .chip.under-all-day {
      opacity: calc(var(--under-all-day-opacity, 0.18) * var(--aurora-rule-opacity, 1)) !important;
      filter: saturate(0.55);
    }

    .chip.under-all-day-hidden {
      pointer-events: none;
    }

    .chip.all-day-chip .event-avatar {
      width: 20px;
      height: 20px;
      font-size: 0.58rem;
    }

    .chip-title,
    .chip-time {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .chip-title {
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
      font-weight: var(--aurora-event-font-weight);
      line-height: var(--aurora-event-line-height);
      letter-spacing: var(--aurora-event-letter-spacing);
    }

    .chip-time {
      margin-top: 2px;
      font-size: var(--aurora-event-time-font-size);
      font-weight: var(--aurora-event-time-font-weight);
      font-family: var(--aurora-event-font-family, inherit);
      opacity: 0.82;
    }

    .chip.dim {
      opacity: calc(0.38 * var(--aurora-rule-opacity, 1));
    }

    .event-avatar {
      position: absolute;
      right: 5px;
      bottom: 4px;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--event-avatar-color, var(--primary-color));
      border: 1.5px solid rgba(255, 255, 255, 0.72);
      color: #fff;
      font-size: 0.58rem;
      font-weight: 900;
      overflow: hidden;
      box-sizing: border-box;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }

    .event-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .weather-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: calc(100% - 44px);
      position: absolute;
      top: 0;
      right: 0;
      height: 38px;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font: inherit;
      font-weight: 600;
      overflow: hidden;
      cursor: pointer;
    }

    .weather-pill img {
      width: 38px;
      height: 38px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .weather-temps {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1px;
      font-size: 0.68rem;
      font-weight: 700;
      line-height: 1;
      text-align: right;
      white-space: nowrap;
    }

    .weather-temps span {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .month-grid.no-grid {
      box-shadow: none;
    }

    .month-grid.no-grid .col-headers,
    .month-grid.no-grid .cell {
      border-right-color: transparent;
      border-bottom-color: transparent;
    }

    @media (max-width: 540px) {
      .wall-grid .cell { padding: 2px; }
      .wall-grid .day-meta { min-height: 22px; }
      .wall-grid .day-num { font-size: min(var(--aurora-month-day-font-size), 16px); }
      .wall-grid .col-header { font-size: min(var(--aurora-month-weekday-font-size), 10px); }
      .wall-grid .chip {
        min-height: 24px;
        padding: 2px 3px;
        box-sizing: border-box;
      }
      .wall-grid .chip.all-day-chip { height: auto; min-height: 24px; }
      .wall-grid .chip .chip-title {
        display: block;
        font-size: var(--aurora-fitted-title-size, min(var(--aurora-event-font-size), 12px));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .wall-grid .event-avatar { display: none; }
    }

  `;
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "events", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "start", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "end", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "currentMonth", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "currentYear", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "config", void 0);
__decorate([
    n$5({ type: Boolean })
], AuroraCalendarMonth.prototype, "dimOtherMonths", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "weekStart", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "weatherByDate", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "weatherEntity", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "locale", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "persons", void 0);
__decorate([
    n$5({ type: Boolean })
], AuroraCalendarMonth.prototype, "dayClickable", void 0);
__decorate([
    n$5({ type: Boolean })
], AuroraCalendarMonth.prototype, "wallDisplay", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "family", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarMonth.prototype, "hass", void 0);
AuroraCalendarMonth = __decorate([
    t$3("aurora-calendar-month")
], AuroraCalendarMonth);

function sameDay$1(a, b) {
    return (a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate());
}
function fillsFullDay(event, day) {
    if (event.all_day)
        return true;
    const s = new Date(event.start);
    const en = new Date(event.end);
    const dayStart = new Date(day);
    dayStart.setHours(0, 0, 0, 0);
    const nextDay = new Date(day);
    nextDay.setHours(24, 0, 0, 0);
    return s <= dayStart && en >= nextDay;
}
function fmtTime$1(d, format) {
    if (format === "24h") {
        return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
    }
    const h = d.getHours() % 12 || 12;
    const m = d.getMinutes();
    const ap = d.getHours() >= 12 ? "pm" : "am";
    return m ? `${h}:${m.toString().padStart(2, "0")}${ap}` : `${h}${ap}`;
}
function fmtTimeRange(event, format, locale) {
    const s = new Date(event.start);
    const en = new Date(event.end);
    const startT = fmtTime$1(s, format);
    const endT = fmtTime$1(en, format);
    if (sameDay$1(s, en)) {
        return `${startT} - ${endT}`;
    }
    const dateOpts = { month: "numeric", day: "numeric" };
    const sD = s.toLocaleDateString(locale, dateOpts);
    const enD = en.toLocaleDateString(locale, dateOpts);
    return `${sD} ${startT} - ${enD} ${endT}`;
}
let AuroraCalendarWeekBox = class AuroraCalendarWeekBox extends i$5 {
    constructor() {
        super();
        this.events = [];
        this.days = [];
        this.weatherByDate = {};
        this.weatherEntity = "";
        this.locale = "en";
        this.persons = [];
        this.dayClickable = false;
        this._autoScrollKey = "";
        this._eventAppearance = new Map();
        new EventTitleFit(this, ".week-box-grid", ".day-cell:first-child");
    }
    updated() {
        this._applyAppearanceVars();
        this._syncScrollFades();
        this._autoScrollCurrentDayEvents();
    }
    _applyAppearanceVars() {
        if (!this.config)
            return;
        applyTypography(this, this.config, "event_");
    }
    render() {
        const now = new Date();
        this._eventAppearance = eventAppearanceMap(this.events, this.config.event_styles, now);
        const today = localToday();
        const days = this.days.slice(0, 7);
        const nextWeekLabel = this._nextWeekLabel(days);
        return b `
      <div class="week-box-grid ${this.config.show_calendar_grid_lines ? "" : "no-grid"} ${this.config.wrap_event_titles ? "wrap-titles" : ""}">
        ${days.map((day) => {
            const isToday = sameDay$1(day, today);
            const isPast = day < today && !isToday;
            const events = this._eventsOn(day);
            const grouped = this._groupEvents(events, day);
            const focusEventId = isToday ? this._focusEventId(events, day) : "";
            const weather = this.weatherByDate[dateKey(day)];
            const temps = weather ? weatherTempParts(weather) : null;
            return b `
            <div class="day-cell ${isToday ? "today" : ""} ${isPast ? "past" : ""}">
              <div class="day-heading">
                <div class="date-wrap">
                  ${this.dayClickable
                ? b `<button
                        class="date-num clickable ${isToday ? "circle" : ""}"
                        aria-label=${t$2(this.locale, "tapDayAria")}
                        @click=${() => this._selectDay(day)}
                      >${day.getDate()}</button>`
                : b `<span class="date-num ${isToday ? "circle" : ""}">${day.getDate()}</span>`}
                  <span class="day-label">
                    <span class="dow">${formatWeekday(this.locale, day, "long")}</span>
                    <span class="month-lbl">${formatMonth(this.locale, day, "short")}</span>
                  </span>
                </div>
                ${weather ? b `
                  <button
                    class="weather-pill"
                    title="${weather.condition}"
                    aria-label=${t$2(this.locale, "openWeatherForecast")}
                    @click=${this._openWeatherMoreInfo}
                  >
                    <span class="weather-temps">
                      <span>${t$2(this.locale, "hi")}: ${temps?.high || "--"}</span>
                      <span>${t$2(this.locale, "lo")}: ${temps?.low || "--"}</span>
                    </span>
                    <img src=${weatherSvgUrl(weather.condition, this.config.weather_icon_style)} alt="${weather.condition}" />
                  </button>
                ` : ""}
              </div>
              <div class="events-wrap">
                <div
                  class="events-scroll"
                  data-current-day=${isToday ? "true" : "false"}
                  @scroll=${this._handleEventScroll}
                >
                ${grouped.allDay.length ? b `
                  <div class="all-day-stack ${focusEventId ? "yields-to-focus" : ""}">
                    <div class="all-day-label">All day</div>
                    ${grouped.allDay.map((e) => this._renderEventChip(e, focusEventId, true))}
                  </div>
                ` : ""}
                ${grouped.expiredTimed.map((e) => this._renderEventChip(e, focusEventId, false))}
                ${grouped.activeTimed.map((e) => this._renderEventChip(e, focusEventId, false))}
                </div>
              </div>
            </div>
          `;
        })}
        <button
          class="empty-action"
          type="button"
          title=${t$2(this.locale, "nextWeek")}
          aria-label=${t$2(this.locale, "nextWeek")}
          @click=${this._handleEmptyClick}
        >
          <span class="empty-title">${t$2(this.locale, "nextWeek")}</span>
          <span class="empty-date">${nextWeekLabel}</span>
        </button>
      </div>
    `;
    }
    _handleEmptyClick() {
        this.dispatchEvent(new CustomEvent("week-empty-click", {
            bubbles: true,
            composed: true,
        }));
    }
    _nextWeekLabel(days) {
        if (days.length === 0)
            return "";
        const start = new Date(days[0]);
        start.setDate(start.getDate() + 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return formatFullWeekRange(this.locale, start, end);
    }
    _eventsOn(day) {
        return this.events
            .filter((e) => {
            if (this._eventAppearance.get(e)?.hide)
                return false;
            if (e.all_day) {
                const s = new Date(e.start + "T00:00:00");
                const en = new Date(e.end + "T00:00:00");
                return s <= day && day < en;
            }
            // Timed: show on any day the event spans (cross-midnight and multi-day)
            const s = new Date(e.start);
            const en = new Date(e.end);
            const dayStart = new Date(day);
            dayStart.setHours(0, 0, 0, 0);
            const dayEnd = new Date(day);
            dayEnd.setHours(23, 59, 59, 999);
            return s <= dayEnd && en > dayStart;
        })
            .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
    }
    _renderEventChip(e, focusEventId, asAllDay) {
        const appearance = this._eventAppearance.get(e);
        const concluded = eventHasConcluded(e);
        const dim = this.config.dim_past_events && concluded;
        const time = this.config.show_event_time && !appearance?.hide_time && !e.all_day && !asAllDay
            ? fmtTimeRange(e, this.config.time_format, this.locale)
            : "";
        const avatar = this._personAvatar(e);
        return b `
      <div
        class="chip aurora-event-chip ${cornerIconClass(appearance)} ${e.all_day ? "all-day-chip" : ""} ${dim ? "dim" : ""}"
        data-focus-event=${e.id === focusEventId ? "true" : "false"}
        data-event-concluded=${concluded ? "true" : "false"}
        @click=${() => this._openEvent(e)}
        style="${o$2(eventChipStyle(e, appearance))}"
      >
        <div class="chip-title" data-event-title=${e.title}>${eventTitle(e.title, appearance)}</div>
        ${time ? b `<div class="chip-time">${time}</div>` : ""}
        ${avatar}
      </div>
    `;
    }
    _handleEventScroll(event) {
        this._updateScrollFade(event.currentTarget);
    }
    _syncScrollFades() {
        this.shadowRoot
            ?.querySelectorAll(".events-scroll")
            .forEach((el) => this._updateScrollFade(el));
    }
    _updateScrollFade(el) {
        const canScrollUp = el.scrollTop > 1;
        const canScrollDown = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
        el.classList.toggle("can-scroll-up", canScrollUp);
        el.classList.toggle("can-scroll-down", canScrollDown);
        this._updateAllDayStickiness(el);
        this._updateFadeOffset(el);
        this._updateUnderAllDayDimming(el);
    }
    _updateAllDayStickiness(el) {
        const stack = el.querySelector(".all-day-stack.yields-to-focus");
        const target = el.querySelector('.chip[data-focus-event="true"]');
        if (!stack || !target) {
            // Today: keep sticky (no focus event yet, or no timed events). Non-today: always static.
            if (el.dataset.currentDay === "true") {
                el.classList.remove("all-day-static");
            }
            else {
                el.classList.add("all-day-static");
            }
            el.querySelectorAll(".all-day-stack").forEach((stackEl) => {
                stackEl.style.setProperty("--all-day-shift", "0px");
                stackEl.style.setProperty("--all-day-collapse", "0px");
                stackEl.style.setProperty("--all-day-progress", "0");
                stackEl.style.pointerEvents = "auto";
            });
            return;
        }
        if (this.config.keep_all_day_events_visible) {
            el.classList.remove("all-day-static");
            stack.style.setProperty("--all-day-shift", "0px");
            stack.style.setProperty("--all-day-collapse", "0px");
            stack.style.setProperty("--all-day-progress", "0");
            stack.style.pointerEvents = "auto";
            return;
        }
        const stackHeight = Math.max(1, stack.offsetHeight);
        const targetCollisionPoint = Math.max(0, target.offsetTop - stackHeight - 1);
        const targetHasReachedAllDay = el.scrollTop >= targetCollisionPoint;
        // Size-based fallback is disabled while we validate the collision-based flow.
        const needsStaticFlow = targetHasReachedAllDay;
        if (needsStaticFlow) {
            el.classList.add("all-day-static");
            stack.style.setProperty("--all-day-shift", "0px");
            stack.style.setProperty("--all-day-collapse", "0px");
            stack.style.setProperty("--all-day-progress", "0");
            stack.style.pointerEvents = "auto";
            return;
        }
        el.classList.remove("all-day-static");
        stack.style.setProperty("--all-day-shift", "0px");
        stack.style.setProperty("--all-day-collapse", "0px");
        stack.style.setProperty("--all-day-progress", "0");
        stack.style.pointerEvents = "auto";
    }
    _updateFadeOffset(el) {
        const stack = el.querySelector(".all-day-stack");
        const rawProgress = stack ? Number(stack.style.getPropertyValue("--all-day-progress") || "0") : 1;
        const progress = Number.isFinite(rawProgress) ? rawProgress : 1;
        const offset = stack && getComputedStyle(stack).position === "sticky"
            ? Math.max(0, stack.offsetHeight * (1 - progress) - 2)
            : 0;
        el.style.setProperty("--fade-top-offset", `${offset}px`);
    }
    _updateUnderAllDayDimming(el) {
        const stack = el.querySelector(".all-day-stack");
        const stackIsSticky = stack &&
            !el.classList.contains("all-day-static") &&
            getComputedStyle(stack).position === "sticky";
        const stackHeight = stackIsSticky ? stack.offsetHeight : 0;
        el.querySelectorAll(".chip:not(.all-day-chip)").forEach((chip) => {
            const top = chip.offsetTop - el.scrollTop;
            const bottom = top + chip.offsetHeight;
            const chipHeight = Math.max(1, chip.offsetHeight);
            const fadeStartTop = stackHeight - chipHeight * 0.25;
            const fullyHiddenTop = stackHeight - chipHeight;
            if (stackHeight <= 0 || bottom <= 0 || top >= fadeStartTop) {
                chip.classList.remove("under-all-day");
                chip.classList.remove("under-all-day-hidden");
                chip.style.removeProperty("--under-all-day-opacity");
                return;
            }
            const baseOpacity = chip.classList.contains("dim") ? 0.35 : 1;
            const ratio = bottom <= stackHeight
                ? 1
                : Math.min(1, Math.max(0, (fadeStartTop - top) / Math.max(1, fadeStartTop - fullyHiddenTop)));
            const opacity = ratio >= 1 ? 0 : Math.max(0.06, baseOpacity * (1 - ratio * 0.94));
            chip.classList.add("under-all-day");
            chip.classList.toggle("under-all-day-hidden", opacity === 0);
            chip.style.setProperty("--under-all-day-opacity", opacity.toFixed(2));
        });
    }
    _autoScrollCurrentDayEvents() {
        const today = localToday();
        const events = this._eventsOn(today);
        const focusEventId = this._focusEventId(events, today);
        const key = `${dateKey(today)}|${focusEventId}|${events.map((event) => event.id).join(",")}`;
        if (!focusEventId || key === this._autoScrollKey)
            return;
        requestAnimationFrame(() => {
            const scroll = this.shadowRoot?.querySelector('.events-scroll[data-current-day="true"]');
            const target = scroll?.querySelector('.chip[data-focus-event="true"]');
            if (!scroll || !target)
                return;
            const allDayStack = scroll.querySelector(".all-day-stack");
            const shouldReserveAllDaySpace = allDayStack && !target.classList.contains("all-day-chip");
            const scrollOffset = shouldReserveAllDaySpace
                ? allDayStack.offsetHeight + 6
                : 4;
            scroll.scrollTop = Math.max(0, target.offsetTop - scrollOffset);
            this._autoScrollKey = key;
            this._updateScrollFade(scroll);
        });
    }
    _focusEventId(events, day) {
        if (events.length === 0)
            return "";
        // Exclude events rendered as all-day chips (either native all-day or spanning the full day),
        // since their offsetTop is relative to the sticky stack, not the scroll container.
        const timed = events.filter((event) => !event.all_day && !fillsFullDay(event, day));
        return timed.find((event) => !eventHasConcluded(event))?.id || "";
    }
    _groupEvents(events, day) {
        return {
            allDay: events.filter((event) => fillsFullDay(event, day)),
            expiredTimed: events.filter((event) => !fillsFullDay(event, day) && eventHasConcluded(event)),
            activeTimed: events.filter((event) => !fillsFullDay(event, day) && !eventHasConcluded(event)),
        };
    }
    _openEvent(event) {
        this.dispatchEvent(new CustomEvent("aurora-event-open", {
            detail: { event },
            bubbles: true,
            composed: true,
        }));
    }
    _selectDay(day) {
        this.dispatchEvent(new CustomEvent("aurora-day-select", {
            detail: { date: day },
            bubbles: true,
            composed: true,
        }));
    }
    _personAvatar(event) {
        const person = this.persons.find((p) => p.person === event.person);
        const color = person?.color || event.color;
        const initial = (person?.person || event.person || "?").charAt(0).toUpperCase();
        return b `
      <span class="event-avatar" style="--event-avatar-color: ${color}" title="${event.person}">
        ${person?.avatar
            ? b `<img src="${person.avatar}" alt="${event.person}" />`
            : b `${initial}`}
      </span>
    `;
    }
    _openWeatherMoreInfo(event) {
        event.stopPropagation();
        if (!this.weatherEntity)
            return;
        const moreInfoEvent = new Event("hass-more-info", {
            bubbles: true,
            composed: true,
        });
        moreInfoEvent.detail = { entityId: this.weatherEntity };
        this.dispatchEvent(moreInfoEvent);
    }
};
AuroraCalendarWeekBox.styles = i$8 `
    ${eventAppearanceCss}
    :host {
      display: block;
      height: 100%;
    }

    .week-box-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-template-rows: repeat(2, minmax(0, 1fr));
      height: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      overflow: hidden;
      box-shadow:
        inset 0 -1px 0 var(--divider-color, #e0e0e0),
        inset 0 0 0 1px var(--divider-color, #e0e0e0);
    }

    .day-cell,
    .empty-action {
      min-height: 0;
      border-right: 1px solid var(--divider-color, #e0e0e0);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      box-sizing: border-box;
    }

    .day-cell:nth-child(4n),
    .empty-action {
      border-right: none;
    }

    .day-cell {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding: 10px;
      position: relative;
    }

    .day-heading {
      position: relative;
      min-height: 54px;
      margin-bottom: 10px;
      min-width: 0;
    }

    .date-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      padding-right: 112px;
    }

    .dow {
      font-size: 1.05rem;
      font-weight: 700;
      letter-spacing: 0.01em;
      line-height: 1;
      color: var(--secondary-text-color);
    }

    .day-label {
      display: flex;
      flex-direction: column;
      gap: 0;
      min-width: 0;
    }

    .date-num {
      width: 1.3em;
      height: 1.3em;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      color: var(--primary-text-color);
      font-size: var(--aurora-day-num-font-size, 2.5rem);
      font-weight: 800;
      line-height: 1;
    }

    .date-num.circle {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 700;
    }

    button.date-num {
      background: none;
      border: none;
      font-family: inherit;
      cursor: pointer;
      padding: 0;
    }

    button.date-num.clickable:hover:not(.circle) {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.08));
    }

    button.date-num.clickable.circle:hover {
      filter: brightness(1.1);
    }

    .month-lbl {
      font-size: 0.88rem;
      line-height: 1.2;
      color: var(--secondary-text-color);
    }

    .events-wrap {
      position: relative;
      flex: 1;
      min-height: 0;
    }

    .events-scroll {
      height: 100%;
      overflow-y: auto;
      min-height: 0;
      scrollbar-width: none;
      overscroll-behavior: contain;
      overflow-anchor: none;
      padding-bottom: 22px;
      --fade-top-offset: 0px;
      --fade-top-size: 14px;
      --fade-bottom-size: 28px;
    }

    .events-scroll.can-scroll-down {
      -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - var(--fade-bottom-size)), transparent);
      mask-image: linear-gradient(to bottom, #000 calc(100% - var(--fade-bottom-size)), transparent);
    }

    .events-scroll.can-scroll-up {
      -webkit-mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 100%
      );
      mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 100%
      );
    }

    .events-scroll.can-scroll-up.can-scroll-down {
      -webkit-mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 calc(100% - var(--fade-bottom-size)),
        transparent
      );
      mask-image: linear-gradient(
        to bottom,
        #000 0,
        #000 var(--fade-top-offset),
        transparent var(--fade-top-offset),
        #000 calc(var(--fade-top-offset) + var(--fade-top-size)),
        #000 calc(100% - var(--fade-bottom-size)),
        transparent
      );
    }

    .events-scroll::-webkit-scrollbar {
      display: none;
    }

    .all-day-stack {
      --all-day-shift: 0px;
      --all-day-collapse: 0px;
      --all-day-progress: 0;
      position: sticky;
      top: 0;
      z-index: 3;
      padding: 0 0 4px;
      margin: 0;
      margin-bottom: calc(var(--all-day-collapse, 0px) * -1);
      background: transparent;
      transform: translateY(var(--all-day-shift, 0px));
      transition: none;
      will-change: transform, margin-bottom;
    }

    .events-scroll.all-day-static .all-day-stack {
      position: relative;
      top: auto;
      z-index: 1;
      margin-bottom: 0;
      transform: none;
      will-change: auto;
    }

    .all-day-label {
      margin: 0 0 2px 2px;
      color: var(--secondary-text-color);
      font-size: 0.62rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      line-height: 1;
      text-transform: uppercase;
    }

    .chip {
      display: block;
      position: relative;
      min-height: 40px;
      padding: var(--aurora-event-padding, 5px 30px 5px 7px);
      border-radius: var(--aurora-rule-radius, var(--aurora-event-radius, 8px));
      margin-bottom: 5px;
      overflow: hidden;
      line-height: 1.18;
      box-shadow: var(--aurora-event-shadow, 0 1px 2px rgba(0, 0, 0, 0.16));
      cursor: pointer;
      background: var(--aurora-chip-bg);
      border-left: var(--aurora-rule-border-width, var(--aurora-event-border-width, 4px)) solid var(--aurora-chip-border-color);
      color: var(--aurora-chip-fg);
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
    }

    .chip.all-day-chip {
      min-height: 0;
      height: 30px;
      padding-top: 4px;
      padding-bottom: 4px;
      margin-bottom: 2px;
      font-size: var(--aurora-event-font-size);
      line-height: 1.05;
    }

    .wrap-titles .chip.all-day-chip {
      height: auto;
      min-height: 28px;
      overflow: visible;
    }

    .all-day-stack .chip.all-day-chip:last-child {
      margin-bottom: 0;
    }

    .chip.under-all-day {
      opacity: calc(var(--under-all-day-opacity, 0.18) * var(--aurora-rule-opacity, 1)) !important;
      filter: saturate(0.55);
    }

    .chip.under-all-day-hidden {
      pointer-events: none;
    }

    .chip.all-day-chip .event-avatar {
      width: 20px;
      height: 20px;
      font-size: 0.58rem;
    }

    .chip-title,
    .chip-time {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .chip-title {
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
      font-weight: var(--aurora-event-font-weight);
      line-height: var(--aurora-event-line-height);
      letter-spacing: var(--aurora-event-letter-spacing);
    }

    .chip-time {
      margin-top: 2px;
      font-size: var(--aurora-event-time-font-size);
      font-weight: var(--aurora-event-time-font-weight);
      font-family: var(--aurora-event-font-family, inherit);
      opacity: 0.82;
    }

    .chip.dim {
      opacity: calc(0.38 * var(--aurora-rule-opacity, 1));
    }

    .event-avatar {
      position: absolute;
      right: 6px;
      bottom: 5px;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--event-avatar-color, var(--primary-color));
      border: 1.5px solid rgba(255, 255, 255, 0.72);
      color: #fff;
      font-size: 0.62rem;
      font-weight: 900;
      overflow: hidden;
      box-sizing: border-box;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }

    .event-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .empty-action {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 0;
      transition: background 0.15s, color 0.15s;
    }

    .empty-action:hover,
    .empty-action:focus-visible {
      background: transparent;
      color: var(--primary-color);
      outline: none;
    }

    .empty-title {
      color: var(--primary-text-color);
      font-size: 1.08rem;
      font-weight: 700;
    }

    .empty-date {
      color: var(--secondary-text-color);
      font-size: 0.86rem;
      font-weight: 500;
    }

    .weather-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      max-width: 130px;
      position: absolute;
      top: 50%;
      right: 0;
      transform: translateY(-50%);
      height: 52px;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font: inherit;
      font-weight: 600;
      overflow: hidden;
      cursor: pointer;
    }

    .weather-pill img {
      width: 52px;
      height: 52px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .weather-temps {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2px;
      font-size: 0.78rem;
      font-weight: 700;
      line-height: 1;
      text-align: right;
      white-space: nowrap;
    }

    .weather-temps span {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .week-box-grid.no-grid {
      box-shadow: none;
    }

    .week-box-grid.no-grid .day-cell,
    .week-box-grid.no-grid .empty-action {
      border-right-color: transparent;
      border-bottom-color: transparent;
    }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "events", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "days", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "config", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "weatherByDate", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "weatherEntity", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "locale", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarWeekBox.prototype, "persons", void 0);
__decorate([
    n$5({ type: Boolean })
], AuroraCalendarWeekBox.prototype, "dayClickable", void 0);
AuroraCalendarWeekBox = __decorate([
    t$3("aurora-calendar-week-box")
], AuroraCalendarWeekBox);

const HOUR_H = 64; // px per hour
function sameDay(a, b) {
    return (a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate());
}
function fmtTime(d, format) {
    if (format === "24h") {
        return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
    }
    const h = d.getHours() % 12 || 12;
    const m = d.getMinutes();
    const ap = d.getHours() >= 12 ? "pm" : "am";
    return m ? `${h}:${m.toString().padStart(2, "0")}${ap}` : `${h}${ap}`;
}
function fmtHour(h, format) {
    if (format === "24h") {
        return `${h.toString().padStart(2, "0")}:00`;
    }
    const hour = h % 24;
    if (hour === 0)
        return "12am";
    if (hour === 12)
        return "12pm";
    return hour > 12 ? `${hour - 12}pm` : `${hour}am`;
}
let AuroraCalendarTimeGrid = class AuroraCalendarTimeGrid extends i$5 {
    constructor() {
        super();
        this.events = [];
        this.days = [];
        this.weatherByDate = {};
        this.weatherEntity = "";
        this.locale = "en";
        this.persons = [];
        this.autoScrollToNow = false;
        this._scrollbarGutter = -1;
        this._autoScrollKey = "";
        this._eventAppearance = new Map();
        this._drag = null;
        this._pendingMove = null;
        this._suppressClickEventId = "";
        this._handleDragPointerMove = (pointerEvent) => {
            const drag = this._drag;
            if (!drag || pointerEvent.pointerId !== drag.pointerId)
                return;
            pointerEvent.preventDefault();
            const dx = pointerEvent.clientX - drag.startX;
            const dy = pointerEvent.clientY - drag.startY;
            const moved = drag.moved || Math.hypot(dx, dy) > 6;
            const preview = this._previewFromPointer(pointerEvent.clientX, pointerEvent.clientY, drag);
            this._drag = {
                ...drag,
                currentX: pointerEvent.clientX,
                currentY: pointerEvent.clientY,
                moved,
                previewDayIndex: preview.dayIndex,
                previewStartMin: preview.startMin,
            };
            this.requestUpdate();
        };
        this._handleDragPointerUp = (pointerEvent) => {
            const drag = this._drag;
            if (!drag || pointerEvent.pointerId !== drag.pointerId)
                return;
            pointerEvent.preventDefault();
            this._teardownDragListeners(pointerEvent.pointerId);
            if (!drag.moved) {
                this._drag = null;
                return;
            }
            const preview = this._previewFromPointer(pointerEvent.clientX, pointerEvent.clientY, drag);
            const start = this._dateTimeFromPreview(preview.dayIndex, preview.startMin, drag.startHour);
            const end = new Date(start.getTime() + drag.durationMs);
            this._suppressClickEventId = drag.event.id;
            this._pendingMove = { event: drag.event, start, end };
            this._drag = null;
        };
        this._handleDragPointerCancel = (pointerEvent) => {
            const drag = this._drag;
            if (!drag || pointerEvent.pointerId !== drag.pointerId)
                return;
            this._teardownDragListeners(pointerEvent.pointerId);
            this._drag = null;
        };
        this._cancelPendingMove = () => {
            this._pendingMove = null;
        };
        this._confirmPendingMove = () => {
            const move = this._pendingMove;
            if (!move)
                return;
            this._pendingMove = null;
            this.dispatchEvent(new CustomEvent("aurora-event-move", {
                detail: {
                    event: move.event,
                    start: move.start.toISOString(),
                    end: move.end.toISOString(),
                },
                bubbles: true,
                composed: true,
            }));
        };
        new EventTitleFit(this, ".tg-cols", ".tg-inner, .tg-scroll, .tg-allday-cols");
    }
    connectedCallback() {
        super.connectedCallback();
        // Redraw every minute so the current-time bar stays accurate
        this._timer = setInterval(() => this.requestUpdate(), 60000);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        clearInterval(this._timer);
        this._scrollbarRo?.disconnect();
    }
    firstUpdated() {
        const scroll = this.shadowRoot?.querySelector(".tg-scroll");
        if (!scroll)
            return;
        this._scrollbarRo = new ResizeObserver(() => this._syncScrollbarGutter());
        this._scrollbarRo.observe(scroll);
        this._syncScrollbarGutter();
    }
    updated() {
        this._applyAppearanceVars();
        this._syncScrollbarGutter();
        this._autoScrollToCurrentTime();
    }
    _applyAppearanceVars() {
        if (!this.config)
            return;
        applyTypography(this, this.config, "event_");
    }
    _syncScrollbarGutter() {
        const scroll = this.shadowRoot?.querySelector(".tg-scroll");
        if (!scroll)
            return;
        const gutter = Math.max(0, scroll.offsetWidth - scroll.clientWidth);
        if (gutter === this._scrollbarGutter)
            return;
        this._scrollbarGutter = gutter;
        this.style.setProperty("--tg-scrollbar-gutter", `${gutter}px`);
    }
    _autoScrollToCurrentTime() {
        if (!this.autoScrollToNow || this.days.length === 0)
            return;
        const [startHour, endHour] = this._timeBounds(this.events.filter((event) => !event.all_day && !this._eventAppearance.get(event)?.hide));
        const key = [
            this.viewMode,
            this.days.map((day) => dateKey(day)).join(","),
            startHour,
            endHour,
        ].join("|");
        if (key === this._autoScrollKey)
            return;
        this._autoScrollKey = key;
        requestAnimationFrame(() => {
            const scroll = this.shadowRoot?.querySelector(".tg-scroll");
            if (!scroll)
                return;
            const now = new Date();
            const nowMin = (now.getHours() - startHour) * 60 + now.getMinutes();
            const windowMin = (endHour - startHour) * 60;
            let target = 0;
            if (nowMin >= windowMin) {
                target = scroll.scrollHeight - scroll.clientHeight;
            }
            else if (nowMin > 0) {
                target = nowMin * (HOUR_H / 60) - scroll.clientHeight * 0.28;
            }
            scroll.scrollTop = Math.max(0, Math.min(target, scroll.scrollHeight - scroll.clientHeight));
        });
    }
    render() {
        const today = localToday();
        this._eventAppearance = eventAppearanceMap(this.events, this.config.event_styles);
        const visible = this.events.filter((event) => !this._eventAppearance.get(event)?.hide);
        const allDay = visible.filter((e) => e.all_day);
        const timed = visible.filter((e) => !e.all_day);
        const hasAllDay = this.days.some((d) => allDay.some((e) => this._onDay(e, d)));
        const [startHour, endHour] = this._timeBounds(timed);
        const pxPerMin = HOUR_H / 60;
        const totalPx = (endHour - startHour) * HOUR_H;
        const hourCells = Array.from({ length: endHour - startHour }, (_, i) => i + startHour);
        const hourTicks = Array.from({ length: endHour - startHour + 1 }, (_, i) => i + startHour);
        const dayCount = Math.max(1, this.days.length);
        const drag = this._drag;
        const pendingMove = this._pendingMove;
        return b `
      <div class="tg-wrapper ${this.config.wrap_event_titles ? 'wrap-titles' : ''}"
        ?data-auto-fit=${this.config.event_font_auto_fit} style="--tg-day-count: ${dayCount}">

        <!-- ── Day header ── -->
        <div class="tg-header">
          <div class="tg-gutter"></div>
          <div class="tg-day-headers">
            ${this.days.map((day) => {
            const isToday = sameDay(day, today);
            const weather = this.weatherByDate[dateKey(day)];
            return b `
                <div class="tg-day-hdr ${isToday ? "today" : ""}">
                  <span class="dow">${formatWeekday(this.locale, day, "short")}</span>
                  <span class="date-num ${isToday ? "circle" : ""}">${day.getDate()}</span>
                  <span class="month-lbl">${formatMonth(this.locale, day, "short")}</span>
                  ${weather ? b `
                    <button
                      class="weather-pill"
                      title="${weather.condition}"
                      aria-label=${t$2(this.locale, "openWeatherForecast")}
                      @click=${this._openWeatherMoreInfo}
                    >
                      <img src=${weatherSvgUrl(weather.condition, this.config.weather_icon_style)} alt="${weather.condition}" />
                      <span>${weatherTempLabel(weather)}</span>
                    </button>
                  ` : A}
                </div>
              `;
        })}
          </div>
        </div>

        <!-- ── All-day strip ── -->
        ${hasAllDay ? b `
          <div class="tg-allday">
            <div class="tg-gutter tg-allday-lbl">${t$2(this.locale, "allDay")}</div>
            <div class="tg-allday-cols">
              ${this.days.map((day) => b `
                <div class="tg-allday-col">
                  ${allDay
            .filter((e) => this._onDay(e, day))
            .map((e) => {
            const appearance = this._eventAppearance.get(e);
            const dim = this.config.dim_past_events && eventHasConcluded(e);
            const avatar = this._personAvatar(e);
            return b `
                        <div
                          class="allday-chip aurora-event-chip ${cornerIconClass(appearance)} ${dim ? "dim" : ""}"
                          @click=${() => this._openEvent(e)}
                          style="${o$2(eventChipStyle(e, appearance))}"
                          title="${e.title}"
                        >
                          <span data-event-title=${e.title}>${eventTitle(e.title, appearance)}</span>
                          ${avatar}
                        </div>
                      `;
        })}
                </div>
              `)}
            </div>
          </div>
        ` : A}

        <!-- ── Scrollable time body ── -->
        <div class="tg-scroll">
          <div class="tg-inner" style="height:${totalPx}px">

            <!-- Hour labels -->
            <div class="tg-gutter tg-time-gutter">
              ${hourTicks.map((h, i) => b `
                <div
                  class="hour-lbl ${i === 0 ? "first" : i === hourTicks.length - 1 ? "last" : ""}"
                  style="top:${i * HOUR_H}px"
                >${fmtHour(h, this.config.time_format)}</div>
              `)}
            </div>

            <!-- Day columns -->
            <div class="tg-cols">
              ${this.days.map((day) => {
            const isToday = sameDay(day, today);
            const isPast = day < today && !isToday;
            const placed = this._layout(timed.filter((e) => this._onDay(e, day)), day, startHour, endHour, pxPerMin);
            const nowPx = isToday ? this._nowPx(startHour, endHour, pxPerMin) : null;
            return b `
                  <div class="tg-day-col ${isToday ? "today-col" : ""} ${isPast ? "past-col" : ""}">

                    <!-- Grid lines -->
                    ${hourTicks.map((_, i) => b `
                      <div class="hline"      style="top:${i * HOUR_H}px"></div>
                    `)}
                    ${hourCells.map((_, i) => b `
                      <div class="hline half" style="top:${i * HOUR_H + HOUR_H / 2}px"></div>
                    `)}

                    <!-- Events -->
                    ${placed.map((p) => {
                const dim = this.config.dim_past_events && eventHasConcluded(p.event);
                const appearance = this._eventAppearance.get(p.event);
                const showT = this.config.show_event_time && !appearance?.hide_time;
                const s = new Date(p.event.start);
                const en = new Date(p.event.end);
                const avatar = this._personAvatar(p.event);
                const timeStr = showT
                    ? `${fmtTime(s, this.config.time_format)} – ${fmtTime(en, this.config.time_format)}`
                    : "";
                const isDragging = drag?.event.id === p.event.id;
                const showTimeRow = p.height > 38 && !!timeStr;
                const titleLines = this._titleLines(p.height, showTimeRow, appearance?.font_size);
                return b `
                        <div
                          class="ev-block aurora-event-chip ${cornerIconClass(appearance)} ${dim ? "dim" : ""} ${p.event.canDragEdit ? "can-drag" : ""} ${isDragging ? "drag-source" : ""}"
                          @pointerdown=${(event) => this._handleEventPointerDown(event, p.event, startHour, endHour)}
                          @click=${() => this._handleEventClick(p.event)}
                          style="${o$2({
                    ...eventChipStyle(p.event, appearance),
                    top: `${p.top}px`, height: `${p.height}px`,
                    left: `calc(${p.col} / ${p.numCols} * (100% - 4px) + 2px)`,
                    width: `calc(1 / ${p.numCols} * (100% - 4px) - 2px)`,
                    "--ev-title-lines": titleLines,
                })}"
                          title="${p.event.title}${timeStr ? "\n" + timeStr : ""}"
                        >
                          ${p.event.canDragEdit ? b `
                            <button class="drag-handle" title="Move event" aria-label="Move event" @click=${(event) => event.stopPropagation()}>
                              <ha-icon icon="mdi:drag"></ha-icon>
                            </button>
                          ` : A}
                          <div class="ev-title" data-event-title=${p.event.title}>${eventTitle(p.event.title, appearance)}</div>
                          ${showTimeRow
                    ? b `<div class="ev-time">${timeStr}</div>`
                    : A}
                          ${avatar}
                        </div>
                      `;
            })}

                    <!-- Current-time indicator -->
                    ${nowPx !== null ? b `
                      <div class="now-bar" style="top:${nowPx}px">
                        <div class="now-dot"></div>
                      </div>
                    ` : A}

                  </div>
                `;
        })}
              ${drag ? this._renderDragPreview(drag, dayCount) : A}
            </div>
          </div>
        </div>

      </div>
      ${pendingMove ? this._renderMoveConfirm(pendingMove) : A}
    `;
    }
    // ── helpers ──────────────────────────────────────────────────────────
    _onDay(event, day) {
        if (event.all_day) {
            const s = new Date(event.start + "T00:00:00");
            const en = new Date(event.end + "T00:00:00");
            return s <= day && day < en;
        }
        // Timed: show on any day the event spans (handles cross-midnight and multi-day)
        const s = new Date(event.start);
        const en = new Date(event.end);
        const dayStart = new Date(day);
        dayStart.setHours(0, 0, 0, 0);
        const dayEnd = new Date(day);
        dayEnd.setHours(23, 59, 59, 999);
        return s <= dayEnd && en > dayStart;
    }
    // Block height follows event duration, so wrapped titles are clamped to the
    // whole lines that fit rather than letting the block grow or the text spill.
    _titleLines(blockHeight, showTimeRow, fontSize = this.config.event_font_size) {
        const titleLineH = fontSize * this.config.event_line_height;
        const timeRowH = showTimeRow ? this.config.event_time_font_size * 1.2 + 2 : 0;
        const paddingY = 12;
        return Math.max(1, Math.floor((blockHeight - paddingY - timeRowH) / titleLineH));
    }
    _personAvatar(event) {
        const person = this.persons.find((p) => p.person === event.person);
        const color = person?.color || event.color;
        const initial = (person?.person || event.person || "?").charAt(0).toUpperCase();
        return b `
      <span class="event-avatar" style="--event-avatar-color: ${color}" title="${event.person}">
        ${person?.avatar
            ? b `<img src="${person.avatar}" alt="${event.person}" />`
            : b `${initial}`}
      </span>
    `;
    }
    _openEvent(event) {
        this.dispatchEvent(new CustomEvent("aurora-event-open", {
            detail: { event },
            bubbles: true,
            composed: true,
        }));
    }
    _handleEventClick(event) {
        if (this._suppressClickEventId === event.id) {
            this._suppressClickEventId = "";
            return;
        }
        this._openEvent(event);
    }
    _handleEventPointerDown(pointerEvent, event, startHour, endHour) {
        if (!event.canDragEdit || event.all_day || pointerEvent.button !== 0)
            return;
        const target = pointerEvent.composedPath()[0];
        const isHandle = Boolean(target?.closest?.(".drag-handle"));
        // Drag is only initiated from the handle — clicking anywhere else opens the event details.
        if (!isHandle)
            return;
        pointerEvent.preventDefault();
        pointerEvent.stopPropagation();
        const start = new Date(event.start);
        const end = new Date(event.end);
        const durationMs = Math.max(60000, end.getTime() - start.getTime());
        const durationMin = Math.max(1, Math.round(durationMs / 60000));
        const startMin = (start.getHours() - startHour) * 60 + start.getMinutes();
        const dayIndex = Math.max(0, this.days.findIndex((day) => sameDay(day, start)));
        this._pendingMove = null;
        this._drag = {
            event,
            pointerId: pointerEvent.pointerId,
            startX: pointerEvent.clientX,
            startY: pointerEvent.clientY,
            currentX: pointerEvent.clientX,
            currentY: pointerEvent.clientY,
            startHour,
            endHour,
            durationMs,
            durationMin,
            moved: false,
            previewDayIndex: dayIndex === -1 ? 0 : dayIndex,
            previewStartMin: Math.max(0, startMin),
        };
        this.setPointerCapture(pointerEvent.pointerId);
        window.addEventListener("pointermove", this._handleDragPointerMove);
        window.addEventListener("pointerup", this._handleDragPointerUp);
        window.addEventListener("pointercancel", this._handleDragPointerCancel);
    }
    _teardownDragListeners(pointerId) {
        try {
            this.releasePointerCapture(pointerId);
        }
        catch {
            // Pointer capture may already be gone after cancellation.
        }
        window.removeEventListener("pointermove", this._handleDragPointerMove);
        window.removeEventListener("pointerup", this._handleDragPointerUp);
        window.removeEventListener("pointercancel", this._handleDragPointerCancel);
    }
    _previewFromPointer(x, y, drag) {
        const cols = Array.from(this.shadowRoot?.querySelectorAll(".tg-day-col") ?? []);
        if (cols.length === 0) {
            return { dayIndex: drag.previewDayIndex, startMin: drag.previewStartMin };
        }
        let dayIndex = cols.findIndex((col) => {
            const rect = col.getBoundingClientRect();
            return x >= rect.left && x <= rect.right;
        });
        if (dayIndex === -1) {
            const first = cols[0].getBoundingClientRect();
            const last = cols[cols.length - 1].getBoundingClientRect();
            dayIndex = x < first.left ? 0 : x > last.right ? cols.length - 1 : drag.previewDayIndex;
        }
        const colRect = cols[dayIndex].getBoundingClientRect();
        const windowMin = (drag.endHour - drag.startHour) * 60;
        const maxStartMin = Math.max(0, windowMin - drag.durationMin);
        const rawMin = ((y - colRect.top) / HOUR_H) * 60;
        const snapped = Math.round(rawMin / 15) * 15;
        return {
            dayIndex,
            startMin: Math.max(0, Math.min(maxStartMin, snapped)),
        };
    }
    _dateTimeFromPreview(dayIndex, startMin, startHour) {
        const day = this.days[Math.max(0, Math.min(this.days.length - 1, dayIndex))] || localToday();
        const date = new Date(day);
        date.setHours(startHour, 0, 0, 0);
        date.setMinutes(date.getMinutes() + startMin);
        return date;
    }
    _renderDragPreview(drag, dayCount) {
        const event = drag.event;
        const appearance = this._eventAppearance.get(event);
        const start = this._dateTimeFromPreview(drag.previewDayIndex, drag.previewStartMin, drag.startHour);
        const end = new Date(start.getTime() + drag.durationMs);
        const timeStr = `${fmtTime(start, this.config.time_format)} – ${fmtTime(end, this.config.time_format)}`;
        return b `
      <div
        class="drag-preview aurora-event-chip ${cornerIconClass(appearance)}"
        style="${o$2({
            ...eventChipStyle(event, appearance),
            "--preview-day-count": dayCount, "--preview-day-index": drag.previewDayIndex,
            top: `${drag.previewStartMin * (HOUR_H / 60)}px`,
            height: `${Math.max(24, drag.durationMin * (HOUR_H / 60))}px`,
        })}"
      >
        <div class="ev-title" data-event-title=${event.title}>${eventTitle(event.title, appearance)}</div>
        ${this.config.show_event_time && !appearance?.hide_time ? b `<div class="ev-time">${timeStr}</div>` : A}
      </div>
    `;
    }
    _renderMoveConfirm(move) {
        return b `
      <div class="move-confirm" style="--move-color: ${move.event.color}">
        <div>
          <strong>Move event?</strong>
          <span>${move.event.title}</span>
          <small>${this._moveTimeLabel(move.start, move.end)}</small>
        </div>
        <div class="move-actions">
          <button @click=${this._cancelPendingMove}>Cancel</button>
          <button class="confirm" @click=${this._confirmPendingMove}>Move</button>
        </div>
      </div>
    `;
    }
    _moveTimeLabel(start, end) {
        const day = new Intl.DateTimeFormat(this.locale, {
            weekday: "short",
            month: "short",
            day: "numeric",
        }).format(start);
        return `${day}, ${fmtTime(start, this.config.time_format)} - ${fmtTime(end, this.config.time_format)}`;
    }
    /** Assign columns per overlap cluster so unrelated events can use full width. */
    _layout(events, day, startHour, endHour, pxPerMin) {
        if (events.length === 0)
            return [];
        const dayMidnight = new Date(day.getFullYear(), day.getMonth(), day.getDate());
        const dayVisibleEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate(), endHour);
        const windowMin = (endHour - startHour) * 60;
        const visibleEvents = events
            .map((event) => {
            const s = new Date(event.start);
            const en = new Date(event.end);
            // Clip to this day: events starting before this day begin at top of window;
            // events ending after visible end are clamped to bottom of window.
            const rawStartMin = s < dayMidnight ? 0 : (s.getHours() - startHour) * 60 + s.getMinutes();
            const rawEndMin = en >= dayVisibleEnd ? windowMin : (en.getHours() - startHour) * 60 + en.getMinutes();
            if (rawEndMin <= 0 || rawStartMin >= windowMin)
                return null;
            return {
                event,
                startMs: s.getTime(),
                endMs: en.getTime(),
                startMin: Math.max(0, rawStartMin),
                endMin: Math.min(windowMin, rawEndMin),
            };
        })
            .filter((event) => event !== null)
            .sort((a, b) => a.startMs - b.startMs || a.endMs - b.endMs);
        if (visibleEvents.length === 0)
            return [];
        const positioned = [];
        let cluster = [];
        let clusterEndMs = -Infinity;
        const flushCluster = () => {
            if (cluster.length === 0)
                return;
            const colEnds = [];
            const cols = [];
            for (const item of cluster) {
                let col = colEnds.findIndex((endMs) => endMs <= item.startMs);
                if (col === -1) {
                    col = colEnds.length;
                    colEnds.push(item.endMs);
                }
                else {
                    colEnds[col] = item.endMs;
                }
                cols.push(col);
            }
            const numCols = Math.max(...cols) + 1;
            cluster.forEach((item, index) => {
                positioned.push({
                    event: item.event,
                    top: item.startMin * pxPerMin,
                    height: Math.max(24, (item.endMin - item.startMin) * pxPerMin),
                    col: cols[index],
                    numCols,
                });
            });
        };
        for (const item of visibleEvents) {
            if (cluster.length > 0 && item.startMs >= clusterEndMs) {
                flushCluster();
                cluster = [];
                clusterEndMs = -Infinity;
            }
            cluster.push(item);
            clusterEndMs = Math.max(clusterEndMs, item.endMs);
        }
        flushCluster();
        return positioned;
    }
    _nowPx(startHour, endHour, pxPerMin) {
        const now = new Date();
        const min = (now.getHours() - startHour) * 60 + now.getMinutes();
        if (min < 0 || now.getHours() >= endHour)
            return null;
        return min * pxPerMin;
    }
    _startHour() {
        return Math.min(23, Math.max(0, Math.floor(this.config.visible_start_hour)));
    }
    _endHour(startHour) {
        const endHour = Math.min(24, Math.max(1, Math.floor(this.config.visible_end_hour)));
        return Math.max(startHour + 1, endHour);
    }
    _timeBounds(events) {
        let startHour = this._startHour();
        let endHour = this._endHour(startHour);
        for (const event of events) {
            const start = new Date(event.start);
            const end = new Date(event.end);
            if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start)
                continue;
            for (const day of this.days) {
                const dayStart = new Date(day);
                dayStart.setHours(0, 0, 0, 0);
                const dayEnd = new Date(dayStart);
                dayEnd.setDate(dayEnd.getDate() + 1);
                if (start >= dayEnd || end <= dayStart)
                    continue;
                const segmentStart = start <= dayStart ? 0 : start.getHours() + start.getMinutes() / 60;
                const segmentEnd = end >= dayEnd ? 24 : end.getHours() + end.getMinutes() / 60;
                startHour = Math.min(startHour, Math.floor(segmentStart));
                endHour = Math.max(endHour, Math.ceil(segmentEnd));
            }
        }
        startHour = Math.max(0, Math.min(23, startHour));
        endHour = Math.max(startHour + 1, Math.min(24, endHour));
        return [startHour, endHour];
    }
    _openWeatherMoreInfo(event) {
        event.stopPropagation();
        if (!this.weatherEntity)
            return;
        const moreInfoEvent = new Event("hass-more-info", {
            bubbles: true,
            composed: true,
        });
        moreInfoEvent.detail = { entityId: this.weatherEntity };
        this.dispatchEvent(moreInfoEvent);
    }
};
// ── styles ───────────────────────────────────────────────────────────
AuroraCalendarTimeGrid.styles = i$8 `
    ${eventAppearanceCss}
    :host {
      --tg-scrollbar-gutter: 0px;
      position: relative;
      display: block;
      height: 100%;
    }

    .tg-wrapper {
      display: flex;
      flex-direction: column;
      height: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      overflow: hidden;
    }

    /* ── Shared gutter ── */
    .tg-gutter {
      width: 52px;
      flex-shrink: 0;
    }

    /* ── Header ── */
    .tg-header {
      display: flex;
      border-bottom: 2px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color);
      flex-shrink: 0;
      padding-right: var(--tg-scrollbar-gutter);
      box-sizing: border-box;
    }

    .tg-day-headers {
      flex: 1;
      display: flex;
    }

    .tg-day-hdr {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 6px 2px;
      border-left: 1px solid var(--divider-color, #e0e0e0);
      gap: 1px;
      min-width: 0;
    }

    .tg-day-hdr.today {
      background: color-mix(in srgb, var(--primary-color) 8%, transparent);
    }

    .dow {
      font-size: 0.62rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--secondary-text-color);
    }

    .date-num {
      font-size: 1.05rem;
      font-weight: 500;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary-text-color);
    }

    .date-num.circle {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border-radius: 6px;
      font-weight: 700;
    }

    .month-lbl {
      font-size: 0.58rem;
      color: var(--secondary-text-color);
    }

    .weather-pill {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
    }

    .weather-pill img {
      width: 28px;
      height: 20px;
      object-fit: contain;
    }

    /* ── All-day strip ── */
    .tg-allday {
      display: grid;
      grid-template-columns: 52px minmax(0, 1fr);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
      min-height: 26px;
      padding-right: var(--tg-scrollbar-gutter);
      box-sizing: border-box;
    }

    .tg-allday-lbl {
      font-size: 0.58rem;
      color: var(--primary-text-color);
      font-weight: 700;
      text-shadow: 0 1px 2px color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 6px;
      width: auto;
      box-sizing: border-box;
    }

    .tg-allday-cols {
      min-width: 0;
      display: grid;
      grid-template-columns: repeat(var(--tg-day-count, 1), minmax(0, 1fr));
    }

    .tg-allday-col {
      min-width: 0;
      padding: 2px;
      border-left: 1px solid var(--divider-color, #e0e0e0);
      box-sizing: border-box;
    }

    .allday-chip {
      position: relative;
      padding: var(--aurora-allday-padding, 1px 4px 1px 5px);
      border-radius: var(--aurora-rule-radius, var(--aurora-event-radius, 6px));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-bottom: 2px;
      line-height: var(--aurora-event-line-height);
      font-weight: var(--aurora-event-font-weight);
      letter-spacing: var(--aurora-event-letter-spacing);
      cursor: pointer;
      background: var(--aurora-chip-bg);
      border-left: var(--aurora-rule-border-width, var(--aurora-event-border-width, 4px)) solid var(--aurora-chip-border-color);
      color: var(--aurora-chip-fg);
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
    }

    .wrap-titles .allday-chip {
      white-space: normal;
      overflow: visible;
      text-overflow: clip;
      height: auto;
      min-height: 28px;
    }

    .allday-chip [data-event-title] {
      display: block;
      padding-right: 22px;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .wrap-titles:not([data-auto-fit]) .allday-chip [data-event-title] {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }

    .allday-chip.dim {
      opacity: calc(0.35 * var(--aurora-rule-opacity, 1));
    }

    /* ── Scrollable time body ── */
    .tg-scroll {
      overflow-y: auto;
      flex: 1;
      min-height: 0;
      /* scroll-bar tracks only within this container */
      overscroll-behavior: contain;
    }

    .tg-inner {
      display: flex;
      position: relative;
      box-shadow: inset 0 -1px 0 var(--divider-color, #e0e0e0);
    }

    /* Hour labels */
    .tg-time-gutter {
      position: relative;
      background: color-mix(
        in srgb,
        var(--secondary-background-color, transparent) var(--aurora-card-opacity, 100%),
        transparent
      );
    }

    .hour-lbl {
      position: absolute;
      right: 0;
      transform: translateY(-50%);
      padding-right: 6px;
      font-size: 0.6rem;
      color: var(--primary-text-color);
      font-weight: 700;
      text-shadow: 0 1px 2px color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
      box-sizing: border-box;
      line-height: 1;
      text-align: right;
      width: 100%;
    }

    .hour-lbl.first {
      transform: none;
    }

    .hour-lbl.last {
      transform: translateY(-100%);
    }

    /* ── Day columns ── */
    .tg-cols {
      flex: 1;
      display: flex;
      position: relative;
    }

    .tg-day-col {
      flex: 1;
      position: relative;
      border-left: 1px solid var(--divider-color, #e0e0e0);
    }

    .tg-day-col.today-col {
      background: color-mix(in srgb, var(--primary-color) 4%, transparent);
    }

    /* Grid lines */
    .hline {
      position: absolute;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--divider-color, #e0e0e0);
      pointer-events: none;
    }

    .hline.half {
      opacity: 0.45;
      background: repeating-linear-gradient(
        90deg,
        var(--divider-color, #ccc) 0,
        var(--divider-color, #ccc) 4px,
        transparent 4px,
        transparent 8px
      );
    }

    /* ── Event blocks ── */
    .ev-block {
      position: absolute;
      border-radius: var(--aurora-rule-radius, var(--aurora-event-radius, 8px));
      overflow: hidden;
      padding: var(--aurora-event-padding, 6px 30px 6px 8px);
      box-sizing: border-box;
      cursor: pointer;
      transition: filter 0.12s;
      box-shadow: var(--aurora-event-shadow, 0 1px 2px rgba(0, 0, 0, 0.16));
      touch-action: manipulation;
      background: var(--aurora-chip-bg);
      border-left: var(--aurora-rule-border-width, var(--aurora-event-border-width, 4px)) solid var(--aurora-chip-border-color);
      color: var(--aurora-chip-fg);
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
    }

    .ev-block:hover {
      filter: brightness(0.9);
      z-index: 10;
    }

    .ev-block.dim {
      opacity: calc(0.35 * var(--aurora-rule-opacity, 1));
    }

    .ev-block.can-drag {
      cursor: grab;
    }

    .ev-block.can-drag:active {
      cursor: grabbing;
    }

    .ev-block.drag-source {
      opacity: calc(0.28 * var(--aurora-rule-opacity, 1));
      filter: grayscale(0.2);
    }

    .drag-handle {
      position: absolute;
      top: 4px;
      right: 5px;
      width: 22px;
      height: 22px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.22);
      color: inherit;
      cursor: grab;
      padding: 0;
      opacity: 0.82;
    }

    .drag-handle ha-icon {
      width: 16px;
      height: 16px;
      pointer-events: none;
    }

    .drag-preview {
      position: absolute;
      z-index: 40;
      left: calc(var(--preview-day-index) / var(--preview-day-count) * 100% + 2px);
      width: calc(1 / var(--preview-day-count) * 100% - 4px);
      border-radius: var(--aurora-rule-radius, var(--aurora-event-radius, 8px));
      overflow: hidden;
      padding: var(--aurora-event-padding, 6px 30px 6px 8px);
      box-sizing: border-box;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
      pointer-events: none;
      opacity: calc(0.92 * var(--aurora-rule-opacity, 1));
      background: var(--aurora-chip-bg);
      border-left: var(--aurora-rule-border-width, var(--aurora-event-border-width, 4px)) solid var(--aurora-chip-border-color);
      color: var(--aurora-chip-fg);
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
    }

    .move-confirm {
      position: absolute;
      right: 16px;
      bottom: 16px;
      z-index: 80;
      width: min(360px, calc(100% - 32px));
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 14px;
      border-radius: 16px;
      border: 1px solid color-mix(in srgb, var(--move-color, var(--primary-color)) 34%, var(--divider-color));
      background: color-mix(in srgb, var(--card-background-color, #fff) 94%, var(--move-color, var(--primary-color)) 6%);
      color: var(--primary-text-color);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.28);
      box-sizing: border-box;
      animation: move-confirm-in 0.16s ease-out both;
    }

    .move-confirm > div:first-child {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .move-confirm strong,
    .move-confirm span,
    .move-confirm small {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .move-confirm strong {
      font-size: 0.95rem;
      font-weight: 900;
    }

    .move-confirm span {
      font-size: 0.86rem;
      font-weight: 700;
    }

    .move-confirm small {
      color: var(--secondary-text-color);
      font-size: 0.78rem;
      font-weight: 700;
    }

    .move-actions {
      display: flex;
      gap: 8px;
      flex-shrink: 0;
    }

    .move-actions button {
      min-height: 38px;
      border: 2px solid var(--divider-color, #ccc);
      border-radius: 999px;
      background: color-mix(in srgb, var(--card-background-color, #fff) 88%, var(--move-color, var(--primary-color)) 12%);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      font-size: 0.82rem;
      font-weight: 800;
      padding: 0 14px;
    }

    .move-actions button.confirm {
      border-color: color-mix(in srgb, var(--move-color, var(--primary-color)) 70%, var(--divider-color));
      background: var(--move-color, var(--primary-color));
      color: var(--text-primary-color, #fff);
    }

    @keyframes move-confirm-in {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .ev-title {
      font-size: var(--aurora-event-font-size);
      font-family: var(--aurora-event-font-family, inherit);
      font-weight: var(--aurora-event-font-weight);
      line-height: var(--aurora-event-line-height);
      letter-spacing: var(--aurora-event-letter-spacing);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .wrap-titles .ev-title {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--ev-title-lines, 1);
    }

    .ev-time {
      margin-top: 2px;
      line-height: 1.2;
      font-size: var(--aurora-event-time-font-size);
      font-weight: var(--aurora-event-time-font-weight);
      font-family: var(--aurora-event-font-family, inherit);
      opacity: 0.82;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .event-avatar {
      position: absolute;
      right: 6px;
      bottom: 5px;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--event-avatar-color, var(--primary-color));
      border: 1.5px solid rgba(255, 255, 255, 0.72);
      color: #fff;
      font-size: 0.62rem;
      font-weight: 900;
      overflow: hidden;
      box-sizing: border-box;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
      pointer-events: none;
    }

    .event-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* ── Current-time bar ── */
    .now-bar {
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--error-color, #e53935);
      z-index: 5;
      pointer-events: none;
    }

    .now-dot {
      position: absolute;
      left: -5px;
      top: -4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--error-color, #e53935);
    }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "events", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "days", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "config", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "viewMode", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "weatherByDate", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "weatherEntity", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "locale", void 0);
__decorate([
    n$5({ attribute: false })
], AuroraCalendarTimeGrid.prototype, "persons", void 0);
__decorate([
    n$5({ type: Boolean })
], AuroraCalendarTimeGrid.prototype, "autoScrollToNow", void 0);
__decorate([
    r$2()
], AuroraCalendarTimeGrid.prototype, "_drag", void 0);
__decorate([
    r$2()
], AuroraCalendarTimeGrid.prototype, "_pendingMove", void 0);
AuroraCalendarTimeGrid = __decorate([
    t$3("aurora-calendar-time-grid")
], AuroraCalendarTimeGrid);

let AuroraFamilyHeroCard = class AuroraFamilyHeroCard extends i$5 {
    constructor() {
        super();
        this.config = normalizeHeroConfig({});
        this.periodLabel = "";
        this.events = [];
        this.request = 0;
        this.rangeKey = "";
        this.calendarStates = [];
        this.imageRequest = 0;
        this.managedOverrides = normalizeHeroConfig({});
        this.shownMonth = "";
        this.baseConfig = {};
        this.slide = 0;
        this.albumKey = "";
        new FamilySubscription(this, () => this.profileName, ({ profile }) => {
            this.family = profile;
            this.applyConfig();
        });
    }
    static getStubConfig() { return { type: "custom:aurora-family-hero-card" }; }
    getCardSize() { return 5; }
    setConfig(config) {
        this.baseConfig = config && typeof config === "object" ? config : {};
        const name = this.baseConfig.family_profile;
        if (name !== this.profileName)
            this.family = undefined;
        this.profileName = typeof name === "string" ? name : undefined;
        this.applyConfig();
    }
    applyConfig() {
        this.config = normalizeHeroConfig(this.baseConfig);
        this.managedOverrides = normalizeHeroConfig({
            overrides: (this.family?.hero?.overrides ?? []).map((rule) => ({ ...rule, image: rule.photo?.source,
                image_position: `${rule.photo?.position_x ?? 50}% ${rule.photo?.position_y ?? 50}%` })),
        });
        this.period = undefined;
        this.rangeKey = "";
        this.events = [];
        this.request++;
        this.imageRequest++;
        this.selectionKey = undefined;
    }
    connectedCallback() {
        super.connectedCallback();
        this.refresh();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        clearTimeout(this.boundary);
        clearTimeout(this.slideTimer);
        this.albumKey = "";
        this.period = undefined;
        this.rangeKey = "";
        this.request++;
        this.imageRequest++;
        this.selectionKey = undefined;
    }
    updated(changed) {
        if (changed.has("hass") || changed.has("config"))
            this.refresh();
    }
    refresh() {
        if (!this.isConnected)
            return;
        const now = new Date();
        const zone = this.hass?.config?.time_zone;
        if (!this.period || this.zone !== zone || now >= this.period.nextDay || now < this.period.today) {
            this.zone = zone;
            this.period = heroPeriod(now, this.config.weekStart, zone);
            clearTimeout(this.boundary);
            this.boundary = setTimeout(() => this.refresh(), this.period.nextDay.getTime() - now.getTime() + 50);
        }
        const actual = displayedMonth(undefined, now, zone);
        const { year, month } = this.family ? displayedMonth(this.family.display, now, zone) : actual;
        const monthKey = `${year}-${month}`;
        if (this.family && this.shownMonth !== monthKey) {
            this.shownMonth = monthKey;
            this.shown = this.previous = undefined;
            this.selectionKey = undefined;
            this.imageRequest++;
        }
        const monthStart = new Date(year, month - 1, 1);
        const monthEnd = new Date(year, month, 1);
        const preview = year !== actual.year || month !== actual.month ? { start: monthStart, end: monthEnd } : undefined;
        const monthLabelDate = new Date(Date.UTC(year, month - 1, 1, 12));
        if (this.config.periodOverlay.enabled) {
            this.periodLabel = formatHeroPeriod(this.config.periodOverlay, this.family ? monthLabelDate : now, this.hass?.locale?.language, this.family ? "UTC" : zone);
        }
        const hass = this.hass;
        const managedSources = this.family?.calendar?.sources;
        const entities = managedSources ? managedSources.filter((item) => item.enabled !== false && item.entity).map((item) => item.entity) : this.config.entities;
        const { start, end } = preview ?? this.period;
        if (hass && entities.length && ((!preview && this.config.overrides.length) || this.managedOverrides.overrides.length)) {
            const states = entities.map((entity) => hass.states[entity]);
            const key = JSON.stringify([start.getTime(), end.getTime(), entities]);
            if (key !== this.rangeKey || states.some((state, index) => state !== this.calendarStates[index])) {
                if (key !== this.rangeKey)
                    this.events = [];
                this.rangeKey = key;
                this.calendarStates = states;
                const request = ++this.request;
                const calendars = entities.map((entity_id) => ({ entity_id, person: entity_id, color: "", avatar: "" }));
                void fetchEventsForRange(hass, calendars, start, end, true).then((events) => {
                    if (request !== this.request || !this.isConnected)
                        return;
                    this.events = events;
                    this.refresh();
                });
            }
        }
        const familyHero = this.family?.hero;
        const album = familyHero?.months?.[String(month)] ?? [];
        const interval = Math.min(3600, Math.max(15, Number(familyHero?.slideshow_interval_seconds) || 60));
        const sliding = familyHero?.slideshow_enabled !== false && album.length > 1;
        const key = JSON.stringify([monthKey, album, interval, sliding]);
        if (key !== this.albumKey) {
            this.albumKey = key;
            this.slide = 0;
            clearTimeout(this.slideTimer);
            this.slideTimer = undefined;
        }
        if (sliding && this.slideTimer === undefined) {
            this.slideTimer = setTimeout(() => {
                this.slideTimer = undefined;
                this.slide = (this.slide + 1) % album.length;
                this.refresh();
            }, interval * 1000);
        }
        const photo = album[this.slide];
        const last = new Date(monthEnd);
        last.setDate(0);
        const recurring = familyEvents(this.family?.recurring_dates ?? [], monthStart, last);
        const managed = selectHero(this.managedOverrides, this.period, [...this.events, ...recurring], now, preview);
        const monthPhoto = photo ? { image: photo.source, position: `${photo.position_x ?? 50}% ${photo.position_y ?? 50}%`,
            diagnostic: `Month photo ${this.slide + 1}/${album.length}`, caption: photo.label ?? "This Month" } : undefined;
        const fallback = familyHero?.fallback;
        const managedFallback = fallback ? heroFallback(fallback.source, `${fallback.position_x ?? 50}% ${fallback.position_y ?? 50}%`) : undefined;
        const fallbackPeriod = preview ? heroPeriod(monthLabelDate, this.config.weekStart, zone) : this.period;
        const legacy = selectHero(this.config, fallbackPeriod, preview ? [] : this.events, now);
        const rotation = selectHero({ ...this.config, overrides: [] }, fallbackPeriod, [], now);
        this.loadSelection([managed, monthPhoto, managedFallback, legacy, rotation,
            this.config.fallback ? heroFallback(this.config.fallback, this.config.imagePosition) : undefined]);
    }
    loadSelection(selections) {
        const key = JSON.stringify(selections);
        if (key === this.selectionKey)
            return;
        this.selectionKey = key;
        const request = ++this.imageRequest;
        const candidates = selections.filter((candidate) => Boolean(candidate));
        const attempted = new Set();
        const attempt = () => {
            const candidate = candidates.find((item) => !attempted.has(item.image));
            if (!candidate) {
                this.previous = this.shown = undefined;
                return;
            }
            attempted.add(candidate.image);
            const failed = () => {
                if (this.imageRequest !== request || !this.isConnected)
                    return;
                attempt();
            };
            const preload = (url) => {
                if (this.imageRequest !== request || !this.isConnected)
                    return;
                if (!url) {
                    failed();
                    return;
                }
                const runtime = { ...candidate, image: url };
                if (this.shown?.image === url) {
                    this.shown = runtime;
                    return;
                }
                const probe = new Image();
                probe.onload = () => {
                    if (this.imageRequest !== request || !this.isConnected)
                        return;
                    this.previous = this.shown;
                    this.shown = runtime;
                };
                probe.onerror = failed;
                probe.src = url;
            };
            const url = resolveFamilyMedia(this.hass, candidate.image);
            if (typeof url === "string" || url === undefined)
                preload(url);
            else
                void url.then(preload);
        };
        attempt();
    }
    render() {
        const image = (selection, className) => b `
      <img class=${className} alt="" src=${selection.image}
        style=${o$2({ objectPosition: selection.position })}>
    `;
        return b `
      <ha-card style=${o$2({
            "--hero-height": this.config.height, "--hero-fit": this.config.imageFit,
            "--hero-transition": `${this.config.transition}ms`,
        })}>
        ${this.previous && this.previous.image !== this.shown?.image ? i$1(`old:${this.previous.image}`, image(this.previous, "previous")) : A}
        ${this.shown ? i$1(this.shown.image, image(this.shown, "current")) : A}
        ${this.config.caption && this.shown ? b `<div class="caption">${this.shown.caption}</div>` : A}
        ${this.config.periodOverlay.enabled && this.periodLabel ? b `
          <div class="period-overlay" data-position=${this.config.periodOverlay.position} style=${o$2({
            "--period-size": `${this.config.periodOverlay.fontSize}px`,
            "--period-weight": this.config.periodOverlay.fontWeight,
        })}>${this.periodLabel}</div>` : A}
        ${this.config.debug ? b `<span class="diagnostic">${this.shown?.diagnostic ?? "No hero photo"}</span>` : A}
      </ha-card>
    `;
    }
};
AuroraFamilyHeroCard.styles = i$8 `
    :host { display: block; min-width: 0; max-width: 100%; }
    ha-card {
      position: relative;
      height: var(--hero-height);
      overflow: hidden;
      border: 0;
      border-radius: 14px;
      box-shadow: none;
      background: var(--secondary-background-color, #e0e3e7);
    }
    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--hero-fit);
    }
    .current { animation: hero-in var(--hero-transition) ease both; }
    .previous { animation: hero-out var(--hero-transition) ease both; }
    @keyframes hero-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes hero-out { from { opacity: 1; } to { opacity: 0; } }
    .caption {
      position: absolute;
      inset: auto 0 0;
      padding: 24px 14px 10px;
      background: linear-gradient(transparent, rgb(0 0 0 / 55%));
      color: white;
      font-size: 14px;
    }
    .diagnostic {
      position: absolute;
      top: 8px;
      right: 8px;
      max-width: calc(100% - 24px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding: 3px 7px;
      border-radius: 5px;
      background: rgb(0 0 0 / 64%);
      color: white;
      font-size: 11px;
    }
    .period-overlay {
      position: absolute;
      inset: auto 0 0;
      padding: 36px 24px 20px;
      background: linear-gradient(transparent, rgb(0 0 0 / 58%));
      color: white;
      font-size: var(--period-size);
      font-weight: var(--period-weight);
      line-height: 1.15;
      text-shadow: 0 1px 3px rgb(0 0 0 / 58%);
      pointer-events: none;
    }
    .period-overlay[data-position="bottom_center"] { text-align: center; }
    .period-overlay[data-position="bottom_right"] { text-align: right; }
    @media (prefers-reduced-motion: reduce) {
      .current, .previous { animation-duration: 0ms; }
    }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraFamilyHeroCard.prototype, "hass", void 0);
__decorate([
    r$2()
], AuroraFamilyHeroCard.prototype, "config", void 0);
__decorate([
    r$2()
], AuroraFamilyHeroCard.prototype, "shown", void 0);
__decorate([
    r$2()
], AuroraFamilyHeroCard.prototype, "previous", void 0);
__decorate([
    r$2()
], AuroraFamilyHeroCard.prototype, "periodLabel", void 0);
AuroraFamilyHeroCard = __decorate([
    t$3("aurora-family-hero-card")
], AuroraFamilyHeroCard);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const u=(e,s,t)=>{const r=new Map;for(let l=s;l<=t;l++)r.set(e[l],l);return r},c=e(class extends i$4{constructor(e){if(super(e),e.type!==t$1.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,s,t){let r;void 0===t?t=s:void 0!==s&&(r=s);const l=[],o=[];let i=0;for(const s of e)l[i]=r?r(s,i):i,o[i]=t(s,i),i++;return {values:o,keys:l}}render(e,s,t){return this.dt(e,s,t).values}update(s,[t,r,c]){const d=M(s),{values:p$1,keys:a}=this.dt(t,r,c);if(!Array.isArray(d))return this.ut=a,p$1;const h=this.ut??=[],v$1=[];let m,y,x=0,j=d.length-1,k=0,w=p$1.length-1;for(;x<=j&&k<=w;)if(null===d[x])x++;else if(null===d[j])j--;else if(h[x]===a[k])v$1[k]=u$1(d[x],p$1[k]),x++,k++;else if(h[j]===a[w])v$1[w]=u$1(d[j],p$1[w]),j--,w--;else if(h[x]===a[w])v$1[w]=u$1(d[x],p$1[w]),v(s,v$1[w+1],d[x]),x++,w--;else if(h[j]===a[k])v$1[k]=u$1(d[j],p$1[k]),v(s,d[x],d[j]),j--,k++;else if(void 0===m&&(m=u(a,k,w),y=u(h,x,j)),m.has(h[x]))if(m.has(h[j])){const e=y.get(a[k]),t=void 0!==e?d[e]:null;if(null===t){const e=v(s,d[x]);u$1(e,p$1[k]),v$1[k]=e;}else v$1[k]=u$1(t,p$1[k]),v(s,d[x],t),d[e]=null;k++;}else h$2(d[j]),j--;else h$2(d[x]),x++;for(;k<=w;){const e=v(s,v$1[w+1]);u$1(e,p$1[k]),v$1[k++]=e;}for(;x<=j;){const e=d[x++];null!==e&&h$2(e);}return this.ut=a,p(s,v$1),E}});

const record = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : {};
function normalizeTaskConfig(value) {
    const config = record(value);
    const columns = Array.isArray(config.columns) ? config.columns.slice(0, 3) : [];
    return {
        columns: columns.map((entry) => {
            const column = record(entry);
            const limit = typeof column.max_items === "number" && Number.isFinite(column.max_items)
                ? Math.max(1, Math.floor(column.max_items)) : undefined;
            return {
                name: typeof column.name === "string" && column.name.trim() ? column.name.trim() : "Tasks",
                icon: typeof column.icon === "string" && /^mdi:[a-z0-9-]+$/.test(column.icon) ? column.icon : "mdi:format-list-checks",
                entity: typeof column.entity === "string" && /^todo\.[a-z0-9_]+$/.test(column.entity) ? column.entity : undefined,
                maxItems: limit,
            };
        }),
        showCounts: config.show_counts !== false,
        showDue: config.show_due !== false,
        compact: config.compact !== false,
    };
}
function taskCapacity(height, row, footer) {
    if (row <= 0)
        return { rows: 0, rowsWithFooter: 0 };
    return {
        rows: Math.max(0, Math.floor(height / row)),
        rowsWithFooter: Math.max(0, Math.floor((height - footer) / row)),
    };
}
function visibleTaskCount(items, capacity, limit = Infinity, hasStatus = false) {
    return !hasStatus && items <= capacity.rows && items <= limit
        ? items : Math.min(items, limit, capacity.rowsWithFooter);
}
function openItems(payload) {
    if (!Array.isArray(payload?.items))
        return [];
    const seen = new Set();
    return payload.items.flatMap((raw) => {
        const { uid, summary, status, due } = record(raw);
        if (status !== "needs_action" || typeof uid !== "string" || typeof summary !== "string" || seen.has(uid))
            return [];
        seen.add(uid);
        return [{ uid, summary, due: typeof due === "string" ? due : undefined }];
    });
}
let AuroraFamilyTasksCard = class AuroraFamilyTasksCard extends i$5 {
    constructor() {
        super();
        this.config = normalizeTaskConfig({});
        this.capacities = [];
        this.lists = new Map();
        this.pending = new Set();
        this.errors = new Map();
        this.completed = new Map();
        this.itemAreas = [];
        this.baseConfig = {};
        this.measureCapacity = () => {
            if (!this.isConnected)
                return;
            const next = this.itemAreas.map((area) => {
                const row = area.querySelector(".measure .task-row").getBoundingClientRect();
                const footer = area.querySelector(".measure .foot").getBoundingClientRect();
                return taskCapacity(area.getBoundingClientRect().height, row.height, footer.bottom - row.bottom);
            });
            if (next.length !== this.capacities.length || next.some(({ rows, rowsWithFooter }, i) => rows !== this.capacities[i].rows || rowsWithFooter !== this.capacities[i].rowsWithFooter))
                this.capacities = next;
        };
        new FamilySubscription(this, () => this.profileName, ({ profile }) => {
            this.familyTasks = profile.tasks;
            this.config = normalizeTaskConfig({ ...this.baseConfig, ...this.familyTasks });
        });
    }
    static getStubConfig() { return { type: "custom:aurora-family-tasks-card", columns: [] }; }
    getCardSize() { return 4; }
    setConfig(config) {
        this.baseConfig = record(config);
        const name = this.baseConfig.family_profile;
        if (name !== this.profileName)
            this.familyTasks = undefined;
        this.profileName = typeof name === "string" ? name : undefined;
        this.config = normalizeTaskConfig({ ...this.baseConfig, ...this.familyTasks });
    }
    connectedCallback() {
        super.connectedCallback();
        if (typeof ResizeObserver !== "undefined")
            this.resize = new ResizeObserver(this.measureCapacity);
        this.requestUpdate();
        this.syncLists();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.resize?.disconnect();
        this.resize = undefined;
        this.itemAreas = [];
        this.capacities = [];
        for (const entity of this.lists.keys())
            this.removeList(entity);
    }
    updated(changed) {
        if (changed.has("hass") || changed.has("config"))
            this.syncLists();
        const areas = Array.from(this.shadowRoot.querySelectorAll(".item-area"));
        for (const area of this.itemAreas)
            if (!areas.includes(area))
                this.resize?.unobserve(area);
        for (const area of areas)
            if (!this.itemAreas.includes(area))
                this.resize?.observe(area);
        this.itemAreas = areas;
        this.measureCapacity();
    }
    removeList(entity) {
        const unsubscribe = this.lists.get(entity)?.unsubscribe;
        this.lists.delete(entity);
        this.errors.delete(entity);
        this.completed.delete(entity);
        if (unsubscribe)
            void Promise.resolve(unsubscribe()).catch(() => undefined);
    }
    syncLists() {
        const hass = this.hass;
        if (!this.isConnected || !hass)
            return;
        const entities = new Set(this.config.columns.map((column) => column.entity));
        let changed = false;
        for (const entity of this.lists.keys()) {
            if (this.connection !== hass.connection || !entities.has(entity) || !this.available(entity)) {
                this.removeList(entity);
                changed = true;
            }
        }
        this.connection = hass.connection;
        for (const entity of entities) {
            if (!entity || !this.available(entity))
                continue;
            const source = hass.states[entity];
            const old = this.lists.get(entity);
            if (old) {
                if (!old.subscribed && old.source !== source)
                    void this.fetchItems(old);
                old.source = source;
                continue;
            }
            const list = { entity, source, revision: 0, subscribed: !!hass.connection?.subscribeMessage };
            this.lists.set(entity, list);
            if (hass.connection?.subscribeMessage) {
                void hass.connection.subscribeMessage((payload) => {
                    if (this.lists.get(entity) !== list)
                        return;
                    list.revision++;
                    list.items = openItems(payload);
                    this.requestUpdate();
                }, { type: "todo/item/subscribe", entity_id: entity }).then((unsubscribe) => {
                    if (this.lists.get(entity) === list)
                        list.unsubscribe = unsubscribe;
                    else
                        return unsubscribe();
                }).catch(() => {
                    if (this.lists.get(entity) !== list)
                        return;
                    list.subscribed = false;
                    void this.fetchItems(list);
                });
            }
            else {
                void this.fetchItems(list);
            }
        }
        if (changed)
            this.requestUpdate();
    }
    available(entity) {
        const state = this.hass?.states[entity]?.state;
        return !!state && state !== "unavailable" && state !== "unknown";
    }
    async fetchItems(list) {
        const revision = ++list.revision;
        let items;
        try {
            items = openItems(await this.hass.callWS({ type: "todo/item/list", entity_id: list.entity }));
        }
        catch {
            if (list.items)
                return;
        }
        if (this.lists.get(list.entity) === list && list.revision === revision) {
            list.items = items;
            this.requestUpdate();
        }
    }
    async updateTask(entity, uid, status) {
        const key = JSON.stringify([entity, uid]);
        const list = this.lists.get(entity);
        if (!list || this.pending.has(key))
            return;
        this.pending.add(key);
        this.errors.delete(entity);
        this.requestUpdate();
        try {
            await this.hass.callService("todo", "update_item", { item: uid, status }, { entity_id: entity });
            if (this.lists.get(entity) === list) {
                if (status === "completed")
                    this.completed.set(entity, uid);
                else if (this.completed.get(entity) === uid)
                    this.completed.delete(entity);
                await this.fetchItems(list);
            }
        }
        catch {
            if (this.lists.get(entity) === list) {
                this.errors.set(entity, status === "completed" ? "Couldn’t complete task" : "Couldn’t undo completion");
            }
        }
        finally {
            this.pending.delete(key);
            this.requestUpdate();
        }
    }
    dueLabel(due) {
        if (!due || !this.config.showDue)
            return "";
        const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(due);
        const date = new Date(dateOnly ? `${due}T00:00:00Z` : due);
        if (!Number.isFinite(date.getTime()))
            return "";
        return new Intl.DateTimeFormat(this.hass?.locale?.language, {
            month: "short", day: "numeric", timeZone: dateOnly ? "UTC" : undefined,
        }).format(date);
    }
    render() {
        if (!this.config.columns.length)
            return A;
        return b `<ha-card class=${this.config.compact ? "compact" : ""} style="--task-columns: ${this.config.columns.length}">
      <div class="columns">${this.config.columns.map((column, index) => {
            const entity = column.entity;
            const items = entity && this.available(entity) ? this.lists.get(entity)?.items : undefined;
            const features = entity ? this.hass?.states[entity]?.attributes.supported_features : undefined;
            const canUpdate = typeof features !== "number" || !!(features & 4);
            const capacity = this.capacities[index];
            const error = entity && this.errors.get(entity);
            const completed = entity && this.completed.get(entity);
            const visible = items && capacity ? visibleTaskCount(items.length, capacity, column.maxItems, !!(error || completed)) : 0;
            const extra = items && capacity ? items.length - visible : 0;
            return b `<section>
          <header><ha-icon .icon=${column.icon} aria-hidden="true"></ha-icon>
            <h2>${column.name}</h2>
            ${this.config.showCounts && items ? b `<span class="count" aria-label=${`${items.length} open`}>${items.length}</span>` : A}
          </header>
          <div class=${completed ? "item-area has-undo" : "item-area"}>
          <div class="measure" aria-hidden="true"><div class="task-row"></div><div class="foot">+ 1 more</div></div>
          ${items?.length ? b `<ul>${c(items.slice(0, visible), (item) => item.uid, (item) => {
                const due = this.dueLabel(item.due);
                return b `<li class="task-row">
              <button type="button" aria-label=${`Complete ${item.summary}`} title=${`Complete ${item.summary}`}
                ?disabled=${!canUpdate || this.pending.has(JSON.stringify([entity, item.uid]))}
                @click=${() => void this.updateTask(entity, item.uid, "completed")}></button>
              <span class="summary" title=${item.summary}>${item.summary}</span>
              ${due ? b `<span class="due" title=${`Due ${due}`}>${due}</span>` : A}
            </li>`;
            })}</ul>` : b `<div class="empty">${items ? "All done" : "Unavailable"}</div>`}
          ${extra > 0 || error || completed ? b `<div class="foot">
            <span role=${error ? "status" : "none"}>${extra > 0 ? `+ ${extra} more` : ""}${extra > 0 && error ? " · " : ""}${error ?? ""}</span>
            ${completed ? b `<button class="undo" type="button"
              ?disabled=${!canUpdate || this.pending.has(JSON.stringify([entity, completed]))}
              @click=${() => void this.updateTask(entity, completed, "needs_action")}>Undo</button>` : A}
          </div>` : A}
          </div>
        </section>`;
        })}</div>
    </ha-card>`;
    }
};
AuroraFamilyTasksCard.styles = i$8 `
    :host { display: block; min-width: 0; max-width: 100%; container-type: inline-size; }
    ha-card { --task-row-height: 42px; box-sizing: border-box; height: clamp(270px, 19vh, 360px); min-width: 0; border-radius: 14px; box-shadow: none; }
    ha-card.compact { --task-row-height: 39px; }
    ha-card:not(.compact) { min-height: 290px; }
    .columns { height: 100%; display: grid; grid-template-columns: repeat(var(--task-columns), minmax(0, 1fr)); }
    section { min-width: 0; min-height: 0; padding: 12px 14px; display: flex; flex-direction: column; }
    section + section { border-inline-start: 1px solid var(--divider-color, #dadde0); }
    section:nth-child(1) { --task-accent: #387451; }
    section:nth-child(2) { --task-accent: #3674a3; }
    section:nth-child(3) { --task-accent: #a16a3e; }
    header { display: flex; gap: 8px; align-items: center; min-height: 25px; flex: none; margin-block-end: 5px; }
    ha-icon { --mdc-icon-size: 18px; color: var(--task-accent); flex: none; }
    h2 { font-size: 20px; font-weight: 650; margin: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .count, .due, .foot, .empty { color: var(--secondary-text-color, #555e65); font-size: 14px; }
    .count { margin-inline-start: auto; }
    .item-area { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }
    .measure { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; }
    ul { margin: 0; padding: 0; list-style: none; flex: none; }
    .task-row { display: flex; align-items: center; gap: 7px; box-sizing: border-box; height: var(--task-row-height); min-width: 0; border-block-end: 1px solid var(--divider-color, #dadde0); }
    li:last-child { border-block-end-color: transparent; }
    .task-row button { border: 0; background: none; color: var(--task-accent); border-radius: 3px; padding: 0; width: 24px; height: 26px; flex: none; display: grid; place-items: center; cursor: pointer; }
    .task-row button::before { content: ""; width: 12px; height: 12px; border: 1px solid currentColor; border-radius: 3px; }
    button:disabled { opacity: .45; cursor: default; }
    .summary { min-width: 0; font-size: 17px; line-height: 1.05; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .due { margin-inline-start: auto; white-space: nowrap; flex: none; }
    .foot { margin-block-start: 5px; flex: none; display: flex; align-items: center; gap: 6px; }
    .has-undo .foot { min-height: var(--task-footer-height, 26px); }
    .foot span { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .undo { border: 0; background: none; color: var(--primary-color); padding: 0 6px; min-height: var(--task-footer-height, 26px); cursor: pointer; }
    .empty { flex: 1; display: grid; place-items: center; }
    @container (max-width: 540px) {
      ha-card { height: auto; }
      .columns { height: auto; grid-template-columns: minmax(0, 1fr); grid-auto-rows: 270px; }
      section + section { border-inline-start: 0; border-block-start: 1px solid var(--divider-color, #dadde0); }
    }
    @media (hover: none) and (pointer: coarse) {
      ha-card { --task-footer-height: 36px; }
      .task-row button { width: 36px; height: 36px; }
    }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraFamilyTasksCard.prototype, "hass", void 0);
__decorate([
    r$2()
], AuroraFamilyTasksCard.prototype, "config", void 0);
__decorate([
    r$2()
], AuroraFamilyTasksCard.prototype, "capacities", void 0);
AuroraFamilyTasksCard = __decorate([
    t$3("aurora-family-tasks-card")
], AuroraFamilyTasksCard);

const tabs = ["Display", "Hero", "Badges", "Recurring Dates", "Calendar", "Tasks"];
const months = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(undefined, { month: "long", timeZone: "UTC" }).format(Date.UTC(2026, i, 1)));
const repeatOptions = ["none", "weekly", "monthly", "yearly"];
const id = () => globalThis.crypto?.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
const input = (event) => event.target;
const selected = (event) => event.detail?.value;
const pickerValue = (photo) => photo ? { media_content_id: photo.source, media_content_type: "image/jpeg" } : undefined;
let AuroraFamilyManagerCard = class AuroraFamilyManagerCard extends i$5 {
    constructor() {
        super();
        this.tab = "Display";
        this.displayBusy = false;
        this.displayStatus = "";
        this.month = String(new Date().getMonth() + 1);
        this.preview = 0;
        this.draft = {};
        this.status = "Loading profile…";
        this.busy = false;
        this.dirty = false;
        this.profile = "family";
        this.defaults = {};
        this.checkUnsaved = (event) => {
            if (this.dirty) {
                event.preventDefault();
                event.returnValue = "";
            }
        };
        new FamilyDisplayClock(this, () => this.wallPeriod?.follow_current_month === true);
        new FamilySubscription(this, () => this.profile, (snapshot) => {
            const previous = this.incoming;
            if (previous && previous.revision > snapshot.revision)
                return;
            this.incoming = snapshot;
            this.wallPeriod = snapshot.profile.display;
            if (this.dirty && previous) {
                const { display: _previous, ...previousContent } = previous.profile;
                const { display, ...content } = snapshot.profile;
                if (JSON.stringify(previousContent) === JSON.stringify(content)) {
                    this.revision = snapshot.revision;
                    this.draft = { ...this.draft, display };
                }
            }
            if (this.dirty || this.busy || this.revision === snapshot.revision)
                return;
            this.accept(snapshot);
        }, () => { this.status = "Family profile unavailable."; });
    }
    setConfig(config) {
        this.profile = config.family_profile ?? "family";
        this.defaults = config.defaults ?? {};
        this.wallPath = config.wall_path && /^\/(?!\/)[^\\]*$/.test(config.wall_path) ? config.wall_path : undefined;
    }
    connectedCallback() {
        super.connectedCallback();
        window.addEventListener("beforeunload", this.checkUnsaved);
    }
    disconnectedCallback() {
        window.removeEventListener("beforeunload", this.checkUnsaved);
        super.disconnectedCallback();
    }
    accept(snapshot) {
        this.revision = snapshot.revision;
        this.wallPeriod = snapshot.profile.display;
        this.draft = structuredClone({
            ...this.defaults, ...snapshot.profile,
            calendar: { ...this.defaults.calendar, ...snapshot.profile.calendar },
            tasks: { ...this.defaults.tasks, ...snapshot.profile.tasks },
        });
        this.dirty = false;
        this.status = "";
    }
    get displayPeriod() {
        return displayedMonth(this.wallPeriod, new Date(), this.hass?.config?.time_zone);
    }
    async setDisplay(period) {
        if (!this.hass || this.revision === undefined || this.displayBusy)
            return;
        this.displayBusy = true;
        this.displayStatus = "";
        try {
            const snapshot = await this.hass.callWS({ ...familyRequest("set_display", this.profile), ...period });
            if (!this.incoming || snapshot.revision >= this.incoming.revision)
                this.wallPeriod = snapshot.profile.display;
        }
        catch {
            this.displayStatus = "Could not change the wall display. Try again.";
        }
        finally {
            this.displayBusy = false;
        }
    }
    display() {
        const period = this.displayPeriod;
        const set = (change) => void this.setDisplay({ ...period, ...change, follow_current_month: false });
        const prev = stepDisplay(period, -1);
        const next = stepDisplay(period, 1);
        return b `
      <section class="display-state">
        <div>Current wall display</div>
        <h2>${months[period.month - 1]} ${period.year}</h2>
        <div>${period.follow_current_month ? "Following current month" : "Manual month"}</div>
      </section>
      <fieldset ?disabled=${this.displayBusy}>
        <div class="actions">
          <button ?disabled=${prev.year < 1900} @click=${() => void this.setDisplay(prev)}>Previous</button>
          <button @click=${() => void this.setDisplay({ ...period, follow_current_month: true })}>Today</button>
          <button ?disabled=${next.year > 9999} @click=${() => void this.setDisplay(next)}>Next</button>
        </div>
        ${this.select("Month", months[period.month - 1], months, (month) => set({ month: months.indexOf(month) + 1 }))}
        ${this.number("Year", period.year, 1900, 9999, (year) => set({ year: Math.trunc(year) }))}
      </fieldset>
      ${this.wallPath ? b `<a class="wall-link" href=${this.hass?.hassUrl?.(this.wallPath) ?? this.wallPath}>Open Wall Display</a>` : A}
      <span role="status">${this.displayStatus}</span>`;
    }
    change(edit) {
        const next = structuredClone(this.draft);
        edit(next);
        this.draft = next;
        this.dirty = true;
        this.status = "Unsaved changes";
    }
    async save() {
        if (!this.hass || this.revision === undefined || this.busy)
            return;
        this.busy = true;
        try {
            const saved = await this.hass.callWS({
                ...familyRequest("save", this.profile), revision: this.revision, data: this.draft,
            });
            this.incoming = saved;
            this.accept(saved);
            this.status = "Saved";
        }
        catch {
            this.status = "Save failed. Your edits are still here. Check access, or reload the saved profile before trying again.";
        }
        finally {
            this.busy = false;
        }
    }
    photo(value, prior) {
        const source = value?.media_content_id;
        if (!source)
            return undefined;
        if (!stableLocalPhoto(source)) {
            this.status = "Choose a photo stored locally in Home Assistant.";
            return prior;
        }
        return { id: prior?.id ?? id(), source, position_x: prior?.position_x ?? 50, position_y: prior?.position_y ?? 50 };
    }
    picker(label, photo, update) {
        return this.selector(label, { media: { accept: ["image/*"], image_upload: true } }, pickerValue(photo), (value) => update(this.photo(value, photo)));
    }
    selector(label, selector, value, update) {
        return b `<ha-selector .hass=${this.hass} .label=${label} .selector=${selector}
      .value=${value} @value-changed=${(event) => update(selected(event))}></ha-selector>`;
    }
    picture(photo, appearance) {
        if (!photo)
            return A;
        const show = (url) => url ? b `<img src=${url} alt="" style=${o$2({
            objectPosition: `${photo.position_x ?? 50}% ${photo.position_y ?? 50}%`,
            objectFit: appearance?.fit,
            opacity: appearance?.opacity,
        })} @error=${(event) => { event.target.hidden = true; }}>` : A;
        const url = resolveFamilyMedia(this.hass, photo.source);
        return typeof url === "string" ? show(url) : url ? m(url.then(show), A) : A;
    }
    dayPhoto(label, empty, photo, appearance, update, remove) {
        const valid = photo && safeMediaSource(photo.source) ? photo : undefined;
        const choose = this.picker("Choose / Upload", undefined, (picked) => {
            if (picked)
                update({ ...valid, ...picked, id: valid?.id ?? picked.id,
                    position_x: valid?.position_x ?? picked.position_x, position_y: valid?.position_y ?? picked.position_y });
        });
        return b `<section class="day-photo">
      <strong>${label}</strong>
      ${valid ? b `
        ${this.picture(valid, appearance)}
        <details><summary>Replace</summary>${choose}</details>
        <button type="button" @click=${() => update(undefined)}>${remove}</button>
      ` : b `<p>${empty}</p>${choose}`}
    </section>`;
    }
    text(label, value, update, type = "text") {
        return b `<label>${label}<input type=${type} .value=${value}
      @change=${(event) => update(input(event).value)}></label>`;
    }
    number(label, value, min, max, update, step = 1) {
        return b `<label>${label}<input type="number" min=${min} max=${max} step=${step} .value=${String(value)}
      @change=${(event) => {
            const value = input(event).valueAsNumber;
            if (Number.isFinite(value))
                update(Math.max(min, Math.min(max, value)));
        }}></label>`;
    }
    toggle(label, value, update) {
        return b `<label class="toggle"><input type="checkbox" .checked=${value}
      @change=${(event) => update(input(event).checked)}>${label}</label>`;
    }
    select(label, value, choices, update) {
        return b `<label>${label}<select @change=${(event) => update(input(event).value)}>
      ${choices.map((choice) => b `<option ?selected=${value === choice}>${choice}</option>`)}
    </select></label>`;
    }
    entity(label, domain, value, update) {
        return this.selector(label, { entity: { filter: { domain } } }, value || undefined, (value) => update(String(value ?? "")));
    }
    json(label, value, update) {
        return b `<label>${label}<textarea rows="5" .value=${JSON.stringify(value, null, 2)}
      @change=${(event) => {
            const field = event.target;
            try {
                update(JSON.parse(field.value));
                field.setCustomValidity("");
            }
            catch {
                field.setCustomValidity("Enter valid JSON of the expected type.");
                field.reportValidity();
            }
        }}></textarea></label>`;
    }
    focal(photo, update) {
        return ["position_x", "position_y"].map((axis, index) => b `<label>Focal ${index ? "Y" : "X"}
      <input type="range" min="0" max="100" .value=${String(photo[axis] ?? 50)}
        @input=${(event) => update({ [axis]: Number(input(event).value) })}></label>`);
    }
    hero() {
        const hero = this.draft.hero ?? {};
        const photos = hero.months?.[this.month] ?? [];
        const current = photos[Math.min(this.preview, Math.max(0, photos.length - 1))];
        const set = (patch) => this.change((draft) => { draft.hero = { ...draft.hero, ...patch }; });
        const album = (next) => set({ months: { ...hero.months, [this.month]: next } });
        const patch = (photoId, value) => album(photos.map((photo) => photo.id === photoId ? { ...photo, ...value } : photo));
        const move = (index, step) => {
            const next = [...photos];
            const to = index + step;
            if (to < 0 || to >= next.length)
                return;
            [next[index], next[to]] = [next[to], next[index]];
            album(next);
        };
        const rules = hero.overrides ?? [];
        return b `
      <label>Month<select @change=${(event) => { this.month = input(event).value; this.preview = 0; }}>
        ${months.map((month, index) => b `<option value=${index + 1} ?selected=${this.month === String(index + 1)}>${month}</option>`)}
      </select></label>
      <button ?disabled=${this.displayBusy} @click=${() => void this.setDisplay({
            ...this.displayPeriod, month: Number(this.month), follow_current_month: false,
        })}>Show ${months[Number(this.month) - 1]} on wall</button>
      ${this.displayStatus ? b `<span role="status">${this.displayStatus}</span>` : A}
      ${this.picture(current)}
      ${current ? b `<div class="actions"><button @click=${() => { this.preview = (this.preview + photos.length - 1) % photos.length; }}>Previous</button>
        <span>${Math.min(this.preview + 1, photos.length)} of ${photos.length}</span>
        <button @click=${() => { this.preview = (this.preview + 1) % photos.length; }}>Next</button></div>` : A}
      ${this.selector("Choose or upload month photos", { media: { accept: ["image/*"], image_upload: true, multiple: true } }, photos.map(pickerValue), (values) => {
            const consumed = new Set();
            const next = (Array.isArray(values) ? values : values ? [values] : []).flatMap((value) => {
                const newPhoto = this.photo(value);
                if (!newPhoto)
                    return [];
                const prior = photos.find((photo) => photo.source === newPhoto.source && !consumed.has(photo.id));
                if (prior)
                    consumed.add(prior.id);
                return [prior ?? newPhoto];
            });
            album(next);
        })}
      ${c(photos, (photo) => photo.id, (photo, index) => b `<details><summary>Photo ${index + 1}</summary>
        ${this.picture(photo)}
        ${this.focal(photo, (value) => patch(photo.id, value))}
        ${this.picker("Replace photo", photo, (next) => next ? patch(photo.id, next) : album(photos.filter((item) => item.id !== photo.id)))}
        <div class="actions"><button @click=${() => move(index, -1)}>Move up</button>
          <button @click=${() => move(index, 1)}>Move down</button>
          <button @click=${() => album(photos.filter((item) => item.id !== photo.id))}>Remove</button></div>
      </details>`)}
      ${this.toggle("Play monthly slideshow", hero.slideshow_enabled !== false, (value) => set({ slideshow_enabled: value }))}
      ${this.number("Slideshow interval (seconds)", hero.slideshow_interval_seconds ?? 60, 15, 3600, (value) => set({ slideshow_interval_seconds: value }))}
      ${this.picker("Fallback photo", hero.fallback, (value) => set({ fallback: value }))}
      <details><summary>Special Hero Overrides</summary>
        ${c(rules, (rule) => rule.id, (rule) => {
            const update = (value) => set({ overrides: rules.map((item) => item.id === rule.id ? { ...item, ...value } : item) });
            return b `<article>
            ${this.text("Name", rule.name, (name) => update({ name }))}
            ${this.text("Event title contains", typeof rule.match.title === "string" ? rule.match.title : "", (title) => update({ match: { title } }))}
            ${this.number("Priority", rule.priority ?? 0, -1e3, 1000, (priority) => update({ priority }))}
            ${this.toggle("Enabled", rule.enabled !== false, (enabled) => update({ enabled }))}
            ${this.picker("Override photo", rule.photo, (photo) => update({ photo }))}
            ${rule.photo ? this.focal(rule.photo, (value) => update({ photo: { ...rule.photo, ...value } })) : A}
            <button @click=${() => set({ overrides: rules.filter((item) => item.id !== rule.id) })}>Remove override</button>
          </article>`;
        })}
        <button @click=${() => set({ overrides: [...rules, { id: id(), name: "New override", match: { title: "Birthday" } }] })}>Add override</button>
      </details>`;
    }
    dates(key) {
        const badges = key === "badges";
        const items = this.draft[key] ?? [];
        const set = (next) => this.change((draft) => { draft[key] = next; });
        return b `
      ${c(items, (item) => item.id, (item) => {
            const patch = (value) => set(items.map((entry) => entry.id === item.id ? { ...entry, ...value } : entry));
            const mode = item.photo_mode ?? "badge";
            const opacity = dayImageOpacity(item.photo_opacity, mode === "watermark" ? DEFAULT_WATERMARK_OPACITY : mode === "fill" ? 0.08 : 1);
            return b `<article>
          ${this.text(badges ? "Name" : "Title", (badges ? item.name : item.title) ?? "", (value) => patch(badges ? { name: value } : { title: value }))}
          ${this.text("Start date", item.start_date, (start_date) => patch({ start_date }), "date")}
          ${this.select("Repeat", item.recurrence, repeatOptions, (recurrence) => patch({ recurrence: recurrence }))}
          ${this.toggle("Enabled", item.enabled !== false, (enabled) => patch({ enabled }))}
          ${badges ? b `
            ${this.select("Shape", item.shape ?? "circle", ["circle", "rounded", "square"], (shape) => patch({ shape: shape }))}
            ${this.number("Size (px)", item.size ?? 30, 16, 64, (size) => patch({ size }))}
            ${this.select("Position", item.position ?? "top_right", ["top_right", "top_left", "bottom_right", "bottom_left"], (position) => patch({ position: position }))}
            ${this.number("Priority", item.priority ?? 0, -1e3, 1000, (priority) => patch({ priority }))}
          ` : b `
            ${this.select("Display as", item.display_mode ?? "event", ["event", "day_accent"], (display_mode) => patch({ display_mode: display_mode }))}
            ${this.text("Color", item.color ?? "#a9634b", (color) => patch({ color }), "color")}
            ${this.text("Icon (MDI)", item.icon ?? "", (icon) => patch({ icon }))}
            <label>Photo display<select @change=${(event) => patch({
                photo_mode: input(event).value, photo_opacity: item.photo_opacity ?? opacity,
            })}>
              <option value="badge" ?selected=${mode === "badge"}>Badge</option>
              <option value="watermark" ?selected=${mode === "watermark"}>Watermark</option>
              <option value="fill" ?selected=${mode === "fill"}>Full background</option>
            </select></label>
            ${mode === "watermark" ? b `
              ${this.number("Scale (%)", item.photo_scale ?? 50, 20, 90, (photo_scale) => patch({ photo_scale }))}
              ${this.select("Position", item.photo_position ?? "bottom_right", [...WATERMARK_POSITIONS], (photo_position) => patch({ photo_position: photo_position }))}
            ` : mode === "fill" ? b `
              ${this.select("Object fit", item.photo_fit ?? "cover", ["cover", "contain"], (photo_fit) => patch({ photo_fit: photo_fit }))}
              ${item.photo ? this.focal(item.photo, (value) => patch({ photo: { ...item.photo, ...value } })) : A}
            ` : A}
          `}
          ${dayImageOpacityControl(opacity, (photo_opacity) => patch({ photo_opacity }))}
          ${this.dayPhoto(badges ? "Badge photo" : "Photo", badges ? "No badge photo" : "No photo", item.photo, { opacity, fit: item.photo_fit }, (photo) => patch({ photo }), "Remove photo")}
          <button class="delete-rule" @click=${() => set(items.filter((entry) => entry.id !== item.id))}>
            ${badges ? "Delete badge rule" : "Delete recurring date"}
          </button>
        </article>`;
        })}
      <button @click=${() => {
            const now = new Date();
            const start_date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
            set([...items, { id: id(), start_date, recurrence: "none", enabled: true, photo_opacity: NEW_DAY_IMAGE_OPACITY }]);
        }}>Add ${badges ? "badge" : "recurring date"}</button>`;
    }
    appearanceRules(rules, update) {
        return b `
      ${rules.map((rule, index) => {
            const patch = (value) => update(rules.map((item, i) => i === index ? { ...item, ...value } : item));
            return b `<article>
          ${this.text("Name", rule.name ?? rule.id ?? "", (name) => patch({ name }))}
          ${this.toggle("Enabled", rule.enabled !== false, (enabled) => patch({ enabled }))}
          ${this.number("Priority", rule.priority ?? 0, -1e3, 1000, (priority) => patch({ priority }))}
          ${this.text("Background", rule.style?.background_color ?? "", (background_color) => patch({ style: { ...rule.style, background_color } }))}
          ${this.text("Border color", rule.style?.border_color ?? "", (border_color) => patch({ style: { ...rule.style, border_color } }))}
          ${this.json("Matching conditions", rule.match, (match) => {
                if (!match || typeof match !== "object" || Array.isArray(match))
                    throw new Error();
                patch({ match });
            })}
          <button @click=${() => update(rules.filter((_, i) => i !== index))}>Remove rule</button>
        </article>`;
        })}
      <button @click=${() => update([...rules, { id: id(), name: "New rule", enabled: false, match: {}, style: {} }])}>Add rule</button>
      <details><summary>Advanced appearance and matching</summary>
        ${this.json("Rules", rules, (value) => {
            if (!Array.isArray(value) || value.some((rule) => !rule || typeof rule !== "object" || !rule.match || !rule.style))
                throw new Error();
            update(value);
        })}
      </details>`;
    }
    calendar() {
        const settings = { ...FAMILY_EVENT_DEFAULTS, ...this.draft.calendar };
        const set = (patch) => this.change((draft) => { draft.calendar = { ...draft.calendar, ...patch }; });
        const sources = settings.sources ?? [];
        const wall = settings.wall_display ?? {};
        const fields = [
            ["Maximum event font (px)", "event_font_size", 11, 24, 1],
            ["Minimum event font (px)", "event_font_min_size", 10, 24, 1],
            ["Emergency width (px)", "event_font_unbounded_below_width", 0, 4000, 1],
            ["Event font weight", "event_font_weight", 400, 900, 100],
            ["Event line height", "event_line_height", 1, 1.5, 0.05],
        ];
        return b `
      <details><summary>Calendar sources</summary>
        ${sources.map((source, index) => {
            const update = (value) => set({ sources: sources.map((item, i) => i === index ? { ...item, ...value } : item) });
            return b `<article>
            ${this.entity("Calendar", "calendar", source.entity, (entity) => update({ entity }))}
            ${this.text("Display label", source.label ?? "", (label) => update({ label }))}
            ${this.text("Accent color", source.color ?? "#3b82f6", (color) => update({ color }), "color")}
            ${this.toggle("Enabled", source.enabled !== false, (enabled) => update({ enabled }))}
            <button @click=${() => set({ sources: sources.filter((_, i) => i !== index) })}>Remove calendar</button>
          </article>`;
        })}
        <button @click=${() => set({ sources: [...sources, { entity: "", enabled: true }] })}>Add calendar</button>
      </details>
      ${this.select("Week starts on", settings.week_start ?? "sunday", ["sunday", "monday"], (week_start) => set({ week_start: week_start }))}
      ${this.select("Default View", normalizeViewMode(settings.default_view), VIEW_MODES, (view) => set({ default_view: normalizeViewMode(view) }))}
      ${this.toggle("Wrap event titles", settings.wrap_event_titles ?? true, (wrap_event_titles) => set({ wrap_event_titles }))}
      ${this.toggle("Auto-fit event titles", settings.event_font_auto_fit ?? true, (event_font_auto_fit) => set({ event_font_auto_fit }))}
      ${fields.map(([label, key, min, max, step]) => this.number(label, settings[key] ?? CONFIG_DEFAULTS[key], min, max, (value) => set({ [key]: value }), step))}
      <details><summary>Wall display</summary>
        ${this.toggle("Wall display mode", wall.enabled ?? true, (enabled) => set({ wall_display: { ...wall, enabled } }))}
        ${WALL_CONTROLS.map((key) => this.toggle(key.replace(/_/g, " "), wall[key] ?? false, (value) => set({ wall_display: { ...wall, [key]: value } })))}
      </details>
      <details><summary>Event Styles</summary>
        ${this.appearanceRules(settings.event_styles ?? [], (event_styles) => set({ event_styles }))}</details>
      <details><summary>Day Styles</summary>
        ${this.appearanceRules(settings.day_styles ?? [], (day_styles) => set({ day_styles }))}</details>
      <details><summary>Advanced Day Media</summary>
        ${renderDayMediaEditor(settings.day_media ?? [], (day_media) => set({ day_media }), (media, change) => {
            const source = safeMediaSource(media.source);
            const fill = media.type === "background" && media.render_mode === "fill";
            const opacity = dayImageOpacity(media.opacity, media.type === "badge" ? 1
                : dayImageOpacity(settings.day_media_background_opacity, fill ? 0.08 : DEFAULT_WATERMARK_OPACITY));
            const photo = source ? { id: source, source,
                position_x: media.type === "background" ? media.focal_x : undefined,
                position_y: media.type === "background" ? media.focal_y : undefined } : undefined;
            return this.dayPhoto("Image", "No image", photo, { opacity, fit: media.object_fit ?? (media.type === "background" && !fill ? "contain" : "cover") }, (replacement) => change(replacement?.source), "Remove image");
        }, settings.day_media_background_opacity)}</details>`;
    }
    tasks() {
        const tasks = this.draft.tasks ?? {};
        const columns = tasks.columns ?? [
            { name: "Groceries", entity: "todo.aurora_test_groceries", icon: "mdi:cart-outline" },
            { name: "To Dos", entity: "todo.aurora_test_todos", icon: "mdi:check-circle-outline" },
            { name: "Household", entity: "todo.aurora_test_household", icon: "mdi:home-outline" },
        ];
        const set = (patch) => this.change((draft) => { draft.tasks = { ...draft.tasks, ...patch }; });
        return b `
      ${columns.map((column, index) => {
            const patch = (value) => set({ columns: columns.map((item, i) => i === index ? { ...item, ...value } : item) });
            return b `<article>
          ${this.text("Label", column.name, (name) => patch({ name }))}
          ${this.entity("To-do list", "todo", column.entity, (entity) => patch({ entity }))}
          ${this.text("Icon (MDI)", column.icon ?? "", (icon) => patch({ icon }))}
          ${this.toggle("Fit rows automatically", typeof column.max_items !== "number", (fit) => patch({ max_items: fit ? "auto" : 5 }))}
          ${typeof column.max_items === "number" ? this.number("Maximum rows", column.max_items, 1, 100, (max_items) => patch({ max_items })) : A}
        </article>`;
        })}
      ${this.toggle("Show counts", tasks.show_counts !== false, (show_counts) => set({ show_counts }))}
      ${this.toggle("Show due dates", tasks.show_due !== false, (show_due) => set({ show_due }))}`;
    }
    exportSettings() {
        if (!this.incoming)
            return;
        const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, profile: this.incoming.profile }, null, 2)], { type: "application/json" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "aurora-family-settings.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    render() {
        return b `<ha-card>
      <h1>Aurora Family Manager</h1>
      <nav aria-label="Family settings">${tabs.map((tab) => b `<button aria-pressed=${this.tab === tab}
        @click=${() => { this.tab = tab; }}>${tab}</button>`)}</nav>
      <fieldset ?disabled=${this.busy || this.revision === undefined}>
        ${this.tab === "Display" ? this.display() : this.tab === "Hero" ? this.hero() : this.tab === "Badges" ? this.dates("badges")
            : this.tab === "Recurring Dates" ? this.dates("recurring_dates") : this.tab === "Calendar" ? this.calendar() : this.tasks()}
      </fieldset>
      <footer ?hidden=${this.tab === "Display"}>
        <span role="status">${this.status}</span>
        <div class="actions"><button class="save" ?disabled=${!this.dirty || this.busy || this.revision === undefined}
          @click=${() => void this.save()}>Save</button>
          ${this.dirty ? b `<button @click=${() => {
            if (this.incoming && confirm("Discard unsaved changes?"))
                this.accept(this.incoming);
        }}>Reload saved</button>` : A}
          <button ?disabled=${!this.incoming} @click=${() => this.exportSettings()}>Export settings</button>
        </div>
      </footer>
    </ha-card>`;
    }
};
AuroraFamilyManagerCard.styles = i$8 `
    :host { display: block; box-sizing: border-box; min-width: 0; max-width: 820px; margin: auto; }
    ha-card { padding: clamp(12px, 4vw, 24px); box-sizing: border-box; min-width: 0; }
    h1 { font-size: 24px; margin: 0 0 16px; }
    .display-state h2 { margin: 6px 0; font-size: clamp(26px, 7vw, 40px); }
    .wall-link { min-height: 44px; display: inline-flex; align-items: center; }
    nav, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
    nav { margin-bottom: 18px; }
    button, input, select, textarea { font: inherit; min-width: 0; }
    button { min-height: 44px; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--divider-color, #bbb); color: var(--primary-text-color); background: var(--card-background-color); cursor: pointer; }
    button[aria-pressed="true"], .save { color: var(--text-primary-color, white); background: var(--primary-color, #216789); }
    button:disabled { opacity: .5; }
    fieldset { min-width: 0; padding: 0; border: 0; margin: 0; display: grid; gap: 12px; }
    label { min-width: 0; display: grid; gap: 4px; }
    input:not([type="checkbox"]), select, textarea, ha-selector { box-sizing: border-box; width: 100%; display: block; min-height: 44px; max-width: 100%; }
    input[type="range"] { margin: 0; }
    .day-photo { display: grid; gap: 8px; }
    .day-photo p { margin: 0; }
    .day-photo button { justify-self: start; }
    .delete-rule { color: var(--error-color, #a32626); border-color: currentColor; margin-top: 16px; }
    input:not([type="range"]):not([type="checkbox"]), select, textarea { border: 1px solid var(--divider-color, #bbb); border-radius: 6px; padding: 6px; background: var(--card-background-color); color: var(--primary-text-color); }
    .toggle { display: flex; align-items: center; gap: 8px; min-height: 44px; }
    .toggle input { width: 20px; height: 20px; }
    article, details { margin: 4px 0; padding: 10px; border: 1px solid var(--divider-color, #ccc); border-radius: 8px; min-width: 0; }
    article > *, details > * { margin: 6px 0; }
    summary { font-weight: 650; padding: 8px 0; cursor: pointer; }
    img { width: 100%; max-width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px; }
    footer { padding-top: 16px; }
    [role="status"] { display: block; margin-bottom: 6px; min-height: 1em; overflow-wrap: anywhere; }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraFamilyManagerCard.prototype, "hass", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "tab", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "wallPeriod", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "displayBusy", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "displayStatus", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "month", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "preview", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "draft", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "status", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "busy", void 0);
__decorate([
    r$2()
], AuroraFamilyManagerCard.prototype, "dirty", void 0);
AuroraFamilyManagerCard = __decorate([
    t$3("aurora-family-manager-card")
], AuroraFamilyManagerCard);

const VIEW_ICONS = {
    Month: "mdi:calendar-month",
    Week: "mdi:calendar-week",
    Biweek: "mdi:calendar-week-begin",
    Today: "mdi:white-balance-sunny",
    "Next 7 Days": "mdi:calendar-range",
};
const CALENDAR_FEATURE_CREATE_EVENT = 1;
const CALENDAR_FEATURE_DELETE_EVENT = 2;
const CALENDAR_FEATURE_UPDATE_EVENT = 4;
let AuroraCalendarCard = class AuroraCalendarCard extends i$5 {
    constructor() {
        super();
        this._viewMode = "Month";
        this._offset = 0;
        this._events = [];
        this._weatherByDate = {};
        this._loading = false;
        this._filterMenuOpen = false;
        this._viewMenuOpen = false;
        this._jumpMenuOpen = false;
        this._selectedEvent = null;
        this._wallDay = null;
        this._createDialogOpen = false;
        this._createDraft = null;
        this._createCalendarMenuOpen = false;
        this._editDialogOpen = false;
        this._editDraft = null;
        this._eventActionError = "";
        this._savingEvent = false;
        this._deletingEvent = false;
        this._deleteConfirmOpen = false;
        this._closingDialog = null;
        this._resolvedBackgroundImage = "";
        this._defaultViewLoaded = false;
        this._storageKey = "";
        this._lastFetchKey = "";
        this._lastWeatherFetchKey = "";
        this._pendingEventsRefresh = false;
        this._pendingWeatherRefresh = false;
        this._fetchRequestId = 0;
        this._backgroundMediaKey = "";
        this._backgroundMediaRequestId = 0;
        this._scheduleGridHeightSync = () => {
            if (this._gridHeightRaf) {
                cancelAnimationFrame(this._gridHeightRaf);
            }
            this._gridHeightRaf = requestAnimationFrame(() => {
                this._gridHeightRaf = requestAnimationFrame(() => {
                    this._gridHeightRaf = undefined;
                    this._syncGridHeightToViewport();
                });
            });
        };
        this._handleDocumentClick = (event) => {
            if (event.composedPath().includes(this))
                return;
            this._filterMenuOpen = false;
            this._viewMenuOpen = false;
            this._jumpMenuOpen = false;
        };
        this._handleStateChanged = (event) => {
            const entityId = event.data?.entity_id;
            if (!entityId || !this._config)
                return;
            if (entityId === this._configSensorEntityId) {
                this._queueRealtimeRefresh(true, true);
                return;
            }
            if (this._calendarEntityIds.has(entityId) || this._isAuroraFilterEntity(entityId)) {
                this._queueRealtimeRefresh(true, false);
                return;
            }
            if (this._config.show_weather && entityId === this._weatherEntity) {
                this._queueRealtimeRefresh(false, true);
            }
        };
        new FamilyDisplayClock(this, () => Boolean(this._family && this._family.display?.follow_current_month !== false && wallDisplayOptions(this._config).enabled));
        new FamilySubscription(this, () => this._familyBase?.family_profile, ({ profile }) => {
            const defaultChanged = this._family?.calendar?.default_view !== profile.calendar?.default_view;
            this._family = profile;
            this._applyFamilyConfig(defaultChanged);
        });
    }
    connectedCallback() {
        super.connectedCallback();
        window.addEventListener("resize", this._scheduleGridHeightSync);
        document.addEventListener("click", this._handleDocumentClick);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener("resize", this._scheduleGridHeightSync);
        document.removeEventListener("click", this._handleDocumentClick);
        if (this._gridHeightRaf) {
            cancelAnimationFrame(this._gridHeightRaf);
        }
        if (this._gridHeightRetry) {
            window.clearTimeout(this._gridHeightRetry);
        }
        this._clearRealtimeRefreshTimer();
        this._clearDialogCloseTimer();
        this._teardownRealtimeSubscriptions();
    }
    firstUpdated() {
        this._scheduleGridHeightSync();
    }
    _scheduleSettledGridHeightSync() {
        this._scheduleGridHeightSync();
        if (this._gridHeightRetry) {
            window.clearTimeout(this._gridHeightRetry);
        }
        this._gridHeightRetry = window.setTimeout(() => {
            this._gridHeightRetry = undefined;
            this._scheduleGridHeightSync();
        }, 120);
    }
    _syncGridHeightToViewport() {
        const mode = this._config?.height_mode || "auto";
        if (mode === "ha") {
            this.style.removeProperty("--aurora-grid-height");
            return;
        }
        if (mode === "natural") {
            this.style.setProperty("--aurora-grid-height", "auto");
            return;
        }
        if (mode === "fixed") {
            this.style.setProperty("--aurora-grid-height", this._safeCssHeight(this._config.fixed_height));
            return;
        }
        const area = this.shadowRoot?.querySelector(".calendar-area");
        if (!area)
            return;
        const bottomGap = 16;
        const available = window.innerHeight - area.getBoundingClientRect().top - bottomGap;
        const gridH = Math.max(320, Math.floor(available));
        this.style.setProperty("--aurora-grid-height", `${gridH}px`);
    }
    // ------------------------------------------------------------------
    // HA card lifecycle
    // ------------------------------------------------------------------
    setConfig(config) {
        if (this._familyBase?.family_profile !== config.family_profile)
            this._family = undefined;
        this._familyBase = config;
        this._applyFamilyConfig();
    }
    _applyFamilyConfig(applyDefault = true) {
        if (!this._familyBase)
            return;
        const defaults = this._familyBase.family_profile ? FAMILY_EVENT_DEFAULTS : {};
        const config = { ...defaults, ...this._familyBase, ...this._family?.calendar };
        const integration = config.integration || "aurora_calendar";
        this._config = normalizeTypography({ ...CONFIG_DEFAULTS, ...config, integration });
        this._storageKey = `aurora-calendar-${integration}`;
        if (applyDefault && this._family?.calendar?.default_view && VIEW_MODES.includes(this._family.calendar.default_view))
            this._viewMode = this._family.calendar.default_view;
    }
    getCardSize() {
        return 6;
    }
    getGridOptions() {
        return {
            columns: "full",
            min_columns: 6,
            rows: 12,
            min_rows: 6,
        };
    }
    static getConfigElement() {
        return document.createElement("aurora-calendar-card-editor");
    }
    static getStubConfig() {
        return { type: "custom:aurora-calendar-card", integration: "aurora_calendar", ...CONFIG_DEFAULTS };
    }
    // hass is set by HA on every state change — init view only once, then keep events fresh
    updated(changed) {
        if (changed.has("_config") && this._config) {
            applyTypography(this, this._config, "view_title_");
            loadFontStylesheet(this._config.font_stylesheet_url);
        }
        this._scheduleSettledGridHeightSync();
        if (changed.has("hass") && this.hass && !this._defaultViewLoaded) {
            this._initViewMode();
            this._defaultViewLoaded = true;
        }
        if (this.hass && this._config) {
            this._syncRealtimeSubscriptions();
            this._resolveBackgroundMediaIfNeeded();
            const key = this._fetchKey;
            if (key !== this._lastFetchKey) {
                this._lastFetchKey = key;
                void this._fetchEvents();
            }
            const weatherKey = this._weatherFetchKey;
            if (weatherKey !== this._lastWeatherFetchKey) {
                this._lastWeatherFetchKey = weatherKey;
                void this._fetchWeather();
            }
        }
    }
    // ------------------------------------------------------------------
    // View mode initialisation (localStorage → HA default → "Month")
    // ------------------------------------------------------------------
    _initViewMode() {
        const persisted = loadPersistedView(this._storageKey);
        if (persisted) {
            this._viewMode = persisted;
            return;
        }
        const selectId = `select.${this._config.integration}_view_mode`;
        const haDefault = this.hass?.states[selectId]?.state;
        if (haDefault && VIEW_MODES.includes(haDefault)) {
            this._viewMode = haDefault;
        }
    }
    // ------------------------------------------------------------------
    // Derived data from HA entities
    // ------------------------------------------------------------------
    get _calendars() {
        if (Array.isArray(this._family?.calendar?.sources))
            return this._family.calendar.sources
                .filter((item) => item.enabled !== false && /^calendar\.[a-z0-9_]+$/.test(item.entity))
                .map((item) => ({ entity_id: item.entity, person: item.label || item.entity, color: item.color || "#3b82f6", avatar: "" }));
        const persons = this._persons;
        return (this._configAttrs.calendars ?? []).map((cal) => {
            const fallbackPerson = cal.entity_id
                .replace(/^calendar\./, "")
                .replace(/_/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase());
            const person = cal.person || fallbackPerson;
            const personInfo = persons.find((p) => p.person === person);
            return {
                ...cal,
                person,
                color: personInfo?.color || cal.color || "#3B82F6",
                avatar: personInfo?.avatar || cal.avatar || "",
            };
        });
    }
    get _writableCalendars() {
        return this._calendars.filter((calendar) => this._supportsCalendarFeature(calendar.entity_id, CALENDAR_FEATURE_CREATE_EVENT));
    }
    _calendarByEntity(entityId) {
        return this._calendars.find((calendar) => calendar.entity_id === entityId);
    }
    _draftColor(draft) {
        if (!draft)
            return "var(--primary-color)";
        return this._calendarByEntity(draft.calendarEntity)?.color || "var(--primary-color)";
    }
    _personAvatarMarkup(person, color, avatarUrl) {
        const initial = (person || "?").charAt(0).toUpperCase();
        return b `
      <span class="event-dialog-avatar" style="--person-color: ${color}">
        ${avatarUrl
            ? b `<img src="${avatarUrl}" alt="${person}" />`
            : b `${initial}`}
      </span>
    `;
    }
    _eventAvatarMarkup(event) {
        const calendar = this._calendarByEntity(event.calendarEntity);
        return this._personAvatarMarkup(event.person, calendar?.color || event.color, calendar?.avatar);
    }
    get _managedWall() {
        return Boolean(this._family && wallDisplayOptions(this._config).enabled);
    }
    get _displayDate() {
        if (!this._managedWall)
            return undefined;
        const period = this._family?.display;
        return period && !period.follow_current_month
            ? new Date(period.year, period.month - 1, 1)
            : localToday(new Date(), this.hass?.config?.time_zone);
    }
    get _visibleView() {
        return this._managedWall ? normalizeViewMode(this._family?.calendar?.default_view) : this._viewMode;
    }
    get _visibleRange() {
        const anchor = this._displayDate;
        return getDateRange(this._visibleView, anchor ? 0 : this._offset, this._config.week_start, anchor);
    }
    get _fetchKey() {
        const [start, end] = this._visibleRange;
        const cals = JSON.stringify(this._calendars.map((c) => [c.entity_id, c.person, c.color]));
        return `${start.toISOString()}|${end.toISOString()}|${cals}`;
    }
    get _filteredEvents() {
        const events = this._events.filter((e) => this._filters[e.person] !== false);
        if (!this._family?.recurring_dates?.length)
            return events;
        const [start, end] = this._visibleRange;
        return [...events, ...familyEvents(this._family.recurring_dates, start, end)];
    }
    get _weatherEntity() {
        return String(this._configAttrs.weather_entity ?? "");
    }
    get _weatherFetchKey() {
        const [start, end] = this._visibleRange;
        return [
            this._config.show_weather ? "show" : "hide",
            this._weatherEntity,
            start.toISOString(),
            end.toISOString(),
        ].join("|");
    }
    async _fetchEvents() {
        const [start, end] = this._visibleRange;
        const calendars = this._calendars;
        const requestId = ++this._fetchRequestId;
        if (calendars.length === 0) {
            this._events = [];
            this._loading = false;
            return;
        }
        this._loading = true;
        try {
            const events = await fetchEventsForRange(this.hass, calendars, start, end);
            if (requestId === this._fetchRequestId) {
                this._events = events;
            }
        }
        finally {
            if (requestId === this._fetchRequestId) {
                this._loading = false;
            }
        }
    }
    _syncRealtimeSubscriptions() {
        const connection = this.hass?.connection;
        if (!connection || connection === this._subscribedConnection)
            return;
        this._teardownRealtimeSubscriptions();
        this._subscribedConnection = connection;
        void connection
            .subscribeEvents(this._handleStateChanged, "state_changed")
            .then((unsubscribe) => {
            if (this._subscribedConnection === connection) {
                this._unsubscribeStateChanged = unsubscribe;
            }
            else {
                unsubscribe();
            }
        });
    }
    _teardownRealtimeSubscriptions() {
        this._unsubscribeStateChanged?.();
        this._unsubscribeStateChanged = undefined;
        this._subscribedConnection = undefined;
    }
    _queueRealtimeRefresh(events, weather, delay = 350) {
        this._pendingEventsRefresh || (this._pendingEventsRefresh = events);
        this._pendingWeatherRefresh || (this._pendingWeatherRefresh = weather);
        this._clearRealtimeRefreshTimer();
        this._realtimeRefreshTimer = window.setTimeout(() => {
            this._realtimeRefreshTimer = undefined;
            const refreshEvents = this._pendingEventsRefresh;
            const refreshWeather = this._pendingWeatherRefresh;
            this._pendingEventsRefresh = false;
            this._pendingWeatherRefresh = false;
            if (refreshEvents) {
                this._lastFetchKey = "";
                void this._fetchEvents();
            }
            if (refreshWeather) {
                this._lastWeatherFetchKey = "";
                void this._fetchWeather();
            }
        }, delay);
    }
    _clearRealtimeRefreshTimer() {
        if (!this._realtimeRefreshTimer)
            return;
        window.clearTimeout(this._realtimeRefreshTimer);
        this._realtimeRefreshTimer = undefined;
    }
    _clearDialogCloseTimer() {
        if (!this._dialogCloseTimer)
            return;
        window.clearTimeout(this._dialogCloseTimer);
        this._dialogCloseTimer = undefined;
    }
    _closeDialogWithTransition(kind, afterClose) {
        if (this._closingDialog)
            return;
        this._clearDialogCloseTimer();
        this._closingDialog = kind;
        this._dialogCloseTimer = window.setTimeout(() => {
            this._dialogCloseTimer = undefined;
            afterClose();
            this._closingDialog = null;
        }, 170);
    }
    get _configSensorEntityId() {
        return `sensor.${this._config.integration}_events`;
    }
    get _calendarEntityIds() {
        return new Set(this._calendars.map((calendar) => calendar.entity_id));
    }
    _isAuroraFilterEntity(entityId) {
        return entityId.startsWith(`switch.${this._config.integration}_filter_`);
    }
    async _fetchWeather() {
        if (!this._config.show_weather || !this._weatherEntity) {
            this._weatherByDate = {};
            return;
        }
        this._weatherByDate = await fetchDailyWeather(this.hass, this._weatherEntity);
    }
    _daysInRange(start, end) {
        const days = [];
        const cur = new Date(start);
        while (cur <= end) {
            days.push(new Date(cur));
            cur.setDate(cur.getDate() + 1);
        }
        return days;
    }
    get _configAttrs() {
        const id = `sensor.${this._config.integration}_events`;
        return (this.hass?.states[id]?.attributes ?? {});
    }
    get _persons() {
        if (this._family?.calendar?.sources)
            return this._calendars.map((calendar) => ({
                person: calendar.person, slug: calendar.entity_id.split(".")[1], color: calendar.color, avatar: calendar.avatar,
            }));
        return this._configAttrs.persons ?? [];
    }
    get _filters() {
        return (this._configAttrs.filters ?? {});
    }
    get _timeGridEvents() {
        return this._filteredEvents.map((event) => ({
            ...event,
            canDragEdit: !event.all_day && !event.recurrenceId && this._canUpdateEvent(event),
        }));
    }
    // ------------------------------------------------------------------
    // User actions (all local — no HA service calls for navigation)
    // ------------------------------------------------------------------
    _navigate(dir) {
        this._offset += dir;
    }
    _resetToToday() {
        this._offset = 0;
    }
    _selectView(mode) {
        this._viewMode = mode;
        this._offset = 0;
        this._viewMenuOpen = false;
        persistView(this._storageKey, mode);
    }
    _handleDaySelect(event) {
        if (event.detail.events) {
            this._wallDay = { date: event.detail.date, events: event.detail.events };
            void this.updateComplete.then(() => this.shadowRoot?.querySelector(".wall-day-close")?.focus());
            return;
        }
        this._viewMode = "Today";
        this._offset = this._dayDiff(localToday(), event.detail.date);
        this._viewMenuOpen = false;
        this._filterMenuOpen = false;
        this._jumpMenuOpen = false;
        persistView(this._storageKey, "Today");
    }
    _toggleFilter(person) {
        this.hass.callService("aurora_calendar", "toggle_filter", { person });
    }
    _handleWeekEmptyClick() {
        this._navigate(1);
    }
    _toggleFilterMenu() {
        this._filterMenuOpen = !this._filterMenuOpen;
        this._viewMenuOpen = false;
        this._jumpMenuOpen = false;
    }
    _toggleViewMenu() {
        this._viewMenuOpen = !this._viewMenuOpen;
        this._filterMenuOpen = false;
        this._jumpMenuOpen = false;
    }
    _toggleJumpMenu() {
        this._jumpMenuOpen = !this._jumpMenuOpen;
        this._filterMenuOpen = false;
        this._viewMenuOpen = false;
    }
    _jumpMonthValue() {
        const today = localToday();
        const ref = new Date(today.getFullYear(), today.getMonth() + this._offset, 1);
        return `${ref.getFullYear()}-${String(ref.getMonth() + 1).padStart(2, "0")}`;
    }
    _jumpDateValue(start) {
        const active = this._visibleView === "Today" || this._visibleView === "Next 7 Days"
            ? start
            : localToday();
        return this._dateInputValue(active);
    }
    _handleJumpMonth(event) {
        const value = event.target.value;
        if (!value)
            return;
        const [year, month] = value.split("-").map(Number);
        if (!year || !month)
            return;
        const today = localToday();
        this._offset = (year - today.getFullYear()) * 12 + (month - 1 - today.getMonth());
        this._jumpMenuOpen = false;
    }
    _handleJumpDate(event) {
        const value = event.target.value;
        if (!value)
            return;
        const selected = new Date(`${value}T00:00:00`);
        if (Number.isNaN(selected.getTime()))
            return;
        const today = localToday();
        if (this._visibleView === "Today") {
            this._offset = this._dayDiff(today, selected);
        }
        else if (this._visibleView === "Next 7 Days") {
            this._offset = Math.trunc(this._dayDiff(today, selected) / 7);
        }
        else if (this._visibleView === "Week") {
            const currentStart = getDateRange("Week", 0, this._config.week_start)[0];
            const selectedStart = this._startOfWeek(selected);
            this._offset = Math.trunc(this._dayDiff(currentStart, selectedStart) / 7);
        }
        else if (this._visibleView === "Biweek") {
            const currentStart = getDateRange("Biweek", 0, this._config.week_start)[0];
            const selectedStart = this._startOfWeek(selected);
            this._offset = Math.trunc(this._dayDiff(currentStart, selectedStart) / 14);
        }
        this._jumpMenuOpen = false;
    }
    _handleJumpInputClick(event) {
        event.stopPropagation();
    }
    _handleEventOpen(event) {
        this._openEventDetail(event.detail.event);
    }
    _openEventDetail(event) {
        this._clearDialogCloseTimer();
        this._closingDialog = null;
        this._eventActionError = "";
        this._deleteConfirmOpen = false;
        this._editDialogOpen = false;
        this._editDraft = null;
        this._selectedEvent = event;
    }
    _closeWallDay() {
        this._wallDay = null;
    }
    _closeEventDialog() {
        if (this._deletingEvent)
            return;
        this._closeDialogWithTransition("event", () => {
            this._eventActionError = "";
            this._deleteConfirmOpen = false;
            this._editDialogOpen = false;
            this._editDraft = null;
            this._selectedEvent = null;
        });
    }
    _supportsCalendarFeature(entityId, feature) {
        const raw = this.hass?.states[entityId]?.attributes?.supported_features;
        const features = typeof raw === "number" ? raw : Number(raw);
        return Number.isFinite(features) && (features & feature) === feature;
    }
    _defaultCreateDate() {
        if (this._displayDate)
            return this._displayDate;
        const [start, end] = this._visibleRange;
        const today = localToday();
        if (today >= start && today <= end)
            return today;
        if (this._visibleView === "Month") {
            return new Date(today.getFullYear(), today.getMonth() + this._offset, 1);
        }
        return start;
    }
    _defaultCreateTimes(baseDate) {
        const today = localToday();
        if (this._sameLocalDay(baseDate, today)) {
            const now = new Date();
            const startHour = Math.min(22, Math.max(8, now.getHours() + 1));
            return [`${String(startHour).padStart(2, "0")}:00`, `${String(startHour + 1).padStart(2, "0")}:00`];
        }
        return ["09:00", "10:00"];
    }
    _sameLocalDay(a, b) {
        return a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate();
    }
    _openCreateDialog() {
        this._clearDialogCloseTimer();
        this._closingDialog = null;
        const calendar = this._writableCalendars[0] || this._calendars[0];
        const baseDate = this._defaultCreateDate();
        const [startTime, endTime] = this._defaultCreateTimes(baseDate);
        const date = this._dateInputValue(baseDate);
        this._createDraft = {
            calendarEntity: calendar?.entity_id || "",
            title: "",
            allDay: false,
            startDate: date,
            endDate: date,
            startTime,
            endTime,
            location: "",
            description: "",
        };
        this._eventActionError = "";
        this._createDialogOpen = true;
        this._filterMenuOpen = false;
        this._viewMenuOpen = false;
        this._jumpMenuOpen = false;
    }
    _closeCreateDialog() {
        if (this._savingEvent)
            return;
        this._closeDialogWithTransition("create", () => {
            this._eventActionError = "";
            this._createCalendarMenuOpen = false;
            this._createDialogOpen = false;
            this._createDraft = null;
        });
    }
    _addDays(date, days) {
        const next = new Date(date);
        next.setDate(next.getDate() + days);
        return next;
    }
    _addDaysToDateInput(value, days) {
        const date = new Date(`${value}T00:00:00`);
        if (Number.isNaN(date.getTime()))
            return value;
        return this._dateInputValue(this._addDays(date, days));
    }
    _normalizeDraft(draft) {
        return normalizeDraft(draft);
    }
    _draftError(draft) {
        return draftError(draft);
    }
    _updateDraft(draft, field, value) {
        const next = { ...draft, [field]: value };
        return this._normalizeDraft(next);
    }
    _updateCreateDraft(field, value) {
        if (!this._createDraft)
            return;
        this._eventActionError = "";
        this._createDraft = this._updateDraft(this._createDraft, field, value);
    }
    _updateEditDraft(field, value) {
        if (!this._editDraft)
            return;
        this._eventActionError = "";
        this._editDraft = this._updateDraft(this._editDraft, field, value);
    }
    _eventActionErrorMessage(error) {
        if (error instanceof Error && error.message)
            return error.message;
        if (typeof error === "object" && error && "message" in error) {
            return String(error.message || "Calendar action failed");
        }
        return "Calendar action failed";
    }
    _toggleCreateCalendarMenu() {
        this._createCalendarMenuOpen = !this._createCalendarMenuOpen;
    }
    _selectCreateCalendar(entityId) {
        this._updateCreateDraft("calendarEntity", entityId);
        this._createCalendarMenuOpen = false;
    }
    async _handleCreateSubmit(event) {
        event.preventDefault();
        const draft = this._createDraft;
        if (!draft || this._savingEvent)
            return;
        const summary = draft.title.trim();
        if (!summary || !draft.calendarEntity)
            return;
        const data = { summary };
        const description = draft.description.trim();
        const location = draft.location.trim();
        if (description)
            data.description = description;
        if (location)
            data.location = location;
        if (draft.allDay) {
            if (!draft.startDate || !draft.endDate || draft.endDate < draft.startDate) {
                this._eventActionError = "End date must be on or after start date.";
                return;
            }
            data.start_date = draft.startDate;
            data.end_date = this._addDaysToDateInput(draft.endDate, 1);
        }
        else {
            const startDateTime = `${draft.startDate} ${draft.startTime}:00`;
            const endDateTime = `${draft.endDate} ${draft.endTime}:00`;
            if (!draft.startDate || !draft.endDate || !draft.startTime || !draft.endTime || endDateTime <= startDateTime) {
                this._eventActionError = "End time must be after start time.";
                return;
            }
            data.start_date_time = startDateTime;
            data.end_date_time = endDateTime;
        }
        this._savingEvent = true;
        this._eventActionError = "";
        try {
            await this.hass.callService("calendar", "create_event", data, {
                entity_id: draft.calendarEntity,
            });
            this._createDialogOpen = false;
            this._createDraft = null;
            this._lastFetchKey = "";
            await this._fetchEvents();
        }
        catch (error) {
            this._eventActionError = this._eventActionErrorMessage(error);
        }
        finally {
            this._savingEvent = false;
        }
    }
    _canDeleteEvent(event) {
        return Boolean(event.uid) &&
            this._supportsCalendarFeature(event.calendarEntity, CALENDAR_FEATURE_DELETE_EVENT);
    }
    _canUpdateEvent(event) {
        return Boolean(event.uid) &&
            this._supportsCalendarFeature(event.calendarEntity, CALENDAR_FEATURE_UPDATE_EVENT);
    }
    _openEditDialog() {
        const event = this._selectedEvent;
        if (!event)
            return;
        if (!this._canUpdateEvent(event)) {
            this._eventActionError = "This calendar event cannot be edited from Aurora.";
            return;
        }
        const start = this._eventDate(event.start, event.all_day);
        const end = this._eventDate(event.end, event.all_day);
        const endDateInput = event.all_day
            ? this._addDaysToDateInput(this._dateInputValue(end), -1)
            : this._dateInputValue(end);
        this._editDraft = this._normalizeDraft({
            calendarEntity: event.calendarEntity,
            title: event.title,
            allDay: event.all_day,
            startDate: this._dateInputValue(start),
            endDate: endDateInput,
            startTime: this._timeInputValue(start),
            endTime: this._timeInputValue(end),
            location: event.location || "",
            description: event.description || "",
        });
        this._eventActionError = "";
        this._deleteConfirmOpen = false;
        this._clearDialogCloseTimer();
        this._closingDialog = null;
        this._editDialogOpen = true;
    }
    _closeEditDialog() {
        if (this._savingEvent)
            return;
        this._closeDialogWithTransition("edit", () => {
            this._eventActionError = "";
            this._editDialogOpen = false;
            this._editDraft = null;
        });
    }
    _openDeleteConfirm(locale) {
        const event = this._selectedEvent;
        if (!event)
            return;
        if (!this._canDeleteEvent(event)) {
            this._eventActionError = t$2(locale, "deleteEventUnavailable");
            return;
        }
        this._eventActionError = "";
        this._deleteConfirmOpen = true;
    }
    _cancelDeleteConfirm() {
        if (this._deletingEvent)
            return;
        this._deleteConfirmOpen = false;
    }
    async _deleteSelectedEvent(locale) {
        const event = this._selectedEvent;
        if (!event || this._deletingEvent)
            return;
        if (!this._canDeleteEvent(event) || !event.uid) {
            this._eventActionError = t$2(locale, "deleteEventUnavailable");
            return;
        }
        const data = { uid: event.uid };
        if (event.recurrenceId) {
            data.recurrence_id = event.recurrenceId;
        }
        this._deletingEvent = true;
        this._eventActionError = "";
        try {
            await this.hass.callWS({
                type: "calendar/event/delete",
                entity_id: event.calendarEntity,
                ...data,
            });
            this._deleteConfirmOpen = false;
            this._selectedEvent = null;
            this._lastFetchKey = "";
            await this._fetchEvents();
        }
        catch (error) {
            this._eventActionError = this._eventActionErrorMessage(error);
        }
        finally {
            this._deletingEvent = false;
        }
    }
    async _handleEditSubmit(event) {
        event.preventDefault();
        const selected = this._selectedEvent;
        const draft = this._editDraft;
        if (!selected || !draft || !selected.uid || this._savingEvent)
            return;
        const eventPayload = this._eventPayloadFromDraft(draft, true);
        if (!eventPayload)
            return;
        eventPayload.description = draft.description.trim();
        eventPayload.location = draft.location.trim();
        const data = {
            type: "calendar/event/update",
            entity_id: selected.calendarEntity,
            uid: selected.uid,
            event: eventPayload,
        };
        if (selected.recurrenceId) {
            data.recurrence_id = selected.recurrenceId;
        }
        this._savingEvent = true;
        this._eventActionError = "";
        try {
            await this.hass.callWS(data);
            this._editDialogOpen = false;
            this._editDraft = null;
            this._selectedEvent = null;
            this._lastFetchKey = "";
            await this._fetchEvents();
        }
        catch (error) {
            this._eventActionError = this._eventActionErrorMessage(error);
        }
        finally {
            this._savingEvent = false;
        }
    }
    async _handleEventMove(event) {
        const calendarEvent = event.detail.event;
        if (!calendarEvent.uid || !this._canUpdateEvent(calendarEvent))
            return;
        const payload = {
            summary: calendarEvent.title,
            dtstart: event.detail.start,
            dtend: event.detail.end,
            description: calendarEvent.description || "",
            location: calendarEvent.location || "",
        };
        const data = {
            type: "calendar/event/update",
            entity_id: calendarEvent.calendarEntity,
            uid: calendarEvent.uid,
            event: payload,
        };
        this._loading = true;
        try {
            await this.hass.callWS(data);
            this._lastFetchKey = "";
            await this._fetchEvents();
        }
        catch (error) {
            console.error("Aurora Calendar: failed to move event", error);
        }
        finally {
            this._loading = false;
        }
    }
    _startOfWeek(date) {
        const startDay = this._config.week_start === "monday" ? 1 : 0;
        const d = new Date(date);
        const diff = (d.getDay() - startDay + 7) % 7;
        d.setDate(d.getDate() - diff);
        d.setHours(0, 0, 0, 0);
        return d;
    }
    _dayDiff(start, end) {
        return Math.round((end.getTime() - start.getTime()) / 86400000);
    }
    _dateInputValue(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }
    _timeInputValue(date) {
        return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    }
    _eventPayloadFromDraft(draft, useIsoSeparator = false) {
        const summary = draft.title.trim();
        if (!summary || !draft.calendarEntity)
            return null;
        const payload = { summary };
        const description = draft.description.trim();
        const location = draft.location.trim();
        if (description)
            payload.description = description;
        if (location)
            payload.location = location;
        if (draft.allDay) {
            if (!draft.startDate || !draft.endDate || draft.endDate < draft.startDate) {
                this._eventActionError = "End date must be on or after start date.";
                return null;
            }
            payload.dtstart = draft.startDate;
            payload.dtend = this._addDaysToDateInput(draft.endDate, 1);
            return payload;
        }
        const separator = useIsoSeparator ? "T" : " ";
        const startDateTime = `${draft.startDate}${separator}${draft.startTime}:00`;
        const endDateTime = `${draft.endDate}${separator}${draft.endTime}:00`;
        if (!draft.startDate || !draft.endDate || !draft.startTime || !draft.endTime || endDateTime <= startDateTime) {
            this._eventActionError = "End time must be after start time.";
            return null;
        }
        payload.dtstart = startDateTime;
        payload.dtend = endDateTime;
        return payload;
    }
    _eventDateLabel(event, locale) {
        const start = this._eventDate(event.start, event.all_day);
        return new Intl.DateTimeFormat(locale, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
        }).format(start);
    }
    _eventTimeLabel(event, locale) {
        if (event.all_day)
            return t$2(locale, "allDayLabel");
        const start = this._eventDate(event.start, false);
        const end = this._eventDate(event.end, false);
        const formatter = new Intl.DateTimeFormat(locale, {
            hour: "numeric",
            minute: "2-digit",
        });
        return `${formatter.format(start)} - ${formatter.format(end)}`;
    }
    _eventDate(value, allDay) {
        return new Date(allDay && !value.includes("T") ? `${value}T00:00:00` : value);
    }
    _renderWallDay(locale) {
        if (!this._wallDay || this._selectedEvent)
            return A;
        const { date, events } = this._wallDay;
        const label = new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(date);
        return b `
      <div class="event-dialog-backdrop" @click=${this._closeWallDay}>
        <section class="event-dialog create-dialog themed-dialog wall-day-dialog" role="dialog" aria-modal="true"
          aria-label=${label} @click=${(event) => event.stopPropagation()}
          @keydown=${(event) => { if (event.key === "Escape")
            this._closeWallDay(); }}>
          <header class="create-dialog-header">
            <ha-icon icon="mdi:calendar-text"></ha-icon>
            <h2>${label}</h2>
            <button type="button" class="create-dialog-close wall-day-close"
              @click=${this._closeWallDay} aria-label=${t$2(locale, "close")}>x</button>
          </header>
          <div class="create-form event-view-form">
            ${events.length ? events.map((event) => b `
              <button type="button" class="wall-day-event" @click=${() => this._openEventDetail(event)}>
                <strong>${event.title}</strong>
                <span>${this._eventTimeLabel(event, locale)} · ${event.calendarName || event.person}</span>
              </button>
            `) : b `<p>${t$2(locale, "noEvents")}</p>`}
          </div>
        </section>
      </div>
    `;
    }
    _renderEventDialog(locale) {
        const event = this._selectedEvent;
        if (!event)
            return A;
        const textColor = this._contrastText(event.color);
        const canDelete = this._canDeleteEvent(event);
        const canUpdate = this._canUpdateEvent(event);
        return b `
      <div class="event-dialog-backdrop ${this._closingDialog === "event" ? "closing" : ""}" @click=${this._closeEventDialog}>
        <section
          class="event-dialog create-dialog themed-dialog"
          style="--event-color: ${event.color}; --event-text-color: ${textColor};"
          role="dialog"
          aria-modal="true"
          aria-label=${event.title}
          @click=${(e) => e.stopPropagation()}
        >
          <header class="create-dialog-header">
            <ha-icon icon="mdi:calendar-text"></ha-icon>
            <h2>${event.title}</h2>
            <button class="create-dialog-close" @click=${this._closeEventDialog} aria-label=${t$2(locale, "close")}>x</button>
          </header>

          <div class="create-form event-view-form">
            <div class="form-notice event-owner-strip">
              ${this._eventAvatarMarkup(event)}
              <span>${event.calendarName || event.person}</span>
            </div>
            <div class="detail-row">
              <ha-icon icon="mdi:calendar"></ha-icon>
              <div>
                <span class="detail-label">${t$2(locale, "date")}</span>
                <span class="detail-value">${this._eventDateLabel(event, locale)}</span>
              </div>
            </div>
            <div class="detail-row">
              <ha-icon icon="mdi:clock-outline"></ha-icon>
              <div>
                <span class="detail-label">${t$2(locale, "time")}</span>
                <span class="detail-value">${this._eventTimeLabel(event, locale)}</span>
              </div>
            </div>
            <div class="detail-row">
              <ha-icon icon="mdi:calendar-account"></ha-icon>
              <div>
                <span class="detail-label">${t$2(locale, "calendar")}</span>
                <span class="detail-value">${event.calendarName || event.calendarEntity}</span>
              </div>
            </div>
            ${event.location ? b `
              <div class="detail-row">
                <ha-icon icon="mdi:map-marker-outline"></ha-icon>
                <div>
                  <span class="detail-label">${t$2(locale, "location")}</span>
                  <span class="detail-value">${event.location}</span>
                </div>
              </div>
            ` : A}
            ${event.description ? b `
              <div class="detail-section">
                <span class="detail-label">${t$2(locale, "description")}</span>
                <p>${event.description}</p>
              </div>
            ` : A}
            ${this._eventActionError ? b `
              <div class="event-action-error">${this._eventActionError}</div>
            ` : A}
            ${this._deleteConfirmOpen ? b `
              <div class="delete-confirm-panel">
                <div>
                  <strong>${t$2(locale, "deleteEventConfirm")}</strong>
                  <span>${event.title}</span>
                </div>
                <div class="event-dialog-actions">
                  <button
                    class="secondary-action"
                    @click=${this._cancelDeleteConfirm}
                    ?disabled=${this._deletingEvent}
                  >
                    ${t$2(locale, "cancel")}
                  </button>
                  <button
                    class="danger-action"
                    @click=${() => this._deleteSelectedEvent(locale)}
                    ?disabled=${this._deletingEvent}
                  >
                    <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                    <span>${this._deletingEvent ? t$2(locale, "loading") : t$2(locale, "deleteEvent")}</span>
                  </button>
                </div>
              </div>
            ` : b `
              <div class="event-dialog-actions">
                <button
                  class="secondary-action"
                  @click=${this._openEditDialog}
                  ?disabled=${this._deletingEvent || !canUpdate}
                  title=${t$2(locale, "editEvent")}
                >
                  <ha-icon icon="mdi:calendar-edit"></ha-icon>
                  <span>${t$2(locale, "editEvent")}</span>
                </button>
                <button
                  class="danger-action"
                  @click=${() => this._openDeleteConfirm(locale)}
                  ?disabled=${this._deletingEvent || !canDelete}
                  title=${canDelete ? t$2(locale, "deleteEvent") : t$2(locale, "deleteEventUnavailable")}
                >
                  <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                  <span>${t$2(locale, "deleteEvent")}</span>
                </button>
              </div>
            `}
          </div>
        </section>
      </div>
    `;
    }
    _renderEditDialog(locale) {
        const selected = this._selectedEvent;
        if (!this._editDialogOpen || !this._editDraft || !selected)
            return A;
        const draft = this._editDraft;
        const draftError = this._draftError(draft);
        return b `
      <div class="event-dialog-backdrop ${this._closingDialog === "edit" ? "closing" : ""}" @click=${this._closeEditDialog}>
        <section
          class="event-dialog create-dialog themed-dialog"
          style="--event-color: ${selected.color}; --event-text-color: ${this._contrastText(selected.color)};"
          role="dialog"
          aria-modal="true"
          aria-label=${t$2(locale, "editEvent")}
          @click=${(e) => e.stopPropagation()}
        >
          <header class="create-dialog-header">
            <ha-icon icon="mdi:calendar-edit"></ha-icon>
            <h2>${t$2(locale, "editEvent")}</h2>
            <button class="create-dialog-close" @click=${this._closeEditDialog} aria-label=${t$2(locale, "close")}>x</button>
          </header>

          <form class="create-form" @submit=${this._handleEditSubmit}>
            <div class="form-notice event-owner-strip">
              ${this._eventAvatarMarkup(selected)}
              <span>${selected.calendarName || selected.calendarEntity}</span>
            </div>

            <label>
              <span>${t$2(locale, "title")}</span>
              <input
                type="text"
                .value=${draft.title}
                required
                @input=${(event) => this._updateEditDraft("title", event.target.value)}
              />
            </label>

            <label class="check-row">
              <input
                type="checkbox"
                .checked=${draft.allDay}
                @change=${(event) => this._updateEditDraft("allDay", event.target.checked)}
              />
              <span>${t$2(locale, "allDayLabel")}</span>
            </label>

            ${draft.allDay ? b `
              <div class="form-grid">
                <label>
                  <span>${t$2(locale, "start")}</span>
                  <input
                    type="date"
                    .value=${draft.startDate}
                    required
                    @input=${(event) => this._updateEditDraft("startDate", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "end")}</span>
                  <input
                    type="date"
                    .value=${draft.endDate}
                    required
                    @input=${(event) => this._updateEditDraft("endDate", event.target.value)}
                  />
                </label>
              </div>
            ` : b `
              <div class="form-grid date-time-grid">
                <label>
                  <span>${t$2(locale, "start")}</span>
                  <input
                    type="date"
                    .value=${draft.startDate}
                    required
                    @input=${(event) => this._updateEditDraft("startDate", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "end")}</span>
                  <input
                    type="date"
                    .value=${draft.endDate}
                    required
                    @input=${(event) => this._updateEditDraft("endDate", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "start")}</span>
                  <input
                    type="time"
                    .value=${draft.startTime}
                    required
                    @input=${(event) => this._updateEditDraft("startTime", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "end")}</span>
                  <input
                    type="time"
                    .value=${draft.endTime}
                    required
                    @input=${(event) => this._updateEditDraft("endTime", event.target.value)}
                  />
                </label>
              </div>
            `}

            <label>
              <span>${t$2(locale, "location")}</span>
              <input
                type="text"
                .value=${draft.location}
                @input=${(event) => this._updateEditDraft("location", event.target.value)}
              />
            </label>

            <label>
              <span>${t$2(locale, "description")}</span>
              <textarea
                .value=${draft.description}
                @input=${(event) => this._updateEditDraft("description", event.target.value)}
              ></textarea>
            </label>

            ${draftError ? b `
              <div class="event-action-error">${draftError}</div>
            ` : this._eventActionError ? b `
              <div class="event-action-error">${this._eventActionError}</div>
            ` : A}

            <div class="create-form-actions">
              <button type="button" class="secondary-action" @click=${this._closeEditDialog}>
                ${t$2(locale, "cancel")}
              </button>
              <button type="submit" class="primary-action" ?disabled=${this._savingEvent || !!draftError}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${this._savingEvent ? t$2(locale, "loading") : t$2(locale, "updateEvent")}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    `;
    }
    _renderCreateDialog(locale) {
        if (!this._createDialogOpen || !this._createDraft)
            return A;
        const draft = this._createDraft;
        const writableCalendars = this._writableCalendars;
        const canCreate = writableCalendars.length > 0;
        const draftError = this._draftError(draft);
        return b `
      <div class="event-dialog-backdrop ${this._closingDialog === "create" ? "closing" : ""}" @click=${this._closeCreateDialog}>
        <section
          class="event-dialog create-dialog themed-dialog"
          style="--event-color: ${this._draftColor(draft)}; --event-text-color: ${this._contrastText(this._draftColor(draft))};"
          role="dialog"
          aria-modal="true"
          aria-label=${t$2(locale, "createEvent")}
          @click=${(e) => e.stopPropagation()}
        >
          <header class="create-dialog-header">
            <ha-icon icon="mdi:calendar-plus"></ha-icon>
            <h2>${t$2(locale, "createEvent")}</h2>
            <button class="create-dialog-close" @click=${this._closeCreateDialog} aria-label=${t$2(locale, "close")}>x</button>
          </header>

          <form class="create-form" @submit=${this._handleCreateSubmit}>
            ${canCreate ? b `
              <div class="create-calendar-picker">
                <span class="form-field-label">${t$2(locale, "calendar")}</span>
                <button
                  type="button"
                  class="create-calendar-trigger ${this._createCalendarMenuOpen ? "open" : ""}"
                  @click=${this._toggleCreateCalendarMenu}
                  aria-label=${t$2(locale, "calendar")}
                  aria-expanded=${this._createCalendarMenuOpen}
                >
                  ${(() => {
            const selected = this._calendarByEntity(draft.calendarEntity) || writableCalendars[0];
            return b `
                      <span class="option-avatar" style="--person-color: ${selected?.color || "var(--primary-color)"}">
                        ${selected?.avatar
                ? b `<img src="${selected.avatar}" alt="${selected.person}" />`
                : b `${(selected?.person || "?").charAt(0).toUpperCase()}`}
                      </span>
                      <span class="option-name">${selected?.person || selected?.entity_id || t$2(locale, "calendar")}</span>
                      <span class="chevron">⌄</span>
                    `;
        })()}
                </button>
                ${this._createCalendarMenuOpen ? b `
                  <div class="create-calendar-menu" role="menu">
                    ${writableCalendars.map((calendar) => b `
                      <button
                        type="button"
                        class="filter-option ${calendar.entity_id === draft.calendarEntity ? "active" : ""}"
                        style="--person-color: ${calendar.color}"
                        @click=${() => this._selectCreateCalendar(calendar.entity_id)}
                        role="menuitemradio"
                        aria-checked=${calendar.entity_id === draft.calendarEntity}
                      >
                        <span class="option-avatar">
                          ${calendar.avatar
            ? b `<img src="${calendar.avatar}" alt="${calendar.person}" />`
            : b `${(calendar.person || calendar.entity_id).charAt(0).toUpperCase()}`}
                        </span>
                        <span class="option-name">${calendar.person || calendar.entity_id}</span>
                        <span class="option-check">${calendar.entity_id === draft.calendarEntity ? "✓" : ""}</span>
                      </button>
                    `)}
                  </div>
                ` : A}
              </div>
            ` : b `
              <div class="form-notice">${t$2(locale, "noWritableCalendars")}</div>
            `}

            <label>
              <span>${t$2(locale, "title")}</span>
              <input
                type="text"
                .value=${draft.title}
                required
                ?disabled=${!canCreate}
                @input=${(event) => this._updateCreateDraft("title", event.target.value)}
              />
            </label>

            <label class="check-row">
              <input
                type="checkbox"
                .checked=${draft.allDay}
                ?disabled=${!canCreate}
                @change=${(event) => this._updateCreateDraft("allDay", event.target.checked)}
              />
              <span>${t$2(locale, "allDayLabel")}</span>
            </label>

            ${draft.allDay ? b `
              <div class="form-grid">
                <label>
                  <span>${t$2(locale, "start")}</span>
                  <input
                    type="date"
                    .value=${draft.startDate}
                    required
                    ?disabled=${!canCreate}
                    @input=${(event) => this._updateCreateDraft("startDate", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "end")}</span>
                  <input
                    type="date"
                    .value=${draft.endDate}
                    required
                    ?disabled=${!canCreate}
                    @input=${(event) => this._updateCreateDraft("endDate", event.target.value)}
                  />
                </label>
              </div>
            ` : b `
              <div class="form-grid date-time-grid">
                <label>
                  <span>${t$2(locale, "start")}</span>
                  <input
                    type="date"
                    .value=${draft.startDate}
                    required
                    ?disabled=${!canCreate}
                    @input=${(event) => this._updateCreateDraft("startDate", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "end")}</span>
                  <input
                    type="date"
                    .value=${draft.endDate}
                    required
                    ?disabled=${!canCreate}
                    @input=${(event) => this._updateCreateDraft("endDate", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "start")}</span>
                  <input
                    type="time"
                    .value=${draft.startTime}
                    required
                    ?disabled=${!canCreate}
                    @input=${(event) => this._updateCreateDraft("startTime", event.target.value)}
                  />
                </label>
                <label>
                  <span>${t$2(locale, "end")}</span>
                  <input
                    type="time"
                    .value=${draft.endTime}
                    required
                    ?disabled=${!canCreate}
                    @input=${(event) => this._updateCreateDraft("endTime", event.target.value)}
                  />
                </label>
              </div>
            `}

            <label>
              <span>${t$2(locale, "location")}</span>
              <input
                type="text"
                .value=${draft.location}
                ?disabled=${!canCreate}
                @input=${(event) => this._updateCreateDraft("location", event.target.value)}
              />
            </label>

            <label>
              <span>${t$2(locale, "description")}</span>
              <textarea
                .value=${draft.description}
                ?disabled=${!canCreate}
                @input=${(event) => this._updateCreateDraft("description", event.target.value)}
              ></textarea>
            </label>

            ${draftError ? b `
              <div class="event-action-error">${draftError}</div>
            ` : this._eventActionError ? b `
              <div class="event-action-error">${this._eventActionError}</div>
            ` : A}

            <div class="create-form-actions">
              <button type="button" class="secondary-action" @click=${this._closeCreateDialog}>
                ${t$2(locale, "cancel")}
              </button>
              <button type="submit" class="primary-action" ?disabled=${!canCreate || this._savingEvent || !!draftError}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${this._savingEvent ? t$2(locale, "loading") : t$2(locale, "save")}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    `;
    }
    _contrastText(hex) {
        const c = hex.replace("#", "");
        if (c.length !== 6)
            return "#fff";
        const r = parseInt(c.slice(0, 2), 16);
        const g = parseInt(c.slice(2, 4), 16);
        const b = parseInt(c.slice(4, 6), 16);
        return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#111827" : "#fff";
    }
    // ------------------------------------------------------------------
    // Render
    // ------------------------------------------------------------------
    render() {
        if (!this._config || !this.hass)
            return b ``;
        const locale = localeFromHass(this.hass);
        const [start, end] = this._visibleRange;
        const title = getViewTitle(this._visibleView, this._offset, start, end, locale, this._displayDate);
        const persons = this._persons;
        const filters = this._filters;
        const activePersons = persons.filter((p) => filters[p.person] !== false);
        const filterStack = activePersons.length ? activePersons.slice(0, 2) : [];
        const hiddenFilterCount = Math.max(0, activePersons.length - filterStack.length);
        const configured = persons.length > 0 || this._calendars.length > 0 || !!this._config.family_profile;
        const days = this._daysInRange(start, end);
        const weatherByDate = this._config.show_weather ? this._weatherByDate : {};
        const eventCountsByPerson = {};
        for (const e of this._events) {
            eventCountsByPerson[e.person] = (eventCountsByPerson[e.person] || 0) + 1;
        }
        // Reference month for the month grid (start may be prior-month padding)
        const today = localToday();
        const refDate = this._displayDate ?? new Date(today.getFullYear(), today.getMonth() + this._offset, 1);
        const surfaceClasses = [
            "aurora-card",
            `height-${this._config.height_mode || "auto"}`,
            this._config.glass_background ? "glass" : "",
            this._backgroundImageSource ? "has-background-image" : "",
        ].filter(Boolean).join(" ");
        const shellClasses = `height-${this._config.height_mode || "auto"}`;
        const wall = wallDisplayOptions(this._config);
        return b `
      <ha-card class=${shellClasses}>
        <div class=${surfaceClasses} ?data-wall=${wall.enabled} style=${this._appearanceStyle()}>

          <div class="top-toolbar" ?hidden=${!wall.showToolbar}>
            <div class="filter-control-wrap" ?hidden=${!wall.show_filters}>
              <button
                class="filter-trigger ${this._filterMenuOpen ? "open" : ""}"
                @click=${this._toggleFilterMenu}
                aria-label=${t$2(locale, "calendarFilters")}
                aria-expanded=${this._filterMenuOpen}
              >
                <span class="avatar-stack">
                  ${filterStack.map((p) => b `
                    <span class="stack-avatar" style="--person-color: ${p.color}">
                      ${p.avatar
            ? b `<img src="${p.avatar}" alt="${p.person}" />`
            : b `${p.person[0].toUpperCase()}`}
                    </span>
                  `)}
                  ${hiddenFilterCount > 0 || activePersons.length === 0 ? b `
                    <span class="stack-avatar stack-more">${activePersons.length === 0 ? "0" : `+${hiddenFilterCount}`}</span>
                  ` : A}
                </span>
                <span class="filter-label">${t$2(locale, "filters")}</span>
                <span class="chevron">⌄</span>
              </button>

              ${this._filterMenuOpen ? b `
                <div class="filter-menu" role="menu">
                  <div class="menu-heading">${t$2(locale, "showCalendars")}</div>
                  ${persons.map((p) => {
            const active = filters[p.person] !== false;
            return b `
                      <button
                        class="filter-option ${active ? "active" : "inactive"}"
                        style="--person-color: ${p.color}"
                        @click=${() => this._toggleFilter(p.person)}
                        role="menuitemcheckbox"
                        aria-checked=${active}
                      >
                        <span class="option-avatar">
                          ${p.avatar
                ? b `<img src="${p.avatar}" alt="${p.person}" />`
                : b `${p.person[0].toUpperCase()}`}
                        </span>
                        <span class="option-name">${p.person}</span>
                        <span class="option-count">${eventCountsByPerson[p.person] || 0}</span>
                        <span class="option-check">${active ? "✓" : ""}</span>
                      </button>
                    `;
        })}
                </div>
              ` : A}
            </div>

            <span class="view-title" ?hidden=${!wall.show_calendar_title}>${title}</span>

            <div class="toolbar-actions" ?hidden=${!wall.showActions}>
              <div class="view-control-wrap" ?hidden=${!wall.show_view_selector}>
                <button
                  class="view-trigger ${this._viewMenuOpen ? "open" : ""}"
                  @click=${this._toggleViewMenu}
                  aria-label=${t$2(locale, "calendarView")}
                  aria-expanded=${this._viewMenuOpen}
                >
                  <span>${viewModeLabel(locale, this._visibleView)}</span>
                  <span class="chevron">⌄</span>
                </button>
                ${this._viewMenuOpen ? b `
                  <div class="view-menu" role="menu">
                    ${VIEW_MODES.map((mode) => b `
                      <button
                        class="view-option ${this._visibleView === mode ? "active" : ""}"
                        @click=${() => this._selectView(mode)}
                        role="menuitemradio"
                        aria-checked=${this._visibleView === mode}
                      >
                        <ha-icon icon=${VIEW_ICONS[mode]}></ha-icon>
                        <span>${viewModeLabel(locale, mode)}</span>
                      </button>
                    `)}
                  </div>
                ` : A}
              </div>

              <div class="jump-control-wrap" ?hidden=${!wall.show_jump_to}>
                <button
                  class="jump-trigger ${this._jumpMenuOpen ? "open" : ""}"
                  @click=${this._toggleJumpMenu}
                  aria-label=${t$2(locale, "jumpTo")}
                  aria-expanded=${this._jumpMenuOpen}
                >
                  <ha-icon icon="mdi:calendar-search"></ha-icon>
                  <span>${t$2(locale, "jumpTo")}</span>
                </button>
                ${this._jumpMenuOpen ? b `
                  <div class="jump-menu">
                    <label class="jump-field">
                      <span>${this._visibleView === "Month" ? viewModeLabel(locale, "Month") : t$2(locale, "jumpTo")}</span>
                      ${this._visibleView === "Month" ? b `
                        <input
                          type="month"
                          .value=${this._jumpMonthValue()}
                          @click=${this._handleJumpInputClick}
                          @change=${this._handleJumpMonth}
                        />
                      ` : b `
                        <input
                          type="date"
                          .value=${this._jumpDateValue(start)}
                          @click=${this._handleJumpInputClick}
                          @change=${this._handleJumpDate}
                        />
                      `}
                    </label>
                  </div>
                ` : A}
              </div>

              <div class="nav-controls" ?hidden=${!wall.show_today && !wall.show_navigation} aria-label=${t$2(locale, "calendarNavigation")}>
                <button class="nav-btn" ?hidden=${!wall.show_navigation} @click=${() => this._navigate(-1)} aria-label=${t$2(locale, "previous")}>
                  &#8249;
                </button>
                <button class="today-btn" ?hidden=${!wall.show_today} @click=${this._resetToToday}>${t$2(locale, "today")}</button>
                <button class="nav-btn" ?hidden=${!wall.show_navigation} @click=${() => this._navigate(1)} aria-label=${t$2(locale, "next")}>
                  &#8250;
                </button>
              </div>
            </div>
          </div>
          <!-- Calendar grid -->
          <div class="calendar-area">
            ${this._loading ? b `<div class="loading-badge">${t$2(locale, "loading")}</div>` : A}
            ${configured
            ? this._visibleView === "Month"
                ? b `
                    <aurora-calendar-month
                      .events=${this._filteredEvents}
                      .start=${start}
                      .end=${end}
                      .currentMonth=${refDate.getMonth()}
                      .currentYear=${refDate.getFullYear()}
                      .config=${this._config}
                      .dimOtherMonths=${true}
                      .weekStart=${this._config.week_start}
                      .weatherByDate=${weatherByDate}
                      .weatherEntity=${this._weatherEntity}
                      .locale=${locale}
                      .persons=${persons}
                      .dayClickable=${this._config.tap_day_opens_day_view}
                      .wallDisplay=${wall.enabled}
                      .family=${this._family}
                      .hass=${this.hass}
                      @aurora-day-select=${this._handleDaySelect}
                      @aurora-event-open=${this._handleEventOpen}
                    ></aurora-calendar-month>
                  `
                : this._visibleView === "Biweek"
                    ? b `
                    <aurora-calendar-month
                      .events=${this._filteredEvents}
                      .start=${start}
                      .end=${end}
                      .currentMonth=${start.getMonth()}
                      .currentYear=${start.getFullYear()}
                      .config=${this._config}
                      .dimOtherMonths=${false}
                      .weekStart=${this._config.week_start}
                      .weatherByDate=${weatherByDate}
                      .weatherEntity=${this._weatherEntity}
                      .locale=${locale}
                      .persons=${persons}
                      .dayClickable=${this._config.tap_day_opens_day_view}
                      .wallDisplay=${wall.enabled}
                      .family=${this._family}
                      .hass=${this.hass}
                      @aurora-day-select=${this._handleDaySelect}
                      @aurora-event-open=${this._handleEventOpen}
                    ></aurora-calendar-month>
                  `
                    : this._visibleView === "Week"
                        ? b `
                    <aurora-calendar-week-box
                      .events=${this._filteredEvents}
                      .days=${days}
                      .config=${this._config}
                      .weatherByDate=${weatherByDate}
                      .weatherEntity=${this._weatherEntity}
                      .locale=${locale}
                      .persons=${persons}
                      .dayClickable=${this._config.tap_day_opens_day_view}
                      @aurora-day-select=${this._handleDaySelect}
                      @week-empty-click=${this._handleWeekEmptyClick}
                      @aurora-event-open=${this._handleEventOpen}
                    ></aurora-calendar-week-box>
                  `
                        : b `
                    <aurora-calendar-time-grid
                      .events=${this._timeGridEvents}
                      .days=${days}
                      .config=${this._config}
                      .viewMode=${this._visibleView}
                      .weatherByDate=${weatherByDate}
                      .weatherEntity=${this._weatherEntity}
                      .locale=${locale}
                      .autoScrollToNow=${this._visibleView === "Today" || this._visibleView === "Next 7 Days"}
                      .persons=${persons}
                      @aurora-event-open=${this._handleEventOpen}
                      @aurora-event-move=${this._handleEventMove}
                    ></aurora-calendar-time-grid>
                  `
            : b `
                  <div class="unconfigured">
                    <p>${t$2(locale, "unconfigured")}</p>
                  </div>
                `}
          </div>
          <button
            class="create-trigger floating-create-trigger"
            ?hidden=${wall.enabled}
            @click=${this._openCreateDialog}
            aria-label=${t$2(locale, "addEvent")}
            title=${t$2(locale, "addEvent")}
            ?disabled=${!configured}
          >
            <ha-icon icon="mdi:calendar-plus"></ha-icon>
          </button>
          ${this._renderWallDay(locale)}
          ${this._renderEventDialog(locale)}
          ${this._renderEditDialog(locale)}
          ${this._renderCreateDialog(locale)}

        </div>
      </ha-card>
    `;
    }
    _appearanceStyle() {
        return [
            `--aurora-card-opacity: ${this._clamp(this._config.card_opacity, 0, 100)}%`,
            `--aurora-background-image: ${this._backgroundImageCss(this._backgroundImageSource)}`,
            `--aurora-background-opacity: ${this._clamp(this._config.background_image_opacity, 0, 100) / 100}`,
            `--aurora-background-blur: ${this._clamp(this._config.background_blur, 0, 20)}px`,
        ].join(";");
    }
    get _backgroundImageSource() {
        return this._resolvedBackgroundImage || this._config.background_image || "";
    }
    _resolveBackgroundMediaIfNeeded() {
        const media = this._config.background_media;
        const key = media ? `${media.media_content_id}|${media.media_content_type}` : "";
        if (key === this._backgroundMediaKey)
            return;
        this._backgroundMediaKey = key;
        this._resolvedBackgroundImage = "";
        const requestId = ++this._backgroundMediaRequestId;
        if (!media || !this.hass)
            return;
        void this.hass
            .callWS({
            type: "media_source/resolve_media",
            media_content_id: media.media_content_id,
        })
            .then((result) => {
            if (requestId !== this._backgroundMediaRequestId)
                return;
            const url = typeof result.url === "string" ? result.url : "";
            this._resolvedBackgroundImage = url.startsWith("/") && this.hass.hassUrl
                ? this.hass.hassUrl(url)
                : url;
        })
            .catch((err) => {
            console.warn("Aurora Calendar: failed to resolve background media", err);
        });
    }
    _backgroundImageCss(value) {
        const image = String(value || "").trim();
        if (!image)
            return "none";
        return `url("${image.replace(/["\\\n\r]/g, "")}")`;
    }
    _clamp(value, min, max) {
        if (typeof value !== "number" || Number.isNaN(value))
            return max;
        return Math.min(max, Math.max(min, value));
    }
    _safeCssHeight(value) {
        const height = String(value || "").trim();
        if (!height)
            return CONFIG_DEFAULTS.fixed_height;
        return CSS.supports("height", height) ? height : CONFIG_DEFAULTS.fixed_height;
    }
};
// ------------------------------------------------------------------
// Styles
// ------------------------------------------------------------------
AuroraCalendarCard.styles = i$8 `
    :host {
      --aurora-radius: 10px;
      --aurora-gap: 8px;
      --aurora-grid-height: 500px;
      display: block;
    }

    ha-card {
      overflow: hidden;
      background: transparent;
    }

    ha-card.height-ha {
      height: 100%;
    }

    .aurora-card {
      position: relative;
      isolation: isolate;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding: 16px;
      box-sizing: border-box;
      font-family: var(--paper-font-body1_-_font-family, sans-serif);
    }

    .aurora-card.height-ha {
      height: 100%;
      min-height: 0;
    }

    .aurora-card[data-wall] { padding: 4px; }
    .top-toolbar[hidden],
    .top-toolbar [hidden],
    .floating-create-trigger[hidden] { display: none !important; }

    .aurora-card.height-natural {
      overflow: visible;
    }

    .aurora-card::before,
    .aurora-card::after {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 0;
    }

    .aurora-card::before {
      background-image: var(--aurora-background-image);
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      opacity: var(--aurora-background-opacity);
      filter: blur(var(--aurora-background-blur));
      transform: scale(1.04);
    }

    .aurora-card::after {
      background: color-mix(
        in srgb,
        var(--card-background-color, #fff) var(--aurora-card-opacity),
        transparent
      );
    }

    .aurora-card.glass::after {
      background:
        radial-gradient(circle at 8% 0%, color-mix(in srgb, var(--primary-color) 9%, transparent), transparent 38%),
        color-mix(in srgb, var(--card-background-color, #fff) var(--aurora-card-opacity), transparent);
      -webkit-backdrop-filter: blur(16px) saturate(1.08);
      backdrop-filter: blur(16px) saturate(1.08);
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }

    /* ---- Top toolbar ---- */
    .top-toolbar {
      position: relative;
      z-index: 30;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      grid-template-areas: "filters title actions";
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      flex-shrink: 0;
      min-height: 40px;
    }

    .filter-control-wrap,
    .view-control-wrap,
    .jump-control-wrap {
      position: relative;
      min-width: 0;
    }

    .filter-control-wrap {
      grid-area: filters;
      justify-self: start;
    }

    .filter-trigger,
    .view-trigger,
    .jump-trigger {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 46px;
      border-radius: 999px;
      border: 2px solid var(--divider-color, #ccc);
      background: color-mix(in srgb, var(--card-background-color, transparent) 88%, var(--primary-color) 12%);
      cursor: pointer;
      font-size: 0.88rem;
      font-weight: 800;
      color: var(--primary-text-color);
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      transition: border-color 0.15s, background 0.15s, transform 0.15s;
    }

    .filter-trigger {
      gap: 10px;
      padding: 0 14px 0 7px;
      justify-self: start;
    }

    .view-trigger {
      gap: 10px;
      min-width: 142px;
      padding: 0 16px;
    }

    .filter-trigger:hover,
    .filter-trigger.open,
    .view-trigger:hover,
    .view-trigger.open,
    .jump-trigger:hover,
    .jump-trigger.open {
      border-color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    }

    .filter-trigger:active,
    .view-trigger:active,
    .jump-trigger:active {
      transform: scale(0.98);
    }

    .jump-trigger {
      gap: 8px;
      min-width: 116px;
      padding: 0 16px;
    }

    .jump-trigger ha-icon {
      width: 20px;
      height: 20px;
      color: var(--primary-color);
    }

    .avatar-stack {
      display: inline-flex;
      align-items: center;
      min-width: 60px;
      padding-left: 4px;
    }

    .stack-avatar {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: -7px;
      border-radius: 50%;
      border: 2px solid var(--card-background-color, #111);
      background: var(--person-color, var(--primary-color));
      font-weight: 700;
      font-size: 0.72rem;
      color: #fff;
      overflow: hidden;
      box-sizing: border-box;
      flex-shrink: 0;
    }

    .stack-avatar:first-child {
      margin-left: 0;
    }

    .stack-avatar img,
    .option-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .stack-more {
      background: #e5e7eb;
      color: #1f2937;
      border-color: var(--card-background-color, #111);
    }

    .filter-label,
    .chevron {
      white-space: nowrap;
    }

    .chevron {
      color: var(--secondary-text-color);
      font-size: 1rem;
      line-height: 1;
      transform: translateY(-1px);
    }

    .filter-menu,
    .view-menu,
    .jump-menu {
      position: absolute;
      top: calc(100% + 10px);
      min-width: 220px;
      border: 1px solid color-mix(in srgb, var(--divider-color) 80%, transparent);
      border-radius: 18px;
      background: color-mix(in srgb, var(--card-background-color, #111) 96%, var(--primary-color) 4%);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.32);
      padding: 10px;
      z-index: 40;
    }

    .filter-menu {
      left: 0;
    }

    .view-menu {
      right: 0;
      min-width: 420px;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 0;
      padding: 0;
      overflow: hidden;
    }

    .jump-menu {
      right: 0;
      width: 250px;
      padding: 14px;
    }

    .jump-field {
      display: flex;
      flex-direction: column;
      gap: 9px;
      color: var(--secondary-text-color);
      font-size: 0.74rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .jump-field input {
      min-height: 46px;
      border: 2px solid color-mix(in srgb, var(--divider-color) 80%, transparent);
      border-radius: 14px;
      background: color-mix(in srgb, var(--card-background-color, transparent) 90%, var(--primary-color) 10%);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 1rem;
      font-weight: 800;
      padding: 0 12px;
      outline: none;
      color-scheme: light dark;
    }

    .jump-field input:focus {
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 20%, transparent);
    }

    .menu-heading {
      padding: 4px 8px 9px;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }

    .filter-option,
    .view-option {
      width: 100%;
      min-height: 42px;
      display: flex;
      align-items: center;
      gap: 10px;
      border: none;
      border-radius: 12px;
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      text-align: left;
    }

    .filter-option {
      padding: 5px 8px 5px 5px;
    }

    .view-option {
      min-height: 76px;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
      padding: 9px 10px;
      border-radius: 0;
      border-right: 1px solid color-mix(in srgb, var(--divider-color) 68%, transparent);
      font-size: 0.7rem;
      font-weight: 800;
      text-align: center;
    }

    .filter-option:hover,
    .filter-option.active,
    .view-option:hover,
    .view-option.active {
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }

    .view-option:last-child {
      border-right: none;
    }

    .view-option ha-icon {
      width: 24px;
      height: 24px;
      color: var(--secondary-text-color);
    }

    .view-option.active {
      color: var(--primary-color);
    }

    .view-option.active ha-icon {
      color: var(--primary-color);
    }

    .filter-option.inactive {
      opacity: 0.58;
    }

    .option-avatar {
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--person-color, var(--primary-color));
      color: #fff;
      font-size: 0.76rem;
      font-weight: 800;
      overflow: hidden;
      flex-shrink: 0;
    }

    .option-name {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-weight: 700;
    }

    .option-count {
      min-width: 22px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.08);
      color: var(--primary-text-color);
      font-size: 0.78rem;
      font-weight: 700;
      text-align: center;
      opacity: 0.8;
    }

    .filter-option.inactive .option-count {
      opacity: 0.45;
    }

    .option-check {
      width: 20px;
      color: var(--primary-color);
      font-weight: 900;
      text-align: center;
    }

    .nav-btn {
      width: 42px;
      height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--card-background-color, transparent) 88%, var(--primary-color) 12%);
      border: 2px solid var(--divider-color, #ccc);
      border-radius: 999px;
      font-size: 2rem;
      line-height: 1;
      cursor: pointer;
      color: var(--primary-text-color);
      padding: 0 0 3px;
      opacity: 0.86;
      transition: border-color 0.15s, background 0.15s, opacity 0.15s, transform 0.15s;
    }
    .nav-btn:hover {
      opacity: 1;
      border-color: var(--primary-color);
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 10%, transparent);
    }
    .nav-btn:active {
      transform: scale(0.96);
    }

    .create-trigger {
      width: 42px;
      height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--primary-color);
      border: 2px solid color-mix(in srgb, var(--primary-color) 76%, var(--divider-color));
      border-radius: 999px;
      color: var(--text-primary-color, #fff);
      cursor: pointer;
      padding: 0;
      transition: filter 0.15s, transform 0.15s, opacity 0.15s;
    }

    .create-trigger ha-icon {
      width: 22px;
      height: 22px;
    }

    .create-trigger:hover {
      filter: brightness(1.06);
    }

    .create-trigger:active {
      transform: scale(0.96);
    }

    .create-trigger:disabled {
      cursor: default;
      opacity: 0.45;
      filter: grayscale(0.2);
    }

    .floating-create-trigger {
      position: absolute;
      right: 28px;
      bottom: 28px;
      z-index: 25;
      width: 56px;
      height: 56px;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
    }

    .floating-create-trigger ha-icon {
      width: 26px;
      height: 26px;
    }

    .nav-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .toolbar-actions {
      grid-area: actions;
      display: flex;
      align-items: center;
      justify-self: end;
      gap: 8px;
      min-width: 0;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .view-title {
      grid-area: title;
      font-size: var(--aurora-view-title-font-size);
      font-weight: var(--aurora-view-title-font-weight);
      font-family: var(--aurora-view-title-font-family, inherit);
      color: var(--primary-text-color);
      justify-self: center;
      text-align: center;
      white-space: nowrap;
      letter-spacing: -0.01em;
    }

    .today-btn {
      min-height: 42px;
      background: color-mix(in srgb, var(--card-background-color, transparent) 88%, var(--primary-color) 12%);
      border: 2px solid var(--divider-color, #ccc);
      border-radius: 999px;
      padding: 0 16px;
      cursor: pointer;
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--primary-text-color);
      transition: border-color 0.15s, background 0.15s, color 0.15s, transform 0.15s;
    }
    .today-btn:hover {
      border-color: var(--primary-color);
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 10%, transparent);
    }
    .today-btn:active {
      transform: scale(0.97);
    }

    .filter-trigger:focus-visible,
    .view-trigger:focus-visible,
    .filter-option:focus-visible,
    .view-option:focus-visible,
    .nav-btn:focus-visible,
    .create-trigger:focus-visible,
    .today-btn:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    /* ---- Calendar area ---- */
    .calendar-area {
      position: relative;
      z-index: 1;
      min-height: 0;
      overflow: hidden;
      height: var(--aurora-grid-height);
      padding: 0 0 1px;
      box-sizing: border-box;
    }

    .aurora-card.height-ha .calendar-area {
      flex: 1 1 auto;
      height: auto;
    }

    .aurora-card.height-natural .calendar-area {
      height: auto;
      min-height: 360px;
      overflow: visible;
    }

    .aurora-card.height-natural aurora-calendar-month,
    .aurora-card.height-natural aurora-calendar-week-box,
    .aurora-card.height-natural aurora-calendar-time-grid {
      min-height: 360px;
    }

    .loading-badge {
      position: absolute;
      top: 8px;
      right: 8px;
      font-size: 0.7rem;
      color: var(--secondary-text-color);
      z-index: 20;
      pointer-events: none;
    }

    .unconfigured {
      height: var(--aurora-grid-height);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: var(--aurora-radius);
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      text-align: center;
      padding: 24px;
      box-sizing: border-box;
    }
    .unconfigured p {
      margin: 0;
      line-height: 1.6;
    }

    .event-dialog-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(0, 0, 0, 0.42);
      backdrop-filter: blur(5px);
      box-sizing: border-box;
      animation: aurora-backdrop-in 0.18s ease-out both;
    }

    .event-dialog-backdrop.closing {
      animation: aurora-backdrop-out 0.16s ease-in both;
    }

    .wall-day-event {
      display: grid;
      gap: 4px;
      width: 100%;
      min-height: 44px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 8px 12px;
      background: var(--secondary-background-color);
      color: inherit;
      text-align: start;
      overflow-wrap: anywhere;
      cursor: pointer;
    }

    .event-dialog {
      width: min(520px, 100%);
      max-height: min(720px, calc(100vh - 48px));
      overflow: hidden;
      border-radius: 24px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.38);
      border: 1px solid color-mix(in srgb, var(--event-color) 28%, var(--divider-color));
      animation: aurora-dialog-in 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
    }

    .event-dialog-backdrop.closing .event-dialog {
      animation: aurora-dialog-out 0.16s ease-in both;
    }

    @keyframes aurora-backdrop-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes aurora-backdrop-out {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
      }
    }

    @keyframes aurora-dialog-in {
      from {
        opacity: 0;
        transform: translateY(10px) scale(0.985);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes aurora-dialog-out {
      from {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      to {
        opacity: 0;
        transform: translateY(8px) scale(0.985);
      }
    }

    .event-dialog-header {
      position: relative;
      padding: 24px 64px 22px 24px;
      background:
        radial-gradient(circle at 18% 20%, rgba(255, 255, 255, 0.32), transparent 28%),
        linear-gradient(135deg, var(--event-color), color-mix(in srgb, var(--event-color) 72%, #000 28%));
      color: var(--event-text-color);
    }

    .event-dialog-kicker {
      font-size: 0.76rem;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.82;
      margin-bottom: 8px;
    }

    .event-dialog-header h2 {
      margin: 0;
      font-size: clamp(1.4rem, 3vw, 2rem);
      line-height: 1.05;
      letter-spacing: -0.03em;
    }

    .event-dialog-person {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 14px;
      font-weight: 800;
      opacity: 0.94;
    }

    .event-dialog-avatar {
      width: 28px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      background: var(--person-color, rgba(255, 255, 255, 0.22));
      border: 1.5px solid rgba(255, 255, 255, 0.5);
      font-size: 0.75rem;
      font-weight: 900;
      overflow: hidden;
      flex-shrink: 0;
    }

    .event-dialog-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: inherit;
    }

    .event-dialog-close {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.18);
      color: inherit;
      cursor: pointer;
      font-size: 1.8rem;
      line-height: 1;
    }

    .event-dialog-close:hover {
      background: rgba(255, 255, 255, 0.28);
    }

    .event-dialog-body {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 22px 24px 24px;
      overflow-y: auto;
      max-height: calc(min(720px, 100vh - 48px) - 150px);
    }

    .detail-row {
      display: grid;
      grid-template-columns: 34px minmax(0, 1fr);
      gap: 12px;
      align-items: start;
      padding: 12px;
      border-radius: 16px;
      background: color-mix(in srgb, var(--event-color) 8%, transparent);
    }

    .detail-row ha-icon {
      color: var(--event-color);
      margin-top: 2px;
    }

    .detail-label {
      display: block;
      color: var(--secondary-text-color);
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .detail-value {
      display: block;
      font-size: 1rem;
      font-weight: 750;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    .detail-section {
      padding: 14px;
      border-radius: 16px;
      background: color-mix(in srgb, var(--secondary-background-color, #f5f5f5) 88%, var(--event-color) 12%);
    }

    .detail-section p {
      margin: 0;
      white-space: pre-wrap;
      line-height: 1.45;
      overflow-wrap: anywhere;
    }

    .event-action-error {
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
      color: var(--error-color, #db4437);
      font-size: 0.86rem;
      font-weight: 700;
      line-height: 1.35;
    }

    .event-dialog-actions,
    .create-form-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      padding-top: 4px;
    }

    .delete-confirm-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 14px;
      border: 2px solid color-mix(in srgb, var(--error-color, #db4437) 34%, transparent);
      border-radius: 16px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, var(--card-background-color, #fff));
    }

    .delete-confirm-panel > div:first-child {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }

    .delete-confirm-panel strong {
      color: var(--primary-text-color);
      font-size: 1rem;
      line-height: 1.25;
    }

    .delete-confirm-panel span {
      color: var(--secondary-text-color);
      font-size: 0.88rem;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    .danger-action,
    .primary-action,
    .secondary-action {
      min-height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border-radius: 999px;
      border: 2px solid transparent;
      padding: 0 16px;
      cursor: pointer;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 800;
      transition: background 0.15s, border-color 0.15s, opacity 0.15s, transform 0.15s;
    }

    .danger-action {
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
      border-color: color-mix(in srgb, var(--error-color, #db4437) 34%, transparent);
      color: var(--error-color, #db4437);
    }

    .primary-action {
      background: var(--event-color, var(--primary-color));
      border-color: color-mix(in srgb, var(--event-color, var(--primary-color)) 74%, var(--divider-color));
      color: var(--text-primary-color, #fff);
    }

    .secondary-action {
      background: color-mix(in srgb, var(--card-background-color, transparent) 88%, var(--event-color, var(--primary-color)) 12%);
      border-color: var(--divider-color, #ccc);
      color: var(--primary-text-color);
    }

    .danger-action:hover,
    .primary-action:hover,
    .secondary-action:hover {
      transform: translateY(-1px);
    }

    .danger-action:disabled,
    .primary-action:disabled,
    .secondary-action:disabled {
      cursor: default;
      opacity: 0.48;
      transform: none;
    }

    .danger-action ha-icon,
    .primary-action ha-icon,
    .secondary-action ha-icon {
      width: 18px;
      height: 18px;
    }

    .create-dialog {
      border-color: color-mix(in srgb, var(--event-color, var(--primary-color)) 28%, var(--divider-color));
    }

    .create-dialog-header {
      position: relative;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 62px 18px 22px;
      border-bottom: 1px solid color-mix(in srgb, var(--divider-color) 72%, transparent);
      background: color-mix(in srgb, var(--event-color, var(--primary-color)) 14%, var(--card-background-color, #fff));
    }

    .create-dialog-header ha-icon {
      flex: 0 0 auto;
      width: 30px;
      height: 30px;
      color: var(--event-color, var(--primary-color));
    }

    .create-dialog-header h2 {
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
      font-size: 1.35rem;
      font-weight: 850;
      line-height: 1.1;
      color: var(--primary-text-color);
    }

    .create-dialog-close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 999px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      cursor: pointer;
      font-size: 1.35rem;
      line-height: 1;
    }

    .create-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 20px 22px 22px;
      max-height: calc(min(720px, 100vh - 48px) - 76px);
      overflow-y: auto;
      box-sizing: border-box;
    }

    .create-calendar-picker {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
    }

    .form-field-label {
      color: var(--secondary-text-color);
      font-size: 0.74rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .create-calendar-trigger {
      min-height: 48px;
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 12px 7px 8px;
      border: 2px solid color-mix(in srgb, var(--divider-color) 80%, transparent);
      border-radius: 14px;
      background: color-mix(in srgb, var(--card-background-color, #fff) 92%, var(--event-color, var(--primary-color)) 8%);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      text-align: left;
      box-sizing: border-box;
    }

    .create-calendar-trigger:hover,
    .create-calendar-trigger.open {
      border-color: var(--event-color, var(--primary-color));
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--event-color, var(--primary-color)) 14%, transparent);
    }

    .create-calendar-menu {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      right: 0;
      z-index: 5;
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: 260px;
      overflow-y: auto;
      padding: 8px;
      border: 1px solid color-mix(in srgb, var(--divider-color) 80%, transparent);
      border-radius: 16px;
      background: color-mix(in srgb, var(--card-background-color, #fff) 96%, var(--event-color, var(--primary-color)) 4%);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.28);
    }

    .create-form label {
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
    }

    .create-form label > span {
      color: var(--secondary-text-color);
      font-size: 0.74rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .create-form input,
    .create-form select,
    .create-form textarea {
      width: 100%;
      min-height: 42px;
      border: 2px solid color-mix(in srgb, var(--divider-color) 80%, transparent);
      border-radius: 12px;
      background: color-mix(in srgb, var(--card-background-color, #fff) 92%, var(--primary-color) 8%);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.95rem;
      padding: 8px 10px;
      outline: none;
      box-sizing: border-box;
      color-scheme: light dark;
    }

    .create-form textarea {
      min-height: 84px;
      resize: vertical;
    }

    .create-form input:focus,
    .create-form select:focus,
    .create-form textarea:focus {
      border-color: var(--event-color, var(--primary-color));
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--event-color, var(--primary-color)) 18%, transparent);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .date-time-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .check-row {
      flex-direction: row !important;
      align-items: center;
      gap: 10px !important;
      width: fit-content;
      cursor: pointer;
    }

    .check-row input {
      width: 20px;
      min-height: 20px;
      height: 20px;
      accent-color: var(--primary-color);
    }

    .check-row span {
      color: var(--primary-text-color) !important;
      font-size: 0.9rem !important;
      letter-spacing: 0 !important;
      text-transform: none !important;
    }

    .form-notice {
      padding: 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--event-color, var(--warning-color, #f4b400)) 16%, transparent);
      color: var(--primary-text-color);
      font-size: 0.88rem;
      font-weight: 700;
      line-height: 1.35;
    }

    .event-owner-strip {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--primary-text-color);
    }

    aurora-calendar-month,
    aurora-calendar-week-box,
    aurora-calendar-time-grid {
      display: block;
      height: 100%;
    }

    @media (max-width: 900px) {
      .top-toolbar {
        grid-template-columns: minmax(0, 1fr) auto;
        grid-template-areas:
          "filters actions"
          "title title";
        row-gap: 10px;
      }

      .view-title {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    @media (max-width: 620px) {
      .top-toolbar {
        grid-template-columns: 1fr;
        grid-template-areas:
          "title"
          "filters"
          "actions";
      }

      .filter-control-wrap,
      .toolbar-actions,
      .view-title {
        justify-self: center;
      }

      .toolbar-actions {
        justify-content: center;
      }

      .filter-menu {
        left: 50%;
        transform: translateX(-50%);
      }

      .view-menu,
      .jump-menu {
        right: 50%;
        transform: translateX(50%);
      }

      .form-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 430px) {
      .toolbar-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        width: 100%;
      }

      .view-control-wrap,
      .jump-control-wrap,
      .nav-controls {
        justify-self: center;
      }

      .nav-controls {
        grid-column: 1 / -1;
      }
    }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraCalendarCard.prototype, "hass", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_config", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_family", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_viewMode", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_offset", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_events", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_weatherByDate", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_loading", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_filterMenuOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_viewMenuOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_jumpMenuOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_selectedEvent", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_wallDay", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_createDialogOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_createDraft", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_createCalendarMenuOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_editDialogOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_editDraft", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_eventActionError", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_savingEvent", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_deletingEvent", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_deleteConfirmOpen", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_closingDialog", void 0);
__decorate([
    r$2()
], AuroraCalendarCard.prototype, "_resolvedBackgroundImage", void 0);
AuroraCalendarCard = __decorate([
    t$3("aurora-calendar-card")
], AuroraCalendarCard);
// ------------------------------------------------------------------
// Visual card editor — uses native HA elements so themes and upgrades
// are handled by HA automatically (ha-switch, ha-select, ha-textfield)
// ------------------------------------------------------------------
const FONT_PRESETS = [
    "inherit", '"Segoe UI", sans-serif', "Arial, sans-serif", "Georgia, serif",
    '"Nunito", sans-serif', '"Inter", sans-serif', '"Roboto", sans-serif',
    '"Open Sans", sans-serif', '"Montserrat", sans-serif', '"Atkinson Hyperlegible Next", sans-serif',
];
let AuroraCalendarCardEditor = class AuroraCalendarCardEditor extends i$5 {
    constructor() {
        super(...arguments);
        this._customFonts = new Set();
    }
    setConfig(config) {
        const integration = config.integration || "aurora_calendar";
        this._config = normalizeTypography({ ...CONFIG_DEFAULTS, ...config, integration });
    }
    _set(field, value) {
        if (!this._config)
            return;
        const config = normalizeTypography({ ...this._config, [field]: value });
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", {
            detail: { config },
            bubbles: true,
            composed: true,
        }));
    }
    _setBackgroundMedia(event) {
        const detail = event.detail;
        const value = detail?.value;
        if (value &&
            typeof value === "object" &&
            "media_content_id" in value &&
            "media_content_type" in value) {
            const media = value;
            if (typeof media.media_content_id === "string" &&
                typeof media.media_content_type === "string") {
                this._set("background_media", {
                    media_content_id: media.media_content_id,
                    media_content_type: media.media_content_type,
                });
                return;
            }
        }
        this._set("background_media", null);
    }
    _setBoundedNumber(field, event, min, max) {
        const value = Number(event.target.value);
        if (!Number.isFinite(value))
            return;
        this._set(field, Math.min(max, Math.max(min, Math.round(value))));
    }
    _renderNumberSlider(label, field, min, max, suffix = "") {
        const value = Math.min(max, Math.max(min, Number(this._config[field]) || 0));
        return b `
      <label class="slider-control">
        <span class="slider-header">
          <span>${label}</span>
          <output>${value}${suffix}</output>
        </span>
        <input
          type="range"
          min=${String(min)}
          max=${String(max)}
          .value=${String(value)}
          @input=${(e) => this._setBoundedNumber(field, e, min, max)}
        />
      </label>
    `;
    }
    _setTypographyNumber(field, input) {
        if (!input.value.trim())
            return;
        const value = Number(input.value);
        const [min, max] = TYPOGRAPHY_RANGES[field];
        if (Number.isFinite(value) && value >= min && value <= max)
            this._set(field, value);
    }
    _renderTypographyNumber(label, field, suffix = "") {
        const [min, limit, step] = TYPOGRAPHY_RANGES[field];
        const max = field === "event_font_min_size" ? Math.min(limit, this._config.event_font_size) : limit;
        const value = String(this._config[field]);
        if (step === 100) {
            const weights = Array.from({ length: (max - min) / step + 1 }, (_, i) => min + i * step);
            return b `
        <label class="selector-control">
          <span>${label}</span>
          <select name=${field} .value=${value}
            @change=${(e) => this._setTypographyNumber(field, e.target)}>
            ${weights.map((weight) => b `<option value=${weight} ?selected=${String(weight) === value}>${weight}</option>`)}
          </select>
        </label>
      `;
        }
        return b `
      <label class="slider-control">
        <span class="slider-header"><span>${label}</span><output>${value}${suffix}</output></span>
        <input type="range" name=${field} min=${min} max=${max} step=${step} .value=${value}
          @input=${(e) => this._setTypographyNumber(field, e.target)} />
      </label>
    `;
    }
    _renderFontFamily(locale, label, field) {
        const family = this._config[field];
        const custom = this._customFonts.has(field) || !FONT_PRESETS.some((preset) => preset === family);
        const selected = custom ? "custom" : family;
        return b `
      <div class="selector-control">
        <label class="selector-control">
          <span>${label}</span>
          <select name=${field} .value=${selected}
            @change=${(e) => {
            const value = e.target.value;
            const customFonts = new Set(this._customFonts);
            if (value === "custom")
                customFonts.add(field);
            else if (FONT_PRESETS.some((preset) => preset === value)) {
                customFonts.delete(field);
                this._set(field, value);
            }
            this._customFonts = customFonts;
        }}>
            ${FONT_PRESETS.map((preset) => b `
              <option value=${preset} ?selected=${preset === selected}>
                ${preset === "inherit" ? t$2(locale, "default") : preset}
              </option>
            `)}
            <option value="custom" ?selected=${custom}>${t$2(locale, "customFont")}</option>
          </select>
        </label>
        ${custom ? b `
          <label class="selector-control">
            <span>${t$2(locale, "customFontStack")}</span>
            <input type="text" name=${field + "_custom"} .value=${family}
              @change=${(e) => this._set(field, e.target.value)} />
          </label>
        ` : A}
      </div>
    `;
    }
    render() {
        if (!this._config)
            return b ``;
        const locale = localeFromHass(this.hass);
        return b `
      <!-- General -->
      <ha-expansion-panel outlined .expanded=${true}>
        <div slot="header" class="panel-header">
          <ha-icon icon="mdi:cog"></ha-icon>
          ${t$2(locale, "general")}
        </div>

        <div class="panel-content">
          <label class="selector-control">
            <span>${t$2(locale, "weekStartsOn")}</span>
            <ha-selector
              .hass=${this.hass}
              .selector=${{
            select: {
                mode: "dropdown",
                options: [
                    { value: "sunday", label: t$2(locale, "sunday") },
                    { value: "monday", label: t$2(locale, "monday") },
                ],
            },
        }}
              .value=${this._config.week_start}
              @value-changed=${(e) => {
            const value = e.detail?.value;
            if (value === "sunday" || value === "monday") {
                this._set("week_start", value);
            }
        }}
            ></ha-selector>
          </label>
        </div>
      </ha-expansion-panel>

      <!-- Appearance -->
      <ha-expansion-panel outlined .expanded=${true}>
        <div slot="header" class="panel-header">
          <ha-icon icon="mdi:palette-outline"></ha-icon>
          ${t$2(locale, "appearance")}
        </div>

        <div class="panel-content">
          <section class="editor-section">
            <h3>${t$2(locale, "heightMode")}</h3>

            <label class="selector-control">
              <span>${t$2(locale, "heightMode")}</span>
              <ha-selector
                .hass=${this.hass}
                .selector=${{
            select: {
                mode: "dropdown",
                options: [
                    { value: "auto", label: t$2(locale, "heightAuto") },
                    { value: "ha", label: t$2(locale, "heightHomeAssistant") },
                    { value: "fixed", label: t$2(locale, "heightFixed") },
                    { value: "natural", label: t$2(locale, "heightNatural") },
                ],
            },
        }}
                .value=${this._config.height_mode}
                @value-changed=${(e) => {
            const value = e.detail?.value;
            if (value === "auto" || value === "ha" || value === "fixed" || value === "natural") {
                this._set("height_mode", value);
            }
        }}
              ></ha-selector>
            </label>

            ${this._config.height_mode === "fixed"
            ? b `
                  <ha-textfield
                    label=${t$2(locale, "fixedHeight")}
                    .value=${this._config.fixed_height}
                    helper=${t$2(locale, "fixedHeightHelper")}
                    @change=${(e) => this._set("fixed_height", e.target.value.trim())}
                  ></ha-textfield>
                `
            : A}
          </section>

          <section class="editor-section">
            <h3>${t$2(locale, "visualBehavior")}</h3>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "dimPastEvents")}</span>
              <span slot="description">${t$2(locale, "dimPastEventsDesc")}</span>
              <ha-switch
                .checked=${this._config.dim_past_events}
                @change=${(e) => this._set("dim_past_events", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "calendarGridLines")}</span>
              <span slot="description">${t$2(locale, "calendarGridLinesDesc")}</span>
              <ha-switch
                .checked=${this._config.show_calendar_grid_lines}
                @change=${(e) => this._set("show_calendar_grid_lines", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "keepAllDayEventsVisible")}</span>
              <span slot="description">${t$2(locale, "keepAllDayEventsVisibleDesc")}</span>
              <ha-switch
                .checked=${this._config.keep_all_day_events_visible}
                @change=${(e) => this._set("keep_all_day_events_visible", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "tapDayOpensDayView")}</span>
              <span slot="description">${t$2(locale, "tapDayOpensDayViewDesc")}</span>
              <ha-switch
                .checked=${this._config.tap_day_opens_day_view}
                @change=${(e) => this._set("tap_day_opens_day_view", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>
          </section>

          <section class="editor-section">
            <h3>${t$2(locale, "eventDisplay")}</h3>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "showEventTimes")}</span>
              <span slot="description">${t$2(locale, "showEventTimesDesc")}</span>
              <ha-switch
                .checked=${this._config.show_event_time}
                @change=${(e) => this._set("show_event_time", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "wrapEventTitles")}</span>
              <span slot="description">${t$2(locale, "wrapEventTitlesDesc")}</span>
              <ha-switch
                .checked=${this._config.wrap_event_titles}
                @change=${(e) => this._set("wrap_event_titles", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>

            <label class="selector-control">
              <span>${t$2(locale, "timeFormat")}</span>
              <ha-selector
                .hass=${this.hass}
                .selector=${{
            select: {
                mode: "dropdown",
                options: [
                    { value: "12h", label: t$2(locale, "twelveHour") },
                    { value: "24h", label: t$2(locale, "twentyFourHour") },
                ],
            },
        }}
                .value=${this._config.time_format}
                @value-changed=${(e) => {
            const value = e.detail?.value;
            if (value === "12h" || value === "24h") {
                this._set("time_format", value);
            }
        }}
              ></ha-selector>
            </label>

            <div class="event-typography">
              ${this._renderTypographyNumber(t$2(locale, "eventFontSize"), "event_font_size", " px")}
              <ha-settings-row>
                <span slot="heading">${t$2(locale, "eventFontAutoFit")}</span>
                <span slot="description">${t$2(locale, "eventFontAutoFitDesc")}</span>
                <ha-switch name="event_font_auto_fit"
                  .checked=${this._config.event_font_auto_fit}
                  @change=${(e) => this._set("event_font_auto_fit", e.target.checked)}
                ></ha-switch>
              </ha-settings-row>
              ${this._renderTypographyNumber(t$2(locale, "eventFontMinSize"), "event_font_min_size", " px")}
              <ha-settings-row>
                <span slot="heading" id="event-fit-width-label">${t$2(locale, "eventFontUnboundedWidth")} (px)</span>
                <span slot="description" id="event-fit-width-help">${t$2(locale, "eventFontUnboundedWidthDesc")}</span>
                <input type="number" name="event_font_unbounded_below_width" min="0" max="2000" step="1"
                  aria-labelledby="event-fit-width-label" aria-describedby="event-fit-width-help"
                  .value=${String(this._config.event_font_unbounded_below_width)}
                  @change=${(e) => this._setBoundedNumber("event_font_unbounded_below_width", e, 0, 2000)}
                />
              </ha-settings-row>
              ${this._renderTypographyNumber(t$2(locale, "eventFontWeight"), "event_font_weight")}
              ${this._renderFontFamily(locale, t$2(locale, "eventFont"), "event_font_family")}
              ${this._renderTypographyNumber(t$2(locale, "eventLineHeight"), "event_line_height")}
              ${this._renderTypographyNumber(t$2(locale, "eventLetterSpacing"), "event_letter_spacing", " px")}
              ${this._renderTypographyNumber(t$2(locale, "eventTimeFontSize"), "event_time_font_size", " px")}
              ${this._renderTypographyNumber(t$2(locale, "eventTimeFontWeight"), "event_time_font_weight")}
            </div>
          </section>

          ${renderDayMediaEditor(Array.isArray(this._config.day_media) ? this._config.day_media : [], (rules) => this._set("day_media", rules))}

          <section class="editor-section">
            <h3>${t$2(locale, "monthTypography")}</h3>
            <div class="event-typography">
              ${this._renderTypographyNumber(t$2(locale, "monthDayFontSize"), "month_day_font_size", " px")}
              ${this._renderTypographyNumber(t$2(locale, "monthDayFontWeight"), "month_day_font_weight")}
              ${this._renderFontFamily(locale, t$2(locale, "monthDayFontFamily"), "month_day_font_family")}
              ${this._renderTypographyNumber(t$2(locale, "monthWeekdayFontSize"), "month_weekday_font_size", " px")}
              ${this._renderTypographyNumber(t$2(locale, "monthWeekdayFontWeight"), "month_weekday_font_weight")}
              ${this._renderFontFamily(locale, t$2(locale, "monthWeekdayFontFamily"), "month_weekday_font_family")}
            </div>
          </section>

          <section class="editor-section">
            <h3>${t$2(locale, "viewTitleTypography")}</h3>
            <div class="event-typography">
              ${this._renderTypographyNumber(t$2(locale, "viewTitleFontSize"), "view_title_font_size", " px")}
              ${this._renderTypographyNumber(t$2(locale, "viewTitleFontWeight"), "view_title_font_weight")}
              ${this._renderFontFamily(locale, t$2(locale, "viewTitleFontFamily"), "view_title_font_family")}
            </div>
          </section>

          <section class="editor-section">
            <h3>${t$2(locale, "fontSource")}</h3>
            <label class="selector-control">
              <span>${t$2(locale, "fontStylesheetUrl")}</span>
              <input type="text" name="font_stylesheet_url" inputmode="url" .value=${this._config.font_stylesheet_url}
                @change=${(e) => {
            const input = e.target;
            this._set("font_stylesheet_url", input.value);
            input.value = this._config.font_stylesheet_url;
        }} />
              <small>${t$2(locale, "fontStylesheetHelp")}</small>
            </label>
            <small>${t$2(locale, "fontFamilyHelp")}</small>
          </section>

          <section class="editor-section">
            <h3>${t$2(locale, "scheduleWindow")}</h3>

            <div class="time-window">
              <label class="selector-control">
                <span>${t$2(locale, "visibleStartHour")}</span>
                <ha-selector
                  .hass=${this.hass}
                  .selector=${{
            select: {
                mode: "dropdown",
                options: Array.from({ length: 24 }, (_, hour) => ({
                    value: String(hour),
                    label: `${String(hour).padStart(2, "0")}:00`,
                })),
            },
        }}
                  .value=${String(this._config.visible_start_hour)}
                  @value-changed=${(e) => {
            const value = Number(e.detail?.value);
            if (Number.isInteger(value) && value >= 0 && value <= 23) {
                this._set("visible_start_hour", value);
            }
        }}
                ></ha-selector>
              </label>

              <label class="selector-control">
                <span>${t$2(locale, "visibleEndHour")}</span>
                <ha-selector
                  .hass=${this.hass}
                  .selector=${{
            select: {
                mode: "dropdown",
                options: Array.from({ length: 24 }, (_, index) => ({
                    value: String(index + 1),
                    label: `${String(index + 1).padStart(2, "0")}:00`,
                })),
            },
        }}
                  .value=${String(this._config.visible_end_hour)}
                  @value-changed=${(e) => {
            const value = Number(e.detail?.value);
            if (Number.isInteger(value) && value >= 1 && value <= 24) {
                this._set("visible_end_hour", value);
            }
        }}
                ></ha-selector>
                <small class="helper-text">${t$2(locale, "visibleEndHourHelper")}</small>
              </label>
            </div>
          </section>

          <section class="editor-section">
            <h3>${t$2(locale, "background")}</h3>

            <ha-settings-row>
              <span slot="heading">${t$2(locale, "glassBackground")}</span>
              <span slot="description">${t$2(locale, "glassBackgroundDesc")}</span>
              <ha-switch
                .checked=${this._config.glass_background}
                @change=${(e) => this._set("glass_background", e.target.checked)}
              ></ha-switch>
            </ha-settings-row>

            <div class="media-picker">
              <div class="media-picker-heading">
                <div>
                  <span>${t$2(locale, "backgroundMedia")}</span>
                  <small>${t$2(locale, "backgroundMediaHelper")}</small>
                </div>
                ${this._config.background_media
            ? b `
                      <button type="button" class="text-button" @click=${() => this._set("background_media", null)}>
                        ${t$2(locale, "removeBackgroundImage")}
                      </button>
                    `
            : A}
              </div>
              <ha-selector
                .hass=${this.hass}
                .selector=${{ media: { accept: ["image/*"] } }}
                .value=${this._config.background_media || undefined}
                @value-changed=${this._setBackgroundMedia}
              ></ha-selector>
            </div>

            <ha-textfield
              label=${t$2(locale, "backgroundImage")}
              .value=${this._config.background_image}
              helper=${t$2(locale, "backgroundImageHelper")}
              @change=${(e) => this._set("background_image", e.target.value.trim())}
            ></ha-textfield>

            <div class="background-controls">
              ${this._renderNumberSlider(t$2(locale, "cardOpacity"), "card_opacity", 0, 100, "%")}
              ${this._renderNumberSlider(t$2(locale, "backgroundImageOpacity"), "background_image_opacity", 0, 100, "%")}
              ${this._renderNumberSlider(t$2(locale, "backgroundBlur"), "background_blur", 0, 20, "px")}
            </div>
          </section>
        </div>
      </ha-expansion-panel>

      <!-- Features -->
      <ha-expansion-panel outlined .expanded=${true}>
        <div slot="header" class="panel-header">
          <ha-icon icon="mdi:lightning-bolt"></ha-icon>
          ${t$2(locale, "features")}
        </div>

        <div class="panel-content">
          <ha-settings-row>
            <span slot="heading">${t$2(locale, "weatherForecast")}</span>
            <span slot="description">${t$2(locale, "weatherForecastDesc")}</span>
            <ha-switch
              .checked=${this._config.show_weather}
              @change=${(e) => this._set("show_weather", e.target.checked)}
            ></ha-switch>
          </ha-settings-row>

          <label class="selector-control">
            <span>${t$2(locale, "weatherIconStyle")}</span>
            <ha-selector
              .hass=${this.hass}
              .selector=${{
            select: {
                mode: "dropdown",
                options: [
                    { value: "static", label: t$2(locale, "static") },
                    { value: "animated", label: t$2(locale, "animated") },
                ],
            },
        }}
              .value=${this._config.weather_icon_style}
              @value-changed=${(e) => {
            const value = e.detail?.value;
            if (value === "static" || value === "animated") {
                this._set("weather_icon_style", value);
            }
        }}
            ></ha-selector>
          </label>
        </div>
      </ha-expansion-panel>
    `;
    }
};
AuroraCalendarCardEditor.styles = i$8 `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 16px 0 8px;
    }

    ha-textfield {
      width: 100%;
    }

    .panel-header {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
    }

    .panel-content {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 16px 16px;
    }

    ha-select {
      width: 100%;
    }

    ha-selector {
      display: block;
      width: 100%;
    }

    .editor-section {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: 18px;
      background: color-mix(in srgb, var(--secondary-background-color, #f5f5f5) 58%, transparent);
    }

    .editor-section h3 {
      margin: 0;
      color: var(--primary-text-color);
      font-size: 0.95rem;
      font-weight: 800;
      letter-spacing: 0.01em;
    }

    .media-picker {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--card-background-color, #fff) 72%, transparent);
    }

    .media-picker-heading {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .media-picker-heading div {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }

    .media-picker-heading span {
      color: var(--primary-text-color);
      font-size: 0.9rem;
      font-weight: 700;
    }

    .media-picker-heading small {
      color: var(--secondary-text-color);
      font-size: 0.78rem;
      line-height: 1.35;
    }

    .selector-control {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }

    .selector-control > span {
      color: var(--secondary-text-color);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0 2px;
    }

    .selector-control select,
    .selector-control input[type="text"] {
      box-sizing: border-box;
      width: 100%;
      min-height: 40px;
      padding: 6px 8px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font: inherit;
    }

    .text-button {
      border: 0;
      background: transparent;
      color: var(--primary-color);
      cursor: pointer;
      font: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      white-space: nowrap;
    }

    .slider-control {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--secondary-background-color, #f5f5f5) 76%, transparent);
    }

    .slider-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      color: var(--primary-text-color);
      font-size: 0.9rem;
      font-weight: 600;
    }

    .slider-header output {
      min-width: 48px;
      padding: 3px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      color: var(--primary-color);
      font-size: 0.82rem;
      font-weight: 800;
      text-align: center;
    }

    .slider-control input[type="range"] {
      width: 100%;
      accent-color: var(--primary-color);
      cursor: pointer;
    }

    .time-window,
    .event-typography,
    .background-controls {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 12px;
    }

    @media (max-width: 640px) {
      .time-window,
      .event-typography,
      .background-controls {
        grid-template-columns: 1fr;
      }
    }
  `;
__decorate([
    n$5({ attribute: false })
], AuroraCalendarCardEditor.prototype, "hass", void 0);
__decorate([
    r$2()
], AuroraCalendarCardEditor.prototype, "_config", void 0);
__decorate([
    r$2()
], AuroraCalendarCardEditor.prototype, "_customFonts", void 0);
AuroraCalendarCardEditor = __decorate([
    t$3("aurora-calendar-card-editor")
], AuroraCalendarCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({
    type: "aurora-calendar-card",
    name: "Aurora Calendar",
    description: "Family calendar with month/week/today views, weather overlay, and per-person filters.",
    preview: true,
    documentationURL: "https://github.com/davidlop28/ha-aurora-calendar",
});

export { AuroraCalendarCard, AuroraCalendarCardEditor };
