/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jr=globalThis,ti=jr.ShadowRoot&&(jr.ShadyCSS===void 0||jr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ri=Symbol(),hi=new WeakMap;let Bi=class{constructor(t,r,o){if(this._$cssResult$=!0,o!==ri)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o;const r=this.t;if(ti&&t===void 0){const o=r!==void 0&&r.length===1;o&&(t=hi.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&hi.set(r,t))}return t}toString(){return this.cssText}};const ro=e=>new Bi(typeof e=="string"?e:e+"",void 0,ri),v=(e,...t)=>{const r=e.length===1?e[0]:t.reduce((o,i,a)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new Bi(r,e,ri)},io=(e,t)=>{if(ti)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of t){const o=document.createElement("style"),i=jr.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=r.cssText,e.appendChild(o)}},vi=ti?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(const o of t.cssRules)r+=o.cssText;return ro(r)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:oo,defineProperty:ao,getOwnPropertyDescriptor:so,getOwnPropertyNames:no,getOwnPropertySymbols:lo,getPrototypeOf:co}=Object,Or=globalThis,gi=Or.trustedTypes,po=gi?gi.emptyScript:"",uo=Or.reactiveElementPolyfillSupport,sr=(e,t)=>e,Pr={toAttribute(e,t){switch(t){case Boolean:e=e?po:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},ii=(e,t)=>!oo(e,t),bi={attribute:!0,type:String,converter:Pr,reflect:!1,useDefault:!1,hasChanged:ii};Symbol.metadata??=Symbol("metadata"),Or.litPropertyMetadata??=new WeakMap;let Ct=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=bi){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,r);i!==void 0&&ao(this.prototype,t,i)}}static getPropertyDescriptor(t,r,o){const{get:i,set:a}=so(this.prototype,t)??{get(){return this[r]},set(s){this[r]=s}};return{get:i,set(s){const p=i?.call(this);a?.call(this,s),this.requestUpdate(t,p,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??bi}static _$Ei(){if(this.hasOwnProperty(sr("elementProperties")))return;const t=co(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(sr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(sr("properties"))){const r=this.properties,o=[...no(r),...lo(r)];for(const i of o)this.createProperty(i,r[i])}const t=this[Symbol.metadata];if(t!==null){const r=litPropertyMetadata.get(t);if(r!==void 0)for(const[o,i]of r)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[r,o]of this.elementProperties){const i=this._$Eu(r,o);i!==void 0&&this._$Eh.set(i,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const r=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const i of o)r.unshift(vi(i))}else t!==void 0&&r.push(vi(t));return r}static _$Eu(t,r){const o=r.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,r=this.constructor.elementProperties;for(const o of r.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return io(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,r,o){this._$AK(t,o)}_$ET(t,r){const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(i!==void 0&&o.reflect===!0){const a=(o.converter?.toAttribute!==void 0?o.converter:Pr).toAttribute(r,o.type);this._$Em=t,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,r){const o=this.constructor,i=o._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const a=o.getPropertyOptions(i),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Pr;this._$Em=i;const p=s.fromAttribute(r,a.type);this[i]=p??this._$Ej?.get(i)??p,this._$Em=null}}requestUpdate(t,r,o,i=!1,a){if(t!==void 0){const s=this.constructor;if(i===!1&&(a=this[t]),o??=s.getPropertyOptions(t),!((o.hasChanged??ii)(a,r)||o.useDefault&&o.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,o))))return;this.C(t,r,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:o,reflect:i,wrapped:a},s){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??r??this[t]),a!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(r=void 0),this._$AL.set(t,r)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}const o=this.constructor.elementProperties;if(o.size>0)for(const[i,a]of o){const{wrapped:s}=a,p=this[i];s!==!0||this._$AL.has(i)||p===void 0||this.C(i,void 0,a,p)}}let t=!1;const r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(r)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(r)}willUpdate(t){}_$AE(t){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(t){}firstUpdated(t){}};Ct.elementStyles=[],Ct.shadowRootOptions={mode:"open"},Ct[sr("elementProperties")]=new Map,Ct[sr("finalized")]=new Map,uo?.({ReactiveElement:Ct}),(Or.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const oi=globalThis,fi=e=>e,Ar=oi.trustedTypes,mi=Ar?Ar.createPolicy("lit-html",{createHTML:e=>e}):void 0,_i="$lit$",Te=`lit$${Math.random().toFixed(9).slice(2)}$`,Ri="?"+Te,ho=`<${Ri}>`,ct=document,lr=()=>ct.createComment(""),dr=e=>e===null||typeof e!="object"&&typeof e!="function",ai=Array.isArray,vo=e=>ai(e)||typeof e?.[Symbol.iterator]=="function",Vr=`[ 	
\f\r]`,tr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xi=/-->/g,yi=/>/g,at=RegExp(`>|${Vr}(?:([^\\s"'>=/]+)(${Vr}*=${Vr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wi=/'/g,ki=/"/g,Ti=/^(?:script|style|textarea|title)$/i,go=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),l=go(1),pt=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),$i=new WeakMap,dt=ct.createTreeWalker(ct,129);function Ki(e,t){if(!ai(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return mi!==void 0?mi.createHTML(t):t}const bo=(e,t)=>{const r=e.length-1,o=[];let i,a=t===2?"<svg>":t===3?"<math>":"",s=tr;for(let p=0;p<r;p++){const c=e[p];let y,h,u=-1,k=0;for(;k<c.length&&(s.lastIndex=k,h=s.exec(c),h!==null);)k=s.lastIndex,s===tr?h[1]==="!--"?s=xi:h[1]!==void 0?s=yi:h[2]!==void 0?(Ti.test(h[2])&&(i=RegExp("</"+h[2],"g")),s=at):h[3]!==void 0&&(s=at):s===at?h[0]===">"?(s=i??tr,u=-1):h[1]===void 0?u=-2:(u=s.lastIndex-h[2].length,y=h[1],s=h[3]===void 0?at:h[3]==='"'?ki:wi):s===ki||s===wi?s=at:s===xi||s===yi?s=tr:(s=at,i=void 0);const M=s===at&&e[p+1].startsWith("/>")?" ":"";a+=s===tr?c+ho:u>=0?(o.push(y),c.slice(0,u)+_i+c.slice(u)+Te+M):c+Te+(u===-2?p:M)}return[Ki(e,a+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};let Wr=class Ni{constructor({strings:t,_$litType$:r},o){let i;this.parts=[];let a=0,s=0;const p=t.length-1,c=this.parts,[y,h]=bo(t,r);if(this.el=Ni.createElement(y,o),dt.currentNode=this.el.content,r===2||r===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=dt.nextNode())!==null&&c.length<p;){if(i.nodeType===1){if(i.hasAttributes())for(const u of i.getAttributeNames())if(u.endsWith(_i)){const k=h[s++],M=i.getAttribute(u).split(Te),w=/([.?@])?(.*)/.exec(k);c.push({type:1,index:a,name:w[2],strings:M,ctor:w[1]==="."?mo:w[1]==="?"?xo:w[1]==="@"?yo:Er}),i.removeAttribute(u)}else u.startsWith(Te)&&(c.push({type:6,index:a}),i.removeAttribute(u));if(Ti.test(i.tagName)){const u=i.textContent.split(Te),k=u.length-1;if(k>0){i.textContent=Ar?Ar.emptyScript:"";for(let M=0;M<k;M++)i.append(u[M],lr()),dt.nextNode(),c.push({type:2,index:++a});i.append(u[k],lr())}}}else if(i.nodeType===8)if(i.data===Ri)c.push({type:2,index:a});else{let u=-1;for(;(u=i.data.indexOf(Te,u+1))!==-1;)c.push({type:7,index:a}),u+=Te.length-1}a++}}static createElement(t,r){const o=ct.createElement("template");return o.innerHTML=t,o}};function jt(e,t,r=e,o){if(t===pt)return t;let i=o!==void 0?r._$Co?.[o]:r._$Cl;const a=dr(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,r,o)),o!==void 0?(r._$Co??=[])[o]=i:r._$Cl=i),i!==void 0&&(t=jt(e,i._$AS(e,t.values),i,o)),t}let fo=class{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:r},parts:o}=this._$AD,i=(t?.creationScope??ct).importNode(r,!0);dt.currentNode=i;let a=dt.nextNode(),s=0,p=0,c=o[0];for(;c!==void 0;){if(s===c.index){let y;c.type===2?y=new vr(a,a.nextSibling,this,t):c.type===1?y=new c.ctor(a,c.name,c.strings,this,t):c.type===6&&(y=new wo(a,this,t)),this._$AV.push(y),c=o[++p]}s!==c?.index&&(a=dt.nextNode(),s++)}return dt.currentNode=ct,i}p(t){let r=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,r),r+=o.strings.length-2):o._$AI(t[r])),r++}};class vr{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,o,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=o,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=jt(this,t,r),dr(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==pt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):vo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&dr(this._$AH)?this._$AA.nextSibling.data=t:this.T(ct.createTextNode(t)),this._$AH=t}$(t){const{values:r,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Wr.createElement(Ki(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===i)this._$AH.p(r);else{const a=new fo(i,this),s=a.u(this.options);a.p(r),this.T(s),this._$AH=a}}_$AC(t){let r=$i.get(t.strings);return r===void 0&&$i.set(t.strings,r=new Wr(t)),r}k(t){ai(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let o,i=0;for(const a of t)i===r.length?r.push(o=new vr(this.O(lr()),this.O(lr()),this,this.options)):o=r[i],o._$AI(a),i++;i<r.length&&(this._$AR(o&&o._$AB.nextSibling,i),r.length=i)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){const o=fi(t).nextSibling;fi(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}let Er=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,o,i,a){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=r,this._$AM=i,this.options=a,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=d}_$AI(t,r=this,o,i){const a=this.strings;let s=!1;if(a===void 0)t=jt(this,t,r,0),s=!dr(t)||t!==this._$AH&&t!==pt,s&&(this._$AH=t);else{const p=t;let c,y;for(t=a[0],c=0;c<a.length-1;c++)y=jt(this,p[o+c],r,c),y===pt&&(y=this._$AH[c]),s||=!dr(y)||y!==this._$AH[c],y===d?t=d:t!==d&&(t+=(y??"")+a[c+1]),this._$AH[c]=y}s&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},mo=class extends Er{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},xo=class extends Er{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},yo=class extends Er{constructor(t,r,o,i,a){super(t,r,o,i,a),this.type=5}_$AI(t,r=this){if((t=jt(this,t,r,0)??d)===pt)return;const o=this._$AH,i=t===d&&o!==d||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,a=t!==d&&(o===d||i);i&&this.element.removeEventListener(this.name,this,o),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},wo=class{constructor(t,r,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){jt(this,t)}};const ko=oi.litHtmlPolyfillSupport;ko?.(Wr,vr),(oi.litHtmlVersions??=[]).push("3.3.3");const $o=(e,t,r)=>{const o=r?.renderBefore??t;let i=o._$litPart$;if(i===void 0){const a=r?.renderBefore??null;o._$litPart$=i=new vr(t.insertBefore(lr(),a),a,void 0,r??{})}return i._$AI(e),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const si=globalThis;let nr=class extends Ct{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=$o(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return pt}};nr._$litElement$=!0,nr.finalized=!0,si.litElementHydrateSupport?.({LitElement:nr});const zo=si.litElementPolyfillSupport;zo?.({LitElement:nr});(si.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const g=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Do={attribute:!0,type:String,converter:Pr,reflect:!1,hasChanged:ii},Mo=(e=Do,t,r)=>{const{kind:o,metadata:i}=r;let a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),a.set(r.name,e),o==="accessor"){const{name:s}=r;return{set(p){const c=t.get.call(this);t.set.call(this,p),this.requestUpdate(s,c,e,!0,p)},init(p){return p!==void 0&&this.C(s,void 0,e,p),p}}}if(o==="setter"){const{name:s}=r;return function(p){const c=this[s];t.call(this,p),this.requestUpdate(s,c,e,!0,p)}}throw Error("Unsupported decorator location: "+o)};function n(e){return(t,r)=>typeof r=="object"?Mo(e,t,r):((o,i,a)=>{const s=i.hasOwnProperty(a);return i.constructor.createProperty(a,o),s?Object.getOwnPropertyDescriptor(i,a):void 0})(e,t,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function x(e){return n({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Co={CHILD:2},jo=e=>(...t)=>({_$litDirective$:e,values:t});class Po{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,r,o){this._$Ct=t,this._$AM=r,this._$Ci=o}_$AS(t,r){return this.update(t,r)}update(t,r){return this.render(...r)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Xr extends Po{constructor(t){if(super(t),this.it=d,t.type!==Co.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===d||t==null)return this._t=void 0,this.it=t;if(t===pt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const r=[t];return r.raw=r,this._t={_$litType$:this.constructor.resultType,strings:r,values:[]}}}Xr.directiveName="unsafeHTML",Xr.resultType=1;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Gr extends Xr{}Gr.directiveName="unsafeSVG",Gr.resultType=2;const ae=jo(Gr),Ao=v`
  :host {
    box-sizing: border-box;
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-body-dense);
    line-height: var(--ui-leading-body-dense);
    color: var(--ui-color-text);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    -webkit-tap-highlight-color: transparent;
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  :host([hidden]) {
    display: none !important;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  button {
    margin: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  button:disabled {
    cursor: default;
  }

  :focus-visible {
    outline: 2px solid var(--ui-color-primary);
    outline-offset: 2px;
    box-shadow: 0 0 0 4px var(--ui-color-focus-ring);
  }

  ::selection {
    background: color-mix(in srgb, var(--ui-color-primary) 22%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
      scroll-behavior: auto !important;
    }
  }
`,So=v`
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`,b=[Ao,So];class f extends nr{emit(t,r){this.dispatchEvent(new CustomEvent(t,{detail:r,bubbles:!0,composed:!0}))}}const ni=(e=12)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,Ii='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>';var Oo=Object.defineProperty,Eo=Object.getOwnPropertyDescriptor,Ft=(e,t,r,o)=>{for(var i=o>1?void 0:o?Eo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Oo(t,r,i),i};let Ke=class extends f{constructor(){super(...arguments),this.variant="secondary",this.size="md",this.disabled=!1,this.block=!1,this.loading=!1}render(){return l`
      <button
        part="button"
        class=${this.variant}
        ?disabled=${this.disabled||this.loading}
        type="button"
        aria-busy=${this.loading?"true":"false"}
      >
        ${this.loading?l`<span class="spinner" aria-hidden="true"></span>`:l`<slot name="icon"></slot>`}
        <slot></slot>
      </button>
    `}};Ke.styles=[b,v`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      :host([block]) {
        display: block;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 14px;
        border-radius: var(--ui-radius-control);
        border: 1px solid transparent;
        font-size: 13px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        user-select: none;
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      :host([size='sm']) button {
        height: 28px;
        padding: 0 11px;
        font-size: 12px;
      }
      button:active:not(:disabled) {
        transform: scale(0.98);
      }
      .primary {
        background: linear-gradient(135deg, var(--ui-color-primary) 0%, var(--ui-color-accent-violet) 100%);
        color: var(--ui-color-primary-on);
        box-shadow: 0 1px 2px rgb(0 0 0 / 0.08), 0 6px 16px -10px var(--ui-color-primary);
      }
      .primary:hover:not(:disabled) {
        background: linear-gradient(135deg, var(--ui-color-primary-hover) 0%, var(--ui-color-accent-violet) 100%);
      }
      .primary:active:not(:disabled) {
        background: linear-gradient(135deg, var(--ui-color-primary-active) 0%, var(--ui-color-accent-violet) 100%);
      }
      .secondary {
        background: var(--ui-color-surface);
        border-color: var(--ui-color-border);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-1);
      }
      .secondary:hover:not(:disabled) {
        background: var(--ui-color-surface-muted);
      }
      .tertiary {
        background: transparent;
        color: var(--ui-color-text);
      }
      .tertiary:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .danger {
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
      }
      .danger:hover:not(:disabled) {
        background: var(--ui-color-danger-hover);
      }
      button:disabled {
        opacity: 0.42;
        transition: none;
      }
      button:focus-visible {
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring);
      }
      .spinner {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        animation: spin 0.7s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      ::slotted(svg) {
        width: 15px;
        height: 15px;
      }
    `];Ft([n({reflect:!0})],Ke.prototype,"variant",2);Ft([n({reflect:!0})],Ke.prototype,"size",2);Ft([n({type:Boolean,reflect:!0})],Ke.prototype,"disabled",2);Ft([n({type:Boolean,reflect:!0})],Ke.prototype,"block",2);Ft([n({type:Boolean,reflect:!0})],Ke.prototype,"loading",2);Ke=Ft([g("d-button")],Ke);var Lo=Object.defineProperty,Bo=Object.getOwnPropertyDescriptor,Me=(e,t,r,o)=>{for(var i=o>1?void 0:o?Bo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Lo(t,r,i),i};let Y=class extends f{constructor(){super(...arguments),this.label="",this.hint="",this.value="",this.placeholder="",this.type="text",this.disabled=!1,this.invalid=!1,this.clearable=!1,this.onInput=e=>{const t=e.target;this.value=t.value,this.emit("d-input",{value:this.value})},this.onChange=()=>this.emit("d-change",{value:this.value}),this.clear=()=>{this.value="",this.emit("d-input",{value:""}),this.emit("d-change",{value:""}),this.renderRoot.querySelector("input")?.focus()}}render(){return l`
      ${this.label?l`<label for="control">${this.label}</label>`:d}
      <div class="field" part="field">
        <span class="leading"><slot name="icon"></slot></span>
        <input
          id="control"
          part="input"
          type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          aria-invalid=${this.invalid?"true":"false"}
          @input=${this.onInput}
          @change=${this.onChange}
        />
        ${this.clearable&&this.value?l`<button class="clear" type="button" aria-label="Clear" @click=${this.clear}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>`:d}
      </div>
      ${this.hint?l`<div class="hint" part="hint">${this.hint}</div>`:d}
    `}};Y.styles=[b,v`
      :host {
        display: block;
        min-width: 0;
      }
      label {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-2);
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([invalid]) .field {
        border-color: var(--ui-color-danger);
      }
      :host([invalid]) .field:focus-within {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-danger) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        font-size: 13px;
        outline: none;
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      .leading {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
      }
      .leading:empty {
        display: none;
      }
      .clear {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: var(--ui-radius-full);
        color: var(--ui-color-text-subtle);
      }
      .clear:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        color: var(--ui-color-text-subtle);
      }
      :host([invalid]) .hint {
        color: var(--ui-color-danger);
      }
    `];Me([n()],Y.prototype,"label",2);Me([n()],Y.prototype,"hint",2);Me([n()],Y.prototype,"value",2);Me([n()],Y.prototype,"placeholder",2);Me([n()],Y.prototype,"type",2);Me([n({type:Boolean,reflect:!0})],Y.prototype,"disabled",2);Me([n({type:Boolean,reflect:!0})],Y.prototype,"invalid",2);Me([n({type:Boolean})],Y.prototype,"clearable",2);Y=Me([g("d-input")],Y);var _o=Object.defineProperty,Ro=Object.getOwnPropertyDescriptor,Qe=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ro(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&_o(t,r,i),i};let se=class extends f{constructor(){super(...arguments),this.label="",this.placeholder="Select…",this.options=[],this.value="",this.disabled=!1,this.open=!1,this.activeIndex=-1,this.onDocumentPointer=e=>{e.composedPath().includes(this)||this.close()},this.openPanel=()=>{this.disabled||(this.open=!0,this.activeIndex=Math.max(0,this.options.findIndex(e=>e.value===this.value)),document.addEventListener("pointerdown",this.onDocumentPointer),requestAnimationFrame(()=>{this.renderRoot.querySelector(`[data-index="${this.activeIndex}"]`)?.focus()}))},this.close=()=>{this.open&&(this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),this.renderRoot.querySelector(".trigger")?.focus())},this.choose=e=>{e.disabled||(this.value=e.value,this.emit("d-change",{value:e.value,option:e}),this.close())},this.onTriggerKey=e=>{["ArrowDown","ArrowUp","Enter"," "].includes(e.key)&&(e.preventDefault(),this.openPanel())},this.onListKey=e=>{if(e.key==="ArrowDown")e.preventDefault(),this.move(1);else if(e.key==="ArrowUp")e.preventDefault(),this.move(-1);else if(e.key==="Home")e.preventDefault(),this.activeIndex=0;else if(e.key==="End")e.preventDefault(),this.activeIndex=this.options.length-1;else if(e.key==="Enter"||e.key===" "){e.preventDefault();const t=this.options[this.activeIndex];t&&this.choose(t)}else e.key==="Escape"&&(e.preventDefault(),this.close())}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointer)}get selected(){return this.options.find(e=>e.value===this.value)}move(e){const t=this.options.length;if(!t)return;let r=this.activeIndex;for(let o=0;o<t&&(r=(r+e+t)%t,!!this.options[r]?.disabled);o+=1);this.activeIndex=r,this.renderRoot.querySelector(`[data-index="${r}"]`)?.focus()}render(){let e;return l`
      ${this.label?l`<div class="label">${this.label}</div>`:""}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="listbox"
        aria-expanded=${this.open?"true":"false"}
        ?disabled=${this.disabled}
        @click=${()=>this.open?this.close():this.openPanel()}
        @keydown=${this.onTriggerKey}
      >
        <span class="value ${this.selected?"":"placeholder"}">
          ${this.selected?.label??this.placeholder}
        </span>
        <span class="chevron">${ae(ni(12))}</span>
      </button>
      ${this.open?l`<div class="panel" role="listbox" part="panel" @keydown=${this.onListKey}>
            ${this.options.map((t,r)=>{const o=t.group&&t.group!==e;return e=t.group,l`${o?l`<div class="group">${t.group}</div>`:""}
                <button
                  class="option"
                  type="button"
                  role="option"
                  data-index=${r}
                  data-active=${this.activeIndex===r?"true":"false"}
                  aria-selected=${t.value===this.value?"true":"false"}
                  ?disabled=${t.disabled}
                  @click=${()=>this.choose(t)}
                  @pointerenter=${()=>this.activeIndex=r}
                >
                  <span class="check">${ae(Ii)}</span>
                  <span>${t.label}</span>
                </button>`})}
          </div>`:""}
    `}};se.styles=[b,v`
      :host {
        display: inline-block;
        position: relative;
        min-width: 160px;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .trigger:hover {
        border-color: var(--ui-color-border-strong);
      }
      .trigger[aria-expanded='true'],
      .trigger:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .chevron {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .trigger[aria-expanded='true'] .chevron {
        transform: rotate(180deg);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        width: 100%;
        padding: var(--ui-space-1);
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        max-height: 264px;
        overflow: auto;
        transform-origin: top center;
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .group {
        padding: 8px 8px 4px;
        font-size: 10px;
        line-height: 1;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        font-weight: 500;
        color: var(--ui-color-text-subtle);
      }
      .option {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
      }
      .option[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .option[aria-selected='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .option:disabled {
        opacity: 0.4;
      }
      .option .check {
        display: inline-flex;
        width: 14px;
        height: 14px;
        opacity: 0;
      }
      .option[aria-selected='true'] .check {
        opacity: 1;
      }
      .option .check svg {
        width: 14px;
        height: 14px;
      }
    `];Qe([n()],se.prototype,"label",2);Qe([n()],se.prototype,"placeholder",2);Qe([n({attribute:!1})],se.prototype,"options",2);Qe([n()],se.prototype,"value",2);Qe([n({type:Boolean,reflect:!0})],se.prototype,"disabled",2);Qe([x()],se.prototype,"open",2);Qe([x()],se.prototype,"activeIndex",2);se=Qe([g("d-select")],se);var To=Object.defineProperty,Ko=Object.getOwnPropertyDescriptor,Lr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ko(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&To(t,r,i),i};let Pt=class extends f{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label="",this.toggle=()=>{this.disabled||(this.checked=!this.checked,this.emit("d-change",{checked:this.checked}))}}render(){return l`
      <button
        part="switch"
        type="button"
        role="switch"
        aria-checked=${this.checked?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.toggle}
        style=${this.label?"":"gap:0"}
      >
        <span class="track" aria-hidden="true"><span class="knob"></span></span>
        ${this.label?l`<span class="label">${this.label}</span>`:""}
      </button>
    `}};Pt.styles=[b,v`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      button {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-2);
        padding: 0;
      }
      .track {
        position: relative;
        width: 38px;
        height: 22px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-border-strong);
        transition: background-color var(--ui-duration-base) var(--ui-ease-standard);
      }
      .knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgb(0 0 0 / 0.18);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      button[aria-checked='true'] .track {
        background: var(--ui-color-primary);
      }
      button[aria-checked='true'] .knob {
        transform: translateX(16px);
      }
      button:active .knob {
        transform: scale(0.94);
      }
      button[aria-checked='true']:active .knob {
        transform: translateX(16px) scale(0.94);
      }
      button:disabled {
        opacity: 0.4;
      }
      .label {
        font-size: var(--ui-text-body-dense);
        color: var(--ui-color-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .knob {
          transition: none;
        }
      }
    `];Lr([n({type:Boolean,reflect:!0})],Pt.prototype,"checked",2);Lr([n({type:Boolean,reflect:!0})],Pt.prototype,"disabled",2);Lr([n()],Pt.prototype,"label",2);Pt=Lr([g("d-switch")],Pt);var No=Object.defineProperty,Io=Object.getOwnPropertyDescriptor,Br=(e,t,r,o)=>{for(var i=o>1?void 0:o?Io(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&No(t,r,i),i};let At=class extends f{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label="",this.toggle=()=>{this.disabled||(this.checked=!this.checked,this.emit("d-change",{checked:this.checked}))}}render(){return l`
      <button
        part="checkbox"
        type="button"
        role="checkbox"
        aria-checked=${this.checked?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.toggle}
      >
        <span class="box" aria-hidden="true">${ae(Ii)}</span>
        ${this.label?l`<span class="label">${this.label}</span>`:""}
      </button>
    `}};At.styles=[b,v`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 2px 0;
        text-align: left;
      }
      .box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 5px;
        border: 1.5px solid var(--ui-color-border-strong);
        background: var(--ui-color-surface);
        color: var(--ui-color-primary-on);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      .box svg {
        width: 13px;
        height: 13px;
        stroke-dasharray: 26;
        stroke-dashoffset: 26;
        transition: stroke-dashoffset var(--ui-duration-base) var(--ui-ease-standard);
      }
      button[aria-checked='true'] .box {
        background: var(--ui-color-primary);
        border-color: var(--ui-color-primary);
      }
      button[aria-checked='true'] .box svg {
        stroke-dashoffset: 0;
      }
      button:active .box {
        transform: scale(0.94);
      }
      button:disabled {
        opacity: 0.42;
      }
      .label {
        font-size: var(--ui-text-body-dense);
        color: var(--ui-color-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .box svg {
          transition: none;
        }
      }
    `];Br([n({type:Boolean,reflect:!0})],At.prototype,"checked",2);Br([n({type:Boolean,reflect:!0})],At.prototype,"disabled",2);Br([n()],At.prototype,"label",2);At=Br([g("d-checkbox")],At);var qo=Object.defineProperty,Fo=Object.getOwnPropertyDescriptor,he=(e,t,r,o)=>{for(var i=o>1?void 0:o?Fo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&qo(t,r,i),i};let Ne=class extends f{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label="",this.value="",this.name="",this.select=()=>{this.disabled||this.checked||(this.checked=!0,this.emit("d-change",{value:this.value}),this.closest("d-radio-group")?.querySelectorAll("d-radio").forEach(e=>{e!==this&&(e.checked=!1)}))}}render(){return l`
      <button
        part="radio"
        type="button"
        role="radio"
        aria-checked=${this.checked?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.select}
      >
        <span class="mark" aria-hidden="true"><span class="dot"></span></span>
        ${this.label?l`<span class="label">${this.label}</span>`:""}
      </button>
    `}};Ne.styles=[b,v`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 2px 0;
        text-align: left;
      }
      .mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 50%;
        border: 1.5px solid var(--ui-color-border-strong);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ui-color-primary);
        transform: scale(0);
        transition: transform var(--ui-duration-base) var(--ui-ease-spring);
      }
      button[aria-checked='true'] .mark {
        border-color: var(--ui-color-primary);
      }
      button[aria-checked='true'] .dot {
        transform: scale(1);
      }
      button:disabled {
        opacity: 0.42;
      }
      .label {
        font-size: var(--ui-text-body-dense);
        color: var(--ui-color-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .dot {
          transition: none;
        }
      }
    `];he([n({type:Boolean,reflect:!0})],Ne.prototype,"checked",2);he([n({type:Boolean,reflect:!0})],Ne.prototype,"disabled",2);he([n()],Ne.prototype,"label",2);he([n()],Ne.prototype,"value",2);he([n()],Ne.prototype,"name",2);Ne=he([g("d-radio")],Ne);let St=class extends f{constructor(){super(...arguments),this.label="",this.value="",this.orientation="vertical",this.onChange=e=>{this.value=e.detail.value}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","radiogroup"),this.label&&this.setAttribute("aria-label",this.label),this.addEventListener("d-change",this.onChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("d-change",this.onChange)}render(){return l`${this.label?l`<div class="label">${this.label}</div>`:""}<slot></slot>`}};St.styles=[b,v`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      :host([orientation='horizontal']) {
        flex-direction: row;
        gap: 20px;
        flex-wrap: wrap;
      }
      .label {
        font-size: var(--ui-text-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
        margin-bottom: 2px;
      }
    `];he([n()],St.prototype,"label",2);he([n()],St.prototype,"value",2);he([n({reflect:!0})],St.prototype,"orientation",2);St=he([g("d-radio-group")],St);var Uo=Object.defineProperty,Ho=Object.getOwnPropertyDescriptor,_r=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ho(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Uo(t,r,i),i};let Ot=class extends f{constructor(){super(...arguments),this.options=[],this.value="",this.disabled=!1}choose(e){this.disabled||(this.value=e.value,this.emit("d-change",{value:e.value}))}render(){const e=Math.max(0,this.options.findIndex(t=>t.value===this.value));return l`
      <div
        class="track"
        role="tablist"
        style=${`--count:${Math.max(1,this.options.length)};--index:${e}`}
      >
        <span class="thumb" aria-hidden="true"></span>
        ${this.options.map(t=>l`<button
            type="button"
            role="tab"
            aria-selected=${t.value===this.value?"true":"false"}
            ?disabled=${this.disabled}
            @click=${()=>this.choose(t)}
          >
            ${t.label}
          </button>`)}
      </div>
    `}};Ot.styles=[b,v`
      :host {
        display: inline-block;
      }
      .track {
        position: relative;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        padding: 2px;
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface-muted);
        --count: 1;
        --index: 0;
      }
      .thumb {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 2px;
        width: calc((100% - 4px) / var(--count));
        border-radius: 8px;
        background: var(--ui-color-surface);
        box-shadow:
          var(--ui-shadow-1),
          inset 0 0 0 1px color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
        transform: translateX(calc(var(--index) * 100%));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      button {
        position: relative;
        z-index: 1;
        height: 28px;
        padding: 0 14px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 500;
        color: var(--ui-color-text-muted);
        white-space: nowrap;
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button[aria-selected='true'] {
        color: var(--ui-color-primary);
      }
      button:disabled {
        opacity: 0.4;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb {
          transition: none;
        }
      }
    `];_r([n({attribute:!1})],Ot.prototype,"options",2);_r([n()],Ot.prototype,"value",2);_r([n({type:Boolean,reflect:!0})],Ot.prototype,"disabled",2);Ot=_r([g("d-segmented")],Ot);var Vo=Object.defineProperty,Yo=Object.getOwnPropertyDescriptor,Rr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Yo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Vo(t,r,i),i};let Et=class extends f{constructor(){super(...arguments),this.value="",this.placeholder="Search",this.shortcut="",this.onInput=e=>{this.value=e.target.value,this.emit("d-search",{value:this.value})},this.clear=()=>{this.value="",this.emit("d-search",{value:""}),this.renderRoot.querySelector("input")?.focus()}}render(){return l`
      <div class="field" part="field">
        <span class="icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m16 16 4 4"></path>
          </svg>
        </span>
        <input
          type="search"
          part="input"
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.placeholder}
          @input=${this.onInput}
        />
        ${this.value?l`<button class="clear" type="button" aria-label="Clear search" @click=${this.clear}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>`:this.shortcut?l`<kbd>${this.shortcut}</kbd>`:""}
      </div>
    `}};Et.styles=[b,v`
      :host {
        display: inline-block;
        width: 260px;
      }
      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      .icon {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
      }
      input {
        flex: 1;
        min-width: 0;
        border: 0;
        background: transparent;
        outline: none;
        font-size: 13px;
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      kbd {
        display: inline-flex;
        align-items: center;
        height: 18px;
        padding: 0 5px;
        border-radius: 5px;
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface-muted);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        color: var(--ui-color-text-subtle);
        letter-spacing: 0.02em;
      }
      .clear {
        display: inline-flex;
        width: 16px;
        height: 16px;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
      }
      .clear:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
      }
    `];Rr([n()],Et.prototype,"value",2);Rr([n()],Et.prototype,"placeholder",2);Rr([n()],Et.prototype,"shortcut",2);Et=Rr([g("d-search-field")],Et);var Wo=Object.defineProperty,Xo=Object.getOwnPropertyDescriptor,j=(e,t,r,o)=>{for(var i=o>1?void 0:o?Xo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Wo(t,r,i),i};let C=class extends f{constructor(){super(...arguments),this.columns=[],this.rows=[],this.selectedKeys=[],this.keyField="id",this.selectable=!1,this.resizable=!1,this.loading=!1,this.emptyTitle="No results",this.emptyHint="Try adjusting your search or filters.",this.clearLabel="Clear",this.countSuffix="selected",this.filters={},this.paginated=!1,this.pageSize=5,this.pageSizes=[5,10,20],this.sortKey="",this.sortDir="",this.page=1,this.openFilter="",this.closeFilter=()=>{this.openFilter&&(this.openFilter="")},this.onFilterDocClick=e=>{e.target.closest?.(".filter-area")||this.closeFilter()}}viewRows(){let e=[...this.rows];if(Object.entries(this.filters).forEach(([t,r])=>{r&&(e=e.filter(o=>String(o[t]??"")===r))}),this.sortKey&&this.sortDir){const t=this.sortDir==="asc"?1:-1;e.sort((r,o)=>{const i=r[this.sortKey],a=o[this.sortKey];return typeof i=="number"&&typeof a=="number"?(i-a)*t:String(i??"").localeCompare(String(a??""),void 0,{numeric:!0})*t})}return e}toggleSort(e){if(!e.sortable)return;let t="asc";this.sortKey===e.key&&(t=this.sortDir==="asc"?"desc":this.sortDir==="desc"?"":"asc"),this.sortKey=t?e.key:"",this.sortDir=t,this.page=1,this.emit("d-sort",{key:t?e.key:"",direction:t})}setFilter(e,t){this.filters={...this.filters,[e]:t},this.page=1,this.openFilter="",this.emit("d-filter",{key:e,value:t,filters:this.filters})}updated(e){e.has("openFilter")&&(this.openFilter?document.addEventListener("pointerdown",this.onFilterDocClick):document.removeEventListener("pointerdown",this.onFilterDocClick))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onFilterDocClick)}pageList(e,t){if(e<=7)return Array.from({length:e},(o,i)=>i+1);const r=[1];t>3&&r.push("…");for(let o=Math.max(2,t-1);o<=Math.min(e-1,t+1);o+=1)r.push(o);return t<e-2&&r.push("…"),r.push(e),r}goPage(e,t){const r=Math.max(1,Math.min(t,e));r!==this.page&&(this.page=r,this.emit("d-page-change",{page:r,pageSize:this.pageSize}))}key(e){return String(e[this.keyField]??e.id)}toggleRow(e,t){const r=new Set(this.selectedKeys.map(String));t?r.add(e):r.delete(e),this.selectedKeys=[...r],this.emit("d-selection-change",{keys:this.selectedKeys})}toggleAll(e,t=this.rows){this.selectedKeys=e?t.map(r=>this.key(r)):[],this.emit("d-selection-change",{keys:this.selectedKeys})}startResize(e,t){if(!this.resizable)return;const r=e.currentTarget.closest("th");if(!r)return;e.preventDefault();const o=e.clientX,i=r.getBoundingClientRect().width,a=this.renderRoot.querySelectorAll("col")[t+(this.selectable?1:0)],s=c=>{const y=Math.max(72,i+c.clientX-o);a&&(a.style.width=`${y}px`)},p=()=>{document.removeEventListener("pointermove",s),document.removeEventListener("pointerup",p),this.emit("d-column-resize",{index:t,width:a?.style.width})};document.addEventListener("pointermove",s),document.addEventListener("pointerup",p)}onRowMenu(e,t){this.emit("d-row-menu",{key:this.key(t),row:t,x:e.clientX,y:e.clientY})}focusRow(e){const t=this.renderRoot.querySelectorAll("tbody tr[data-key]");t.length&&t[Math.max(0,Math.min(t.length-1,e))]?.focus()}onRowKey(e,t,r){if(e.key==="ArrowDown")e.preventDefault(),this.focusRow(r+1);else if(e.key==="ArrowUp")e.preventDefault(),this.focusRow(r-1);else if(this.selectable&&(e.key==="Enter"||e.key===" ")){e.preventDefault();const o=this.key(t);this.toggleRow(o,!this.selectedKeys.map(String).includes(o))}}render(){const e=new Set(this.selectedKeys.map(String)),t=this.viewRows(),r=Math.max(1,Math.ceil(t.length/Math.max(1,this.pageSize))),o=Math.min(this.page,r),i=this.paginated?t.slice((o-1)*this.pageSize,o*this.pageSize):t,a=i.length>0&&i.every(c=>e.has(this.key(c))),s=t.length===0?0:(o-1)*this.pageSize+1,p=Math.min(t.length,o*this.pageSize);return l`
      <div class="card" part="card">
        ${this.selectedKeys.length?l`<div class="batch" part="batch">
              <strong>${this.selectedKeys.length} ${this.countSuffix}</strong>
              <slot name="batch"></slot>
              <span class="spacer"></span>
              <button type="button" @click=${()=>this.toggleAll(!1)}>${this.clearLabel}</button>
            </div>`:d}
        <div class="wrap" part="wrap">
          <table>
            <caption class="sr-only">Data table</caption>
            <colgroup>
              ${this.selectable?l`<col class="check" />`:d}
              ${this.columns.map(c=>l`<col style=${c.width?`width:${c.width}px`:""} />`)}
              <col class="actions" />
            </colgroup>
            <thead>
              <tr>
                ${this.selectable?l`<th>
                      <input
                        class="check"
                        type="checkbox"
                        aria-label="Select all rows"
                        .checked=${a}
                        .indeterminate=${i.some(c=>e.has(this.key(c)))&&!a}
                        @change=${c=>this.toggleAll(c.target.checked,i)}
                      />
                    </th>`:d}
                ${this.columns.map((c,y)=>l`<th class=${c.align??""}>
                    <div class="head">
                      ${c.sortable?l`<button type="button" class="sort" @click=${()=>this.toggleSort(c)}>
                            ${c.label}
                            <span class="sort-mark" aria-hidden="true">
                              <svg viewBox="0 0 8 4" fill="currentColor" class=${this.sortKey===c.key&&this.sortDir==="asc"?"on":""}><path d="M4 0 8 4H0z" /></svg>
                              <svg viewBox="0 0 8 4" fill="currentColor" class=${this.sortKey===c.key&&this.sortDir==="desc"?"on":""}><path d="M0 0h8L4 4z" /></svg>
                            </span>
                          </button>`:c.label}
                      ${c.filter?l`<span class="filter-area" style="display:contents">
                            <button
                              type="button"
                              class="filter"
                              aria-label=${`Filter ${c.label}`}
                              aria-expanded=${this.openFilter===c.key?"true":"false"}
                              ?data-active=${!!this.filters[c.key]}
                              @click=${h=>{h.stopPropagation(),this.openFilter=this.openFilter===c.key?"":c.key}}
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6.5 8v5.5L10.5 21v-8z" /></svg>
                            </button>
                            ${this.openFilter===c.key?l`<div class="filter-menu" role="menu">
                                  ${[{label:"All",value:""},...c.filter].map(h=>l`
                                      <button
                                        type="button"
                                        role="menuitemradio"
                                        aria-checked=${(this.filters[c.key]??"")===h.value?"true":"false"}
                                        @click=${u=>{u.stopPropagation(),this.setFilter(c.key,h.value)}}
                                      >
                                        ${h.label}
                                        ${(this.filters[c.key]??"")===h.value?l`<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7" /></svg>`:d}
                                      </button>
                                    `)}
                                </div>`:d}
                          </span>`:d}
                      ${this.resizable?l`<span class="resizer" @pointerdown=${h=>this.startResize(h,y)}></span>`:d}
                    </div>
                  </th>`)}
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${this.loading?Array.from({length:6}).map(()=>l`<tr>
                      ${this.selectable?l`<td></td>`:d}
                      ${this.columns.map(()=>l`<td><div class="sk" style="width:${40+Math.random()*40}%"></div></td>`)}
                      <td></td>
                    </tr>`):d}
              ${!this.loading&&i.length===0?l`<tr>
                    <td colspan=${this.columns.length+1+(this.selectable?1:0)}>
                      <div class="empty" part="empty">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                          <rect x="3" y="5" width="18" height="14" rx="3"></rect>
                          <path d="M3 10h18M9 10v9"></path>
                        </svg>
                        <div class="title">${this.emptyTitle}</div>
                        <div class="hint">${this.emptyHint}</div>
                      </div>
                    </td>
                  </tr>`:d}
              ${this.loading?d:i.map((c,y)=>{const h=this.key(c),u=e.has(h);return l`<tr
                      data-selected=${u?"true":"false"}
                      data-key=${h}
                      tabindex=${u||this.selectedKeys.length===0&&y===0?"0":"-1"}
                      @keydown=${k=>this.onRowKey(k,c,y)}
                    >
                      ${this.selectable?l`<td>
                            <input
                              class="check"
                              type="checkbox"
                              aria-label="Select row ${h}"
                              .checked=${u}
                              @change=${k=>this.toggleRow(h,k.target.checked)}
                            />
                          </td>`:d}
                      ${this.columns.map(k=>l`<td class=${`${k.align??""} ${k.mono?"mono":""}`}>
                          ${c[k.key]??"—"}
                        </td>`)}
                      <td>
                        <button
                          class="row-action"
                          type="button"
                          aria-label="Row actions"
                          @click=${k=>this.onRowMenu(k,c)}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <circle cx="5" cy="12" r="1.6"></circle>
                            <circle cx="12" cy="12" r="1.6"></circle>
                            <circle cx="19" cy="12" r="1.6"></circle>
                          </svg>
                        </button>
                      </td>
                    </tr>`})}
            </tbody>
          </table>
        </div>
        ${this.paginated?l`<div class="footer" part="footer">
              <span>${s}–${p} of ${t.length}</span>
              <div class="pages">
                <select
                  aria-label="Rows per page"
                  .value=${String(this.pageSize)}
                  @change=${c=>{this.pageSize=Number(c.target.value),this.page=1,this.emit("d-page-change",{page:1,pageSize:this.pageSize})}}
                >
                  ${this.pageSizes.map(c=>l`<option value=${String(c)} ?selected=${c===this.pageSize}>${c} / page</option>`)}
                </select>
                <button
                  type="button"
                  aria-label="Previous page"
                  ?disabled=${o<=1}
                  @click=${()=>this.goPage(o-1,r)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7" /></svg>
                </button>
                ${this.pageList(r,o).map(c=>c==="…"?l`<span class="ellipsis" aria-hidden="true">…</span>`:l`<button
                        type="button"
                        aria-label=${`Page ${c}`}
                        aria-current=${c===o?"true":"false"}
                        @click=${()=>this.goPage(c,r)}
                      >
                        ${c}
                      </button>`)}
                <button
                  type="button"
                  aria-label="Next page"
                  ?disabled=${o>=r}
                  @click=${()=>this.goPage(o+1,r)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </div>
            </div>`:d}
      </div>
    `}};C.styles=[b,v`
      :host {
        display: block;
      }
      .card {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .batch {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: 40px;
        padding: 0 var(--ui-space-4);
        background: color-mix(in srgb, var(--ui-color-primary) 6%, var(--ui-color-surface));
        border-bottom: 1px solid var(--ui-color-border-subtle);
        font-size: 12px;
        color: var(--ui-color-text);
        animation: batch-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes batch-in {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
      }
      .batch strong {
        font-weight: 600;
      }
      .batch .spacer {
        flex: 1;
      }
      .batch button {
        height: 26px;
        padding: 0 9px;
        border-radius: 7px;
        font-size: 12px;
        color: var(--ui-color-text);
      }
      .batch button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .batch button.danger {
        color: var(--ui-color-system-red);
      }
      .wrap {
        overflow: auto;
        max-height: var(--d-table-height, 480px);
        scrollbar-width: thin;
      }
      table {
        width: 100%;
        min-width: 540px;
        border-collapse: separate;
        border-spacing: 0;
        table-layout: fixed;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
      }
      col.check {
        width: 44px;
      }
      col.actions {
        width: 44px;
      }
      thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        height: 36px;
        padding: 0 12px;
        background: var(--ui-color-surface);
        border-bottom: 1px solid var(--ui-color-separator-opaque);
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-caption-2);
        letter-spacing: var(--ui-tracking-caption-2);
        font-weight: 500;
        text-align: left;
        text-transform: uppercase;
        white-space: nowrap;
        user-select: none;
      }
      thead th.right {
        text-align: right;
      }
      thead th.center {
        text-align: center;
      }
      thead th .head {
        position: relative;
        display: flex;
        align-items: center;
        height: 100%;
        gap: 6px;
      }
      thead th.right .head {
        justify-content: flex-end;
      }
      thead th.center .head {
        justify-content: center;
      }
      .resizer {
        position: absolute;
        top: 8px;
        right: -7px;
        bottom: 8px;
        width: 14px;
        cursor: col-resize;
        z-index: 1;
      }
      .resizer::after {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 6px;
        width: 1px;
        background: var(--ui-color-border);
        opacity: 0;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .resizer:hover::after {
        opacity: 1;
      }
      tbody td {
        height: var(--ui-layout-desktop-row);
        padding: 0 12px;
        border-bottom: 1px solid var(--ui-color-separator);
        color: var(--ui-color-label);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      tbody tr:last-child td {
        border-bottom: 0;
      }
      tbody tr:hover td {
        background: var(--ui-color-fill-4);
      }
      tbody tr:focus-visible {
        outline: 2px solid var(--ui-color-primary);
        outline-offset: -2px;
        box-shadow: inset 0 0 0 4px var(--ui-color-focus-ring);
      }
      tbody tr:focus-visible td {
        background: color-mix(in srgb, var(--ui-color-primary) 4%, transparent);
      }
      tbody tr[data-selected='true'] td {
        background: color-mix(in srgb, var(--ui-color-primary) 5%, transparent);
      }
      tbody tr[data-selected='true']:hover td {
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      td.right {
        text-align: right;
      }
      td.center {
        text-align: center;
      }
      td.mono {
        font-family: var(--ui-font-mono);
        font-size: 12px;
        color: var(--ui-color-text-muted);
      }
      td .muted {
        color: var(--ui-color-text-muted);
      }
      .check {
        width: 15px;
        height: 15px;
        margin: 0;
        accent-color: var(--ui-color-primary);
        cursor: pointer;
      }
      .row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        color: var(--ui-color-label-3);
        opacity: 0.5;
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      tbody tr:hover .row-action,
      .row-action:focus-visible {
        opacity: 1;
      }
      .row-action:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 200px;
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-footnote);
        text-align: center;
      }
      .empty svg {
        color: var(--ui-color-border-strong);
      }
      .empty .title {
        color: var(--ui-color-text);
        font-weight: 500;
      }
      .empty .hint {
        font-size: 12px;
      }
      .sk {
        height: 10px;
        border-radius: 4px;
        background: linear-gradient(
          90deg,
          var(--ui-color-surface-muted) 0%,
          color-mix(in srgb, var(--ui-color-text) 6%, var(--ui-color-surface-muted)) 50%,
          var(--ui-color-surface-muted) 100%
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes shimmer {
        to {
          background-position: -200% 0;
        }
      }
      .custom-batch {
        display: contents;
      }
      .sort {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 100%;
        padding: 0;
        margin: 0;
        color: inherit;
        font: inherit;
        letter-spacing: inherit;
        text-transform: inherit;
      }
      .sort:hover {
        color: var(--ui-color-text);
      }
      .sort-mark {
        display: inline-flex;
        flex-direction: column;
        gap: 1px;
        color: var(--ui-color-label-4);
      }
      .sort-mark svg {
        width: 7px;
        height: 4px;
        display: block;
      }
      .sort-mark .on {
        color: var(--ui-color-primary);
      }
      .filter {
        display: inline-grid;
        place-items: center;
        width: 20px;
        height: 20px;
        margin-right: -4px;
        padding: 0;
        border-radius: 5px;
        color: var(--ui-color-label-3);
      }
      .filter:hover,
      .filter[aria-expanded='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .filter[data-active] {
        color: var(--ui-color-primary);
      }
      .filter svg {
        width: 11px;
        height: 11px;
      }
      .filter-menu {
        position: absolute;
        top: calc(100% + 4px);
        right: -4px;
        z-index: 3;
        min-width: 150px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-overlay);
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
        font-size: 12px;
      }
      .filter-menu button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        color: var(--ui-color-text);
        text-align: left;
      }
      .filter-menu button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .filter-menu button[aria-checked='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .filter-menu .tick {
        width: 12px;
        height: 12px;
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-3);
        min-height: 42px;
        padding: 0 var(--ui-space-4);
        border-top: 1px solid var(--ui-color-separator);
        color: var(--ui-color-text-subtle);
        font-size: 11px;
      }
      .footer .pages {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .footer button {
        display: grid;
        place-items: center;
        min-width: 26px;
        height: 26px;
        padding: 0 6px;
        border-radius: 6px;
        color: var(--ui-color-text-muted);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
      }
      .footer button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .footer button[aria-current='true'] {
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      .footer button:disabled {
        opacity: 0.35;
      }
      .footer .ellipsis {
        padding: 0 2px;
        color: var(--ui-color-text-subtle);
      }
      .footer select {
        height: 26px;
        padding: 0 4px;
        border: 1px solid var(--ui-color-border);
        border-radius: 6px;
        background: var(--ui-color-surface);
        font-size: 11px;
      }
    `];j([n({attribute:!1})],C.prototype,"columns",2);j([n({attribute:!1})],C.prototype,"rows",2);j([n({attribute:!1})],C.prototype,"selectedKeys",2);j([n()],C.prototype,"keyField",2);j([n({type:Boolean,reflect:!0})],C.prototype,"selectable",2);j([n({type:Boolean,reflect:!0})],C.prototype,"resizable",2);j([n({type:Boolean,reflect:!0})],C.prototype,"loading",2);j([n({attribute:"empty-title"})],C.prototype,"emptyTitle",2);j([n({attribute:"empty-hint"})],C.prototype,"emptyHint",2);j([n({attribute:"clear-label"})],C.prototype,"clearLabel",2);j([n({attribute:"count-suffix"})],C.prototype,"countSuffix",2);j([n({attribute:!1})],C.prototype,"filters",2);j([n({type:Boolean,reflect:!0})],C.prototype,"paginated",2);j([n({type:Number,attribute:"page-size"})],C.prototype,"pageSize",2);j([n({attribute:!1})],C.prototype,"pageSizes",2);j([x()],C.prototype,"sortKey",2);j([x()],C.prototype,"sortDir",2);j([x()],C.prototype,"page",2);j([x()],C.prototype,"openFilter",2);C=j([g("d-table")],C);var Go=Object.defineProperty,Qo=Object.getOwnPropertyDescriptor,Tr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Qo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Go(t,r,i),i};const zi={home:'<path d="M4 10.5 12 4l8 6.5V20H4z"></path><path d="M9.5 20v-6h5v6"></path>',grid:'<rect x="4" y="4" width="7" height="7" rx="2"></rect><rect x="13" y="4" width="7" height="7" rx="2"></rect><rect x="4" y="13" width="7" height="7" rx="2"></rect><rect x="13" y="13" width="7" height="7" rx="2"></rect>',table:'<rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M3 10h18M9 10v9"></path>',layers:'<path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z"></path><path d="m4 12 8 4.5 8-4.5"></path><path d="m4 16.5 8 4.5 8-4.5"></path>',chart:'<path d="M4 19V5"></path><path d="M4 19h16"></path><path d="M8 15v-4M12 15V8M16 15v-6"></path>',users:'<circle cx="9" cy="8" r="3"></circle><path d="M3.5 19a5.5 5.5 0 0 1 11 0"></path><path d="M16 6.2a3 3 0 0 1 0 5.6"></path><path d="M17.5 14.4A5.5 5.5 0 0 1 20.5 19"></path>',settings:'<circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4.4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4.4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2Z"></path>',command:'<path d="M9 9h6v6H9z"></path><path d="M9 9a3 3 0 1 0-3 3h3M15 9a3 3 0 1 1 3 3h-3M9 15a3 3 0 1 1-3-3h3M15 15a3 3 0 1 0 3-3h-3"></path>',inbox:'<path d="M4 13h4l1.5 3h5L16 13h4"></path><path d="M4 13 6.5 5h11L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"></path>'};let Lt=class extends f{constructor(){super(...arguments),this.sections=[],this.selected="",this.collapsed=!1}toggle(){this.collapsed=!this.collapsed,this.emit("d-collapse",{collapsed:this.collapsed})}navigate(e){this.selected=e,this.emit("d-navigate",{id:e})}render(){return l`
      <div class="header">
        <div class="brand"><slot name="brand"></slot><slot name="brand-text"></slot></div>
        <button class="collapse" type="button" aria-label="Collapse sidebar" @click=${this.toggle}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
      </div>
      <nav class="nav" aria-label="Primary">
        ${this.sections.map(e=>l`<div class="section">
            ${e.title?l`<div class="section-title">${e.title}</div>`:d}
            ${e.items.map(t=>l`<button
                class="item"
                type="button"
                title=${this.collapsed?t.label:""}
                aria-current=${this.selected===t.id?"page":d}
                @click=${()=>this.navigate(t.id)}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  ${ae(zi[t.icon??"grid"]??zi.grid)}
                </svg>
                <span class="label">${t.label}</span>
                ${t.badge!==void 0?l`<span class="badge">${t.badge}</span>`:d}
              </button>`)}
          </div>`)}
      </nav>
      <div class="footer"><slot name="footer"></slot></div>
    `}};Lt.styles=[b,v`
      :host {
        display: flex;
        flex-direction: column;
        width: var(--ui-layout-desktop-sidebar);
        height: 100%;
        background: var(--ui-color-surface-muted);
        border-right: 1px solid var(--ui-color-border-subtle);
        transition: width var(--ui-duration-base) var(--ui-ease-standard);
        overflow: hidden;
      }
      :host([collapsed]) {
        width: var(--ui-layout-desktop-sidebar-collapsed);
      }
      .header {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-toolbar);
        padding: 0 var(--ui-space-3) 0 var(--ui-space-4);
        flex: none;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        min-width: 0;
        flex: 1;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: -0.01em;
        white-space: nowrap;
      }
      .brand-slot {
        display: flex;
        align-items: center;
        min-width: 0;
        overflow: hidden;
      }
      :host([collapsed]) .brand-slot {
        justify-content: center;
      }
      .collapse {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      .collapse:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      .collapse svg {
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      :host([collapsed]) .collapse svg {
        transform: rotate(180deg);
      }
      :host([collapsed]) .collapse {
        display: none;
      }
      .nav {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: var(--ui-space-2) var(--ui-space-2) var(--ui-space-4);
        scrollbar-width: thin;
      }
      .section + .section {
        margin-top: var(--ui-space-2);
      }
      .section-title {
        padding: 12px 10px 6px;
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
        white-space: nowrap;
      }
      .item {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        height: 32px;
        padding: 0 10px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-muted);
        font-size: 13px;
        text-align: left;
        white-space: nowrap;
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .item + .item {
        margin-top: 1px;
      }
      .item:hover {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
        color: var(--ui-color-text);
      }
      .item[aria-current='page'] {
        background: linear-gradient(
          90deg,
          color-mix(in srgb, var(--ui-color-primary) 14%, transparent),
          color-mix(in srgb, var(--ui-color-primary) 4%, transparent)
        );
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .item[aria-current='page']::before {
        content: '';
        position: absolute;
        left: 0;
        top: 8px;
        bottom: 8px;
        width: 2px;
        border-radius: 2px;
        background: var(--ui-color-gradient-brand);
      }
      .item svg {
        flex: none;
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .badge {
        margin-left: auto;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text-muted);
        font-size: 11px;
        line-height: 18px;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .footer {
        flex: none;
        padding: var(--ui-space-2);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      :host([collapsed]) .section-title,
      :host([collapsed]) .label,
      :host([collapsed]) .badge {
        display: none;
      }
      :host([collapsed]) .item {
        justify-content: center;
        padding: 0;
      }
      :host([collapsed]) .header {
        padding: 0;
        justify-content: center;
      }
      :host([collapsed]) .brand {
        justify-content: center;
      }
    `];Tr([n({attribute:!1})],Lt.prototype,"sections",2);Tr([n()],Lt.prototype,"selected",2);Tr([n({type:Boolean,reflect:!0})],Lt.prototype,"collapsed",2);Lt=Tr([g("d-sidebar")],Lt);var Zo=Object.defineProperty,Jo=Object.getOwnPropertyDescriptor,li=(e,t,r,o)=>{for(var i=o>1?void 0:o?Jo(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Zo(t,r,i),i};let cr=class extends f{constructor(){super(...arguments),this.title="",this.subtitle=""}render(){return l`
      <div class="bar" part="bar">
        <div class="start"><slot name="start"></slot></div>
        <div class="titles">
          <div class="title">${this.title}</div>
          ${this.subtitle?l`<div class="subtitle">${this.subtitle}</div>`:""}
        </div>
        <div class="search"><slot name="search"></slot></div>
        <span class="divider" aria-hidden="true"></span>
        <div class="actions"><slot name="actions"></slot></div>
        <div class="avatar"><slot name="avatar"></slot></div>
      </div>
    `}};cr.styles=[b,v`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: var(--ui-layout-desktop-toolbar);
        padding: 0 var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-border-subtle);
        background: color-mix(in srgb, var(--ui-color-surface) 80%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
      }
      .start {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        flex: none;
      }
      .start:empty {
        display: none;
      }
      .titles {
        min-width: 0;
        margin-right: auto;
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: var(--ui-color-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .subtitle {
        font-size: 11px;
        line-height: 15px;
        color: var(--ui-color-text-subtle);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .search {
        flex: none;
      }
      .search:empty {
        display: none;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        flex: none;
      }
      .divider {
        width: 1px;
        height: 18px;
        background: var(--ui-color-border);
      }
      .avatar {
        display: flex;
        align-items: center;
      }
    `];li([n()],cr.prototype,"title",2);li([n()],cr.prototype,"subtitle",2);cr=li([g("d-toolbar")],cr);var ea=Object.defineProperty,ta=Object.getOwnPropertyDescriptor,Ce=(e,t,r,o)=>{for(var i=o>1?void 0:o?ta(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ea(t,r,i),i};const ra=e=>`${e} result${e===1?"":"s"}`;let W=class extends f{constructor(){super(...arguments),this.items=[],this.emptyText="No matching commands",this.recentLabel="Recent",this.open=!1,this.placeholder="Search components, commands, and settings",this.query="",this.active=0,this.recents=[],this.onDocumentKey=e=>{this.open&&e.key==="Escape"&&(e.preventDefault(),this.close())},this.close=()=>{this.open=!1,this.emit("d-close",{})}}connectedCallback(){super.connectedCallback();try{const e=JSON.parse(localStorage.getItem("acme-ui:recent-commands")??"[]");Array.isArray(e)&&(this.recents=e.filter(t=>typeof t=="string").slice(0,5))}catch{this.recents=[]}}filtered(){const e=this.query.trim().toLowerCase();return e?this.items.filter(t=>[t.label,t.description,t.keywords,t.group].filter(Boolean).some(r=>String(r).toLowerCase().includes(e))):this.items}results(){const e=this.filtered();if(this.query.trim())return e;const t=this.recents.map(o=>e.find(i=>i.id===o)).filter(o=>!!o),r=e.filter(o=>!this.recents.includes(o.id));return[...t,...r]}highlight(e){if(!e)return"";const t=this.query.trim();if(!t)return e;const r=e.toLowerCase().indexOf(t.toLowerCase());return r<0?e:l`${e.slice(0,r)}<mark>${e.slice(r,r+t.length)}</mark>${e.slice(r+t.length)}`}remember(e){const t=[e,...this.recents.filter(r=>r!==e)].slice(0,5);this.recents=t;try{localStorage.setItem("acme-ui:recent-commands",JSON.stringify(t))}catch{}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onDocumentKey)}updated(e){e.has("open")&&(this.open?(this.active=0,document.addEventListener("keydown",this.onDocumentKey),requestAnimationFrame(()=>{this.renderRoot.querySelector("input")?.focus()})):(document.removeEventListener("keydown",this.onDocumentKey),this.query=""))}choose(e){e&&(this.remember(e.id),this.emit("d-command",{id:e.id,item:e}),this.close())}onKey(e){const t=this.results();e.key==="ArrowDown"?(e.preventDefault(),this.active=t.length?(this.active+1)%t.length:0):e.key==="ArrowUp"?(e.preventDefault(),this.active=t.length?(this.active-1+t.length)%t.length:0):e.key==="Enter"?(e.preventDefault(),this.choose(t[this.active])):e.key==="Escape"?(e.preventDefault(),this.close()):e.key==="Home"?(e.preventDefault(),this.active=0):e.key==="End"&&(e.preventDefault(),this.active=Math.max(0,t.length-1))}render(){const e=this.results(),t=this.query.trim()?0:e.filter(o=>this.recents.includes(o.id)).length;let r;return l`
      <div class="scrim" part="scrim" @pointerdown=${o=>{o.target===o.currentTarget&&this.close()}}>
        <div class="panel" role="dialog" aria-modal="true" aria-label="Command palette" part="panel">
          <div class="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5"></circle>
              <path d="m16 16 4 4"></path>
            </svg>
            <input
              type="text"
              .value=${this.query}
              placeholder=${this.placeholder}
              aria-label="Command search"
              role="combobox"
              aria-expanded="true"
              aria-controls="command-results"
              @input=${o=>{this.query=o.target.value,this.active=0}}
              @keydown=${this.onKey}
            />
            <kbd>esc</kbd>
          </div>
          <div class="results" id="command-results" role="listbox">
            ${e.length===0?l`<div class="empty">${this.emptyText}</div>`:e.map((o,i)=>{const a=i<t?this.recentLabel:o.group,s=a&&a!==r;return r=a,l`${s?l`<div class="group-title">${a}</div>`:d}
                    <button
                      class="item"
                      type="button"
                      role="option"
                      aria-selected=${this.active===i?"true":"false"}
                      data-active=${this.active===i?"true":"false"}
                      @pointerenter=${()=>this.active=i}
                      @click=${()=>this.choose(o)}
                    >
                      <span class="icon" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m9 18-6-6 6-6"></path>
                          <path d="m15 6 6 6-6 6"></path>
                        </svg>
                      </span>
                      <span class="body">
                        <span class="label">${this.highlight(o.label)}</span>
                        ${o.description?l`<span class="description">${this.highlight(o.description)}</span>`:d}
                      </span>
                      ${o.shortcut?l`<kbd>${o.shortcut}</kbd>`:d}
                    </button>`})}
          </div>
          <div class="footer">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> open</span>
            <span><kbd>esc</kbd> close</span>
            <span class="count">${ra(e.length)}</span>
          </div>
        </div>
      </div>
    `}};W.styles=[b,v`
      :host {
        display: contents;
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 14vh;
        background: rgb(0 0 0 / 0.18);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
        animation: scrim-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes scrim-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: 640px;
        max-width: calc(100vw - 48px);
        border-radius: 16px;
        border: 1px solid color-mix(in srgb, var(--ui-color-primary) 18%, var(--ui-color-border-subtle));
        background: linear-gradient(180deg, color-mix(in srgb, var(--ui-color-primary) 5%, var(--ui-color-surface-raised)), var(--ui-color-surface-raised) 96px);
        box-shadow: var(--ui-shadow-4);
        overflow: hidden;
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-6px) scale(0.98);
        }
      }
      .search {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: 52px;
        padding: 0 var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      .search svg {
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: none;
        background: transparent;
        font-size: var(--ui-text-body-dense);
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      kbd {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 20px;
        min-width: 20px;
        padding: 0 5px;
        border-radius: 5px;
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface-muted);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        color: var(--ui-color-text-subtle);
      }
      .results {
        max-height: 352px;
        overflow-y: auto;
        padding: var(--ui-space-2);
      }
      .group-title {
        padding: 8px 10px 4px;
        font-size: 10px;
        line-height: 1;
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
      }
      .item {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        width: 100%;
        min-height: 44px;
        padding: 6px 10px;
        border-radius: var(--ui-radius-sm);
        text-align: left;
        color: var(--ui-color-text);
      }
      .item[data-active='true'] {
        background: linear-gradient(
          90deg,
          color-mix(in srgb, var(--ui-color-primary) 14%, transparent),
          color-mix(in srgb, var(--ui-color-accent-pink) 5%, transparent)
        );
      }
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        flex: none;
        border-radius: 7px;
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text-muted);
      }
      .item[data-active='true'] .icon {
        background: var(--ui-color-gradient-brand);
        color: var(--ui-color-primary-on);
      }
      .body {
        min-width: 0;
        flex: 1;
      }
      .label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        line-height: 18px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      mark {
        border-radius: 3px;
        background: var(--ui-color-accent-lemon-soft);
        color: var(--ui-color-accent-lemon);
        padding: 0 1px;
      }
      .description {
        display: block;
        font-size: 12px;
        line-height: 16px;
        color: var(--ui-color-text-subtle);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .empty {
        padding: 32px 8px;
        text-align: center;
        font-size: 13px;
        color: var(--ui-color-text-subtle);
      }
      .footer {
        display: flex;
        align-items: center;
        gap: var(--ui-space-4);
        height: 38px;
        padding: 0 var(--ui-space-4);
        border-top: 1px solid var(--ui-color-border-subtle);
        font-size: 11px;
        color: var(--ui-color-text-subtle);
      }
      .footer span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .footer .count {
        margin-left: auto;
      }
      .glyph {
        color: var(--ui-color-text-muted);
      }
      @media (max-width: 640px) {
        .scrim {
          padding-top: 0;
          align-items: stretch;
        }
        .panel {
          width: 100%;
          max-width: none;
          height: 100%;
          border-radius: 0;
          border: 0;
          display: flex;
          flex-direction: column;
        }
        .results {
          flex: 1;
          max-height: none;
        }
        .search {
          height: 58px;
        }
      }
    `];Ce([n({attribute:!1})],W.prototype,"items",2);Ce([n({attribute:"empty-text"})],W.prototype,"emptyText",2);Ce([n({attribute:"recent-label"})],W.prototype,"recentLabel",2);Ce([n({type:Boolean,reflect:!0})],W.prototype,"open",2);Ce([n()],W.prototype,"placeholder",2);Ce([x()],W.prototype,"query",2);Ce([x()],W.prototype,"active",2);Ce([x()],W.prototype,"recents",2);W=Ce([g("d-command-palette")],W);var ia=Object.defineProperty,oa=Object.getOwnPropertyDescriptor,gr=(e,t,r,o)=>{for(var i=o>1?void 0:o?oa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ia(t,r,i),i};let ut=class extends f{constructor(){super(...arguments),this.items=[],this.open=!1,this.x=0,this.y=0,this.onDocument=e=>{e.composedPath().includes(this)||this.close()},this.close=()=>{this.open=!1,this.emit("d-close",{})}}updated(e){e.has("open")&&(this.open?(document.addEventListener("pointerdown",this.onDocument),requestAnimationFrame(()=>this.renderRoot.querySelector(".item")?.focus())):document.removeEventListener("pointerdown",this.onDocument))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocument)}choose(e){!e.id||e.disabled||(this.emit("d-select",{id:e.id,item:e}),this.close())}onKey(e){const t=[...this.renderRoot.querySelectorAll(".item:not(:disabled)")],r=t.indexOf(document.activeElement);e.key==="ArrowDown"?(e.preventDefault(),t[(r+1)%t.length]?.focus()):e.key==="ArrowUp"?(e.preventDefault(),t[(r-1+t.length)%t.length]?.focus()):e.key==="Escape"&&(e.preventDefault(),this.close())}render(){const e=Math.min(360,this.items.length*32+8),t=typeof window>"u"?this.x:Math.min(this.x,window.innerWidth-216-8),r=typeof window>"u"?this.y:Math.min(this.y,window.innerHeight-e-8);return l`
      <div
        class="menu"
        part="menu"
        role="menu"
        tabindex="-1"
        style=${`left:${Math.max(8,t)}px;top:${Math.max(8,r)}px`}
        @keydown=${this.onKey}
      >
        ${this.items.map(o=>o.separator?l`<div class="sep" role="separator"></div>`:l`<button
                class=${`item ${o.danger?"danger":""}`}
                type="button"
                role="menuitem"
                ?disabled=${o.disabled}
                @click=${()=>this.choose(o)}
              >
                <span>${o.label}</span>
                ${o.shortcut?l`<span class="shortcut">${o.shortcut}</span>`:d}
              </button>`)}
      </div>
    `}};ut.styles=[b,v`
      :host {
        display: contents;
      }
      :host(:not([open])) .menu {
        display: none;
      }
      .menu {
        position: fixed;
        z-index: var(--ui-z-popover);
        width: 216px;
        padding: var(--ui-space-1);
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: menu-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes menu-in {
        from {
          opacity: 0;
          transform: scale(0.98);
        }
      }
      .item {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
        color: var(--ui-color-text);
      }
      .item:hover:not(:disabled),
      .item:focus-visible {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        outline: none;
      }
      .item.danger {
        color: var(--ui-color-danger);
      }
      .item.danger:hover {
        background: color-mix(in srgb, var(--ui-color-danger) 8%, transparent);
      }
      .item:disabled {
        opacity: 0.4;
      }
      .shortcut {
        margin-left: auto;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        letter-spacing: 0.02em;
      }
      .sep {
        height: 1px;
        margin: 4px 8px;
        background: var(--ui-color-border-subtle);
      }
    `];gr([n({attribute:!1})],ut.prototype,"items",2);gr([n({type:Boolean,reflect:!0})],ut.prototype,"open",2);gr([n({type:Number})],ut.prototype,"x",2);gr([n({type:Number})],ut.prototype,"y",2);ut=gr([g("d-context-menu")],ut);var aa=Object.defineProperty,sa=Object.getOwnPropertyDescriptor,br=(e,t,r,o)=>{for(var i=o>1?void 0:o?sa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&aa(t,r,i),i};let ht=class extends f{constructor(){super(...arguments),this.open=!1,this.title="",this.description="",this.dismissible=!0,this.onKey=e=>{e.key==="Escape"&&this.dismissible&&(e.preventDefault(),this.close())},this.close=()=>{this.open=!1,this.emit("d-close",{})}}updated(e){e.has("open")&&(this.open?(document.addEventListener("keydown",this.onKey),requestAnimationFrame(()=>this.renderRoot.querySelector(".panel")?.focus())):document.removeEventListener("keydown",this.onKey))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKey)}render(){return l`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${e=>{e.target===e.currentTarget&&this.dismissible&&this.close()}}
      >
        <div class="panel" part="panel" role="dialog" aria-modal="true" aria-label=${this.title} tabindex="-1">
          <div class="head">
            <div class="head-text">
              <div class="title">${this.title}</div>
              ${this.description?l`<div class="description">${this.description}</div>`:d}
            </div>
            ${this.dismissible?l`<button class="close" type="button" aria-label="Close" @click=${this.close}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                    <path d="M6 6l12 12M18 6 6 18"></path>
                  </svg>
                </button>`:d}
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </div>
    `}};ht.styles=[b,v`
      :host {
        display: contents;
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--ui-space-6);
        background: var(--ui-color-overlay);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: min(var(--d-dialog-width, 460px), 100%);
        max-height: calc(100vh - 96px);
        overflow: auto;
        padding: var(--ui-space-6);
        border-radius: var(--ui-radius-overlay);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: dialog-in var(--ui-duration-base) var(--ui-ease-emphasized);
      }
      @keyframes dialog-in {
        from {
          opacity: 0;
          transform: translateY(6px) scale(0.97);
        }
      }
      .head {
        display: flex;
        align-items: flex-start;
        gap: var(--ui-space-3);
      }
      .head-text {
        flex: 1;
      }
      .title {
        font-size: 17px;
        line-height: 24px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .description {
        margin-top: 4px;
        font-size: 13px;
        line-height: 19px;
        color: var(--ui-color-text-muted);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .body {
        margin-top: var(--ui-space-4);
        font-size: 13px;
        line-height: 20px;
        color: var(--ui-color-text-muted);
      }
      .footer {
        display: flex;
        justify-content: flex-end;
        gap: var(--ui-space-2);
        margin-top: var(--ui-space-5);
      }
      .footer:empty {
        display: none;
      }
    `];br([n({type:Boolean,reflect:!0})],ht.prototype,"open",2);br([n()],ht.prototype,"title",2);br([n()],ht.prototype,"description",2);br([n({type:Boolean})],ht.prototype,"dismissible",2);ht=br([g("d-dialog")],ht);var na=Object.defineProperty,la=Object.getOwnPropertyDescriptor,di=(e,t,r,o)=>{for(var i=o>1?void 0:o?la(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&na(t,r,i),i};let pr=class extends f{constructor(){super(...arguments),this.open=!1,this.title="",this.onKey=e=>{e.key==="Escape"&&(e.preventDefault(),this.close())},this.close=()=>{this.open=!1,this.emit("d-close",{})}}updated(e){e.has("open")&&(this.open?document.addEventListener("keydown",this.onKey):document.removeEventListener("keydown",this.onKey))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKey)}render(){return l`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${e=>{e.target===e.currentTarget&&this.close()}}
      >
        <aside class="panel" part="panel" role="dialog" aria-modal="true" aria-label=${this.title}>
          <div class="head">
            <div class="title">${this.title}</div>
            <button class="close" type="button" aria-label="Close" @click=${this.close}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `}};pr.styles=[b,v`
      :host {
        display: contents;
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        background: var(--ui-color-overlay);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        width: min(var(--d-sheet-width, 420px), 92vw);
        display: flex;
        flex-direction: column;
        background: var(--ui-color-surface-raised);
        border-left: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-overlay) 0 0 var(--ui-radius-overlay);
        box-shadow: var(--ui-shadow-4);
        animation: sheet-in var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes sheet-in {
        from {
          transform: translateX(24px);
          opacity: 0;
        }
      }
      .head {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: var(--ui-layout-desktop-toolbar);
        padding: 0 var(--ui-space-5);
        border-bottom: 1px solid var(--ui-color-border-subtle);
        flex: none;
      }
      .title {
        flex: 1;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .body {
        flex: 1;
        overflow: auto;
        padding: var(--ui-space-5);
        font-size: 13px;
        line-height: 20px;
        color: var(--ui-color-text-muted);
      }
      .footer {
        flex: none;
        display: flex;
        justify-content: flex-end;
        gap: var(--ui-space-2);
        padding: var(--ui-space-4) var(--ui-space-5);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .footer:empty {
        display: none;
      }
    `];di([n({type:Boolean,reflect:!0})],pr.prototype,"open",2);di([n()],pr.prototype,"title",2);pr=di([g("d-sheet")],pr);var da=Object.defineProperty,ca=Object.getOwnPropertyDescriptor,qi=e=>{throw TypeError(e)},Fi=(e,t,r,o)=>{for(var i=o>1?void 0:o?ca(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&da(t,r,i),i},Ui=(e,t,r)=>t.has(e)||qi("Cannot "+r),Be=(e,t,r)=>(Ui(e,t,"read from private field"),r?r.call(e):t.get(e)),Di=(e,t,r)=>t.has(e)?qi("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),pa=(e,t,r,o)=>(Ui(e,t,"write to private field"),t.set(e,r),r),ua=(e,t,r,o)=>({set _(i){pa(e,t,i)},get _(){return Be(e,t,o)}}),Qr,me;const ha={success:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.3 2.3 4.7-4.8"/></svg>',danger:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.5M12 16h.01"/></svg>',neutral:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/></svg>'};let Sr=class extends f{constructor(){super(...arguments),this.items=[],Di(this,Qr,1),Di(this,me,new Map)}push(e,t={}){const r=ua(this,Qr)._++,o=t.duration??4e3,i=[...this.items,{id:r,message:e,tone:t.tone??"neutral",duration:o}];return i.length>3&&i.splice(0,i.length-3).forEach(a=>{const s=Be(this,me).get(a.id);s&&window.clearTimeout(s),Be(this,me).delete(a.id)}),this.items=i,Be(this,me).set(r,window.setTimeout(()=>this.dismiss(r),o)),r}dismiss(e){const t=Be(this,me).get(e);t&&window.clearTimeout(t),Be(this,me).delete(e),this.renderRoot.querySelector(`[data-id="${e}"]`)?.classList.add("leaving"),window.setTimeout(()=>{this.items=this.items.filter(r=>r.id!==e)},180)}disconnectedCallback(){super.disconnectedCallback(),Be(this,me).forEach(e=>window.clearTimeout(e)),Be(this,me).clear()}render(){return l`
      ${this.items.map(e=>l`<div
          class=${`toast ${e.tone}`}
          data-id=${e.id}
          role="status"
          aria-live="polite"
        >
          <span class="icon">${ae(ha[e.tone])}</span>
          <span class="message">${e.message}</span>
          <button class="close" type="button" aria-label="Dismiss" @click=${()=>this.dismiss(e.id)}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M6 6l12 12M18 6 6 18"></path>
            </svg>
          </button>
          <span class="progress" style=${`animation-duration:${e.duration}ms`} aria-hidden="true"></span>
        </div>`)}
    `}};Qr=new WeakMap;me=new WeakMap;Sr.styles=[b,v`
      :host {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: var(--ui-z-toast);
        display: flex;
        flex-direction: column;
        gap: var(--ui-space-2);
        width: 320px;
        pointer-events: none;
      }
      .toast {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 11px 12px 12px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        color: var(--ui-color-text);
        font-size: 13px;
        line-height: 18px;
        pointer-events: auto;
        overflow: hidden;
        animation: toast-in var(--ui-duration-base) var(--ui-ease-emphasized);
      }
      @keyframes toast-in {
        from {
          opacity: 0;
          transform: translateX(12px) scale(0.98);
        }
      }
      .toast.leaving {
        animation: toast-out var(--ui-duration-fast) var(--ui-ease-standard) forwards;
      }
      @keyframes toast-out {
        to {
          opacity: 0;
          transform: translateX(12px);
        }
      }
      .icon {
        display: inline-flex;
        flex: none;
        margin-top: 0;
      }
      .success .icon {
        color: var(--ui-color-success);
      }
      .danger .icon {
        color: var(--ui-color-danger);
      }
      .neutral .icon {
        color: var(--ui-color-text-muted);
      }
      .message {
        flex: 1;
        min-width: 0;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
      }
      .progress {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        transform-origin: left;
        background: color-mix(in srgb, var(--ui-color-primary) 55%, transparent);
        animation: progress linear forwards;
      }
      .success .progress {
        background: color-mix(in srgb, var(--ui-color-success) 55%, transparent);
      }
      .danger .progress {
        background: color-mix(in srgb, var(--ui-color-danger) 55%, transparent);
      }
      .toast:hover .progress {
        animation-play-state: paused;
      }
      @keyframes progress {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
    `];Fi([x()],Sr.prototype,"items",2);Sr=Fi([g("d-toast-stack")],Sr);var va=Object.defineProperty,ga=Object.getOwnPropertyDescriptor,Ut=(e,t,r,o)=>{for(var i=o>1?void 0:o?ga(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&va(t,r,i),i};let Ie=class extends f{constructor(){super(...arguments),this.content="",this.placement="top",this.maxWidth=240,this.arrow=!1,this.disabled=!1}render(){return l`
      <slot></slot>
      ${this.content&&!this.disabled?l`<span
            class=${`bubble ${this.placement}`}
            role="tooltip"
            style=${`--tooltip-max:${this.maxWidth}px`}
          >${this.content}</span>`:d}
    `}};Ie.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
      }
      .bubble {
        position: absolute;
        z-index: var(--ui-z-tooltip);
        max-width: var(--tooltip-max, 240px);
        width: max-content;
        padding: 5px 8px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--ui-color-text) 92%, transparent);
        color: var(--ui-color-bg);
        font-size: 11px;
        line-height: 15px;
        font-weight: 400;
        text-align: center;
        box-shadow: var(--ui-shadow-2);
        pointer-events: none;
        opacity: 0;
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .bubble.top {
        left: 50%;
        bottom: calc(100% + 8px);
        transform: translate(-50%, 4px);
      }
      .bubble.bottom {
        left: 50%;
        top: calc(100% + 8px);
        transform: translate(-50%, -4px);
      }
      .bubble.left {
        right: calc(100% + 8px);
        top: 50%;
        transform: translate(4px, -50%);
      }
      .bubble.right {
        left: calc(100% + 8px);
        top: 50%;
        transform: translate(-4px, -50%);
      }
      :host(:hover) .bubble,
      :host(:focus-within) .bubble {
        opacity: 1;
        transition-delay: 120ms;
      }
      :host(:hover) .bubble.top,
      :host(:focus-within) .bubble.top {
        transform: translate(-50%, 0);
      }
      :host(:hover) .bubble.bottom,
      :host(:focus-within) .bubble.bottom {
        transform: translate(-50%, 0);
      }
      :host(:hover) .bubble.left,
      :host(:focus-within) .bubble.left {
        transform: translate(0, -50%);
      }
      :host(:hover) .bubble.right,
      :host(:focus-within) .bubble.right {
        transform: translate(0, -50%);
      }
      :host([arrow]) .bubble::after {
        content: '';
        position: absolute;
        width: 6px;
        height: 6px;
        background: color-mix(in srgb, var(--ui-color-text) 92%, transparent);
        transform: rotate(45deg);
      }
      :host([arrow]) .bubble.top::after {
        left: 50%;
        bottom: -3px;
        margin-left: -3px;
      }
      :host([arrow]) .bubble.bottom::after {
        left: 50%;
        top: -3px;
        margin-left: -3px;
      }
      :host([arrow]) .bubble.left::after {
        top: 50%;
        right: -3px;
        margin-top: -3px;
      }
      :host([arrow]) .bubble.right::after {
        top: 50%;
        left: -3px;
        margin-top: -3px;
      }
      @media (prefers-reduced-motion: reduce) {
        .bubble {
          transition-duration: 0.01ms;
        }
      }
    `];Ut([n()],Ie.prototype,"content",2);Ut([n({type:String,reflect:!0})],Ie.prototype,"placement",2);Ut([n({type:Number,attribute:"max-width"})],Ie.prototype,"maxWidth",2);Ut([n({type:Boolean,reflect:!0})],Ie.prototype,"arrow",2);Ut([n({type:Boolean,reflect:!0})],Ie.prototype,"disabled",2);Ie=Ut([g("d-tooltip")],Ie);var ba=Object.defineProperty,fa=Object.getOwnPropertyDescriptor,Hi=e=>{throw TypeError(e)},Ht=(e,t,r,o)=>{for(var i=o>1?void 0:o?fa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ba(t,r,i),i},Vi=(e,t,r)=>t.has(e)||Hi("Cannot "+r),Mi=(e,t,r)=>(Vi(e,t,"read from private field"),r?r.call(e):t.get(e)),ma=(e,t,r)=>t.has(e)?Hi("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),xa=(e,t,r,o)=>(Vi(e,t,"write to private field"),t.set(e,r),r),ir;let qe=class extends f{constructor(){super(...arguments),this.items=[],this.value="",this.variant="line",this.addable=!1,this.indicator={left:0,width:0},ma(this,ir)}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<"u"&&(xa(this,ir,new ResizeObserver(()=>this.measure())),Mi(this,ir).observe(this))}disconnectedCallback(){super.disconnectedCallback(),Mi(this,ir)?.disconnect()}updated(){this.measure()}measure(){this.variant==="line"&&requestAnimationFrame(()=>{const e=this.renderRoot.querySelector('.tab[aria-selected="true"]');if(!e)return;const t=e.offsetLeft,r=e.offsetWidth;(t!==this.indicator.left||r!==this.indicator.width)&&(this.indicator={left:t,width:r})})}choose(e){e.disabled||e.id===this.value||(this.value=e.id,this.emit("d-change",{value:e.id}))}close(e,t){t.stopPropagation();const r=new CustomEvent("d-close",{detail:{value:e.id},bubbles:!0,composed:!0,cancelable:!0});if(!this.dispatchEvent(r))return;const o=this.items.findIndex(i=>i.id===e.id);if(this.items=this.items.filter(i=>i.id!==e.id),this.value===e.id){const i=this.items[Math.min(o,this.items.length-1)];this.value=i?.id??"",this.emit("d-change",{value:this.value})}}add(){const e=new CustomEvent("d-add",{bubbles:!0,composed:!0,cancelable:!0});if(!this.dispatchEvent(e))return;const t={id:`tab-${Date.now()}`,label:"New tab",closable:!0};this.items=[...this.items,t],this.value=t.id,this.emit("d-change",{value:t.id})}onKey(e){const t=this.items.filter(a=>!a.disabled),r=t.findIndex(a=>a.id===this.value);let o=r;if(e.key==="ArrowRight")o=(r+1)%t.length;else if(e.key==="ArrowLeft")o=(r-1+t.length)%t.length;else if(e.key==="Home")o=0;else if(e.key==="End")o=t.length-1;else return;e.preventDefault();const i=t[o];i&&(this.choose(i),this.renderRoot.querySelectorAll(".tab")[o]?.focus())}render(){const e=this.variant==="editable",t=this.addable||e;return l`
      <div
        class=${`tabs ${this.variant==="line"?"":"card"}`}
        role="tablist"
        @keydown=${this.onKey}
      >
        ${this.items.map(r=>l`<div
            class="tab"
            role="tab"
            aria-selected=${r.id===this.value?"true":"false"}
            aria-disabled=${r.disabled?"true":d}
            data-disabled=${r.disabled?"":d}
            tabindex=${r.id===this.value?"0":"-1"}
            @click=${()=>this.choose(r)}
          >
            ${r.label}
            ${r.count!==void 0?l`<span class="count">${r.count}</span>`:d}
            ${(e||r.closable)&&!r.disabled?l`<button
                  type="button"
                  class="close"
                  aria-label=${`Close ${r.label}`}
                  @click=${o=>this.close(r,o)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>`:d}
          </div>`)}
        ${t?l`<button type="button" class="add" aria-label="Add tab" @click=${this.add}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>`:d}
        <span
          class="indicator"
          aria-hidden="true"
          style=${`transform:translateX(${this.indicator.left}px);width:${this.indicator.width}px`}
        ></span>
      </div>
    `}};ir=new WeakMap;qe.styles=[b,v`
      :host {
        display: block;
      }
      .tabs {
        position: relative;
        display: flex;
        align-items: center;
        gap: var(--ui-space-5);
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      .tab {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        padding: 0 1px;
        font-size: 13px;
        color: var(--ui-color-text-muted);
        white-space: nowrap;
        cursor: pointer;
        transition:
          color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .tab:hover:not([data-disabled]) {
        color: var(--ui-color-text);
      }
      .tab[aria-selected='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .tab[data-disabled] {
        opacity: 0.4;
        cursor: default;
      }
      .count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text-subtle);
        font-size: 10px;
        font-variant-numeric: tabular-nums;
      }
      .tab[aria-selected='true'] .count {
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
      }
      .indicator {
        position: absolute;
        bottom: -1px;
        left: 0;
        height: 2px;
        width: 0;
        border-radius: 2px;
        background: var(--ui-color-gradient-brand);
        transform: translateX(0);
        transition:
          transform var(--ui-duration-base) var(--ui-ease-standard),
          width var(--ui-duration-base) var(--ui-ease-standard);
      }
      .tabs.card {
        gap: 3px;
        padding: 3px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: 10px;
        background: var(--ui-color-surface-muted);
      }
      .tabs.card .tab {
        height: 30px;
        padding: 0 12px;
        border-radius: 7px;
      }
      .tabs.card .tab:hover:not([data-disabled]) {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .tabs.card .tab[aria-selected='true'] {
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-sm);
      }
      .tabs.card .tab[aria-selected='true'] .count {
        background: var(--ui-color-primary-soft);
        color: var(--ui-color-primary);
      }
      .tabs.card .indicator {
        display: none;
      }
      .close {
        display: grid;
        place-items: center;
        width: 16px;
        height: 16px;
        margin-right: -4px;
        padding: 0;
        border-radius: 4px;
        color: currentColor;
        opacity: 0.55;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .close:hover {
        opacity: 1;
        background: color-mix(in srgb, currentColor 14%, transparent);
      }
      .close:active {
        transform: scale(0.9);
      }
      .close svg {
        width: 9px;
        height: 9px;
      }
      .add {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 6px;
        color: var(--ui-color-text-subtle);
      }
      .add:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .add svg {
        width: 12px;
        height: 12px;
      }
    `];Ht([n({attribute:!1})],qe.prototype,"items",2);Ht([n()],qe.prototype,"value",2);Ht([n({type:String,reflect:!0})],qe.prototype,"variant",2);Ht([n({type:Boolean,reflect:!0})],qe.prototype,"addable",2);Ht([x()],qe.prototype,"indicator",2);qe=Ht([g("d-tabs")],qe);var ya=Object.defineProperty,wa=Object.getOwnPropertyDescriptor,Kr=(e,t,r,o)=>{for(var i=o>1?void 0:o?wa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ya(t,r,i),i};let Bt=class extends f{constructor(){super(...arguments),this.total=1,this.value=1,this.siblings=1}pages(){const e=Math.max(1,this.total),t=Math.min(Math.max(1,this.value),e);if(e<=7)return Array.from({length:e},(a,s)=>s+1);const r=Math.max(2,t-this.siblings),o=Math.min(e-1,t+this.siblings),i=[1];r>2&&i.push("gap-start");for(let a=r;a<=o;a+=1)i.push(a);return o<e-1&&i.push("gap-end"),i.push(e),i}go(e){const t=Math.min(Math.max(1,e),this.total);t!==this.value&&(this.value=t,this.emit("d-change",{page:t}))}render(){return l`
      <nav aria-label="Pagination" part="nav">
        <button type="button" aria-label="Previous page" ?disabled=${this.value<=1} @click=${()=>this.go(this.value-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
        ${this.pages().map(e=>typeof e=="number"?l`<button
                type="button"
                aria-label=${`Page ${e}`}
                aria-current=${e===this.value?"page":d}
                @click=${()=>this.go(e)}
              >
                ${e}
              </button>`:l`<span class="gap" aria-hidden="true">…</span>`)}
        <button type="button" aria-label="Next page" ?disabled=${this.value>=this.total} @click=${()=>this.go(this.value+1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="m10 6 6 6-6 6"></path>
          </svg>
        </button>
      </nav>
    `}};Bt.styles=[b,v`
      :host {
        display: inline-block;
      }
      nav {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 28px;
        height: 28px;
        padding: 0 6px;
        border-radius: var(--ui-radius-sm);
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text-muted);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button:hover:not(:disabled):not([aria-current='page']) {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      button[aria-current='page'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      button:disabled {
        opacity: 0.32;
      }
      button svg {
        width: 14px;
        height: 14px;
      }
      .gap {
        min-width: 20px;
        text-align: center;
        color: var(--ui-color-text-subtle);
        font-size: 12px;
      }
    `];Kr([n({type:Number})],Bt.prototype,"total",2);Kr([n({type:Number})],Bt.prototype,"value",2);Kr([n({type:Number})],Bt.prototype,"siblings",2);Bt=Kr([g("d-pagination")],Bt);var ka=Object.defineProperty,$a=Object.getOwnPropertyDescriptor,Nr=(e,t,r,o)=>{for(var i=o>1?void 0:o?$a(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ka(t,r,i),i};let _t=class extends f{constructor(){super(...arguments),this.tone="neutral",this.variant="soft",this.dot=!1}render(){return l`<span class=${`badge ${this.tone}`} part="badge">
      ${this.dot?l`<span class="dot" aria-hidden="true"></span>`:d}
      <slot></slot>
    </span>`}};_t.styles=[b,v`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 19px;
        padding: 0 7px;
        border-radius: 6px;
        border: 1px solid transparent;
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
        white-space: nowrap;
      }
      .dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: currentColor;
      }
      .neutral {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text-muted);
      }
      .info {
        background: var(--ui-color-info-soft);
        color: var(--ui-color-info);
      }
      .violet {
        background: var(--ui-color-accent-violet-soft);
        color: var(--ui-color-accent-violet);
      }
      .mint {
        background: var(--ui-color-accent-mint-soft);
        color: var(--ui-color-accent-mint);
      }
      .sky {
        background: var(--ui-color-accent-sky-soft);
        color: var(--ui-color-accent-sky);
      }
      .lemon {
        background: var(--ui-color-accent-lemon-soft);
        color: var(--ui-color-accent-lemon);
      }
      .pink {
        background: var(--ui-color-accent-pink-soft);
        color: var(--ui-color-accent-pink);
      }
      .success {
        background: color-mix(in srgb, var(--ui-color-success) 12%, transparent);
        color: var(--ui-color-success);
      }
      .warning {
        background: color-mix(in srgb, var(--ui-color-warning) 14%, transparent);
        color: var(--ui-color-warning);
      }
      .danger {
        background: color-mix(in srgb, var(--ui-color-danger) 11%, transparent);
        color: var(--ui-color-danger);
      }
      :host([variant='solid']) .neutral {
        background: var(--ui-color-neutral);
        color: var(--ui-color-neutral-on);
      }
      :host([variant='solid']) .info {
        background: var(--ui-color-info);
        color: var(--ui-color-info-on);
      }
      :host([variant='solid']) .violet {
        background: var(--ui-color-accent-violet);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .mint {
        background: var(--ui-color-accent-mint);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .sky {
        background: var(--ui-color-accent-sky);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .lemon {
        background: var(--ui-color-accent-lemon);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .pink {
        background: var(--ui-color-accent-pink);
        color: var(--ui-color-text-inverse);
      }
      :host([variant='solid']) .success {
        background: var(--ui-color-success);
        color: var(--ui-color-success-on);
      }
      :host([variant='solid']) .warning {
        background: var(--ui-color-warning);
        color: var(--ui-color-warning-on);
      }
      :host([variant='solid']) .danger {
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
      }
      :host([variant='outline']) .badge {
        background: transparent;
        border-color: var(--ui-color-border);
        color: var(--ui-color-text-muted);
      }
    `];Nr([n()],_t.prototype,"tone",2);Nr([n({reflect:!0})],_t.prototype,"variant",2);Nr([n({type:Boolean})],_t.prototype,"dot",2);_t=Nr([g("d-badge")],_t);var za=Object.defineProperty,Da=Object.getOwnPropertyDescriptor,Vt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Da(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&za(t,r,i),i};const Ma={indigo:"var(--ui-palette-indigo-500)",teal:"var(--ui-palette-teal-500)",violet:"var(--ui-palette-violet-500)",orange:"var(--ui-palette-orange-500)",pink:"var(--ui-palette-pink-500)"},Ci=["indigo","teal","violet","orange","pink"];let Fe=class extends f{constructor(){super(...arguments),this.name="",this.src="",this.size=32,this.status="",this.shape="circle"}initials(){const e=this.name.trim().split(/\s+/).filter(Boolean);return e.length?e.length===1?[...e[0]].slice(0,2).join("").toUpperCase():`${[...e[0]][0]}${[...e[e.length-1]][0]}`.toUpperCase():"?"}tint(){const e=[...this.name].reduce((r,o)=>r+(o.codePointAt(0)??0),0),t=Ci[e%Ci.length];return Ma[t]}render(){const e=this.tint();return l`
      <span
        class="avatar"
        role="img"
        aria-label=${this.name||"Avatar"}
        style=${`--avatar-size:${this.size}px;--avatar-bg:color-mix(in srgb, ${e} 15%, transparent);--avatar-fg:${e}`}
      >
        ${this.src?l`<img src=${this.src} alt="" />`:this.initials()}
        ${this.status?l`<span class=${`status ${this.status==="online"?"":this.status}`} aria-hidden="true"></span>`:""}
      </span>
    `}};Fe.styles=[b,v`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .avatar {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--avatar-size, 32px);
        height: var(--avatar-size, 32px);
        border-radius: 50%;
        background: var(--avatar-bg, var(--ui-color-surface-muted));
        color: var(--avatar-fg, var(--ui-color-text-muted));
        font-size: calc(var(--avatar-size, 32px) * 0.36);
        font-weight: 600;
        letter-spacing: 0.01em;
        overflow: visible;
        flex: none;
        user-select: none;
      }
      img {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
        display: block;
      }
      :host([shape='square']) .avatar {
        border-radius: 8px;
      }
      .status {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 2px solid var(--ui-color-surface);
        background: var(--ui-color-success);
      }
      .status.away {
        background: var(--ui-color-warning);
      }
      .status.busy {
        background: var(--ui-color-danger);
      }
      .status.offline {
        background: var(--ui-color-text-subtle);
      }
    `];Vt([n()],Fe.prototype,"name",2);Vt([n()],Fe.prototype,"src",2);Vt([n({type:Number})],Fe.prototype,"size",2);Vt([n()],Fe.prototype,"status",2);Vt([n({reflect:!0})],Fe.prototype,"shape",2);Fe=Vt([g("d-avatar")],Fe);var Ca=Object.defineProperty,ja=Object.getOwnPropertyDescriptor,fr=(e,t,r,o)=>{for(var i=o>1?void 0:o?ja(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ca(t,r,i),i};let vt=class extends f{constructor(){super(...arguments),this.items=[],this.current=0,this.orientation="horizontal",this.clickable=!1}select(e,t){!this.clickable||t.disabled||e===this.current||(this.current=e,this.emit("d-change",{index:e,id:t.id}))}onKey(e,t){const r=e.key==="ArrowRight"||e.key==="ArrowDown",o=e.key==="ArrowLeft"||e.key==="ArrowUp";if(!r&&!o&&e.key!=="Home"&&e.key!=="End")return;e.preventDefault();let i=t;e.key==="Home"?i=0:e.key==="End"?i=this.items.length-1:i=(t+(r?1:-1)+this.items.length)%this.items.length,this.renderRoot.querySelectorAll(".button")[i]?.focus();const a=this.items[i];this.clickable&&a&&!a.disabled&&this.select(i,a)}render(){return l`
      <ol part="list">
        ${this.items.map((e,t)=>{const r=t<this.current?"done":t===this.current?"current":"upcoming";return l`<li data-state=${r} data-disabled=${e.disabled?"true":"false"}>
            <span class="line" aria-hidden="true"></span>
            <button
              class="button"
              type="button"
              ?disabled=${!this.clickable||e.disabled}
              aria-current=${t===this.current?"step":d}
              @click=${()=>this.select(t,e)}
              @keydown=${o=>this.onKey(o,t)}
            >
              <span class="dot" aria-hidden="true">
                ${r==="done"?l`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>`:t+1}
              </span>
              <span class="body">
                <span class="label">${e.label}</span>
                ${e.description?l`<span class="description">${e.description}</span>`:d}
              </span>
            </button>
            ${t<this.items.length-1?l`<span class="connector" aria-hidden="true"></span>`:d}
          </li>`})}
      </ol>
    `}};vt.styles=[b,v`
      :host {
        display: block;
      }
      ol {
        display: flex;
        align-items: flex-start;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      :host([orientation='vertical']) ol {
        flex-direction: column;
        gap: 0;
      }
      li {
        display: flex;
        flex: 1;
        min-width: 0;
        gap: 10px;
        position: relative;
      }
      :host([orientation='vertical']) li {
        flex: none;
        width: 100%;
        min-height: 68px;
      }
      .button {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        width: 100%;
        min-width: 0;
        padding: 2px 4px;
        border-radius: var(--ui-radius-sm);
        text-align: left;
        color: var(--ui-color-text-muted);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .button:disabled {
        cursor: default;
      }
      .dot {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        flex: none;
        border-radius: 50%;
        border: 1px solid var(--ui-color-border-strong);
        background: var(--ui-color-surface);
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text-muted);
        transition:
          background-color var(--ui-duration-hover) var(--ui-ease-standard),
          border-color var(--ui-duration-hover) var(--ui-ease-standard),
          color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .line {
        position: absolute;
        left: 12px;
        top: 26px;
        bottom: 8px;
        width: 1px;
        background: var(--ui-color-border);
        display: none;
      }
      :host([orientation='vertical']) .line {
        display: block;
      }
      li:last-child .line {
        display: none;
      }
      .connector {
        flex: 1;
        height: 1px;
        margin: 12px 8px 0;
        background: var(--ui-color-border);
        min-width: 16px;
      }
      :host([orientation='vertical']) .connector {
        display: none;
      }
      li[data-state='done'] .dot {
        background: var(--ui-color-primary);
        border-color: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      li[data-state='current'] .dot {
        border-color: var(--ui-color-primary);
        color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      li[data-state='current'] .button {
        color: var(--ui-color-text);
      }
      li[data-state='done'] .button {
        color: var(--ui-color-text);
      }
      li[data-disabled='true'] .dot,
      li[data-disabled='true'] .label {
        opacity: 0.45;
      }
      .body {
        min-width: 0;
        padding-top: 1px;
      }
      .label {
        display: block;
        font-size: 13px;
        line-height: 18px;
        font-weight: 500;
        color: inherit;
      }
      .description {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-subtle);
      }
      svg {
        width: 13px;
        height: 13px;
      }
    `];fr([n({attribute:!1})],vt.prototype,"items",2);fr([n({type:Number})],vt.prototype,"current",2);fr([n({reflect:!0})],vt.prototype,"orientation",2);fr([n({type:Boolean,reflect:!0})],vt.prototype,"clickable",2);vt=fr([g("d-steps")],vt);var Pa=Object.defineProperty,Aa=Object.getOwnPropertyDescriptor,Ir=(e,t,r,o)=>{for(var i=o>1?void 0:o?Aa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Pa(t,r,i),i};let Rt=class extends f{constructor(){super(...arguments),this.items=[],this.maxItems=0,this.expanded=!1}renderLink(e,t){const r=l`
      ${e.icon?l`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e.icon}"></path></svg>`:""}
      <span>${e.label}</span>
    `;return t?l`<span class="current" aria-current="page">${r}</span>`:l`<a href=${e.href??"#"} @click=${o=>{e.href||o.preventDefault(),this.emit("d-navigate",{id:e.id,label:e.label})}}>${r}</a>`}separator(){return l`<span class="sep" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m9 5 7 7-7 7"></path></svg>
    </span>`}navigate(e){this.expanded=!1,this.emit("d-navigate",{id:e.id,label:e.label})}render(){const e=this.maxItems>=3&&this.items.length>this.maxItems,t=e?this.items.slice(0,1):this.items,r=e?this.items.slice(1,this.items.length-(this.maxItems-2)):[],o=e?this.items.slice(this.items.length-(this.maxItems-2)):[];return l`
      <nav aria-label="Breadcrumb">
        <ol>
          ${t.map((i,a)=>{const s=!e&&a===this.items.length-1;return l`<li>
              ${this.renderLink(i,s)}
              ${s?"":this.separator()}
            </li>`})}
          ${e?l`<li class="collapse">
                <button
                  type="button"
                  class="ellipsis"
                  aria-label="Show hidden breadcrumbs"
                  aria-expanded=${this.expanded?"true":"false"}
                  @click=${()=>this.expanded=!this.expanded}
                >
                  …
                </button>
                ${this.separator()}
                ${this.expanded?l`<div class="menu" role="menu">
                      ${r.map(i=>l`<button type="button" role="menuitem" @click=${()=>this.navigate(i)}>
                          ${i.label}
                        </button>`)}
                    </div>`:d}
              </li>`:d}
          ${o.map((i,a)=>{const s=a===o.length-1;return l`<li>
              ${this.renderLink(i,s)}
              ${s?"":this.separator()}
            </li>`})}
        </ol>
      </nav>
    `}};Rt.styles=[b,v`
      :host {
        display: block;
      }
      ol {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 13px;
        line-height: 20px;
      }
      li {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-width: 0;
      }
      a,
      .current {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 220px;
        padding: 3px 6px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition:
          color var(--ui-duration-hover) var(--ui-ease-standard),
          background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      a:hover {
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .current {
        color: var(--ui-color-text);
        font-weight: 500;
        max-width: 280px;
      }
      .sep {
        display: inline-flex;
        color: var(--ui-color-text-subtle);
        opacity: 0.7;
      }
      svg {
        flex: none;
      }
      :host {
        position: relative;
      }
      .ellipsis {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 22px;
        padding: 0 5px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-muted);
        font-size: 13px;
        line-height: 1;
      }
      .ellipsis:hover,
      .ellipsis[aria-expanded='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      .collapse {
        position: relative;
      }
      .menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: var(--ui-z-dropdown);
        min-width: 150px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-overlay);
      }
      .menu button {
        display: block;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        color: var(--ui-color-text);
        font-size: 12px;
        text-align: left;
      }
      .menu button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
    `];Ir([n({attribute:!1})],Rt.prototype,"items",2);Ir([n({type:Number,attribute:"max-items"})],Rt.prototype,"maxItems",2);Ir([x()],Rt.prototype,"expanded",2);Rt=Ir([g("d-breadcrumbs")],Rt);var Sa=Object.defineProperty,Oa=Object.getOwnPropertyDescriptor,ve=(e,t,r,o)=>{for(var i=o>1?void 0:o?Oa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Sa(t,r,i),i};let I=class extends f{constructor(){super(...arguments),this.value=40,this.min=0,this.max=100,this.step=1,this.disabled=!1,this.label="",this.showValue=!1,this.unit="",this.ticks=!1}percent(){return this.max===this.min?0:(this.value-this.min)/(this.max-this.min)*100}applyValue(e){this.value=Number(e),this.emit("d-input",{value:this.value}),this.emit("d-change",{value:this.value})}render(){return l`
      <div part="slider" style=${`--d-slider-pct:${this.percent()}%`}>
        ${this.label||this.showValue?l`<div class="head">
              <span>${this.label}</span>
              ${this.showValue?l`<span class="value">${this.value}${this.unit}</span>`:""}
            </div>`:""}
        <div class="wrap">
          <input
            type="range"
            min=${this.min}
            max=${this.max}
            step=${this.step}
            .value=${String(this.value)}
            ?disabled=${this.disabled}
            aria-label=${this.label||"Slider"}
            aria-valuetext=${`${this.value}${this.unit}`}
            @input=${e=>this.applyValue(e.target.value)}
          />
        </div>
        ${this.ticks?l`<div class="ticks"><span>${this.min}</span><span>${Math.round((this.min+this.max)/2)}</span><span>${this.max}</span></div>`:""}
      </div>
    `}};I.styles=[b,v`
      :host {
        display: block;
        --d-slider-pct: 0%;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 6px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .value {
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .wrap {
        position: relative;
        display: flex;
        align-items: center;
        height: 32px;
      }
      input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 32px;
        margin: 0;
        background: transparent;
        cursor: pointer;
      }
      input:disabled {
        cursor: default;
        opacity: 0.45;
      }
      input::-webkit-slider-runnable-track {
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: linear-gradient(
          to right,
          var(--ui-color-primary) 0%,
          var(--ui-color-primary) var(--d-slider-pct),
          color-mix(in srgb, var(--ui-color-text) 9%, transparent) var(--d-slider-pct),
          color-mix(in srgb, var(--ui-color-text) 9%, transparent) 100%
        );
      }
      input::-moz-range-track {
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 9%, transparent);
      }
      input::-moz-range-progress {
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-primary);
      }
      input::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        margin-top: -6px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 1px solid var(--ui-color-border-strong);
        box-shadow: var(--ui-shadow-1);
        transition:
          transform var(--ui-duration-hover) var(--ui-ease-standard),
          box-shadow var(--ui-duration-hover) var(--ui-ease-standard);
      }
      input::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 1px solid var(--ui-color-border-strong);
        box-shadow: var(--ui-shadow-1);
      }
      input:hover::-webkit-slider-thumb {
        transform: scale(1.08);
      }
      input:active::-webkit-slider-thumb {
        transform: scale(0.96);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input:focus-visible::-webkit-slider-thumb {
        box-shadow:
          0 0 0 2px var(--ui-color-primary),
          0 0 0 5px var(--ui-color-focus-ring);
      }
      .ticks {
        display: flex;
        justify-content: space-between;
        margin-top: -2px;
        font-size: 10px;
        line-height: 14px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
    `];ve([n({type:Number})],I.prototype,"value",2);ve([n({type:Number})],I.prototype,"min",2);ve([n({type:Number})],I.prototype,"max",2);ve([n({type:Number})],I.prototype,"step",2);ve([n({type:Boolean,reflect:!0})],I.prototype,"disabled",2);ve([n()],I.prototype,"label",2);ve([n({type:Boolean,reflect:!0,attribute:"show-value"})],I.prototype,"showValue",2);ve([n()],I.prototype,"unit",2);ve([n({type:Boolean,reflect:!0})],I.prototype,"ticks",2);I=ve([g("d-slider")],I);var Ea=Object.defineProperty,La=Object.getOwnPropertyDescriptor,F=(e,t,r,o)=>{for(var i=o>1?void 0:o?La(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ea(t,r,i),i};const rr=e=>{const t=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${r}-${o}`},Yr=e=>{const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);return t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):null},Ba=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();let O=class extends f{constructor(){super(...arguments),this.open=!1,this.value="",this.label="",this.placeholder="Select date",this.min="",this.max="",this.disabled=!1,this.locale="en-US",this.events=[],this.view=new Date,this.focusIso="",this.onDocPointer=e=>{this.open&&!e.composedPath().includes(this)&&this.close()},this.onDocKey=e=>{this.open&&e.key==="Escape"&&(e.preventDefault(),this.close(!0))}}updated(e){if(e.has("open"))if(this.open){const t=Yr(this.value)??new Date;this.view=new Date(t.getFullYear(),t.getMonth(),1),this.focusIso=rr(t),document.addEventListener("pointerdown",this.onDocPointer,!0),document.addEventListener("keydown",this.onDocKey),requestAnimationFrame(()=>this.focusDate(this.focusIso))}else document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("keydown",this.onDocKey)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("keydown",this.onDocKey)}close(e=!1){this.open&&(this.open=!1,this.emit("d-open-change",{open:!1}),e&&this.renderRoot.querySelector(".trigger")?.focus())}focusDate(e){this.renderRoot.querySelector(`[data-date="${e}"]`)?.focus()}choose(e){const t=rr(e);this.isDisabled(e)||(this.value=t,this.emit("d-change",{value:t,date:e}),this.close(!0))}isDisabled(e){const t=rr(e);return!!(this.min&&t<this.min||this.max&&t>this.max)}shiftMonth(e){this.view=new Date(this.view.getFullYear(),this.view.getMonth()+e,1)}onGridKey(e){const t=Yr(this.focusIso)??new Date;let r=t;if(e.key==="ArrowLeft")r=new Date(t.getFullYear(),t.getMonth(),t.getDate()-1);else if(e.key==="ArrowRight")r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);else if(e.key==="ArrowUp")r=new Date(t.getFullYear(),t.getMonth(),t.getDate()-7);else if(e.key==="ArrowDown")r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+7);else if(e.key==="Home")r=new Date(t.getFullYear(),t.getMonth(),t.getDate()-t.getDay());else if(e.key==="End")r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+(6-t.getDay()));else if(e.key==="PageUp"||e.key==="PageDown"){const o=e.key==="PageUp"?-1:1;r=new Date(t.getFullYear(),t.getMonth()+o,t.getDate()),this.shiftMonth(o)}else if(e.key==="Enter"||e.key===" "){e.preventDefault(),this.choose(t);return}else return;e.preventDefault(),this.focusIso=rr(r),(r.getMonth()!==this.view.getMonth()||r.getFullYear()!==this.view.getFullYear())&&(this.view=new Date(r.getFullYear(),r.getMonth(),1)),requestAnimationFrame(()=>this.focusDate(this.focusIso))}cells(){const e=new Date(this.view.getFullYear(),this.view.getMonth(),1),t=new Date(e.getFullYear(),e.getMonth(),1-e.getDay());return Array.from({length:42}).map((r,o)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+o))}eventsFor(e){return this.events.filter(t=>t.date===e).slice(0,3)}display(){const e=Yr(this.value);return e?new Intl.DateTimeFormat(this.locale,{year:"numeric",month:"short",day:"numeric"}).format(e):""}render(){const e=new Date,t=this.cells(),r=Array.from({length:7}).map((i,a)=>new Intl.DateTimeFormat(this.locale,{weekday:"narrow"}).format(new Date(2024,0,7+a))),o=new Intl.DateTimeFormat(this.locale,{month:"long",year:"numeric"}).format(this.view);return l`
      <button
        class="trigger"
        type="button"
        ?disabled=${this.disabled}
        aria-haspopup="dialog"
        aria-expanded=${this.open?"true":"false"}
        aria-label=${this.label||"Choose date"}
        @click=${()=>{this.disabled||(this.open=!this.open,this.emit("d-open-change",{open:this.open}))}}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="2.5"></rect>
          <path d="M8 3.5V7M16 3.5V7M3.5 10h17"></path>
        </svg>
        <span class="value ${this.value?"":"placeholder"}">${this.value?this.display():this.placeholder}</span>
      </button>
      <div class="popover" part="panel" role="dialog" aria-label=${this.label||"Calendar"}>
        <div class="head">
          <span class="month">${o}</span>
          <span class="nav">
            <button type="button" aria-label="Previous month" @click=${()=>this.shiftMonth(-1)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m14.5 6-6 6 6 6"></path></svg>
            </button>
            <button type="button" aria-label="Next month" @click=${()=>this.shiftMonth(1)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m9.5 6 6 6-6 6"></path></svg>
            </button>
          </span>
        </div>
        <div class="weekdays" aria-hidden="true">
          ${r.map(i=>l`<span>${i}</span>`)}
        </div>
        <div class="grid" role="grid" @keydown=${this.onGridKey}>
          ${t.map(i=>{const a=rr(i),s=i.getMonth()!==this.view.getMonth();return l`<button
              class="day"
              type="button"
              role="gridcell"
              data-date=${a}
              data-outside=${s?"true":"false"}
              data-today=${Ba(i,e)?"true":"false"}
              aria-selected=${a===this.value?"true":"false"}
              tabindex=${a===this.focusIso?0:-1}
              ?disabled=${this.isDisabled(i)}
              @click=${()=>this.choose(i)}
            >
              ${i.getDate()}
              ${this.eventsFor(a).length?l`<span class="event-dots" aria-hidden="true">
                    ${this.eventsFor(a).map(p=>l`<span class=${`event-dot tone-${p.tone??"indigo"}`}></span>`)}
                  </span>`:""}
            </button>`})}
        </div>
        <div class="foot">
          <button type="button" @click=${()=>this.choose(new Date)}>${this.locale.startsWith("zh")?"今天":"Today"}</button>
          <button type="button" @click=${()=>this.close(!0)}>${this.locale.startsWith("zh")?"关闭":"Close"}</button>
        </div>
      </div>
    `}};O.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
        vertical-align: middle;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 200px;
        height: var(--ui-layout-desktop-control);
        padding: 0 11px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-hover) var(--ui-ease-standard),
          background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .trigger:hover:not(:disabled) {
        border-color: var(--ui-color-border-strong);
      }
      .trigger:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .trigger .value {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .trigger .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .trigger svg {
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .popover {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: var(--ui-z-popover);
        width: 272px;
        padding: 12px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-overlay);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        opacity: 0;
        visibility: hidden;
        transform: scale(0.98);
        transform-origin: top left;
        transition:
          opacity var(--ui-duration-popover) var(--ui-ease-standard),
          transform var(--ui-duration-popover) var(--ui-ease-standard),
          visibility 0s linear var(--ui-duration-popover);
      }
      :host([open]) .popover {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
        transition-delay: 0s;
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .month {
        font-size: 13px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .nav {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .nav button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 6px;
        color: var(--ui-color-text-muted);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .nav button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 1px;
      }
      .weekdays span {
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: 500;
        color: var(--ui-color-text-subtle);
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .day {
        position: relative;
        height: 32px;
        padding-bottom: 3px;
        border-radius: 7px;
        font-size: 12px;
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
        transition:
          background-color var(--ui-duration-hover) var(--ui-ease-standard),
          color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .event-dots {
        position: absolute;
        left: 50%;
        bottom: 2px;
        display: inline-flex;
        gap: 2px;
        transform: translateX(-50%);
        pointer-events: none;
      }
      .event-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--ui-color-accent-indigo);
      }
      .event-dot.tone-violet {
        background: var(--ui-color-accent-violet);
      }
      .event-dot.tone-sky {
        background: var(--ui-color-accent-sky);
      }
      .event-dot.tone-mint {
        background: var(--ui-color-accent-mint);
      }
      .event-dot.tone-orange {
        background: var(--ui-color-accent-orange);
      }
      .event-dot.tone-lemon {
        background: var(--ui-color-accent-lemon);
      }
      .event-dot.tone-pink {
        background: var(--ui-color-accent-pink);
      }
      .day[aria-selected='true'] .event-dot {
        background: var(--ui-color-primary-on);
      }
      .day:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .day[data-outside='true'] {
        color: var(--ui-color-text-subtle);
        opacity: 0.6;
      }
      .day[data-today='true']::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 3px;
        width: 3px;
        height: 3px;
        margin-left: -1.5px;
        border-radius: 50%;
        background: var(--ui-color-primary);
      }
      .day[aria-selected='true'] {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      .day[aria-selected='true']::after {
        background: var(--ui-color-primary-on);
      }
      .day:disabled {
        opacity: 0.3;
        cursor: default;
      }
      .foot {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .foot button {
        height: 26px;
        padding: 0 9px;
        border-radius: 6px;
        font-size: 12px;
        color: var(--ui-color-text-muted);
      }
      .foot button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
    `];F([n({type:Boolean,reflect:!0})],O.prototype,"open",2);F([n()],O.prototype,"value",2);F([n()],O.prototype,"label",2);F([n()],O.prototype,"placeholder",2);F([n()],O.prototype,"min",2);F([n()],O.prototype,"max",2);F([n({type:Boolean,reflect:!0})],O.prototype,"disabled",2);F([n()],O.prototype,"locale",2);F([n({attribute:!1})],O.prototype,"events",2);F([x()],O.prototype,"view",2);F([x()],O.prototype,"focusIso",2);O=F([g("d-date-picker")],O);var _a=Object.defineProperty,Ra=Object.getOwnPropertyDescriptor,Yi=e=>{throw TypeError(e)},ee=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ra(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&_a(t,r,i),i},Wi=(e,t,r)=>t.has(e)||Yi("Cannot "+r),S=(e,t,r)=>(Wi(e,t,"read from private field"),r?r.call(e):t.get(e)),Mr=(e,t,r)=>t.has(e)?Yi("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),Xi=(e,t,r,o)=>(Wi(e,t,"write to private field"),t.set(e,r),r),Ta=(e,t,r,o)=>({set _(i){Xi(e,t,i)},get _(){return S(e,t,o)}}),or,_e,lt,Zr;const ji=e=>e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`;let R=class extends f{constructor(){super(...arguments),this.multiple=!0,this.accept="",this.maxSize=0,this.disabled=!1,this.label="Drag files here, or click to browse",this.hint="PNG, JPG or PDF up to 10 MB",this.autoUpload=!0,this.variant="list",this.files=[],this.dragging=!1,Mr(this,or,null),Mr(this,_e,new Map),Mr(this,lt,new Map),Mr(this,Zr,1)}disconnectedCallback(){super.disconnectedCallback(),S(this,_e).forEach(e=>window.clearInterval(e)),S(this,_e).clear(),S(this,lt).forEach(e=>URL.revokeObjectURL(e)),S(this,lt).clear()}pick(){this.disabled||(S(this,or)??Xi(this,or,this.renderRoot.querySelector("input")),S(this,or)?.click())}add(e){if(this.disabled)return;const t=Array.from(e),r=(this.multiple?t:t.slice(0,1)).map(o=>{const i=`file-${Ta(this,Zr)._++}`,a=this.maxSize>0&&o.size>this.maxSize;let s;o.type.startsWith("image/")&&(s=URL.createObjectURL(o),S(this,lt).set(i,s));const p={id:i,name:o.name,size:o.size,progress:a?0:4,status:a?"error":"uploading",error:a?`Larger than ${ji(this.maxSize)}`:void 0,preview:s,type:o.type};return!a&&this.autoUpload&&this.simulate(i),p});this.files=this.multiple?[...this.files,...r]:r,this.emitFiles()}simulate(e){const t=window.setInterval(()=>{const r=this.files.find(i=>i.id===e);if(!r){window.clearInterval(t);return}const o=Math.min(100,r.progress+9+Math.random()*12);this.files=this.files.map(i=>i.id===e?{...i,progress:o,status:o>=100?"done":"uploading"}:i),o>=100&&(window.clearInterval(t),S(this,_e).delete(e),this.emitFiles())},140);S(this,_e).set(e,t)}emitFiles(){this.emit("d-files",{files:this.files.map(({id:e,name:t,size:r,progress:o,status:i})=>({id:e,name:t,size:r,progress:o,status:i}))})}removeFile(e){const t=S(this,_e).get(e);t&&window.clearInterval(t),S(this,_e).delete(e);const r=S(this,lt).get(e);r&&URL.revokeObjectURL(r),S(this,lt).delete(e),this.files=this.files.filter(o=>o.id!==e),this.emitFiles()}onDrop(e){e.preventDefault(),this.dragging=!1,e.dataTransfer?.files?.length&&this.add(e.dataTransfer.files)}render(){return l`
      <div class=${this.variant==="picture"?"picture-root":""}>
        <button
          class=${`zone ${this.dragging?"dragging":""} ${this.variant==="picture"?"picture":""}`}
          type="button"
          ?disabled=${this.disabled}
          aria-label=${this.label}
          @click=${this.pick}
          @dragenter=${e=>{e.preventDefault(),this.dragging=!0}}
          @dragover=${e=>{e.preventDefault(),this.dragging=!0}}
          @dragleave=${()=>this.dragging=!1}
          @drop=${this.onDrop}
        >
          <span class="icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 16V4M7.5 8.5 12 4l4.5 4.5"></path>
              <path d="M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"></path>
            </svg>
          </span>
          <span class="title">${this.label}</span>
          <span class="hint">${this.hint}</span>
        </button>
        <input
          type="file"
          ?multiple=${this.multiple}
          accept=${this.accept||d}
          @change=${e=>{const t=e.target;t.files?.length&&this.add(t.files),t.value=""}}
        />
        ${this.files.length?l`<div class=${`files ${this.variant==="picture"?"picture":""}`} part="files">
              ${this.files.map(e=>this.variant==="picture"?l`<div class=${`file picture ${e.status}`} data-file=${e.id}>
                        ${e.preview?l`<img class="thumb" src=${e.preview} alt=${e.name} />`:l`<span class="file-icon" aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"></path><path d="M13 3.5V8h4"></path></svg>
                            </span>`}
                        <span class="file-body">
                          <span class="name">${e.name}</span>
                        </span>
                        ${e.status==="error"?l`<span class="error-text">${e.error}</span>`:e.status==="uploading"?l`<span class="track"><span style=${`width:${Math.round(e.progress)}%`}></span></span>`:d}
                        <button class="remove" type="button" aria-label=${`Remove ${e.name}`} @click=${()=>this.removeFile(e.id)}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
                        </button>
                      </div>`:l`<div class=${`file ${e.status}`} data-file=${e.id}>
                        <span class="file-icon" aria-hidden="true">
                          ${e.status==="done"?l`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path></svg>`:e.status==="error"?l`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 8v4.5M12 16h.01"></path></svg>`:l`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"></path><path d="M13 3.5V8h4"></path></svg>`}
                        </span>
                        <span class="file-body">
                          <span class="file-head">
                            <span class="name">${e.name}</span>
                            <span class="size">${ji(e.size)}</span>
                          </span>
                          ${e.status==="error"?l`<span class="error-text">${e.error}</span>`:e.status==="uploading"?l`<span class="track"><span style=${`width:${Math.round(e.progress)}%`}></span></span>`:""}
                        </span>
                        <button class="remove" type="button" aria-label=${`Remove ${e.name}`} @click=${()=>this.removeFile(e.id)}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
                        </button>
                      </div>`)}
            </div>`:d}
      </div>
    `}};or=new WeakMap;_e=new WeakMap;lt=new WeakMap;Zr=new WeakMap;R.styles=[b,v`
      :host {
        display: block;
      }
      .zone {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        min-height: 140px;
        padding: var(--ui-space-5);
        border: 1px dashed var(--ui-color-border-strong);
        border-radius: var(--ui-radius-lg);
        background: color-mix(in srgb, var(--ui-color-text) 1.5%, var(--ui-color-surface));
        color: var(--ui-color-text-muted);
        text-align: center;
        transition:
          border-color var(--ui-duration-hover) var(--ui-ease-standard),
          background-color var(--ui-duration-hover) var(--ui-ease-standard),
          transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .zone:hover:not(:disabled),
      .zone.dragging {
        border-color: var(--ui-color-primary-border);
        background: color-mix(in srgb, var(--ui-color-primary) 4%, var(--ui-color-surface));
      }
      .zone.dragging {
        transform: scale(0.995);
      }
      .zone:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 500;
        color: var(--ui-color-text);
      }
      .title em {
        font-style: normal;
        color: var(--ui-color-primary);
      }
      .hint {
        font-size: 11px;
        line-height: 16px;
        color: var(--ui-color-text-subtle);
      }
      .files {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: var(--ui-space-3);
      }
      .file {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface);
        animation: file-in var(--ui-duration-popover) var(--ui-ease-standard);
      }
      @keyframes file-in {
        from {
          opacity: 0;
          transform: translateY(-3px);
        }
      }
      .file-icon {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .file.done .file-icon {
        color: var(--ui-color-success);
      }
      .file.error .file-icon {
        color: var(--ui-color-danger);
      }
      .file-body {
        flex: 1;
        min-width: 0;
      }
      .file-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      .name {
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .size {
        flex: none;
        font-size: 10px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .error-text {
        font-size: 11px;
        line-height: 16px;
        color: var(--ui-color-danger);
        margin-top: 1px;
      }
      .track {
        height: 3px;
        margin-top: 5px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 8%, transparent);
        overflow: hidden;
      }
      .track span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--ui-color-primary);
        transition: width var(--ui-duration-fast) linear;
      }
      .file.done .track {
        display: none;
      }
      .remove {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 6px;
        color: var(--ui-color-text-subtle);
      }
      .remove:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      input {
        display: none;
      }
      .picture-root {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 8px;
      }
      .zone.picture {
        width: 88px;
        height: 88px;
        min-height: 0;
        padding: 0;
        gap: 4px;
      }
      .zone.picture .icon {
        width: 28px;
        height: 28px;
        border: 0;
        background: transparent;
      }
      .zone.picture .icon svg {
        width: 16px;
        height: 16px;
      }
      .zone.picture .title {
        font-size: 11px;
        line-height: 14px;
        font-weight: 400;
        color: var(--ui-color-text-muted);
      }
      .zone.picture .hint {
        display: none;
      }
      .files.picture {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 0;
      }
      .file.picture {
        position: relative;
        display: block;
        width: 88px;
        height: 88px;
        padding: 0;
        overflow: hidden;
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-muted);
      }
      .file.picture img.thumb {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .file.picture .file-icon {
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        color: var(--ui-color-text-subtle);
      }
      .file.picture .file-icon svg {
        width: 22px;
        height: 22px;
      }
      .file.picture .file-body {
        position: absolute;
        inset: auto 0 0;
        padding: 14px 6px 5px;
        background: linear-gradient(to top, color-mix(in srgb, var(--ui-color-text) 62%, transparent), transparent);
      }
      .file.picture .name {
        color: var(--ui-color-text-inverse);
        font-size: 10px;
        line-height: 13px;
        text-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
      }
      .file.picture .size {
        display: none;
      }
      .file.picture .track {
        position: absolute;
        left: 4px;
        right: 4px;
        bottom: 2px;
        margin: 0;
        background: color-mix(in srgb, var(--ui-color-text-inverse) 30%, transparent);
      }
      .file.picture .remove {
        position: absolute;
        top: 4px;
        right: 4px;
        background: color-mix(in srgb, var(--ui-color-text) 55%, transparent);
        color: var(--ui-color-text-inverse);
        opacity: 0;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .file.picture:hover .remove,
      .file.picture .remove:focus-visible {
        opacity: 1;
      }
      .file.picture.error {
        box-shadow: inset 0 0 0 1px var(--ui-color-danger);
      }
      .file.picture .error-text {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 6px;
        margin: 0;
        background: var(--ui-color-danger-soft);
        font-size: 10px;
        line-height: 13px;
        text-align: center;
      }
    `];ee([n({type:Boolean,reflect:!0})],R.prototype,"multiple",2);ee([n()],R.prototype,"accept",2);ee([n({type:Number,attribute:"max-size"})],R.prototype,"maxSize",2);ee([n({type:Boolean,reflect:!0})],R.prototype,"disabled",2);ee([n()],R.prototype,"label",2);ee([n()],R.prototype,"hint",2);ee([n({type:Boolean,reflect:!0,attribute:"auto-upload"})],R.prototype,"autoUpload",2);ee([n({type:String,reflect:!0})],R.prototype,"variant",2);ee([n({attribute:!1})],R.prototype,"files",2);ee([x()],R.prototype,"dragging",2);R=ee([g("d-upload")],R);var Ka=Object.defineProperty,Na=Object.getOwnPropertyDescriptor,je=(e,t,r,o)=>{for(var i=o>1?void 0:o?Na(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ka(t,r,i),i};const Ia="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.2-4.1 5.8-.8z";let X=class extends f{constructor(){super(...arguments),this.value=0,this.max=5,this.readonly=!1,this.disabled=!1,this.size=18,this.label="",this.showValue=!1,this.hover=0}set(e){if(this.readonly||this.disabled)return;const t=Math.max(0,Math.min(this.max,e));t!==this.value&&(this.value=t,this.emit("d-change",{value:t}))}onKey(e){if(this.readonly||this.disabled)return;let t=this.value;if(e.key==="ArrowRight"||e.key==="ArrowUp")t+=1;else if(e.key==="ArrowLeft"||e.key==="ArrowDown")t-=1;else if(e.key==="Home")t=0;else if(e.key==="End")t=this.max;else return;e.preventDefault(),this.set(t)}render(){const e=this.hover||this.value;return l`
      <div
        class="group"
        role="slider"
        aria-label=${this.label||"Rating"}
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.value}
        tabindex=${this.disabled?-1:0}
        style=${`--d-rating-size:${this.size}px`}
        @keydown=${this.onKey}
        @mouseleave=${()=>this.hover=0}
      >
        ${Array.from({length:this.max}).map((t,r)=>l`<button
            type="button"
            class=${e>r?"on":""}
            aria-label="${r+1} ${r===0?"star":"stars"}"
            ?disabled=${this.disabled||this.readonly}
            @mouseenter=${()=>{!this.readonly&&!this.disabled&&(this.hover=r+1)}}
            @click=${()=>this.set(r+1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Ia}></path></svg>
          </button>`)}
        ${this.showValue?l`<span class="label">${this.value.toFixed(1)}</span>`:""}
      </div>
    `}};X.styles=[b,v`
      :host {
        display: inline-block;
      }
      .group {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: var(--ui-radius-sm);
        color: color-mix(in srgb, var(--ui-color-text) 18%, transparent);
        transition:
          color var(--ui-duration-hover) var(--ui-ease-standard),
          transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      button:hover:not(:disabled) {
        transform: scale(1.12);
      }
      button.on {
        color: var(--ui-color-chart-6);
      }
      button:disabled {
        cursor: default;
      }
      :host([readonly]) button {
        cursor: default;
      }
      .label {
        margin-left: 8px;
        font-size: 12px;
        color: var(--ui-color-text-muted);
        font-variant-numeric: tabular-nums;
      }
      svg {
        width: var(--d-rating-size, 18px);
        height: var(--d-rating-size, 18px);
        overflow: visible;
      }
      path {
        fill: currentColor;
        stroke: currentColor;
        stroke-width: 1.2;
        stroke-linejoin: round;
      }
      button:not(.on) path {
        fill: transparent;
      }
    `];je([n({type:Number})],X.prototype,"value",2);je([n({type:Number})],X.prototype,"max",2);je([n({type:Boolean,reflect:!0})],X.prototype,"readonly",2);je([n({type:Boolean,reflect:!0})],X.prototype,"disabled",2);je([n({type:Number})],X.prototype,"size",2);je([n()],X.prototype,"label",2);je([n({type:Boolean,reflect:!0,attribute:"show-value"})],X.prototype,"showValue",2);je([x()],X.prototype,"hover",2);X=je([g("d-rating")],X);var qa=Object.defineProperty,Fa=Object.getOwnPropertyDescriptor,Pe=(e,t,r,o)=>{for(var i=o>1?void 0:o?Fa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&qa(t,r,i),i};let G=class extends f{constructor(){super(...arguments),this.value=0,this.max=100,this.variant="line",this.tone="accent",this.label="",this.showValue=!1,this.indeterminate=!1,this.size=56}get percent(){return this.max<=0?0:Math.min(100,Math.max(0,this.value/this.max*100))}render(){const e=this.percent,t=20,r=2*Math.PI*t,o=r-e/100*r;return this.variant==="ring"?l`
        <div class=${`ring ${this.tone}`} part="progress">
          <div class="ring-wrap" style=${`width:${this.size}px;height:${this.size}px`}>
            <svg width=${this.size} height=${this.size} viewBox="0 0 48 48" role="progressbar" aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.indeterminate?void 0:this.value}>
              <defs>
                <linearGradient id="d-progress-ring" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="var(--ui-palette-indigo-500)"></stop>
                  <stop offset="52%" stop-color="var(--ui-palette-violet-500)"></stop>
                  <stop offset="100%" stop-color="var(--ui-palette-pink-500)"></stop>
                </linearGradient>
              </defs>
              <circle class="ring-track" cx="24" cy="24" r=${t} fill="none" stroke-width="4"></circle>
              <circle
                class="ring-bar"
                cx="24"
                cy="24"
                r=${t}
                fill="none"
                stroke-width="4"
                stroke-dasharray=${r}
                stroke-dashoffset=${this.indeterminate?r*.66:o}
              ></circle>
            </svg>
            ${this.showValue?l`<span class="ring-label">${Math.round(e)}%</span>`:""}
          </div>
          ${this.label?l`<div class="ring-copy"><strong>${this.label}</strong><span>${Math.round(e)}% ${this.tone==="danger"?"at risk":"complete"}</span></div>`:""}
        </div>
      `:l`
      <div class=${`${this.tone} ${this.indeterminate?"indeterminate":""}`} part="progress">
        ${this.label||this.showValue?l`<div class="head">
              <span>${this.label}</span>
              ${this.showValue&&!this.indeterminate?l`<span class="value">${Math.round(e)}%</span>`:""}
            </div>`:""}
        <div
          class="track"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax=${this.max}
          aria-valuenow=${this.indeterminate?void 0:this.value}
          aria-label=${this.label||"Progress"}
        >
          <div class="bar" style=${`width:${this.indeterminate?36:e}%`}></div>
        </div>
      </div>
    `}};G.styles=[b,v`
      :host {
        display: block;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 6px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .value {
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .track {
        position: relative;
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        overflow: hidden;
      }
      .bar {
        height: 100%;
        border-radius: inherit;
        background: var(--ui-color-primary);
        transition: width var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .accent .bar {
        background: var(--ui-color-gradient-brand);
      }
      .success .bar {
        background: var(--ui-color-success);
      }
      .warning .bar {
        background: var(--ui-color-warning);
      }
      .danger .bar {
        background: var(--ui-color-danger);
      }
      .indeterminate .bar {
        width: 36% !important;
        animation: slide 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes slide {
        from {
          transform: translateX(-110%);
        }
        to {
          transform: translateX(310%);
        }
      }
      .ring {
        display: flex;
        align-items: center;
        gap: var(--ui-space-4);
      }
      .ring-wrap {
        position: relative;
        display: inline-flex;
        flex: none;
      }
      .ring-wrap svg {
        transform: rotate(-90deg);
      }
      .ring-track {
        stroke: color-mix(in srgb, var(--ui-color-text) 8%, transparent);
      }
      .ring-bar {
        stroke: var(--ui-color-primary);
        stroke-linecap: round;
        transition: stroke-dashoffset var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .accent .ring-bar {
        stroke: url(#d-progress-ring);
      }
      .success .ring-bar {
        stroke: var(--ui-color-success);
      }
      .warning .ring-bar {
        stroke: var(--ui-color-warning);
      }
      .danger .ring-bar {
        stroke: var(--ui-color-danger);
      }
      .ring-label {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .ring-copy {
        min-width: 0;
      }
      .ring-copy strong {
        display: block;
        font-size: 13px;
        font-weight: 500;
      }
      .ring-copy span {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      @media (prefers-reduced-motion: reduce) {
        .indeterminate .bar {
          animation: none;
          transform: none;
        }
      }
    `];Pe([n({type:Number})],G.prototype,"value",2);Pe([n({type:Number})],G.prototype,"max",2);Pe([n({reflect:!0})],G.prototype,"variant",2);Pe([n({reflect:!0})],G.prototype,"tone",2);Pe([n()],G.prototype,"label",2);Pe([n({type:Boolean,reflect:!0,attribute:"show-value"})],G.prototype,"showValue",2);Pe([n({type:Boolean,reflect:!0})],G.prototype,"indeterminate",2);Pe([n({type:Number})],G.prototype,"size",2);G=Pe([g("d-progress")],G);var Ua=Object.defineProperty,Ha=Object.getOwnPropertyDescriptor,kt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ha(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ua(t,r,i),i};let ye=class extends f{constructor(){super(...arguments),this.variant="text",this.width="100%",this.height="",this.lines=1,this.size=40,this.animated=!0}dims(){if(this.variant==="circle")return`width:${this.size}px;height:${this.size}px`;const e=this.height||(this.variant==="text"?"12px":"88px");return`width:${this.width};height:${e}`}render(){return this.variant==="card"?l`
        <div class="card" aria-hidden="true">
          <span class="base circle ${this.animated?"animated":""}" style="width:44px;height:44px"></span>
          <span class="stack">
            <span class="base text ${this.animated?"animated":""}" style="width:44%;height:11px"></span>
            <span class="base text ${this.animated?"animated":""}" style="width:100%;height:10px"></span>
            <span class="base text ${this.animated?"animated":""}" style="width:72%;height:10px"></span>
          </span>
          <span class="base rect ${this.animated?"animated":""}" style="grid-column:1/-1;width:100%;height:96px"></span>
        </div>
      `:this.variant==="form"?l`
        <div class="form" aria-hidden="true">
          ${Array.from({length:Math.max(1,this.lines)}).map(()=>l`
              <div class="field">
                <span class="base text ${this.animated?"animated":""}" style="width:78px;height:10px"></span>
                <span class="base rect ${this.animated?"animated":""}" style="width:100%;height:34px"></span>
              </div>
            `)}
        </div>
      `:this.variant==="text"&&this.lines>1?l`
        <div class="lines" aria-hidden="true">
          ${Array.from({length:this.lines}).map((e,t)=>l`<span
              class=${`base text ${this.animated?"animated":""}`}
              style=${`width:${t===this.lines-1?"62%":"100%"};height:${this.height||"12px"}`}
            ></span>`)}
        </div>
      `:l`<span
      class=${`base ${this.variant} ${this.animated?"animated":""}`}
      style=${this.dims()}
      aria-hidden="true"
    ></span>`}};ye.styles=[b,v`
      :host {
        display: block;
      }
      .base {
        position: relative;
        overflow: hidden;
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .base.animated::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          transparent 0%,
          color-mix(in srgb, var(--ui-color-text) 7%, transparent) 45%,
          color-mix(in srgb, var(--ui-color-text) 10%, transparent) 50%,
          color-mix(in srgb, var(--ui-color-text) 7%, transparent) 55%,
          transparent 100%
        );
        transform: translateX(-100%);
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes shimmer {
        to {
          transform: translateX(100%);
        }
      }
      .text {
        border-radius: 5px;
      }
      .rect {
        border-radius: var(--ui-radius-md);
      }
      .circle {
        border-radius: 50%;
      }
      .lines {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .card {
        display: grid;
        grid-template-columns: 44px minmax(0, 1fr);
        gap: 12px;
        padding: 14px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
      }
      .card .stack {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 4px;
      }
      .form {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      @media (prefers-reduced-motion: reduce) {
        .base.animated::after {
          animation: none;
          opacity: 0;
        }
      }
    `];kt([n({reflect:!0})],ye.prototype,"variant",2);kt([n()],ye.prototype,"width",2);kt([n()],ye.prototype,"height",2);kt([n({type:Number})],ye.prototype,"lines",2);kt([n({type:Number})],ye.prototype,"size",2);kt([n({type:Boolean,reflect:!0})],ye.prototype,"animated",2);ye=kt([g("d-skeleton")],ye);var Va=Object.defineProperty,Ya=Object.getOwnPropertyDescriptor,qr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ya(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Va(t,r,i),i};const Pi={inbox:'<path d="M4 13.5 6.2 5.8A2 2 0 0 1 8.1 4.5h7.8a2 2 0 0 1 1.9 1.3L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"></path><path d="M4 13.5h4l1.4 2h5.2l1.4-2h4"></path>',search:'<circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path><path d="M8.5 11h5"></path>',chart:'<path d="M4 19.5h16"></path><path d="M7 16V10M12 16V5.5M17 16v-4"></path>',folder:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"></path>',filter:'<path d="M4 6h16M7 12h10M10 18h4"></path>'};let Tt=class extends f{constructor(){super(...arguments),this.title="Nothing here yet",this.description="",this.icon="inbox"}render(){return l`
      <div class="inner" part="empty" role="status">
        <span class="art" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
            ${ae(Pi[this.icon]??Pi.inbox)}
          </svg>
        </span>
        <div class="title">${this.title}</div>
        ${this.description?l`<p class="description">${this.description}</p>`:""}
        <div class="actions"><slot></slot></div>
      </div>
    `}};Tt.styles=[b,v`
      :host {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--ui-space-12) var(--ui-space-6);
        text-align: center;
      }
      .inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        max-width: 340px;
      }
      .art {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        margin-bottom: var(--ui-space-4);
        border-radius: var(--ui-radius-2xl);
        border: 1px solid var(--ui-color-border-subtle);
        background: color-mix(in srgb, var(--ui-color-text) 2.5%, var(--ui-color-surface));
        color: var(--ui-color-text-subtle);
      }
      .title {
        font-size: var(--ui-text-body-dense);
        line-height: 22px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .description {
        margin: 5px 0 0;
        font-size: 13px;
        line-height: 19px;
        color: var(--ui-color-text-subtle);
      }
      .actions {
        display: flex;
        gap: var(--ui-space-2);
        margin-top: var(--ui-space-4);
      }
      .actions:empty {
        display: none;
      }
    `];qr([n()],Tt.prototype,"title",2);qr([n()],Tt.prototype,"description",2);qr([n()],Tt.prototype,"icon",2);Tt=qr([g("d-empty")],Tt);var Wa=Object.defineProperty,Xa=Object.getOwnPropertyDescriptor,Yt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Xa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Wa(t,r,i),i};const Ai={info:'<circle cx="12" cy="12" r="8.5"></circle><path d="M12 11v5M12 8h.01"></path>',success:'<circle cx="12" cy="12" r="8.5"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path>',warning:'<path d="M12 4.2 21 19.5H3z"></path><path d="M12 9.5v4.2M12 16.8h.01"></path>',danger:'<circle cx="12" cy="12" r="8.5"></circle><path d="M12 8v4.7M12 16h.01"></path>'};let Ue=class extends f{constructor(){super(...arguments),this.tone="info",this.title="",this.description="",this.closable=!1,this.open=!0,this.close=()=>{this.open=!1,this.emit("d-close",{})}}render(){return l`
      <div
        class=${`alert ${this.tone}`}
        part="alert"
        role=${this.tone==="danger"||this.tone==="warning"?"alert":"status"}
      >
        <span class="icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            ${ae(Ai[this.tone]??Ai.info)}
          </svg>
        </span>
        <div class="body">
          ${this.title?l`<div class="title">${this.title}</div>`:d}
          ${this.description?l`<p class="description">${this.description}</p>`:d}
          <div class="content"><slot></slot></div>
        </div>
        ${this.closable?l`<button class="close" type="button" aria-label="Dismiss" @click=${this.close}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
            </button>`:d}
      </div>
    `}};Ue.styles=[b,v`
      :host {
        display: block;
      }
      :host(:not([open])) {
        display: none;
      }
      .alert {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 11px 12px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: color-mix(in srgb, var(--ui-color-text) 2%, var(--ui-color-surface));
        animation: alert-in var(--ui-duration-popover) var(--ui-ease-standard);
      }
      @keyframes alert-in {
        from {
          opacity: 0;
          transform: translateY(-3px);
        }
      }
      .info {
        background: color-mix(in srgb, var(--ui-color-info) 6%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-info) 22%, transparent);
      }
      .success {
        background: color-mix(in srgb, var(--ui-color-success) 6%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-success) 22%, transparent);
      }
      .warning {
        background: color-mix(in srgb, var(--ui-color-warning) 7%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-warning) 26%, transparent);
      }
      .danger {
        background: color-mix(in srgb, var(--ui-color-danger) 6%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-danger) 22%, transparent);
      }
      .icon {
        flex: none;
        margin-top: 1px;
        color: var(--ui-color-text-muted);
      }
      .info .icon {
        color: var(--ui-color-info);
      }
      .success .icon {
        color: var(--ui-color-success);
      }
      .warning .icon {
        color: var(--ui-color-warning);
      }
      .danger .icon {
        color: var(--ui-color-danger);
      }
      .body {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .description {
        margin: 2px 0 0;
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
      }
      .content:not(:empty) {
        margin-top: 8px;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        margin: -2px -3px 0 0;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-subtle);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
    `];Yt([n({reflect:!0})],Ue.prototype,"tone",2);Yt([n()],Ue.prototype,"title",2);Yt([n()],Ue.prototype,"description",2);Yt([n({type:Boolean,reflect:!0})],Ue.prototype,"closable",2);Yt([n({type:Boolean,reflect:!0})],Ue.prototype,"open",2);Ue=Yt([g("d-alert")],Ue);var Ga=Object.defineProperty,Qa=Object.getOwnPropertyDescriptor,Ze=(e,t,r,o)=>{for(var i=o>1?void 0:o?Qa(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ga(t,r,i),i};let ne=class extends f{constructor(){super(...arguments),this.label="",this.value="",this.prefix="",this.suffix="",this.trend="flat",this.trendValue="",this.precision=0}formatted(){const e=typeof this.value=="number"?this.value:Number(this.value);return typeof this.value=="number"||this.value!==""&&Number.isFinite(e)?e.toLocaleString("en-US",{minimumFractionDigits:this.precision,maximumFractionDigits:this.precision}):String(this.value)}render(){return l`
      <div part="statistic">
        <div class="label">${this.label}</div>
        <div class="value">
          ${this.prefix?l`<span class="prefix">${this.prefix}</span>`:d}
          <span>${this.formatted()}</span>
          ${this.suffix?l`<span class="suffix">${this.suffix}</span>`:d}
        </div>
        ${this.trendValue?l`<div class=${`trend ${this.trend}`}>
              ${this.trend==="up"?l`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>`:this.trend==="down"?l`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"></path></svg>`:l`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg>`}
              <span>${this.trendValue}</span>
              <span class="trend-copy">vs. last period</span>
            </div>`:d}
      </div>
    `}};ne.styles=[b,v`
      :host {
        display: block;
      }
      .label {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .value {
        display: flex;
        align-items: baseline;
        gap: 4px;
        margin-top: 6px;
        font-size: var(--ui-text-3xl);
        line-height: 38px;
        font-weight: 600;
        letter-spacing: var(--ui-tracking-title);
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
      }
      .prefix,
      .suffix {
        font-size: var(--ui-text-body-dense);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trend {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        margin-top: 8px;
        font-size: 12px;
        line-height: 16px;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text-subtle);
      }
      .trend svg {
        flex: none;
      }
      .trend.up {
        color: var(--ui-color-success);
      }
      .trend.down {
        color: var(--ui-color-danger);
      }
      .trend-copy {
        color: var(--ui-color-text-subtle);
      }
    `];Ze([n()],ne.prototype,"label",2);Ze([n()],ne.prototype,"value",2);Ze([n()],ne.prototype,"prefix",2);Ze([n()],ne.prototype,"suffix",2);Ze([n({reflect:!0})],ne.prototype,"trend",2);Ze([n({attribute:"trend-value"})],ne.prototype,"trendValue",2);Ze([n({type:Number})],ne.prototype,"precision",2);ne=Ze([g("d-statistic")],ne);var Za=Object.defineProperty,Ja=Object.getOwnPropertyDescriptor,Fr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ja(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Za(t,r,i),i};let Kt=class extends f{constructor(){super(...arguments),this.items=[],this.columns=2,this.bordered=!1}render(){return l`
      <dl part="list" style=${`--d-dl-columns:${this.columns}`}>
        ${this.items.map(e=>l`<div class="item" data-span=${e.span??1}>
            <dt>${e.label}</dt>
            <dd>${e.value}</dd>
          </div>`)}
      </dl>
    `}};Kt.styles=[b,v`
      :host {
        display: block;
      }
      dl {
        display: grid;
        grid-template-columns: repeat(var(--d-dl-columns, 2), minmax(0, 1fr));
        gap: 18px 32px;
        margin: 0;
        padding: 0;
      }
      .item {
        min-width: 0;
      }
      .item[data-span='2'] {
        grid-column: span 2;
      }
      .item[data-span='3'] {
        grid-column: span 3;
      }
      dt {
        font-size: 11px;
        line-height: 16px;
        letter-spacing: var(--ui-tracking-wide);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
        font-weight: 500;
      }
      dd {
        margin: 5px 0 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--ui-color-text);
        overflow-wrap: anywhere;
      }
      :host([bordered]) dl {
        gap: 0;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        overflow: hidden;
      }
      :host([bordered]) .item {
        display: grid;
        grid-template-columns: 132px minmax(0, 1fr);
        gap: 12px;
        padding: 10px 14px;
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      :host([bordered]) .item:last-child {
        border-bottom: 0;
      }
      :host([bordered]) dt {
        padding-top: 2px;
      }
      :host([bordered]) dd {
        margin: 0;
      }
      @media (max-width: 640px) {
        dl {
          grid-template-columns: minmax(0, 1fr);
        }
        .item[data-span] {
          grid-column: auto;
        }
        :host([bordered]) .item {
          grid-template-columns: minmax(0, 1fr);
          gap: 3px;
        }
      }
    `];Fr([n({attribute:!1})],Kt.prototype,"items",2);Fr([n({type:Number})],Kt.prototype,"columns",2);Fr([n({type:Boolean,reflect:!0})],Kt.prototype,"bordered",2);Kt=Fr([g("d-description-list")],Kt);var es=Object.defineProperty,ts=Object.getOwnPropertyDescriptor,ci=(e,t,r,o)=>{for(var i=o>1?void 0:o?ts(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&es(t,r,i),i};let ur=class extends f{constructor(){super(...arguments),this.items=[],this.dense=!1}render(){return l`
      <ul part="timeline">
        ${this.items.map(e=>l`<li data-tone=${e.tone??"neutral"}>
            <span class="dot" aria-hidden="true"></span>
            <div class="body">
              <div class="row">
                <span class="title">${e.title}</span>
                ${e.time?l`<span class="time">${e.time}</span>`:d}
              </div>
              ${e.description?l`<p class="description">${e.description}</p>`:d}
            </div>
          </li>`)}
      </ul>
    `}};ur.styles=[b,v`
      :host {
        display: block;
      }
      ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        position: relative;
        display: flex;
        gap: var(--ui-space-4);
        padding-bottom: var(--ui-space-5);
      }
      li::before {
        content: '';
        position: absolute;
        left: 5px;
        top: 14px;
        bottom: 0;
        width: 1px;
        background: var(--ui-color-border);
      }
      li:last-child {
        padding-bottom: 0;
      }
      li:last-child::before {
        display: none;
      }
      .dot {
        position: relative;
        z-index: 1;
        width: 11px;
        height: 11px;
        margin-top: 4px;
        flex: none;
        border-radius: 50%;
        border: 2px solid var(--ui-color-surface);
        box-shadow: 0 0 0 1px var(--ui-color-border-strong);
        background: var(--ui-color-text-subtle);
      }
      li[data-tone='success'] .dot {
        background: var(--ui-color-success);
      }
      li[data-tone='warning'] .dot {
        background: var(--ui-color-warning);
      }
      li[data-tone='danger'] .dot {
        background: var(--ui-color-danger);
      }
      li:first-child .dot {
        background: var(--ui-color-primary);
        box-shadow: 0 0 0 1px var(--ui-color-primary), 0 0 0 4px var(--ui-color-focus-ring);
      }
      .body {
        min-width: 0;
        flex: 1;
      }
      .row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
      }
      .title {
        font-size: 13px;
        line-height: 19px;
        font-weight: 500;
        color: var(--ui-color-text);
      }
      .time {
        flex: none;
        font-size: 11px;
        line-height: 16px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .description {
        margin: 3px 0 0;
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
      }
      :host([dense]) li {
        padding-bottom: var(--ui-space-3);
      }
    `];ci([n({attribute:!1})],ur.prototype,"items",2);ci([n({type:Boolean,reflect:!0})],ur.prototype,"dense",2);ur=ci([g("d-timeline")],ur);var rs=Object.defineProperty,is=Object.getOwnPropertyDescriptor,mr=(e,t,r,o)=>{for(var i=o>1?void 0:o?is(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&rs(t,r,i),i};let gt=class extends f{constructor(){super(...arguments),this.open=!1,this.placement="bottom",this.title="",this.label="",this.onDocPointer=e=>{this.open&&(e.composedPath().includes(this)||this.close())},this.onDocKey=e=>{this.open&&e.key==="Escape"&&(e.preventDefault(),this.close())},this.close=()=>{this.open&&(this.open=!1,this.emit("d-open-change",{open:!1}))},this.toggle=()=>{this.open=!this.open,this.emit("d-open-change",{open:this.open})},this.onFocusOut=e=>{if(!this.open)return;const t=e.relatedTarget;(!t||!this.contains(t))&&this.close()}}updated(e){e.has("open")&&(this.open?(document.addEventListener("pointerdown",this.onDocPointer,!0),document.addEventListener("keydown",this.onDocKey)):(document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("keydown",this.onDocKey)))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("keydown",this.onDocKey)}render(){return l`
      <span class="trigger" @click=${this.toggle} @focusout=${this.onFocusOut}>
        <slot name="trigger"></slot>
      </span>
      <div class="panel" part="panel" role="dialog" aria-label=${this.label||this.title||"Popover"}>
        ${this.title?l`<div class="title">${this.title}</div>`:d}
        <div class="body"><slot></slot></div>
      </div>
    `}};gt.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
        vertical-align: middle;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        min-width: 200px;
        padding: var(--ui-space-3);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-overlay);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        opacity: 0;
        visibility: hidden;
        transform: scale(0.98);
        transform-origin: var(--d-popover-origin, top center);
        transition:
          opacity var(--ui-duration-popover) var(--ui-ease-standard),
          transform var(--ui-duration-popover) var(--ui-ease-standard),
          visibility 0s linear var(--ui-duration-popover);
        pointer-events: none;
      }
      :host([open]) .panel {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
        pointer-events: auto;
        transition-delay: 0s;
      }
      :host([placement='bottom']) .panel {
        top: calc(100% + var(--ui-space-2));
        left: 50%;
        translate: -50% 0;
        --d-popover-origin: top center;
      }
      :host([placement='top']) .panel {
        bottom: calc(100% + var(--ui-space-2));
        left: 50%;
        translate: -50% 0;
        --d-popover-origin: bottom center;
      }
      :host([placement='right']) .panel {
        left: calc(100% + var(--ui-space-2));
        top: 0;
        --d-popover-origin: left center;
      }
      :host([placement='left']) .panel {
        right: calc(100% + var(--ui-space-2));
        top: 0;
        --d-popover-origin: right center;
      }
      .title {
        font-size: 12px;
        line-height: 17px;
        font-weight: 600;
        color: var(--ui-color-text);
        margin-bottom: 4px;
      }
      .body {
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
      }
    `];mr([n({type:Boolean,reflect:!0})],gt.prototype,"open",2);mr([n({reflect:!0})],gt.prototype,"placement",2);mr([n()],gt.prototype,"title",2);mr([n()],gt.prototype,"label",2);gt=mr([g("d-popover")],gt);var os=Object.defineProperty,as=Object.getOwnPropertyDescriptor,Wt=(e,t,r,o)=>{for(var i=o>1?void 0:o?as(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&os(t,r,i),i};let He=class extends f{constructor(){super(...arguments),this.open=!1,this.items=[],this.align="start",this.label="Menu",this.active=-1,this.onDocPointer=e=>{this.open&&!e.composedPath().includes(this)&&this.close()},this.onDocKey=e=>{this.open&&e.key==="Escape"&&(e.preventDefault(),this.close(!0))}}updated(e){e.has("open")&&(this.open?(document.addEventListener("pointerdown",this.onDocPointer,!0),document.addEventListener("keydown",this.onDocKey),this.active=this.items.findIndex(t=>!t.separator&&!t.disabled),requestAnimationFrame(()=>{this.renderRoot.querySelectorAll(".item")[Math.max(0,this.active)]?.focus()})):(document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("keydown",this.onDocKey),this.active=-1))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("keydown",this.onDocKey)}close(e=!1){this.open&&(this.open=!1,this.emit("d-close",{}),e&&this.renderRoot.querySelector("[data-trigger]")?.focus())}choose(e){e.separator||e.disabled||(this.emit("d-select",{id:e.id,item:e}),this.close())}move(e){const t=this.items.map((o,i)=>({item:o,index:i})).filter(({item:o})=>!o.separator&&!o.disabled);if(!t.length)return;const r=(t.findIndex(({index:o})=>o===this.active)+e+t.length)%t.length;this.active=t[r].index,this.renderRoot.querySelectorAll(".item")[this.active]?.focus()}onMenuKey(e){if(e.key==="ArrowDown")e.preventDefault(),this.move(1);else if(e.key==="ArrowUp")e.preventDefault(),this.move(-1);else if(e.key==="Home")e.preventDefault(),this.active=this.items.findIndex(t=>!t.separator&&!t.disabled),this.renderRoot.querySelectorAll(".item")[this.active]?.focus();else if(e.key==="End"){e.preventDefault();const t=this.items.map((r,o)=>({item:r,index:o})).filter(({item:r})=>!r.separator&&!r.disabled);this.active=t[t.length-1]?.index??-1,this.renderRoot.querySelectorAll(".item")[this.active]?.focus()}else e.key==="Tab"&&this.close()}render(){return l`
      <span class="trigger" data-trigger tabindex="0" role="button" aria-haspopup="menu" aria-expanded=${this.open?"true":"false"} @click=${()=>{this.open=!this.open,this.emit("d-open-change",{open:this.open})}} @keydown=${e=>{(e.key==="ArrowDown"||e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open=!0)}}>
        <slot name="trigger"></slot>
      </span>
      <div class="menu" part="menu" role="menu" aria-label=${this.label} @keydown=${this.onMenuKey}>
        ${this.items.map(e=>e.separator?l`<div class="sep" role="separator"></div>`:l`<button
                class=${`item ${e.danger?"danger":""}`}
                type="button"
                role="menuitem"
                data-checked=${e.checked?"true":"false"}
                ?disabled=${e.disabled}
                @pointerenter=${()=>{this.active=-1}}
                @click=${()=>this.choose(e)}
              >
                <svg class="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>
                <span class="label">${e.label}</span>
                ${e.shortcut?l`<kbd>${e.shortcut}</kbd>`:d}
              </button>`)}
      </div>
    `}};He.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
        vertical-align: middle;
      }
      .trigger {
        display: inline-flex;
      }
      .menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: var(--ui-z-dropdown);
        min-width: 196px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        opacity: 0;
        visibility: hidden;
        transform: scale(0.98);
        transform-origin: top left;
        transition:
          opacity var(--ui-duration-popover) var(--ui-ease-standard),
          transform var(--ui-duration-popover) var(--ui-ease-standard),
          visibility 0s linear var(--ui-duration-popover);
        pointer-events: none;
      }
      :host([open]) .menu {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
        pointer-events: auto;
        transition-delay: 0s;
      }
      :host([align='end']) .menu {
        left: auto;
        right: 0;
        transform-origin: top right;
      }
      .item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 30px;
        padding: 0 8px;
        border-radius: 7px;
        text-align: left;
        font-size: 13px;
        color: var(--ui-color-text);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .item:hover:not(:disabled),
      .item[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .item.danger {
        color: var(--ui-color-danger);
      }
      .item:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .item .check {
        width: 14px;
        height: 14px;
        flex: none;
        opacity: 0;
      }
      .item[data-checked='true'] .check {
        opacity: 1;
      }
      .item .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .item kbd {
        flex: none;
        font-family: var(--ui-font-sans);
        font-size: 10px;
        color: var(--ui-color-text-subtle);
        letter-spacing: 0.02em;
      }
      .sep {
        height: 1px;
        margin: 4px 6px;
        background: var(--ui-color-border-subtle);
      }
    `];Wt([n({type:Boolean,reflect:!0})],He.prototype,"open",2);Wt([n({attribute:!1})],He.prototype,"items",2);Wt([n({reflect:!0})],He.prototype,"align",2);Wt([n()],He.prototype,"label",2);Wt([x()],He.prototype,"active",2);He=Wt([g("d-dropdown")],He);var ss=Object.defineProperty,ns=Object.getOwnPropertyDescriptor,te=(e,t,r,o)=>{for(var i=o>1?void 0:o?ns(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ss(t,r,i),i};let T=class extends f{constructor(){super(...arguments),this.items=[],this.expandedKeys=[],this.selectedKey="",this.checkable=!1,this.checkedKeys=[],this.draggable=!1,this.expanded=new Set,this.checked=new Set,this.dragId="",this.dropTarget={id:"",position:"after"}}willUpdate(e){e.has("expandedKeys")&&(this.expanded=new Set(this.expandedKeys)),e.has("checkedKeys")&&(this.checked=new Set(this.checkedKeys))}parentMap(e=this.items,t,r=new Map){return e.forEach(o=>{r.set(o.id,t),o.children?.length&&this.parentMap(o.children,o.id,r)}),r}descendantIds(e){const t=[],r=o=>o.forEach(i=>{t.push(i.id),i.children?.length&&r(i.children)});return e.children?.length&&r(e.children),t}findNode(e,t=this.items){for(const r of t){if(r.id===e)return r;const o=r.children?.length?this.findNode(e,r.children):void 0;if(o)return o}}isIndeterminate(e){return!this.checkable||!e.children?.length||this.checked.has(e.id)?!1:this.descendantIds(e).some(t=>this.checked.has(t))}check(e,t){const r=new Set(this.checked);[e.id,...this.descendantIds(e)].forEach(a=>t?r.add(a):r.delete(a));const o=this.parentMap();let i=o.get(e.id);for(;i;){const a=this.findNode(i);a?.children?.length&&a.children.every(s=>r.has(s.id))?r.add(i):i&&r.delete(i),i=o.get(i)}this.checked=r,this.checkedKeys=[...r],this.emit("d-check",{keys:this.checkedKeys,id:e.id,checked:t,node:e})}cloneTree(e){return e.map(t=>({...t,children:t.children?this.cloneTree(t.children):void 0}))}drop(e,t,r){if(!e||e===t)return;const o=this.findNode(e),i=this.findNode(t);if(!o||!i||this.descendantIds(o).includes(t))return;const a=this.cloneTree(this.items),s=c=>{const y=c.findIndex(h=>h.id===e);return y>=0?(c.splice(y,1),!0):c.some(h=>h.children?.length?s(h.children):!1)};s(a);const p=c=>{const y=c.findIndex(h=>h.id===t);return y>=0?(c.splice(r==="before"?y:y+1,0,o),!0):c.some(h=>h.children?.length?p(h.children):!1)};p(a),this.items=a,this.emit("d-drop",{dragId:e,targetId:t,position:r})}flatten(){const e=[],t=(r,o,i)=>{r.forEach(a=>{e.push({node:a,depth:o,parent:i}),a.children?.length&&this.expanded.has(a.id)&&t(a.children,o+1,a.id)})};return t(this.items,0),e}toggle(e){const t=new Set(this.expanded);t.has(e)?t.delete(e):t.add(e),this.expanded=t,this.emit("d-expand",{keys:[...t]})}select(e){e.disabled||(this.selectedKey=e.id,this.emit("d-select",{id:e.id,node:e}))}focusRow(e){requestAnimationFrame(()=>{this.renderRoot.querySelector(`[data-id="${e}"]`)?.focus()})}onKey(e,t,r){const o=t[r];if(o)if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const i=Math.max(0,Math.min(t.length-1,r+(e.key==="ArrowDown"?1:-1)));this.focusRow(t[i].node.id)}else e.key==="Home"||e.key==="End"?(e.preventDefault(),this.focusRow(t[e.key==="Home"?0:t.length-1].node.id)):e.key==="ArrowRight"?(e.preventDefault(),o.node.children?.length&&!this.expanded.has(o.node.id)?this.toggle(o.node.id):o.node.children?.length&&this.focusRow(o.node.children[0].id)):e.key==="ArrowLeft"?(e.preventDefault(),o.node.children?.length&&this.expanded.has(o.node.id)?this.toggle(o.node.id):o.parent&&this.focusRow(o.parent)):(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.select(o.node))}render(){const e=this.flatten();return l`
      <div class="tree" role="tree" aria-label="Tree" part="tree">
        ${e.map(({node:t,depth:r},o)=>{const i=!!t.children?.length,a=this.expanded.has(t.id);return l`<div
            class="row"
            role="treeitem"
            data-id=${t.id}
            data-disabled=${t.disabled?"true":"false"}
            data-dragging=${this.dragId===t.id?"":d}
            data-drop=${this.dropTarget.id===t.id?this.dropTarget.position:d}
            aria-level=${r+1}
            aria-selected=${this.selectedKey===t.id?"true":"false"}
            aria-expanded=${i?a?"true":"false":d}
            aria-checked=${this.checkable?this.checked.has(t.id)?"true":this.isIndeterminate(t)?"mixed":"false":d}
            draggable=${this.draggable?"true":"false"}
            tabindex=${this.selectedKey===t.id||!this.selectedKey&&o===0?0:-1}
            style=${`--d-tree-depth:${r}`}
            @click=${()=>this.select(t)}
            @keydown=${s=>this.onKey(s,e,o)}
            @dragstart=${s=>{!this.draggable||t.disabled||(this.dragId=t.id,s.dataTransfer?.setData("text/plain",t.id),s.dataTransfer&&(s.dataTransfer.effectAllowed="move"))}}
            @dragover=${s=>{if(!this.draggable||!this.dragId||this.dragId===t.id)return;s.preventDefault();const p=s.currentTarget.getBoundingClientRect();this.dropTarget={id:t.id,position:s.clientY<p.top+p.height/2?"before":"after"}}}
            @dragleave=${()=>{this.dropTarget.id===t.id&&(this.dropTarget={id:"",position:"after"})}}
            @drop=${s=>{if(!this.draggable)return;s.preventDefault();const p=this.dropTarget.id===t.id?this.dropTarget.position:"after";this.drop(this.dragId,t.id,p),this.dragId="",this.dropTarget={id:"",position:"after"}}}
            @dragend=${()=>{this.dragId="",this.dropTarget={id:"",position:"after"}}}
          >
            ${this.checkable?l`<input
                  class="check"
                  type="checkbox"
                  aria-label=${`Check ${t.label}`}
                  .checked=${this.checked.has(t.id)}
                  .indeterminate=${this.isIndeterminate(t)}
                  ?disabled=${t.disabled}
                  @click=${s=>s.stopPropagation()}
                  @change=${s=>this.check(t,s.target.checked)}
                />`:d}
            ${i?l`<span
                  class=${`toggle ${a?"open":""}`}
                  role="button"
                  tabindex="-1"
                  aria-label=${a?"Collapse":"Expand"}
                  @click=${s=>{s.stopPropagation(),this.toggle(t.id)}}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"></path></svg>
                </span>`:l`<span class="spacer"></span>`}
            <span class="folder">
              ${i?l`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"></path></svg>`:l`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"></path><path d="M13 3.5V8h4"></path></svg>`}
            </span>
            <span class="label">${t.label}</span>
            ${t.badge?l`<span class="badge">${t.badge}</span>`:d}
          </div>`})}
      </div>
    `}};T.styles=[b,v`
      :host {
        display: block;
      }
      .tree {
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        padding-right: 8px;
        padding-left: calc(6px + var(--d-tree-depth, 0) * 18px);
        border-radius: 7px;
        cursor: default;
        font-size: 13px;
        color: var(--ui-color-text);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .row[aria-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 8%, transparent);
      }
      .row[data-disabled='true'] {
        opacity: 0.4;
      }
      .row:focus-visible {
        outline-offset: -2px;
        box-shadow: none;
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 5px;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .toggle:hover {
        background: color-mix(in srgb, var(--ui-color-text) 8%, transparent);
        color: var(--ui-color-text);
      }
      .toggle.open {
        transform: rotate(90deg);
      }
      .spacer {
        width: 18px;
        flex: none;
      }
      .folder {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .badge {
        flex: none;
        font-size: 10px;
        line-height: 16px;
        padding: 0 6px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface-muted);
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .check {
        width: 14px;
        height: 14px;
        margin: 0 2px 0 1px;
        flex: none;
        accent-color: var(--ui-color-primary);
      }
      .row[draggable='true'] {
        cursor: grab;
      }
      .row[data-dragging] {
        opacity: 0.4;
      }
      .row[data-drop='before'] {
        box-shadow: inset 0 2px 0 var(--ui-color-primary);
      }
      .row[data-drop='after'] {
        box-shadow: inset 0 -2px 0 var(--ui-color-primary);
      }
    `];te([n({attribute:!1})],T.prototype,"items",2);te([n({attribute:!1})],T.prototype,"expandedKeys",2);te([n()],T.prototype,"selectedKey",2);te([n({type:Boolean,reflect:!0})],T.prototype,"checkable",2);te([n({attribute:!1})],T.prototype,"checkedKeys",2);te([n({type:Boolean,reflect:!0})],T.prototype,"draggable",2);te([x()],T.prototype,"expanded",2);te([x()],T.prototype,"checked",2);te([x()],T.prototype,"dragId",2);te([x()],T.prototype,"dropTarget",2);T=te([g("d-tree")],T);var ls=Object.defineProperty,ds=Object.getOwnPropertyDescriptor,Je=(e,t,r,o)=>{for(var i=o>1?void 0:o?ds(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ls(t,r,i),i};const be=640,fe=260,D={top:16,right:16,bottom:28,left:42},cs=(e,t,r,o,i)=>{const a=u=>[e+r*Math.cos(u),t+r*Math.sin(u)],[s,p]=a(o),[c,y]=a(i),h=i-o>Math.PI?1:0;return`M ${s} ${p} A ${r} ${r} 0 ${h} 1 ${c} ${y}`};let le=class extends f{constructor(){super(...arguments),this.type="line",this.series=[],this.categories=[],this.title="",this.subtitle="",this.showLegend=!0,this.showGrid=!0}niceMax(e){const t=Math.max(1,...e),r=Math.pow(10,Math.floor(Math.log10(t)));return Math.ceil(t/r)*r}esc(e){const t={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};return String(e).replace(/[&<>"']/g,r=>t[r])}linePath(e,t){const r=be-D.left-D.right,o=fe-D.top-D.bottom;return e.map((i,a)=>{const s=D.left+(e.length===1?r/2:a/(e.length-1)*r),p=D.top+o-i/t*o;return`${a===0?"M":"L"} ${s.toFixed(2)} ${p.toFixed(2)}`}).join(" ")}areaPath(e,t){const r=be-D.left-D.right,o=fe-D.top-D.bottom,i=D.top+o,a=e.map((s,p)=>{const c=D.left+(e.length===1?r/2:p/(e.length-1)*r),y=D.top+o-s/t*o;return`${c.toFixed(2)} ${y.toFixed(2)}`});return`M ${D.left} ${i} L ${a.join(" L ")} L ${D.left+r} ${i} Z`}pie(){const e=this.series[0]?.values??[],t=e.reduce((p,c)=>p+c,0);if(!t)return{slices:[],total:0};const r=be/2,o=fe/2,i=92,a=58;let s=-Math.PI/2;return{slices:e.map((p,c)=>{const y=p/t*Math.PI*2,h=s,u=s+y;return s=u,{d:[cs(r,o,i,h,u),`L ${r+a*Math.cos(u)} ${o+a*Math.sin(u)}`,`A ${a} ${a} 0 ${y>Math.PI?1:0} 0 ${r+a*Math.cos(h)} ${o+a*Math.sin(h)}`,"Z"].join(" "),index:c}}),total:t}}render(){const e=this.series.flatMap(h=>h.values),t=this.niceMax(e),r=be-D.left-D.right,o=fe-D.top-D.bottom,i=[0,.25,.5,.75,1],a=this.showGrid?i.map(h=>{const u=D.top+o-h*o;return`<g><line class="grid-line" x1="${D.left}" y1="${u}" x2="${be-D.right}" y2="${u}"></line><text class="axis-label" x="${D.left-8}" y="${u+3}" text-anchor="end">${Math.round(t*h)}</text></g>`}).join(""):"",s=this.categories.map((h,u)=>`<text class="axis-label" x="${D.left+(this.categories.length===1?r/2:u/(this.categories.length-1)*r)}" y="${fe-6}" text-anchor="middle">${this.esc(h)}</text>`).join("");let p=d,c="",y=`${this.title||"Chart"} ${this.type} chart`;if(!this.series.length||!e.length)p=l`<div class="empty">No data for this period</div>`;else if(this.type==="pie"){const{slices:h,total:u}=this.pie();y=`${this.title||"Chart"} donut chart`,c=`${h.map(({d:k,index:M})=>`<path class="slice s${M%6}" d="${k}"></path>`).join("")}<circle class="donut-hole" cx="${be/2}" cy="${fe/2}" r="58"></circle><text class="donut-label" x="${be/2}" y="${fe/2+2}">${u.toLocaleString("en-US")}</text><text class="donut-sub" x="${be/2}" y="${fe/2+18}">${this.esc(this.subtitle||"total")}</text>`}else if(this.type==="bar"){const h=r/Math.max(1,this.categories.length),u=Math.max(4,Math.min(26,(h-8)/Math.max(1,this.series.length))),k=this.series.map((M,w)=>M.values.map((ot,Ee)=>{const er=D.left+Ee*h+(h-u*this.series.length)/2+w*u,Le=ot/t*o;return`<rect class="bar s${w%6}" x="${er}" y="${D.top+o-Le}" width="${Math.max(2,u-2)}" height="${Le}" rx="2"></rect>`}).join("")).join("");y=`${this.title||"Chart"} bar chart`,c=`${a}${k}${s}`}else{const h=this.type==="area"?this.series.map((M,w)=>`<path class="area s${w%6}" d="${this.areaPath(M.values,t)}"></path>`).join(""):"",u=this.series.map((M,w)=>`<path class="line s${w%6}" d="${this.linePath(M.values,t)}"></path>`).join(""),k=this.series.map((M,w)=>M.values.map((ot,Ee)=>{const er=D.left+(M.values.length===1?r/2:Ee/(M.values.length-1)*r),Le=D.top+o-ot/t*o;return`<circle class="dot s${w%6}" cx="${er}" cy="${Le}" r="2.6"></circle>`}).join("")).join("");c=`${a}${h}${u}${k}${s}`}return c&&(p=l`<svg viewBox=${`0 0 ${be} ${fe}`} role="img" aria-label=${y}>${ae(c)}</svg>`),l`
      <div class="card" part="chart">
        ${this.title||this.subtitle?l`<div class="head">
              <span class="title">${this.title}</span>
              <span class="subtitle">${this.subtitle}</span>
            </div>`:d}
        <div class="plot">${p}</div>
        ${this.showLegend&&this.series.length?l`<div class="legend">
              ${this.type==="pie"?this.categories.map((h,u)=>l`<span class=${`legend-item s${u%6}`}>
                      <span class="swatch"></span>${h}
                    </span>`):this.series.map((h,u)=>l`<span class=${`legend-item s${u%6}`}>
                      <span class="swatch"></span>${h.label}
                    </span>`)}
            </div>`:d}
        <table class="sr-only">
          <caption>${this.title||"Chart data"}</caption>
          <thead>
            <tr><th>Category</th>${this.series.map(h=>l`<th>${h.label}</th>`)}</tr>
          </thead>
          <tbody>
            ${this.categories.map((h,u)=>l`<tr>
                <td>${h}</td>
                ${this.series.map(k=>l`<td>${k.values[u]??0}</td>`)}
              </tr>`)}
          </tbody>
        </table>
      </div>
    `}};le.styles=[b,v`
      :host {
        display: block;
      }
      .card {
        padding: var(--ui-space-4);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: var(--ui-space-3);
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
      }
      .subtitle {
        font-size: 11px;
        color: var(--ui-color-text-subtle);
      }
      svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .grid-line {
        stroke: var(--ui-color-border-subtle);
        stroke-width: 1;
      }
      .axis-label {
        fill: var(--ui-color-text-subtle);
        font-size: 10px;
        font-family: var(--ui-font-sans);
        font-variant-numeric: tabular-nums;
      }
      .line {
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .line.s0 {
        stroke: var(--ui-color-chart-1);
      }
      .line.s1 {
        stroke: var(--ui-color-chart-2);
      }
      .line.s2 {
        stroke: var(--ui-color-chart-3);
      }
      .line.s3 {
        stroke: var(--ui-color-chart-4);
      }
      .line.s4 {
        stroke: var(--ui-color-chart-5);
      }
      .line.s5 {
        stroke: var(--ui-color-chart-6);
      }
      .area.s0 {
        fill: var(--ui-color-chart-1);
        fill-opacity: 0.14;
      }
      .area.s1 {
        fill: var(--ui-color-chart-2);
        fill-opacity: 0.1;
      }
      .area.s2 {
        fill: var(--ui-color-chart-3);
        fill-opacity: 0.08;
      }
      .area.s3 {
        fill: var(--ui-color-chart-4);
        fill-opacity: 0.07;
      }
      .area.s4 {
        fill: var(--ui-color-chart-5);
        fill-opacity: 0.06;
      }
      .area.s5 {
        fill: var(--ui-color-chart-6);
        fill-opacity: 0.06;
      }
      .dot {
        stroke: var(--ui-color-surface);
        stroke-width: 1.5;
      }
      .dot.s0 {
        fill: var(--ui-color-chart-1);
      }
      .dot.s1 {
        fill: var(--ui-color-chart-2);
      }
      .dot.s2 {
        fill: var(--ui-color-chart-3);
      }
      .dot.s3 {
        fill: var(--ui-color-chart-4);
      }
      .dot.s4 {
        fill: var(--ui-color-chart-5);
      }
      .dot.s5 {
        fill: var(--ui-color-chart-6);
      }
      .bar.s0 {
        fill: var(--ui-color-chart-1);
      }
      .bar.s1 {
        fill: var(--ui-color-chart-2);
      }
      .bar.s2 {
        fill: var(--ui-color-chart-3);
      }
      .bar.s3 {
        fill: var(--ui-color-chart-4);
      }
      .bar.s4 {
        fill: var(--ui-color-chart-5);
      }
      .bar.s5 {
        fill: var(--ui-color-chart-6);
      }
      .slice.s0 {
        fill: var(--ui-color-chart-1);
      }
      .slice.s1 {
        fill: var(--ui-color-chart-2);
      }
      .slice.s2 {
        fill: var(--ui-color-chart-3);
      }
      .slice.s3 {
        fill: var(--ui-color-chart-4);
      }
      .slice.s4 {
        fill: var(--ui-color-chart-5);
      }
      .slice.s5 {
        fill: var(--ui-color-chart-6);
      }
      .donut-hole {
        fill: var(--ui-color-surface);
      }
      .donut-label {
        fill: var(--ui-color-text);
        font-family: var(--ui-font-sans);
        font-size: 18px;
        font-weight: 600;
        text-anchor: middle;
        font-variant-numeric: tabular-nums;
      }
      .donut-sub {
        fill: var(--ui-color-text-subtle);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        text-anchor: middle;
      }
      .plot {
        animation: plot-in var(--ui-duration-slow) var(--ui-ease-standard);
      }
      @keyframes plot-in {
        from {
          opacity: 0;
        }
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: var(--ui-space-3);
        padding-top: var(--ui-space-3);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .legend-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        color: var(--ui-color-text-muted);
      }
      .swatch {
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background: var(--ui-color-chart-1);
      }
      .legend-item.s1 .swatch {
        background: var(--ui-color-chart-2);
      }
      .legend-item.s2 .swatch {
        background: var(--ui-color-chart-3);
      }
      .legend-item.s3 .swatch {
        background: var(--ui-color-chart-4);
      }
      .legend-item.s4 .swatch {
        background: var(--ui-color-chart-5);
      }
      .legend-item.s5 .swatch {
        background: var(--ui-color-chart-6);
      }
      .empty {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 160px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
      }
      @media (prefers-reduced-motion: reduce) {
        .plot {
          animation: none;
        }
      }
    `];Je([n({reflect:!0})],le.prototype,"type",2);Je([n({attribute:!1})],le.prototype,"series",2);Je([n({attribute:!1})],le.prototype,"categories",2);Je([n()],le.prototype,"title",2);Je([n()],le.prototype,"subtitle",2);Je([n({type:Boolean,reflect:!0,attribute:"show-legend"})],le.prototype,"showLegend",2);Je([n({type:Boolean,reflect:!0,attribute:"show-grid"})],le.prototype,"showGrid",2);le=Je([g("d-chart")],le);var ps=Object.defineProperty,us=Object.getOwnPropertyDescriptor,re=(e,t,r,o)=>{for(var i=o>1?void 0:o?us(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ps(t,r,i),i};let K=class extends f{constructor(){super(...arguments),this.label="",this.placeholder="Type to search…",this.value="",this.options=[],this.disabled=!1,this.hint="",this.allowFree=!0,this.open=!1,this.activeIndex=0,this.query="",this.onDocumentPointer=e=>{e.composedPath().includes(this)||this.close()},this.onInput=e=>{const t=e.target;this.query=t.value,this.value=t.value,this.activeIndex=0,this.openPanel(),this.emit("d-input",{value:this.value})},this.onKey=e=>{e.key==="ArrowDown"?(e.preventDefault(),this.open?this.move(1):this.openPanel()):e.key==="ArrowUp"?(e.preventDefault(),this.move(-1)):e.key==="Enter"?this.open&&this.filtered[this.activeIndex]?(e.preventDefault(),this.pick(this.filtered[this.activeIndex])):this.allowFree&&this.value&&(this.emit("d-change",{value:this.value}),this.close()):e.key==="Escape"&&this.close()}}get normalized(){return this.options.map(e=>typeof e=="string"?{value:e,label:e}:{value:e.value,label:e.label??e.value})}get filtered(){const e=this.query.trim().toLowerCase();return e?this.normalized.filter(t=>t.label.toLowerCase().includes(e)||t.value.toLowerCase().includes(e)):this.normalized}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointer)}openPanel(){this.disabled||(this.open=!0,document.addEventListener("pointerdown",this.onDocumentPointer))}close(){this.open&&(this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer))}pick(e){this.value=e.value,this.query="",this.open=!1,this.emit("d-input",{value:this.value}),this.emit("d-change",{value:this.value}),this.renderRoot.querySelector("input")?.focus()}move(e){const t=this.filtered.length;t&&(this.activeIndex=(this.activeIndex+e+t)%t)}highlight(e){const t=this.query.trim();if(!t)return e;const r=e.toLowerCase().indexOf(t.toLowerCase());return r<0?e:l`${e.slice(0,r)}<mark>${e.slice(r,r+t.length)}</mark>${e.slice(r+t.length)}`}render(){const e=this.filtered;return l`
      ${this.label?l`<span class="label">${this.label}</span>`:d}
      <div class="field" part="field">
        <span class="icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle><path d="m16.5 16.5 4 4"></path>
          </svg>
        </span>
        <input
          part="input"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="d-autocomplete-list"
          aria-activedescendant=${this.open&&e[this.activeIndex]?`d-ac-${this.activeIndex}`:d}
          .value=${this.query||this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          @input=${this.onInput}
          @focus=${()=>this.openPanel()}
          @keydown=${this.onKey}
        />
      </div>
      ${this.open?l`<div class="panel" role="listbox" id="d-autocomplete-list" part="panel">
            ${e.length?e.map((t,r)=>l`<button
                    class="option"
                    id=${`d-ac-${r}`}
                    type="button"
                    role="option"
                    data-active=${r===this.activeIndex?"true":"false"}
                    aria-selected=${t.value===this.value?"true":"false"}
                    @pointerenter=${()=>this.activeIndex=r}
                    @click=${()=>this.pick(t)}
                  >${this.highlight(t.label)}</button>`):l`<div class="empty">No matches</div>`}
          </div>`:d}
      ${this.hint?l`<div class="hint">${this.hint}</div>`:d}
    `}};K.styles=[b,v`
      :host {
        position: relative;
        display: block;
        min-width: 0;
      }
      .label {
        display: block;
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .field {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      input {
        flex: 1;
        min-width: 0;
        height: 100%;
        border: 0;
        padding: 0;
        background: transparent;
        font-size: 13px;
        outline: none;
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      .icon {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        right: 0;
        max-height: 248px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        transform-origin: top center;
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .option[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
        color: var(--ui-color-primary);
      }
      .option mark {
        background: transparent;
        color: var(--ui-color-primary);
        font-weight: 600;
      }
      .empty {
        padding: 10px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
        text-align: center;
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        color: var(--ui-color-text-subtle);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `];re([n()],K.prototype,"label",2);re([n()],K.prototype,"placeholder",2);re([n()],K.prototype,"value",2);re([n({attribute:!1})],K.prototype,"options",2);re([n({type:Boolean,reflect:!0})],K.prototype,"disabled",2);re([n()],K.prototype,"hint",2);re([n({type:Boolean,attribute:"allow-free"})],K.prototype,"allowFree",2);re([x()],K.prototype,"open",2);re([x()],K.prototype,"activeIndex",2);re([x()],K.prototype,"query",2);K=re([g("d-autocomplete")],K);var hs=Object.defineProperty,vs=Object.getOwnPropertyDescriptor,U=(e,t,r,o)=>{for(var i=o>1?void 0:o?vs(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&hs(t,r,i),i};let E=class extends f{constructor(){super(...arguments),this.label="",this.value=0,this.min=-1/0,this.max=1/0,this.step=1,this.precision=0,this.unit="",this.hint="",this.disabled=!1,this.invalid=!1,this.draft="",this.onInput=e=>{this.draft=e.target.value,this.emit("d-input",{value:Number(this.draft)})},this.onBlur=()=>{if(this.draft.trim()===""){this.commit(0);return}const e=Number(this.draft);this.commit(Number.isFinite(e)?e:this.value)},this.onKey=e=>{e.key==="ArrowUp"?(e.preventDefault(),this.stepBy(1)):e.key==="ArrowDown"?(e.preventDefault(),this.stepBy(-1)):e.key==="PageUp"?(e.preventDefault(),this.stepBy(10)):e.key==="PageDown"?(e.preventDefault(),this.stepBy(-10)):e.key==="Home"?(e.preventDefault(),this.commit(this.min===-1/0?0:this.min)):e.key==="End"?(e.preventDefault(),this.commit(this.max===1/0?0:this.max)):e.key==="Enter"&&this.onBlur()}}willUpdate(e){e.has("value")&&(this.draft=this.format(this.value))}format(e){return Number.isFinite(e)?e.toFixed(Math.max(0,this.precision)):""}clamp(e){const t=Math.min(this.max,Math.max(this.min,e)),r=10**Math.max(0,this.precision);return Math.round(t*r)/r}commit(e,t=!1){const r=this.clamp(e);this.value=r,this.draft=this.format(r),t||this.emit("d-change",{value:r})}stepBy(e){this.disabled||this.commit((Number(this.draft)||0)+e*this.step)}render(){const e=this.value<=this.min,t=this.value>=this.max;return l`
      ${this.label?l`<span class="label">${this.label}</span>`:d}
      <div class="field" part="field">
        <button type="button" aria-label="Decrease" ?disabled=${this.disabled||e} @click=${()=>this.stepBy(-1)}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
        </button>
        <input
          part="input"
          type="text"
          inputmode="decimal"
          role="spinbutton"
          aria-valuemin=${this.min===-1/0?d:this.min}
          aria-valuemax=${this.max===1/0?d:this.max}
          aria-valuenow=${this.value}
          aria-invalid=${this.invalid?"true":"false"}
          .value=${this.draft}
          ?disabled=${this.disabled}
          @input=${this.onInput}
          @blur=${this.onBlur}
          @keydown=${this.onKey}
        />
        <button type="button" aria-label="Increase" ?disabled=${this.disabled||t} @click=${()=>this.stepBy(1)}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
        </button>
        ${this.unit?l`<span class="unit">${this.unit}</span>`:d}
      </div>
      ${this.hint?l`<div class="hint">${this.hint}</div>`:d}
    `}};E.styles=[b,v`
      :host {
        display: inline-block;
        min-width: 0;
      }
      .label {
        display: flex;
        justify-content: space-between;
        gap: var(--ui-space-2);
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .field {
        display: inline-flex;
        align-items: center;
        height: var(--ui-layout-desktop-control);
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        overflow: hidden;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([invalid]) .field {
        border-color: var(--ui-color-danger);
      }
      :host([invalid]) .field:focus-within {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-danger) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 100%;
        flex: none;
        color: var(--ui-color-text-muted);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      button:active:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 9%, transparent);
      }
      button:disabled {
        color: var(--ui-color-text-subtle);
        opacity: 0.45;
      }
      input {
        width: 58px;
        height: 100%;
        border: 0;
        border-left: 1px solid var(--ui-color-border-subtle);
        border-right: 1px solid var(--ui-color-border-subtle);
        padding: 0 6px;
        background: transparent;
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        text-align: center;
        outline: none;
      }
      input::-webkit-outer-spin-button,
      input::-webkit-inner-spin-button {
        appearance: none;
        margin: 0;
      }
      .unit {
        padding: 0 8px 0 6px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        color: var(--ui-color-text-subtle);
      }
      :host([invalid]) .hint {
        color: var(--ui-color-danger);
      }
    `];U([n()],E.prototype,"label",2);U([n({type:Number})],E.prototype,"value",2);U([n({type:Number})],E.prototype,"min",2);U([n({type:Number})],E.prototype,"max",2);U([n({type:Number})],E.prototype,"step",2);U([n({type:Number})],E.prototype,"precision",2);U([n()],E.prototype,"unit",2);U([n()],E.prototype,"hint",2);U([n({type:Boolean,reflect:!0})],E.prototype,"disabled",2);U([n({type:Boolean,reflect:!0})],E.prototype,"invalid",2);U([x()],E.prototype,"draft",2);E=U([g("d-input-number")],E);var gs=Object.defineProperty,bs=Object.getOwnPropertyDescriptor,Ae=(e,t,r,o)=>{for(var i=o>1?void 0:o?bs(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&gs(t,r,i),i};let Q=class extends f{constructor(){super(...arguments),this.label="",this.placeholder="Select a path…",this.options=[],this.value=[],this.separator=" / ",this.disabled=!1,this.open=!1,this.active=[],this.onDocumentPointer=e=>{e.composedPath().includes(this)||this.close()}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointer)}openPanel(){this.disabled||(this.open=!0,this.active=[...this.value],document.addEventListener("pointerdown",this.onDocumentPointer),requestAnimationFrame(()=>{const e=this.active.length?this.active.length-1:0;this.renderRoot.querySelector(`.column[data-col="${e}"] .option[aria-selected="true"], .column[data-col="${e}"] .option`)?.focus()}))}close(){this.open&&(this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),this.renderRoot.querySelector(".trigger")?.focus())}choose(e,t){if(!e.disabled){if(this.active=[...this.active.slice(0,t),e.value],e.children?.length){requestAnimationFrame(()=>{this.renderRoot.querySelector(`.column[data-col="${t+1}"] .option`)?.focus()});return}this.value=[...this.active],this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),this.emit("d-change",{value:this.value,options:this.resolve(this.value)}),this.renderRoot.querySelector(".trigger")?.focus()}}resolve(e){const t=[];let r=this.options;return e.forEach(o=>{const i=r.find(a=>a.value===o);i&&(t.push(i),r=i.children??[])}),t}onColumnKey(e,t,r){const o=Array.from(this.renderRoot.querySelectorAll(`.column[data-col="${t}"] .option`)),i=o.indexOf(e.target);if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const a=Math.max(0,Math.min(o.length-1,i+(e.key==="ArrowDown"?1:-1)));o[a]?.focus()}else if(e.key==="ArrowRight"){const a=r[i];a?.children?.length&&(e.preventDefault(),this.active=[...this.active.slice(0,t),a.value],requestAnimationFrame(()=>{this.renderRoot.querySelector(`.column[data-col="${t+1}"] .option`)?.focus()}))}else if(e.key==="ArrowLeft"&&t>0)e.preventDefault(),requestAnimationFrame(()=>{this.renderRoot.querySelector(`.column[data-col="${t-1}"] .option[aria-selected="true"]`)?.focus()});else if(e.key==="Enter"||e.key===" "){e.preventDefault();const a=r[i];a&&this.choose(a,t)}else e.key==="Escape"&&this.close()}render(){const e=this.resolve(this.value),t=[this.options];return this.active.forEach((r,o)=>{const i=t[o]?.find(a=>a.value===r);i?.children?.length&&t.push(i.children)}),l`
      ${this.label?l`<span class="label">${this.label}</span>`:d}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="tree"
        aria-expanded=${this.open?"true":"false"}
        ?disabled=${this.disabled}
        @click=${()=>this.open?this.close():this.openPanel()}
      >
        <span class="value ${e.length?"":"placeholder"}">
          ${e.length?e.map(r=>r.label).join(this.separator):this.placeholder}
        </span>
        <span class="chevron">${ae(ni(12))}</span>
      </button>
      ${this.open?l`<div class="panel" role="tree" part="panel">
            ${t.map((r,o)=>l`<div class="column" data-col=${o} role="group">
                ${r.map(i=>l`<button
                    class="option"
                    type="button"
                    role="treeitem"
                    aria-selected=${this.active[o]===i.value?"true":"false"}
                    aria-expanded=${i.children?.length?this.active[o]===i.value?"true":"false":d}
                    ?disabled=${i.disabled}
                    @click=${()=>this.choose(i,o)}
                    @keydown=${a=>this.onColumnKey(a,o,r)}
                  >
                    <span>${i.label}</span>
                    ${i.children?.length?l`<span class="arrow">›</span>`:this.active[o]===i.value?l`<span class="check">✓</span>`:d}
                  </button>`)}
              </div>`)}
          </div>`:d}
    `}};Q.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
        min-width: 200px;
      }
      .label {
        display: block;
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .trigger:hover {
        border-color: var(--ui-color-border-strong);
      }
      .trigger[aria-expanded='true'],
      .trigger:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([disabled]) .trigger {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .trigger[aria-expanded='true'] .chevron {
        transform: rotate(180deg);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        display: flex;
        min-width: 100%;
        max-width: 520px;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .column {
        width: 176px;
        max-height: 252px;
        overflow: auto;
        padding-right: 4px;
        border-right: 1px solid var(--ui-color-border-subtle);
      }
      .column:last-child {
        border-right: 0;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        width: 100%;
        height: 30px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 13px;
        text-align: left;
        color: var(--ui-color-text);
      }
      .option:hover:not(:disabled),
      .option:focus-visible {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        outline: none;
      }
      .option[aria-selected='true'] {
        color: var(--ui-color-primary);
        background: color-mix(in srgb, var(--ui-color-primary) 8%, transparent);
        font-weight: 500;
      }
      .option:disabled {
        opacity: 0.4;
      }
      .option .arrow {
        color: var(--ui-color-text-subtle);
      }
      .option .check {
        width: 14px;
        height: 14px;
        color: var(--ui-color-primary);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `];Ae([n()],Q.prototype,"label",2);Ae([n()],Q.prototype,"placeholder",2);Ae([n({attribute:!1})],Q.prototype,"options",2);Ae([n({attribute:!1})],Q.prototype,"value",2);Ae([n()],Q.prototype,"separator",2);Ae([n({type:Boolean,reflect:!0})],Q.prototype,"disabled",2);Ae([x()],Q.prototype,"open",2);Ae([x()],Q.prototype,"active",2);Q=Ae([g("d-cascader")],Q);var fs=Object.defineProperty,ms=Object.getOwnPropertyDescriptor,et=(e,t,r,o)=>{for(var i=o>1?void 0:o?ms(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&fs(t,r,i),i};let de=class extends f{constructor(){super(...arguments),this.label="",this.placeholder="Select a node…",this.options=[],this.value="",this.disabled=!1,this.open=!1,this.expanded=new Set,this.onDocumentPointer=e=>{e.composedPath().includes(this)||this.close()}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointer)}flatten(){const e=[],t=(r,o,i)=>{r.forEach(a=>{e.push({node:a,depth:o,parent:i}),a.children?.length&&this.expanded.has(a.id)&&t(a.children,o+1,a.id)})};return t(this.options,0),e}findLabel(e,t){for(const r of e){if(r.id===t)return r;if(r.children){const o=this.findLabel(r.children,t);if(o)return o}}}expandAncestors(e){const t=[],r=(o,i)=>{for(const a of o){if(a.id===e)return t.push(...i),!0;if(a.children?.length&&r(a.children,[...i,a.id]))return!0}return!1};r(this.options,[]),this.expanded=new Set([...this.expanded,...t])}openPanel(){this.disabled||(this.open=!0,this.expandAncestors(this.value),document.addEventListener("pointerdown",this.onDocumentPointer),requestAnimationFrame(()=>{this.renderRoot.querySelector(`.row[data-id="${this.value}"]`)?.focus()}))}close(){this.open&&(this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),this.renderRoot.querySelector(".trigger")?.focus())}toggle(e){const t=new Set(this.expanded);t.has(e)?t.delete(e):t.add(e),this.expanded=t}select(e){e.disabled||(this.value=e.id,this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),this.emit("d-change",{value:e.id,node:e}),this.renderRoot.querySelector(".trigger")?.focus())}focusRow(e){requestAnimationFrame(()=>{this.renderRoot.querySelector(`.row[data-id="${e}"]`)?.focus()})}onKey(e,t,r){const o=t[r];if(o)if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const i=Math.max(0,Math.min(t.length-1,r+(e.key==="ArrowDown"?1:-1)));this.focusRow(t[i].node.id)}else e.key==="Home"||e.key==="End"?(e.preventDefault(),this.focusRow(t[e.key==="Home"?0:t.length-1].node.id)):e.key==="ArrowRight"?(e.preventDefault(),o.node.children?.length&&!this.expanded.has(o.node.id)?this.toggle(o.node.id):o.node.children?.length&&this.focusRow(o.node.children[0].id)):e.key==="ArrowLeft"?(e.preventDefault(),o.node.children?.length&&this.expanded.has(o.node.id)?this.toggle(o.node.id):o.parent&&this.focusRow(o.parent)):e.key==="Enter"||e.key===" "?(e.preventDefault(),this.select(o.node)):e.key==="Escape"&&this.close()}render(){const e=this.flatten(),t=this.findLabel(this.options,this.value);return l`
      ${this.label?l`<span class="label">${this.label}</span>`:d}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="tree"
        aria-expanded=${this.open?"true":"false"}
        ?disabled=${this.disabled}
        @click=${()=>this.open?this.close():this.openPanel()}
      >
        <span class="value ${t?"":"placeholder"}">${t?.label??this.placeholder}</span>
        <span class="chevron">${ae(ni(12))}</span>
      </button>
      ${this.open?l`<div class="panel" role="tree" part="panel">
            ${e.map(({node:r,depth:o},i)=>{const a=!!r.children?.length,s=this.expanded.has(r.id);return l`<div
                class="row"
                role="treeitem"
                data-id=${r.id}
                data-disabled=${r.disabled?"true":"false"}
                aria-level=${o+1}
                aria-selected=${this.value===r.id?"true":"false"}
                aria-expanded=${a?s?"true":"false":d}
                tabindex=${this.value===r.id||!this.value&&i===0?0:-1}
                style=${`--depth:${o}`}
                @click=${()=>this.select(r)}
                @keydown=${p=>this.onKey(p,e,i)}
              >
                ${a?l`<span
                      class=${`toggle ${s?"open":""}`}
                      role="button"
                      tabindex="-1"
                      aria-label=${s?"Collapse":"Expand"}
                      @click=${p=>{p.stopPropagation(),this.toggle(r.id)}}
                    >▸</span>`:l`<span class="spacer"></span>`}
                <span class="folder">${a?"▣":"·"}</span>
                <span class="text">${r.label}</span>
                ${this.value===r.id?l`<span class="check">✓</span>`:d}
              </div>`})}
          </div>`:d}
    `}};de.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
        min-width: 200px;
      }
      .label {
        display: block;
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        font-size: 13px;
        text-align: left;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .trigger:hover {
        border-color: var(--ui-color-border-strong);
      }
      .trigger[aria-expanded='true'],
      .trigger:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([disabled]) .trigger {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .placeholder {
        color: var(--ui-color-text-subtle);
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .trigger[aria-expanded='true'] .chevron {
        transform: rotate(180deg);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        width: 100%;
        max-height: 260px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .row {
        display: flex;
        align-items: center;
        gap: 4px;
        height: 30px;
        padding-right: 8px;
        padding-left: calc(6px + var(--depth, 0) * 16px);
        border-radius: 6px;
        font-size: 13px;
        color: var(--ui-color-text);
        cursor: default;
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .row[aria-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .row[data-disabled='true'] {
        opacity: 0.4;
      }
      .row:focus-visible {
        outline-offset: -2px;
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .toggle.open {
        transform: rotate(90deg);
      }
      .spacer {
        width: 16px;
        flex: none;
      }
      .folder {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .text {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .check {
        flex: none;
        color: var(--ui-color-primary);
        font-size: 12px;
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `];et([n()],de.prototype,"label",2);et([n()],de.prototype,"placeholder",2);et([n({attribute:!1})],de.prototype,"options",2);et([n()],de.prototype,"value",2);et([n({type:Boolean,reflect:!0})],de.prototype,"disabled",2);et([x()],de.prototype,"open",2);et([x()],de.prototype,"expanded",2);de=et([g("d-tree-select")],de);var xs=Object.defineProperty,ys=Object.getOwnPropertyDescriptor,$t=(e,t,r,o)=>{for(var i=o>1?void 0:o?ys(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&xs(t,r,i),i};const ws=["#5b4bdc","#7367f0","#8f55ea","#ee3d88","#cf470f","#f7bc1f","#0d8672","#0b669e"];let we=class extends f{constructor(){super(...arguments),this.label="",this.value="#5b4bdc",this.presets=ws,this.disabled=!1,this.open=!1,this.draft="",this.onDocumentPointer=e=>{e.composedPath().includes(this)||this.close()},this.onHex=e=>{const t=e.target;this.draft=t.value,/^#[0-9a-f]{6}$/i.test(t.value)&&this.pick(t.value)}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointer)}openPanel(){this.disabled||(this.open=!0,this.draft=this.value,document.addEventListener("pointerdown",this.onDocumentPointer))}close(){this.open&&(this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),this.renderRoot.querySelector(".trigger")?.focus())}pick(e){this.value=e,this.draft=e,this.emit("d-change",{value:e})}render(){return l`
      ${this.label?l`<span class="label">${this.label}</span>`:d}
      <button
        class="trigger"
        type="button"
        part="trigger"
        aria-haspopup="dialog"
        aria-expanded=${this.open?"true":"false"}
        ?disabled=${this.disabled}
        style=${`--picked:${this.value}`}
        @click=${()=>this.open?this.close():this.openPanel()}
      >
        <span class="swatch"></span>
        <span class="hex">${this.value}</span>
      </button>
      ${this.open?l`<div class="panel" role="dialog" aria-label="Choose color" part="panel">
            <div class="grid">
              ${this.presets.map(e=>l`<button
                  class="preset"
                  type="button"
                  aria-label=${e}
                  aria-selected=${this.value.toLowerCase()===e.toLowerCase()?"true":"false"}
                  style=${`background:${e}`}
                  @click=${()=>this.pick(e)}
                ></button>`)}
            </div>
            <div class="custom">
              <input type="color" aria-label="Custom color" .value=${this.value} @input=${e=>this.pick(e.target.value)} />
              <input type="text" aria-label="Hex value" .value=${this.draft} maxlength="7" @input=${this.onHex} />
            </div>
          </div>`:d}
    `}};we.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
        min-width: 0;
      }
      .label {
        display: block;
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: var(--ui-layout-desktop-control);
        padding: 0 10px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        font-size: 13px;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .trigger:hover {
        border-color: var(--ui-color-border-strong);
      }
      .trigger[aria-expanded='true'],
      .trigger:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([disabled]) .trigger {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      .swatch {
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 5px;
        border: 1px solid color-mix(in srgb, var(--ui-color-text) 14%, transparent);
        background: var(--picked, var(--ui-color-primary));
      }
      .hex {
        font-family: var(--ui-font-mono);
        font-size: 12px;
        color: var(--ui-color-text-muted);
        text-transform: uppercase;
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 6px);
        left: 0;
        width: 216px;
        padding: 10px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }
      .preset {
        position: relative;
        height: 30px;
        border-radius: 7px;
        border: 1px solid color-mix(in srgb, var(--ui-color-text) 10%, transparent);
        transition: transform var(--ui-duration-hover) var(--ui-ease-spring);
      }
      .preset:hover {
        transform: translateY(-1px) scale(1.04);
      }
      .preset:active {
        transform: scale(0.96);
      }
      .preset[aria-selected='true']::after {
        content: '✓';
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ui-color-primary-on);
        font-size: 13px;
        text-shadow: 0 1px 3px rgb(0 0 0 / 0.4);
      }
      .custom {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .custom input[type='color'] {
        width: 26px;
        height: 26px;
        padding: 0;
        border: 1px solid var(--ui-color-border);
        border-radius: 6px;
        background: transparent;
        cursor: pointer;
      }
      .custom input[type='text'] {
        flex: 1;
        min-width: 0;
        height: 26px;
        padding: 0 7px;
        border: 1px solid var(--ui-color-border);
        border-radius: 6px;
        background: var(--ui-color-surface);
        font-family: var(--ui-font-mono);
        font-size: 11px;
        outline: none;
      }
      .custom input[type='text']:focus {
        border-color: var(--ui-color-primary);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `];$t([n()],we.prototype,"label",2);$t([n()],we.prototype,"value",2);$t([n({attribute:!1})],we.prototype,"presets",2);$t([n({type:Boolean,reflect:!0})],we.prototype,"disabled",2);$t([x()],we.prototype,"open",2);$t([x()],we.prototype,"draft",2);we=$t([g("d-color-picker")],we);var ks=Object.defineProperty,$s=Object.getOwnPropertyDescriptor,H=(e,t,r,o)=>{for(var i=o>1?void 0:o?$s(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&ks(t,r,i),i};let L=class extends f{constructor(){super(...arguments),this.label="",this.placeholder="Write a comment… use @ to mention",this.value="",this.options=[],this.rows=3,this.maxLength=0,this.disabled=!1,this.open=!1,this.query="",this.start=-1,this.activeIndex=0,this.onInput=e=>{const t=e.target;this.value=t.value;const r=t.selectionStart??t.value.length,o=t.value.slice(0,r),i=/@([\p{L}\p{N}._-]*)$/u.exec(o);i?(this.open=!0,this.start=r-i[0].length,this.query=i[1],this.activeIndex=0):this.open=!1,this.emit("d-input",{value:this.value})},this.onKey=e=>{if(!this.open)return;const t=this.filtered;if(e.key==="ArrowDown")e.preventDefault(),this.activeIndex=(this.activeIndex+1)%Math.max(1,t.length);else if(e.key==="ArrowUp")e.preventDefault(),this.activeIndex=(this.activeIndex-1+t.length)%Math.max(1,t.length);else if(e.key==="Enter"){e.preventDefault();const r=t[this.activeIndex];r&&this.choose(r)}else e.key==="Escape"&&(this.open=!1)}}get filtered(){const e=this.query.toLowerCase();return this.options.filter(t=>!e||t.label.toLowerCase().includes(e)||t.value.toLowerCase().includes(e))}choose(e){if(this.start<0)return;const t=this.value.slice(0,this.start),r=this.value.slice(this.start+1+this.query.length),o=`@${e.label} `;this.value=`${t}${o}${r}`,this.open=!1,this.start=-1;const i=t.length+o.length;requestAnimationFrame(()=>{const a=this.renderRoot.querySelector("textarea");a&&(a.focus(),a.setSelectionRange(i,i))}),this.emit("d-change",{value:this.value,mention:e})}render(){const e=this.filtered;return l`
      ${this.label||this.maxLength?l`<span class="label">
            <span>${this.label}</span>
            ${this.maxLength?l`<span class="count">${this.value.length}/${this.maxLength}</span>`:d}
          </span>`:d}
      <div class="field" part="field">
        <textarea
          part="input"
          rows=${this.rows}
          .value=${this.value}
          placeholder=${this.placeholder}
          maxlength=${this.maxLength||d}
          ?disabled=${this.disabled}
          aria-expanded=${this.open?"true":"false"}
          aria-controls="d-mentions-list"
          @input=${this.onInput}
          @keydown=${this.onKey}
        ></textarea>
      </div>
      ${this.open?l`<div class="panel" id="d-mentions-list" role="listbox" part="panel">
            ${e.length?e.map((t,r)=>l`<button
                    class="option"
                    type="button"
                    role="option"
                    aria-selected=${r===this.activeIndex?"true":"false"}
                    data-active=${r===this.activeIndex?"true":"false"}
                    @pointerenter=${()=>this.activeIndex=r}
                    @click=${()=>this.choose(t)}
                  >
                    <span class="avatar">${t.label.slice(0,1).toUpperCase()}</span>
                    <span class="copy"><strong>${t.label}</strong><span>${t.description??t.value}</span></span>
                  </button>`):l`<div class="option">No matches</div>`}
          </div>`:d}
      <div class="hint">Type @ to mention a teammate</div>
    `}};L.styles=[b,v`
      :host {
        position: relative;
        display: block;
        min-width: 0;
      }
      .label {
        display: flex;
        justify-content: space-between;
        gap: var(--ui-space-2);
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .count {
        font-weight: 400;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .field {
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      textarea {
        display: block;
        width: 100%;
        min-height: 64px;
        max-height: 160px;
        padding: 8px 10px;
        border: 0;
        border-radius: inherit;
        background: transparent;
        font-size: 13px;
        line-height: 1.55;
        resize: vertical;
        outline: none;
      }
      textarea::placeholder {
        color: var(--ui-color-text-subtle);
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        top: calc(100% + 4px);
        left: 0;
        width: 232px;
        max-height: 220px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.99);
        }
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 5px 7px;
        border-radius: 6px;
        text-align: left;
      }
      .option[data-active='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 9%, transparent);
      }
      .avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        flex: none;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, var(--ui-color-surface));
        color: var(--ui-color-primary);
        font-size: 10px;
        font-weight: 600;
      }
      .copy {
        min-width: 0;
      }
      .copy strong {
        display: block;
        font-size: 12px;
        font-weight: 500;
      }
      .copy span {
        display: block;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        color: var(--ui-color-text-subtle);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `];H([n()],L.prototype,"label",2);H([n()],L.prototype,"placeholder",2);H([n()],L.prototype,"value",2);H([n({attribute:!1})],L.prototype,"options",2);H([n({type:Number})],L.prototype,"rows",2);H([n({type:Number})],L.prototype,"maxLength",2);H([n({type:Boolean,reflect:!0})],L.prototype,"disabled",2);H([x()],L.prototype,"open",2);H([x()],L.prototype,"query",2);H([x()],L.prototype,"start",2);H([x()],L.prototype,"activeIndex",2);L=H([g("d-mentions")],L);var zs=Object.defineProperty,Ds=Object.getOwnPropertyDescriptor,ie=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ds(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&zs(t,r,i),i};let Nt=class extends f{constructor(){super(...arguments),this.layout="vertical",this.labelWidth=120,this.gap=20}render(){return l`<form part="form" style=${`--form-gap:${this.gap}px`} @submit=${e=>e.preventDefault()}>
      <slot></slot>
    </form>`}};Nt.styles=[b,v`
      :host {
        display: block;
      }
      form {
        display: grid;
        gap: var(--form-gap, var(--ui-space-5));
        margin: 0;
      }
      :host([layout='horizontal']) form {
        gap: var(--ui-space-4);
      }
      ::slotted(d-form-item) {
        min-width: 0;
      }
    `];ie([n({reflect:!0})],Nt.prototype,"layout",2);ie([n({type:Number,attribute:"label-width"})],Nt.prototype,"labelWidth",2);ie([n({type:Number})],Nt.prototype,"gap",2);Nt=ie([g("d-form")],Nt);let ke=class extends f{constructor(){super(...arguments),this.label="",this.hint="",this.error="",this.required=!1,this.layout="vertical",this.labelWidth=120}render(){return l`<div
      class=${`item ${this.layout==="horizontal"?"horizontal":""}`}
      style=${`--label-width:${this.labelWidth}px`}
    >
      ${this.label?l`<span class="label" part="label">
            ${this.label}
            ${this.required?l`<span class="required" aria-hidden="true">*</span>`:d}
          </span>`:d}
      <div class="control" part="control">
        <slot></slot>
        ${this.error?l`<div class="help error" role="alert">${this.error}</div>`:this.hint?l`<div class="help">${this.hint}</div>`:d}
      </div>
    </div>`}};ke.styles=[b,v`
      :host {
        display: block;
        min-width: 0;
      }
      .item {
        display: grid;
        gap: 6px;
        min-width: 0;
      }
      .item.horizontal {
        grid-template-columns: var(--label-width, 120px) minmax(0, 1fr);
        align-items: start;
        column-gap: var(--ui-space-4);
      }
      .label {
        display: flex;
        align-items: baseline;
        gap: 4px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .item.horizontal .label {
        justify-content: flex-end;
        padding-top: 7px;
        text-align: right;
      }
      .required {
        color: var(--ui-color-danger);
      }
      .control {
        min-width: 0;
      }
      .help {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        color: var(--ui-color-text-subtle);
      }
      .help.error {
        color: var(--ui-color-danger);
      }
      .help.error::before {
        content: '! ';
        font-weight: 700;
      }
    `];ie([n()],ke.prototype,"label",2);ie([n()],ke.prototype,"hint",2);ie([n()],ke.prototype,"error",2);ie([n({type:Boolean,reflect:!0})],ke.prototype,"required",2);ie([n({reflect:!0})],ke.prototype,"layout",2);ie([n({type:Number,attribute:"label-width"})],ke.prototype,"labelWidth",2);ke=ie([g("d-form-item")],ke);var Ms=Object.defineProperty,Cs=Object.getOwnPropertyDescriptor,zt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Cs(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ms(t,r,i),i};let $e=class extends f{constructor(){super(...arguments),this.items=[],this.loading=!1,this.loadable=!1,this.loadText="Load more",this.emptyText="No items yet",this.loadingMore=!1}initials(e){return e.split(/\s+/).slice(0,2).map(t=>t.slice(0,1).toUpperCase()).join("")}render(){return l`
      <div class="card" part="card">
        ${this.loading?Array.from({length:4}).map(()=>l`<div class="skeleton">
                <span class="circle"></span>
                <span class="lines"><span class="line" style="width:52%"></span><span class="line short"></span></span>
              </div>`):d}
        ${!this.loading&&this.items.length===0?l`<div class="empty">${this.emptyText}</div>`:d}
        ${this.loading?d:this.items.map((e,t)=>l`<div class="row" part="item" data-index=${t}>
                ${e.avatar?l`<span class="avatar">${this.initials(e.avatar)}</span>`:d}
                <span class="body">
                  <span class="title">${e.title}</span>
                  ${e.description?l`<span class="desc">${e.description}</span>`:d}
                </span>
                ${e.meta?l`<span class="meta">${e.meta}</span>`:d}
                ${e.actions?.length?l`<span class="actions">
                      ${e.actions.map(r=>l`<button
                          class=${r.danger?"danger":""}
                          type="button"
                          @click=${()=>this.emit("d-action",{id:e.id,action:r})}
                        >${r.label}</button>`)}
                    </span>`:d}
              </div>`)}
        ${this.loadable&&!this.loading?l`<div class="more">
              <button type="button" ?disabled=${this.loadingMore} @click=${()=>this.emit("d-load-more",{})}>
                ${this.loadingMore?"Loading…":this.loadText}
              </button>
            </div>`:d}
      </div>
    `}};$e.styles=[b,v`
      :host {
        display: block;
      }
      .card {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .row {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        min-height: var(--ui-layout-desktop-row);
        padding: 10px var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-separator);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 2.5%, transparent);
      }
      .avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        flex: none;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, var(--ui-color-surface));
        color: var(--ui-color-primary);
        font-size: 11px;
        font-weight: 600;
      }
      .body {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: var(--ui-color-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .desc {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        color: var(--ui-color-text-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .meta {
        flex: none;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .actions {
        display: flex;
        gap: 2px;
        flex: none;
        opacity: 0;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:hover .actions,
      .actions:focus-within {
        opacity: 1;
      }
      .actions button {
        height: 26px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 11px;
        color: var(--ui-color-text-muted);
      }
      .actions button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .actions button.danger {
        color: var(--ui-color-danger);
      }
      .actions button.danger:hover {
        background: color-mix(in srgb, var(--ui-color-danger) 9%, transparent);
      }
      .skeleton {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        padding: 14px var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .skeleton:last-child {
        border-bottom: 0;
      }
      .circle,
      .line {
        border-radius: 5px;
        background: linear-gradient(
          90deg,
          var(--ui-color-surface-muted),
          color-mix(in srgb, var(--ui-color-text) 6%, var(--ui-color-surface-muted)),
          var(--ui-color-surface-muted)
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      .circle {
        width: 30px;
        height: 30px;
        border-radius: var(--ui-radius-full);
      }
      .lines {
        flex: 1;
        display: grid;
        gap: 6px;
      }
      .line {
        height: 9px;
      }
      .line.short {
        width: 38%;
      }
      @keyframes shimmer {
        to {
          background-position: -200% 0;
        }
      }
      .empty {
        padding: 40px 16px;
        text-align: center;
        font-size: 13px;
        color: var(--ui-color-text-muted);
      }
      .more {
        display: flex;
        justify-content: center;
        padding: 10px;
        border-top: 1px solid var(--ui-color-separator);
      }
      .more button {
        height: 30px;
        padding: 0 14px;
        border-radius: var(--ui-radius-control);
        font-size: 12px;
        color: var(--ui-color-primary);
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      .more button:hover {
        background: color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
      }
      .more button:disabled {
        opacity: 0.5;
      }
      @media (prefers-reduced-motion: reduce) {
        .circle,
        .line {
          animation: none;
        }
      }
    `];zt([n({attribute:!1})],$e.prototype,"items",2);zt([n({type:Boolean,reflect:!0})],$e.prototype,"loading",2);zt([n({type:Boolean,reflect:!0})],$e.prototype,"loadable",2);zt([n({attribute:"load-text"})],$e.prototype,"loadText",2);zt([n({attribute:"empty-text"})],$e.prototype,"emptyText",2);zt([n({type:Boolean,attribute:"loading-more"})],$e.prototype,"loadingMore",2);$e=zt([g("d-list")],$e);var js=Object.defineProperty,Ps=Object.getOwnPropertyDescriptor,xr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ps(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&js(t,r,i),i};let bt=class extends f{constructor(){super(...arguments),this.items=[],this.activeKeys=[],this.accordion=!1,this.active=new Set}willUpdate(e){e.has("activeKeys")&&(this.active=new Set(this.activeKeys))}toggle(e){if(e.disabled)return;const t=new Set(this.active);t.has(e.id)?t.delete(e.id):(this.accordion&&t.clear(),t.add(e.id)),this.active=t,this.activeKeys=[...t],this.emit("d-change",{activeKeys:this.activeKeys})}onKey(e,t){const r=Array.from(this.renderRoot.querySelectorAll(".head:not(:disabled)")),o=r.indexOf(e.target);if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const i=Math.max(0,Math.min(r.length-1,o+(e.key==="ArrowDown"?1:-1)));r[i]?.focus()}else if(e.key==="Home"||e.key==="End")e.preventDefault(),r[e.key==="Home"?0:r.length-1]?.focus();else if(e.key==="Enter"||e.key===" "){e.preventDefault();const i=this.items[t];i&&this.toggle(i)}}render(){return l`
      <div class="wrap" part="collapse">
        ${this.items.map((e,t)=>{const r=this.active.has(e.id);return l`<div class="item">
            <button
              class="head"
              type="button"
              part="header"
              aria-expanded=${r?"true":"false"}
              aria-controls=${`collapse-${e.id}`}
              ?disabled=${e.disabled}
              @click=${()=>this.toggle(e)}
              @keydown=${o=>this.onKey(o,t)}
            >
              <span class="chevron">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>
              </span>
              <span class="title">${e.title}</span>
              ${e.extra?l`<span class="extra">${e.extra}</span>`:d}
            </button>
            <div class=${`region ${r?"open":""}`} id=${`collapse-${e.id}`} role="region" aria-label=${e.title}>
              <div class="inner"><div class="body">${e.content}</div></div>
            </div>
          </div>`})}
      </div>
    `}};bt.styles=[b,v`
      :host {
        display: block;
      }
      .wrap {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .item + .item {
        border-top: 1px solid var(--ui-color-separator);
      }
      .head {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        width: 100%;
        min-height: 42px;
        padding: 0 var(--ui-space-4);
        font-size: 13px;
        font-weight: 500;
        color: var(--ui-color-text);
        text-align: left;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .head:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 3%, transparent);
      }
      .head:focus-visible {
        outline-offset: -2px;
      }
      .head:disabled {
        opacity: 0.45;
      }
      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .head[aria-expanded='true'] .chevron {
        transform: rotate(90deg);
      }
      .title {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .extra {
        flex: none;
        font-size: 12px;
        font-weight: 400;
        color: var(--ui-color-text-subtle);
      }
      .region {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .region.open {
        grid-template-rows: 1fr;
      }
      .inner {
        overflow: hidden;
      }
      .body {
        padding: 0 var(--ui-space-4) 14px calc(var(--ui-space-4) + 20px);
        font-size: 13px;
        line-height: 1.6;
        color: var(--ui-color-text-muted);
      }
      @media (prefers-reduced-motion: reduce) {
        .region {
          transition: none;
        }
      }
    `];xr([n({attribute:!1})],bt.prototype,"items",2);xr([n({attribute:!1})],bt.prototype,"activeKeys",2);xr([n({type:Boolean,reflect:!0})],bt.prototype,"accordion",2);xr([x()],bt.prototype,"active",2);bt=xr([g("d-collapse")],bt);var As=Object.defineProperty,Ss=Object.getOwnPropertyDescriptor,Dt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ss(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&As(t,r,i),i};const Si=["var(--ui-color-gradient-brand)","var(--ui-color-gradient-warm)","var(--ui-color-gradient-cool)","var(--ui-color-gradient-mint)"];let ze=class extends f{constructor(){super(...arguments),this.items=[],this.index=0,this.autoplayInterval=0,this.loop=!0,this.current=0,this.paused=!1,this.pause=()=>{this.paused=!0},this.resume=()=>{this.paused=!1},this.onKey=e=>{e.key==="ArrowRight"?(e.preventDefault(),this.go(this.current+1)):e.key==="ArrowLeft"?(e.preventDefault(),this.go(this.current-1)):e.key==="Home"?(e.preventDefault(),this.go(0)):e.key==="End"&&(e.preventDefault(),this.go(this.items.length-1))}}willUpdate(e){e.has("index")&&(this.current=this.wrap(this.index))}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.pause),this.addEventListener("pointerleave",this.resume),this.addEventListener("focusin",this.pause),this.addEventListener("focusout",this.resume),this.restart()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("pointerenter",this.pause),this.removeEventListener("pointerleave",this.resume),this.removeEventListener("focusin",this.pause),this.removeEventListener("focusout",this.resume),this.timer&&window.clearInterval(this.timer)}updated(){this.restart()}restart(){this.timer&&window.clearInterval(this.timer),!(!this.autoplayInterval||this.items.length<2)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||(this.timer=window.setInterval(()=>{this.paused||this.go(this.current+1)},Math.max(1800,this.autoplayInterval))))}wrap(e){const t=this.items.length;return t?this.loop?(e%t+t)%t:Math.max(0,Math.min(t-1,e)):0}go(e){if(!this.items.length)return;const t=this.wrap(e);t!==this.current&&(this.current=t,this.index=t,this.emit("d-change",{index:t,item:this.items[t]}))}render(){return l`
      <div class="frame" part="carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Featured" @keydown=${this.onKey}>
        <div class="viewport">
          <div class="track" style=${`transform:translateX(-${this.current*100}%)`}>
            ${this.items.map((e,t)=>l`<div
                class="slide"
                role="group"
                aria-roledescription="slide"
                aria-label=${`${t+1} of ${this.items.length}`}
                style=${`--tone:${Si[t%Si.length]}`}
              >
                <div class="copy">
                  ${e.eyebrow?l`<span class="eyebrow">${e.eyebrow}</span>`:d}
                  <h3 class="title">${e.title}</h3>
                  ${e.description?l`<p class="desc">${e.description}</p>`:d}
                </div>
              </div>`)}
          </div>
        </div>
        <button class="nav prev" type="button" aria-label="Previous slide" @click=${()=>this.go(this.current-1)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"></path></svg>
        </button>
        <button class="nav next" type="button" aria-label="Next slide" @click=${()=>this.go(this.current+1)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
        </button>
        <div class="dots" role="tablist" aria-label="Slides">
          ${this.items.map((e,t)=>l`<button
              class="dot"
              type="button"
              role="tab"
              aria-current=${t===this.current?"true":"false"}
              aria-label=${e.title}
              @click=${()=>this.go(t)}
            ></button>`)}
        </div>
      </div>
    `}};ze.styles=[b,v`
      :host {
        display: block;
      }
      .frame {
        position: relative;
        border-radius: var(--ui-radius-card);
        overflow: hidden;
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface);
      }
      .viewport {
        overflow: hidden;
      }
      .track {
        display: flex;
        transition: transform var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .slide {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 6px;
        width: 100%;
        min-width: 100%;
        height: 216px;
        padding: 22px 24px;
        color: var(--ui-color-text-inverse);
      }
      .slide::before {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--tone);
        opacity: 0.92;
      }
      .slide::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgb(0 0 0 / 0) 32%, rgb(0 0 0 / 0.34) 100%);
      }
      .copy {
        position: relative;
        z-index: 1;
        max-width: 60%;
      }
      .eyebrow {
        display: inline-block;
        margin-bottom: 6px;
        padding: 2px 8px;
        border-radius: var(--ui-radius-full);
        background: rgb(255 255 255 / 0.18);
        font-size: 10px;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        font-weight: 600;
        backdrop-filter: blur(4px);
      }
      .title {
        margin: 0;
        font-size: 21px;
        line-height: 1.2;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.5;
        color: rgb(255 255 255 / 0.86);
      }
      .nav {
        position: absolute;
        z-index: 2;
        top: 50%;
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: var(--ui-radius-full);
        color: #fff;
        background: rgb(0 0 0 / 0.26);
        backdrop-filter: blur(6px);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .nav:hover {
        background: rgb(0 0 0 / 0.42);
      }
      .nav.prev {
        left: 12px;
      }
      .nav.next {
        right: 12px;
      }
      .dots {
        position: absolute;
        z-index: 2;
        left: 24px;
        bottom: 14px;
        display: flex;
        gap: 6px;
      }
      .dot {
        width: 6px;
        height: 6px;
        padding: 0;
        border-radius: var(--ui-radius-full);
        background: rgb(255 255 255 / 0.42);
        transition:
          width var(--ui-duration-base) var(--ui-ease-standard),
          background-color var(--ui-duration-base) var(--ui-ease-standard);
      }
      .dot[aria-current='true'] {
        width: 18px;
        background: #fff;
      }
      @media (prefers-reduced-motion: reduce) {
        .track {
          transition: none;
        }
      }
    `];Dt([n({attribute:!1})],ze.prototype,"items",2);Dt([n({type:Number})],ze.prototype,"index",2);Dt([n({type:Number,attribute:"autoplay-interval"})],ze.prototype,"autoplayInterval",2);Dt([n({type:Boolean,reflect:!0})],ze.prototype,"loop",2);Dt([x()],ze.prototype,"current",2);Dt([x()],ze.prototype,"paused",2);ze=Dt([g("d-carousel")],ze);var Os=Object.defineProperty,Es=Object.getOwnPropertyDescriptor,Se=(e,t,r,o)=>{for(var i=o>1?void 0:o?Es(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Os(t,r,i),i};let Z=class extends f{constructor(){super(...arguments),this.src="",this.alt="",this.width="",this.height="",this.fit="cover",this.preview=!0,this.open=!1,this.loaded=!1,this.onDocumentKey=e=>{e.key==="Escape"&&this.close()}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onDocumentKey)}openPreview(){!this.preview||!this.src||(this.open=!0,document.addEventListener("keydown",this.onDocumentKey),requestAnimationFrame(()=>this.renderRoot.querySelector(".close")?.focus()))}close(){this.open&&(this.open=!1,document.removeEventListener("keydown",this.onDocumentKey),this.renderRoot.querySelector(".zoom")?.focus())}render(){return l`
      <div class="frame" part="frame" style=${`--w:${this.width||"100%"};--h:${this.height||"auto"};--fit:${this.fit}`}>
        ${this.src?l`<img part="image" src=${this.src} alt=${this.alt} @load=${()=>this.loaded=!0} />`:l`<div class="placeholder">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="9" cy="10" r="1.6"></circle><path d="m4 18 5-5 4 4 3-3 4 4"></path>
              </svg>
              <span>${this.alt||"Image"}</span>
            </div>`}
        ${!this.loaded&&this.src?l`<div class="skeleton"></div>`:d}
        ${this.preview&&this.src?l`<button class="zoom" type="button" aria-label="Preview image" @click=${this.openPreview}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m16.5 16.5 4 4M11 8v6M8 11h6"></path></svg>
              Preview
            </button>`:d}
      </div>
      ${this.open?l`<div class="overlay" role="dialog" aria-modal="true" aria-label=${this.alt||"Image preview"} @click=${e=>e.target===e.currentTarget&&this.close()}>
            <img src=${this.src} alt=${this.alt} />
            <button class="close" type="button" aria-label="Close preview" @click=${this.close}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
            </button>
          </div>`:d}
    `}};Z.styles=[b,v`
      :host {
        display: inline-block;
        max-width: 100%;
      }
      .frame {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--w, 100%);
        height: var(--h, auto);
        min-height: 60px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-muted);
        overflow: hidden;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: var(--fit, cover);
      }
      .placeholder {
        width: 100%;
        height: 100%;
        min-height: 120px;
        background: var(--ui-color-gradient-hero);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        color: var(--ui-color-text-subtle);
        font-size: 11px;
      }
      .zoom {
        position: absolute;
        right: 8px;
        bottom: 8px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 8px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 62%, transparent);
        color: var(--ui-color-bg);
        font-size: 10px;
        opacity: 0.55;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
        backdrop-filter: blur(4px);
      }
      .frame:hover .zoom,
      .zoom:focus-visible {
        opacity: 1;
      }
      .skeleton {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          var(--ui-color-surface-muted),
          color-mix(in srgb, var(--ui-color-text) 6%, var(--ui-color-surface-muted)),
          var(--ui-color-surface-muted)
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes shimmer {
        to {
          background-position: -200% 0;
        }
      }
      .overlay {
        position: fixed;
        z-index: var(--ui-z-modal);
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px;
        background: color-mix(in srgb, var(--ui-color-bg) 68%, transparent);
        backdrop-filter: blur(14px);
        animation: fade var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
      }
      .overlay img {
        max-width: min(1040px, 92vw);
        max-height: 84vh;
        width: auto;
        height: auto;
        border-radius: var(--ui-radius-card);
        box-shadow: var(--ui-shadow-4);
      }
      .close {
        position: absolute;
        top: 18px;
        right: 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-2);
      }
      .close:hover {
        background: var(--ui-color-surface-muted);
      }
      @media (prefers-reduced-motion: reduce) {
        .skeleton {
          animation: none;
        }
        .overlay {
          animation: none;
        }
      }
    `];Se([n()],Z.prototype,"src",2);Se([n()],Z.prototype,"alt",2);Se([n()],Z.prototype,"width",2);Se([n()],Z.prototype,"height",2);Se([n()],Z.prototype,"fit",2);Se([n({type:Boolean,reflect:!0})],Z.prototype,"preview",2);Se([x()],Z.prototype,"open",2);Se([x()],Z.prototype,"loaded",2);Z=Se([g("d-image")],Z);var Ls=Object.defineProperty,Bs=Object.getOwnPropertyDescriptor,Xt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Bs(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ls(t,r,i),i};const _s=[{version:1,data:19,ec:7},{version:2,data:34,ec:10},{version:3,data:55,ec:15},{version:4,data:80,ec:20},{version:5,data:108,ec:26}],Rs={2:[6,18],3:[6,22],4:[6,26],5:[6,30]},pi=[],Jr=[];(()=>{let e=1;for(let t=0;t<512;t+=1)pi[t]=e,Jr[e]=t,e<<=1,e&256&&(e^=285)})();const Gi=(e,t)=>e===0||t===0?0:pi[Jr[e]+Jr[t]];function Ts(e){let t=[1];for(let r=0;r<e;r+=1){const o=new Array(t.length+1).fill(0);t.forEach((i,a)=>{o[a]^=i,o[a+1]^=Gi(i,pi[r])}),t=o}return t}function Ks(e,t){const r=Ts(t),o=new Array(t).fill(0);return e.forEach(i=>{const a=i^o[0];o.shift(),o.push(0);for(let s=0;s<t;s+=1)o[s]^=Gi(r[s+1],a)}),o}function Ns(e){const t=8|e;let r=t<<10;for(let o=14;o>=10;o-=1)r>>o&1&&(r^=1335<<o-10);return(t<<10|r)^21522}function Is(e){const t=Array.from(new TextEncoder().encode(e)),r=_s.find(m=>t.length+2<=m.data);if(!r)return null;const{version:o,data:i,ec:a}=r,s=[],p=(m,$)=>{for(let z=$-1;z>=0;z-=1)s.push(m>>z&1)};for(p(4,4),p(t.length,8),t.forEach(m=>p(m,8)),p(0,Math.min(4,i*8-s.length));s.length%8!==0;)s.push(0);const c=[];for(let m=0;m<s.length;m+=8){let $=0;for(let z=0;z<8;z+=1)$=$<<1|(s[m+z]??0);c.push($)}let y=!0;for(;c.length<i;)c.push(y?236:17),y=!y;const h=[...c,...Ks(c,a)],u=o*4+17,k=Array.from({length:u},()=>new Array(u).fill(null)),M=Array.from({length:u},()=>new Array(u).fill(!1)),w=(m,$,z)=>{m<0||$<0||m>=u||$>=u||(k[m][$]=z,M[m][$]=!0)};for(const[m,$]of[[0,0],[0,u-7],[u-7,0]])for(let z=-1;z<=7;z+=1)for(let P=-1;P<=7;P+=1){const Dr=z>=0&&z<=6&&P>=0&&P<=6&&(z===0||z===6||P===0||P===6||z>=2&&z<=4&&P>=2&&P<=4);w(m+z,$+P,Dr)}for(let m=8;m<u-8;m+=1)w(6,m,m%2===0),w(m,6,m%2===0);const ot=Rs[o];if(ot){for(const m of ot)for(const $ of ot)if(!(m===6&&$===6||m===6&&$===u-7||m===u-7&&$===6))for(let z=-2;z<=2;z+=1)for(let P=-2;P<=2;P+=1)w(m+z,$+P,Math.max(Math.abs(z),Math.abs(P))!==1)}for(let m=0;m<6;m+=1)w(8,m,!1),w(m,8,!1);w(8,7,!1),w(8,8,!1),w(7,8,!1);for(let m=0;m<7;m+=1)w(u-1-m,8,!1);for(let m=0;m<8;m+=1)w(8,u-1-m,!1);w(u-8,8,!0);let Ee=0;const er=()=>{if(Ee>=h.length*8)return!1;const m=(h[Ee>>3]>>7-(Ee&7)&1)===1;return Ee+=1,m};let Le=!0;for(let m=u-1;m>0;m-=2){m===6&&(m=5);for(let $=0;$<u;$+=1){const z=Le?u-1-$:$;for(const P of[m,m-1])if(k[z][P]===null){const Dr=er();k[z][P]=(z+P)%2===0?!Dr:Dr}}Le=!Le}const to=Ns(0);for(let m=0;m<15;m+=1){const $=(to>>m&1)===1;m<6?w(m,8,$):m<8?w(m+1,8,$):w(u-15+m,8,$),m<8?w(8,u-1-m,$):m===8?w(8,7,$):w(8,14-m,$)}return w(u-8,8,!0),{size:u,modules:k.map(m=>m.map($=>!!$))}}let Ve=class extends f{constructor(){super(...arguments),this.value="",this.size=132,this.label="",this.caption="",this.matrix=null}willUpdate(e){e.has("value")&&(this.matrix=this.value?Is(this.value):null)}render(){if(!this.value)return l`<div class="card"><svg viewBox="0 0 21 21" aria-hidden="true"><rect width="21" height="21" fill="none" /></svg></div>`;if(!this.matrix)return l`<div class="error">Text is too long for a 5-version QR code.</div>`;const e=4,t=this.matrix.size+e*2;let r="";return this.matrix.modules.forEach((o,i)=>{o.forEach((a,s)=>{a&&(r+=`M${s+e} ${i+e}h1v1h-1z`)})}),l`
      <div class="card" part="card" style=${`--qr-size:${this.size}px`}>
        <svg viewBox=${`0 0 ${t} ${t}`} role="img" aria-label=${this.label||`QR code for ${this.value}`}>
          <path d=${r} fill="currentColor"></path>
        </svg>
      </div>
      ${this.caption||this.label?l`<span class="label">${this.caption||this.label}</span>`:d}
    `}};Ve.styles=[b,v`
      :host {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      .card {
        display: inline-flex;
        padding: 12px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface);
      }
      svg {
        display: block;
        width: var(--qr-size, 132px);
        height: var(--qr-size, 132px);
        shape-rendering: crispEdges;
        color: var(--ui-color-text);
      }
      .label {
        max-width: 200px;
        font-size: 11px;
        line-height: 15px;
        color: var(--ui-color-text-muted);
        text-align: center;
        overflow-wrap: anywhere;
      }
      .error {
        max-width: 180px;
        padding: 14px;
        border-radius: var(--ui-radius-lg);
        background: color-mix(in srgb, var(--ui-color-danger) 8%, var(--ui-color-surface));
        color: var(--ui-color-danger);
        font-size: 11px;
        text-align: center;
      }
    `];Xt([n()],Ve.prototype,"value",2);Xt([n({type:Number})],Ve.prototype,"size",2);Xt([n()],Ve.prototype,"label",2);Xt([n()],Ve.prototype,"caption",2);Xt([x()],Ve.prototype,"matrix",2);Ve=Xt([g("d-qrcode")],Ve);var qs=Object.defineProperty,Fs=Object.getOwnPropertyDescriptor,Qi=e=>{throw TypeError(e)},tt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Fs(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&qs(t,r,i),i},Zi=(e,t,r)=>t.has(e)||Qi("Cannot "+r),Oi=(e,t,r)=>(Zi(e,t,"read from private field"),r?r.call(e):t.get(e)),Us=(e,t,r)=>t.has(e)?Qi("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),Hs=(e,t,r,o)=>(Zi(e,t,"write to private field"),t.set(e,r),r),ar;let ce=class extends f{constructor(){super(...arguments),this.text="",this.gap=36,this.rotate=-20,this.opacity=.08,this.fontSize=13,this.rows=0,this.rowCount=6,Us(this,ar)}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<"u"&&(Hs(this,ar,new ResizeObserver(e=>{const t=e[0]?.contentRect.height??0,r=Math.max(2,Math.ceil(t/Math.max(24,this.fontSize*3.4)));r!==this.rowCount&&(this.rowCount=r)})),Oi(this,ar).observe(this))}disconnectedCallback(){super.disconnectedCallback(),Oi(this,ar)?.disconnect()}render(){const e=(this.rows||this.rowCount)*4;return l`
      <div class="content" part="content"><slot></slot></div>
      ${this.text?l`<div
            class="mark"
            aria-hidden="true"
            style=${`--rotate:${this.rotate}deg;--opacity:${this.opacity};--font-size:${this.fontSize}px;gap:${this.gap}px`}
          >
            ${Array.from({length:e}).map(()=>l`<span>${this.text}</span>`)}
          </div>`:""}
    `}};ar=new WeakMap;ce.styles=[b,v`
      :host {
        position: relative;
        display: block;
        overflow: hidden;
      }
      .content {
        position: relative;
        z-index: 0;
      }
      .mark {
        position: absolute;
        z-index: 1;
        inset: -20%;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-content: space-around;
        justify-items: center;
        pointer-events: none;
        transform: rotate(var(--rotate, -20deg));
        opacity: var(--opacity, 0.08);
        color: var(--ui-color-text);
        overflow: hidden;
        user-select: none;
      }
      span {
        font-size: var(--font-size, 13px);
        line-height: 1;
        font-weight: 600;
        letter-spacing: 0.02em;
        white-space: nowrap;
      }
    `];tt([n()],ce.prototype,"text",2);tt([n()],ce.prototype,"gap",2);tt([n({type:Number})],ce.prototype,"rotate",2);tt([n({type:Number})],ce.prototype,"opacity",2);tt([n({type:Number,attribute:"font-size"})],ce.prototype,"fontSize",2);tt([n({type:Number})],ce.prototype,"rows",2);tt([x()],ce.prototype,"rowCount",2);ce=tt([g("d-watermark")],ce);var Vs=Object.defineProperty,Ys=Object.getOwnPropertyDescriptor,oe=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ys(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Vs(t,r,i),i};const st=e=>{const t=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${r}-${o}`},Cr=e=>{const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date},nt=(e,t)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+t);let N=class extends f{constructor(){super(...arguments),this.value="",this.view="month",this.events=[],this.locale="en-US",this.showViewSwitch=!0,this.monthLabel="Month",this.weekLabel="Week",this.todayLabel="Today",this.cursor=new Date,this.selected="",this.onGridKey=e=>{e.key==="ArrowRight"?(e.preventDefault(),this.move(1)):e.key==="ArrowLeft"?(e.preventDefault(),this.move(-1)):e.key==="ArrowDown"?(e.preventDefault(),this.move(7)):e.key==="ArrowUp"?(e.preventDefault(),this.move(-7)):e.key==="Home"?(e.preventDefault(),this.move(-((Cr(this.selected).getDay()-this.weekStart+7)%7))):e.key==="End"?(e.preventDefault(),this.move(6-(Cr(this.selected).getDay()-this.weekStart+7)%7)):(e.key==="PageUp"||e.key==="PageDown")&&(e.preventDefault(),this.cursor=new Date(this.cursor.getFullYear(),this.cursor.getMonth()+(e.key==="PageDown"?1:-1),this.cursor.getDate()),this.select(st(this.cursor)))}}willUpdate(e){e.has("value")&&this.value&&(this.selected=this.value,this.cursor=Cr(this.value))}firstUpdated(){if(!this.selected){const e=new Date;this.cursor=e,this.selected=st(e)}}get weekStart(){return this.locale.startsWith("zh")?1:0}describe(){const e={month:"long",year:"numeric"};if(this.view==="week"){const t=this.weekDays()[0],r=nt(t,6),o=new Intl.DateTimeFormat(this.locale,{month:"short",day:"numeric"});return`${o.format(t)} – ${o.format(r)}, ${r.getFullYear()}`}return new Intl.DateTimeFormat(this.locale,e).format(this.cursor)}weekDays(){const e=(this.cursor.getDay()-this.weekStart+7)%7,t=nt(this.cursor,-e);return Array.from({length:7},(r,o)=>nt(t,o))}monthDays(){const e=new Date(this.cursor.getFullYear(),this.cursor.getMonth(),1),t=(e.getDay()-this.weekStart+7)%7,r=nt(e,-t);return Array.from({length:42},(o,i)=>nt(r,i))}weekdayLabels(){const e=new Date(2024,0,1),t=(e.getDay()-this.weekStart+7)%7;return Array.from({length:7},(r,o)=>new Intl.DateTimeFormat(this.locale,{weekday:"short"}).format(nt(e,o-t)))}eventsOn(e){return this.events.filter(t=>t.date===e)}select(e){this.selected=e,this.value=e,this.emit("d-change",{date:e})}move(e){const t=nt(Cr(this.selected),e);this.cursor=t,this.select(st(t)),requestAnimationFrame(()=>this.renderRoot.querySelector(`[data-date="${st(t)}"]`)?.focus())}changeMonth(e){this.cursor=new Date(this.cursor.getFullYear(),this.cursor.getMonth()+e,1),this.emit("d-month-change",{month:`${this.cursor.getFullYear()}-${String(this.cursor.getMonth()+1).padStart(2,"0")}`})}render(){const e=st(new Date),t=this.monthDays(),r=this.weekDays();return l`
      <div class="card" part="calendar">
        <div class="head">
          <button class="nav" type="button" aria-label="Previous" @click=${()=>this.view==="week"?this.move(-7):this.changeMonth(-1)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m15 6-6 6 6 6"></path></svg>
          </button>
          <span class="month">${this.describe()}</span>
          <span class="spacer"></span>
          ${this.showViewSwitch?l`<span class="views">
                <button type="button" aria-pressed=${this.view==="month"?"true":"false"} @click=${()=>this.emit("d-view",{view:"month"})}>${this.monthLabel}</button>
                <button type="button" aria-pressed=${this.view==="week"?"true":"false"} @click=${()=>this.emit("d-view",{view:"week"})}>${this.weekLabel}</button>
              </span>`:d}
          <button class="today" type="button" @click=${()=>this.select(e)}>${this.todayLabel}</button>
          <button class="nav" type="button" aria-label="Next" @click=${()=>this.view==="week"?this.move(7):this.changeMonth(1)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>
          </button>
        </div>
        ${this.view==="month"?l`
              <div class="weekdays">${this.weekdayLabels().map(o=>l`<span>${o}</span>`)}</div>
              <div class="grid" role="grid" aria-label=${this.describe()} @keydown=${this.onGridKey}>
                ${t.map(o=>{const i=st(o),a=o.getMonth()!==this.cursor.getMonth(),s=this.eventsOn(i);return l`<button
                    class="cell"
                    type="button"
                    role="gridcell"
                    data-date=${i}
                    data-outside=${a?"true":"false"}
                    data-today=${i===e?"true":"false"}
                    data-selected=${i===this.selected?"true":"false"}
                    aria-selected=${i===this.selected?"true":"false"}
                    tabindex=${i===this.selected?0:-1}
                    @click=${()=>this.select(i)}
                  >
                    <span class="day">${o.getDate()}</span>
                    ${s.slice(0,2).map(p=>l`<span class=${`event ${p.tone??""}`} @click=${c=>{c.stopPropagation(),this.emit("d-event",{event:p})}}>${p.title}</span>`)}
                    ${s.length>2?l`<span class="more">+${s.length-2} more</span>`:d}
                  </button>`})}
              </div>`:l`<div class="week" role="grid" aria-label=${this.describe()} @keydown=${this.onGridKey}>
              ${r.map(o=>{const i=st(o),a=this.eventsOn(i);return l`<div class="wcol" data-date=${i} data-today=${i===e?"true":"false"}>
                  <div class="whead">
                    <span>${new Intl.DateTimeFormat(this.locale,{weekday:"short"}).format(o)}</span>
                    <span>${o.getDate()}</span>
                  </div>
                  <div class="wlist">
                    ${a.length?a.map(s=>l`<button class=${`witem ${s.tone??""}`} type="button" @click=${()=>this.emit("d-event",{event:s})}>${s.title}</button>`):l`<span class="wempty">—</span>`}
                  </div>
                </div>`})}
            </div>`}
      </div>
    `}};N.styles=[b,v`
      :host {
        display: block;
      }
      .card {
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .head {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        padding: 10px 12px;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .month {
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .spacer {
        flex: 1;
      }
      .nav {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        color: var(--ui-color-text-muted);
      }
      .nav:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .today {
        height: 26px;
        padding: 0 9px;
        border-radius: 7px;
        border: 1px solid var(--ui-color-border);
        font-size: 11px;
        color: var(--ui-color-text-muted);
      }
      .today:hover {
        border-color: var(--ui-color-border-strong);
        color: var(--ui-color-text);
      }
      .views {
        display: inline-flex;
        padding: 2px;
        border-radius: 8px;
        background: var(--ui-color-surface-muted);
      }
      .views button {
        height: 22px;
        padding: 0 8px;
        border-radius: 6px;
        font-size: 10px;
        color: var(--ui-color-text-muted);
      }
      .views button[aria-pressed='true'] {
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-1);
      }
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
      }
      .weekdays {
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .weekdays span {
        padding: 7px 0;
        text-align: center;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
      }
      .cell {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
        min-height: 68px;
        padding: 5px 6px;
        border-right: 1px solid var(--ui-color-separator);
        border-bottom: 1px solid var(--ui-color-separator);
        text-align: left;
        background: transparent;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .cell:nth-child(7n) {
        border-right: 0;
      }
      .cell:hover {
        background: color-mix(in srgb, var(--ui-color-text) 3%, transparent);
      }
      .cell:focus-visible {
        outline-offset: -2px;
      }
      .cell[data-outside='true'] .day {
        color: var(--ui-color-text-subtle);
        opacity: 0.6;
      }
      .cell[data-selected='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 7%, transparent);
      }
      .day {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: var(--ui-radius-full);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-text);
      }
      .cell[data-today='true'] .day {
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
        font-weight: 600;
      }
      .event {
        display: block;
        padding: 1px 5px;
        border-radius: 4px;
        font-size: 9px;
        line-height: 14px;
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .event.success {
        background: color-mix(in srgb, var(--ui-color-success) 12%, transparent);
      }
      .event.warning {
        background: color-mix(in srgb, var(--ui-color-warning) 13%, transparent);
      }
      .event.danger {
        background: color-mix(in srgb, var(--ui-color-danger) 11%, transparent);
      }
      .more {
        padding-left: 4px;
        font-size: 9px;
        color: var(--ui-color-text-subtle);
      }
      .week {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        min-height: 220px;
      }
      .wcol {
        min-width: 0;
        border-right: 1px solid var(--ui-color-separator);
        padding: 8px 6px;
      }
      .wcol:last-child {
        border-right: 0;
      }
      .wcol[data-today='true'] {
        background: color-mix(in srgb, var(--ui-color-primary) 4%, transparent);
      }
      .whead {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        margin-bottom: 8px;
        padding-bottom: 6px;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .whead span:first-child {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: var(--ui-tracking-caps);
        color: var(--ui-color-text-subtle);
      }
      .whead span:last-child {
        font-size: 12px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .wlist {
        display: grid;
        gap: 4px;
      }
      .witem {
        display: block;
        padding: 4px 6px;
        border-radius: 5px;
        font-size: 9px;
        line-height: 13px;
        text-align: left;
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-primary) 10%, transparent);
      }
      .witem.success {
        background: color-mix(in srgb, var(--ui-color-success) 12%, transparent);
      }
      .witem.warning {
        background: color-mix(in srgb, var(--ui-color-warning) 13%, transparent);
      }
      .witem.danger {
        background: color-mix(in srgb, var(--ui-color-danger) 11%, transparent);
      }
      .wempty {
        font-size: 9px;
        color: var(--ui-color-text-subtle);
        text-align: center;
        padding-top: 6px;
      }
      @media (max-width: 720px) {
        .cell {
          min-height: 56px;
        }
        .event {
          display: none;
        }
        .week {
          min-height: 180px;
        }
      }
    `];oe([n()],N.prototype,"value",2);oe([n({reflect:!0})],N.prototype,"view",2);oe([n({attribute:!1})],N.prototype,"events",2);oe([n()],N.prototype,"locale",2);oe([n({type:Boolean,attribute:"show-view-switch"})],N.prototype,"showViewSwitch",2);oe([n({attribute:"month-label"})],N.prototype,"monthLabel",2);oe([n({attribute:"week-label"})],N.prototype,"weekLabel",2);oe([n({attribute:"today-label"})],N.prototype,"todayLabel",2);oe([x()],N.prototype,"cursor",2);oe([x()],N.prototype,"selected",2);N=oe([g("d-calendar")],N);var Ws=Object.defineProperty,Xs=Object.getOwnPropertyDescriptor,Gt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Xs(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Ws(t,r,i),i};const Gs={home:'<path d="M3.5 10.5 12 3.5l8.5 7"></path><path d="M5.5 9.5V20h13V9.5"></path>',folder:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"></path>',users:'<circle cx="9" cy="8.5" r="3"></circle><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"></path><path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 14.8c2 .5 3.2 1.9 3.5 4.2"></path>',chart:'<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"></path>',settings:'<circle cx="12" cy="12" r="3"></circle><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"></path>',help:'<circle cx="12" cy="12" r="9"></circle><path d="M9.7 9.2a2.4 2.4 0 0 1 4.7.6c0 1.6-2.4 1.8-2.4 3.4"></path><path d="M12 17.2h.01"></path>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"></rect><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"></rect><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"></rect><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"></rect>'},Qs=e=>{const t=e?Gs[e]:void 0;return t?`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`:'<span class="dot"></span>'};let Ye=class extends f{constructor(){super(...arguments),this.items=[],this.selectedKey="",this.openKeys=[],this.collapsed=!1,this.open=new Set}willUpdate(e){e.has("openKeys")&&(this.open=new Set(this.openKeys))}flatten(){const e=[],t=(r,o,i)=>{r.forEach(a=>{e.push({item:a,depth:o,parent:i}),a.children?.length&&this.open.has(a.id)&&t(a.children,o+1,a.id)})};return t(this.items,0),e}toggle(e){if(!e.disabled){if(e.children?.length){const t=new Set(this.open);t.has(e.id)?t.delete(e.id):t.add(e.id),this.open=t,this.openKeys=[...t],this.emit("d-open",{openKeys:this.openKeys});return}this.selectedKey=e.id,this.emit("d-select",{id:e.id,item:e})}}focusRow(e){requestAnimationFrame(()=>this.renderRoot.querySelector(`.row[data-id="${e}"]`)?.focus())}onKey(e,t,r){const o=t[r];if(o)if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const i=Math.max(0,Math.min(t.length-1,r+(e.key==="ArrowDown"?1:-1)));this.focusRow(t[i].item.id)}else e.key==="Home"||e.key==="End"?(e.preventDefault(),this.focusRow(t[e.key==="Home"?0:t.length-1].item.id)):e.key==="ArrowRight"?o.item.children?.length&&(e.preventDefault(),this.open.has(o.item.id)?this.focusRow(o.item.children[0].id):this.toggle(o.item)):e.key==="ArrowLeft"?(e.preventDefault(),o.item.children?.length&&this.open.has(o.item.id)?this.toggle(o.item):o.parent&&this.focusRow(o.parent)):(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.toggle(o.item))}render(){const e=this.flatten();return l`
      <div class="menu" role="menu" part="menu">
        ${e.map(({item:t,depth:r},o)=>{const i=!!(t.children?.length&&this.open.has(t.id));return l`<button
            class="row"
            type="button"
            role="menuitem"
            data-id=${t.id}
            style=${`--depth:${r}`}
            aria-current=${this.selectedKey===t.id?"page":d}
            aria-expanded=${t.children?.length?i?"true":"false":d}
            ?disabled=${t.disabled}
            tabindex=${o===0?0:-1}
            @click=${()=>this.toggle(t)}
            @keydown=${a=>this.onKey(a,e,o)}
          >
            <span class="icon" .innerHTML=${Qs(t.icon)}></span>
            <span class="label">${t.label}</span>
            ${t.badge?l`<span class="badge">${t.badge}</span>`:d}
            ${t.children?.length?l`<span class="chevron">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>
                </span>`:d}
          </button>`})}
      </div>
    `}};Ye.styles=[b,v`
      :host {
        display: block;
        width: var(--menu-width, 220px);
      }
      .menu {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 6px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 32px;
        padding: 0 8px;
        padding-left: calc(8px + var(--depth, 0) * 16px);
        border-radius: 7px;
        font-size: 13px;
        color: var(--ui-color-text-muted);
        text-align: left;
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 4.5%, transparent);
        color: var(--ui-color-text);
      }
      .row[aria-current='page'] {
        background: color-mix(in srgb, var(--ui-color-primary) 8%, transparent);
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      .row:disabled {
        opacity: 0.4;
      }
      .row:focus-visible {
        outline-offset: -2px;
      }
      .icon {
        display: inline-flex;
        flex: none;
        color: currentColor;
        opacity: 0.9;
      }
      .icon .dot {
        width: 5px;
        height: 5px;
        border-radius: var(--ui-radius-full);
        background: currentColor;
        opacity: 0.5;
      }
      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .badge {
        flex: none;
        min-width: 17px;
        height: 17px;
        padding: 0 5px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
        color: var(--ui-color-primary);
        font-size: 9px;
        font-weight: 600;
        line-height: 17px;
        text-align: center;
      }
      .chevron {
        flex: none;
        color: var(--ui-color-text-subtle);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .row[aria-expanded='true'] .chevron {
        transform: rotate(90deg);
      }
      :host([collapsed]) {
        width: 52px;
      }
      :host([collapsed]) .row {
        justify-content: center;
        padding-left: 0;
      }
      :host([collapsed]) .label,
      :host([collapsed]) .badge,
      :host([collapsed]) .chevron {
        display: none;
      }
    `];Gt([n({attribute:!1})],Ye.prototype,"items",2);Gt([n()],Ye.prototype,"selectedKey",2);Gt([n({attribute:!1})],Ye.prototype,"openKeys",2);Gt([n({type:Boolean,reflect:!0})],Ye.prototype,"collapsed",2);Gt([x()],Ye.prototype,"open",2);Ye=Gt([g("d-menu")],Ye);var Zs=Object.defineProperty,Js=Object.getOwnPropertyDescriptor,yr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Js(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Zs(t,r,i),i};let ft=class extends f{constructor(){super(...arguments),this.items=[],this.root="",this.offset=16,this.active="",this.scroller=window,this.onScroll=()=>this.measure()}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>this.bind())}disconnectedCallback(){super.disconnectedCallback(),this.scroller.removeEventListener("scroll",this.onScroll),window.removeEventListener("scroll",this.onScroll)}updated(e){e.has("root")&&this.bind()}bind(){this.scroller.removeEventListener("scroll",this.onScroll),window.removeEventListener("scroll",this.onScroll);const e=this.root?document.querySelector(this.root):null;this.scroller=e??window,this.scroller.addEventListener("scroll",this.onScroll,{passive:!0}),this.measure()}target(e){const t=this.root?document.querySelector(this.root):null;return(t?t.querySelector(`#${CSS.escape(e)}`):document.getElementById(e))??null}measure(){const e=this.root?document.querySelector(this.root):null,t=e?e.getBoundingClientRect().top:0;let r=this.items[0]?.id??"";for(const o of this.items){const i=this.target(o.id);i&&i.getBoundingClientRect().top-t<=this.offset+24&&(r=o.id)}r!==this.active&&(this.active=r,this.emit("d-change",{id:r}))}go(e){const t=this.target(e.id);if(!t)return;const r=this.root?document.querySelector(this.root):null;r?r.scrollTo({top:t.offsetTop-this.offset,behavior:"smooth"}):window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-this.offset,behavior:"smooth"}),this.active=e.id,this.emit("d-change",{id:e.id})}render(){return l`
      <nav class="rail" part="anchor" aria-label="On this page">
        ${this.items.map(e=>l`<a
            href=${`#${e.id}`}
            data-id=${e.id}
            style=${`--depth:${(e.level??1)-1}`}
            aria-current=${this.active===e.id?"true":d}
            @click=${t=>{t.preventDefault(),this.go(e)}}
          >${e.label}</a>`)}
      </nav>
    `}};ft.styles=[b,v`
      :host {
        display: block;
      }
      .rail {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding-left: 11px;
      }
      .rail::before {
        content: '';
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 0;
        width: 1px;
        background: var(--ui-color-border);
      }
      a {
        position: relative;
        display: block;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
        text-decoration: none;
        padding-left: calc(8px + var(--depth, 0) * 10px);
        transition:
          color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      a:hover {
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      a[aria-current='true'] {
        color: var(--ui-color-primary);
        font-weight: 500;
      }
      a[aria-current='true']::before {
        content: '';
        position: absolute;
        left: -11px;
        top: 4px;
        bottom: 4px;
        width: 2px;
        border-radius: 2px;
        background: var(--ui-color-primary);
      }
      a:focus-visible {
        outline-offset: 0;
      }
    `];yr([n({attribute:!1})],ft.prototype,"items",2);yr([n()],ft.prototype,"root",2);yr([n({type:Number})],ft.prototype,"offset",2);yr([x()],ft.prototype,"active",2);ft=yr([g("d-anchor")],ft);var en=Object.defineProperty,tn=Object.getOwnPropertyDescriptor,rt=(e,t,r,o)=>{for(var i=o>1?void 0:o?tn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&en(t,r,i),i};let pe=class extends f{constructor(){super(...arguments),this.target="",this.threshold=240,this.right=24,this.bottom=24,this.contained=!1,this.label="Back to top",this.visible=!1,this.scroller=window,this.onScroll=()=>this.measure()}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>this.bind())}disconnectedCallback(){super.disconnectedCallback(),this.scroller.removeEventListener("scroll",this.onScroll),window.removeEventListener("scroll",this.onScroll)}updated(e){e.has("target")&&this.bind(),(e.has("right")||e.has("bottom"))&&(this.style.setProperty("--right",`${this.right}px`),this.style.setProperty("--bottom",`${this.bottom}px`))}bind(){this.scroller.removeEventListener("scroll",this.onScroll),window.removeEventListener("scroll",this.onScroll);const e=this.target?document.querySelector(this.target):null;this.scroller=e??window,this.scroller.addEventListener("scroll",this.onScroll,{passive:!0}),this.measure()}measure(){const e=(this.scroller instanceof Window?window.scrollY:this.scroller.scrollTop)>this.threshold;e!==this.visible&&(this.visible=e,this.toggleAttribute("visible",e))}toTop(){this.scroller.scrollTo({top:0,behavior:"smooth"}),this.emit("d-click",{})}render(){return l`
      <button
        type="button"
        part="button"
        aria-label=${this.label}
        title=${this.label}
        tabindex=${this.visible?0:-1}
        @click=${this.toTop}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6"></path>
        </svg>
      </button>
    `}};pe.styles=[b,v`
      :host {
        position: fixed;
        right: var(--right, 24px);
        bottom: var(--bottom, 24px);
        z-index: var(--ui-z-popover);
        display: block;
      }
      :host([contained]) {
        position: absolute;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: var(--ui-radius-full);
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
        box-shadow: var(--ui-shadow-2);
        opacity: 0;
        transform: translateY(6px) scale(0.94);
        pointer-events: none;
        transition:
          opacity var(--ui-duration-base) var(--ui-ease-standard),
          transform var(--ui-duration-base) var(--ui-ease-spring),
          color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([visible]) button {
        opacity: 1;
        transform: none;
        pointer-events: auto;
      }
      button:hover {
        color: var(--ui-color-primary);
        border-color: color-mix(in srgb, var(--ui-color-primary) 34%, var(--ui-color-border));
      }
      button:active {
        transform: scale(0.94);
      }
      @media (prefers-reduced-motion: reduce) {
        button {
          transition: opacity var(--ui-duration-fast) linear;
        }
      }
    `];rt([n()],pe.prototype,"target",2);rt([n({type:Number})],pe.prototype,"threshold",2);rt([n({type:Number})],pe.prototype,"right",2);rt([n({type:Number})],pe.prototype,"bottom",2);rt([n({type:Boolean,reflect:!0})],pe.prototype,"contained",2);rt([n()],pe.prototype,"label",2);rt([x()],pe.prototype,"visible",2);pe=rt([g("d-back-top")],pe);var rn=Object.defineProperty,on=Object.getOwnPropertyDescriptor,ge=(e,t,r,o)=>{for(var i=o>1?void 0:o?on(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&rn(t,r,i),i};const Ei={plus:'<path d="M12 5v14M5 12h14"></path>',chat:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3v-3.2A2.5 2.5 0 0 1 4 14.5z"></path>',help:'<circle cx="12" cy="12" r="9"></circle><path d="M9.7 9.2a2.4 2.4 0 0 1 4.7.6c0 1.6-2.4 1.8-2.4 3.4"></path><path d="M12 17.2h.01"></path>',up:'<path d="M12 19V5M6 11l6-6 6 6"></path>',spark:'<path d="M12 3.5 13.9 9l5.6 2-5.6 2-1.9 5.5L10.1 13 4.5 11l5.6-2z"></path>'};let q=class extends f{constructor(){super(...arguments),this.icon="plus",this.label="",this.description="",this.shape="circle",this.tone="default",this.badge=0,this.fixed=!1,this.right=24,this.bottom=24}updated(e){(e.has("right")||e.has("bottom"))&&(this.style.setProperty("--right",`${this.right}px`),this.style.setProperty("--bottom",`${this.bottom}px`))}render(){const e=Ei[this.icon]??Ei.plus;return l`
      <button type="button" part="button" aria-label=${this.label||this.description||"Quick action"} @click=${()=>this.emit("d-click",{})}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" .innerHTML=${e}></svg>
        ${this.badge?l`<span class="badge">${this.badge>99?"99+":this.badge}</span>`:d}
      </button>
      ${this.description?l`<span class="tip" role="tooltip">${this.description}</span>`:d}
    `}};q.styles=[b,v`
      :host {
        position: relative;
        display: inline-flex;
      }
      :host([fixed]) {
        position: fixed;
        right: var(--right, 24px);
        bottom: var(--bottom, 24px);
        z-index: var(--ui-z-popover);
      }
      button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 42px;
        height: 42px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
        border: 1px solid var(--ui-color-border);
        box-shadow: var(--ui-shadow-2);
        transition:
          transform var(--ui-duration-base) var(--ui-ease-spring),
          color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([shape='square']) button {
        border-radius: var(--ui-radius-lg);
      }
      :host([tone='primary']) button {
        border-color: transparent;
        background: var(--ui-color-gradient-brand);
        color: var(--ui-color-primary-on);
        box-shadow: var(--ui-shadow-3);
      }
      button:hover {
        color: var(--ui-color-primary);
        border-color: color-mix(in srgb, var(--ui-color-primary) 34%, var(--ui-color-border));
        transform: translateY(-1px);
      }
      :host([tone='primary']) button:hover {
        color: var(--ui-color-primary-on);
        transform: translateY(-2px);
        box-shadow: var(--ui-shadow-4);
      }
      button:active {
        transform: scale(0.94);
      }
      .badge {
        position: absolute;
        top: -2px;
        right: -2px;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
        font-size: 9px;
        font-weight: 600;
        line-height: 16px;
        text-align: center;
        border: 2px solid var(--ui-color-surface);
      }
      .tip {
        position: absolute;
        right: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%) translateX(4px);
        max-width: 200px;
        width: max-content;
        padding: 5px 9px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--ui-color-text) 92%, transparent);
        color: var(--ui-color-bg);
        font-size: 11px;
        line-height: 15px;
        box-shadow: var(--ui-shadow-2);
        opacity: 0;
        pointer-events: none;
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      button:hover + .tip,
      button:focus-visible + .tip {
        opacity: 1;
        transform: translateY(-50%) translateX(0);
      }
      @media (prefers-reduced-motion: reduce) {
        button {
          transition: color var(--ui-duration-fast) linear, border-color var(--ui-duration-fast) linear;
        }
      }
    `];ge([n()],q.prototype,"icon",2);ge([n()],q.prototype,"label",2);ge([n()],q.prototype,"description",2);ge([n({reflect:!0})],q.prototype,"shape",2);ge([n({reflect:!0})],q.prototype,"tone",2);ge([n({type:Number})],q.prototype,"badge",2);ge([n({type:Boolean,reflect:!0})],q.prototype,"fixed",2);ge([n({type:Number})],q.prototype,"right",2);ge([n({type:Number})],q.prototype,"bottom",2);q=ge([g("d-float-button")],q);var an=Object.defineProperty,sn=Object.getOwnPropertyDescriptor,wr=(e,t,r,o)=>{for(var i=o>1?void 0:o?sn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&an(t,r,i),i};let mt=class extends f{constructor(){super(...arguments),this.offsetTop=0,this.offsetBottom=-1,this.root="",this.stuck=!1}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>this.observe())}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect()}updated(e){e.has("root")&&this.observe()}observe(){this.observer?.disconnect();const e=this.renderRoot.querySelector(".sentinel");if(!e||typeof IntersectionObserver>"u")return;const t=this.root?document.querySelector(this.root):null;this.observer=new IntersectionObserver(r=>{const o=!r[0]?.isIntersecting;o!==this.stuck&&(this.stuck=o,this.toggleAttribute("stuck",o),this.emit("d-change",{stuck:o}))},{root:t,threshold:0}),this.observer.observe(e)}render(){const e=this.offsetBottom>=0;return l`
      <div class="sentinel"></div>
      <div
        class="affix"
        part="affix"
        ?data-bottom=${e}
        style=${e?`--bottom-offset:${this.offsetBottom}px`:`--top:${this.offsetTop}px`}
      >
        <slot></slot>
      </div>
    `}};mt.styles=[b,v`
      :host {
        display: block;
      }
      .sentinel {
        height: 1px;
        margin-bottom: -1px;
      }
      .affix {
        position: sticky;
        z-index: 5;
        top: var(--top, 0px);
        transition: box-shadow var(--ui-duration-base) var(--ui-ease-standard);
      }
      :host([stuck]) .affix {
        box-shadow: var(--ui-shadow-2);
        border-radius: var(--ui-radius-lg);
      }
      .affix[data-bottom] {
        top: auto;
        bottom: var(--bottom-offset, 0px);
      }
    `];wr([n({type:Number,attribute:"offset-top"})],mt.prototype,"offsetTop",2);wr([n({type:Number,attribute:"offset-bottom"})],mt.prototype,"offsetBottom",2);wr([n()],mt.prototype,"root",2);wr([x()],mt.prototype,"stuck",2);mt=wr([g("d-affix")],mt);var nn=Object.defineProperty,ln=Object.getOwnPropertyDescriptor,Oe=(e,t,r,o)=>{for(var i=o>1?void 0:o?ln(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&nn(t,r,i),i};let J=class extends f{constructor(){super(...arguments),this.title="Are you sure?",this.description="",this.confirmText="Confirm",this.cancelText="Cancel",this.placement="bottom",this.danger=!1,this.open=!1,this.shown=!1,this.onDocumentPointer=e=>{e.composedPath().includes(this)||this.close()},this.onDocumentKey=e=>{e.key==="Escape"&&this.shown&&this.close()}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointer),document.removeEventListener("keydown",this.onDocumentKey)}show(){this.shown||(this.shown=!0,this.open=!0,document.addEventListener("pointerdown",this.onDocumentPointer),document.addEventListener("keydown",this.onDocumentKey),requestAnimationFrame(()=>this.renderRoot.querySelector(".actions button.primary")?.focus()))}close(){this.shown&&(this.shown=!1,this.open=!1,document.removeEventListener("pointerdown",this.onDocumentPointer),document.removeEventListener("keydown",this.onDocumentKey))}confirm(){this.emit("d-confirm",{}),this.close()}cancel(){this.emit("d-cancel",{}),this.close()}render(){return l`
      <span class="trigger" @click=${this.show}><slot></slot></span>
      ${this.shown?l`<div class="panel" role="alertdialog" aria-label=${this.title} data-placement=${this.placement} part="panel">
            <span class="title">
              <span class="glyph">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 21 20H3z"></path><path d="M12 9.5v4.5M12 17.2h.01"></path></svg>
              </span>
              ${this.title}
            </span>
            ${this.description?l`<p class="desc">${this.description}</p>`:d}
            <div class="actions">
              <button type="button" @click=${this.cancel}>${this.cancelText}</button>
              <button class="primary" type="button" @click=${this.confirm}>${this.confirmText}</button>
            </div>
          </div>`:d}
    `}};J.styles=[b,v`
      :host {
        position: relative;
        display: inline-block;
      }
      .trigger {
        display: inline-flex;
      }
      .panel {
        position: absolute;
        z-index: var(--ui-z-popover);
        left: 50%;
        width: 248px;
        padding: 12px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        transform: translateX(-50%);
        animation: pop-in var(--ui-duration-base) var(--ui-ease-spring);
      }
      .panel[data-placement='bottom'] {
        top: calc(100% + 8px);
        transform-origin: top center;
      }
      .panel[data-placement='top'] {
        bottom: calc(100% + 8px);
        transform-origin: bottom center;
      }
      .panel[data-placement='left'] {
        left: auto;
        right: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%);
        transform-origin: right center;
      }
      .panel[data-placement='right'] {
        left: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%);
        transform-origin: left center;
      }
      @keyframes pop-in {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(-3px) scale(0.97);
        }
      }
      .panel[data-placement='top'] {
        animation-name: pop-in-top;
      }
      @keyframes pop-in-top {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(3px) scale(0.97);
        }
      }
      .title {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 13px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .glyph {
        display: inline-flex;
        color: var(--ui-color-warning);
      }
      :host([danger]) .glyph {
        color: var(--ui-color-danger);
      }
      .desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.5;
        color: var(--ui-color-text-muted);
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 6px;
        margin-top: 12px;
      }
      .actions button {
        height: 28px;
        padding: 0 11px;
        border-radius: var(--ui-radius-control);
        font-size: 12px;
        border: 1px solid var(--ui-color-border);
        color: var(--ui-color-text);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .actions button:hover {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        border-color: var(--ui-color-border-strong);
      }
      .actions button.primary {
        border-color: transparent;
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      .actions button.primary:hover {
        background: color-mix(in srgb, var(--ui-color-primary) 88%, var(--ui-color-text));
      }
      :host([danger]) .actions button.primary {
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
      }
      @media (prefers-reduced-motion: reduce) {
        .panel {
          animation: none;
        }
      }
    `];Oe([n()],J.prototype,"title",2);Oe([n()],J.prototype,"description",2);Oe([n({attribute:"confirm-text"})],J.prototype,"confirmText",2);Oe([n({attribute:"cancel-text"})],J.prototype,"cancelText",2);Oe([n({reflect:!0})],J.prototype,"placement",2);Oe([n({type:Boolean,reflect:!0})],J.prototype,"danger",2);Oe([n({type:Boolean,reflect:!0})],J.prototype,"open",2);Oe([x()],J.prototype,"shown",2);J=Oe([g("d-popconfirm")],J);var dn=Object.defineProperty,cn=Object.getOwnPropertyDescriptor,Ji=e=>{throw TypeError(e)},ui=(e,t,r,o)=>{for(var i=o>1?void 0:o?cn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&dn(t,r,i),i},eo=(e,t,r)=>t.has(e)||Ji("Cannot "+r),Re=(e,t,r)=>(eo(e,t,"read from private field"),r?r.call(e):t.get(e)),Li=(e,t,r)=>t.has(e)?Ji("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),pn=(e,t,r,o)=>(eo(e,t,"write to private field"),t.set(e,r),r),un=(e,t,r,o)=>({set _(i){pn(e,t,i)},get _(){return Re(e,t,o)}}),ei,xe;const hn={info:'<circle cx="12" cy="12" r="8.5"></circle><path d="M12 11v5M12 8h.01"></path>',success:'<circle cx="12" cy="12" r="8.5"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path>',warning:'<path d="M12 3.5 21 20H3z"></path><path d="M12 9.5v4.5M12 17.2h.01"></path>',danger:'<circle cx="12" cy="12" r="8.5"></circle><path d="M12 8v4.5M12 16h.01"></path>'};let hr=class extends f{constructor(){super(...arguments),this.inline=!1,this.items=[],Li(this,ei,1),Li(this,xe,new Map)}push(e){const t=un(this,ei)._++,r=e.duration??5e3,o=[...this.items,{id:t,title:e.title,description:e.description??"",tone:e.tone??"info",duration:r,action:e.action??""}];return o.length>3&&o.splice(0,o.length-3).forEach(i=>{const a=Re(this,xe).get(i.id);a&&window.clearTimeout(a),Re(this,xe).delete(i.id)}),this.items=o,r>0&&Re(this,xe).set(t,window.setTimeout(()=>this.dismiss(t),r)),t}dismiss(e){const t=Re(this,xe).get(e);t&&window.clearTimeout(t),Re(this,xe).delete(e),this.renderRoot.querySelector(`[data-id="${e}"]`)?.classList.add("leaving"),window.setTimeout(()=>{this.items=this.items.filter(r=>r.id!==e)},180),this.emit("d-close",{id:e})}disconnectedCallback(){super.disconnectedCallback(),Re(this,xe).forEach(e=>window.clearTimeout(e)),Re(this,xe).clear()}render(){return l`
      ${this.items.map(e=>l`<div class=${`card ${e.tone}`} data-id=${e.id} role="alert">
          <span class="icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" .innerHTML=${hn[e.tone]}></svg>
          </span>
          <span class="body">
            <span class="title">${e.title}</span>
            ${e.description?l`<span class="desc">${e.description}</span>`:d}
            ${e.action?l`<button class="action" type="button" @click=${()=>this.emit("d-action",{id:e.id,item:e})}>${e.action}</button>`:d}
          </span>
          <button class="close" type="button" aria-label="Dismiss notification" @click=${()=>this.dismiss(e.id)}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
          </button>
          ${e.duration>0?l`<span class="progress" style=${`animation-duration:${e.duration}ms`} aria-hidden="true"></span>`:d}
        </div>`)}
    `}};ei=new WeakMap;xe=new WeakMap;hr.styles=[b,v`
      :host {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: var(--ui-z-toast);
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 340px;
        pointer-events: none;
      }
      .card {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 13px 14px 14px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        overflow: hidden;
        animation: slide-in var(--ui-duration-base) var(--ui-ease-emphasized);
        pointer-events: auto;
      }
      .card.leaving {
        animation: slide-out var(--ui-duration-fast) var(--ui-ease-standard) forwards;
      }
      @keyframes slide-in {
        from {
          opacity: 0;
          transform: translateX(14px) scale(0.98);
        }
      }
      @keyframes slide-out {
        to {
          opacity: 0;
          transform: translateX(14px);
        }
      }
      .icon {
        display: inline-flex;
        flex: none;
        margin-top: 1px;
      }
      .info .icon {
        color: var(--ui-color-info);
      }
      .success .icon {
        color: var(--ui-color-success);
      }
      .warning .icon {
        color: var(--ui-color-warning);
      }
      .danger .icon {
        color: var(--ui-color-danger);
      }
      .body {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        font-size: 13px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .desc {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .action {
        margin-top: 7px;
        height: 24px;
        padding: 0 8px;
        border-radius: 6px;
        border: 1px solid var(--ui-color-border);
        font-size: 11px;
        color: var(--ui-color-text);
      }
      .action:hover {
        border-color: var(--ui-color-border-strong);
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        flex: none;
        border-radius: var(--ui-radius-full);
        color: var(--ui-color-text-subtle);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .progress {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        transform-origin: left;
        background: color-mix(in srgb, var(--ui-color-primary) 50%, transparent);
        animation: tick linear forwards;
      }
      .success .progress {
        background: color-mix(in srgb, var(--ui-color-success) 55%, transparent);
      }
      .warning .progress {
        background: color-mix(in srgb, var(--ui-color-warning) 55%, transparent);
      }
      .danger .progress {
        background: color-mix(in srgb, var(--ui-color-danger) 55%, transparent);
      }
      .card:hover .progress {
        animation-play-state: paused;
      }
      @keyframes tick {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
      :host([inline]) {
        position: relative;
        inset: auto;
        width: 100%;
      }
      @media (prefers-reduced-motion: reduce) {
        .card {
          animation-duration: 0.01ms;
        }
      }
    `];ui([n({type:Boolean,reflect:!0})],hr.prototype,"inline",2);ui([x()],hr.prototype,"items",2);hr=ui([g("d-notification")],hr);var vn=Object.defineProperty,gn=Object.getOwnPropertyDescriptor,Ur=(e,t,r,o)=>{for(var i=o>1?void 0:o?gn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&vn(t,r,i),i};const bn={success:'<path d="m7 12.5 3.4 3.4L17.5 8.5"></path>',error:'<path d="M8.5 8.5l7 7M15.5 8.5l-7 7"></path>',warning:'<path d="M12 7.5v5M12 16h.01"></path>',info:'<path d="M12 11v5.5M12 7.8h.01"></path>'};let It=class extends f{constructor(){super(...arguments),this.status="info",this.title="",this.description=""}render(){return l`
      <div class=${`wrap ${this.status}`} part="result" role="status">
        <span class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" .innerHTML=${bn[this.status]}></svg>
        </span>
        <h3 class="title">${this.title}</h3>
        ${this.description?l`<p class="desc">${this.description}</p>`:""}
        <div class="extra"><slot></slot></div>
      </div>
    `}};It.styles=[b,v`
      :host {
        display: block;
      }
      .wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 36px 24px;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 54px;
        height: 54px;
        border-radius: var(--ui-radius-full);
        margin-bottom: 14px;
      }
      .badge svg {
        width: 26px;
        height: 26px;
      }
      .success .badge {
        color: var(--ui-color-success);
        background: color-mix(in srgb, var(--ui-color-success) 12%, var(--ui-color-surface));
      }
      .error .badge {
        color: var(--ui-color-danger);
        background: color-mix(in srgb, var(--ui-color-danger) 11%, var(--ui-color-surface));
      }
      .warning .badge {
        color: var(--ui-color-warning);
        background: color-mix(in srgb, var(--ui-color-warning) 13%, var(--ui-color-surface));
      }
      .info .badge {
        color: var(--ui-color-info);
        background: color-mix(in srgb, var(--ui-color-info) 11%, var(--ui-color-surface));
      }
      .title {
        margin: 0;
        font-size: 17px;
        line-height: 23px;
        font-weight: 600;
        letter-spacing: -0.015em;
        color: var(--ui-color-text);
      }
      .desc {
        max-width: 380px;
        margin: 6px 0 0;
        font-size: 13px;
        line-height: 19px;
        color: var(--ui-color-text-muted);
      }
      .extra {
        display: flex;
        gap: 8px;
        margin-top: 18px;
      }
      .extra:empty {
        display: none;
      }
    `];Ur([n({reflect:!0})],It.prototype,"status",2);Ur([n()],It.prototype,"title",2);Ur([n()],It.prototype,"description",2);It=Ur([g("d-result")],It);var fn=Object.defineProperty,mn=Object.getOwnPropertyDescriptor,Qt=(e,t,r,o)=>{for(var i=o>1?void 0:o?mn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&fn(t,r,i),i};let We=class extends f{constructor(){super(...arguments),this.size=20,this.label="",this.tip="",this.tone="accent",this.spinning=!1}render(){return this.spinning?l`
        <slot></slot>
        <span class="overlay" role="status" aria-live="polite">
          <span class="ring" style=${`--size:${this.size}px`}></span>
          ${this.tip?l`<span class="label">${this.tip}</span>`:d}
        </span>
      `:l`
      <span class="spin" role="status" aria-live="polite" style=${`--size:${this.size}px`}>
        <span class="ring"></span>
        ${this.label?l`<span class="label">${this.label}</span>`:d}
      </span>
    `}};We.styles=[b,v`
      :host {
        display: inline-block;
        position: relative;
      }
      .spin {
        display: inline-flex;
        align-items: center;
        gap: 9px;
      }
      .ring {
        position: relative;
        width: var(--size, 20px);
        height: var(--size, 20px);
        flex: none;
        border-radius: var(--ui-radius-full);
        border: 2px solid color-mix(in srgb, var(--ui-color-text) 10%, transparent);
        border-top-color: var(--ui-color-primary);
        animation: rotate 0.72s linear infinite;
      }
      :host([tone='neutral']) .ring {
        border-top-color: var(--ui-color-text-muted);
      }
      :host([tone='inverse']) .ring {
        border-color: color-mix(in srgb, var(--ui-color-primary-on) 24%, transparent);
        border-top-color: var(--ui-color-primary-on);
      }
      @keyframes rotate {
        to {
          transform: rotate(360deg);
        }
      }
      .label {
        font-size: 12px;
        color: var(--ui-color-text-muted);
      }
      .overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: inherit;
        background: color-mix(in srgb, var(--ui-color-surface) 72%, transparent);
        backdrop-filter: blur(1.5px);
        z-index: 2;
      }
      .overlay .ring {
        --size: 22px;
      }
      @media (prefers-reduced-motion: reduce) {
        .ring {
          animation-duration: 2.4s;
        }
      }
    `];Qt([n({type:Number})],We.prototype,"size",2);Qt([n()],We.prototype,"label",2);Qt([n()],We.prototype,"tip",2);Qt([n({reflect:!0})],We.prototype,"tone",2);Qt([n({type:Boolean,reflect:!0})],We.prototype,"spinning",2);We=Qt([g("d-spin")],We);var xn=Object.defineProperty,yn=Object.getOwnPropertyDescriptor,V=(e,t,r,o)=>{for(var i=o>1?void 0:o?yn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&xn(t,r,i),i};let B=class extends f{constructor(){super(...arguments),this.steps=[],this.skipLabel="Skip",this.backLabel="Back",this.nextLabel="Next",this.doneLabel="Done",this.open=!1,this.current=0,this.index=0,this.box=null,this.panelTop=0,this.panelLeft=0,this.measure=()=>{if(!this.open)return;const e=this.steps[this.index];if(!e)return;const t=document.querySelector(e.target);if(!t){this.box=null,this.panelLeft=Math.max(12,(window.innerWidth-300)/2),this.panelTop=Math.max(12,(window.innerHeight-170)/2);return}const r=t.getBoundingClientRect();this.box={top:r.top-4,left:r.left-4,width:r.width+8,height:r.height+8};const o=e.placement??"bottom",i=300,a=168;let s=r.left+r.width/2-i/2,p=r.bottom+12;o==="top"&&(p=r.top-a-12),o==="left"&&(s=r.left-i-12,p=r.top+r.height/2-a/2),o==="right"&&(s=r.right+12,p=r.top+r.height/2-a/2),p+a>window.innerHeight-12&&(p=Math.max(12,r.top-a-12)),this.panelLeft=Math.max(12,Math.min(window.innerWidth-i-12,s)),this.panelTop=Math.max(12,Math.min(window.innerHeight-a-12,p))},this.onKey=e=>{this.open&&(e.key==="Escape"?this.close():e.key==="ArrowRight"?this.next():e.key==="ArrowLeft"&&this.prev())}}willUpdate(e){e.has("current")&&(this.index=Math.max(0,Math.min(this.steps.length-1,this.current))),(e.has("open")||e.has("current"))&&requestAnimationFrame(()=>this.measure())}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this.measure),window.addEventListener("scroll",this.measure,!0),document.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.measure),window.removeEventListener("scroll",this.measure,!0),document.removeEventListener("keydown",this.onKey)}go(e){const t=Math.max(0,Math.min(this.steps.length-1,e));this.index=t,this.current=t,this.emit("d-change",{current:t,step:this.steps[t]}),requestAnimationFrame(()=>this.measure())}next(){this.index>=this.steps.length-1?this.close():this.go(this.index+1)}prev(){this.go(this.index-1)}close(){this.open=!1,this.emit("d-close",{})}render(){if(!this.open)return d;const e=this.steps[this.index];return e?l`
      ${this.box?l`<div class="spot" style=${`top:${this.box.top}px;left:${this.box.left}px;width:${this.box.width}px;height:${this.box.height}px`}></div>`:d}
      <div class="panel" role="dialog" aria-modal="true" aria-label=${e.title} style=${`top:${this.panelTop}px;left:${this.panelLeft}px`}>
        <div class="head">
          <span class="count">Step ${this.index+1} of ${this.steps.length}</span>
          <button class="close" type="button" aria-label="Close tour" @click=${this.close}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
          </button>
        </div>
        <h3 class="title">${e.title}</h3>
        ${e.description?l`<p class="desc">${e.description}</p>`:d}
        <div class="dots">${this.steps.map((t,r)=>l`<span class=${r===this.index?"on":""}></span>`)}</div>
        <div class="foot">
          <button class="skip" type="button" @click=${this.close}>${this.skipLabel}</button>
          <button class="btn" type="button" ?disabled=${this.index===0} @click=${this.prev}>${this.backLabel}</button>
          <button class="btn primary" type="button" @click=${this.next}>${this.index===this.steps.length-1?this.doneLabel:this.nextLabel}</button>
        </div>
      </div>
    `:d}};B.styles=[b,v`
      :host {
        display: contents;
      }
      .spot {
        position: fixed;
        z-index: calc(var(--ui-z-modal) + 1);
        border-radius: 10px;
        box-shadow: 0 0 0 9999px color-mix(in srgb, var(--ui-color-bg) 66%, transparent);
        border: 1.5px solid var(--ui-color-primary);
        pointer-events: none;
        transition:
          top var(--ui-duration-slow) var(--ui-ease-standard),
          left var(--ui-duration-slow) var(--ui-ease-standard),
          width var(--ui-duration-slow) var(--ui-ease-standard),
          height var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .panel {
        position: fixed;
        z-index: calc(var(--ui-z-modal) + 2);
        width: 300px;
        padding: 14px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: tour-in var(--ui-duration-base) var(--ui-ease-emphasized);
      }
      @keyframes tour-in {
        from {
          opacity: 0;
          transform: translateY(4px) scale(0.98);
        }
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .count {
        font-size: 10px;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
        font-weight: 600;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: var(--ui-radius-full);
        color: var(--ui-color-text-subtle);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      .title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: var(--ui-color-text);
      }
      .desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.55;
        color: var(--ui-color-text-muted);
      }
      .foot {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 14px;
      }
      .skip {
        margin-right: auto;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        padding: 4px 2px;
      }
      .skip:hover {
        color: var(--ui-color-text);
      }
      .btn {
        height: 28px;
        padding: 0 10px;
        border-radius: var(--ui-radius-control);
        border: 1px solid var(--ui-color-border);
        font-size: 11px;
        color: var(--ui-color-text);
      }
      .btn:hover {
        border-color: var(--ui-color-border-strong);
      }
      .btn:disabled {
        opacity: 0.4;
      }
      .btn.primary {
        border-color: transparent;
        background: var(--ui-color-primary);
        color: var(--ui-color-primary-on);
      }
      .btn.primary:hover {
        background: color-mix(in srgb, var(--ui-color-primary) 88%, var(--ui-color-text));
      }
      .dots {
        display: flex;
        gap: 4px;
        margin-top: 10px;
      }
      .dots span {
        width: 4px;
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-border-strong);
      }
      .dots span.on {
        width: 12px;
        background: var(--ui-color-primary);
      }
      @media (prefers-reduced-motion: reduce) {
        .spot,
        .panel {
          transition: none;
          animation: none;
        }
      }
    `];V([n({attribute:!1})],B.prototype,"steps",2);V([n({attribute:"skip-label"})],B.prototype,"skipLabel",2);V([n({attribute:"back-label"})],B.prototype,"backLabel",2);V([n({attribute:"next-label"})],B.prototype,"nextLabel",2);V([n({attribute:"done-label"})],B.prototype,"doneLabel",2);V([n({type:Boolean,reflect:!0})],B.prototype,"open",2);V([n({type:Number})],B.prototype,"current",2);V([x()],B.prototype,"index",2);V([x()],B.prototype,"box",2);V([x()],B.prototype,"panelTop",2);V([x()],B.prototype,"panelLeft",2);B=V([g("d-tour")],B);var wn=Object.defineProperty,kn=Object.getOwnPropertyDescriptor,kr=(e,t,r,o)=>{for(var i=o>1?void 0:o?kn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&wn(t,r,i),i};let xt=class extends f{constructor(){super(...arguments),this.direction="horizontal",this.align="center",this.wrap=!1,this.size="md"}gapValue(){if(typeof this.size=="number")return`${this.size}px`;const e={sm:"var(--ui-space-2)",md:"var(--ui-space-3)",lg:"var(--ui-space-4)"};return e[this.size]??e.md}render(){return l`
      <div
        class="space align-${this.align} ${this.direction==="vertical"?"vertical":""} ${this.wrap?"wrap":""}"
        style="gap:${this.gapValue()}"
      >
        <slot></slot>
      </div>
    `}};xt.styles=[b,v`
      :host {
        display: inline-flex;
        max-width: 100%;
      }
      .space {
        display: inline-flex;
        max-width: 100%;
      }
      .space.vertical {
        flex-direction: column;
      }
      .space.wrap {
        flex-wrap: wrap;
      }
      .space.align-start {
        align-items: flex-start;
      }
      .space.align-center {
        align-items: center;
      }
      .space.align-end {
        align-items: flex-end;
      }
      .space.align-baseline {
        align-items: baseline;
      }
    `];kr([n({type:String,reflect:!0})],xt.prototype,"direction",2);kr([n({type:String,attribute:"align"})],xt.prototype,"align",2);kr([n({type:Boolean,reflect:!0})],xt.prototype,"wrap",2);kr([n({attribute:!1})],xt.prototype,"size",2);xt=kr([g("d-space")],xt);var $n=Object.defineProperty,zn=Object.getOwnPropertyDescriptor,Mt=(e,t,r,o)=>{for(var i=o>1?void 0:o?zn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&$n(t,r,i),i};let De=class extends f{constructor(){super(...arguments),this.direction="row",this.align="center",this.justify="start",this.wrap=!1,this.inline=!1,this.gap="md"}gapValue(){if(typeof this.gap=="number")return`${this.gap}px`;const e={none:"0px",xs:"var(--ui-space-1)",sm:"var(--ui-space-2)",md:"var(--ui-space-3)",lg:"var(--ui-space-4)"};return e[this.gap]??e.md}render(){return l`
      <div
        class="flex ${this.direction} align-${this.align} justify-${this.justify} ${this.wrap?"wrap":""} ${this.inline?"inline":""}"
        style="gap:${this.gapValue()}"
      >
        <slot></slot>
      </div>
    `}};De.styles=[b,v`
      :host {
        display: block;
      }
      .flex {
        display: flex;
        min-width: 0;
      }
      .flex.inline {
        display: inline-flex;
      }
      .flex.row {
        flex-direction: row;
      }
      .flex.column {
        flex-direction: column;
      }
      .flex.wrap {
        flex-wrap: wrap;
      }
      .flex.align-start {
        align-items: flex-start;
      }
      .flex.align-center {
        align-items: center;
      }
      .flex.align-end {
        align-items: flex-end;
      }
      .flex.align-stretch {
        align-items: stretch;
      }
      .flex.align-baseline {
        align-items: baseline;
      }
      .flex.justify-start {
        justify-content: flex-start;
      }
      .flex.justify-center {
        justify-content: center;
      }
      .flex.justify-end {
        justify-content: flex-end;
      }
      .flex.justify-between {
        justify-content: space-between;
      }
      .flex.justify-around {
        justify-content: space-around;
      }
    `];Mt([n({type:String,reflect:!0})],De.prototype,"direction",2);Mt([n({type:String})],De.prototype,"align",2);Mt([n({type:String})],De.prototype,"justify",2);Mt([n({type:Boolean,reflect:!0})],De.prototype,"wrap",2);Mt([n({type:Boolean,reflect:!0})],De.prototype,"inline",2);Mt([n({attribute:!1})],De.prototype,"gap",2);De=Mt([g("d-flex")],De);var Dn=Object.defineProperty,Mn=Object.getOwnPropertyDescriptor,Zt=(e,t,r,o)=>{for(var i=o>1?void 0:o?Mn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Dn(t,r,i),i};let Xe=class extends f{constructor(){super(...arguments),this.columns=0,this.minColumn="200px",this.gap="var(--ui-space-4)",this.dense=!1,this.fill=!1}template(){if(this.columns>0)return`repeat(${Math.min(12,this.columns)}, minmax(0, 1fr))`;const e=`minmax(min(${this.minColumn}, 100%), 1fr)`;return`repeat(${this.fill?"auto-fill":"auto-fit"}, ${e})`}render(){const e=typeof this.gap=="number"?`${this.gap}px`:this.gap;return l`
      <div
        class="grid ${this.dense?"dense":""}"
        style="grid-template-columns:${this.template()};gap:${e}"
      >
        <slot></slot>
      </div>
    `}};Xe.styles=[b,v`
      :host {
        display: block;
      }
      .grid {
        display: grid;
        min-width: 0;
      }
      .grid.dense {
        grid-auto-flow: dense;
      }
    `];Zt([n({type:Number})],Xe.prototype,"columns",2);Zt([n({type:String,attribute:"min-column"})],Xe.prototype,"minColumn",2);Zt([n({attribute:!1})],Xe.prototype,"gap",2);Zt([n({type:Boolean,reflect:!0})],Xe.prototype,"dense",2);Zt([n({type:Boolean,attribute:"fill"})],Xe.prototype,"fill",2);Xe=Zt([g("d-grid")],Xe);var Cn=Object.defineProperty,jn=Object.getOwnPropertyDescriptor,$r=(e,t,r,o)=>{for(var i=o>1?void 0:o?jn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Cn(t,r,i),i};let yt=class extends f{constructor(){super(...arguments),this.type="horizontal",this.align="center",this.dashed=!1,this.inset=!1,this.hasLabel=!1}connectedCallback(){super.connectedCallback(),this.hasLabel=!!this.textContent?.trim().length,this.hasLabel?this.setAttribute("data-plain",""):this.removeAttribute("data-plain")}render(){return l`
      <div class="line ${this.dashed?"dashed":""} ${this.align}" role="separator" aria-orientation=${this.type}>
        ${this.hasLabel?l`<span class="label"><slot></slot></span>`:d}
      </div>
    `}};yt.styles=[b,v`
      :host {
        display: block;
      }
      :host([type='vertical']) {
        display: inline-block;
        align-self: stretch;
        height: 1em;
        vertical-align: middle;
      }
      .line {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        color: var(--ui-color-text-subtle);
        font-size: var(--ui-text-caption-1);
        line-height: var(--ui-leading-caption-1);
        white-space: nowrap;
      }
      .line::before,
      .line::after {
        content: '';
        flex: 1;
        border-top: 1px solid var(--ui-color-separator-opaque);
      }
      .line.dashed::before,
      .line.dashed::after {
        border-top-style: dashed;
      }
      :host([type='vertical']) .line {
        height: 100%;
        gap: 0;
      }
      :host([type='vertical']) .line::before {
        flex: none;
        width: 0;
        height: 100%;
        border-top: 0;
        border-left: 1px solid var(--ui-color-separator-opaque);
      }
      :host([type='vertical']) .line::after {
        display: none;
      }
      :host([type='vertical']) .label {
        display: none;
      }
      .label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 var(--ui-space-1);
      }
      .label:empty {
        display: none;
      }
      :host([data-plain]) .label {
        color: var(--ui-color-text);
      }
      .line.start::before {
        flex: 0 0 5%;
      }
      .line.end::after {
        flex: 0 0 5%;
      }
      :host([inset]) {
        padding-inline: var(--ui-space-4);
      }
    `];$r([n({type:String,reflect:!0})],yt.prototype,"type",2);$r([n({type:String,reflect:!0})],yt.prototype,"align",2);$r([n({type:Boolean,reflect:!0})],yt.prototype,"dashed",2);$r([n({type:Boolean,reflect:!0})],yt.prototype,"inset",2);yt=$r([g("d-divider")],yt);var Pn=Object.defineProperty,An=Object.getOwnPropertyDescriptor,_=(e,t,r,o)=>{for(var i=o>1?void 0:o?An(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Pn(t,r,i),i};let A=class extends f{constructor(){super(...arguments),this.items=[],this.value=[],this.leftTitle="Available",this.rightTitle="Selected",this.searchPlaceholder="Search",this.emptyText="No items",this.searchable=!0,this.showCount=!0,this.disabled=!1,this.leftQuery="",this.rightQuery="",this.leftChecked=[],this.rightChecked=[]}source(){return this.items.filter(e=>!this.value.includes(e.key))}target(){return this.items.filter(e=>this.value.includes(e.key))}toggle(e,t){return e.includes(t)?e.filter(r=>r!==t):[...e,t]}move(e,t){if(this.disabled||e.length===0)return;const r=t?[...this.value,...e.filter(o=>!this.value.includes(o))]:this.value.filter(o=>!e.includes(o));this.value=r,this.leftChecked=[],this.rightChecked=[],this.emit("d-change",{value:r,moved:e,direction:t?"right":"left"})}renderPanel(e,t,r,o,i){const a=t.filter(c=>c.label.toLowerCase().includes(r.toLowerCase())),s=a.filter(c=>!c.disabled),p=s.length>0&&s.every(c=>o.includes(c.key));return l`
      <section class="panel" aria-label=${i}>
        <header class="panel-head">
          <label class="row" style="min-height:0;padding:0;gap:8px;cursor:pointer">
            <input
              type="checkbox"
              .checked=${p}
              ?disabled=${this.disabled||s.length===0}
              aria-label=${`${i}: select all`}
              @change=${c=>{const y=c.target.checked,h=s.map(u=>u.key);e==="left"?this.leftChecked=y?h:[]:this.rightChecked=y?h:[]}}
            />
            ${i}
          </label>
          ${this.showCount?l`<span>${o.length}/${t.length}</span>`:d}
        </header>
        ${this.searchable?l`
              <div class="search">
                <input
                  type="search"
                  placeholder=${this.searchPlaceholder}
                  .value=${r}
                  ?disabled=${this.disabled}
                  @input=${c=>{const y=c.target.value;e==="left"?this.leftQuery=y:this.rightQuery=y}}
                />
              </div>
            `:d}
        ${a.length===0?l`<div class="empty">${this.emptyText}</div>`:l`
              <div class="list" role="group" aria-label=${i}>
                ${a.map(c=>l`
                    <label class="row" ?data-disabled=${c.disabled||this.disabled}>
                      <input
                        type="checkbox"
                        .checked=${o.includes(c.key)}
                        ?disabled=${c.disabled||this.disabled}
                        @change=${()=>{e==="left"?this.leftChecked=this.toggle(this.leftChecked,c.key):this.rightChecked=this.toggle(this.rightChecked,c.key)}}
                      />
                      <span class="text">
                        <strong>${c.label}</strong>
                        ${c.description?l`<small>${c.description}</small>`:d}
                      </span>
                    </label>
                  `)}
              </div>
            `}
      </section>
    `}render(){const e=this.source(),t=this.target(),r=this.leftChecked.length>0&&!this.disabled,o=this.rightChecked.length>0&&!this.disabled;return l`
      <div class="wrap">
        ${this.renderPanel("left",e,this.leftQuery,this.leftChecked,this.leftTitle)}
        <div class="actions">
          <button
            type="button"
            aria-label="Move selected right"
            ?disabled=${!r}
            @click=${()=>this.move(this.leftChecked,!0)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
          <button
            type="button"
            aria-label="Move selected left"
            ?disabled=${!o}
            @click=${()=>this.move(this.rightChecked,!1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
          </button>
        </div>
        ${this.renderPanel("right",t,this.rightQuery,this.rightChecked,this.rightTitle)}
      </div>
    `}};A.styles=[b,v`
      :host {
        display: block;
      }
      .wrap {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        align-items: stretch;
        gap: var(--ui-space-3);
      }
      .panel {
        display: flex;
        flex-direction: column;
        min-width: 0;
        height: var(--d-transfer-height, 280px);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
        overflow: hidden;
      }
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-2);
        min-height: 38px;
        padding: 0 var(--ui-space-3);
        border-bottom: 1px solid var(--ui-color-separator);
        font-size: 12px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .panel-head span {
        color: var(--ui-color-text-subtle);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .search {
        margin: var(--ui-space-2) var(--ui-space-2) 0;
      }
      .search input {
        width: 100%;
        height: 30px;
        padding: 0 var(--ui-space-3);
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-field);
        color: var(--ui-color-text);
        font-size: 12px;
        outline: none;
      }
      .search input:focus-visible {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      .list {
        flex: 1;
        overflow: auto;
        padding: var(--ui-space-1);
        scrollbar-width: thin;
      }
      .row {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        min-height: 34px;
        padding: 0 var(--ui-space-2);
        border-radius: var(--ui-radius-control);
        cursor: pointer;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .row:hover {
        background: color-mix(in srgb, var(--ui-color-text) 4%, transparent);
      }
      .row:has(input:focus-visible) {
        box-shadow: inset 0 0 0 2px var(--ui-color-primary);
      }
      .row[data-disabled] {
        opacity: 0.45;
        cursor: default;
      }
      .row input {
        accent-color: var(--ui-color-primary);
        width: 14px;
        height: 14px;
        margin: 0;
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
        line-height: 1.35;
      }
      .text strong {
        font-size: 12px;
        font-weight: 500;
        color: var(--ui-color-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .text small {
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .empty {
        display: grid;
        place-items: center;
        flex: 1;
        color: var(--ui-color-text-subtle);
        font-size: 12px;
      }
      .actions {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: var(--ui-space-2);
      }
      .actions button {
        width: 32px;
        height: 32px;
        display: grid;
        place-items: center;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .actions button:hover:not(:disabled) {
        background: var(--ui-color-fill);
        border-color: var(--ui-color-border-strong);
      }
      .actions button:active:not(:disabled) {
        transform: scale(0.94);
      }
      .actions button:disabled {
        opacity: 0.4;
      }
      .actions svg {
        width: 14px;
        height: 14px;
      }
      @media (max-width: 640px) {
        .wrap {
          grid-template-columns: minmax(0, 1fr);
        }
        .actions {
          flex-direction: row;
          order: 1;
        }
        .panel {
          height: 210px;
        }
      }
    `];_([n({attribute:!1})],A.prototype,"items",2);_([n({attribute:!1})],A.prototype,"value",2);_([n({type:String})],A.prototype,"leftTitle",2);_([n({type:String})],A.prototype,"rightTitle",2);_([n({attribute:"search-placeholder"})],A.prototype,"searchPlaceholder",2);_([n({attribute:"empty-text"})],A.prototype,"emptyText",2);_([n({type:Boolean})],A.prototype,"searchable",2);_([n({type:Boolean,attribute:"show-count"})],A.prototype,"showCount",2);_([n({type:Boolean,reflect:!0})],A.prototype,"disabled",2);_([x()],A.prototype,"leftQuery",2);_([x()],A.prototype,"rightQuery",2);_([x()],A.prototype,"leftChecked",2);_([x()],A.prototype,"rightChecked",2);A=_([g("d-transfer")],A);var Sn=Object.defineProperty,On=Object.getOwnPropertyDescriptor,Jt=(e,t,r,o)=>{for(var i=o>1?void 0:o?On(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Sn(t,r,i),i};let Ge=class extends f{constructor(){super(...arguments),this.orientation="horizontal",this.value=50,this.min=15,this.max=85,this.disabled=!1,this.dragging=!1,this.ratio=50,this.onPointerMove=e=>{if(!this.dragging)return;const t=this.renderRoot.querySelector(".split");if(!t)return;const r=t.getBoundingClientRect(),o=this.orientation==="horizontal"?(e.clientX-r.left)/r.width*100:(e.clientY-r.top)/r.height*100;this.apply(o)},this.stopDrag=()=>{this.dragging&&(this.dragging=!1,this.renderRoot.querySelector(".handle")?.removeAttribute("data-active"),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.stopDrag),window.removeEventListener("pointercancel",this.stopDrag),this.emit("d-change",{value:Math.round(this.ratio)}))},this.startDrag=e=>{this.disabled||e.button!==0||(e.preventDefault(),this.dragging=!0,this.renderRoot.querySelector(".handle")?.setAttribute("data-active",""),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.stopDrag),window.addEventListener("pointercancel",this.stopDrag))},this.onKey=e=>{if(this.disabled)return;const t=this.orientation==="horizontal"?"ArrowLeft":"ArrowUp",r=this.orientation==="horizontal"?"ArrowRight":"ArrowDown";if(e.key!==t&&e.key!==r&&e.key!=="Home"&&e.key!=="End")return;e.preventDefault();const o=e.shiftKey?10:2;e.key==="Home"?this.apply(this.min):e.key==="End"?this.apply(this.max):this.apply(this.ratio+(e.key===r?o:-o))}}clamp(e){return Math.min(this.max,Math.max(this.min,e))}apply(e,t=!0){const r=this.clamp(e);r!==this.ratio&&(this.ratio=r,this.value=r,this.renderRoot.querySelector(".split")?.style.setProperty("--split",`${r}%`),this.renderRoot.querySelector(".handle")?.setAttribute("aria-valuenow",String(Math.round(r))),t&&this.emit("d-change",{value:Math.round(r)}))}connectedCallback(){super.connectedCallback(),this.ratio=this.clamp(this.value)}disconnectedCallback(){super.disconnectedCallback(),this.stopDrag()}render(){return l`
      <div
        class="split ${this.orientation}"
        style="--split:${this.clamp(this.value)}%"
      >
        <div class="pane"><slot name="start"></slot></div>
        <div
          class="handle"
          role="separator"
          tabindex=${this.disabled?-1:0}
          aria-orientation=${this.orientation}
          aria-label="Resize panels"
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-valuenow=${Math.round(this.ratio)}
          @pointerdown=${this.startDrag}
          @keydown=${this.onKey}
        >
          <span class="grip" aria-hidden="true">
            <span><i></i><i></i></span>
            <span><i></i><i></i></span>
          </span>
        </div>
        <div class="pane"><slot name="end"></slot></div>
      </div>
    `}};Ge.styles=[b,v`
      :host {
        display: block;
        height: var(--d-splitter-height, 320px);
      }
      .split {
        display: grid;
        height: 100%;
        min-height: 0;
        min-width: 0;
      }
      .split.horizontal {
        grid-template-columns: minmax(0, var(--split)) 7px minmax(0, 1fr);
        grid-template-rows: 100%;
      }
      .split.vertical {
        grid-template-columns: 100%;
        grid-template-rows: minmax(0, var(--split)) 7px minmax(0, 1fr);
      }
      .pane {
        min-width: 0;
        min-height: 0;
        overflow: auto;
      }
      .pane ::slotted(*) {
        height: 100%;
      }
      .handle {
        position: relative;
        display: grid;
        place-items: center;
        border: 0;
        background: transparent;
        touch-action: none;
        user-select: none;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .handle::before {
        content: '';
        position: absolute;
        background: var(--ui-color-separator-opaque);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .split.horizontal .handle {
        cursor: col-resize;
      }
      .split.horizontal .handle::before {
        width: 1px;
        height: 100%;
      }
      .split.vertical .handle {
        cursor: row-resize;
      }
      .split.vertical .handle::before {
        height: 1px;
        width: 100%;
      }
      .handle:hover::before,
      .handle[data-active]::before,
      .handle:focus-visible::before {
        background: var(--ui-color-primary);
      }
      .split.horizontal .handle:hover::before,
      .split.horizontal .handle[data-active]::before,
      .split.horizontal .handle:focus-visible::before {
        width: 3px;
      }
      .split.vertical .handle:hover::before,
      .split.vertical .handle[data-active]::before,
      .split.vertical .handle:focus-visible::before {
        height: 3px;
      }
      .grip {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 4px;
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-subtle);
        box-shadow: var(--ui-shadow-sm);
      }
      .split.horizontal .grip {
        flex-direction: column;
      }
      .grip i {
        display: block;
        width: 2px;
        height: 2px;
        border-radius: 50%;
        background: currentColor;
      }
      .grip span {
        display: flex;
        gap: 2px;
      }
      .split.horizontal .grip span {
        flex-direction: column;
      }
      .handle[data-active] .grip {
        border-color: var(--ui-color-primary);
        color: var(--ui-color-primary);
      }
    `];Jt([n({type:String,reflect:!0})],Ge.prototype,"orientation",2);Jt([n({type:Number})],Ge.prototype,"value",2);Jt([n({type:Number})],Ge.prototype,"min",2);Jt([n({type:Number})],Ge.prototype,"max",2);Jt([n({type:Boolean,reflect:!0})],Ge.prototype,"disabled",2);Ge=Jt([g("d-splitter")],Ge);var En=Object.defineProperty,Ln=Object.getOwnPropertyDescriptor,Hr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Ln(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&En(t,r,i),i};let qt=class extends f{constructor(){super(...arguments),this.comments=[],this.replyLabel="Reply",this.likeLabel="Like"}initials(e){return e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]?.toUpperCase()).join("")}renderComment(e,t=!1){const r=e.avatar??"",o=/^(https?:|data:|\/)/.test(r);return l`
      <article class="comment" aria-label=${e.author}>
        <span class="avatar" aria-hidden="true">
          ${o?l`<img src=${r} alt="" />`:this.initials(e.author)}
        </span>
        <div class="body">
          <header class="head">
            <strong>${e.author}</strong>
            ${e.time?l`<time>${e.time}</time>`:d}
          </header>
          <p class="content">${e.content}</p>
          <div class="actions">
            <button
              type="button"
              aria-label=${`Reply to ${e.author}`}
              @click=${()=>this.emit("d-reply",{id:e.id,author:e.author})}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17 4 12l5-5"/><path d="M4 12h9a7 7 0 0 1 7 7v1"/></svg>
              ${this.replyLabel}
            </button>
            <button
              type="button"
              class=${e.likes?"liked":""}
              aria-label=${`Like ${e.author}'s comment`}
              @click=${()=>this.emit("d-like",{id:e.id,likes:e.likes??0})}
            >
              <svg viewBox="0 0 24 24" fill=${e.likes?"currentColor":"none"} stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1Z"/></svg>
              ${e.likes?e.likes:this.likeLabel}
            </button>
          </div>
          ${!t&&e.replies?.length?l`
                <div class="replies">
                  ${e.replies.map(i=>l`${this.renderComment(i,!0)}`)}
                </div>
              `:d}
        </div>
      </article>
    `}render(){return l`
      ${this.comments.map(e=>l`<div class="thread">${this.renderComment(e)}</div>`)}
    `}};qt.styles=[b,v`
      :host {
        display: block;
      }
      .thread + .thread {
        margin-top: var(--ui-space-4);
      }
      .comment {
        display: grid;
        grid-template-columns: 32px minmax(0, 1fr);
        gap: var(--ui-space-3);
      }
      .avatar {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, var(--ui-color-surface));
        color: var(--ui-color-primary);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.02em;
        overflow: hidden;
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .body {
        min-width: 0;
      }
      .head {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: var(--ui-space-2);
        font-size: 12px;
      }
      .head strong {
        color: var(--ui-color-text);
        font-weight: 600;
      }
      .head time {
        color: var(--ui-color-text-subtle);
        font-size: 11px;
      }
      .content {
        margin: 3px 0 0;
        font-size: 13px;
        line-height: var(--ui-leading-body-dense);
        color: var(--ui-color-text);
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        margin-top: 6px;
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 6px;
        margin-left: -6px;
        border-radius: 6px;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .actions button:hover {
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .actions button:active {
        transform: scale(0.96);
      }
      .actions svg {
        width: 13px;
        height: 13px;
      }
      .actions .liked {
        color: var(--ui-color-primary);
      }
      .replies {
        margin-top: var(--ui-space-3);
        padding-left: var(--ui-space-4);
        border-left: 2px solid var(--ui-color-separator);
      }
      .replies .comment + .comment {
        margin-top: var(--ui-space-3);
      }
    `];Hr([n({attribute:!1})],qt.prototype,"comments",2);Hr([n({attribute:"reply-label"})],qt.prototype,"replyLabel",2);Hr([n({attribute:"like-label"})],qt.prototype,"likeLabel",2);qt=Hr([g("d-comment")],qt);var Bn=Object.defineProperty,_n=Object.getOwnPropertyDescriptor,it=(e,t,r,o)=>{for(var i=o>1?void 0:o?_n(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Bn(t,r,i),i};let ue=class extends f{constructor(){super(...arguments),this.tone="default",this.size="sm",this.closable=!1,this.round=!1,this.bordered=!1,this.dot=!1,this.disabled=!1}close(){if(this.disabled)return;const e=new CustomEvent("d-close",{detail:{id:this.id,tone:this.tone},bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(e)&&this.remove()}render(){return l`
      <span class="tag">
        ${this.dot?l`<span class="dot" aria-hidden="true"></span>`:d}
        <span class="label"><slot></slot></span>
        ${this.closable?l`
              <button type="button" class="close" aria-label="Remove tag" @click=${this.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            `:d}
      </span>
    `}};ue.styles=[b,v`
      :host {
        display: inline-flex;
        max-width: 100%;
        vertical-align: middle;
      }
      .tag {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 22px;
        padding: 0 7px;
        max-width: 100%;
        border: 1px solid var(--tag-border, transparent);
        border-radius: 6px;
        background: var(--tag-bg, var(--ui-color-neutral-soft));
        color: var(--tag-fg, var(--ui-color-text));
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
        white-space: nowrap;
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([size='md']) .tag {
        height: 26px;
        padding: 0 9px;
        font-size: 12px;
        border-radius: 7px;
      }
      :host([round]) .tag {
        border-radius: var(--ui-radius-full);
        padding-inline: 9px;
      }
      :host([bordered]) .tag {
        border-color: var(--tag-border, var(--ui-color-border));
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dot {
        width: 5px;
        height: 5px;
        flex: none;
        border-radius: 50%;
        background: currentColor;
      }
      .close {
        display: grid;
        place-items: center;
        width: 14px;
        height: 14px;
        margin-right: -3px;
        padding: 0;
        border-radius: 3px;
        color: currentColor;
        opacity: 0.6;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .close:hover {
        opacity: 1;
        background: color-mix(in srgb, currentColor 16%, transparent);
      }
      .close:active {
        transform: scale(0.9);
      }
      .close:focus-visible {
        outline-offset: 1px;
      }
      .close svg {
        width: 9px;
        height: 9px;
      }
      :host([tone='primary']) .tag {
        --tag-bg: var(--ui-color-primary-soft);
        --tag-fg: var(--ui-color-primary);
        --tag-border: var(--ui-color-primary-border);
      }
      :host([tone='success']) .tag {
        --tag-bg: var(--ui-color-success-soft);
        --tag-fg: var(--ui-color-success);
        --tag-border: var(--ui-color-success-border);
      }
      :host([tone='warning']) .tag {
        --tag-bg: var(--ui-color-warning-soft);
        --tag-fg: color-mix(in srgb, var(--ui-color-warning) 72%, var(--ui-color-text));
        --tag-border: var(--ui-color-warning-border);
      }
      :host([tone='danger']) .tag {
        --tag-bg: var(--ui-color-danger-soft);
        --tag-fg: var(--ui-color-danger);
        --tag-border: var(--ui-color-danger-border);
      }
      :host([tone='info']) .tag {
        --tag-bg: var(--ui-color-info-soft);
        --tag-fg: var(--ui-color-info);
        --tag-border: var(--ui-color-info-border);
      }
      :host([tone='default']) .tag {
        --tag-bg: var(--ui-color-surface-muted);
        --tag-fg: var(--ui-color-text-muted);
        --tag-border: var(--ui-color-border);
      }
      :host([disabled]) .tag {
        opacity: 0.45;
        pointer-events: none;
      }
    `];it([n({type:String,reflect:!0})],ue.prototype,"tone",2);it([n({type:String,reflect:!0})],ue.prototype,"size",2);it([n({type:Boolean,reflect:!0})],ue.prototype,"closable",2);it([n({type:Boolean,reflect:!0})],ue.prototype,"round",2);it([n({type:Boolean,reflect:!0})],ue.prototype,"bordered",2);it([n({type:Boolean,reflect:!0})],ue.prototype,"dot",2);it([n({type:Boolean,reflect:!0})],ue.prototype,"disabled",2);ue=it([g("d-tag")],ue);var Rn=Object.defineProperty,Tn=Object.getOwnPropertyDescriptor,zr=(e,t,r,o)=>{for(var i=o>1?void 0:o?Tn(t,r):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(i=(o?s(t,r,i):s(i))||i);return o&&i&&Rn(t,r,i),i};let wt=class extends f{constructor(){super(...arguments),this.items=[],this.max=4,this.size=32,this.total=0}render(){const e=this.items.slice(0,Math.max(0,this.max)),t=this.total||this.items.length,r=Math.max(0,t-e.length),o=Math.round(this.size*.3);return l`
      <div
        class="group"
        style="--size:${this.size}px;--overlap:${o}px"
        role="group"
        aria-label=${`${t} people`}
      >
        ${e.map(i=>l`
            <span class="item" tabindex="0" title=${i.name}>
              <d-avatar .name=${i.name} .src=${i.src??""} .size=${this.size}></d-avatar>
            </span>
          `)}
        ${r>0?l`<span class="more" title=${`${r} more`}>+${r}</span>`:d}
      </div>
    `}};wt.styles=[b,v`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .group {
        display: inline-flex;
        align-items: center;
        padding-left: var(--overlap);
      }
      .item {
        position: relative;
        display: inline-flex;
        margin-left: calc(var(--overlap) * -1);
        border-radius: 50%;
        box-shadow: 0 0 0 2px var(--ui-color-surface);
        transition: transform var(--ui-duration-fast) var(--ui-ease-standard),
          z-index 0s;
      }
      .item:hover,
      .item:focus-within {
        z-index: 2;
        transform: translateY(-2px);
      }
      .item :is(d-avatar) {
        pointer-events: none;
      }
      .more {
        display: inline-grid;
        place-items: center;
        width: var(--size);
        height: var(--size);
        margin-left: calc(var(--overlap) * -1);
        border-radius: 50%;
        box-shadow: 0 0 0 2px var(--ui-color-surface);
        background: var(--ui-color-surface-muted);
        color: var(--ui-color-text-muted);
        font-size: calc(var(--size) * 0.32);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    `];zr([n({attribute:!1})],wt.prototype,"items",2);zr([n({type:Number})],wt.prototype,"max",2);zr([n({type:Number})],wt.prototype,"size",2);zr([n({type:Number})],wt.prototype,"total",2);wt=zr([g("d-avatar-group")],wt);export{d as A,nr as a,l as b,v as i,n,ae as o,x as r,g as t};
