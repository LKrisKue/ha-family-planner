/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var N0=Object.defineProperty;var W0=Object.getOwnPropertyDescriptor;var l=(r,V,C,H)=>{for(var e=H>1?void 0:H?W0(V,C):V,L=r.length-1,t;L>=0;L--)(t=r[L])&&(e=(H?t(V,C,e):t(e))||e);return H&&e&&N0(V,C,e),e};var y2=globalThis,w2=y2.ShadowRoot&&(y2.ShadyCSS===void 0||y2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,d5=Symbol(),t3=new WeakMap,e2=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==d5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(w2&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=t3.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&t3.set(C,V))}return V}toString(){return this.cssText}},i3=r=>new e2(typeof r=="string"?r:r+"",void 0,d5),Z=(r,...V)=>{let C=r.length===1?r[0]:V.reduce((H,e,L)=>H+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+r[L+1],r[0]);return new e2(C,r,d5)},M3=(r,V)=>{if(w2)r.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),e=y2.litNonce;e!==void 0&&H.setAttribute("nonce",e),H.textContent=C.cssText,r.appendChild(H)}},l5=w2?r=>r:r=>r instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return i3(C)})(r):r;var{is:z0,defineProperty:U0,getOwnPropertyDescriptor:G0,getOwnPropertyNames:Q0,getOwnPropertySymbols:j0,getPrototypeOf:K0}=Object,k2=globalThis,a3=k2.trustedTypes,q0=a3?a3.emptyScript:"",Y0=k2.reactiveElementPolyfillSupport,L2=(r,V)=>r,r2={toAttribute(r,V){switch(V){case Boolean:r=r?q0:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,V){let C=r;switch(V){case Boolean:C=r!==null;break;case Number:C=r===null?null:Number(r);break;case Object:case Array:try{C=JSON.parse(r)}catch{C=null}}return C}},O2=(r,V)=>!z0(r,V),o3={attribute:!0,type:String,converter:r2,reflect:!1,useDefault:!1,hasChanged:O2};Symbol.metadata??=Symbol("metadata"),k2.litPropertyMetadata??=new WeakMap;var d1=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=o3){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),e=this.getPropertyDescriptor(V,H,C);e!==void 0&&U0(this.prototype,V,e)}}static getPropertyDescriptor(V,C,H){let{get:e,set:L}=G0(this.prototype,V)??{get(){return this[C]},set(t){this[C]=t}};return{get:e,set(t){let M=e?.call(this);L?.call(this,t),this.requestUpdate(V,M,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??o3}static _$Ei(){if(this.hasOwnProperty(L2("elementProperties")))return;let V=K0(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(L2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(L2("properties"))){let C=this.properties,H=[...Q0(C),...j0(C)];for(let e of H)this.createProperty(e,C[e])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,e]of C)this.elementProperties.set(H,e)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let e=this._$Eu(C,H);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let e of H)C.unshift(l5(e))}else V!==void 0&&C.push(l5(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return M3(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),e=this.constructor._$Eu(V,H);if(e!==void 0&&H.reflect===!0){let L=(H.converter?.toAttribute!==void 0?H.converter:r2).toAttribute(C,H.type);this._$Em=V,L==null?this.removeAttribute(e):this.setAttribute(e,L),this._$Em=null}}_$AK(V,C){let H=this.constructor,e=H._$Eh.get(V);if(e!==void 0&&this._$Em!==e){let L=H.getPropertyOptions(e),t=typeof L.converter=="function"?{fromAttribute:L.converter}:L.converter?.fromAttribute!==void 0?L.converter:r2;this._$Em=e;let M=t.fromAttribute(C,L.type);this[e]=M??this._$Ej?.get(e)??M,this._$Em=null}}requestUpdate(V,C,H,e=!1,L){if(V!==void 0){let t=this.constructor;if(e===!1&&(L=this[V]),H??=t.getPropertyOptions(V),!((H.hasChanged??O2)(L,C)||H.useDefault&&H.reflect&&L===this._$Ej?.get(V)&&!this.hasAttribute(t._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:e,wrapped:L},t){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,t??C??this[V]),L!==!0||t!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),e===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,L]of this._$Ep)this[e]=L;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[e,L]of H){let{wrapped:t}=L,M=this[e];t!==!0||this._$AL.has(e)||M===void 0||this.C(e,void 0,L,M)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};d1.elementStyles=[],d1.shadowRootOptions={mode:"open"},d1[L2("elementProperties")]=new Map,d1[L2("finalized")]=new Map,Y0?.({ReactiveElement:d1}),(k2.reactiveElementVersions??=[]).push("2.1.2");var p5=globalThis,n3=r=>r,_2=p5.trustedTypes,s3=_2?_2.createPolicy("lit-html",{createHTML:r=>r}):void 0,m5="$lit$",l1=`lit$${Math.random().toFixed(9).slice(2)}$`,c5="?"+l1,X0=`<${c5}>`,B1=document,i2=()=>B1.createComment(""),M2=r=>r===null||typeof r!="object"&&typeof r!="function",v5=Array.isArray,c3=r=>v5(r)||typeof r?.[Symbol.iterator]=="function",A5=`[ 	
\f\r]`,t2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,d3=/-->/g,l3=/>/g,$1=RegExp(`>|${A5}(?:([^\\s"'>=/]+)(${A5}*=${A5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),A3=/'/g,p3=/"/g,v3=/^(?:script|style|textarea|title)$/i,x5=r=>(V,...C)=>({_$litType$:r,strings:V,values:C}),i=x5(1),x3=x5(2),V4=x5(3),A1=Symbol.for("lit-noChange"),o=Symbol.for("lit-nothing"),m3=new WeakMap,P1=B1.createTreeWalker(B1,129);function u3(r,V){if(!v5(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return s3!==void 0?s3.createHTML(V):V}var h3=(r,V)=>{let C=r.length-1,H=[],e,L=V===2?"<svg>":V===3?"<math>":"",t=t2;for(let M=0;M<C;M++){let a=r[M],A,n,s=-1,d=0;for(;d<a.length&&(t.lastIndex=d,n=t.exec(a),n!==null);)d=t.lastIndex,t===t2?n[1]==="!--"?t=d3:n[1]!==void 0?t=l3:n[2]!==void 0?(v3.test(n[2])&&(e=RegExp("</"+n[2],"g")),t=$1):n[3]!==void 0&&(t=$1):t===$1?n[0]===">"?(t=e??t2,s=-1):n[1]===void 0?s=-2:(s=t.lastIndex-n[2].length,A=n[1],t=n[3]===void 0?$1:n[3]==='"'?p3:A3):t===p3||t===A3?t=$1:t===d3||t===l3?t=t2:(t=$1,e=void 0);let m=t===$1&&r[M+1].startsWith("/>")?" ":"";L+=t===t2?a+X0:s>=0?(H.push(A),a.slice(0,s)+m5+a.slice(s)+l1+m):a+l1+(s===-2?M:m)}return[u3(r,L+(r[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},a2=class r{constructor({strings:V,_$litType$:C},H){let e;this.parts=[];let L=0,t=0,M=V.length-1,a=this.parts,[A,n]=h3(V,C);if(this.el=r.createElement(A,H),P1.currentNode=this.el.content,C===2||C===3){let s=this.el.content.firstChild;s.replaceWith(...s.childNodes)}for(;(e=P1.nextNode())!==null&&a.length<M;){if(e.nodeType===1){if(e.hasAttributes())for(let s of e.getAttributeNames())if(s.endsWith(m5)){let d=n[t++],m=e.getAttribute(s).split(l1),v=/([.?@])?(.*)/.exec(d);a.push({type:1,index:L,name:v[2],strings:m,ctor:v[1]==="."?P2:v[1]==="?"?B2:v[1]==="@"?T2:F1}),e.removeAttribute(s)}else s.startsWith(l1)&&(a.push({type:6,index:L}),e.removeAttribute(s));if(v3.test(e.tagName)){let s=e.textContent.split(l1),d=s.length-1;if(d>0){e.textContent=_2?_2.emptyScript:"";for(let m=0;m<d;m++)e.append(s[m],i2()),P1.nextNode(),a.push({type:2,index:++L});e.append(s[d],i2())}}}else if(e.nodeType===8)if(e.data===c5)a.push({type:2,index:L});else{let s=-1;for(;(s=e.data.indexOf(l1,s+1))!==-1;)a.push({type:7,index:L}),s+=l1.length-1}L++}}static createElement(V,C){let H=B1.createElement("template");return H.innerHTML=V,H}};function T1(r,V,C=r,H){if(V===A1)return V;let e=H!==void 0?C._$Co?.[H]:C._$Cl,L=M2(V)?void 0:V._$litDirective$;return e?.constructor!==L&&(e?._$AO?.(!1),L===void 0?e=void 0:(e=new L(r),e._$AT(r,C,H)),H!==void 0?(C._$Co??=[])[H]=e:C._$Cl=e),e!==void 0&&(V=T1(r,e._$AS(r,V.values),e,H)),V}var $2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,e=(V?.creationScope??B1).importNode(C,!0);P1.currentNode=e;let L=P1.nextNode(),t=0,M=0,a=H[0];for(;a!==void 0;){if(t===a.index){let A;a.type===2?A=new j1(L,L.nextSibling,this,V):a.type===1?A=new a.ctor(L,a.name,a.strings,this,V):a.type===6&&(A=new F2(L,this,V)),this._$AV.push(A),a=H[++M]}t!==a?.index&&(L=P1.nextNode(),t++)}return P1.currentNode=B1,e}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},j1=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,e){this.type=2,this._$AH=o,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=T1(this,V,C),M2(V)?V===o||V==null||V===""?(this._$AH!==o&&this._$AR(),this._$AH=o):V!==this._$AH&&V!==A1&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):c3(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==o&&M2(this._$AH)?this._$AA.nextSibling.data=V:this.T(B1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,e=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=a2.createElement(u3(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===e)this._$AH.p(C);else{let L=new $2(e,this),t=L.u(this.options);L.p(C),this.T(t),this._$AH=L}}_$AC(V){let C=m3.get(V.strings);return C===void 0&&m3.set(V.strings,C=new a2(V)),C}k(V){v5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,e=0;for(let L of V)e===C.length?C.push(H=new r(this.O(i2()),this.O(i2()),this,this.options)):H=C[e],H._$AI(L),e++;e<C.length&&(this._$AR(H&&H._$AB.nextSibling,e),C.length=e)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=n3(V).nextSibling;n3(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},F1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,e,L){this.type=1,this._$AH=o,this._$AN=void 0,this.element=V,this.name=C,this._$AM=e,this.options=L,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=o}_$AI(V,C=this,H,e){let L=this.strings,t=!1;if(L===void 0)V=T1(this,V,C,0),t=!M2(V)||V!==this._$AH&&V!==A1,t&&(this._$AH=V);else{let M=V,a,A;for(V=L[0],a=0;a<L.length-1;a++)A=T1(this,M[H+a],C,a),A===A1&&(A=this._$AH[a]),t||=!M2(A)||A!==this._$AH[a],A===o?V=o:V!==o&&(V+=(A??"")+L[a+1]),this._$AH[a]=A}t&&!e&&this.j(V)}j(V){V===o?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},P2=class extends F1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===o?void 0:V}},B2=class extends F1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==o)}},T2=class extends F1{constructor(V,C,H,e,L){super(V,C,H,e,L),this.type=5}_$AI(V,C=this){if((V=T1(this,V,C,0)??o)===A1)return;let H=this._$AH,e=V===o&&H!==o||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,L=V!==o&&(H===o||e);e&&this.element.removeEventListener(this.name,this,H),L&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},F2=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){T1(this,V)}},Z3={M:m5,P:l1,A:c5,C:1,L:h3,R:$2,D:c3,V:T1,I:j1,H:F1,N:B2,U:T2,B:P2,F:F2},J0=p5.litHtmlPolyfillSupport;J0?.(a2,j1),(p5.litHtmlVersions??=[]).push("3.3.3");var S3=(r,V,C)=>{let H=C?.renderBefore??V,e=H._$litPart$;if(e===void 0){let L=C?.renderBefore??null;H._$litPart$=e=new j1(V.insertBefore(i2(),L),L,void 0,C??{})}return e._$AI(r),e};var u5=globalThis,Q=class extends d1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=S3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A1}};Q._$litElement$=!0,Q.finalized=!0,u5.litElementHydrateSupport?.({LitElement:Q});var C7=u5.litElementPolyfillSupport;C7?.({LitElement:Q});(u5.litElementVersions??=[]).push("4.2.2");var H7={attribute:!0,type:String,converter:r2,reflect:!1,hasChanged:O2},V7=(r=H7,V,C)=>{let{kind:H,metadata:e}=C,L=globalThis.litPropertyMetadata.get(e);if(L===void 0&&globalThis.litPropertyMetadata.set(e,L=new Map),H==="setter"&&((r=Object.create(r)).wrapped=!0),L.set(C.name,r),H==="accessor"){let{name:t}=C;return{set(M){let a=V.get.call(this);V.set.call(this,M),this.requestUpdate(t,a,r,!0,M)},init(M){return M!==void 0&&this.C(t,void 0,r,M),M}}}if(H==="setter"){let{name:t}=C;return function(M){let a=this[t];V.call(this,M),this.requestUpdate(t,a,r,!0,M)}}throw Error("Unsupported decorator location: "+H)};function f(r){return(V,C)=>typeof C=="object"?V7(r,V,C):((H,e,L)=>{let t=e.hasOwnProperty(L);return e.constructor.createProperty(L,H),t?Object.getOwnPropertyDescriptor(e,L):void 0})(r,V,C)}function p(r){return f({...r,state:!0,attribute:!1})}var D1=(r,V,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof V!="object"&&Object.defineProperty(r,V,C),C);function g3(r,V){return(C,H,e)=>{let L=t=>t.renderRoot?.querySelector(r)??null;if(V){let{get:t,set:M}=typeof H=="object"?C:e??(()=>{let a=Symbol();return{get(){return this[a]},set(A){this[a]=A}}})();return D1(C,H,{get(){let a=t.call(this);return a===void 0&&(a=L(this),(a!==null||this.hasUpdated)&&M.call(this,a)),a}})}return D1(C,H,{get(){return L(this)}})}}var D2=[{id:"sun",hex:"#EFCB78"},{id:"tangerine",hex:"#EDA779"},{id:"raspberry",hex:"#E9A0B4"},{id:"lilac",hex:"#BCAEE3"},{id:"sky",hex:"#97C3E6"},{id:"mint",hex:"#8DCDBE"},{id:"kiwi",hex:"#B4D38F"},{id:"sand",hex:"#DCC6A6"}],a1=r=>(D2.find(V=>V.id===r)??D2[0]).hex,f3=["🦊","🐻","🐼","🐸","🦁","🐰","🐧","🦉","🐯","🐨","🦄","🐢","🐙","🦖","🐝","🐳"],b3=["today","calendar","meals","shopping","chores"],o2={today:"heute",calendar:"kalender",meals:"essen",shopping:"einkauf",chores:"aufgaben",family:"familie",settings:"einstellungen"};var Z1=class extends Q{constructor(){super(...arguments);this.size="m";this.active=!1}render(){return this.member?(this.style.setProperty("--member",a1(this.member.color)),i`<span aria-hidden="true">${this.member.avatar}</span>`):o}};Z1.styles=Z`
    :host {
      --size: 52px;
      display: inline-grid;
      place-items: center;
      flex: none;
      width: var(--size);
      height: var(--size);
      border-radius: 50%;
      background: var(--member);
      box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.06);
    }
    :host([size="xs"]) { --size: 30px; }
    :host([size="s"]) { --size: 40px; }
    :host([size="l"]) { --size: 76px; }
    :host([size="xl"]) { --size: 108px; }
    :host([active]) { outline: 3px solid var(--accent); outline-offset: 3px; }
    span { font-size: calc(var(--size) * 0.56); line-height: 1; }
  `,l([f({attribute:!1})],Z1.prototype,"member",2),l([f({reflect:!0})],Z1.prototype,"size",2),l([f({type:Boolean,reflect:!0})],Z1.prototype,"active",2);var k=Z`
  :host { font: 400 var(--fs-body)/1.5 var(--font-text); color: var(--ink); -webkit-font-smoothing: antialiased; }
  *, *::before, *::after { box-sizing: border-box; }
  p { margin: 0; }
  ul { margin: 0; }
h1, h2, h3 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}
h1 { font-size: var(--fs-title); }
h2 { font-size: var(--fs-large); }
button, input, select, textarea { font: inherit; color: inherit; }
.stack { display: flex; flex-direction: column; gap: var(--sp-4); }
.stack--wide { gap: var(--sp-6); }
.btn, .icon-btn {
  border: var(--stroke) solid var(--border);
  box-shadow: var(--shadow-sm);
  transition: transform 100ms ease-out, background-color 150ms ease-out;
}
.btn:active:not(:disabled), .icon-btn:active:not(:disabled) {
  transform: scale(0.97);
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  min-height: var(--target);
  padding: 0 var(--sp-5);
  border-radius: var(--r-pill);
  background: var(--surface);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-body);
  cursor: pointer;
}
.btn svg { width: 1.25em; height: 1.25em; flex: none; }
.btn--primary { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.btn--small {
  min-height: 44px;
  padding: 0 var(--sp-4);
  font-size: 0.9375rem;
}
.btn--quiet {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  color: var(--ink-soft);
}
.btn--danger {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  color: var(--danger);
}
.btn:disabled { opacity: 0.45; cursor: not-allowed; }
.btn-row { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
.icon-btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 50%;
  background: var(--surface);
  font-size: 20px;
  cursor: pointer;
}
.avatar {
  --size: 48px;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: var(--member);
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.06);
}
.avatar__animal { font-size: calc(var(--size) * 0.56); line-height: 1; }
.avatar--xs { --size: 30px; }
.avatar--s  { --size: 40px; }
.avatar--m  { --size: 52px; }
.avatar--l  { --size: 76px; }
.avatar--xl { --size: 108px; }
.avatar--active { outline: 3px solid var(--accent); outline-offset: 3px; }
.tile {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--sp-3);
  padding: var(--sp-5);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.placeholder__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--area);
  color: var(--on-color);
  font-size: 26px;
}
.tile--calendar { --area: var(--area-calendar); }
.tile--meals    { --area: var(--area-meals); }
.tile--shopping  { --area: var(--area-shopping); }
.tile--chores { --area: var(--area-chores); }
.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-7) var(--sp-4);
  text-align: center;
}
.placeholder__icon { width: 96px; height: 96px; border-radius: 30px; font-size: 56px; margin-bottom: var(--sp-2); }
.placeholder p { color: var(--ink-soft); }
.placeholder p strong { color: var(--ink); }
.field { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; border: 0; min-width: 0; }
.field__label { padding: 0; font-weight: 700; }
.input {
  min-height: var(--target);
  padding: 0 var(--sp-4);
  border: var(--stroke) solid var(--border);
  transition: border-color 120ms ease-out;
  border-radius: var(--r-field);
  background: var(--surface);
  font-size: var(--fs-large); 
}
.input:focus { border-color: var(--accent); }
.input:focus-visible { outline: 3px solid var(--accent-soft); outline-offset: 0; }
.input::placeholder { color: var(--ink-soft); opacity: 0.7; }
.error-text { color: var(--danger); font-weight: 700; }
.profile-preview { display: flex; justify-content: center; padding: var(--sp-3) 0 var(--sp-2); }
.avatar-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(52px, 1fr)); gap: var(--sp-2); }
.avatar-option, .color-option { position: relative; cursor: pointer; }
.avatar-option input, .color-option input, .segment input {
  position: absolute;
  opacity: 0;
  inset: 0;
  margin: 0;
  cursor: pointer;
}
.avatar-option span {
  display: grid;
  place-items: center;
  height: 52px;
  border-radius: var(--r-field);
  border: var(--stroke) solid transparent;
  background: var(--surface-2);
  font-size: 30px;
}
.avatar-option input:checked + span { background: var(--surface); border-color: var(--accent); box-shadow: var(--shadow-sm); }
.avatar-option input:focus-visible + span,
.color-option input:focus-visible + span,
.segment input:focus-visible + span { outline: 3px solid var(--accent); outline-offset: 2px; }
.color-row { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
.color-option span {
  display: block;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--member);
  border: var(--stroke) solid var(--border);
}
.color-option input:checked + span { box-shadow: 0 0 0 3px var(--bg), 0 0 0 5px var(--accent); }
.segments {
  display: flex;
  gap: var(--sp-1);
  padding: var(--sp-1);
  border-radius: var(--r-pill);
  background: var(--surface-2);
}
.segment { position: relative; flex: 1; }
.segment span {
  display: grid;
  place-items: center;
  min-height: 44px;
  padding: 0 var(--sp-3);
  border-radius: var(--r-pill);
  border: var(--stroke) solid transparent;
  font-weight: 700;
  text-align: center;
}
.segment input:checked + span { background: var(--surface); border-color: transparent; box-shadow: var(--shadow-sm); }
.section-title { font-size: var(--fs-large); }
.member-list { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.member-row {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.member-row__text { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.member-row__text strong { font-family: var(--font-display); font-size: var(--fs-large); font-weight: 600; }
.member-row__text span { color: var(--ink-soft); font-size: 0.9375rem; }
.switcher-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)); gap: var(--sp-4) var(--sp-2); }
.switcher-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-3) 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.switcher-btn__name { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.switcher-btn__hint { margin-top: -6px; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 700; }
.sheet {
  width: min(100%, 560px);
  max-width: 100%;
  max-height: 92dvh;
  margin: auto auto 0;
  padding: 0;
  border: var(--stroke) solid var(--border);
  border-bottom: 0;
  border-radius: 28px 28px 0 0;
  background: var(--bg);
  color: var(--ink);
}
.sheet::backdrop { background: rgb(22 20 58 / 0.45); }
.sheet[open] { animation: sheet-in 220ms cubic-bezier(0.2, 0.9, 0.3, 1.1); }
.sheet__.sheet__head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.sheet__head h2 { font-size: var(--fs-title); }
@media (min-width: 600px) {
  .sheet { margin: auto; border-bottom: var(--stroke) solid var(--border); border-radius: 28px; }
}
.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--sp-3);
  padding-top: var(--sp-4);
}
.page-head h1 { font-size: var(--fs-hero); }
.page-head__info { color: var(--ink-soft); font-weight: 700; }
.page-head__sync { display: flex; align-items: center; gap: 4px; margin: 2px 0 0; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.page-head__sync svg { width: 16px; height: 16px; }
.page-head__actions { display: flex; gap: var(--sp-2); }
.chip--remove { border-style: dashed; }
.chip--remove svg { width: 18px; height: 18px; margin-left: 2px; color: var(--ink-soft); }
.chips-edit { align-self: flex-start; padding: 0; border: 0; background: none; font: inherit; font-size: var(--fs-small); font-weight: 600; color: var(--accent); cursor: pointer; }
.help-text { color: var(--ink-soft); font-size: 0.9375rem; }
.notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  border-radius: var(--r-field);
  background: var(--surface);
  border: var(--stroke) solid var(--border);
}
.notice--error { border-color: var(--danger); }
.notice--error p { color: var(--danger); font-weight: 700; }
.loading--inline { min-height: 50dvh; }
.placeholder--compact { padding: var(--sp-5) var(--sp-4); }
.btn-row--center { justify-content: center; }
.icon-btn--primary {
  width: var(--target);
  height: var(--target);
  background: var(--accent);
  color: var(--on-accent);
  font-size: 26px;
}
.icon-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.shopping-input { display: flex; gap: var(--sp-3); align-items: center; }
.shopping-input .input { flex: 1; min-width: 0; }
.chips {
  display: flex;
  gap: var(--sp-2);
  margin: 0 calc(-1 * var(--sp-4));
  padding: 2px var(--sp-4) var(--sp-1);
  overflow-x: auto;
  scrollbar-width: none;
  scroll-snap-type: x proximity;
}
.chips::-webkit-scrollbar { display: none; }
.chip { flex: none; scroll-snap-align: start; }
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 0 var(--sp-4) 0 var(--sp-3);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  font-family: var(--font-display);
  font-weight: 500;
  font-size: var(--fs-body);
  cursor: pointer;
}
.chip span { font-size: 20px; }
.chip:active { border-color: var(--border); background: var(--surface); }
.group { display: flex; flex-direction: column; gap: var(--sp-3); }
.group__title {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-large);
}
.group__title span { font-size: 24px; }
.group--trolley { align-items: flex-start; }
.group--trolley .group__title { color: var(--ink-soft); }
.group--trolley .item-list { align-self: stretch; }
.item-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  border-radius: var(--r-card);
  background: var(--surface);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}
.item {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: 64px;
  padding: var(--sp-2) var(--sp-3);
}
.item + .item { border-top: 1.5px solid var(--surface-2); }
.check {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid var(--border-strong);
  background: var(--surface);
    color: transparent;
  font-size: 24px;
  cursor: pointer;
  transition: transform 80ms ease-out, box-shadow 80ms ease-out, background-color 120ms ease-out;
}
.check:active { transform: scale(0.94); }
.check[aria-pressed='true'] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}
.check[aria-pressed='true'] svg { animation: check-pop 220ms cubic-bezier(0.2, 0.9, 0.3, 1.4); }
.item__.item__name { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.item__qty {
  padding: 1px 10px;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  font-weight: 700;
  font-size: 0.9375rem;
}
.item__who { flex: none; display: grid; }
.item--checked .item__name { text-decoration: line-through 2px; color: var(--ink-soft); }
.item--checked .item__qty { opacity: 0.6; }
.category-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--sp-2); }
.category-option { position: relative; }
.category-option input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.category-option > span {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: 48px;
  padding: 0 var(--sp-3);
  border-radius: var(--r-field);
  border: var(--stroke) solid transparent;
  background: var(--surface-2);
  font-weight: 700;
  font-size: 0.9375rem;
}
.category-option > span span { font-size: 22px; }
.category-option input:checked + span { background: var(--surface); border-color: var(--border); box-shadow: var(--shadow-sm); }
.category-option input:focus-visible + span { outline: 3px solid var(--accent); outline-offset: 2px; }
.input--short { width: 100%; max-width: 160px; }
.icon-btn--small { width: 36px; height: 36px; font-size: 18px; }
.check { position: relative; }
.segments--inline { align-self: flex-start; }
.segments--inline .segment { flex: none; }
.segments--compact .segment span { padding: 0 var(--sp-1); font-size: 0.9375rem; }
.item__body {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px var(--sp-2);
  min-width: 0;
  min-height: 48px;
  align-content: center;
  padding: 0 var(--sp-2);
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.tile--meals { --area: var(--area-meals); }
.tile--shopping { --area: var(--area-shopping); }
  .icon-btn svg, .check svg { width: 1em; height: 1em; }
  /* Home Assistant look: buttons with a hairline only, the main action dark like in "Heizung" */
  .btn, .icon-btn { box-shadow: none; }
  .btn { border-radius: var(--r-field); font-weight: 600; }
  .btn--primary { background: var(--ink); border-color: var(--ink); color: var(--surface); }
  .btn--quiet, .btn--danger { border-color: transparent; }
  .icon-btn--primary { background: var(--ink); border-color: var(--ink); color: var(--surface); }
  .icon-btn:hover:not(:disabled) { background: var(--surface-2); }
  .icon-btn--primary:hover:not(:disabled) { background: var(--ink); }
  .input:focus-visible, button:focus-visible, select:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  h1, h2, h3 { font-weight: 600; letter-spacing: -0.01em; }
  .chip { border-color: var(--border); background: var(--surface); font-weight: 500; }
  .item + .item { border-top: 1px solid var(--border); }
  .item__name { font-weight: 500; }
  .member-row__text strong, .switcher-btn__name { font-weight: 600; }
  .tile--form { align-items: stretch; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  @keyframes sheet-in { from { transform: translateY(40px); opacity: 0; } }
  @keyframes check-pop { from { transform: scale(0.3); } }
  @keyframes bob { 50% { transform: translateY(-8px) rotate(-6deg); } }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;var S1="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z";var h5="M16 9C22 9 22 13 22 13V15H16V13C16 13 16 11.31 14.85 9.8C14.68 9.57 14.47 9.35 14.25 9.14C14.77 9.06 15.34 9 16 9M2 13C2 13 2 9 8 9S14 13 14 13V15H2V13M9 17V19H15V17L18 20L15 23V21H9V23L6 20L9 17M8 1C6.34 1 5 2.34 5 4S6.34 7 8 7 11 5.66 11 4 9.66 1 8 1M16 1C14.34 1 13 2.34 13 4S14.34 7 16 7 19 5.66 19 4 17.66 1 16 1Z";var R2="M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z";var n2="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var Z5="M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M16.53,11.06L15.47,10L10.59,14.88L8.47,12.76L7.41,13.82L10.59,17L16.53,11.06Z";var s2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var V1="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z";var j="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var p1="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var I="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var d2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var S5="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var g5="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z";var z="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var l2="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M15.8,20H14L12,16.6L10,20H8.2L11.1,15.5L8.2,11H10L12,14.4L14,11H15.8L12.9,15.5L15.8,20M13,9V3.5L18.5,9H13Z";var f5="M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z";var b5="M20,10C22,13 17,22 15,22C13,22 13,21 12,21C11,21 11,22 9,22C7,22 2,13 4,10C6,7 9,7 11,8V5C5.38,8.07 4.11,3.78 4.11,3.78C4.11,3.78 6.77,0.19 11,5V3H13V8C15,7 18,7 20,10Z";var y5="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z";var w5="M12.1,18.55L12,18.65L11.89,18.55C7.14,14.24 4,11.39 4,8.5C4,6.5 5.5,5 7.5,5C9.04,5 10.54,6 11.07,7.36H12.93C13.46,6 14.96,5 16.5,5C18.5,5 20,6.5 20,8.5C20,11.39 16.86,14.24 12.1,18.55M16.5,3C14.76,3 13.09,3.81 12,5.08C10.91,3.81 9.24,3 7.5,3C4.42,3 2,5.41 2,8.5C2,12.27 5.4,15.36 10.55,20.03L12,21.35L13.45,20.03C18.6,15.36 22,12.27 22,8.5C22,5.41 19.58,3 16.5,3Z";var k5="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var O5="M3.9,12C3.9,10.29 5.29,8.9 7,8.9H11V7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12M8,13H16V11H8V13M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.71 18.71,15.1 17,15.1H13V17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7Z";var E2="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var A2="M19,13H5V11H19V13Z";var _5="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z";var r1="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var _="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var $5="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z";var p2="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var I2="M12,18A6,6 0 0,1 6,12C6,11 6.25,10.03 6.7,9.2L5.24,7.74C4.46,8.97 4,10.43 4,12A8,8 0 0,0 12,20V23L16,19L12,15M12,4V1L8,5L12,9V6A6,6 0 0,1 18,12C18,13 17.75,13.97 17.3,14.8L18.76,16.26C19.54,15.03 20,13.57 20,12A8,8 0 0,0 12,4Z";var P5="M21.41,11.58L12.41,2.58C12.04,2.21 11.53,2 11,2H4A2,2 0 0,0 2,4V11C2,11.53 2.21,12.04 2.59,12.41L3,12.81C3.9,12.27 4.94,12 6,12A6,6 0 0,1 12,18C12,19.06 11.72,20.09 11.18,21L11.58,21.4C11.95,21.78 12.47,22 13,22C13.53,22 14.04,21.79 14.41,21.41L21.41,14.41C21.79,14.04 22,13.53 22,13C22,12.47 21.79,11.96 21.41,11.58M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M8.12,21.54L6,19.41L3.88,21.54L2.46,20.12L4.59,18L2.46,15.88L3.87,14.47L6,16.59L8.12,14.47L9.53,15.88L7.41,18L9.53,20.12L8.12,21.54Z";var m2="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var c=r=>x3`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${r}></path></svg>`;var g1=class extends Q{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return i`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${c(d2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};g1.styles=[k,Z`
      .sheet {
        width: min(100%, 560px);
        max-width: 100%;
        max-height: 92dvh;
        margin: auto auto 0;
        padding: 0;
        border: var(--stroke) solid var(--border);
        border-bottom: 0;
        border-radius: 24px 24px 0 0;
        background: var(--surface);
        color: var(--ink);
      }
      .sheet::backdrop { background: rgb(0 0 0 / 0.4); }
      .sheet[open] { animation: sheet-in 220ms cubic-bezier(0.2, 0.9, 0.3, 1.1); }
      .body {
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
        padding: var(--sp-5) var(--sp-4) calc(env(safe-area-inset-bottom) + var(--sp-5));
      }
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .head h2 { font-size: var(--fs-title); font-weight: 600; }
      @media (min-width: 600px) {
        .sheet { margin: auto; border-bottom: var(--stroke) solid var(--border); border-radius: 24px; }
      }
    `],l([f()],g1.prototype,"heading",2),l([f({attribute:"close-label"})],g1.prototype,"closeLabel",2),l([g3("dialog")],g1.prototype,"dialog",2);var $=(r,V)=>{customElements.get(r)||customElements.define(r,V)},y3=r=>console.info(`%c ${r} %c 0.12.0 `,"background:#2A6B60;color:#fff","background:#333;color:#fff");function x(r){return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function O(r){let[V,C,H]=r.split("-").map(Number);return new Date(V,C-1,H)}function h(r,V){let C=new Date(r);return C.setDate(C.getDate()+V),C}function P(r){let V=new Date(r);return V.setHours(0,0,0,0),V}function T(r){return P(h(r,-((r.getDay()+6)%7)))}var N2=r=>new Date(r.getFullYear(),r.getMonth(),1);function c2(r){let V=-r.getTimezoneOffset(),C=V>=0?"+":"-",H=String(Math.floor(Math.abs(V)/60)).padStart(2,"0"),e=String(Math.abs(V)%60).padStart(2,"0"),L=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}:00`;return`${x(r)}T${L}${C}${H}:${e}`}var B5=r=>`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;function W2(r,V){let[C,H]=(V||"00:00").split(":").map(Number),e=O(r);return e.setHours(C,H,0,0),e}var o1=r=>r.getDay()||7;function R1(r,V){let C=Date.UTC(r.getFullYear(),r.getMonth(),r.getDate()),H=Date.UTC(V.getFullYear(),V.getMonth(),V.getDate());return Math.round((H-C)/864e5)}var T5=["🧹","🧺","🍽️","🗑️","🛏️","🧽","🚿","🪴","🐕","🐈","🛒","📚","🧸","👕","🦷","🚗","♻️","🪟","🍳","📬"],F5=["🎁","🍦","🎬","🎮","🍕","🧸","📚","🎡","🏊","⚽","🎨","🛝","🍫","🎟️","🚲","🌙"],k3=["none","daily","weekly","monthly"],z2=[1,2,3,4,5,6,7],O3=5,m1=[{id:"morning",emoji:"☀️"},{id:"midday",emoji:"🌤️"},{id:"evening",emoji:"🌙"}],w3=r=>{let V=m1.findIndex(C=>C.id===r.time_of_day);return V===-1?m1.length:V},_3=r=>m1.find(V=>V.id===r)?.emoji??null,e7=r=>new Date(r.getFullYear(),r.getMonth()+1,0).getDate();function L7(r,V){if(V<r.start_date)return!1;if(r.repeat==="none")return V===r.start_date;if(r.repeat==="daily")return!0;let C=O(V);if(r.repeat==="weekly")return r.weekdays.includes(o1(C));if(r.repeat==="monthly"){let H=O(r.start_date).getDate();return C.getDate()===Math.min(H,e7(C))}return!1}function r7(r,V){let C=O(r.start_date),H=O(V);if(r.repeat==="daily")return R1(C,H);if(r.repeat==="monthly")return(H.getFullYear()-C.getFullYear())*12+H.getMonth()-C.getMonth();if(r.repeat==="weekly"){let e=R1(C,H),L=Math.floor(e/7),t=L*r.weekdays.length;for(let M=L*7;M<e;M++)r.weekdays.includes(o1(h(C,M)))&&t++;return t}return 0}function t7(r,V,C){let H=r.moved?.[V];if(H!==void 0)return C.has(H)?H:null;let e=r.rotation.filter(L=>C.has(L));return e.length>0?e[r7(r,V)%e.length]:r.assignee_id&&C.has(r.assignee_id)?r.assignee_id:null}function v2(r,V,C,H,e=!1){let L=new Map(C.map(M=>[M.key,M])),t=[];for(let M of V){let a=e&&M.repeat==="none"&&M.start_date<r&&!L.has(`${M.id}|${M.start_date}`);if(!a&&!L7(M,r))continue;let A=a?M.start_date:r,n=`${M.id}|${A}`;t.push({key:n,chore:M,date:A,overdue:a,assigneeId:t7(M,A,H),completion:L.get(n)??null})}return t.sort((M,a)=>Number(a.overdue)-Number(M.overdue)||w3(M.chore)-w3(a.chore)||M.chore.title.localeCompare(a.chore.title))}function $3(r,V,C){let H=new Map;for(let e of r)e.due_date<V||e.due_date>C||!e.completed_by||H.set(e.completed_by,(H.get(e.completed_by)??0)+e.stars);return H}function P3(r,V,C,H){let e=(V[r]??0)+C.reduce((t,M)=>t+(M.completed_by===r?M.stars:0),0),L=H.reduce((t,M)=>t+(M.member_id===r&&M.redeemed_at?M.cost:0),0);return e-L}function B3(r,V,C){let H=O(r.start_date);if(r.repeat==="daily")return V("chores.repeat.desc.daily");if(r.repeat==="monthly")return V("chores.repeat.desc.monthly",{day:H.getDate()});if(r.repeat==="weekly"){let L=[...r.weekdays].sort();return L.length===7?V("chores.repeat.desc.daily"):L.join()==="1,2,3,4,5"?V("chores.repeat.desc.workdays"):V("chores.repeat.desc.weekly",{days:L.map(t=>f1(t,C)).join(", ")})}let e=new Intl.DateTimeFormat(C,{weekday:"short",day:"numeric",month:"numeric"}).format(H);return V("chores.repeat.desc.once",{date:e})}var f1=(r,V)=>new Intl.DateTimeFormat(V,{weekday:"short"}).format(new Date(2024,0,r));function U2(r,V){let C=[...new Set(r)].sort();return C.length>2&&C.every((e,L)=>L===0||e===C[L-1]+1)?`${f1(C[0],V)}–${f1(C[C.length-1],V)}`:C.map(e=>f1(e,V)).join(", ")}var B=Z`
.family-row {
  display: flex;
  gap: var(--sp-4);
  margin: 0 calc(-1 * var(--sp-4));
  padding: var(--sp-2) var(--sp-4) var(--sp-3);
  overflow-x: auto;
  scrollbar-width: none;
}
.family-row__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-2);
  flex: none;
  min-width: 84px;
  padding: 6px 0 0;
  border: 0;
  background: none;
  cursor: pointer;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-body);
  color: var(--ink-soft);
}
.family-row__btn[aria-pressed='true'] { color: var(--ink); }
.family-row__btn:active fp-avatar { transform: scale(0.96); box-shadow: var(--shadow-sm); }
.link-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  padding: var(--sp-1) 0;
  border: 0;
  background: none;
  color: var(--ink);
  font-weight: 600;
  text-decoration: underline 2px;
  text-underline-offset: 3px;
  cursor: pointer;
}
.field-row { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-4); align-items: end; }
.input--short { width: 100%; max-width: 160px; }
.textarea {
  min-height: auto;
  padding: var(--sp-3) var(--sp-4);
  font-size: var(--fs-body);
  line-height: 1.5;
  resize: vertical;
}
.week-nav { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.week-nav__label { display: flex; flex-direction: column; align-items: center; text-align: center; }
.week-nav__label strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.everyone-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  
  font-size: 40px;
  color: var(--ink);
}
.everyone-icon--active { outline: 3px solid var(--accent); outline-offset: 3px; }
.member-picker { display: flex; flex-wrap: wrap; gap: var(--sp-3); padding-top: var(--sp-2); }
.member-pick {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  min-width: 72px;
  padding: var(--sp-1) 0;
  border: 0;
  background: none;
  font-family: var(--font-display);
  font-weight: 600;
  cursor: pointer;
}
.member-pick input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.member-pick input:focus-visible ~ fp-avatar { outline: 3px solid var(--accent); outline-offset: 3px; }
.member-pick__order {
  position: absolute;
  top: 0;
  right: 6px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid var(--border);
  background: var(--accent);
  color: var(--on-accent);
  font-size: var(--fs-small);
}
.segments--wrap { flex-wrap: wrap; border-radius: var(--r-field); }
.segments--wrap .segment { flex: 1 1 40%; }
.icon-btn--small { width: 36px; height: 36px; font-size: 18px; }
.family-row--compact { gap: var(--sp-3); }
.family-row--compact .family-row__btn { min-width: 68px; font-size: 0.9375rem; }
.field-row--even { grid-template-columns: 1fr 1fr; align-items: start; }
.everyone-icon--small { width: 52px; height: 52px; font-size: 26px; }
.event-list { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.event {
  display: grid;
  grid-template-columns: 7.5rem 1fr auto;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  min-height: 60px;
  padding: var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-4);
  border: 0;
  border-left: 4px solid var(--event-color, var(--accent));
  border-radius: var(--r-field);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  text-align: left;
  cursor: pointer;
}
.event--feed { cursor: default; background: var(--surface-2); box-shadow: none; }
.event--now { box-shadow: inset 0 0 0 var(--stroke) var(--accent), var(--shadow-sm); }
.event__time { font-family: var(--font-display); font-weight: 600; font-size: 0.9375rem; color: var(--ink-soft); font-variant-numeric: tabular-nums; }
.event__now {
  padding: 2px 10px;
  border-radius: var(--r-pill);
  background: var(--accent);
  color: var(--on-accent);
}
.event__main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.event__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.25; }
.event__meta { display: inline-flex; align-items: center; gap: 4px; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.event__people { display: flex; }
.event__people fp-avatar + fp-avatar { margin-left: -8px; }
.event--compact { grid-template-columns: 1fr; gap: 2px; min-height: 0; padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-3); }
.event--compact .event__title { font-size: var(--fs-body); hyphens: auto; overflow-wrap: anywhere; }
.event--compact .event__time { font-size: var(--fs-small); }
@container planner (max-width: 420px) {
.event { grid-template-columns: 1fr auto; }
.event__time { grid-column: 1 / -1; }
}
.week-columns {
  display: grid;
  grid-template-columns: repeat(7, minmax(130px, 1fr));
  gap: var(--sp-2);
  overflow-x: auto;
  padding-bottom: var(--sp-2);
}
.week-col { display: flex; flex-direction: column; gap: var(--sp-2); }
.week-columns .week-col { min-height: 50dvh; padding: var(--sp-2); border-radius: var(--r-card); background: color-mix(in srgb, var(--surface) 55%, transparent); }
.week-columns .week-col--today { background: var(--accent-soft); }
.week-col__head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-2); }
.week-columns .help-text { font-size: var(--fs-small); }
.month {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
.month__weekday { padding: var(--sp-1); color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); text-align: center; }
.month__day {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
  min-width: 0;
  min-height: 64px;
  padding: 4px;
  border: var(--stroke) solid transparent;
  border-radius: 10px;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
}
.month__day--outside { background: transparent; color: var(--ink-soft); }
.month__day--selected { border-color: var(--accent); }
.month__number {
  align-self: flex-start;
  display: grid;
  place-items: center;
  min-width: 26px;
  height: 26px;
  border-radius: var(--r-pill);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9375rem;
}
.month__day--today .month__number { background: var(--accent); color: var(--on-accent); }
.month__bars { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.month__bar {
  overflow: hidden;
  height: 6px;
  border-radius: 3px;
  background: var(--event-color, var(--accent));
  font-size: 0;
}
.month__more { color: var(--ink-soft); font-size: 11px; font-weight: 600; }
@container planner (min-width: 860px) {
.month__day { min-height: 110px; padding: 6px; }
.month__bar {
    height: auto;
    padding: 1px 6px;
    background: color-mix(in srgb, var(--event-color, var(--accent)) 35%, var(--surface));
    color: var(--ink);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}
.event--holiday { border-left-color: var(--holiday); }
.event--holiday .event__title { color: var(--holiday); }
.month__day--holiday .month__number { color: var(--holiday); }
.month__day--today.month__day--holiday .month__number { color: var(--on-accent); }
.month__bar--holiday { background: var(--holiday); }
@container planner (min-width: 860px) {
.month__bar--holiday { background: color-mix(in srgb, var(--holiday) 22%, var(--surface)); color: var(--holiday); }
}
.notice--holiday { color: var(--holiday); border-color: var(--holiday); font-weight: 600; }
.check-row { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; font-weight: 600; }
.check-row input { width: 22px; height: 22px; accent-color: var(--accent); }
.event { border: 0; box-shadow: 0 0 0 1px var(--border); border-left: 4px solid var(--event-color, var(--accent)); font: inherit; color: inherit; }
.event--feed { box-shadow: 0 0 0 1px var(--border); background: var(--surface); cursor: pointer; }
.event__title { font-size: var(--fs-body); }
.event__meta svg { width: 1em; height: 1em; flex: none; }
.event__calendar { color: var(--ink-soft); font-size: var(--fs-small); }
.link-btn { font: inherit; font-weight: 600; color: var(--accent); text-decoration: none; }
.month__day { font: inherit; color: inherit; box-shadow: 0 0 0 1px var(--border); }
.month__day--outside { box-shadow: none; }
.calendar-row { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-2) var(--sp-3); align-items: center; padding: var(--sp-3) 0; border-top: 1px solid var(--border); }
.calendar-row:first-child { border-top: 0; }
.calendar-row input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--accent); }
.calendar-row__name { font-weight: 600; overflow-wrap: anywhere; }
.calendar-row__opts { grid-column: 2; display: flex; flex-wrap: wrap; gap: var(--sp-2) var(--sp-4); align-items: center; }
.calendar-row__opts select { width: auto; min-height: 40px; }
.calendar-row__opts .check-row { min-height: 40px; font-weight: 500; }
.detail { display: flex; flex-direction: column; gap: var(--sp-2); }
.detail__line { display: flex; gap: var(--sp-2); align-items: flex-start; color: var(--ink-soft); }
.detail__line svg { width: 20px; height: 20px; flex: none; margin-top: 2px; }
.detail__text { white-space: pre-line; overflow-wrap: anywhere; }

/* Compact toolbar: people as pills, views and a filter button in one row */
.cal-toolbar { display: flex; flex-direction: column; gap: var(--sp-2); }
.person-pills { display: flex; gap: var(--sp-2); overflow-x: auto; padding: 2px 2px 4px; scrollbar-width: none; }
.person-pills::-webkit-scrollbar { display: none; }
.person-pill {
  display: inline-flex; align-items: center; gap: var(--sp-2); flex: none;
  min-height: 40px; padding: 4px 14px 4px 4px; border-radius: 999px;
  border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink);
  font: inherit; font-size: 0.9375rem; font-weight: 600; cursor: pointer;
}
.person-pill[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft, color-mix(in srgb, var(--accent) 14%, var(--surface))); }
.person-pill__all { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--surface-2); color: var(--ink); }
.person-pill__all svg { width: 20px; height: 20px; }
.cal-toolbar__row { display: flex; align-items: center; gap: var(--sp-2); }
.cal-toolbar__row .segments { flex: 1; min-width: 0; }
.filter-btn { flex: none; position: relative; }
.filter-btn--active { border-color: var(--accent); color: var(--accent); }
.filter-btn--active::after {
  content: ""; position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--accent);
}
.cal-filters { display: flex; flex-direction: column; gap: var(--sp-1); padding: var(--sp-2) var(--sp-3); border-radius: var(--r-field); background: var(--surface-2); }
.cal-filters .check-row { min-height: 40px; font-size: 0.9375rem; }
.cal-filters .help-text { margin: 0; }
@container planner (min-width: 860px) {
  .cal-toolbar { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: var(--sp-4); }
  .cal-toolbar .cal-filters { grid-column: 1 / -1; justify-self: end; min-width: 360px; }
  .cal-toolbar__row .segments { width: 360px; flex: none; }
}
`;var b1=Z`
.chore {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: 68px;
  padding: var(--sp-2) var(--sp-3);
}
.chore + .chore { border-top: 1.5px solid var(--surface-2); }
.chore__emoji { flex: none; font-size: 30px; line-height: 1; }
.chore__body { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.chore__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.chore__note { color: var(--ink-soft); font-size: 0.9375rem; font-weight: 600; }
.chore__stars { flex: none; font-size: 15px; letter-spacing: -2px; }
.chore__who { flex: none; display: grid; place-items: center; width: 32px; font-size: 24px; color: var(--ink-soft); }
.chore__people { display: flex; align-items: center; font-size: 24px; color: var(--ink-soft); }
.chore__people fp-avatar + fp-avatar { margin-left: -8px; }
.chore--overdue .chore__note { color: var(--danger); }
.chore--done .chore__title { text-decoration: line-through 2px; color: var(--ink-soft); }
.chore--done .chore__emoji { opacity: 0.5; }
.chore--done .chore__stars { animation: stars-pop 520ms cubic-bezier(0.2, 0.9, 0.3, 1.4); }
@keyframes stars-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.6) rotate(-8deg); }
  100% { transform: scale(1); }
}
.chore__edit {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.chore__edit:disabled { cursor: default; opacity: 1; }
.star-count { font-family: var(--font-text); font-weight: 600; font-size: var(--fs-small); color: var(--ink); }
.everyone-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  
  font-size: 40px;
  color: var(--ink);
}
.everyone-icon--active { outline: 3px solid var(--accent); outline-offset: 3px; }
.member-picker { display: flex; flex-wrap: wrap; gap: var(--sp-3); padding-top: var(--sp-2); }
.member-pick {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  min-width: 72px;
  padding: var(--sp-1) 0;
  border: 0;
  background: none;
  font-family: var(--font-display);
  font-weight: 600;
  cursor: pointer;
}
.member-pick input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.member-pick input:focus-visible ~ fp-avatar { outline: 3px solid var(--accent); outline-offset: 3px; }
.member-pick__order {
  position: absolute;
  top: 0;
  right: 6px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid var(--border);
  background: var(--accent);
  color: var(--on-accent);
  font-size: var(--fs-small);
}
.weekday-row { display: grid; grid-template-columns: repeat(7, 1fr); gap: var(--sp-1); }
.weekday {
  min-height: 48px;
  padding: 0;
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface-2);
  font-weight: 600;
  cursor: pointer;
}
.weekday[aria-pressed='true'] {
  background: var(--accent);
  color: var(--on-accent);
  border-color: var(--border);
  box-shadow: var(--shadow-sm);
}
.stars-field { display: flex; align-items: center; gap: var(--sp-4); }
.stars-field__preview { font-size: 22px; letter-spacing: -2px; }
.board { display: flex; flex-direction: column; gap: var(--sp-4); }
.board__nav { display: flex; align-items: center; gap: var(--sp-3); }
.board__date { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-title); min-width: 14ch; text-align: center; }
.board__columns {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(200px, 1fr);
  gap: var(--sp-4);
  align-items: start;
  overflow-x: auto;
  padding-bottom: var(--sp-3);
}
.board-col {
  --member: var(--surface-2);
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  min-height: 60dvh;
  padding: var(--sp-3);
  border-radius: var(--r-card);
  background: color-mix(in srgb, var(--member) 28%, var(--bg));
}
.board-col--anyone { background: var(--surface-2); }
.board-col__head {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-2);
  border-radius: var(--r-field);
  background: var(--member); 
}
.board-col--anyone .board-col__head { background: var(--surface); }
.board-col__who { flex: 1; display: flex; flex-direction: column; min-width: 0; line-height: 1.2; }
.board-col__who strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); color: var(--on-color); }
.board-col--anyone .board-col__who strong { color: var(--ink); }
.board-col__who span { font-weight: 600; font-size: var(--fs-small); color: var(--on-color); }
.board-col__anyone {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  font-size: 28px;
}
.board-col__group { display: flex; flex-direction: column; gap: var(--sp-2); }
.board-col__time { display: flex; align-items: center; gap: var(--sp-1); font-size: var(--fs-body); color: var(--ink-soft); }
.board-col__list { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.board-col__empty { color: var(--ink-soft); font-weight: 600; text-align: center; padding: var(--sp-5) 0; }
.board-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  min-height: 64px;
  padding: var(--sp-2) var(--sp-3);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  transition: background-color 150ms ease-out, transform 80ms ease-out;
  box-shadow: var(--shadow-sm);
}
.board-card:active { transform: scale(0.98); }
.board-card__emoji { flex: none; font-size: 30px; line-height: 1; }
.board-card__body { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.board-card__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; overflow-wrap: break-word; hyphens: auto; }
.board-card__meta { display: flex; align-items: center; gap: var(--sp-2); font-size: 12px; letter-spacing: -1px; }
.board-card__check {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid var(--border-strong);
  background: var(--surface);
  color: transparent;
  font-size: 18px;
}
.board-card--overdue { border-color: var(--danger); }
.board-card--done { background: var(--member); }
.board-col--anyone .board-card--done { background: var(--accent); }
.board-card--done .board-card__title { color: var(--on-color); text-decoration: line-through 2px; }
.board-card--done .board-card__check { background: #fff; color: var(--on-color); border-color: var(--on-color); }
.board-card--done .board-card__meta { color: var(--on-color); }
.board-card--done .board-card__check svg { animation: check-pop 220ms cubic-bezier(0.2, 0.9, 0.3, 1.4); }
.star-burst {
  position: absolute;
  left: 50%;
  top: 0;
  z-index: 3;
  padding: 2px 10px;
  border-radius: var(--r-pill);
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-large);
  white-space: nowrap;
  pointer-events: none;
  animation: star-burst 1s ease-out forwards;
}
@keyframes star-burst {
  0% { transform: translate(-50%, 0) scale(0.6); opacity: 0; }
  20% { transform: translate(-50%, -28px) scale(1.1); opacity: 1; }
  70% { transform: translate(-50%, -44px) scale(1); opacity: 1; }
  100% { transform: translate(-50%, -60px) scale(1); opacity: 0; }
}
.board-card .star-burst { left: auto; right: 0; transform: none; animation-name: star-burst-card; }
@keyframes star-burst-card {
  0% { transform: translateY(0) scale(0.6); opacity: 0; }
  20% { transform: translateY(-30px) scale(1.1); opacity: 1; }
  70% { transform: translateY(-46px); opacity: 1; }
  100% { transform: translateY(-62px); opacity: 0; }
}
.reward-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--sp-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.reward {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  border: var(--stroke) solid transparent;
  box-shadow: var(--shadow-sm);
}
.reward--ready { border-color: var(--accent); box-shadow: var(--shadow-md); }
.reward__main {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.reward__main:disabled { cursor: default; opacity: 1; }
.reward__emoji {
  display: grid;
  place-items: center;
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--member) 45%, var(--surface));
  font-size: 38px;
}
.reward__body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.reward__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.reward__who { display: inline-flex; align-items: center; gap: var(--sp-1); color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.reward__progress { display: flex; flex-direction: column; gap: var(--sp-1); }
.reward__count { display: flex; justify-content: space-between; gap: var(--sp-2); font-size: var(--fs-small); }
.reward__count strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-body); }
.reward__count span { color: var(--ink-soft); font-weight: 600; }
.progress {
  height: 14px;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  box-shadow: inset 0 0 0 1px var(--border);
  overflow: hidden;
}
.progress__fill {
  display: block;
  height: 100%;
  background: var(--member);
  transition: width 600ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
.reward--ready .progress__fill { background: var(--accent); }
.everyone-icon--small { width: 52px; height: 52px; font-size: 26px; }
.boxes-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.boxes-head .count-chip { margin: 0; }
.boxes-head__week { display: flex; align-items: center; gap: var(--sp-2); flex-wrap: wrap; }
.day-picker { display: flex; align-items: center; gap: var(--sp-2); }
.day-picker__days { flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: var(--sp-1); }
.day-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-height: 56px;
  padding: var(--sp-1) 0;
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface);
  color: var(--ink-soft);
  font-weight: 600;
  font-size: var(--fs-small);
  cursor: pointer;
}
.day-chip strong { font-family: var(--font-display); font-size: var(--fs-large); color: var(--ink); }
.day-chip--active { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.day-chip--active strong { color: var(--on-accent); }
.box-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--sp-4); align-items: start; }
.box-card {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.box-card__title { font-size: var(--fs-large); }
.box-group { display: flex; flex-direction: column; gap: var(--sp-2); padding-top: var(--sp-3); border-top: 1px solid var(--border); }
.box-card__title + .box-group { padding-top: 0; border-top: 0; }
.box-group__who { display: flex; align-items: center; gap: var(--sp-1); color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.box-group__who fp-avatar + fp-avatar { margin-left: -8px; }
.box-group__who span:last-child { margin-left: var(--sp-1); }
.box-group__edit { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
.box-group__edit .link-btn { font-size: var(--fs-small); color: var(--ink-soft); }
.box-items { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0 0 0 1.1em; }
.box-items li { font-size: var(--fs-body); line-height: 1.45; }
.box-items li::marker { color: var(--accent); }
.new-chip {
  margin-left: var(--sp-2);
  padding: 1px 8px;
  border-radius: var(--r-pill);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: var(--fs-small);
  font-weight: 600;
  vertical-align: 1px;
}
.notice--holiday { color: var(--holiday); border-color: var(--holiday); font-weight: 600; }
.rules { padding: var(--sp-3) var(--sp-4); border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
.rules summary { min-height: 40px; display: flex; align-items: center; font-family: var(--font-display); font-weight: 600; cursor: pointer; }
.rules__text { display: flex; flex-direction: column; gap: var(--sp-1); max-width: 75ch; margin-top: var(--sp-3); color: var(--ink-soft); font-size: 0.9375rem; }
.rules__heading { margin-top: var(--sp-3); color: var(--ink); font-family: var(--font-display); font-size: var(--fs-body); }
.file-pick {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  min-height: 72px;
  border: var(--stroke) dashed var(--border-strong);
  border-radius: var(--r-card);
  background: var(--surface);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 22px;
  cursor: pointer;
}
.file-pick span { font-size: var(--fs-body); }
.file-pick input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.file-pick:focus-within { outline: 3px solid var(--accent-soft); border-color: var(--accent); }
.plain-list { display: flex; flex-direction: column; gap: var(--sp-1); margin: 0; padding: 0 0 0 1.1em; }
.map-row { display: grid; grid-template-columns: 6rem 1fr; align-items: center; gap: var(--sp-3); font-weight: 600; }
.mini-boxes { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; }
.mini-boxes li { display: flex; flex-direction: column; gap: var(--sp-1); }
.mini-boxes strong { font-family: var(--font-display); }
.mini-boxes__row { display: flex; align-items: flex-start; gap: var(--sp-2); color: var(--ink-soft); font-size: 0.9375rem; }
.mini-boxes__who { display: flex; flex: none; }
.mini-boxes__who fp-avatar + fp-avatar { margin-left: -8px; }
.rules__topic { color: var(--ink); }
.everyone-icon svg { width: 40px; height: 40px; }
.everyone-icon--small svg, .board-col__anyone svg { width: 26px; height: 26px; }
.chore__who svg, .chore__people svg { width: 24px; height: 24px; }
.board-card__check svg { width: 18px; height: 18px; }
.chore .check { flex: none; }
.chore-list { margin: 0; padding: 0; list-style: none; border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
.family-row { display: flex; gap: var(--sp-3); overflow-x: auto; padding: var(--sp-2) var(--sp-1) var(--sp-3); }
.family-row__btn {
  display: flex; flex-direction: column; align-items: center; gap: var(--sp-1);
  min-width: 84px; padding: 0; border: 0; background: none; color: var(--ink);
  font: inherit; font-weight: 600; cursor: pointer;
}
.family-row__btn > span:not(.everyone-icon) { max-width: 10ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.week-day + .week-day { margin-top: var(--sp-2); }
.boxes-week { display: inline-flex; align-items: center; gap: var(--sp-2); color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.boxes-week select { min-height: 36px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
.box-card__title { margin: 0; font-family: var(--font-display); font-weight: 600; }
.box-group__edit button { padding: 0; border: 0; background: none; font: inherit; font-size: var(--fs-small); font-weight: 600; color: var(--accent); cursor: pointer; }
.import-summary { display: flex; flex-direction: column; gap: var(--sp-2); padding: var(--sp-3) var(--sp-4); border-radius: var(--r-field); background: var(--surface-2); }
.import-summary h3 { margin: 0; font-size: var(--fs-body); }
.map-row select { min-height: 44px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
.map-row__kid { overflow: hidden; text-overflow: ellipsis; }
.cell-editor { min-height: 9rem; resize: vertical; font: inherit; line-height: 1.5; }
@media (prefers-reduced-motion: reduce) {
  .star-burst, .chore--done .chore__stars { animation: none; }
  .star-burst { display: none; }
}
.segments--wrap { flex-wrap: wrap; border-radius: var(--r-field); }
.segments--wrap .segment { flex: 1 1 auto; }
.segments--wrap .segment span { padding: 0 var(--sp-2); white-space: nowrap; }
.file-pick svg { width: 28px; height: 28px; flex: none; }

/* Drag and drop on the board */
.board-card { touch-action: manipulation; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
.board-card--dragging { opacity: 0.35; }
.board-col--drop { outline: 3px dashed var(--accent); outline-offset: -3px; background: color-mix(in srgb, var(--accent) 8%, var(--surface)); }
.drag-ghost {
  position: fixed; z-index: 10; transform: translate(-50%, -120%); pointer-events: none;
  display: flex; align-items: center; gap: var(--sp-2); padding: 8px 14px; border-radius: 999px;
  background: var(--ink); color: var(--surface); font-weight: 600; box-shadow: 0 8px 24px rgb(0 0 0 / 0.25); white-space: nowrap;
}
.board__hint { margin-left: auto; }
`;var y1=Z`
.badge {
  padding: 1px 10px;
  border-radius: var(--r-pill);
  background: var(--accent);
  color: var(--on-accent);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-small);
}
.section-head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.stepper { display: inline-flex; align-items: center; gap: var(--sp-2); }
.stepper__value {
  min-width: 2ch;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-title);
  text-align: center;
}
.item--skipped .item__name { color: var(--ink-soft); }
.item__body--static { cursor: default; }
.item__note { flex-basis: 100%; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.day-list { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; }
.day {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  border: var(--stroke) solid transparent;
  box-shadow: var(--shadow-sm);
}
.day--today { border-color: var(--accent); box-shadow: var(--shadow-md); }
.day--past { opacity: 0.6; }
.day__head {
  display: flex;
  align-items: baseline;
  gap: var(--sp-2);
  font-size: var(--fs-large);
}
.day__date { color: var(--ink-soft); font-family: var(--font-text); font-weight: 600; font-size: var(--fs-body); }
.day__head .badge { align-self: center; margin-left: auto; }
.slot {
  display: grid;
  grid-template-columns: 4.5rem 1fr;
  align-items: center;
  gap: var(--sp-2);
  min-height: 52px;
  padding: var(--sp-1) var(--sp-2) var(--sp-1) 0;
  border: 0;
  border-radius: var(--r-field);
  background: none;
  text-align: left;
  cursor: pointer;
}
.slot + .slot { border-top: 1.5px solid var(--surface-2); border-radius: 0; }
.slot__label { color: var(--ink-soft); font-weight: 600; font-size: 0.9375rem; }
.slot__meal { display: flex; align-items: center; gap: var(--sp-2); min-width: 0; }
.slot__emoji { font-size: 28px; line-height: 1; }
.slot__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.slot__meal--empty { color: var(--ink-soft); font-weight: 600; }
.slot--empty .slot__meal--empty svg { font-size: 18px; }
.pick-list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  max-height: 40dvh;
  overflow-y: auto;
  padding: 2px 2px 6px;
}
.pick-option { position: relative; }
.pick-option input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.pick-option > span {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: 52px;
  padding: 0 var(--sp-3);
  border-radius: var(--r-field);
  border: var(--stroke) solid transparent;
  background: var(--surface);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-large);
}
.pick-option__emoji { font-size: 26px; }
.pick-option input:checked + span { border-color: var(--border); box-shadow: var(--shadow-sm); }
.pick-option input:focus-visible + span { outline: 3px solid var(--accent); outline-offset: 2px; }
.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--sp-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.recipe-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--sp-1);
  width: 100%;
  height: 100%;
  padding: var(--sp-4);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-card);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.recipe-card:active { border-color: var(--border); }
.recipe-card__emoji { font-size: 48px; line-height: 1.1; margin-bottom: var(--sp-2); }
.recipe-card__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.recipe-card__meta { display: inline-flex; align-items: center; gap: 4px; color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.recipe-hero { display: flex; align-items: center; gap: var(--sp-4); }
.recipe-hero__emoji {
  display: grid;
  place-items: center;
  width: 88px;
  height: 88px;
  border-radius: 28px;
  background: var(--area-meals);
  font-size: 54px;
}
.recipe-hero__meta { display: inline-flex; align-items: center; gap: var(--sp-1); color: var(--ink-soft); font-weight: 600; }
.ingredient-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: var(--sp-2) var(--sp-4);
  list-style: none;
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.ingredient-list li { display: grid; grid-template-columns: 5.5rem 1fr; gap: var(--sp-3); padding: var(--sp-2) 0; }
.ingredient-list li + li { border-top: 1.5px solid var(--surface-2); }
.ingredient-list__qty { font-weight: 600; text-align: right; }
.steps { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; counter-reset: step; }
.steps li { display: grid; grid-template-columns: 2.25rem 1fr; gap: var(--sp-3); counter-increment: step; }
.steps li::before {
  content: counter(step);
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  font-family: var(--font-display);
  font-weight: 600;
}
.week-grid {
  display: grid;
  grid-template-columns: 5.5rem repeat(7, minmax(110px, 1fr));
  gap: var(--sp-2);
  overflow-x: auto;
  padding: 2px 2px var(--sp-3);
}
.week-grid__day {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px var(--sp-2);
  padding: var(--sp-2) var(--sp-1);
}
.week-grid__day strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.week-grid__day span:not(.badge) { color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.week-grid__day--past { opacity: 0.55; }
.week-grid__slot {
  display: flex;
  align-items: center;
  color: var(--ink-soft);
  font-weight: 600;
}
.week-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: var(--sp-1);
  min-height: 150px;
  padding: var(--sp-3);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-card);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.week-cell--empty {
  align-items: center;
  justify-content: center;
  background: transparent;
  border: var(--stroke) dashed color-mix(in srgb, var(--ink) 25%, transparent);
  color: var(--ink-soft);
  font-size: 26px;
}
.week-cell--empty:hover { border-color: var(--border); color: var(--ink); }
.week-cell--today { border-color: var(--accent); box-shadow: var(--shadow-md); }
.week-cell--today.week-cell--empty { border-style: dashed; box-shadow: none; border-color: color-mix(in srgb, var(--accent) 60%, transparent); }
.week-cell--past { opacity: 0.55; }
.week-cell__emoji { font-size: 44px; line-height: 1.1; }
.week-cell__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-large);
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  hyphens: auto;
  overflow-wrap: anywhere;
}
.week-cell__meta { margin-top: auto; color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
@container planner (min-width: 860px) {
.recipe-grid { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); }
}
.import-box {
  padding: var(--sp-3) var(--sp-4) var(--sp-4);
  border-radius: var(--r-card);
  border: var(--stroke) dashed color-mix(in srgb, var(--ink) 30%, transparent);
}
.heart { margin-left: auto; color: var(--ink-soft); }
.heart--on { color: #E0245E; }
.recipe-card { position: relative; }
.recipe-card__heart { position: absolute; top: var(--sp-3); right: var(--sp-3); font-size: 18px; }
.segments--inline { align-self: flex-start; }
.segments--inline .segment { flex: none; }
.pick-option__text { display: flex; flex-direction: column; line-height: 1.2; }
.pick-option__text small { font-family: var(--font-text); font-weight: 600; font-size: var(--fs-small); color: var(--ink-soft); }
.list-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ink-soft);
  font-family: var(--font-text);
  font-weight: 600;
  font-size: var(--fs-small);
}
.list-status--ok { color: color-mix(in srgb, #1F8A5B 85%, var(--ink)); }
@media (prefers-color-scheme: dark) {
:root[data-theme='system'] .list-status--ok { color: var(--area-shopping); }
}
.slot__text { display: flex; flex-direction: column; min-width: 0; }
.week-cell__meta { display: flex; flex-direction: column; gap: 2px; }
.day-picker { display: flex; align-items: center; gap: var(--sp-2); }
.day-picker__days { flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: var(--sp-1); }
.day-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-height: 56px;
  padding: var(--sp-1) 0;
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface);
  color: var(--ink-soft);
  font-weight: 600;
  font-size: var(--fs-small);
  cursor: pointer;
}
.day-chip strong { font-family: var(--font-display); font-size: var(--fs-large); color: var(--ink); }
.day-chip--active { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.day-chip--active strong { color: var(--on-accent); }
.recipe-card, .slot, .week-cell, .pick-option span { font: inherit; color: inherit; }
.recipe-card { box-shadow: 0 0 0 1px var(--border); }
.week-cell, .slot { box-shadow: 0 0 0 1px var(--border); }
.week-cell--empty, .slot--empty { box-shadow: none; }
.list-status svg, .recipe-card__meta svg, .recipe-hero__meta svg, .link-btn svg { width: 1em; height: 1em; flex: none; }
.week-cell > svg { width: 28px; height: 28px; }
.slot__meal--empty svg { width: 1.1em; height: 1.1em; flex: none; }
.btn svg { width: 1.25em; height: 1.25em; flex: none; }
.stepper svg { width: 20px; height: 20px; }
.heart svg { width: 24px; height: 24px; }
.heart--on { color: #d6336c; }

/* Kita days: lunch is eaten there */
.kita-line { display: flex; align-items: center; gap: var(--sp-2); flex-wrap: wrap; margin: 0; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.kita-line .link-btn, button.kita-line { padding: 0; border: 0; background: none; font: inherit; font-weight: 600; color: var(--accent); cursor: pointer; }
button.kita-line { align-self: flex-start; font-size: var(--fs-small); }
.kita-note { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 1px 8px; border-radius: 999px; background: color-mix(in srgb, var(--danger, #c0392b) 14%, transparent); color: var(--danger, #c0392b); font-size: 0.75rem; font-weight: 600; }
.kita-slot { font-size: var(--fs-small); font-weight: 600; color: var(--ink-soft); }
.kita-slot--closed { display: block; color: var(--danger, #c0392b); }
.week-cell--away { border-style: dotted; background: transparent; }
.week-cell--closed { border-color: color-mix(in srgb, var(--danger, #c0392b) 60%, transparent); border-style: dashed; color: var(--danger, #c0392b); }
.slot--away .slot__meal--empty { color: var(--ink-soft); font-weight: 600; }
.slot--closed .slot__meal--empty { color: var(--danger, #c0392b); font-weight: 600; }
`;var w=class extends Q{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}openPage(V){this.dispatchEvent(new CustomEvent("navigate",{detail:V,bubbles:!0,composed:!0}))}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};l([f({attribute:!1})],w.prototype,"store",2),l([f({attribute:!1})],w.prototype,"t",2);var x2=class extends w{close(){this.renderRoot.querySelector("fp-sheet")?.close()}get language(){return this.store.hass?.language??"de"}stepper(V,C,H){let e=H.step??1;return i`<div class="stepper" role="group" aria-label=${H.label}>
      <button type="button" class="icon-btn" ?disabled=${V<=H.min} aria-label=${H.less} @click=${()=>C(Math.max(H.min,V-e))}>${c(A2)}</button>
      <output class="stepper__value" aria-live="polite">${V}</output>
      <button type="button" class="icon-btn" ?disabled=${V>=H.max} aria-label=${H.more} @click=${()=>C(Math.min(H.max,V+e))}>${c(_)}</button>
    </div>`}emojiGrid(V,C,H,e){return i`<div class="avatar-grid">
      ${C.map(L=>i`<label class="avatar-option">
          <input type="radio" name=${V} .checked=${H===L} @change=${()=>e(L)} aria-label=${L} />
          <span aria-hidden="true">${L}</span>
        </label>`)}
    </div>`}};x2.styles=[k,B,y1,b1,Z`:host { display: contents; }`];var W=class extends x2{constructor(){super(...arguments);this.choreId=null;this.summary="";this.emoji=T5[0];this.who="one";this.assigneeId=null;this.rotation=[];this.repeatMode="weekly";this.startDate=x(new Date);this.weekdays=[o1(new Date)];this.timeOfDay=null;this.stars=1;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.chore(this.choreId);if(!C){this.presetAssignee===null&&(this.who="anyone"),this.assigneeId=this.presetAssignee??this.store.active?.id??this.store.members[0]?.id??null;return}this.summary=C.title,this.emoji=C.emoji,this.who=C.rotation.length?"rotation":C.assignee_id?"one":"anyone",this.assigneeId=C.assignee_id??this.store.members[0]?.id??null,this.rotation=[...C.rotation],this.repeatMode=C.repeat,this.startDate=C.start_date,C.weekdays.length&&(this.weekdays=[...C.weekdays]),this.timeOfDay=C.time_of_day,this.stars=C.stars}get ready(){return!!this.summary.trim()&&!!this.startDate&&(this.who!=="rotation"||this.rotation.length>=2)&&(this.who!=="one"||!!this.assigneeId)&&(this.repeatMode!=="weekly"||this.weekdays.length>0)}async save(C){if(C.preventDefault(),!(!this.ready||this.busy)){this.busy=!0;try{await this.store.saveChore({...this.choreId?{id:this.choreId}:{},title:this.summary.trim(),emoji:this.emoji,repeat:this.repeatMode,weekdays:this.repeatMode==="weekly"?this.weekdays:[],start_date:this.startDate,assignee_id:this.who==="one"?this.assigneeId:null,rotation:this.who==="rotation"?this.rotation:[],time_of_day:this.timeOfDay,stars:this.stars});let H=this.who==="rotation"?this.rotation:this.who==="one"&&this.assigneeId?[this.assigneeId]:[];this.dispatchEvent(new CustomEvent("saved",{detail:{title:this.summary.trim(),people:H},bubbles:!0,composed:!0})),this.close()}catch{}finally{this.busy=!1}}}async deleteChore(){let C=this.store.chore(this.choreId);if(!(!C||!confirm(this.t("chores.delete_confirm",{title:C.title}))))try{await this.store.deleteChore(C.id),this.close()}catch{}}toggleRotation(C){this.rotation=this.rotation.includes(C)?this.rotation.filter(H=>H!==C):[...this.rotation,C]}toggleWeekday(C){this.weekdays=this.weekdays.includes(C)?this.weekdays.filter(H=>H!==C):[...this.weekdays,C].sort()}render(){let C=this.t,H=this.store.members,e=this.store.chore(this.choreId);return i`<fp-sheet .heading=${C(e?"chores.edit":"chores.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${C("chores.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="80" required placeholder=${C("chores.field.title_example")} @input=${L=>this.summary=L.target.value} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${C("chores.field.emoji")}</legend>
          ${this.emojiGrid("chore-emoji",T5,this.emoji,L=>this.emoji=L)}
        </fieldset>
        <fieldset class="field">
          <legend class="field__label">${C("chores.field.who")}</legend>
          <div class="segments segments--wrap">
            ${["one","rotation","anyone"].map(L=>i`<label class="segment">
                <input type="radio" name="who" .checked=${this.who===L} @change=${()=>this.who=L} />
                <span>${C(`chores.who.${L}`)}</span>
              </label>`)}
          </div>
          ${this.who==="one"?i`<div class="member-picker">
                ${H.map(L=>i`<label class="member-pick">
                    <input type="radio" name="assignee" .checked=${this.assigneeId===L.id} @change=${()=>this.assigneeId=L.id} aria-label=${L.name} />
                    <fp-avatar .member=${L} size="m" ?active=${this.assigneeId===L.id}></fp-avatar>
                    <span>${L.name}</span>
                  </label>`)}
              </div>`:o}
          ${this.who==="rotation"?i`<p class="help-text">${C("chores.rotation_help")}</p>
                <div class="member-picker">
                  ${H.map(L=>{let t=this.rotation.indexOf(L.id);return i`<button type="button" class="member-pick" aria-pressed=${t>=0?"true":"false"} @click=${()=>this.toggleRotation(L.id)}>
                      <fp-avatar .member=${L} size="m" ?active=${t>=0}></fp-avatar>
                      <span>${L.name}</span>
                      ${t>=0?i`<span class="member-pick__order">${t+1}</span>`:o}
                    </button>`})}
                </div>`:o}
        </fieldset>
        <fieldset class="field">
          <legend class="field__label">${C("chores.field.repeat")}</legend>
          <div class="segments segments--wrap">
            ${k3.map(L=>i`<label class="segment">
                <input type="radio" name="repeat" .checked=${this.repeatMode===L} @change=${()=>this.repeatMode=L} />
                <span>${C(`chores.repeat.${L}`)}</span>
              </label>`)}
          </div>
        </fieldset>
        ${this.repeatMode==="weekly"?i`<fieldset class="field">
              <legend class="field__label">${C("chores.field.weekdays")}</legend>
              <div class="weekday-row">
                ${z2.map(L=>i`<button type="button" class="weekday" aria-pressed=${this.weekdays.includes(L)?"true":"false"} @click=${()=>this.toggleWeekday(L)}>
                    ${f1(L,this.language)}
                  </button>`)}
              </div>
            </fieldset>`:o}
        <label class="field">
          <span class="field__label">${C(this.repeatMode==="none"?"chores.field.date_once":"chores.field.date_start")}</span>
          <input class="input input--short" type="date" required .value=${this.startDate} @input=${L=>this.startDate=L.target.value} />
          ${this.repeatMode==="monthly"&&this.startDate?i`<span class="help-text">${C("chores.repeat.desc.monthly",{day:O(this.startDate).getDate()})}</span>`:o}
        </label>
        <fieldset class="field">
          <legend class="field__label">${C("chores.field.time")}</legend>
          <div class="segments segments--wrap">
            ${[null,...m1.map(L=>L.id)].map(L=>i`<label class="segment">
                <input type="radio" name="time" .checked=${this.timeOfDay===L} @change=${()=>this.timeOfDay=L} />
                <span>${L?`${m1.find(t=>t.id===L)?.emoji} `:""}${C(`chores.time.${L??"any"}`)}</span>
              </label>`)}
          </div>
        </fieldset>
        <div class="field">
          <span class="field__label">${C("chores.field.stars")}</span>
          <div class="stars-field">
            ${this.stepper(this.stars,L=>this.stars=L,{min:1,max:O3,label:C("chores.field.stars"),less:C("chores.fewer_stars"),more:C("chores.more_stars")})}
            <span class="stars-field__preview" aria-hidden="true">${"⭐".repeat(this.stars)}</span>
          </div>
        </div>
        <button class="btn btn--primary" ?disabled=${!this.ready||this.busy}>${C("chores.save")}</button>
        ${e?i`<button type="button" class="btn btn--danger" @click=${this.deleteChore}>${c(z)} ${C("chores.delete")}</button>`:o}
      </form>
    </fp-sheet>`}};l([f({attribute:!1})],W.prototype,"choreId",2),l([f({attribute:!1})],W.prototype,"presetAssignee",2),l([p()],W.prototype,"summary",2),l([p()],W.prototype,"emoji",2),l([p()],W.prototype,"who",2),l([p()],W.prototype,"assigneeId",2),l([p()],W.prototype,"rotation",2),l([p()],W.prototype,"repeatMode",2),l([p()],W.prototype,"startDate",2),l([p()],W.prototype,"weekdays",2),l([p()],W.prototype,"timeOfDay",2),l([p()],W.prototype,"stars",2),l([p()],W.prototype,"busy",2);var T3=5,t1=class extends x2{constructor(){super(...arguments);this.rewardId=null;this.presetMember=null;this.summary="";this.emoji=F5[0];this.memberId=null;this.cost=20;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.rewards.find(H=>H.id===this.rewardId);if(!C){let H=this.store.members;this.memberId=this.presetMember??H.find(e=>e.role==="child")?.id??H[0]?.id??null;return}this.summary=C.title,this.emoji=C.emoji,this.memberId=C.member_id,this.cost=C.cost}async save(C){if(C.preventDefault(),!(!this.summary.trim()||!this.memberId)){this.busy=!0;try{await this.store.saveReward({...this.rewardId?{id:this.rewardId}:{},title:this.summary.trim(),emoji:this.emoji,member_id:this.memberId,cost:this.cost}),this.close()}catch{}finally{this.busy=!1}}}async deleteReward(){let C=this.store.rewards.find(H=>H.id===this.rewardId);if(!(!C||!confirm(this.t("rewards.delete_confirm",{title:C.title}))))try{await this.store.deleteReward(C.id),this.close()}catch{}}render(){let C=this.t,H=this.store.rewards.find(e=>e.id===this.rewardId);return i`<fp-sheet .heading=${C(H?"rewards.edit":"rewards.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${C("rewards.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="80" required placeholder=${C("rewards.field.title_example")} @input=${e=>this.summary=e.target.value} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${C("rewards.field.emoji")}</legend>
          ${this.emojiGrid("reward-emoji",F5,this.emoji,e=>this.emoji=e)}
        </fieldset>
        <fieldset class="field">
          <legend class="field__label">${C("rewards.field.member")}</legend>
          <div class="member-picker">
            ${this.store.members.map(e=>i`<label class="member-pick">
                <input type="radio" name="reward-member" .checked=${this.memberId===e.id} @change=${()=>this.memberId=e.id} aria-label=${e.name} />
                <fp-avatar .member=${e} size="m" ?active=${this.memberId===e.id}></fp-avatar>
                <span>${e.name}</span>
              </label>`)}
          </div>
        </fieldset>
        <div class="field">
          <span class="field__label">${C("rewards.field.cost")}</span>
          <div class="stars-field">
            ${this.stepper(this.cost,e=>this.cost=e,{min:T3,max:500,step:T3,label:C("rewards.field.cost"),less:C("rewards.fewer"),more:C("rewards.more")})}
            <span class="stars-field__preview" aria-hidden="true">⭐</span>
          </div>
        </div>
        <button class="btn btn--primary" ?disabled=${!this.summary.trim()||!this.memberId||this.busy}>${C("rewards.save")}</button>
        ${H?i`<button type="button" class="btn btn--danger" @click=${this.deleteReward}>${c(z)} ${C("rewards.delete")}</button>`:o}
      </form>
    </fp-sheet>`}};l([f({attribute:!1})],t1.prototype,"rewardId",2),l([f({attribute:!1})],t1.prototype,"presetMember",2),l([p()],t1.prototype,"summary",2),l([p()],t1.prototype,"emoji",2),l([p()],t1.prototype,"memberId",2),l([p()],t1.prototype,"cost",2),l([p()],t1.prototype,"busy",2);var F3={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},G2=r=>(...V)=>({_$litDirective$:r,values:V}),K1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,H){this._$Ct=V,this._$AM=C,this._$Ci=H}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var{I:i7}=Z3,D3=r=>r;var R3=()=>document.createComment(""),q1=(r,V,C)=>{let H=r._$AA.parentNode,e=V===void 0?r._$AB:V._$AA;if(C===void 0){let L=H.insertBefore(R3(),e),t=H.insertBefore(R3(),e);C=new i7(L,t,r,r.options)}else{let L=C._$AB.nextSibling,t=C._$AM,M=t!==r;if(M){let a;C._$AQ?.(r),C._$AM=r,C._$AP!==void 0&&(a=r._$AU)!==t._$AU&&C._$AP(a)}if(L!==e||M){let a=C._$AA;for(;a!==L;){let A=D3(a).nextSibling;D3(H).insertBefore(a,e),a=A}}}return C},w1=(r,V,C=r)=>(r._$AI(V,C),r),M7={},Q2=(r,V=M7)=>r._$AH=V,E3=r=>r._$AH,j2=r=>{r._$AR(),r._$AA.remove()};var e1=G2(class extends K1{constructor(){super(...arguments),this.key=o}render(r,V){return this.key=r,V}update(r,[V,C]){return V!==this.key&&(Q2(r),this.key=V),C}});var I3=(r,V,C)=>{let H=new Map;for(let e=V;e<=C;e++)H.set(r[e],e);return H},X=G2(class extends K1{constructor(r){if(super(r),r.type!==F3.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,V,C){let H;C===void 0?C=V:V!==void 0&&(H=V);let e=[],L=[],t=0;for(let M of r)e[t]=H?H(M,t):t,L[t]=C(M,t),t++;return{values:L,keys:e}}render(r,V,C){return this.dt(r,V,C).values}update(r,[V,C,H]){let e=E3(r),{values:L,keys:t}=this.dt(V,C,H);if(!Array.isArray(e))return this.ut=t,L;let M=this.ut??=[],a=[],A,n,s=0,d=e.length-1,m=0,v=L.length-1;for(;s<=d&&m<=v;)if(e[s]===null)s++;else if(e[d]===null)d--;else if(M[s]===t[m])a[m]=w1(e[s],L[m]),s++,m++;else if(M[d]===t[v])a[v]=w1(e[d],L[v]),d--,v--;else if(M[s]===t[v])a[v]=w1(e[s],L[v]),q1(r,a[v+1],e[s]),s++,v--;else if(M[d]===t[m])a[m]=w1(e[d],L[m]),q1(r,e[s],e[d]),d--,m++;else if(A===void 0&&(A=I3(t,m,v),n=I3(M,s,d)),A.has(M[s]))if(A.has(M[d])){let g=n.get(t[m]),y=g!==void 0?e[g]:null;if(y===null){let F=q1(r,e[s]);w1(F,L[m]),a[m]=F}else a[m]=w1(y,L[m]),q1(r,e[s],y),e[g]=null;m++}else j2(e[d]),d--;else j2(e[s]),s++;for(;m<=v;){let g=q1(r,a[v+1]);w1(g,L[m]),a[m++]=g}for(;s<=d;){let g=e[s++];g!==null&&j2(g)}return this.ut=t,Q2(r,a),A1}});var N3=["today","week","all","rewards"],W3="family_planner.chores_view",n1="all",D5="any",a7=()=>{try{let r=localStorage.getItem(W3);return r&&N3.includes(r)?r:"today"}catch{return"today"}},K=class extends w{constructor(){super(...arguments);this.wide=!1;this.view=a7();this.filter=null;this.boardDate=x(new Date);this.suppressClick=!1;this.blockScroll=C=>{this.drag&&C.cancelable&&C.preventDefault()}}get language(){return this.store.hass?.language??"de"}get currentFilter(){let C=this.store.active;return this.filter??(C&&C.role==="child"?C.id:n1)}saved(C){let{title:H,people:e}=C.detail,L=this.currentFilter;L!==n1&&e.length&&!e.includes(L)&&(this.filter=n1),this.message=this.t("chores.saved",{title:H}),clearTimeout(this.messageTimer),this.messageTimer=window.setTimeout(()=>this.message=void 0,4e3)}setView(C){this.view=C;try{localStorage.setItem(W3,C)}catch{}}toggle(C){if(this.suppressClick){this.suppressClick=!1;return}let H=!C.completion;H&&(this.burst={key:C.key,stars:C.chore.stars},clearTimeout(this.burstTimer),this.burstTimer=window.setTimeout(()=>this.burst=void 0,1e3)),this.store.setDone(C.chore,C.date,H,C.assigneeId).catch(()=>{})}burstFor(C){return this.burst?.key===C?i`<span class="star-burst" aria-hidden="true">+${this.burst.stars} ⭐</span>`:o}memberIds(){return new Set(this.store.members.map(C=>C.id))}onDay(C,H=!1){let e=this.currentFilter;return v2(C,this.store.chores,this.store.completions,this.memberIds(),H).filter(L=>e===n1||L.assigneeId===e||L.assigneeId===null||L.completion?.completed_by===e)}weekStars(){let C=T(new Date);return $3(this.store.completions,x(C),x(h(C,6)))}dayName(C){let H=this.t;return C===x(new Date)?H("chores.today"):C===x(h(new Date,1))?H("chores.tomorrow"):new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"numeric"}).format(O(C))}row(C){let H=this.t,e=this.store,{chore:L,completion:t,overdue:M}=C,a=e.member(t?.completed_by??C.assigneeId),A=!!t,n=null;return A&&a?n=H("chores.done_by",{name:a.name}):M?n=H("chores.overdue",{date:new Intl.DateTimeFormat(this.language,{weekday:"short",day:"numeric",month:"numeric"}).format(O(C.date))}):L.time_of_day&&(n=`${_3(L.time_of_day)} ${H(`chores.time.${L.time_of_day}`)}`),i`<li class="chore ${A?"chore--done":""} ${M?"chore--overdue":""}">
      <button type="button" class="check" aria-pressed=${A?"true":"false"} aria-label=${H(A?"chores.uncheck":"chores.check",{title:L.title})} @click=${()=>this.toggle(C)}>
        ${c(j)}${this.burstFor(C.key)}
      </button>
      <span class="chore__emoji" aria-hidden="true">${L.emoji}</span>
      <span class="chore__body">
        <span class="chore__title">${L.title}</span>
        ${n?i`<span class="chore__note">${n}</span>`:o}
      </span>
      <span class="chore__stars" aria-label="${L.stars} ⭐">${"⭐".repeat(L.stars)}</span>
      <span class="chore__who" title=${a?.name??H("chores.anyone")}>
        ${a?i`<fp-avatar .member=${a} size="xs"></fp-avatar>`:i`<span aria-label=${H("chores.anyone")} role="img">${c(S1)}</span>`}
      </span>
    </li>`}list(C){return i`<ul class="chore-list">${X(C,H=>H.key,H=>this.row(H))}</ul>`}familyRow(C){let H=this.t,e=this.store,L=this.currentFilter,t=this.view==="rewards";return i`<div class="family-row" role="group" aria-label=${H("chores.filter_label")}>
      ${e.members.map(M=>{let a=Math.max(0,e.balance(M.id)),A=H("chores.stars",{n:t?a:C.get(M.id)??0});return i`<button
          type="button"
          class="family-row__btn"
          aria-pressed=${L===M.id?"true":"false"}
          aria-label=${t?`${M.name}: ${H("rewards.balance",{n:a})}`:H("chores.stars_label",{name:M.name,n:C.get(M.id)??0})}
          @click=${()=>this.filter=M.id}
        >
          <fp-avatar .member=${M} size="l" ?active=${L===M.id}></fp-avatar>
          <span>${M.name}</span>
          <span class="star-count" aria-hidden="true">${A}</span>
        </button>`})}
      <button type="button" class="family-row__btn" aria-pressed=${L===n1?"true":"false"} @click=${()=>this.filter=n1}>
        <span class="everyone-icon ${L===n1?"everyone-icon--active":""}" aria-hidden="true">${c(S1)}</span>
        <span>${H("chores.filter_all")}</span>
      </button>
    </div>`}todayView(){let C=this.t,H=this.onDay(x(new Date),!0);return H.some(e=>!e.completion)?this.list(H):i`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--chores" aria-hidden="true">🎉</span>
        <h2>${C("chores.empty_today_title")}</h2>
        <p>${C("chores.empty_today_text")}</p>
      </div>
      ${H.length?this.list(H):o}`}weekView(){let C=this.t,H=x(new Date);return Array.from({length:7},(e,L)=>x(h(new Date,L))).map(e=>{let L=this.onDay(e,e===H);return i`<section class="group week-day">
        <h2 class="group__title">${this.dayName(e)}</h2>
        ${L.length?this.list(L):i`<p class="help-text">${C("chores.empty_day")}</p>`}
      </section>`})}allView(){let C=this.t,H=this.store,e=this.currentFilter,L=x(new Date),t=H.chores.filter(a=>a.repeat!=="none"||a.start_date>=L||!H.completions.some(A=>A.chore_id===a.id)).filter(a=>e===n1||a.assignee_id===e||a.rotation.includes(e)||!a.assignee_id&&a.rotation.length===0).sort((a,A)=>a.title.localeCompare(A.title)),M=H.canManage;return i`<ul class="chore-list">
      ${X(t,a=>a.id,a=>{let A=(a.rotation.length?a.rotation:a.assignee_id?[a.assignee_id]:[]).map(n=>H.member(n)).filter(n=>!!n);return i`<li class="chore">
            <button type="button" class="chore__edit" ?disabled=${!M} @click=${()=>this.sheet={type:"chore",id:a.id}}>
              <span class="chore__emoji" aria-hidden="true">${a.emoji}</span>
              <span class="chore__body">
                <span class="chore__title">${a.title}</span>
                <span class="chore__note">${B3(a,C,this.language)}</span>
              </span>
              <span class="chore__people">
                ${A.length?A.map(n=>i`<fp-avatar .member=${n} size="xs"></fp-avatar>`):i`<span role="img" aria-label=${C("chores.anyone")}>${c(S1)}</span>`}
              </span>
              ${M?i`<span class="chore__who">${c(I)}</span>`:o}
            </button>
          </li>`})}
    </ul>`}board(C){let H=this.t,e=this.store,L=x(new Date),t=this.boardDate,M=v2(t,e.chores,e.completions,this.memberIds(),t===L),a=[...e.members.map(s=>({member:s,items:M.filter(d=>d.assigneeId===s.id)})),{member:null,items:M.filter(s=>s.assigneeId===null)}],A=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(O(t)),n=s=>this.boardDate=x(h(O(t),s));return i`<div class="board">
      <div class="board__nav">
        <button type="button" class="icon-btn" aria-label=${H("chores.board.prev_day")} @click=${()=>n(-1)}>${c(p1)}</button>
        <strong class="board__date">${t===L?`${H("chores.today")}, ${A}`:A}</strong>
        <button type="button" class="icon-btn" aria-label=${H("chores.board.next_day")} @click=${()=>n(1)}>${c(I)}</button>
        ${t!==L?i`<button type="button" class="link-btn" @click=${()=>this.boardDate=L}>${H("chores.board.back_today")}</button>`:o}
        ${e.canManage?i`<span class="help-text board__hint">${H("chores.board.drag_hint")}</span>`:o}
      </div>
      <div class="board__columns">
        ${a.map(({member:s,items:d})=>{let m=s?.name??H("chores.board.anyone"),v=d.filter(u=>!u.completion).length,g=[...m1.map(u=>u.id),D5].map(u=>({time:u,list:d.filter(S=>(S.chore.time_of_day??D5)===u)})).filter(u=>u.list.length>0),y=s?.id??"",F=this.drag&&this.drag.target===y&&this.drag.o.assigneeId!==(s?.id??null);return i`<section
            data-drop=${y}
            class="board-col ${s?"":"board-col--anyone"} ${v===0&&d.length?"board-col--done":""} ${F?"board-col--drop":""}"
            style=${s?`--member: ${a1(s.color)}`:""}
            aria-label=${m}
          >
            <header class="board-col__head">
              ${s?i`<fp-avatar .member=${s} size="m" ?active=${e.active?.id===s.id}></fp-avatar>`:i`<span class="board-col__anyone" aria-hidden="true">${c(S1)}</span>`}
              <span class="board-col__who">
                <strong>${m}</strong>
                ${s?i`<span>${H("chores.stars",{n:C.get(s.id)??0})}</span>`:o}
              </span>
              ${e.canManage?i`<button type="button" class="icon-btn icon-btn--small" aria-label=${H("chores.board.new_for",{name:m})} @click=${()=>this.sheet={type:"chore",id:null,assigneeId:s?.id??null}}>
                    ${c(_)}
                  </button>`:o}
            </header>
            ${g.length===0?i`<p class="board-col__empty">${H("chores.board.empty")}</p>`:o}
            ${g.map(({time:u,list:S})=>i`<div class="board-col__group">
                <h3 class="board-col__time">
                  ${u!==D5?i`<span aria-hidden="true">${m1.find(b=>b.id===u)?.emoji}</span>`:o}
                  ${H(`chores.time.${u}`)}
                </h3>
                <ul class="board-col__list">
                  ${X(S,b=>b.key,b=>this.card(b,s))}
                </ul>
              </div>`)}
          </section>`})}
      </div>
    </div>`}card(C,H){let e=this.t,L=!!C.completion,t=!H&&C.completion?this.store.member(C.completion.completed_by):void 0;return i`<li>
      <button
        type="button"
        class="board-card ${L?"board-card--done":""} ${C.overdue?"board-card--overdue":""} ${this.drag?.o.key===C.key?"board-card--dragging":""}"
        aria-pressed=${L?"true":"false"}
        aria-label=${e(L?"chores.uncheck":"chores.check",{title:C.chore.title})}
        @click=${()=>this.toggle(C)}
        @pointerdown=${M=>this.pressStart(M,C)}
        @pointermove=${M=>this.pressMove(M)}
        @pointerup=${M=>this.pressEnd(M)}
        @pointercancel=${()=>this.pressCancel()}
        @contextmenu=${M=>this.store.canManage&&M.preventDefault()}
      >
        <span class="board-card__emoji" aria-hidden="true">${C.chore.emoji}</span>
        <span class="board-card__body">
          <span class="board-card__title">${C.chore.title}</span>
          <span class="board-card__meta" aria-hidden="true">${"⭐".repeat(C.chore.stars)}${t?i`<fp-avatar .member=${t} size="xs"></fp-avatar>`:o}</span>
        </span>
        <span class="board-card__check" aria-hidden="true">${c(j)}</span>
        ${this.burstFor(C.key)}
      </button>
    </li>`}pressStart(C,H){if(!this.store.canManage||C.button!==0)return;let e=C.currentTarget;this.press={o:H,x:C.clientX,y:C.clientY,id:C.pointerId,el:e},C.pointerType!=="mouse"&&(this.press.timer=window.setTimeout(()=>this.startDrag(this.press.x,this.press.y),350))}startDrag(C,H){let e=this.press;if(!(!e||this.drag)){try{e.el.setPointerCapture(e.id)}catch{}navigator.vibrate?.(15),this.drag={o:e.o,x:C,y:H,target:this.columnAt(C,H)}}}connectedCallback(){super.connectedCallback(),this.addEventListener("touchmove",this.blockScroll,{passive:!1})}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("touchmove",this.blockScroll),this.pressCancel()}columnAt(C,H){let e=this.renderRoot.elementFromPoint(C,H)?.closest("[data-drop]");return e?e.dataset.drop??null:void 0}pressMove(C){let H=this.press;if(!H||C.pointerId!==H.id)return;let e=Math.hypot(C.clientX-H.x,C.clientY-H.y);if(!this.drag){C.pointerType==="mouse"&&e>6?this.startDrag(C.clientX,C.clientY):C.pointerType!=="mouse"&&e>10&&this.pressCancel();return}this.drag={...this.drag,x:C.clientX,y:C.clientY,target:this.columnAt(C.clientX,C.clientY)}}pressEnd(C){let H=this.drag;if(this.pressCancel(),!H)return;this.suppressClick=!0,window.setTimeout(()=>this.suppressClick=!1,400);let e=this.columnAt(C.clientX,C.clientY);if(e===void 0)return;let L=e||null;L!==H.o.assigneeId&&(H.o.chore.rotation.length||H.o.chore.repeat==="none"?this.move(H.o,L,!1):this.moving={o:H.o,to:L})}pressCancel(){clearTimeout(this.press?.timer),this.press=void 0,this.drag=void 0}async move(C,H,e){this.moving=void 0;let L=H?this.store.member(H)?.name??"":this.t("chores.anyone");try{await this.store.moveChore(C.chore,C.date,H,e),this.message=this.t(e?"chores.moved_always":"chores.moved_once",{title:C.chore.title,name:L}),clearTimeout(this.messageTimer),this.messageTimer=window.setTimeout(()=>this.message=void 0,4e3)}catch{}}dragGhost(){let C=this.drag;return C?i`<div class="drag-ghost" style="left: ${C.x}px; top: ${C.y}px" aria-hidden="true">
      <span>${C.o.chore.emoji}</span> ${C.o.chore.title}
    </div>`:o}moveSheet(){let C=this.moving;if(!C)return o;let H=this.t,e=C.to?this.store.member(C.to)?.name??"":H("chores.anyone"),L=x(new Date),t=C.o.date===L?H("chores.move_once_today"):C.o.date===x(h(new Date,1))?H("chores.move_once_tomorrow"):H("chores.move_once",{day:new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"numeric"}).format(O(C.o.date))});return i`<fp-sheet .heading=${H("chores.move_title",{title:C.o.chore.title,name:e})} .closeLabel=${H("common.close")} @closed=${()=>this.moving=void 0}>
      <div class="stack">
        <button type="button" class="btn btn--primary" @click=${()=>this.move(C.o,C.to,!1)}>${t}</button>
        <button type="button" class="btn" @click=${()=>this.move(C.o,C.to,!0)}>${H("chores.move_always")}</button>
      </div>
    </fp-sheet>`}rewardsView(){let C=this.t,H=this.store,e=this.currentFilter,L=n=>e===n1||n.member_id===e,t=H.rewards.filter(n=>!n.redeemed_at&&L(n)&&H.member(n.member_id)).sort((n,s)=>n.cost-s.cost),M=H.rewards.filter(n=>n.redeemed_at&&L(n)).sort((n,s)=>s.redeemed_at.localeCompare(n.redeemed_at)).slice(0,10),a=new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}),A=async(n,s)=>{confirm(C("rewards.redeem_confirm",{title:n.title,name:s.name,cost:n.cost}))&&await H.redeemReward(n.id).catch(()=>{})};return i`${t.length===0?i`<div class="placeholder placeholder--compact">
            <span class="placeholder__icon tile--chores" aria-hidden="true">🎁</span>
            <h2>${C("rewards.empty_title")}</h2>
            <p>${H.canManage?C("rewards.empty_text"):C("rewards.empty_child")}</p>
            ${H.canManage?i`<button type="button" class="btn btn--primary" @click=${()=>this.openReward()}>${c(_)} ${C("rewards.new")}</button>`:o}
          </div>`:i`<ul class="reward-list">
            ${X(t,n=>n.id,n=>{let s=H.member(n.member_id),d=Math.max(0,H.balance(n.member_id)),m=d>=n.cost,v=Math.min(100,Math.round(d/n.cost*100));return i`<li class="reward ${m?"reward--ready":""}" style="--member: ${a1(s.color)}">
                  <button type="button" class="reward__main" ?disabled=${!H.canManage} @click=${()=>this.sheet={type:"reward",id:n.id}}>
                    <span class="reward__emoji" aria-hidden="true">${n.emoji}</span>
                    <span class="reward__body">
                      <span class="reward__title">${n.title}</span>
                      <span class="reward__who"><fp-avatar .member=${s} size="xs"></fp-avatar> ${s.name}</span>
                    </span>
                  </button>
                  <div class="reward__progress">
                    <div
                      class="progress"
                      role="progressbar"
                      aria-valuemin="0"
                      aria-valuemax=${n.cost}
                      aria-valuenow=${Math.min(d,n.cost)}
                      aria-label=${C("rewards.progress",{have:Math.min(d,n.cost),cost:n.cost})}
                    >
                      <span class="progress__fill" style="width: ${v}%"></span>
                    </div>
                    <span class="reward__count">
                      <strong>${m?C("rewards.ready"):C("rewards.progress",{have:d,cost:n.cost})}</strong>
                      ${m?o:i`<span>${C("rewards.still_needed",{n:n.cost-d})}</span>`}
                    </span>
                  </div>
                  ${m&&H.canManage?i`<button type="button" class="btn btn--primary btn--small" @click=${()=>A(n,s)}>${C("rewards.redeem")}</button>`:o}
                </li>`})}
          </ul>`}
      ${M.length?i`<section class="group group--trolley">
            <h2 class="group__title">${C("rewards.history")}</h2>
            <ul class="chore-list">
              ${M.map(n=>{let s=H.member(n.member_id);return i`<li class="chore">
                  <span class="chore__emoji" aria-hidden="true">${n.emoji}</span>
                  <span class="chore__body">
                    <span class="chore__title">${n.title}</span>
                    <span class="chore__note">${C("rewards.redeemed_on",{date:a.format(new Date(n.redeemed_at))})}</span>
                  </span>
                  <span class="chore__stars">${n.cost} ⭐</span>
                  ${s?i`<fp-avatar .member=${s} size="xs"></fp-avatar>`:o}
                </li>`})}
            </ul>
          </section>`:o}`}openReward(){let C=this.currentFilter;this.sheet={type:"reward",id:null,memberId:C===n1?null:C}}render(){let C=this.t,H=this.store,e=this.weekStars(),L=H.chores.length>0,t=this.wide&&this.view==="today"&&L,M=this.view==="rewards";return i`<div class="stack stack--wide">
        <header class="page-head">
          <h1>${C("chores.title")}</h1>
          ${H.canManage?i`<span class="page-head__actions">
                <button
                type="button"
                class="icon-btn icon-btn--primary"
                aria-label=${C(M?"rewards.new":"chores.new")}
                @click=${()=>M?this.openReward():this.sheet={type:"chore",id:null}}
              >
                ${c(_)}
              </button>
              </span>`:o}
        </header>
        ${t?o:this.familyRow(e)}
        <div class="segments segments--compact" role="radiogroup" aria-label=${C("chores.title")}>
          ${N3.map(a=>i`<label class="segment">
              <input type="radio" name="chores-view" .checked=${this.view===a} @change=${()=>this.setView(a)} />
              <span>${C(`chores.view.${a}`)}</span>
            </label>`)}
        </div>
        ${this.message?i`<div class="notice" role="status"><p>${this.message}</p></div>`:o}
        ${H.error?i`<div class="notice notice--error" role="alert">
              <p>${C(M?"rewards.error":"chores.error")} (${H.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>H.dismissError()}>${C("common.ok")}</button>
            </div>`:o}
        ${M?this.rewardsView():L?t?this.board(e):this.view==="today"?this.todayView():this.view==="week"?this.weekView():this.allView():i`<div class="placeholder placeholder--compact">
                <span class="placeholder__icon tile--chores" aria-hidden="true">🧹</span>
                <h2>${C("chores.empty_title")}</h2>
                <p>${C("chores.empty_text")}</p>
                ${H.canManage?i`<button type="button" class="btn btn--primary" @click=${()=>this.sheet={type:"chore",id:null}}>${c(_)} ${C("chores.new")}</button>`:o}
              </div>`}
      </div>
      ${this.sheetElement()} ${this.dragGhost()} ${this.moveSheet()}`}sheetElement(){let C=this.sheet;if(!C)return o;let H=()=>this.sheet=void 0,e=JSON.stringify(C);return C.type==="chore"?e1(e,i`<fp-chore-editor .store=${this.store} .t=${this.t} .choreId=${C.id} .presetAssignee=${C.assigneeId} @closed=${H} @saved=${this.saved}></fp-chore-editor>`):e1(e,i`<fp-reward-editor .store=${this.store} .t=${this.t} .rewardId=${C.id} .presetMember=${C.memberId??null} @closed=${H}></fp-reward-editor>`)}};K.styles=[k,B,b1,Z`:host { display: block; }`],l([f({type:Boolean})],K.prototype,"wide",2),l([p()],K.prototype,"view",2),l([p()],K.prototype,"filter",2),l([p()],K.prototype,"boardDate",2),l([p()],K.prototype,"sheet",2),l([p()],K.prototype,"burst",2),l([p()],K.prototype,"drag",2),l([p()],K.prototype,"moving",2),l([p()],K.prototype,"message",2);var o7=864e5;function z3(r){let V=typeof r=="string"?r.length===10?{date:r}:{dateTime:r}:r;return V.date?{date:O(V.date),allDay:!0}:{date:new Date(V.dateTime??""),allDay:!1}}function U3(r,V,C){let H=z3(V.start),e=z3(V.end);return{key:`${r}|${V.uid??V.summary}|${V.recurrence_id??""}|${H.date.getTime()}`,entityId:r,own:C.own,holiday:C.holiday,uid:V.uid??null,recurrenceId:V.recurrence_id??null,rrule:V.rrule??null,title:V.summary,location:V.location||null,description:V.description||null,allDay:H.allDay,start:H.date,end:e.date,memberIds:C.memberIds,birthday:C.birthday??!1}}var Y1=r=>[...r].sort((V,C)=>Number(C.holiday)-Number(V.holiday)||Number(C.allDay)-Number(V.allDay)||V.start.getTime()-C.start.getTime()||V.title.localeCompare(C.title));function k1(r,V){let C=P(V),H=h(C,1);return r.start.getTime()===r.end.getTime()?r.start>=C&&r.start<H:r.start<H&&r.end>C}function K2(r,V,C){return Array.from({length:C},(H,e)=>{let L=h(P(V),e);return{date:x(L),day:L,items:Y1(r.filter(t=>k1(t,L)))}})}function u2(r,V,C,H){if(r.allDay)return C("calendar.all_day");let e=new Intl.DateTimeFormat(H,{hour:"2-digit",minute:"2-digit"}),L=r.end.getTime()===P(r.end).getTime();return x(r.start)===x(r.end)||L&&r.end.getTime()-r.start.getTime()<=o7?r.end>r.start?`${e.format(r.start)} – ${e.format(r.end)}`:e.format(r.start):x(r.start)===x(V)?C("calendar.from",{time:e.format(r.start)}):x(r.end)===x(V)?C("calendar.until",{time:e.format(r.end)}):C("calendar.all_day")}var q2=(r,V)=>!r.allDay&&r.start<=V&&r.end>V,G3=["none","daily","weekly","monthly","yearly"];var c1="all",Q3=30,R5=3,j3="family_planner.calendar_view",K3="family_planner.calendar_holidays",q3="family_planner.calendar_only_own",n7=()=>{try{return localStorage.getItem(q3)==="1"}catch{return!1}},s7=()=>{try{return localStorage.getItem(K3)!=="hidden"}catch{return!0}},d7=()=>{try{let r=localStorage.getItem(j3);return r==="week"||r==="month"?r:"list"}catch{return"list"}},N=class extends w{constructor(){super(...arguments);this.wide=!1;this.view=d7();this.filter=c1;this.showHolidays=s7();this.onlyOwn=n7();this.filtersOpen=!1;this.listDays=Q3;this.weekStart=T(new Date);this.month=N2(new Date);this.selected=x(new Date);this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}get range(){let C=P(new Date);if(this.view==="list")return[C,h(C,this.listDays)];if(this.view==="week")return[this.weekStart,h(this.weekStart,7)];let H=T(this.month);return[H,h(H,42)]}willUpdate(C){super.willUpdate(C);let[H,e]=this.range;if(this.store.loadCalendar(H,e),this.view==="week"&&this.store.prefetchCalendar(e,h(e,7)),this.view==="month"){let L=T(new Date(this.month.getFullYear(),this.month.getMonth()+1,1));this.store.prefetchCalendar(L,h(L,42))}}setView(C){this.view=C;try{localStorage.setItem(j3,C)}catch{}}visible(C){return C.holiday&&!this.showHolidays?!1:this.filter!==c1&&this.onlyOwn?C.memberIds.includes(this.filter):this.filter===c1||C.memberIds.length===0||C.memberIds.includes(this.filter)}setOnlyOwn(C){this.onlyOwn=C;try{localStorage.setItem(q3,C?"1":"0")}catch{}}setShowHolidays(C){this.showHolidays=C;try{localStorage.setItem(K3,C?"shown":"hidden")}catch{}}get occurrences(){let C=this.store.calendar;return C?C.items.filter(H=>this.visible(H)):[]}dayTitle(C){let H=this.t,e=new Intl.DateTimeFormat(this.store.hass?.language??"de",{weekday:"long",day:"numeric",month:"long"}).format(C),L=P(new Date);return x(C)===x(L)?`${H("calendar.today")}, ${e}`:x(C)===x(h(L,1))?`${H("calendar.tomorrow")}, ${e}`:e}get language(){return this.store.hass?.language??"de"}row(C,H,e=!1){let L=this.t,t=C.memberIds.map(s=>this.store.member(s)).filter(s=>s!==void 0),M=C.holiday?void 0:t[0]?a1(t[0].color):void 0,a=q2(C,this.now)&&x(H)===x(this.now),A=this.store.calendarSources().find(s=>s.entityId===C.entityId),n=["event",C.own?"":"event--feed",C.holiday?"event--holiday":"",C.birthday?"event--birthday":"",a?"event--now":"",e?"event--compact":""].filter(Boolean).join(" ");return i`<li>
      <button
        type="button"
        class=${n}
        style=${M?`--event-color:${M}`:""}
        @click=${()=>C.own?this.editing={occurrence:C}:this.showing=C}
      >
        <span class="event__time">${a?i`<span class="event__now">${L("calendar.now")}</span>`:u2(C,H,L,this.language)}</span>
        <span class="event__main">
          <span class="event__title">${C.title}</span>
          ${!e&&C.location?i`<span class="event__meta">${c(E2)} ${C.location}</span>`:o}
          ${!e&&!C.own&&A&&!A.memberId&&!C.holiday?i`<span class="event__calendar">${A.name}</span>`:o}
        </span>
        ${!e&&t.length?i`<span class="event__people">${t.slice(0,3).map(s=>i`<fp-avatar .member=${s} size="xs"></fp-avatar>`)}</span>`:o}
      </button>
    </li>`}dayList(C,H,e=!1){return H.length?i`<ul class="event-list">${X(H,L=>L.key,L=>this.row(L,C,e))}</ul>`:i`<p class="help-text">${this.t("calendar.empty_day")}</p>`}nav(C,H,e,L,t){let M=this.t;return i`<div class="week-nav">
      <button type="button" class="icon-btn" aria-label=${M("calendar.prev")} @click=${H}>${c(p1)}</button>
      <div class="week-nav__label">
        <strong>${C}</strong>
        ${L?o:i`<button type="button" class="link-btn" @click=${t}>${M("calendar.back_today")}</button>`}
      </div>
      <button type="button" class="icon-btn" aria-label=${M("calendar.next")} @click=${e}>${c(I)}</button>
    </div>`}listView(C){let H=this.t,e=P(new Date),L=x(e),t=K2(C,e,this.listDays).filter(M=>M.date===L||M.items.length>0);return i`<div class="stack stack--wide">
      ${t.map(M=>i`<section class="group"><h2 class="group__title">${this.dayTitle(M.day)}</h2>${this.dayList(M.day,M.items)}</section>`)}
      ${t.length===1&&t[0].items.length===0&&!this.store.calendar?.loading?i`<p class="help-text">${H("calendar.empty_list")}</p>`:o}
      <button type="button" class="btn btn--quiet" @click=${()=>this.listDays+=Q3}>${H("calendar.more")}</button>
    </div>`}weekView(C,H){let e=this.t,L=x(new Date),t=e("calendar.week_of",{date:new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(this.weekStart)});return i`<div class="stack">
      ${this.nav(t,()=>this.weekStart=h(this.weekStart,-7),()=>this.weekStart=h(this.weekStart,7),x(this.weekStart)===x(T(new Date)),()=>this.weekStart=T(new Date))}
      <div class=${H?"week-columns":"stack stack--wide"}>
        ${K2(C,this.weekStart,7).map(M=>i`<section class="week-col ${M.date===L?"week-col--today":""}">
            <header class="week-col__head">
              <h2 class="group__title">
                ${H?new Intl.DateTimeFormat(this.language,{weekday:"short",day:"numeric"}).format(M.day):this.dayTitle(M.day)}
              </h2>
              ${H?i`<button type="button" class="icon-btn icon-btn--small" aria-label=${e("calendar.new")} @click=${()=>this.editing={date:M.date}}>
                    ${c(_)}
                  </button>`:o}
            </header>
            ${this.dayList(M.day,M.items,H)}
          </section>`)}
      </div>
    </div>`}monthView(C){let H=this.t,e=this.month,L=x(new Date),t=T(e),M=Array.from({length:42},(s,d)=>h(t,d)),a=M.slice(0,7).map(s=>new Intl.DateTimeFormat(this.language,{weekday:"short"}).format(s)),A=s=>{let d=this.store.member(s.memberIds[0]);return d&&!s.holiday?`--event-color:${a1(d.color)}`:""},n=O(this.selected);return i`<div class="stack">
      ${this.nav(new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(e),()=>this.month=new Date(e.getFullYear(),e.getMonth()-1,1),()=>this.month=new Date(e.getFullYear(),e.getMonth()+1,1),x(e)===x(N2(new Date)),()=>{this.month=N2(new Date),this.selected=L})}
      <div class="month" role="grid" aria-label=${new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(e)}>
        ${a.map(s=>i`<div class="month__weekday" role="columnheader">${s}</div>`)}
        ${M.map(s=>{let d=x(s),m=Y1(C.filter(y=>k1(y,s))),v=["month__day",m.some(y=>y.holiday)?"month__day--holiday":"",s.getMonth()!==e.getMonth()?"month__day--outside":"",d===L?"month__day--today":"",d===this.selected?"month__day--selected":""].filter(Boolean).join(" "),g=`${new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(s)}: ${m.length?m.map(y=>y.title).join(", "):H("calendar.empty_day")}`;return i`<button type="button" role="gridcell" class=${v} aria-pressed=${d===this.selected?"true":"false"} aria-label=${g} @click=${()=>this.selected=d}>
            <span class="month__number">${s.getDate()}</span>
            <span class="month__bars" aria-hidden="true">
              ${m.slice(0,R5).map(y=>i`<span class="month__bar ${y.holiday?"month__bar--holiday":""}" style=${A(y)}>${y.title}</span>`)}
              ${m.length>R5?i`<span class="month__more">+${m.length-R5}</span>`:o}
            </span>
          </button>`})}
      </div>
      <section class="group">
        <h2 class="group__title">${this.dayTitle(n)}</h2>
        ${this.dayList(n,K2(C,n,1)[0].items)}
      </section>
    </div>`}detailSheet(){let C=this.showing;if(!C)return o;let H=this.t,e=this.store.calendarSources().find(M=>M.entityId===C.entityId),L=P(C.start),t=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(C.start);return i`<fp-sheet .heading=${C.title} .closeLabel=${H("common.close")} @closed=${()=>this.showing=void 0}>
      <div class="detail">
        <p class="detail__line">${c(Z5)}<span>${t}, ${u2(C,L,H,this.language)}</span></p>
        ${C.location?i`<p class="detail__line">${c(E2)}<span class="detail__text">${C.location}</span></p>`:o}
        ${C.description?i`<p class="detail__text">${C.description}</p>`:o}
        <p class="help-text">${H("calendar.read_only",{name:e?.name??C.entityId})}</p>
      </div>
    </fp-sheet>`}render(){let C=!!this.store.data?.family.calendars.some(s=>s.holidays),H=C&&!this.showHolidays||this.filter!==c1&&this.onlyOwn,e=this.t,L=this.store,t=this.occurrences,M=this.wide,a=L.calendar,A=L.data?.family.calendars.length??0,n=(a?.failed??[]).map(s=>L.calendarSources().find(d=>d.entityId===s)?.name??s);return i`
      <div class="stack stack--wide">
        <header class="page-head">
          <h1>${e("calendar.title")}</h1>
          <div class="head-actions">
            <button type="button" class="icon-btn icon-btn--primary" aria-label=${e("calendar.new")} @click=${()=>this.editing={date:this.view==="month"?this.selected:void 0}}>
              ${c(_)}
            </button>
          </div>
        </header>

        ${A===0&&L.canManage?i`<div class="notice hint">
              <p>${e("calendar.setup_hint")}</p>
              <button type="button" class="btn btn--small" @click=${()=>this.openPage("einstellungen")}>${e("calendar.setup")}</button>
            </div>`:o}

        <div class="cal-toolbar">
          <div class="person-pills" role="group" aria-label=${e("calendar.field.who")}>
            <button type="button" class="person-pill" aria-pressed=${this.filter===c1?"true":"false"} @click=${()=>this.filter=c1}>
              <span class="person-pill__all" aria-hidden="true">${c(S1)}</span>
              <span>${e("calendar.filter_all")}</span>
            </button>
            ${L.members.map(s=>i`<button type="button" class="person-pill" aria-pressed=${this.filter===s.id?"true":"false"} @click=${()=>this.filter=s.id}>
                <fp-avatar .member=${s} size="xs"></fp-avatar>
                <span>${s.name}</span>
              </button>`)}
          </div>
          <div class="cal-toolbar__row">
            <div class="segments segments--compact" role="radiogroup" aria-label=${e("calendar.title")}>
              ${["list","week","month"].map(s=>i`<label class="segment">
                  <input type="radio" name="calendar-view" .checked=${this.view===s} @change=${()=>this.setView(s)} />
                  <span>${e(`calendar.view.${s}`)}</span>
                </label>`)}
            </div>
            <button
              type="button"
              class="icon-btn filter-btn ${H?"filter-btn--active":""}"
              aria-expanded=${this.filtersOpen?"true":"false"}
              aria-label=${e(H?"calendar.filters_active":"calendar.filters")}
              @click=${()=>this.filtersOpen=!this.filtersOpen}
            >
              ${c(f5)}
            </button>
          </div>
          ${this.filtersOpen?i`<div class="cal-filters">
                ${this.filter!==c1?i`<label class="check-row">
                      <input type="checkbox" .checked=${this.onlyOwn} @change=${s=>this.setOnlyOwn(s.target.checked)} />
                      <span>${e("calendar.only_own",{name:L.member(this.filter)?.name??""})}</span>
                    </label>`:i`<p class="help-text">${e("calendar.only_own_hint")}</p>`}
                ${C&&!(this.filter!==c1&&this.onlyOwn)?i`<label class="check-row">
                      <input type="checkbox" .checked=${this.showHolidays} @change=${s=>this.setShowHolidays(s.target.checked)} />
                      <span>${e("calendar.show_holidays")}</span>
                    </label>`:o}
              </div>`:o}
        </div>

        ${L.error?i`<div class="notice notice--error" role="alert">
              <p>${e("calendar.error")} (${L.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>L.dismissError()}>${e("common.ok")}</button>
            </div>`:o}
        ${n.length?i`<p class="help-text" role="status">${e("calendar.failed",{names:n.join(", ")})}</p>`:o}
        ${a?.loading&&!a.items.length?i`<p class="help-text" role="status">${e("calendar.loading")}</p>`:o}

        ${this.view==="list"?this.listView(t):this.view==="week"?this.weekView(t,M):this.monthView(t)}
      </div>
      ${this.editing?i`<fp-event-editor
            .store=${L}
            .t=${e}
            .occurrence=${this.editing.occurrence}
            .date=${this.editing.date}
            .memberId=${this.filter===c1?null:this.filter}
            @closed=${()=>this.editing=void 0}
          ></fp-event-editor>`:o}
      ${this.detailSheet()}
    `}};N.styles=[k,B,Z`
      :host { display: block; }
      .head-actions { display: flex; gap: var(--sp-2); }
      .hint { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
    `],l([f({type:Boolean})],N.prototype,"wide",2),l([p()],N.prototype,"view",2),l([p()],N.prototype,"filter",2),l([p()],N.prototype,"showHolidays",2),l([p()],N.prototype,"onlyOwn",2),l([p()],N.prototype,"filtersOpen",2),l([p()],N.prototype,"listDays",2),l([p()],N.prototype,"weekStart",2),l([p()],N.prototype,"month",2),l([p()],N.prototype,"selected",2),l([p()],N.prototype,"editing",2),l([p()],N.prototype,"showing",2),l([p()],N.prototype,"now",2);var l7=()=>{let r=new Date;return r.setHours(r.getHours()+1,0,0,0),r},R=class extends w{constructor(){super(...arguments);this.memberId=null;this.summary="";this.allDay=!1;this.day="";this.lastDay="";this.from="";this.to="";this.repeat="none";this.until="";this.who=[];this.location="";this.notes="";this.scope="one";this.busy=!1;this.input=C=>H=>C(H.target.value)}connectedCallback(){super.connectedCallback();let C=this.occurrence,H=C?this.store.event(C.uid):void 0,e,L;if(C)e=C.start,L=C.end;else{if(e=l7(),this.date){let t=O(this.date);t.setHours(e.getHours(),0,0,0),e=t}L=new Date(e.getTime()+36e5)}this.summary=C?.title??"",this.allDay=C?.allDay??!1,this.day=x(e),this.lastDay=x(C?.allDay?h(L,-1):e),this.from=B5(e),this.to=B5(L),this.repeat=H?.repeat??"none",this.until=H?.until??"",this.who=H?.member_ids??(this.memberId?[this.memberId]:[]),this.location=H?.location??"",this.notes=H?.notes??"",this.scope=C?.recurrenceId?"one":"all"}get series(){return this.store.event(this.occurrence?.uid??null)}range(){if(this.allDay){let e=this.lastDay&&this.lastDay>=this.day?this.lastDay:this.day,L=x(h(O(e),1));return{start:this.day,end:L,startDate:O(this.day),endDate:O(L)}}let C=W2(this.day,this.from),H=W2(this.day,this.to);return H<C&&(H=h(H,1)),{start:c2(C),end:c2(H),startDate:C,endDate:H}}close(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!this.summary.trim()||!this.day)return;let{start:H,end:e}=this.range(),L=this.occurrence,t=L?.recurrenceId&&this.scope==="one"?"none":this.repeat,M={title:this.summary.trim(),start:H,end:e,repeat:t,until:t!=="none"&&this.until?this.until:null,member_ids:this.who,location:this.location.trim()||null,notes:this.notes.trim()||null};this.busy=!0;try{if(L?.uid&&L.recurrenceId&&this.scope!=="all")await this.store.saveEvent(M,{id:L.uid,occurrence:L.recurrenceId,scope:this.scope});else if(L?.uid&&L.recurrenceId&&this.scope==="all"){let a=this.series,{startDate:A,endDate:n}=this.range(),s=n.getTime()-A.getTime(),d=H,m=e;if(a){let v=a.start.slice(0,10);if(this.allDay)d=v,m=x(new Date(O(v).getTime()+s));else{let g=W2(v,this.from);d=c2(g),m=c2(new Date(g.getTime()+s))}}await this.store.saveEvent({...M,start:d,end:m},{id:L.uid})}else await this.store.saveEvent(M,L?.uid?{id:L.uid}:void 0);this.close()}catch{}finally{this.busy=!1}}async deleteEvent(){let C=this.occurrence;if(!C?.uid)return;let H=C.recurrenceId?this.scope:"all",e=this.t(`calendar.scope.${H}`),L=C.recurrenceId?this.t("calendar.delete_confirm_scope",{title:C.title,scope:e}):this.t("calendar.delete_confirm",{title:C.title});if(confirm(L))try{await this.store.deleteEvent(C.uid,C.recurrenceId,H),this.close()}catch{}}render(){let C=this.t,H=this.occurrence,e=!!H?.recurrenceId,{startDate:L,endDate:t}=this.range(),M=this.summary.trim()&&this.day&&t>=L,a=!e||this.scope!=="one",A=n=>this.who=this.who.includes(n)?this.who.filter(s=>s!==n):[...this.who,n];return i`<fp-sheet .heading=${C(H?"calendar.edit":"calendar.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${e?i`<fieldset class="field">
              <legend class="field__label">${C("calendar.scope")}</legend>
              <div class="segments segments--wrap">
                ${["one","future","all"].map(n=>i`<label class="segment">
                    <input type="radio" name="scope" .checked=${this.scope===n} @change=${()=>this.scope=n} />
                    <span>${C(`calendar.scope.${n}`)}</span>
                  </label>`)}
              </div>
            </fieldset>`:o}

        <label class="field">
          <span class="field__label">${C("calendar.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="120" required placeholder=${C("calendar.field.title_example")} @input=${this.input(n=>this.summary=n)} />
        </label>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.field.all_day")}>
          ${[!1,!0].map(n=>i`<label class="segment">
              <input type="radio" name="all-day" .checked=${this.allDay===n} @change=${()=>this.allDay=n} />
              <span>${n?C("calendar.field.all_day"):`${C("calendar.field.from_time")} – ${C("calendar.field.to_time")}`}</span>
            </label>`)}
        </div>

        ${this.allDay?i`<div class="field-row field-row--even">
              <label class="field">
                <span class="field__label">${C("calendar.field.start_date")}</span>
                <input
                  class="input"
                  type="date"
                  required
                  .value=${this.day}
                  @input=${this.input(n=>{this.day=n,this.lastDay<n&&(this.lastDay=n)})}
                />
              </label>
              <label class="field">
                <span class="field__label">${C("calendar.field.end_date")}</span>
                <input class="input" type="date" required min=${this.day} .value=${this.lastDay} @input=${this.input(n=>this.lastDay=n)} />
              </label>
            </div>`:i`<label class="field">
                <span class="field__label">${C("calendar.field.date")}</span>
                <input class="input" type="date" required .value=${this.day} @input=${this.input(n=>this.day=n)} />
              </label>
              <div class="field-row field-row--even">
                <label class="field">
                  <span class="field__label">${C("calendar.field.from_time")}</span>
                  <input class="input" type="time" required step="300" .value=${this.from} @input=${this.input(n=>this.from=n)} />
                </label>
                <label class="field">
                  <span class="field__label">${C("calendar.field.to_time")}</span>
                  <input class="input" type="time" required step="300" .value=${this.to} @input=${this.input(n=>this.to=n)} />
                </label>
              </div>`}

        ${a?i`<fieldset class="field">
                <legend class="field__label">${C("calendar.field.repeat")}</legend>
                <div class="segments segments--wrap">
                  ${G3.map(n=>i`<label class="segment">
                      <input type="radio" name="repeat" .checked=${this.repeat===n} @change=${()=>this.repeat=n} />
                      <span>${C(`calendar.repeat.${n}`)}</span>
                    </label>`)}
                </div>
              </fieldset>
              ${this.repeat!=="none"?i`<label class="field">
                    <span class="field__label">${C("calendar.field.until")}</span>
                    <input class="input input--short" type="date" min=${this.day} .value=${this.until} @input=${this.input(n=>this.until=n)} />
                  </label>`:o}`:o}

        <fieldset class="field">
          <legend class="field__label">${C("calendar.field.who")}</legend>
          <p class="help-text">${C("calendar.field.who_help")}</p>
          <div class="member-picker">
            ${this.store.members.map(n=>i`<button type="button" class="member-pick" aria-pressed=${this.who.includes(n.id)?"true":"false"} @click=${()=>A(n.id)}>
                <fp-avatar .member=${n} size="m" ?active=${this.who.includes(n.id)}></fp-avatar>
                <span>${n.name}</span>
              </button>`)}
          </div>
        </fieldset>

        <label class="field">
          <span class="field__label">${C("calendar.field.location")}</span>
          <input class="input" .value=${this.location} maxlength="200" @input=${this.input(n=>this.location=n)} />
        </label>
        <label class="field">
          <span class="field__label">${C("calendar.field.notes")}</span>
          <textarea class="input textarea" rows="3" maxlength="2000" .value=${this.notes} @input=${this.input(n=>this.notes=n)}></textarea>
        </label>

        ${this.summary.trim()&&t<L?i`<p class="error-text" role="alert">${C("calendar.error_end")}</p>`:o}
        ${this.store.error?i`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:o}
        <button class="btn btn--primary" ?disabled=${!M||this.busy}>${C("calendar.save")}</button>
        ${H?i`<button type="button" class="btn btn--danger" @click=${this.deleteEvent}>${c(z)} ${C("calendar.delete")}</button>`:o}
      </form>
    </fp-sheet>`}};R.styles=[k,B,Z`
      :host { display: contents; }
    `],l([f({attribute:!1})],R.prototype,"occurrence",2),l([f({attribute:!1})],R.prototype,"date",2),l([f({attribute:!1})],R.prototype,"memberId",2),l([p()],R.prototype,"summary",2),l([p()],R.prototype,"allDay",2),l([p()],R.prototype,"day",2),l([p()],R.prototype,"lastDay",2),l([p()],R.prototype,"from",2),l([p()],R.prototype,"to",2),l([p()],R.prototype,"repeat",2),l([p()],R.prototype,"until",2),l([p()],R.prototype,"who",2),l([p()],R.prototype,"location",2),l([p()],R.prototype,"notes",2),l([p()],R.prototype,"scope",2),l([p()],R.prototype,"busy",2);var E5={"tab.today":"Heute","tab.calendar":"Kalender","tab.meals":"Essen","tab.shopping":"Einkauf","tab.chores":"Aufgaben","profile.name":"Name","profile.avatar":"Tier","profile.color":"Farbe","profile.role":"Rolle","role.child":"Kind","role.adult":"Erwachsen","switcher.title":"Wer bist du?","switcher.you":"Du","family.title":"Familie","family.members":"Mitglieder","family.add_profile":"Profil hinzufügen","family.new_profile":"Neues Profil","family.edit_profile":"Profil bearbeiten","family.save":"Speichern","family.create":"Anlegen","family.delete":"Profil löschen","family.delete_confirm":"{name} wirklich löschen?","family.switch_profile":"Profil wechseln","shopping.title":"Einkauf","shopping.open_count":"{n} offen","shopping.input":"Was fehlt?","shopping.add":"Hinzufügen","shopping.frequent":"Oft gekauft","shopping.matching":"Vorschläge","shopping.empty_title":"Die Liste ist leer","shopping.empty_text":"Schreib oben, was fehlt, oder tippe auf einen Vorschlag.","shopping.check":"{name} abhaken","shopping.uncheck":"{name} zurück auf die Liste","shopping.in_trolley":"Im Wagen","shopping.clear_checked":"Aus der Liste entfernen","shopping.share":"Liste teilen","shopping.copied":"Liste kopiert","shopping.edit":"Artikel bearbeiten","shopping.name":"Artikel","shopping.quantity":"Menge","shopping.quantity_example":"z. B. 2 l oder 500 g","shopping.category":"Wo im Laden?","shopping.save":"Speichern","shopping.delete":"Artikel löschen","shopping.forget":"Nicht mehr vorschlagen","shopping.chips.edit":"Vorschläge bearbeiten","shopping.chips.done":"Fertig","shopping.chips.remove":"„{name}“ nicht mehr vorschlagen","shopping.input_help":"Mit Menge: „2 l Milch“ oder „Milch 2 l“ – mehrere mit Komma: „Butter, Käse, Salami“","shopping.error":"Die Änderung wurde nicht gespeichert. Die Liste zeigt wieder den gespeicherten Stand.","shopping.added_by":"von {name}","category.produce":"Obst & Gemüse","category.bakery":"Brot & Backwaren","category.dairy":"Milch, Käse & Eier","category.meat_fish":"Fleisch & Fisch","category.pantry":"Vorrat","category.frozen":"Tiefkühl","category.sweets":"Süßes & Snacks","category.drinks":"Getränke","category.toiletries":"Drogerie","category.household":"Haushalt","category.other":"Sonstiges","common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.ok":"OK","role.adult_linked":"Erwachsen, angemeldet als {user}","role.adult_account":"Erwachsen, mit eigenem Benutzer","family.user":"Home-Assistant-Benutzer","family.user_none":"Kein Benutzer","family.user_help":"Mit verknüpftem Benutzer öffnet sich der Familienplaner direkt mit diesem Profil, und es darf die Familie verwalten. Kinder und das Wandtablet brauchen keinen.","family.name":"Name der Familie","family.rename":"Familie umbenennen","family.manage_hint":"Profile anlegen und ändern dürfen Erwachsene mit eigenem Home-Assistant-Benutzer.","family.error":"Das hat nicht geklappt: {message}","onboarding.title":"Willkommen im Familienplaner","onboarding.text":"Leg zuerst dein eigenes Profil an. Danach fügst du die anderen hinzu, auch Kinder ohne eigenen Benutzer.","onboarding.create":"Mein Profil anlegen","onboarding.wait_title":"Noch kein Erwachsener eingerichtet","onboarding.wait_text":"Ein Erwachsener muss den Familienplaner einmal mit seinem eigenen Benutzer öffnen und sein Profil anlegen.","switcher.pick":"Wer benutzt gerade dieses Gerät?","common.error":"Keine Verbindung zum Familienplaner: {message}","common.retry":"Neu laden","tab.family":"Familie","nav.label":"Bereiche","nav.menu":"Menü","shopping.assist_hint":"Auch per Sprache: „Setz Milch auf die Einkaufsliste“","calendar.title":"Kalender","calendar.new":"Neuer Termin","calendar.edit":"Termin bearbeiten","calendar.view.list":"Liste","calendar.view.week":"Woche","calendar.view.month":"Monat","calendar.all_day":"Ganztägig","calendar.from":"ab {time}","calendar.until":"bis {time}","calendar.today":"Heute","calendar.tomorrow":"Morgen","calendar.now":"Jetzt","calendar.empty_day":"Keine Termine.","calendar.empty_list":"In den nächsten Tagen steht nichts an.","calendar.more":"Weitere 30 Tage anzeigen","calendar.prev":"Zurück","calendar.next":"Weiter","calendar.back_today":"Zu heute","calendar.week_of":"Woche ab {date}","calendar.whole_family":"Ganze Familie","calendar.field.title":"Was?","calendar.field.title_example":"z. B. Fußballtraining","calendar.field.all_day":"Ganztägig","calendar.field.date":"Datum","calendar.field.start_date":"Erster Tag","calendar.field.end_date":"Letzter Tag","calendar.field.from_time":"Von","calendar.field.to_time":"Bis","calendar.field.repeat":"Wiederholen","calendar.repeat.none":"Nie","calendar.repeat.daily":"Täglich","calendar.repeat.weekly":"Wöchentlich","calendar.repeat.monthly":"Monatlich","calendar.repeat.yearly":"Jährlich","calendar.field.until":"Wiederholen bis (optional)","calendar.field.who":"Wer ist dabei?","calendar.field.who_help":"Niemand ausgewählt heißt: die ganze Familie.","calendar.field.location":"Ort (optional)","calendar.field.notes":"Notiz (optional)","calendar.save":"Termin speichern","calendar.delete":"Termin löschen","calendar.delete_confirm":"„{title}“ wirklich löschen?","calendar.error_end":"Das Ende liegt vor dem Beginn.","calendar.error":"Die Änderung wurde nicht gespeichert. Der Kalender zeigt wieder den gespeicherten Stand.","calendar.only_own":"Nur Termine von {name} (ohne Familientermine)","calendar.filters":"Filter","calendar.filters_active":"Filter (aktiv)","calendar.only_own_hint":"Wähle oben eine Person, um nur ihre Termine zu zeigen.","calendar.show_holidays":"Feiertage und Ferien anzeigen","calendar.filter_all":"Alle","calendar.calendars":"Kalender auswählen","calendar.calendars_text":"Welche Kalender aus Home Assistant der Familienplaner zeigt, und wem sie gehören. Neue Termine landen im eigenen Kalender des Familienplaners.","calendar.calendars_none":"Noch keine Kalender in Home Assistant. Kalender von iCloud, Google oder anderen Diensten bindet ihr unter Einstellungen → Geräte & Dienste ein.","calendar.calendar_person":"Gehört zu","calendar.calendar_family":"Ganze Familie","calendar.calendar_holidays":"Als Feiertage zeigen","calendar.own":"Familienplaner","calendar.save_calendars":"Übernehmen","calendar.setup_hint":"Zeig hier auch eure Kalender aus Home Assistant an, zum Beispiel iCloud oder Feiertage.","calendar.setup":"Kalender auswählen","calendar.failed":"Nicht lesbar: {names}","calendar.loading":"Termine werden geladen …","calendar.read_only":"Aus dem Kalender „{name}“. Ändern geht in der App, zu der dieser Kalender gehört.","calendar.details":"Termin","calendar.scope":"Welche Termine?","calendar.scope.one":"Nur dieser","calendar.scope.future":"Dieser und alle folgenden","calendar.scope.all":"Alle","calendar.delete_confirm_scope":"„{title}“ löschen ({scope})?","calendar.repeats":"Wiederholt sich","greeting.morning":"Guten Morgen, {name}","greeting.day":"Hallo, {name}","greeting.evening":"Guten Abend, {name}","greeting.anonymous":"Hallo!","home.today":"Heute","home.nothing_today":"Heute ist noch nichts geplant.","home.shopping":"Einkaufsliste","home.list_empty":"Nichts offen.","home.to_list":"Zur Liste","home.weather_range":"Heute {min}° bis {max}°","home.events_count":"{n} Termine","home.to_calendar":"Zum Kalender","home.tomorrow":"Morgen","home.nothing_tomorrow":"Morgen ist noch nichts geplant.","meals.title":"Essen","meals.view.plan":"Wochenplan","meals.view.recipes":"Rezepte","plan.week_of":"Woche ab {date}","plan.prev_week":"Vorherige Woche","plan.next_week":"Nächste Woche","plan.this_week":"Diese Woche","plan.today":"Heute","plan.slot.lunch":"Mittag","plan.slot.dinner":"Abend","plan.plan_slot":"{slot} planen","plan.sheet_title":"{day}, {slot}","plan.pick_recipe":"Rezept wählen","plan.search":"Rezept suchen","plan.free_text":"Oder ohne Rezept","plan.free_text_example":"z. B. Reste oder Pizza","plan.servings":"Portionen","plan.save":"Eintragen","plan.remove":"Aus dem Plan nehmen","plan.show_recipe":"Rezept ansehen","plan.no_recipes":"Noch keine Rezepte – schreib einfach auf, was es gibt.","plan.week_to_shopping":"Zutaten der Woche auf die Einkaufsliste","recipes.search":"Rezept suchen","recipes.new":"Neues Rezept","recipes.empty_title":"Noch keine Rezepte","recipes.empty_text":"Leg euer erstes Lieblingsrezept an.","recipes.none_found":"Kein Rezept passt zu „{query}“.","recipes.minutes":"{n} Min.","recipes.servings_count":"{n} Portionen","recipes.ingredients":"Zutaten","recipes.steps":"Zubereitung","recipes.source":"Originalrezept öffnen","recipes.fewer":"Weniger Portionen","recipes.more":"Mehr Portionen","recipes.to_shopping":"Auf die Einkaufsliste","recipes.edit":"Bearbeiten","recipes.edit_title":"Rezept bearbeiten","recipes.delete":"Rezept löschen","recipes.delete_confirm":"„{title}“ wirklich löschen? Im Wochenplan bleibt nur der Name stehen.","recipes.field.title":"Name","recipes.field.emoji":"Bild","recipes.field.servings":"Portionen","recipes.field.minutes":"Zeit in Minuten","recipes.field.ingredients":"Zutaten","recipes.field.ingredients_help":"Eine Zutat pro Zeile, z. B. „200 g Mehl“ oder „1 Prise Salz“.","recipes.field.steps":"Zubereitung","recipes.field.steps_help":"Ein Schritt pro Zeile.","recipes.field.source":"Link zum Original (optional)","recipes.save":"Rezept speichern","recipes.error":"Das Rezept wurde nicht gespeichert. Versuche es noch einmal.","to_shopping.title":"Auf die Einkaufsliste","to_shopping.text":"Was ihr schon im Haus habt, hakt ihr aus.","to_shopping.already":"steht schon drauf","to_shopping.submit":"{n} Zutaten hinzufügen","to_shopping.nothing":"Ab heute ist diese Woche kein Essen mit Rezept geplant.","to_shopping.done":"{n} Zutaten stehen jetzt auf der Einkaufsliste.","recipes.import.label":"Rezept aus dem Internet übernehmen","recipes.import.placeholder":"Link einfügen, z. B. von Chefkoch","recipes.import.submit":"Übernehmen","recipes.import.busy":"Wird gelesen …","recipes.import.done":"Übernommen. Prüf kurz die Zutaten und speichere dann.","recipes.import.error.no_recipe":"Auf dieser Seite steht kein Rezept, das wir lesen können.","recipes.import.error.bad_url":"Dieser Link funktioniert nicht. Kopiere die Adresse der Rezeptseite.","recipes.import.error.fetch_failed":"Die Seite war nicht erreichbar. Versuche es später noch einmal.","recipes.favorite_add":"Als Lieblingsrezept markieren","recipes.favorite_remove":"Kein Lieblingsrezept mehr","recipes.filter.all":"Alle","recipes.filter.favorites":"Lieblinge","recipes.no_favorites":"Noch keine Lieblingsrezepte. Tippe in einem Rezept auf das Herz.","plan.last_planned":"Zuletzt am {date}","plan.never_planned":"Noch nie geplant","plan.missing":"{n} nicht auf der Liste","plan.all_on_list":"Alles auf der Liste","plan.add_missing":"Fehlende Zutaten auf die Liste","plan.copy_last_week":"Letzte Woche übernehmen","plan.copied":"{n} Essen aus der Vorwoche übernommen.","plan.copy_nothing":"Aus der Vorwoche passt nichts in freie Tage ab heute.","recipes.import.error.not_public":"Dieser Link führt nicht zu einer öffentlichen Seite im Internet.","recipes.import.error.too_large":"Diese Seite ist zu groß zum Lesen.","home.meals":"Essen heute","home.no_meals":"Heute ist noch kein Essen geplant.","home.to_meals":"Zum Wochenplan","chores.title":"Aufgaben","chores.new":"Neue Aufgabe","chores.view.today":"Heute","chores.view.week":"Woche","chores.view.all":"Alle","chores.filter_all":"Alle","chores.filter_label":"Aufgaben von","chores.stars":"{n} ⭐","chores.stars_label":"{name}: {n} Sterne diese Woche","chores.anyone":"Wer Zeit hat","chores.check":"{title} abhaken","chores.uncheck":"{title} doch nicht erledigt","chores.done_by":"Erledigt von {name}","chores.overdue":"Seit {date} offen","chores.today":"Heute","chores.tomorrow":"Morgen","chores.empty_today_title":"Nichts mehr zu tun","chores.empty_today_text":"Für heute ist alles erledigt.","chores.empty_title":"Noch keine Aufgaben","chores.empty_text":"Legt fest, wer was im Haushalt macht – einmal oder regelmäßig.","chores.empty_day":"Nichts zu tun.","chores.edit":"Aufgabe bearbeiten","chores.field.title":"Was ist zu tun?","chores.field.title_example":"z. B. Müll rausbringen","chores.field.emoji":"Bild","chores.field.who":"Wer?","chores.who.one":"Eine Person","chores.who.rotation":"Abwechselnd","chores.who.anyone":"Wer Zeit hat","chores.rotation_help":"Tippe die Personen in der Reihenfolge an, in der sie dran sind.","chores.field.repeat":"Wie oft?","chores.repeat.none":"Einmal","chores.repeat.daily":"Täglich","chores.repeat.weekly":"Wöchentlich","chores.repeat.monthly":"Monatlich","chores.field.weekdays":"An welchen Tagen?","chores.field.date_once":"Wann?","chores.field.date_start":"Ab wann?","chores.field.time":"Wann am Tag?","chores.time.any":"Jederzeit","chores.time.morning":"Morgens","chores.time.midday":"Mittags","chores.time.evening":"Abends","chores.board.anyone":"Für alle","chores.board.prev_day":"Vorheriger Tag","chores.board.next_day":"Nächster Tag","chores.board.back_today":"Zu heute","chores.board.new_for":"Neue Aufgabe für {name}","chores.board.empty":"Heute frei.","chores.field.stars":"Sterne als Belohnung","chores.fewer_stars":"Weniger Sterne","chores.more_stars":"Mehr Sterne","chores.save":"Aufgabe speichern","chores.delete":"Aufgabe löschen","chores.delete_confirm":"„{title}“ wirklich löschen? Schon gesammelte Sterne bleiben.","chores.error":"Die Änderung wurde nicht gespeichert. Die Liste zeigt wieder den gespeicherten Stand.","chores.repeat.desc.daily":"Jeden Tag","chores.repeat.desc.workdays":"Montag bis Freitag","chores.repeat.desc.weekly":"Jeden {days}","chores.repeat.desc.monthly":"Jeden Monat am {day}.","chores.repeat.desc.once":"Einmal am {date}","chores.view.rewards":"Belohnungen","rewards.balance":"{n} ⭐ gespart","rewards.new":"Neue Belohnung","rewards.edit":"Belohnung bearbeiten","rewards.field.title":"Was gibt es?","rewards.field.title_example":"z. B. Kinoabend","rewards.field.emoji":"Bild","rewards.field.member":"Wer sammelt dafür?","rewards.field.cost":"Wie viele Sterne?","rewards.progress":"{have} von {cost} ⭐","rewards.still_needed":"Noch {n} ⭐","rewards.ready":"Geschafft!","rewards.redeem":"Einlösen","rewards.redeem_confirm":"„{title}“ für {name} einlösen? {cost} Sterne werden abgezogen.","rewards.redeemed_on":"Eingelöst am {date}","rewards.history":"Schon eingelöst","rewards.empty_title":"Noch keine Belohnungen","rewards.empty_text":"Legt fest, wofür gesammelt wird – zum Beispiel ein Kinoabend für 50 Sterne.","rewards.empty_child":"Frag deine Eltern nach einer Belohnung, für die du sammeln kannst.","rewards.save":"Belohnung speichern","rewards.delete":"Belohnung löschen","rewards.delete_confirm":"„{title}“ wirklich löschen?","rewards.fewer":"Weniger Sterne","rewards.more":"Mehr Sterne","rewards.error":"Das hat nicht geklappt. Die Anzeige zeigt wieder den gespeicherten Stand.","boxes.title":"Kita-Boxen","boxes.empty_title":"Noch kein Plan für die Kita-Boxen","boxes.empty_text":"Importiere euren Plan als Excel-Datei. Wochen, Boxen, Kinder und Wochentage werden erkannt.","boxes.import":"Excel-Plan importieren","boxes.reimport":"Neuen Plan importieren","boxes.plan_week":"{plan}, Woche {week} von {weeks}","boxes.this_week_is":"Diese Woche ist","boxes.week_n":"Woche {n}","boxes.for_day":"Für {day}","boxes.today":"heute","boxes.tomorrow":"morgen","boxes.new":"neu","boxes.all_kids":"Alle Kinder","boxes.nothing":"Für diesen Tag steht nichts im Plan.","boxes.no_plan_season":"Für diesen Monat gibt es keinen Plan.","boxes.holiday":"{name}: gesetzlicher Feiertag","boxes.edit_for":"Für {name} ändern","boxes.edit_title":"{box} für {name}, {day}","boxes.edit_help":"Eine Sache pro Zeile. Ein ★ markiert etwas Neues.","boxes.save":"Speichern","boxes.rules":"Packregeln und Tipps","boxes.shop_next_week":"Für nächste Woche einkaufen","boxes.error":"Das hat nicht geklappt. Die Ansicht zeigt wieder den gespeicherten Stand.","boxes.import.title":"Excel-Plan importieren","boxes.import.file":"Datei auswählen (.xlsx)","boxes.import.reading":"Wird gelesen …","boxes.import.error_file":"Diese Datei konnte nicht gelesen werden. Speichere sie in Excel oder Numbers als .xlsx und versuche es noch einmal.","boxes.import.error_layout":"In dieser Datei wurde kein Plan gefunden. Erwartet wird pro Blatt eine Zeile „Woche 1“, darunter eine Zeile mit Box, Kind und den Wochentagen.","boxes.import.found":"Gefunden","boxes.import.plan_line":"{season}, {weeks}-Wochen-Rhythmus","boxes.import.season":"{from} bis {to}","boxes.import.all_year":"ganzjährig","boxes.import.kids":"Wer ist wer?","boxes.import.skip":"Nicht übernehmen","boxes.import.with_notes":"Packregeln und Tipps übernehmen","boxes.import.replace":"Der bisherige Plan wird ersetzt.","boxes.import.submit":"Importieren","chores.not_enough":"Noch nicht genug Sterne.","chores.saved":"„{title}“ ist gespeichert.","meals.view.boxes":"Kita-Boxen","home.chores":"Aufgaben","home.chores_more":"Alle {n} Aufgaben ansehen","home.to_chores":"Zu den Aufgaben","home.no_chores":"Heute stehen keine Aufgaben an.","home.boxes":"Kita-Boxen","home.boxes_for":"für {day}","home.to_boxes":"Zu den Kita-Boxen","boxes.shop_added":"Die Zutaten für nächste Woche stehen zur Auswahl.","boxes.shop_nothing":"Für nächste Woche steht nichts im Plan.","boxes.import.no_profile":"Lege die Kinder vorher als Profile an, damit die Boxen ihnen zugeordnet werden.","shopping.sync.title":"Mit Bring! abgleichen","shopping.sync.help":"Die Einkaufsliste bleibt mit einer anderen Liste in Home Assistant gleich – Neues, Abgehaktes und Gelöschtes in beide Richtungen. Mengen stehen dort als Beschreibung (bei Bring! unter dem Artikel).","shopping.sync.off":"Kein Abgleich","shopping.sync.none":"Es gibt noch keine passende Liste. Richte zuerst Bring! in Home Assistant ein (Einstellungen → Geräte & Dienste).","shopping.sync.note":"Was in der Bring!-App dazukommt, erscheint hier nach spätestens zwei Minuten. Beim ersten Abgleich werden gleiche Artikel zusammengelegt.","shopping.sync.save":"Speichern","shopping.sync.busy":"Wird abgeglichen …","shopping.sync.failed":"Der Abgleich hat gerade nicht geklappt: {error}","shopping.sync.active":"Abgleich mit {name}","plan.kita":"Kita","plan.kita_closed":"Kita zu","plan.kita_closed_plan":"Kita zu – Mittag planen","plan.kita_setup":"Mittags in der Kita? Einstellen","plan.kita_days":"Mittags in der Kita: {days}","plan.kita_change":"Ändern","lunch.title":"Mittagessen in der Kita","lunch.help":"An diesen Tagen essen die Kinder mittags in der Kita – das Mittagessen muss nicht geplant werden. An Feiertagen und Schließtagen wird es wieder zum normalen Feld.","lunch.weekdays":"Kita-Tage","lunch.words":"Schließtage im Kalender erkennen an","lunch.words_help":"Termine, deren Titel das enthält – mehrere mit Komma. Feiertage zählen immer, Schulferien nicht.","lunch.save":"Speichern","lunch.off":"Ausschalten – jedes Mittag planen","boxes.closed":"Die Kita ist zu ({name}) – keine Boxen nötig.","home.kita_closed":"Kita zu: {name}","birthdays.title":"Geburtstage","birthdays.add":"Geburtstag eintragen","birthdays.edit":"Geburtstag ändern","birthdays.name":"Name","birthdays.date":"Geburtstag","birthdays.year_unknown":"Geburtsjahr unbekannt","birthdays.member":"Gehört zu einem Profil","birthdays.member_none":"Nein","birthdays.member_help":"Dann zeigt der Kalender den Geburtstag bei dieser Person.","birthdays.save":"Speichern","birthdays.delete":"Geburtstag löschen","birthdays.delete_confirm":"Den Geburtstag von {name} wirklich löschen?","birthdays.empty":"Noch keine Geburtstage. Sie erscheinen jedes Jahr im Kalender und kurz vorher auf der Startseite.","birthdays.age":"wird {age}","birthdays.today":"heute","birthdays.tomorrow":"morgen","birthdays.in_days":"in {n} Tagen","birthdays.turns":"{name} wird {age}","birthdays.has_birthday":"{name} hat Geburtstag","home.birthdays":"Geburtstage","birthdays.nickname":"Spitzname","birthdays.nickname_example":"z. B. Oma Gisi","birthdays.nickname_help":"Steht dann statt des Namens im Kalender und auf der Startseite.","chores.move_title":"„{title}“ an {name}","chores.move_once":"Nur am {day}","chores.move_once_today":"Nur heute","chores.move_once_tomorrow":"Nur morgen","chores.move_always":"Ab jetzt immer","chores.moved_once":"„{title}“ macht diesmal {name}.","chores.moved_always":"„{title}“ macht ab jetzt {name}.","chores.board.drag_hint":"Tipp: Aufgaben lassen sich zu jemand anderem ziehen.","reminders.title":"Erinnerungen","reminders.title_for":"Erinnerungen von {name}","reminders.none":"Keine offenen Erinnerungen.","reminders.more":"und {n} weitere","reminders.overdue":"überfällig","reminders.today":"heute","reminders.tomorrow":"morgen","reminders.complete":"„{title}“ erledigt","reminders.settings":"Erinnerungen wählen","reminders.settings_help":"Erinnerungen vom iPhone (über iCloud in Home Assistant) und andere To-do-Listen erscheinen auf der Startseite – bei der Person, der die Liste gehört, oder bei allen. Abhaken hakt sie auch auf dem iPhone ab.","reminders.no_lists":"Es gibt keine To-do-Listen in Home Assistant. iOS-Erinnerungen kommen über die CalDAV-Integration mit dem iCloud-Konto.","reminders.hidden":"Nicht zeigen","reminders.everyone":"Für alle","reminders.save":"Speichern","reminders.setup":"Listen wählen","reminders.setup_text":"Erinnerungen vom iPhone hier zeigen – für jede Person ihre eigenen.","chores.lists.title":"Aufgaben in Erinnerungen","chores.lists.help":"Die Aufgaben einer Person für die nächsten 7 Tage landen in ihrer Liste – z. B. ihren iOS-Erinnerungen (über iCloud in Home Assistant), jeweils fällig an ihrem Tag. Abhaken dort hakt sie hier ab, mit Sternen, und umgekehrt. Andere Einträge der Liste bleiben unberührt.","chores.lists.none":"Keine","chores.lists.save":"Speichern","chores.lists.busy":"Wird übertragen …","chores.lists.failed":"Das Übertragen hat gerade nicht geklappt: {error}","settings.title":"Einstellungen","settings.intro":"Hier legst du fest, welche Kalender und Listen zu wem gehören – für jede Person und für die ganze Familie.","settings.linked":"Erwachsen · mit Home-Assistant-Konto","settings.calendars":"Kalender","settings.reminders":"Erinnerungen auf der Startseite","settings.chores":"Aufgaben in diese Liste","settings.chores_help":"Die Aufgaben der nächsten 7 Tage landen in dieser Liste, z. B. in den iOS-Erinnerungen. Abhaken dort hakt sie hier ab.","settings.birthday":"Geburtstag","settings.assign":"Zuordnen","settings.family":"Familie","settings.family_hint":"Für alle","settings.shared_calendars":"Gemeinsame Kalender","settings.holidays":"Feiertage und Ferien","settings.family_reminders":"Erinnerungen für alle","settings.shopping":"Einkaufsliste abgleichen","settings.kita":"Mittagessen in der Kita","settings.change":"Ändern","settings.off":"Aus","settings.adults_only":"Die Einstellungen können nur Erwachsene ändern.","settings.proposals_hint":"{n} Kalender und Listen lassen sich anhand ihrer Namen zuordnen.","settings.proposals_open":"Vorschläge ansehen","settings.proposals_title":"Vorschläge zum Zuordnen","settings.proposals_help":"Heißt ein Kalender oder eine Liste wie eine Person, gehört sie ihr; „Familie“ gehört allen. Sonst entscheidet das iCloud-Konto. Nimm weg, was nicht passt.","settings.proposals_apply":"{n} übernehmen","settings.unused":"Nicht zugeordnet","settings.unused_help":"Diese Kalender und Listen zeigt der Familienplaner nirgends. Über „Zuordnen“ bei einer Person oder der Familie fügst du sie hinzu.","settings.now_family":"jetzt bei der Familie","settings.now_holidays":"jetzt bei Feiertage und Ferien","settings.now_with":"jetzt bei {name}","settings.sheet_family":"Für die ganze Familie","settings.sheet_member":"Für {name}","settings.sheet_family_help":"Gemeinsame Kalender zeigen sich bei allen, Feiertage und Ferien lassen sich im Kalender ausblenden. Erinnerungen für alle stehen auf jeder Startseite.","settings.sheet_member_help":"Was du hier ankreuzt, gehört dieser Person. Ist es gerade woanders zugeordnet, wandert es hierher.","settings.save":"Speichern","settings.saving":"Wird gespeichert …"},A7={"tab.today":"Today","tab.calendar":"Calendar","tab.meals":"Meals","tab.shopping":"Shopping","tab.chores":"Chores","profile.name":"Name","profile.avatar":"Animal","profile.color":"Colour","profile.role":"Role","role.child":"Child","role.adult":"Adult","switcher.title":"Who are you?","switcher.you":"You","family.title":"Family","family.members":"Members","family.add_profile":"Add profile","family.new_profile":"New profile","family.edit_profile":"Edit profile","family.save":"Save","family.create":"Add","family.delete":"Delete profile","family.delete_confirm":"Really delete {name}?","family.switch_profile":"Switch profile","shopping.title":"Shopping","shopping.open_count":"{n} to get","shopping.input":"What do we need?","shopping.add":"Add","shopping.frequent":"Often bought","shopping.matching":"Suggestions","shopping.empty_title":"The list is empty","shopping.empty_text":"Type what you need above or tap a suggestion.","shopping.check":"Tick off {name}","shopping.uncheck":"Put {name} back on the list","shopping.in_trolley":"In the trolley","shopping.clear_checked":"Remove from list","shopping.share":"Share list","shopping.copied":"List copied","shopping.edit":"Edit item","shopping.name":"Item","shopping.quantity":"Amount","shopping.quantity_example":"e.g. 2 l or 500 g","shopping.category":"Where in the shop?","shopping.save":"Save","shopping.delete":"Delete item","shopping.forget":"Stop suggesting this","shopping.chips.edit":"Edit suggestions","shopping.chips.done":"Done","shopping.chips.remove":"Stop suggesting “{name}”","shopping.input_help":"With amount: “2 l milk” or “milk 2 l” – several with commas: “butter, cheese, salami”","shopping.error":"The change wasn’t saved. The list shows the saved state again.","shopping.added_by":"by {name}","category.produce":"Fruit & veg","category.bakery":"Bread & bakery","category.dairy":"Dairy & eggs","category.meat_fish":"Meat & fish","category.pantry":"Pantry","category.frozen":"Frozen","category.sweets":"Sweets & snacks","category.drinks":"Drinks","category.toiletries":"Toiletries","category.household":"Household","category.other":"Other","common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.ok":"OK","role.adult_linked":"Adult, signed in as {user}","role.adult_account":"Adult, with own user","family.user":"Home Assistant user","family.user_none":"No user","family.user_help":"With a linked user the family planner opens straight with this profile, and the profile may manage the family. Children and the wall tablet don’t need one.","family.name":"Family name","family.rename":"Rename family","family.manage_hint":"Adults with their own Home Assistant user can add and change profiles.","family.error":"That didn’t work: {message}","onboarding.title":"Welcome to the family planner","onboarding.text":"First create your own profile. Then add the others, children without their own user too.","onboarding.create":"Create my profile","onboarding.wait_title":"No adult set up yet","onboarding.wait_text":"An adult has to open the family planner once with their own user and create their profile.","switcher.pick":"Who is using this device right now?","common.error":"No connection to the family planner: {message}","common.retry":"Reload","tab.family":"Family","nav.label":"Sections","nav.menu":"Menu","shopping.assist_hint":"Also by voice: “Add milk to the shopping list”","calendar.title":"Calendar","calendar.new":"New event","calendar.edit":"Edit event","calendar.view.list":"List","calendar.view.week":"Week","calendar.view.month":"Month","calendar.all_day":"All day","calendar.from":"from {time}","calendar.until":"until {time}","calendar.today":"Today","calendar.tomorrow":"Tomorrow","calendar.now":"Now","calendar.empty_day":"No events.","calendar.empty_list":"Nothing coming up.","calendar.more":"Show 30 more days","calendar.prev":"Back","calendar.next":"Next","calendar.back_today":"Back to today","calendar.week_of":"Week from {date}","calendar.whole_family":"Whole family","calendar.field.title":"What?","calendar.field.title_example":"e.g. football practice","calendar.field.all_day":"All day","calendar.field.date":"Date","calendar.field.start_date":"First day","calendar.field.end_date":"Last day","calendar.field.from_time":"From","calendar.field.to_time":"To","calendar.field.repeat":"Repeat","calendar.repeat.none":"Never","calendar.repeat.daily":"Daily","calendar.repeat.weekly":"Weekly","calendar.repeat.monthly":"Monthly","calendar.repeat.yearly":"Yearly","calendar.field.until":"Repeat until (optional)","calendar.field.who":"Who’s involved?","calendar.field.who_help":"Nobody selected means: the whole family.","calendar.field.location":"Place (optional)","calendar.field.notes":"Note (optional)","calendar.save":"Save event","calendar.delete":"Delete event","calendar.delete_confirm":"Really delete “{title}”?","calendar.error_end":"The end is before the start.","calendar.error":"The change wasn’t saved. The calendar shows the saved state again.","calendar.only_own":"Only {name}’s events (without family events)","calendar.filters":"Filters","calendar.filters_active":"Filters (active)","calendar.only_own_hint":"Choose a person above to show only their events.","calendar.show_holidays":"Show public and school holidays","calendar.filter_all":"Everyone","calendar.calendars":"Choose calendars","calendar.calendars_text":"Which Home Assistant calendars the family planner shows, and whose they are. New events go to the family planner’s own calendar.","calendar.calendars_none":"No calendars in Home Assistant yet. Add iCloud, Google or other calendars under Settings → Devices & services.","calendar.calendar_person":"Belongs to","calendar.calendar_family":"Whole family","calendar.calendar_holidays":"Show as holidays","calendar.own":"Family planner","calendar.save_calendars":"Apply","calendar.setup_hint":"Also show your Home Assistant calendars here, for example iCloud or public holidays.","calendar.setup":"Choose calendars","calendar.failed":"Couldn’t read: {names}","calendar.loading":"Loading events …","calendar.read_only":"From the calendar “{name}”. Change it in the app this calendar belongs to.","calendar.details":"Event","calendar.scope":"Which events?","calendar.scope.one":"Only this one","calendar.scope.future":"This and all following","calendar.scope.all":"All","calendar.delete_confirm_scope":"Delete “{title}” ({scope})?","calendar.repeats":"Repeats","greeting.morning":"Good morning, {name}","greeting.day":"Hi, {name}","greeting.evening":"Good evening, {name}","greeting.anonymous":"Hello!","home.today":"Today","home.nothing_today":"Nothing planned yet today.","home.shopping":"Shopping list","home.list_empty":"Nothing to get.","home.to_list":"Go to list","home.weather_range":"Today {min}° to {max}°","home.events_count":"{n} events","home.to_calendar":"Go to calendar","home.tomorrow":"Tomorrow","home.nothing_tomorrow":"Nothing planned yet for tomorrow.","meals.title":"Meals","meals.view.plan":"Week plan","meals.view.recipes":"Recipes","plan.week_of":"Week from {date}","plan.prev_week":"Previous week","plan.next_week":"Next week","plan.this_week":"This week","plan.today":"Today","plan.slot.lunch":"Lunch","plan.slot.dinner":"Dinner","plan.plan_slot":"Plan {slot}","plan.sheet_title":"{day}, {slot}","plan.pick_recipe":"Pick a recipe","plan.search":"Search recipes","plan.free_text":"Or without a recipe","plan.free_text_example":"e.g. leftovers or pizza","plan.servings":"Servings","plan.save":"Add to plan","plan.remove":"Remove from plan","plan.show_recipe":"Show recipe","plan.no_recipes":"No recipes yet – just write down what you’re having.","plan.week_to_shopping":"Add this week’s ingredients to the list","recipes.search":"Search recipes","recipes.new":"New recipe","recipes.empty_title":"No recipes yet","recipes.empty_text":"Add your first favourite recipe.","recipes.none_found":"No recipe matches “{query}”.","recipes.minutes":"{n} min","recipes.servings_count":"{n} servings","recipes.ingredients":"Ingredients","recipes.steps":"Method","recipes.source":"Open original recipe","recipes.fewer":"Fewer servings","recipes.more":"More servings","recipes.to_shopping":"Add to shopping list","recipes.edit":"Edit","recipes.edit_title":"Edit recipe","recipes.delete":"Delete recipe","recipes.delete_confirm":"Really delete “{title}”? The meal plan keeps only its name.","recipes.field.title":"Name","recipes.field.emoji":"Picture","recipes.field.servings":"Servings","recipes.field.minutes":"Time in minutes","recipes.field.ingredients":"Ingredients","recipes.field.ingredients_help":"One ingredient per line, e.g. “200 g flour” or “1 pinch salt”.","recipes.field.steps":"Method","recipes.field.steps_help":"One step per line.","recipes.field.source":"Link to the original (optional)","recipes.save":"Save recipe","recipes.error":"The recipe wasn’t saved. Please try again.","to_shopping.title":"Add to shopping list","to_shopping.text":"Untick what you already have at home.","to_shopping.already":"already on the list","to_shopping.submit":"Add {n} ingredients","to_shopping.nothing":"No meals with a recipe are planned for the rest of this week.","to_shopping.done":"{n} ingredients are now on the shopping list.","recipes.import.label":"Import a recipe from the web","recipes.import.placeholder":"Paste a link","recipes.import.submit":"Import","recipes.import.busy":"Reading …","recipes.import.done":"Imported. Check the ingredients, then save.","recipes.import.error.no_recipe":"This page has no recipe we can read.","recipes.import.error.bad_url":"This link doesn’t work. Copy the address of the recipe page.","recipes.import.error.fetch_failed":"The page couldn’t be reached. Please try again later.","recipes.favorite_add":"Mark as favourite","recipes.favorite_remove":"Remove from favourites","recipes.filter.all":"All","recipes.filter.favorites":"Favourites","recipes.no_favorites":"No favourites yet. Tap the heart in a recipe.","plan.last_planned":"Last on {date}","plan.never_planned":"Never planned","plan.missing":"{n} not on the list","plan.all_on_list":"All on the list","plan.add_missing":"Add missing ingredients","plan.copy_last_week":"Copy last week","plan.copied":"Copied {n} meals from last week.","plan.copy_nothing":"Nothing from last week fits into free days from today on.","recipes.import.error.not_public":"This link doesn’t lead to a public page on the internet.","recipes.import.error.too_large":"This page is too large to read.","home.meals":"Meals today","home.no_meals":"No meals planned yet today.","home.to_meals":"Go to meal plan","chores.title":"Chores","chores.new":"New chore","chores.view.today":"Today","chores.view.week":"Week","chores.view.all":"All","chores.filter_all":"All","chores.filter_label":"Chores of","chores.stars":"{n} ⭐","chores.stars_label":"{name}: {n} stars this week","chores.anyone":"Whoever has time","chores.check":"Tick off {title}","chores.uncheck":"Mark {title} as not done","chores.done_by":"Done by {name}","chores.overdue":"Open since {date}","chores.today":"Today","chores.tomorrow":"Tomorrow","chores.empty_today_title":"Nothing left to do","chores.empty_today_text":"Everything’s done for today.","chores.empty_title":"No chores yet","chores.empty_text":"Decide who does what around the house – once or regularly.","chores.empty_day":"Nothing to do.","chores.edit":"Edit chore","chores.field.title":"What needs doing?","chores.field.title_example":"e.g. take out the bins","chores.field.emoji":"Picture","chores.field.who":"Who?","chores.who.one":"One person","chores.who.rotation":"Take turns","chores.who.anyone":"Whoever has time","chores.rotation_help":"Tap people in the order they take their turn.","chores.field.repeat":"How often?","chores.repeat.none":"Once","chores.repeat.daily":"Daily","chores.repeat.weekly":"Weekly","chores.repeat.monthly":"Monthly","chores.field.weekdays":"On which days?","chores.field.date_once":"When?","chores.field.date_start":"Starting when?","chores.field.time":"When in the day?","chores.time.any":"Any time","chores.time.morning":"Morning","chores.time.midday":"Midday","chores.time.evening":"Evening","chores.board.anyone":"For everyone","chores.board.prev_day":"Previous day","chores.board.next_day":"Next day","chores.board.back_today":"Back to today","chores.board.new_for":"New chore for {name}","chores.board.empty":"Day off.","chores.field.stars":"Stars as a reward","chores.fewer_stars":"Fewer stars","chores.more_stars":"More stars","chores.save":"Save chore","chores.delete":"Delete chore","chores.delete_confirm":"Really delete “{title}”? Stars already earned stay.","chores.error":"The change wasn’t saved. The list shows the saved state again.","chores.repeat.desc.daily":"Every day","chores.repeat.desc.workdays":"Monday to Friday","chores.repeat.desc.weekly":"Every {days}","chores.repeat.desc.monthly":"Monthly on the {day}th","chores.repeat.desc.once":"Once on {date}","chores.view.rewards":"Rewards","rewards.balance":"{n} ⭐ saved","rewards.new":"New reward","rewards.edit":"Edit reward","rewards.field.title":"What’s the reward?","rewards.field.title_example":"e.g. movie night","rewards.field.emoji":"Picture","rewards.field.member":"Who is saving up?","rewards.field.cost":"How many stars?","rewards.progress":"{have} of {cost} ⭐","rewards.still_needed":"{n} ⭐ to go","rewards.ready":"Made it!","rewards.redeem":"Redeem","rewards.redeem_confirm":"Redeem “{title}” for {name}? {cost} stars will be deducted.","rewards.redeemed_on":"Redeemed on {date}","rewards.history":"Already redeemed","rewards.empty_title":"No rewards yet","rewards.empty_text":"Decide what to save up for – a movie night for 50 stars, say.","rewards.empty_child":"Ask your parents for a reward to save up for.","rewards.save":"Save reward","rewards.delete":"Delete reward","rewards.delete_confirm":"Really delete “{title}”?","rewards.fewer":"Fewer stars","rewards.more":"More stars","rewards.error":"That didn’t work. The screen shows the saved state again.","boxes.title":"Lunchboxes","boxes.empty_title":"No lunchbox plan yet","boxes.empty_text":"Import your plan as an Excel file. Weeks, boxes, children and weekdays are recognised.","boxes.import":"Import Excel plan","boxes.reimport":"Import a new plan","boxes.plan_week":"{plan}, week {week} of {weeks}","boxes.this_week_is":"This week is","boxes.week_n":"Week {n}","boxes.for_day":"For {day}","boxes.today":"today","boxes.tomorrow":"tomorrow","boxes.new":"new","boxes.all_kids":"All children","boxes.nothing":"Nothing in the plan for this day.","boxes.no_plan_season":"There’s no plan for this month.","boxes.holiday":"{name}: public holiday","boxes.edit_for":"Change for {name}","boxes.edit_title":"{box} for {name}, {day}","boxes.edit_help":"One thing per line. A ★ marks something new.","boxes.save":"Save","boxes.rules":"Packing rules and tips","boxes.shop_next_week":"Shop for next week","boxes.error":"That didn’t work. The view shows the saved state again.","boxes.import.title":"Import Excel plan","boxes.import.file":"Choose file (.xlsx)","boxes.import.reading":"Reading …","boxes.import.error_file":"This file couldn’t be read. Save it as .xlsx in Excel or Numbers and try again.","boxes.import.error_layout":"No plan found in this file. Each sheet needs a row “Woche 1” followed by a row with box, child and the weekdays.","boxes.import.found":"Found","boxes.import.plan_line":"{season}, {weeks}-week rhythm","boxes.import.season":"{from} to {to}","boxes.import.all_year":"all year","boxes.import.kids":"Who is who?","boxes.import.skip":"Don’t import","boxes.import.with_notes":"Import packing rules and tips","boxes.import.replace":"This replaces the current plan.","boxes.import.submit":"Import","chores.not_enough":"Not enough stars yet.","chores.saved":"“{title}” is saved.","meals.view.boxes":"Lunchboxes","home.chores":"Chores","home.chores_more":"See all {n} chores","home.to_chores":"Go to chores","home.no_chores":"No chores today.","home.boxes":"Lunchboxes","home.boxes_for":"for {day}","home.to_boxes":"Go to lunchboxes","boxes.shop_added":"The things for next week are ready to pick.","boxes.shop_nothing":"Nothing is planned for next week.","boxes.import.no_profile":"Create profiles for the children first so the boxes can be assigned to them.","shopping.sync.title":"Sync with Bring!","shopping.sync.help":"The shopping list stays the same as another list in Home Assistant – new, ticked off and deleted items both ways. Amounts are kept as the description (in Bring!: below the item).","shopping.sync.off":"No sync","shopping.sync.none":"There is no suitable list yet. Set up Bring! in Home Assistant first (Settings → Devices & services).","shopping.sync.note":"Items added in the Bring! app show up here within two minutes. The first sync merges items with the same name.","shopping.sync.save":"Save","shopping.sync.busy":"Syncing …","shopping.sync.failed":"Syncing didn’t work just now: {error}","shopping.sync.active":"Synced with {name}","plan.kita":"Kita","plan.kita_closed":"Kita closed","plan.kita_closed_plan":"Kita closed – plan lunch","plan.kita_setup":"Lunch at the Kita? Set it up","plan.kita_days":"Lunch at the Kita: {days}","plan.kita_change":"Change","lunch.title":"Lunch at the Kita","lunch.help":"On these days the children have lunch at the Kita – no lunch to plan. On public holidays and closure days it becomes a normal slot again.","lunch.weekdays":"Kita days","lunch.words":"Recognise closure days in the calendar by","lunch.words_help":"Events whose title contains this – several separated by commas. Public holidays always count, school holidays don’t.","lunch.save":"Save","lunch.off":"Turn off – plan every lunch","boxes.closed":"The Kita is closed ({name}) – no boxes needed.","home.kita_closed":"Kita closed: {name}","birthdays.title":"Birthdays","birthdays.add":"Add birthday","birthdays.edit":"Edit birthday","birthdays.name":"Name","birthdays.date":"Birthday","birthdays.year_unknown":"Year of birth unknown","birthdays.member":"Belongs to a profile","birthdays.member_none":"No","birthdays.member_help":"The calendar then shows the birthday with this person.","birthdays.save":"Save","birthdays.delete":"Delete birthday","birthdays.delete_confirm":"Really delete {name}’s birthday?","birthdays.empty":"No birthdays yet. They appear in the calendar every year and on the start page shortly before.","birthdays.age":"turns {age}","birthdays.today":"today","birthdays.tomorrow":"tomorrow","birthdays.in_days":"in {n} days","birthdays.turns":"{name} turns {age}","birthdays.has_birthday":"{name}’s birthday","home.birthdays":"Birthdays","birthdays.nickname":"Nickname","birthdays.nickname_example":"e.g. Granny Gisi","birthdays.nickname_help":"Shown instead of the name in the calendar and on the start page.","chores.move_title":"“{title}” to {name}","chores.move_once":"Only on {day}","chores.move_once_today":"Only today","chores.move_once_tomorrow":"Only tomorrow","chores.move_always":"From now on","chores.moved_once":"{name} does “{title}” this time.","chores.moved_always":"{name} does “{title}” from now on.","chores.board.drag_hint":"Tip: drag chores to someone else.","reminders.title":"Reminders","reminders.title_for":"{name}’s reminders","reminders.none":"No open reminders.","reminders.more":"and {n} more","reminders.overdue":"overdue","reminders.today":"today","reminders.tomorrow":"tomorrow","reminders.complete":"“{title}” done","reminders.settings":"Choose reminders","reminders.settings_help":"iPhone reminders (via iCloud in Home Assistant) and other to-do lists show on the start page – with the person the list belongs to, or for everyone. Ticking off also ticks them off on the iPhone.","reminders.no_lists":"There are no to-do lists in Home Assistant. iOS reminders come through the CalDAV integration with the iCloud account.","reminders.hidden":"Don’t show","reminders.everyone":"Everyone","reminders.save":"Save","reminders.setup":"Choose lists","reminders.setup_text":"Show iPhone reminders here – everyone sees their own.","chores.lists.title":"Chores in reminders","chores.lists.help":"A person’s chores for the next 7 days go into their list – e.g. their iOS reminders (via iCloud in Home Assistant), each due on its day. Ticking one off there ticks it off here, stars included, and the other way round. Other items of the list are left alone.","chores.lists.none":"None","chores.lists.save":"Save","chores.lists.busy":"Sending …","chores.lists.failed":"Sending didn’t work just now: {error}","settings.title":"Settings","settings.intro":"Choose which calendars and lists belong to whom – for each person and for the whole family.","settings.linked":"Adult · with Home Assistant account","settings.calendars":"Calendars","settings.reminders":"Reminders on the start page","settings.chores":"Chores into this list","settings.chores_help":"The chores of the next 7 days go into this list, e.g. iOS Reminders. Ticking them off there ticks them off here.","settings.birthday":"Birthday","settings.assign":"Assign","settings.family":"Family","settings.family_hint":"For everyone","settings.shared_calendars":"Shared calendars","settings.holidays":"Holidays and school holidays","settings.family_reminders":"Reminders for everyone","settings.shopping":"Sync the shopping list","settings.kita":"Lunch at daycare","settings.change":"Change","settings.off":"Off","settings.adults_only":"Only adults can change the settings.","settings.proposals_hint":"{n} calendars and lists can be assigned by their names.","settings.proposals_open":"See suggestions","settings.proposals_title":"Suggested assignments","settings.proposals_help":"A calendar or list named like a person belongs to them; “Family” belongs to everyone. Otherwise the iCloud account decides. Untick what doesn’t fit.","settings.proposals_apply":"Apply {n}","settings.unused":"Not assigned","settings.unused_help":"The family planner doesn’t show these calendars and lists anywhere. Add them with “Assign” on a person or the family.","settings.now_family":"now with the family","settings.now_holidays":"now with holidays","settings.now_with":"now with {name}","settings.sheet_family":"For the whole family","settings.sheet_member":"For {name}","settings.sheet_family_help":"Shared calendars show for everyone; holidays can be hidden in the calendar. Reminders for everyone appear on every start page.","settings.sheet_member_help":"What you tick here belongs to this person. If it is assigned elsewhere now, it moves here.","settings.save":"Save","settings.saving":"Saving …"};function I5(r){let V=r.startsWith("de")?E5:A7;return(C,H)=>{let e=V[C]??E5[C]??C;return H?e.replace(/\{(\w+)\}/g,(L,t)=>String(H[t]??"")):e}}var $6=Object.keys(E5);var J3="family_planner.active_member",p7=()=>{try{return localStorage.getItem(J3)}catch{return null}},m7=r=>{try{localStorage.setItem(J3,r)}catch{}},Y3=(r,V)=>r&&typeof r=="object"&&"message"in r&&typeof r.message=="string"&&r.message?r.message:V,X3=300*1e3,c7=12,Y2="birthday-",X1=(r,V)=>`${r.getTime()}|${V.getTime()}`,X2=class{constructor(){this.hosts=new Set;this.windows=new Map;this.calendarFetches=new Map;this.calendarGeneration=0;this.reminderSubs=new Map;this.reminderItems=new Map;this.knownChanged=!1;this.activeId=p7()}attach(V){this.hosts.add(V)}detach(V){this.hosts.delete(V)}notify(){for(let V of this.hosts)V.requestUpdate()}connect(V){this.hass=V,!this.unsubscribe&&(this.unsubscribe=V.connection.subscribeMessage(C=>this.handle(C),{type:"family_planner/subscribe"}),this.unsubscribe.catch(C=>{this.unsubscribe=void 0,this.fatal=Y3(C,"Der Familienplaner ist nicht erreichbar"),this.notify()}))}disconnect(){let V=this.unsubscribe;this.unsubscribe=void 0,V?.then(C=>C()).catch(()=>{});for(let C of this.reminderSubs.values())C.then(H=>H()).catch(()=>{});this.reminderSubs.clear()}handle(V){if(V.type==="snapshot"){let C=!this.data;this.data=V.data,this.session=V.session,this.fatal=void 0,C?this.prefetchStart():this.reloadCalendar(),this.syncReminders()}else V.type==="session"?this.session=V.session:this.data&&(V.collection==="family"?(this.data={...this.data,family:V.item},this.syncReminders()):this.data={...this.data,[V.collection]:this.apply(V.collection,V)},(V.collection==="events"||V.collection==="family"||V.collection==="birthdays")&&this.reloadCalendar());this.notify()}apply(V,C){let H=this.data[V],e=M=>"key"in M?M.key:M.id;if(C.op==="delete")return H.filter(M=>e(M)!==C.key);let L=H.findIndex(M=>e(M)===C.key);if(L===-1)return[...H,C.item];let t=[...H];return t[L]=C.item,t}async call(V,C={}){if(this.hass)try{return await this.hass.callWS({type:`family_planner/${V}`,...C})}catch(H){throw this.error=Y3(H,"Unbekannter Fehler"),this.notify(),H}}dismissError(){this.error=void 0,this.notify()}get members(){return this.data?.members??[]}member(V){return V?this.members.find(C=>C.id===V):void 0}get me(){return this.member(this.session?.member_id)}get active(){return this.member(this.activeId)??this.me}get needsProfile(){return this.members.length>0&&!this.active}setActive(V){this.activeId=V,m7(V),this.notify()}get canManage(){if(!this.session?.can_manage)return!1;let V=this.active;return!V||V.role==="adult"}get hasAdult(){return this.members.some(V=>V.role==="adult")}saveFamily(V){return this.call("family/save",{name:V})}async saveMember(V){let{id:C,...H}=V,e=await this.call("member/save",{...H,...C?{member_id:C}:{}});return e&&!this.activeId&&e.user_id===this.session?.user_id&&this.setActive(e.id),e}deleteMember(V){return this.call("member/delete",{member_id:V})}users(){return this.call("users")}get shopping(){return this.data?.shopping_items??[]}get suggestions(){return this.data?.shopping_suggestions??[]}addText(V){return this.call("shopping/add",{text:V,by:this.active?.id??null})}addEntries(V,C="replace"){return this.call("shopping/add",{entries:V,mode:C,by:this.active?.id??null})}updateItem(V,C){return this.call("shopping/update",{item_id:V,...C})}toggle(V){let C=!V.checked;return this.handle({type:"change",collection:"shopping_items",op:"upsert",key:V.id,item:{...V,checked:C,checked_at:C?new Date().toISOString():null,checked_by:C?this.active?.id??null:null}}),this.call("shopping/check",{item_id:V.id,checked:C,by:this.active?.id??null}).catch(()=>{this.handle({type:"change",collection:"shopping_items",op:"upsert",key:V.id,item:V})})}removeItem(V){return this.call("shopping/delete",{item_ids:[V]})}clearChecked(){return this.call("shopping/clear_checked")}forgetSuggestion(V){return this.call("shopping/forget_suggestion",{key:V})}calendarSources(){let V=this.hass?.states,C=L=>String(V?.[L]?.attributes.friendly_name??L),H=[],e=this.data?.own_calendar;e&&H.push({entityId:e,name:C(e),memberId:null,holiday:!1,own:!0});for(let L of this.data?.family.calendars??[])L.entity_id===e||V&&!V[L.entity_id]||H.push({entityId:L.entity_id,name:C(L.entity_id),memberId:L.member_id,holiday:L.holidays,own:!1});return H}event(V){return V?this.data?.events.find(C=>C.id===V):void 0}loadCalendar(V,C){let H=X1(V,C),e=this.calendar,t=this.windows.get(H)??[...this.windows.values()].filter(d=>d.from<=V&&d.to>=C&&d.loadedAt>0).sort((d,m)=>m.loadedAt-d.loadedAt)[0],M=!!t&&Date.now()-t.loadedAt<X3,a=[...this.calendarFetches.keys()].some(d=>{let[m,v]=d.split("|").map(Number);return m<=V.getTime()&&v>=C.getTime()}),A=!M&&!a,n=t?t.items.filter(d=>d.start<C&&d.end>V):e&&X1(e.from,e.to)===H?e.items:[];e&&X1(e.from,e.to)===H&&!A&&e.loadedAt===(t?.loadedAt??0)&&e.loading===!M||(this.calendar={from:V,to:C,items:n,loading:!M,failed:t?.failed??[],loadedAt:t?.loadedAt??0},A&&this.fetchWindow(V,C),this.notify())}prefetchCalendar(V,C){let H=X1(V,C),e=this.windows.get(H);this.calendarFetches.has(H)||e&&Date.now()-e.loadedAt<X3||this.fetchWindow(V,C)}fetchWindow(V,C){let H=this.hass;if(!H||!this.data)return;let e=X1(V,C),L=this.calendarGeneration,t=`start=${encodeURIComponent(V.toISOString())}&end=${encodeURIComponent(C.toISOString())}`,M=this.data.events,a=this.data.birthdays??[],A=d=>{let m=a.find(v=>`${Y2}${v.id}`===d)?.member_id;return m?[m]:[]},n=this.calendarSources(),s=Promise.all(n.map(async d=>{try{return(await H.callApi("GET",`calendars/${d.entityId}?${t}`)).map(v=>U3(d.entityId,v,{own:d.own&&!v.uid?.startsWith(Y2),birthday:d.own&&!!v.uid?.startsWith(Y2),holiday:d.holiday,memberIds:d.own?v.uid?.startsWith(Y2)?A(v.uid):M.find(g=>g.id===v.uid)?.member_ids??[]:d.memberId?[d.memberId]:[]}))}catch{return d.entityId}})).then(d=>{if(this.calendarFetches.delete(e),L!==this.calendarGeneration)return;let m={from:V,to:C,items:d.flatMap(g=>typeof g=="string"?[]:g),loading:!1,failed:d.filter(g=>typeof g=="string"),loadedAt:Date.now()};for(this.windows.delete(e),this.windows.set(e,m);this.windows.size>c7;)this.windows.delete(this.windows.keys().next().value);this.knownChanged=!0;let v=this.calendar;if(v&&v.from>=V&&v.to<=C){let g=X1(v.from,v.to)===e;this.calendar={...v,items:g?m.items:m.items.filter(y=>y.start<v.to&&y.end>v.from),loading:!1,failed:m.failed,loadedAt:m.loadedAt},this.notify()}else this.knownChanged&&this.notify();this.knownChanged=!1});this.calendarFetches.set(e,s)}reloadCalendar(){this.calendarGeneration++,this.calendarFetches.clear();for(let C of this.windows.values())C.loadedAt=0;let V=this.calendar;V&&(this.fetchWindow(V.from,V.to),this.calendar={...V,loading:!0},this.notify())}saveEvent(V,C){return this.call("event/save",{...V,...C?{event_id:C.id,scope:C.scope??"all"}:{},...C?.occurrence?{occurrence:C.occurrence}:{}})}deleteEvent(V,C,H){return this.call("event/delete",{event_id:V,scope:H,...C?{occurrence:C}:{}})}saveCalendars(V){return this.call("calendar/settings",{calendars:V})}get recipes(){return this.data?.recipes??[]}recipe(V){return V?this.recipes.find(C=>C.id===V):void 0}get plan(){return this.data?.meal_plan??[]}saveRecipe(V){let{id:C,...H}=V;return this.call("recipe/save",{...H,...C?{recipe_id:C}:{},by:this.active?.id??null})}deleteRecipe(V){return this.call("recipe/delete",{recipe_id:V})}setFavorite(V,C){return this.call("recipe/favorite",{recipe_id:V,favorite:C})}importRecipe(V){return this.hass?this.hass.callWS({type:"family_planner/recipe/import",url:V}):Promise.reject(new Error("offline"))}setPlanEntry(V,C,H){return this.call("plan/set",{date:V,slot:C,recipe_id:H.recipeId??null,title:H.title??null,servings:H.servings??null,by:this.active?.id??null})}removePlanEntry(V){return this.call("plan/remove",{entry_id:V})}async copyWeek(V,C){return(await this.call("plan/copy_week",{from_monday:V,to_monday:C,by:this.active?.id??null}))?.copied??0}get chores(){return this.data?.chores??[]}get completions(){return this.data?.completions??[]}get rewards(){return this.data?.rewards??[]}chore(V){return V?this.chores.find(C=>C.id===V):void 0}balance(V){return P3(V,this.data?.family.star_carry??{},this.completions,this.rewards)}saveChore(V){let{id:C,...H}=V;return this.call("chore/save",{...H,...C?{chore_id:C}:{},by:this.active?.id??null})}moveChore(V,C,H,e){return this.call("chore/move",{chore_id:V.id,due_date:C,member_id:H,always:e})}deleteChore(V){return this.call("chore/delete",{chore_id:V})}setDone(V,C,H,e){let L=`${V.id}|${C}`,t=this.completions.find(a=>a.key===L),M=this.active?.id??null;if(H){let a={key:L,chore_id:V.id,due_date:C,completed_by:e??M,completed_at:new Date().toISOString(),stars:V.stars};this.handle({type:"change",collection:"completions",op:"upsert",key:L,item:a})}else this.handle({type:"change",collection:"completions",op:"delete",key:L});return this.call("chore/done",{chore_id:V.id,due_date:C,done:H,by:M}).catch(()=>{this.handle(t?{type:"change",collection:"completions",op:"upsert",key:L,item:t}:{type:"change",collection:"completions",op:"delete",key:L})})}saveReward(V){let{id:C,...H}=V;return this.call("reward/save",{...H,...C?{reward_id:C}:{}})}deleteReward(V){return this.call("reward/delete",{reward_id:V})}redeemReward(V){return this.call("reward/redeem",{reward_id:V,by:this.active?.id??null})}get lunchboxPlans(){return this.data?.lunchbox_plans??[]}get lunchboxItems(){return this.data?.lunchbox_items??[]}importLunchboxes(V,C){return this.call("lunchbox/import",{plans:V,notes:C})}saveLunchboxCell(V,C){let{id:H,...e}=V;return this.call("lunchbox/cell",H?{item_id:H,items:C}:{...e,items:C})}setLunchboxCycle(V){return this.call("lunchbox/cycle",{cycle_start:V})}prefetchStart(){let V=P(new Date),C=T(new Date(V.getFullYear(),V.getMonth(),1)),H=h(C,42),e=h(V,31);this.prefetchCalendar(C,H>e?H:e)}syncTargets(){return this.call("shopping/sync_targets")}setShoppingSync(V){return this.call("shopping/sync",{entity_id:V})}get shoppingSyncName(){let V=this.data?.family.shopping_sync;return V?this.hass?.states?.[V]?.attributes?.friendly_name??V:null}knownEvents(V,C){let H=L=>!!L&&L.loadedAt>0&&L.from<=V&&L.to>=C,e=H(this.calendar)?this.calendar:[...this.windows.values()].find(H);return e?e.items.filter(L=>L.start<C&&L.end>V):(this.prefetchCalendar(T(V),h(T(V),Math.max(14,Math.ceil((C.getTime()-V.getTime())/864e5)+7))),[])}setLunchAway(V,C){return this.call("meals/lunch_away",{weekdays:V,closed_words:C})}get birthdays(){return this.data?.birthdays??[]}saveBirthday(V){let{id:C,...H}=V;return this.call("birthday/save",{...H,...C?{birthday_id:C}:{}})}deleteBirthday(V){return this.call("birthday/delete",{birthday_id:V})}get reminderLists(){return this.data?.family.reminder_lists??[]}syncReminders(){let V=this.hass;if(!V)return;let C=new Set(this.reminderLists.map(H=>H.entity_id));for(let[H,e]of this.reminderSubs)C.has(H)||(e.then(L=>L()).catch(()=>{}),this.reminderSubs.delete(H),this.reminderItems.delete(H));for(let H of C){if(this.reminderSubs.has(H))continue;let e=V.connection.subscribeMessage(L=>{this.reminderItems.set(H,L.items??[]),this.notify()},{type:"todo/item/subscribe",entity_id:H});e.catch(()=>this.reminderSubs.delete(H)),this.reminderSubs.set(H,e)}}remindersFor(V){let C=this.reminderLists.filter(L=>!L.member_id||!V||L.member_id===V),H=L=>L.due?new Date(L.due.length===10?`${L.due}T23:59:59`:L.due).getTime():1/0,e=new Set(this.chores.map(L=>`${L.emoji} ${L.title}`));return C.flatMap(L=>(this.reminderItems.get(L.entity_id)??[]).filter(t=>t.status==="needs_action"&&!e.has(t.summary)).map(t=>({entityId:L.entity_id,item:t,memberId:L.member_id}))).sort((L,t)=>H(L.item)-H(t.item)||L.item.summary.localeCompare(t.item.summary))}completeReminder(V,C){let H=this.reminderItems.get(V)??[];return this.reminderItems.set(V,H.filter(e=>e.uid!==C)),this.notify(),this.hass.callWS({type:"call_service",domain:"todo",service:"update_item",service_data:{item:C,status:"completed"},target:{entity_id:V}}).catch(e=>{throw this.reminderItems.set(V,H),this.notify(),e})}setChoreLists(V){return this.call("chores/lists",{lists:V})}setReminderLists(V){return this.call("reminders/lists",{lists:V})}};var C0=Z`
  :host {
    --bg: var(--primary-background-color, #f4f5f7);
    --surface: var(--card-background-color, #ffffff);
    --surface-2: var(--secondary-background-color, #e9ebef);
    --ink: var(--primary-text-color, #1e2228);
    --ink-soft: var(--secondary-text-color, #5d6470);
    --border: var(--divider-color, #e6e8ec);
    --border-strong: var(--disabled-text-color, #a9aeb6);
    --accent: var(--primary-color, #03a9f4);
    --accent-soft: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    --on-accent: var(--text-primary-color, #ffffff);
    --on-color: #1e2a28;
    --danger: var(--error-color, #d93f3f);
    --holiday: var(--error-color, #d93f3f);
    /* Cards get a hairline instead of depth, like the rest of Home Assistant */
    --shadow-sm: 0 0 0 1px var(--divider-color, #e6e8ec);
    --shadow-md: 0 0 0 1px var(--divider-color, #e6e8ec);
    --area-calendar: color-mix(in srgb, #4a90d9 16%, var(--card-background-color, #fff));
    --area-meals: color-mix(in srgb, #e8701e 16%, var(--card-background-color, #fff));
    --area-shopping: color-mix(in srgb, #2f9e6e 16%, var(--card-background-color, #fff));
    --area-chores: color-mix(in srgb, #8a6fd1 16%, var(--card-background-color, #fff));

    --font-display: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --font-text: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --fs-small: 0.8125rem;
    --fs-body: 1rem;
    --fs-large: 1.125rem;
    --fs-title: 1.375rem;
    --fs-hero: 1.75rem;

    --sp-1: 4px;
    --sp-2: 8px;
    --sp-3: 12px;
    --sp-4: 16px;
    --sp-5: 24px;
    --sp-6: 32px;
    --sp-7: 48px;

    --r-card: var(--ha-card-border-radius, 16px);
    --r-field: 12px;
    --r-pill: 999px;
    --stroke: 1px;
    --target: 48px;
    --tabbar-h: 68px;
  }
`;var J2=()=>({name:"",avatar:"🐰",color:"sky",role:"child",user_id:null}),H0=r=>({id:r.id,name:r.name,avatar:r.avatar,color:r.color,role:r.role,user_id:r.user_id});function C5(r,V,C,H){let e=t=>C({...V,...t}),L=H.users??[];return i`
    <div class="profile-preview"><fp-avatar .member=${V} size="xl"></fp-avatar></div>

    <label class="field">
      <span class="field__label">${r("profile.name")}</span>
      <input
        class="input"
        .value=${V.name}
        maxlength="40"
        autocomplete="given-name"
        @input=${t=>e({name:t.target.value})}
      />
    </label>

    <fieldset class="field">
      <legend class="field__label">${r("profile.avatar")}</legend>
      <div class="avatar-grid">
        ${f3.map(t=>i`<label class="avatar-option">
            <input type="radio" name="avatar" .checked=${V.avatar===t} @change=${()=>e({avatar:t})} aria-label=${t} />
            <span aria-hidden="true">${t}</span>
          </label>`)}
      </div>
    </fieldset>

    <fieldset class="field">
      <legend class="field__label">${r("profile.color")}</legend>
      <div class="color-row">
        ${D2.map(t=>i`<label class="color-option" style="--member:${t.hex}">
            <input type="radio" name="color" .checked=${V.color===t.id} @change=${()=>e({color:t.id})} aria-label=${t.id} />
            <span aria-hidden="true"></span>
          </label>`)}
      </div>
    </fieldset>

    ${H.manage?i`
          <label class="field">
            <span class="field__label">${r("family.user")}</span>
            <select
              class="input"
              @change=${t=>{let M=t.target.value||null;e({user_id:M,role:M?"adult":V.role})}}
            >
              <option value="" ?selected=${!V.user_id}>${r("family.user_none")}</option>
              ${L.map(t=>i`<option
                  value=${t.id}
                  ?selected=${V.user_id===t.id}
                  ?disabled=${H.takenUsers?.has(t.id)&&V.user_id!==t.id}
                >
                  ${t.name}
                </option>`)}
            </select>
            <span class="help-text">${r("family.user_help")}</span>
          </label>
          ${V.user_id?o:i`<fieldset class="field">
                <legend class="field__label">${r("profile.role")}</legend>
                <div class="segments">
                  ${["child","adult"].map(t=>i`<label class="segment">
                      <input type="radio" name="role" .checked=${V.role===t} @change=${()=>e({role:t})} />
                      <span>${r(`role.${t}`)}</span>
                    </label>`)}
                </div>
              </fieldset>`}
        `:o}
  `}var V0={today:k5,calendar:s2,meals:p2,shopping:V1,chores:n2},v7=900,q=class extends Q{constructor(){super(...arguments);this.narrow=!1;this.wide=!1;this.localTab="today";this.switcherOpen=!1;this.switcherKey=0;this.onboarding={...J2(),role:"adult"};this.store=new X2;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=v7);this.t=I5("de")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(C.has("hass")&&this.hass){let H=this.hass.locale?.language??this.hass.language??"de";(!C.get("hass")||C.get("hass")?.language!==this.hass.language)&&(this.t=I5(H)),this.store.connect(this.hass)}this.toggleAttribute("wide",this.wide)}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0],H=Object.entries(o2).find(([,e])=>e===C);return H?H[0]:"today"}go(C){this.localTab=C,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${o2[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}tabButtons(C){let H=this.tab;return b3.map(e=>{let L=H===e;return C==="tabs"?i`<button type="button" class="tabs__btn" aria-current=${L?"page":"false"} @click=${()=>this.go(e)}>
          ${c(V0[e])}<span>${this.t(`tab.${e}`)}</span>
        </button>`:i`<button type="button" class="tabbar__btn" aria-current=${L?"page":"false"} @click=${()=>this.go(e)}>
        <span class="tabbar__icon">${c(V0[e])}</span>
        <span>${this.t(`tab.${e}`)}</span>
      </button>`})}view(){let C=this.tab,H={store:this.store,t:this.t};return C==="today"?i`<fp-today-view .store=${H.store} .t=${H.t}></fp-today-view>`:C==="shopping"?i`<fp-shopping-view .store=${H.store} .t=${H.t}></fp-shopping-view>`:C==="meals"?i`<fp-meals-view .store=${H.store} .t=${H.t} ?wide=${this.wide}></fp-meals-view>`:C==="calendar"?i`<fp-calendar-view .store=${H.store} .t=${H.t} ?wide=${this.wide}></fp-calendar-view>`:C==="settings"?i`<fp-settings-view .store=${H.store} .t=${H.t}></fp-settings-view>`:C==="family"?i`<fp-family-view .store=${H.store} .t=${H.t} @switch-profile=${()=>this.switcherOpen=!0}></fp-family-view>`:i`<fp-chores-view .store=${H.store} .t=${H.t} ?wide=${this.wide}></fp-chores-view>`}switcher(){if(!this.switcherOpen&&!this.store.needsProfile)return o;let C=this.t,H=this.store,e=H.needsProfile;return e1(this.switcherKey,i`
      <fp-sheet
        .heading=${C("switcher.title")}
        .closeLabel=${C("common.close")}
        @closed=${()=>{this.switcherOpen=!1,this.switcherKey++}}
      >
        ${e?i`<p class="help-text">${C("switcher.pick")}</p>`:o}
        <div class="switcher-grid">
          ${H.members.map(L=>i`<button
              type="button"
              class="switcher-btn"
              aria-pressed=${H.active?.id===L.id?"true":"false"}
              @click=${()=>{H.setActive(L.id),this.renderRoot.querySelector("fp-sheet")?.close()}}
            >
              <fp-avatar .member=${L} size="l" ?active=${H.active?.id===L.id}></fp-avatar>
              <span class="switcher-btn__name">${L.name}</span>
              ${L.id===H.me?.id?i`<span class="switcher-btn__hint">${C("switcher.you")}</span>`:o}
            </button>`)}
        </div>
      </fp-sheet>
    `)}welcome(){let C=this.t;return i`<div class="welcome stack stack--wide">
      <header class="stack">
        <h1>${C("onboarding.title")}</h1>
        <p class="help-text">${C("onboarding.text")}</p>
      </header>
      <form
        class="stack"
        @submit=${async H=>{H.preventDefault(),this.onboarding.name.trim()&&await this.store.saveMember({...this.onboarding,name:this.onboarding.name.trim(),role:"adult"}).catch(()=>{})}}
      >
        ${C5(C,this.onboarding,H=>this.onboarding=H,{manage:!1})}
        ${this.store.error?i`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:o}
        <button class="btn btn--primary" ?disabled=${!this.onboarding.name.trim()}>${C("onboarding.create")}</button>
      </form>
    </div>`}render(){let C=this.t,H=this.store,e=i`<span class="menu"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button></span>`;if(H.fatal)return i`<div class="topbar">${e}</div>
        <div class="placeholder">
          <h2>${C("common.error",{message:H.fatal})}</h2>
          <button class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button>
        </div>`;if(!H.data)return i`<div class="topbar">${e}</div>
        <div class="loading" role="status"><span aria-hidden="true">🦊</span>${C("common.loading")}</div>`;if(!H.hasAdult)return i`<div class="topbar">${e}<h1 class="topbar__family">${H.data.family.name}</h1></div>
        ${this.welcome()}`;let L=H.active;return i`
      <div class="topbar">
        ${this.narrow?e:o}
        <h1 class="topbar__family">${H.data.family.name}</h1>
        ${this.wide?i`<nav class="tabs" aria-label=${C("nav.label")}>${this.tabButtons("tabs")}</nav>`:o}
        ${H.canManage?i`<button
              type="button"
              class="topbar__settings"
              @click=${()=>this.go("settings")}
              aria-label=${C("settings.title")}
              aria-current=${this.tab==="settings"?"page":"false"}
            >
              ${c(S5)}
            </button>`:o}
        <button
          type="button"
          class="topbar__me"
          @click=${()=>this.go("family")}
          aria-label=${`${C("tab.family")} – ${L?.name??""}`}
          aria-current=${this.tab==="family"?"page":"false"}
        >
          ${L?i`<fp-avatar .member=${L} size="s" ?active=${this.tab==="family"}></fp-avatar>`:o}
        </button>
      </div>
      <main
        class="content ${["calendar","today","meals","chores","settings"].includes(this.tab)?"content--wide":""}"
        @navigate=${t=>this.go(Object.keys(o2).find(M=>o2[M]===t.detail)??"today")}
      >
        ${this.view()}
      </main>
      ${this.wide?o:i`<nav class="tabbar" aria-label=${C("nav.label")}>${this.tabButtons("tabbar")}</nav>`}
      ${this.switcher()}
    `}};q.styles=[C0,k,Z`
      :host {
        display: block;
        min-height: 100%;
        background: var(--bg);
        color: var(--ink);
        font-family: var(--font-text);
      }
      /* Header like the other panels (and "Heizung"): card colour, hairline, title, section switch */
      .topbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: var(--sp-3) var(--sp-5);
        min-height: 56px;
        padding: var(--sp-2) var(--sp-5);
        background: var(--app-header-background-color, var(--surface));
        color: var(--app-header-text-color, var(--ink));
        border-bottom: 1px solid var(--border);
      }
      .menu:has(:not(:defined)) { display: none; }
      .menu { margin-left: calc(-1 * var(--sp-3)); }
      .topbar__family {
        flex: 1;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .topbar__settings {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: inherit;
        cursor: pointer;
      }
      .topbar__settings svg { width: 24px; height: 24px; }
      .topbar__settings[aria-current="page"] { background: var(--surface-2); color: var(--accent); }
      .topbar__settings:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
      .topbar__me {
        padding: 2px;
        border: 0;
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }

      /* Wide: section switch in the header */
      .tabs { display: flex; gap: var(--sp-1); padding: var(--sp-1); border-radius: 12px; background: var(--surface-2); }
      .tabs__btn {
        display: inline-flex;
        align-items: center;
        gap: var(--sp-2);
        min-height: 38px;
        padding: 0 var(--sp-4);
        border: 0;
        border-radius: 9px;
        background: none;
        color: var(--ink-soft);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .tabs__btn svg { width: 20px; height: 20px; }
      .tabs__btn[aria-current="page"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
      .tabs__btn[aria-current="page"] svg { color: var(--accent); }

      .content {
        width: 100%;
        max-width: 760px;
        margin: 0 auto;
        padding: var(--sp-2) var(--sp-4) var(--sp-7);
        min-height: calc(100vh - 56px - var(--tabbar-h));
        container: planner / inline-size;
      }
      .content--wide { max-width: 1400px; }

      /* Narrow: tab bar at the bottom, big targets for children */
      .tabbar {
        position: sticky;
        bottom: 0;
        z-index: 3;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        min-height: var(--tabbar-h);
        padding: var(--sp-1) var(--sp-2) env(safe-area-inset-bottom);
        border-top: 1px solid var(--border);
        background: var(--app-header-background-color, var(--surface));
      }
      .tabbar__btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        border: 0;
        background: none;
        color: var(--ink-soft);
        font: inherit;
        font-weight: 500;
        font-size: var(--fs-small);
        cursor: pointer;
      }
      .tabbar__icon {
        display: grid;
        place-items: center;
        width: 56px;
        height: 32px;
        border-radius: var(--r-pill);
      }
      .tabbar__icon svg { width: 24px; height: 24px; }
      .tabbar__btn[aria-current="page"] { color: var(--ink); font-weight: 600; }
      .tabbar__btn[aria-current="page"] svg { color: var(--accent); }
      .tabbar__btn[aria-current="page"] .tabbar__icon { background: var(--accent-soft); }

      .loading {
        display: grid;
        place-content: center;
        justify-items: center;
        gap: var(--sp-3);
        min-height: 70vh;
        color: var(--ink-soft);
        font-family: var(--font-display);
        font-weight: 500;
      }
      .loading span { font-size: 56px; animation: bob 1.2s ease-in-out infinite; }
      .welcome { max-width: 560px; margin: 0 auto; padding: var(--sp-5) var(--sp-4) var(--sp-7); }
      .welcome h1 { font-size: var(--fs-hero); }
    `],l([f({attribute:!1})],q.prototype,"hass",2),l([f({type:Boolean})],q.prototype,"narrow",2),l([f({attribute:!1})],q.prototype,"route",2),l([f({attribute:!1})],q.prototype,"panel",2),l([p()],q.prototype,"wide",2),l([p()],q.prototype,"localTab",2),l([p()],q.prototype,"switcherOpen",2),l([p()],q.prototype,"switcherKey",2),l([p()],q.prototype,"onboarding",2);var s1=class extends w{constructor(){super(...arguments);this.busy=!1;this.renaming=!1;this.familyName=""}roleLabel(C){if(C.role==="child")return this.t("role.child");let H=this.users?.find(e=>e.id===C.user_id);return C.user_id?H&&H.name!==C.name?this.t("role.adult_linked",{user:H.name}):this.t("role.adult_account"):this.t("role.adult")}updated(){this.store.canManage&&this.users===void 0&&(this.users=[],this.store.users().then(C=>this.users=C??[],()=>{}))}canEdit(C){return this.store.canManage||C.id===this.store.me?.id}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!!this.draft?.name.trim()){this.busy=!0;try{await this.store.saveMember({...this.draft,name:this.draft.name.trim()}),this.closeSheet()}catch{}finally{this.busy=!1}}}async deleteProfile(){let C=this.draft;if(!(!C?.id||!confirm(this.t("family.delete_confirm",{name:C.name}))))try{await this.store.deleteMember(C.id),this.closeSheet()}catch{}}async rename(C){if(C.preventDefault(),!!this.familyName.trim())try{await this.store.saveFamily(this.familyName.trim()),this.closeSheet()}catch{}}profileSheet(){let C=this.draft;if(!C)return o;let H=this.t,e=!C.id,L=this.store.canManage,t=new Set(this.store.members.map(M=>M.user_id).filter(M=>!!M));return i`
      <fp-sheet
        .heading=${H(e?"family.new_profile":"family.edit_profile")}
        .closeLabel=${H("common.close")}
        @closed=${()=>this.draft=void 0}
      >
        <form class="stack" @submit=${this.save}>
          ${C5(H,C,M=>this.draft=M,{users:this.users,takenUsers:t,manage:L})}
          ${this.store.error?i`<p class="error-text" role="alert">${H("family.error",{message:this.store.error})}</p>`:o}
          <button class="btn btn--primary" ?disabled=${!C.name.trim()||this.busy}>
            ${H(e?"family.create":"family.save")}
          </button>
          ${!e&&L&&C.id!==this.store.me?.id?i`<button type="button" class="btn btn--danger" @click=${this.deleteProfile}>${c(z)} ${H("family.delete")}</button>`:o}
        </form>
      </fp-sheet>
    `}renameSheet(){if(!this.renaming)return o;let C=this.t;return i`
      <fp-sheet .heading=${C("family.rename")} .closeLabel=${C("common.close")} @closed=${()=>this.renaming=!1}>
        <form class="stack" @submit=${this.rename}>
          <label class="field">
            <span class="field__label">${C("family.name")}</span>
            <input class="input" .value=${this.familyName} maxlength="40" @input=${H=>this.familyName=H.target.value} />
          </label>
          <button class="btn btn--primary" ?disabled=${!this.familyName.trim()}>${C("family.save")}</button>
        </form>
      </fp-sheet>
    `}openSheet(C){this.store.dismissError(),this.draft=C}render(){let C=this.t,H=this.store;return i`
      <div class="stack stack--wide">
        <header class="family-head">
          <h1>${H.data?.family.name}</h1>
          ${H.canManage?i`<button
                type="button"
                class="icon-btn"
                aria-label=${C("family.rename")}
                @click=${()=>{this.familyName=H.data?.family.name??"",this.renaming=!0}}
              >
                ${c(r1)}
              </button>`:o}
        </header>

        <section class="stack">
          <h2 class="section-title">${C("family.members")}</h2>
          <ul class="member-list">
            ${H.members.map(e=>i`<li class="member-row">
                <fp-avatar .member=${e} size="m"></fp-avatar>
                <span class="member-row__text">
                  <strong>${e.name}</strong>
                  <span>${this.roleLabel(e)}</span>
                </span>
                ${this.canEdit(e)?i`<button type="button" class="icon-btn" aria-label=${`${C("family.edit_profile")}: ${e.name}`} @click=${()=>this.openSheet(H0(e))}>
                      ${c(r1)}
                    </button>`:o}
              </li>`)}
          </ul>
          ${H.canManage?i`<button type="button" class="btn" @click=${()=>this.openSheet(J2())}>${c(_)} ${C("family.add_profile")}</button>`:i`<p class="help-text">${C("family.manage_hint")}</p>`}
          <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("switch-profile",{bubbles:!0,composed:!0}))}>
            ${c(h5)} ${C("family.switch_profile")}
          </button>
        </section>

        <fp-birthday-list .store=${H} .t=${C}></fp-birthday-list>
      </div>
      ${this.profileSheet()} ${this.renameSheet()}
    `}};s1.styles=[k,Z`
      :host { display: block; }
      .family-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-4); }
      .family-head h1 { font-size: var(--fs-hero); font-weight: 600; }
    `],l([p()],s1.prototype,"draft",2),l([p()],s1.prototype,"users",2),l([p()],s1.prototype,"busy",2),l([p()],s1.prototype,"renaming",2),l([p()],s1.prototype,"familyName",2);var e0=(r,V,C)=>{let H=new Date(r,V-1,C);return H.getMonth()===V-1?H:new Date(r,1,28)};function x7(r,V=new Date){let C=P(V),H=e0(C.getFullYear(),r.month,r.day);return H<C&&(H=e0(C.getFullYear()+1,r.month,r.day)),{birthday:r,date:H,age:r.year?H.getFullYear()-r.year:null,days:R1(C,H)}}var H5=(r,V=new Date)=>r.map(C=>x7(C,V)).sort((C,H)=>C.days-H.days||C.birthday.name.localeCompare(H.birthday.name)),L0=r=>`${r.year??2e3}-${String(r.month).padStart(2,"0")}-${String(r.day).padStart(2,"0")}`,r0=(r,V)=>V?r:`--${r.slice(5)}`,V5=r=>r.nickname||r.name;function N5(r,V){return r.days===0?V("birthdays.today"):r.days===1?V("birthdays.tomorrow"):V("birthdays.in_days",{n:r.days})}function t0(r,V){let C=V5(r.birthday);return r.age!==null?V("birthdays.turns",{name:C,age:r.age}):V("birthdays.has_birthday",{name:C})}var E1=class extends w{constructor(){super(...arguments);this.busy=!1}get language(){return this.store.hass?.language??"de"}open(C){this.draft=C?{id:C.id,name:C.name,nickname:C.nickname??"",date:L0(C),yearKnown:C.year!==null,memberId:C.member_id}:{name:"",nickname:"",date:"",yearKnown:!0,memberId:null}}close(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){C.preventDefault();let H=this.draft;if(!(!H||!H.name.trim()||!H.date||this.busy)){this.busy=!0;try{await this.store.saveBirthday({id:H.id,name:H.name.trim(),nickname:H.nickname.trim(),date:r0(H.date,H.yearKnown),member_id:H.memberId}),this.close()}catch{}finally{this.busy=!1}}}async deleteEntry(){let C=this.draft;if(!(!C?.id||!confirm(this.t("birthdays.delete_confirm",{name:C.nickname.trim()||C.name}))))try{await this.store.deleteBirthday(C.id),this.close()}catch{}}sheet(){let C=this.draft;if(!C)return o;let H=this.t,e=L=>this.draft={...C,...L};return i`<fp-sheet .heading=${H(C.id?"birthdays.edit":"birthdays.add")} .closeLabel=${H("common.close")} @closed=${()=>this.draft=void 0}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${H("birthdays.name")}</span>
          <input class="input" .value=${C.name} maxlength="80" required @input=${L=>e({name:L.target.value})} />
        </label>
        <label class="field">
          <span class="field__label">${H("birthdays.nickname")}</span>
          <input class="input" .value=${C.nickname} maxlength="80" placeholder=${H("birthdays.nickname_example")} @input=${L=>e({nickname:L.target.value})} />
          <span class="help-text">${H("birthdays.nickname_help")}</span>
        </label>
        <label class="field">
          <span class="field__label">${H("birthdays.date")}</span>
          <input class="input input--short" type="date" required .value=${C.date} @input=${L=>e({date:L.target.value})} />
        </label>
        <label class="check-row">
          <input type="checkbox" .checked=${!C.yearKnown} @change=${L=>e({yearKnown:!L.target.checked})} />
          <span>${H("birthdays.year_unknown")}</span>
        </label>
        <label class="field">
          <span class="field__label">${H("birthdays.member")}</span>
          <select class="input" @change=${L=>e({memberId:L.target.value||null})}>
            <option value="" ?selected=${!C.memberId}>${H("birthdays.member_none")}</option>
            ${this.store.members.map(L=>i`<option value=${L.id} ?selected=${C.memberId===L.id}>${L.name}</option>`)}
          </select>
          <span class="help-text">${H("birthdays.member_help")}</span>
        </label>
        <button class="btn btn--primary" ?disabled=${this.busy||!C.name.trim()||!C.date}>${H("birthdays.save")}</button>
        ${C.id?i`<button type="button" class="btn btn--danger" @click=${this.deleteEntry}>${c(z)} ${H("birthdays.delete")}</button>`:o}
      </form>
    </fp-sheet>`}render(){let C=this.t,H=this.store,e=H5(H.birthdays),L=new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"});return i`<section class="stack">
        <h2 class="section-title">${C("birthdays.title")}</h2>
        ${e.length?i`<ul class="birthday-list">
              ${e.map(t=>i`<li class="birthday ${t.days<=7?"birthday--soon":""}">
                  ${t.birthday.member_id&&H.member(t.birthday.member_id)?i`<fp-avatar .member=${H.member(t.birthday.member_id)} size="xs"></fp-avatar>`:i`<span class="birthday__cake" aria-hidden="true">🎂</span>`}
                  <span class="birthday__text">
                    <strong>${V5(t.birthday)}</strong>
                    ${t.birthday.nickname?i`<span>${t.birthday.name}</span>`:o}
                    <span class="birthday__when">${L.format(t.date)}${t.age!==null?` · ${C("birthdays.age",{age:t.age})}`:""} · ${N5(t,C)}</span>
                  </span>
                  ${H.canManage?i`<button type="button" class="icon-btn" aria-label=${`${C("birthdays.edit")}: ${V5(t.birthday)}`} @click=${()=>this.open(t.birthday)}>${c(r1)}</button>`:o}
                </li>`)}
            </ul>`:i`<p class="help-text">${C("birthdays.empty")}</p>`}
        ${H.canManage?i`<button type="button" class="btn" @click=${()=>this.open()}>${c(_)} ${C("birthdays.add")}</button>`:o}
      </section>
      ${this.sheet()}`}};E1.styles=[k,B,Z`
      :host { display: block; }
      .birthday-list { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
      .birthday { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-3) var(--sp-4); }
      .birthday + .birthday { border-top: 1px solid var(--border); }
      .birthday__cake { font-size: 1.5rem; line-height: 1; flex: none; }
      .birthday__text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .birthday__text span { color: var(--ink-soft); font-size: var(--fs-small); }
      .birthday--soon .birthday__when { color: var(--accent); font-weight: 600; }
    `],l([p()],E1.prototype,"draft",2),l([p()],E1.prototype,"busy",2);var u7=25*36e5,i1={weekdays:[],closed_words:["Kita geschlossen"]};function h2(r,V,C){let H=C.closed_words.map(t=>t.toLowerCase()).filter(Boolean),e=V.filter(t=>k1(t,r)),L=e.find(t=>H.some(M=>t.title.toLowerCase().includes(M)));return L?L.title:e.find(t=>t.holiday&&t.end.getTime()-t.start.getTime()<=u7)?.title??null}function e5(r,V,C=i1){if(!C.weekdays.includes(o1(r)))return{away:!1,closed:null};let H=h2(r,V,C);return{away:!H,closed:H}}var O1=class extends w{constructor(){super(...arguments);this.weekdays=[];this.words="";this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store.data?.family.lunch_away??i1;this.weekdays=C.weekdays.length?[...C.weekdays]:[1,2,3,4,5],this.words=C.closed_words.join(", ")}async save(C){this.busy=!0;try{let H=this.words.split(",").map(e=>e.trim()).filter(Boolean).slice(0,10);await this.store.setLunchAway(C,H.length?H:i1.closed_words),this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}toggle(C){this.weekdays=this.weekdays.includes(C)?this.weekdays.filter(H=>H!==C):[...this.weekdays,C].sort()}render(){let C=this.t,H=this.store.hass?.language??"de",e=!!this.store.data?.family.lunch_away?.weekdays.length;return i`<fp-sheet .heading=${C("lunch.title")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${L=>(L.preventDefault(),this.save(this.weekdays))}>
        <p class="help-text">${C("lunch.help")}</p>
        <fieldset class="field">
          <legend class="field__label">${C("lunch.weekdays")}</legend>
          <div class="weekday-row">
            ${z2.map(L=>i`<button type="button" class="weekday" aria-pressed=${this.weekdays.includes(L)?"true":"false"} @click=${()=>this.toggle(L)}>
                ${f1(L,H)}
              </button>`)}
          </div>
        </fieldset>
        <label class="field">
          <span class="field__label">${C("lunch.words")}</span>
          <input class="input" .value=${this.words} maxlength="300" @input=${L=>this.words=L.target.value} />
          <span class="help-text">${C("lunch.words_help")}</span>
        </label>
        <button class="btn btn--primary" ?disabled=${this.busy||this.weekdays.length===0}>${C("lunch.save")}</button>
        ${e?i`<button type="button" class="btn btn--quiet" ?disabled=${this.busy} @click=${()=>this.save([])}>${C("lunch.off")}</button>`:""}
      </form>
    </fp-sheet>`}};O1.styles=[k,B,b1,Z`:host { display: contents; }`],l([p()],O1.prototype,"weekdays",2),l([p()],O1.prototype,"words",2),l([p()],O1.prototype,"busy",2);var L5="",v1=class extends w{constructor(){super(...arguments);this.choice=L5;this.busy=!1}connectedCallback(){super.connectedCallback(),this.store.syncTargets().then(C=>{this.targets=C,this.choice=C?.current??L5}).catch(()=>{})}async save(C){C.preventDefault(),this.busy=!0;try{let H=await this.store.setShoppingSync(this.choice||null);H?.error?this.result=this.t("shopping.sync.failed",{error:H.error}):this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}render(){let C=this.t,H=this.targets,e=(L,t,M)=>i`<label class="check-row">
      <input type="radio" name="sync" .checked=${this.choice===L} @change=${()=>this.choice=L} />
      <span>${t}${M?i` <span class="help-text">· ${M}</span>`:o}</span>
    </label>`;return i`<fp-sheet .heading=${C("shopping.sync.title")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${C("shopping.sync.help")}</p>
        ${H?i`<div class="sync-list" role="radiogroup" aria-label=${C("shopping.sync.title")}>
              ${e(L5,C("shopping.sync.off"))}
              ${H.lists.map(L=>e(L.entity_id,L.name,L.integration==="bring"?"Bring!":void 0))}
            </div>
            ${H.lists.length===0?i`<p class="help-text">${C("shopping.sync.none")}</p>`:o}
            ${H.error?i`<p class="error-text">${C("shopping.sync.failed",{error:H.error})}</p>`:o}`:i`<p class="help-text">${C("common.loading")}</p>`}
        ${this.result?i`<p class="error-text" role="alert">${this.result}</p>`:o}
        <p class="help-text">${C("shopping.sync.note")}</p>
        <button class="btn btn--primary" ?disabled=${!H||this.busy||this.choice===(H.current??L5)}>
          ${C(this.busy?"shopping.sync.busy":"shopping.sync.save")}
        </button>
      </form>
    </fp-sheet>`}};v1.styles=[k,B,Z`:host { display: contents; } .sync-list { display: flex; flex-direction: column; gap: var(--sp-2); }`],l([p()],v1.prototype,"targets",2),l([p()],v1.prototype,"choice",2),l([p()],v1.prototype,"busy",2),l([p()],v1.prototype,"result",2);var h7={montag:1,mo:1,monday:1,dienstag:2,di:2,tuesday:2,mittwoch:3,mi:3,wednesday:3,donnerstag:4,do:4,thursday:4,freitag:5,fr:5,friday:5,samstag:6,sa:6,saturday:6,sonntag:7,so:7,sunday:7},i0=["januar","februar","märz","april","mai","juni","juli","august","september","oktober","november","dezember"],M0=r=>String(r??"").trim(),W5=r=>M0(r).split(/\r?\n/).map(V=>V.trim()).filter(Boolean);function Z7(r){let V=[...r.toLowerCase().matchAll(new RegExp(`\\b(${i0.join("|")})\\b`,"g"))].map(C=>i0.indexOf(C[1])+1);return V.length>=2?{from:V[0],to:V[1]}:null}function a0(r){let V=[],C=[],H=new Set;for(let e of r){let L=e.rows.map(d=>d.map(M0)),t=L.map((d,m)=>({i:m,m:(d[0]??"").match(/^Woche\s+(\d+)/i)})).filter(d=>d.m!==null);if(t.length===0){let d=L.filter(m=>m.some(Boolean)).map(m=>m.filter(Boolean).join(" – "));d.length&&C.push(d.join(`
`));continue}let M=L[0]?.[0]||e.name,a=L.slice(1,t[0].i).map(d=>d[0]).filter(Boolean),A=Z7(a.join(" ")),n=[],s=[];for(let{i:d,m}of t){let v=Number(m[1]),g=L[d+1]??[],y=g.map((S,b)=>({c:b,day:h7[S.toLowerCase()]})).filter(S=>S.day),F=g.findIndex(S=>/^(kind|name|wer)$/i.test(S)),u="";for(let S=d+2;S<L.length;S++){let b=L[S]??[];if(!b.some(Boolean)||/^Woche\s+\d+/i.test(b[0]??""))break;if(b[0]&&(u=b[0]),!u)continue;s.includes(u)||s.push(u);let D=F>=0?b[F]:"";D&&H.add(D);for(let{c:E,day:G}of y){let H1=W5(b[E]??"");H1.length&&n.push({week:v,weekday:G,box:u,boxOrder:s.indexOf(u),kid:D||null,items:H1})}}}V.push({name:M.replace(/\s+[–-]\s+.*$/,"").replace(/^(kita-?boxen|brotdosen|lunchbox(en)?)\s+/i,"").trim().slice(0,80)||e.name,fromMonth:A?.from??null,toMonth:A?.to??null,cycleWeeks:Math.min(8,Math.max(...n.map(d=>d.week),1)),notes:a.join(`
`),entries:n})}return{plans:V,notes:C.join(`

`),kids:[...H]}}var S7=(r,V)=>r.from_month==null||r.to_month==null?!0:r.from_month<=r.to_month?V>=r.from_month&&V<=r.to_month:V>=r.from_month||V<=r.to_month;function J1(r,V){let C=V.getMonth()+1;return r.find(H=>H.from_month!=null&&S7(H,C))??r.find(H=>H.from_month==null)??null}function r5(r,V){return(Math.floor(R1(T(O(r.cycle_start)),T(V))/7)%r.cycle_weeks+r.cycle_weeks)%r.cycle_weeks+1}var z5=(r,V)=>x(h(T(r),-7*(V-1)));function Z2(r,V,C){if(!r)return[];let H=r5(r,C),e=o1(C),L=V.filter(M=>M.plan_id===r.id&&M.week===H&&M.weekday===e).sort((M,a)=>M.box_order-a.box_order);return[...new Set(L.map(M=>M.box))].map(M=>{let a=L.filter(A=>A.box===M);return{box:M,boxOrder:a[0].box_order,rows:a}})}function t5(r=new Date){let V=new Date(r);for(V.setHours(0,0,0,0),r.getHours()>=13&&(V=h(V,1));o1(V)>5;)V=h(V,1);return V}function i5(r){let V=[];for(let C of r){let H=C.items.join(`
`),e=V.find(L=>L.key===H);e?e.rows.push(C):V.push({key:H,items:C.items,rows:[C]})}return V}var S2=r=>({text:r.replace(/\s*★\s*/g," ").trim(),isNew:r.includes("★")}),g7=/(?:-|(?<=e)n)?(?:spalten|würfel|stücke|sticks|streifen|scheiben)$/i;function o0(r){let V=new Map,C=H=>{let e=H.replace(/^gefr\.\s*/i,"gefriergetr. ").replace(g7,"").trim();e.length>1&&!V.has(e.toLowerCase())&&V.set(e.toLowerCase(),e)};for(let H of r.flat()){let e=S2(H).text.replace(/^topping-förmchen:\s*/i,"").replace(/\((?:geviertelt|z\. ?B\.[^)]*)\)/gi,"").replace(/^[½¼¾\d\s]+/,"").replace(/^(?:mit|kleine?n?)\s+/i,"").trim(),L=e.match(/^.+?\(([^)]*\+[^)]*)\)$/);if(L){L[1].split("+").forEach(C);continue}e.split(/\s+mit\s+|\s*\+\s*/i).forEach(C)}return[...V.values()]}var s0=new TextDecoder("utf-8"),f7=20*1024*1024;async function b7(r){let V=new Blob([r]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(V).arrayBuffer())}async function y7(r){let V=new DataView(r),C=new Uint8Array(r),H=-1;for(let a=r.byteLength-22;a>=Math.max(0,r.byteLength-65557);a--)if(V.getUint32(a,!0)===101010256){H=a;break}if(H<0)throw new Error("not_xlsx");let e=V.getUint16(H+10,!0),L=V.getUint32(H+16,!0),t=new Map,M=0;for(let a=0;a<e;a++){if(L+46>r.byteLength||V.getUint32(L,!0)!==33639248)throw new Error("not_xlsx");let A=V.getUint16(L+10,!0),n=V.getUint32(L+20,!0),s=V.getUint16(L+28,!0),d=V.getUint16(L+30,!0),m=V.getUint16(L+32,!0),v=V.getUint32(L+42,!0),g=s0.decode(C.subarray(L+46,L+46+s));if(L+=46+s+d+m,!g.endsWith(".xml")&&!g.endsWith(".rels"))continue;let y=V.getUint16(v+26,!0),F=V.getUint16(v+28,!0),u=v+30+y+F,S=C.subarray(u,u+n),b=A===0?S:A===8?await b7(S):null;if(b){if(M+=b.byteLength,M>f7)throw new Error("not_xlsx");t.set(g,b)}}return t}var w7={amp:"&",lt:"<",gt:">",quot:'"',apos:"'"},U5=r=>r.replace(/&(#x?[0-9a-f]+|\w+);/gi,(V,C)=>{if(C[0]==="#"){let H=C[1].toLowerCase()==="x"?parseInt(C.slice(2),16):parseInt(C.slice(1),10);return Number.isFinite(H)&&H<=1114111?String.fromCodePoint(H):V}return w7[C]??V}),n0=r=>[...r.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(V=>U5(V[1])).join("");function k7(r){let V=0;for(let C of r.match(/^[A-Z]+/)[0])V=V*26+(C.charCodeAt(0)-64);return V-1}async function d0(r){let V=await y7(r),C=a=>V.has(a)?s0.decode(V.get(a)):null,H=[...(C("xl/sharedStrings.xml")??"").matchAll(/<si>([\s\S]*?)<\/si>/g)].map(a=>n0(a[1])),e=C("xl/workbook.xml"),L=C("xl/_rels/workbook.xml.rels")??"";if(!e)throw new Error("not_xlsx");let t=new Map([...L.matchAll(/<Relationship\b[^>]*>/g)].map(([a])=>[a.match(/Id="([^"]+)"/)?.[1],a.match(/Target="([^"]+)"/)?.[1]])),M=[];for(let[a]of e.matchAll(/<sheet\b[^>]*>/g)){let A=U5(a.match(/name="([^"]*)"/)?.[1]??""),n=t.get(a.match(/r:id="([^"]+)"/)?.[1]);if(!n)continue;let s=C(n.startsWith("/")?n.slice(1):`xl/${n}`);if(!s)continue;let d=[];for(let[,m,v]of s.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>/g)){let g=Number(m.match(/r="(\d+)"/)?.[1])-1;if(!(g>=0&&g<5e3))continue;let y=[];for(let[,F,u=""]of v.matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){let S=F.match(/r="([A-Z]+\d+)"/)?.[1];if(!S)continue;let b=k7(S);if(b>100)continue;let D=F.match(/t="(\w+)"/)?.[1],E=u.match(/<v>([\s\S]*?)<\/v>/)?.[1],G="";D==="s"?G=H[Number(E)]??"":D==="inlineStr"?G=n0(u):E!==void 0&&(G=U5(E)),y[b]=G}d[g]=Array.from(y,F=>F??"")}M.push({name:A,rows:Array.from(d,m=>m??[])})}return M}var M5=Z`
.home { display: flex; flex-direction: column; gap: var(--sp-5); padding-top: var(--sp-3); }
.home-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--sp-4);
}
.home-head__hello h1 { font-size: var(--fs-title); text-wrap: balance; }
.home-head__hello p { color: var(--ink-soft); font-weight: 600; margin-top: var(--sp-1); }
.home-head__now { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
.clock {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 2.5rem;
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.weather { display: flex; align-items: center; gap: var(--sp-1); margin-top: var(--sp-2); white-space: nowrap; }
.weather span:first-child { font-size: 1.5em; line-height: 1; }
.weather strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.weather span:last-child { color: var(--ink-soft); font-weight: 600; }
.weather__range { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
@container planner (min-width: 860px) {
.home { gap: var(--sp-5); }
.home-head {
    align-items: center;
    padding: var(--sp-5) var(--sp-6);
    border-radius: var(--r-card);
    background: var(--surface);
    box-shadow: var(--shadow-sm);
  }
.home-head__hello h1 { font-size: var(--fs-hero); }
.home-head__hello p { font-size: var(--fs-large); }
.clock { font-size: 4rem; }
.weather strong { font-size: var(--fs-title); }
}
.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: var(--sp-4);
  align-items: start;
}
.panel {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.panel__head { display: flex; align-items: center; gap: var(--sp-3); }
.panel__head h2 { flex: 1; font-size: var(--fs-large); }
.panel__icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: var(--area);
  color: var(--ink);
  font-size: 20px;
}
.count-chip {
  padding: 2px 12px;
  border-radius: var(--r-pill);
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9375rem;
  white-space: nowrap;
}
.panel__empty { color: var(--ink-soft); padding: var(--sp-2) 0; }
.panel__more {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  align-self: flex-start;
  min-height: 40px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent);
  font-family: var(--font-display);
  font-weight: 600;
  cursor: pointer;
}
.agenda { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.agenda__item {
  display: grid;
  grid-template-columns: 6.5rem 1fr auto;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3);
  border-radius: var(--r-field);
  background: var(--surface-2);
}
.agenda__when {
  display: flex;
  flex-direction: column;
  padding-right: var(--sp-3);
  border-right: 3px solid var(--event-color, var(--accent));
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--ink-soft);
}
.agenda__what { display: flex; flex-direction: column; min-width: 0; }
.agenda__what strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.agenda__what span { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.agenda__emoji { font-size: 32px; line-height: 1; }
.agenda__item--meal .agenda__when { border-right-color: var(--area-meals); }
.agenda__when small { color: var(--accent); font-size: var(--fs-small); }
.agenda__item--now { background: var(--surface); box-shadow: inset 0 0 0 var(--stroke) var(--accent), var(--shadow-sm); }
.tag-list { display: flex; flex-wrap: wrap; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  font-weight: 600;
  font-size: 0.9375rem;
}
.tag--more { color: var(--ink-soft); }
.agenda__item--holiday .agenda__when { border-right-color: var(--holiday); }
.agenda__item--holiday strong { color: var(--holiday); }
.tile--calendar { --area: var(--area-calendar); }
.tile--shopping { --area: var(--area-shopping); }
.tile--meals { --area: var(--area-meals); }
.panel__icon svg { width: 20px; height: 20px; }
.panel__more svg { width: 18px; height: 18px; }
.home-head__hello h1 { font-weight: 600; }
.clock { font-weight: 500; }
.agenda__what strong { font-size: var(--fs-body); }
.agenda fp-avatar { flex: none; }

.checklist { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.checklist li + li { border-top: 1px solid var(--border); }
.checklist__row {
  display: flex; align-items: center; gap: var(--sp-3); width: 100%; min-height: 52px;
  padding: var(--sp-2) 0; border: 0; background: none; color: var(--ink); font: inherit; text-align: left; cursor: pointer;
}
.checklist__box {
  display: grid; place-items: center; flex: none; width: 26px; height: 26px; border-radius: 8px;
  border: 2px solid var(--border-strong); color: transparent; transition: background-color 150ms ease-out;
}
.checklist__box svg { width: 16px; height: 16px; }
.checklist__emoji { flex: none; font-size: 22px; line-height: 1; }
.checklist__title { flex: 1; min-width: 0; font-weight: 500; font-size: var(--fs-body); }
.checklist__anyone { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.checklist__row--done .checklist__box { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.checklist__row--done .checklist__title { color: var(--ink-soft); text-decoration: line-through; }
.mini-boxes { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; }
.mini-boxes li { display: flex; flex-direction: column; gap: var(--sp-1); }
.mini-boxes strong { font-weight: 600; }
.mini-boxes__row { display: flex; align-items: flex-start; gap: var(--sp-2); color: var(--ink-soft); font-size: 0.9375rem; }
.mini-boxes__who { display: flex; flex: none; }
.mini-boxes__who fp-avatar + fp-avatar { margin-left: -8px; }

.reminder-due { display: block; margin-top: 2px; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.reminder-due--overdue { color: var(--danger); font-weight: 600; }
.panel__action { margin-left: auto; }
.panel__head .count-chip + .panel__action { margin-left: var(--sp-2); }
`;var p0=[k,B,y1,M5,b1],O7=(r,V)=>i`<ul class="box-items">
    ${r.map(C=>{let{text:H,isNew:e}=S2(C);return i`<li>${H}${e?i`<span class="new-chip">${V}</span>`:o}</li>`})}
  </ul>`,l0=r=>i`<div class="rules__text">
    ${r.split(`
`).map(V=>{if(!V.trim())return o;if(!V.includes(" – ")&&V.length<=60)return i`<h4 class="rules__heading">${V}</h4>`;let[C,...H]=V.split(" – ");return i`<p>${H.length?i`<strong class="rules__topic">${C}</strong> – ${H.join(" – ")}`:V}</p>`})}
  </div>`,_1=class extends w{constructor(){super(...arguments);this.wide=!1;this.day=t5()}get language(){return this.store.hass?.language??"de"}dayLabel(C){let H=P(new Date);return x(C)===x(H)?this.t("boxes.today"):x(C)===x(h(H,1))?this.t("boxes.tomorrow"):new Intl.DateTimeFormat(this.language,{weekday:"long"}).format(C)}closed(C){let H=T(C);return h2(C,this.store.knownEvents(H,h(H,7)),this.store.data?.family.lunch_away??i1)}shopNextWeek(){let C=this.store,H=h(T(this.day),7),e=Array.from({length:5},(M,a)=>h(H,a)).filter(M=>!this.closed(M)).flatMap(M=>Z2(J1(C.lunchboxPlans,M),C.lunchboxItems,M).flatMap(a=>a.rows.map(A=>A.items))),L=o0(e);if(!L.length){this.dispatchEvent(new CustomEvent("message",{detail:this.t("boxes.shop_nothing"),bubbles:!0,composed:!0}));return}let t=L.map(M=>({name:M,amount:null,unit:null}));this.dispatchEvent(new CustomEvent("open-sheet",{detail:{type:"shopping",ingredients:t},bubbles:!0,composed:!0}))}dayBoxes(C){let H=this.t,e=this.store,L=J1(e.lunchboxPlans,C),t=Z2(L,e.lunchboxItems,C);if(!t.length)return i`<p class="help-text">${H("boxes.nothing")}</p>`;let M=a=>e.member(a)?.name??H("boxes.all_kids");return t.map(({box:a,rows:A})=>i`<section class="box-card">
        <h3 class="box-card__title">${a}</h3>
        ${i5(A).map(n=>i`<div class="box-group">
            <span class="box-group__who">
              ${n.rows.map(s=>e.member(s.member_id)).filter(s=>!!s).map(s=>i`<fp-avatar .member=${s} size="xs"></fp-avatar>`)}
              <span>${n.rows.map(s=>M(s.member_id)).join(" & ")}</span>
            </span>
            ${O7(n.items,H("boxes.new"))}
            ${e.canManage?i`<div class="box-group__edit">
                  ${n.rows.map(s=>i`<button
                      type="button"
                      @click=${()=>this.sheet={type:"cell",item:s,title:H("boxes.edit_title",{box:a,name:M(s.member_id),day:this.dayLabel(C)})}}
                    >
                      ${H("boxes.edit_for",{name:M(s.member_id)})}
                    </button>`)}
                </div>`:o}
          </div>`)}
      </section>`)}render(){let C=this.t,H=this.store,e=H.lunchboxPlans;if(!e.length)return i`<div class="placeholder placeholder--compact">
          <span class="placeholder__icon tile--meals" aria-hidden="true">🍱</span>
          <h2>${C("boxes.empty_title")}</h2>
          <p>${C("boxes.empty_text")}</p>
          ${H.canManage?i`<button type="button" class="btn btn--primary" @click=${()=>this.sheet={type:"import"}}>${c(l2)} ${C("boxes.import")}</button>`:o}
        </div>
        ${this.sheetElement()}`;let L=this.day,t=T(L),M=J1(e,L),a=M?r5(M,L):null,A=this.closed(L),n=H.data?.family.lunchbox_notes??"",s=M?r5(M,new Date):1;return i`<div class="boxes-head">
        ${M?i`<p class="count-chip">${C("boxes.plan_week",{plan:M.name,week:a,weeks:M.cycle_weeks})}</p>`:o}
        ${M&&M.cycle_weeks>1&&H.canManage?i`<label class="boxes-week">
              <span>${C("boxes.this_week_is")}</span>
              <select @change=${d=>H.setLunchboxCycle(z5(new Date,Number(d.target.value))).catch(()=>{})}>
                ${Array.from({length:M.cycle_weeks},(d,m)=>m+1).map(d=>i`<option value=${d} ?selected=${s===d}>${C("boxes.week_n",{n:d})}</option>`)}
              </select>
            </label>`:o}
      </div>
      <div class="day-picker">
        <button type="button" class="icon-btn" aria-label=${C("calendar.prev")} @click=${()=>this.day=h(t,-7)}>${c(p1)}</button>
        <div class="day-picker__days" role="radiogroup" aria-label=${C("boxes.title")}>
          ${Array.from({length:5},(d,m)=>h(t,m)).map(d=>{let m=x(d)===x(L);return i`<button type="button" role="radio" aria-checked=${m?"true":"false"} class="day-chip ${m?"day-chip--active":""}" @click=${()=>this.day=d}>
              <span>${new Intl.DateTimeFormat(this.language,{weekday:"short"}).format(d)}</span>
              <strong>${d.getDate()}</strong>
            </button>`})}
        </div>
        <button type="button" class="icon-btn" aria-label=${C("calendar.next")} @click=${()=>this.day=h(t,7)}>${c(I)}</button>
      </div>
      <h2 class="group__title">${C("boxes.for_day",{day:this.dayLabel(L)})}</h2>
      ${A?i`<p class="notice notice--holiday">${C("boxes.closed",{name:A})}</p>`:o}
      ${A?o:M?i`<div class=${this.wide?"box-columns":"stack"}>${this.dayBoxes(L)}</div>`:i`<p class="help-text">${C("boxes.no_plan_season")}</p>`}
      <div class="btn-row">
        <button type="button" class="btn" @click=${this.shopNextWeek}>${c(V1)} ${C("boxes.shop_next_week")}</button>
        ${H.canManage?i`<button type="button" class="btn btn--quiet" @click=${()=>this.sheet={type:"import"}}>${c(l2)} ${C("boxes.reimport")}</button>`:o}
      </div>
      ${M?.notes||n?i`<details class="rules">
            <summary>${C("boxes.rules")}</summary>
            ${M?.notes?l0(M.notes):o} ${n?l0(n):o}
          </details>`:o}
      ${this.sheetElement()}`}sheetElement(){let C=this.sheet;if(!C)return o;let H=()=>this.sheet=void 0;return C.type==="import"?e1("import",i`<fp-lunchbox-import .store=${this.store} .t=${this.t} @closed=${H}></fp-lunchbox-import>`):e1(C.item.id,i`<fp-lunchbox-cell .store=${this.store} .t=${this.t} .item=${C.item} .heading=${C.title} @closed=${H}></fp-lunchbox-cell>`)}};_1.styles=[...p0,Z`:host { display: flex; flex-direction: column; gap: var(--sp-4); }`],l([f({type:Boolean})],_1.prototype,"wide",2),l([p()],_1.prototype,"day",2),l([p()],_1.prototype,"sheet",2);var g2=class extends w{close(){this.renderRoot.querySelector("fp-sheet")?.close()}};g2.styles=[...p0,Z`:host { display: contents; }`];var I1=class extends g2{constructor(){super(...arguments);this.heading="";this.text=""}connectedCallback(){super.connectedCallback(),this.text=this.item.items.join(`
`)}async save(C){C.preventDefault();try{await this.store.saveLunchboxCell({id:this.item.id},W5(this.text).slice(0,20)),this.close()}catch{}}render(){let C=this.t;return i`<fp-sheet .heading=${this.heading} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="help-text">${C("boxes.edit_help")}</span>
          <textarea class="input cell-editor" rows="6" .value=${this.text} @input=${H=>this.text=H.target.value}></textarea>
        </label>
        <button class="btn btn--primary">${C("boxes.save")}</button>
      </form>
    </fp-sheet>`}};l([f({attribute:!1})],I1.prototype,"item",2),l([f({attribute:!1})],I1.prototype,"heading",2),l([p()],I1.prototype,"text",2);var A0=(r,V)=>new Intl.DateTimeFormat(V,{month:"long"}).format(new Date(2024,r-1,1)),x1=class extends g2{constructor(){super(...arguments);this.status=null;this.kidMap={};this.thisWeek=1;this.withNotes=!0}get language(){return this.store.hass?.language??"de"}async readFile(C){let H=C.target.files?.[0];if(H){this.status="reading";try{if(H.size>5*1024*1024)throw new Error("too_large");let e=a0(await d0(await H.arrayBuffer()));if(!e.plans.length){this.status="error_layout",this.parsed=void 0;return}let L=this.store.members;this.kidMap=Object.fromEntries(e.kids.map(t=>[t,L.find(M=>M.name.toLowerCase()===t.toLowerCase())?.id??""])),this.parsed=e,this.status=null}catch{this.status="error_file",this.parsed=void 0}}}async submit(){let C=this.parsed;if(!C)return;this.status="busy";let H=new Date;try{await this.store.importLunchboxes(C.plans.map(e=>({name:e.name,from_month:e.fromMonth,to_month:e.toMonth,cycle_weeks:e.cycleWeeks,cycle_start:z5(H,(this.thisWeek-1)%e.cycleWeeks+1),notes:e.notes||null,items:e.entries.map(L=>({week:L.week,weekday:L.weekday,box:L.box.slice(0,60),box_order:Math.min(L.boxOrder,50),member_id:L.kid&&this.kidMap[L.kid]||null,items:L.items.slice(0,20).map(t=>t.slice(0,120))}))})),this.withNotes?C.notes.slice(0,2e4):""),this.close()}catch{this.status=null}}render(){let C=this.t,H=this.store,e=this.parsed,L=e?Math.max(...e.plans.map(t=>t.cycleWeeks)):1;return i`<fp-sheet .heading=${C("boxes.import.title")} .closeLabel=${C("common.close")}>
      <div class="stack">
        <label class="file-pick">
          ${c(l2)}
          <span>${C(this.status==="reading"?"boxes.import.reading":"boxes.import.file")}</span>
          <input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" @change=${this.readFile} />
        </label>
        ${this.status==="error_file"||this.status==="error_layout"?i`<p class="error-text" role="alert">${C(`boxes.import.${this.status}`)}</p>`:o}
        ${e?i`<section class="import-summary">
                <h3>${C("boxes.import.found")}</h3>
                <ul class="plain-list">
                  ${e.plans.map(t=>i`<li>
                      <strong>${t.name}</strong>
                      ${C("boxes.import.plan_line",{season:t.fromMonth&&t.toMonth?C("boxes.import.season",{from:A0(t.fromMonth,this.language),to:A0(t.toMonth,this.language)}):C("boxes.import.all_year"),weeks:t.cycleWeeks})}
                    </li>`)}
                </ul>
              </section>
              ${e.kids.length?i`<fieldset class="field">
                    <legend class="field__label">${C("boxes.import.kids")}</legend>
                    ${H.members.length?o:i`<p class="help-text">${C("boxes.import.no_profile")}</p>`}
                    ${e.kids.map(t=>i`<label class="map-row">
                        <span class="map-row__kid">${t}</span>
                        <select @change=${M=>this.kidMap={...this.kidMap,[t]:M.target.value}}>
                          <option value="" ?selected=${!this.kidMap[t]}>${C("boxes.import.skip")}</option>
                          ${H.members.map(M=>i`<option value=${M.id} ?selected=${this.kidMap[t]===M.id}>${M.name}</option>`)}
                        </select>
                      </label>`)}
                  </fieldset>`:o}
              ${L>1?i`<fieldset class="field">
                    <legend class="field__label">${C("boxes.this_week_is")}</legend>
                    <div class="segments">
                      ${Array.from({length:L},(t,M)=>M+1).map(t=>i`<label class="segment">
                          <input type="radio" name="this-week" .checked=${this.thisWeek===t} @change=${()=>this.thisWeek=t} />
                          <span>${C("boxes.week_n",{n:t})}</span>
                        </label>`)}
                    </div>
                  </fieldset>`:o}
              ${e.notes?i`<label class="check-row">
                    <input type="checkbox" .checked=${this.withNotes} @change=${t=>this.withNotes=t.target.checked} />
                    <span>${C("boxes.import.with_notes")}</span>
                  </label>`:o}
              ${H.lunchboxPlans.length?i`<p class="help-text"><strong>${C("boxes.import.replace")}</strong></p>`:o}
              <button type="button" class="btn btn--primary" ?disabled=${this.status==="busy"} @click=${this.submit}>${C("boxes.import.submit")}</button>`:o}
      </div>
    </fp-sheet>`}};l([p()],x1.prototype,"parsed",2),l([p()],x1.prototype,"status",2),l([p()],x1.prototype,"kidMap",2),l([p()],x1.prototype,"thisWeek",2),l([p()],x1.prototype,"withNotes",2);var _7={g:["g","gr","gramm"],kg:["kg","kilo"],ml:["ml"],l:["l","liter"],EL:["el","essl","esslöffel","tbsp"],TL:["tl","teel","teelöffel","tsp"],Prise:["prise","prisen","pinch"],Msp:["msp","messerspitze"],Stück:["stück","stk","st"],x:["x"],Dose:["dose","dosen","can"],Bund:["bund","bunch"],Zehe:["zehe","zehen","clove","cloves"],Packung:["packung","packungen","pck","pkg"],Becher:["becher"],Glas:["glas","gläser"],Tasse:["tasse","tassen","cup","cups"],Scheibe:["scheibe","scheiben","slice","slices"],Flasche:["flasche","flaschen"],Beutel:["beutel"],Netz:["netz"],Tüte:["tüte","tüten"]},x0=new Map(Object.entries(_7).flatMap(([r,V])=>V.map(C=>[C,r]))),u0=[...x0.keys()].sort((r,V)=>V.length-r.length).join("|"),G5=new Set(["EL","TL","Prise","Msp"]),a5={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3},h0="(\\d+\\s*[½¼¾⅓⅔]|\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔])",$7=new RegExp(`^${h0}\\s*(?:(${u0})\\.?(?=\\s|$))?\\s*(.+)$`,"i"),P7=new RegExp(`^(.+?)\\s+${h0}\\s*(?:(${u0})\\.?)?$`,"i");function m0(r){let V=r.replace(/\s+/g," ").trim(),C=V.match(/^(\d+) ?([½¼¾⅓⅔])$/);if(C)return Number(C[1])+a5[C[2]];if(a5[V])return a5[V];if(C=V.match(/^(?:(\d+) )?(\d+)\/(\d+)$/),C)return Number(C[3])===0?null:(C[1]?Number(C[1]):0)+Number(C[2])/Number(C[3]);let H=Number(V.replace(",","."));return V!==""&&Number.isFinite(H)?H:null}var c0=r=>r?x0.get(r.toLowerCase().replace(/\.$/,""))??r:null;function Q5(r){let V=r.trim().replace(/\s+/g," ").replace(/^[-–•*]\s*/,"");if(!V)return null;let C=V.match($7);return C&&C[3].trim()?{amount:m0(C[1]),unit:c0(C[2]),name:C[3].trim()}:(C=V.match(P7),C?{amount:m0(C[2]),unit:c0(C[3]),name:C[1].trim()}:{amount:null,unit:null,name:V})}function B7(r){if(r===null)return"";let V=Math.floor(r),C=r-V;if(r<10){let H=Object.entries(a5).find(([,e])=>Math.abs(C-e)<.02);if(H)return V?`${V} ${H[0]}`:H[0]}return new Intl.NumberFormat("de-DE",{maximumFractionDigits:r>=100?0:1}).format(r)}var v0={Zehe:"Zehen",Dose:"Dosen",Packung:"Packungen",Tasse:"Tassen",Scheibe:"Scheiben",Flasche:"Flaschen",Prise:"Prisen",Tüte:"Tüten"};function C2(r,V){let C=B7(r);return C?V?V==="x"?`${C}x`:`${C} ${r!==null&&r>1&&v0[V]?v0[V]:V}`:C:V||null}function j5(r){let V=Q5(r);return V?{name:V.name,quantity:C2(V.amount,V.unit)}:{name:"",quantity:null}}var f2=["lunch","dinner"],K5=["🍝","🍲","🍛","🍜","🥘","🍕","🍔","🌮","🥗","🥞","🍳","🥪","🍚","🐟","🍗","🥩","🥦","🥔","🍰","🥣"];function Z0(r){return[...r].sort((V,C)=>Number(C.is_favorite)-Number(V.is_favorite)||(V.is_favorite&&C.is_favorite?(V.last_planned_on??"").localeCompare(C.last_planned_on??""):0)||V.title.localeCompare(C.title))}var S0=r=>r.split(`
`).map(Q5).filter(V=>V!==null).map(V=>({amount:V.amount,unit:V.unit,name:V.name.slice(0,80)})),q5=r=>[C2(r.amount,r.unit),r.name].filter(Boolean).join(" "),g0=r=>r.map(q5).join(`
`),f0=(r,V)=>V==="kg"?[r*1e3,"g"]:V==="l"?[r*1e3,"ml"]:[r,V],b0=(r,V)=>V==="g"&&r>=1e3?[r/1e3,"kg"]:V==="ml"&&r>=1e3?[r/1e3,"l"]:[r,V];function b2(r,V,C){let H=C/V;return r.map(e=>{if(e.amount===null)return e;let[L,t]=b0(...f0(e.amount*H,e.unit));return{...e,amount:L,unit:t}})}var T7=new Set(["salz","pfeffer","wasser","öl","olivenöl","zucker","salt","pepper","water","oil"]),Y5=r=>G5.has(r.unit??"")||T7.has(r.name.toLowerCase()),y0=r=>r.replace(/\s*[,(].*$/,"").trim()||r;function X5(r){let V=new Map;for(let C of r.flat()){let H=y0(C.name),[e,L]=C.amount===null?[null,C.unit]:f0(C.amount,C.unit),t=`${H.toLowerCase()}|${L??""}`,M=V.get(t);M?M.amount!==null&&e!==null&&(M.amount+=e):V.set(t,{name:H,amount:e,unit:L})}return[...V.values()].map(C=>{if(C.amount===null)return C;let[H,e]=b0(C.amount,C.unit);return{...C,amount:H,unit:e}})}var F7=new Set([null,"Stück","x","Dose","Packung","Becher","Glas","Flasche","Bund","Beutel","Netz","Tüte"]);function J5(r){let V=y0(r.name);if(G5.has(r.unit??""))return{name:V,quantity:null};let C=r.amount!==null&&F7.has(r.unit)?Math.ceil(r.amount-.01):r.amount;return{name:V,quantity:C2(C,r.unit)}}function o5(r,V,C){let H=new Set(C.map(e=>e.name.toLowerCase()));return X5([b2(r.ingredients,r.servings,V??r.servings)]).filter(e=>!Y5(e)&&!H.has(e.name.toLowerCase()))}var D7=[["🍝",/spaghetti|pasta|nudel|lasagne|tortellini|penne|spätzle|maultasche/],["🍕",/pizza|flammkuchen/],["🍲",/suppe|eintopf|chili/],["🥗",/salat|bowl/],["🍛",/curry|dal|risotto/],["🍰",/kuchen|torte|muffin|brownie/],["🥞",/pfannkuchen|pancake|crêpe|waffel/],["🐟",/fisch|lachs|forelle|thunfisch/],["🍗",/hähnchen|huhn|hühnchen|chicken|pute/],["🍔",/burger/],["🌮",/taco|wrap|burrito/],["🍚",/reis/],["🥔",/kartoffel|gratin|pommes/],["🍳",/ei |eier|omelett|rührei/],["🥦",/gemüse|brokkoli|auflauf/]],w0=r=>D7.find(([,V])=>V.test(` ${r.toLowerCase()} `))?.[0]??"🍲";var R7=[k,B,y1,Z`:host { display: contents; }`],z1=class extends w{close(){this.renderRoot.querySelector("fp-sheet")?.close()}open(V){this.dispatchEvent(new CustomEvent("open-sheet",{detail:V,bubbles:!0,composed:!0}))}say(V){this.dispatchEvent(new CustomEvent("message",{detail:V,bubbles:!0,composed:!0}))}get language(){return this.store.hass?.language??"de"}stepper(V,C,H){let e=this.t;return i`<div class="stepper" role="group" aria-label=${H}>
      <button type="button" class="icon-btn" ?disabled=${V<=1} aria-label=${e("recipes.fewer")} @click=${()=>C(Math.max(1,V-1))}>${c(A2)}</button>
      <output class="stepper__value" aria-live="polite">${V}</output>
      <button type="button" class="icon-btn" ?disabled=${V>=50} aria-label=${e("recipes.more")} @click=${()=>C(Math.min(50,V+1))}>${c(_)}</button>
    </div>`}};z1.styles=R7;var M1=class extends z1{constructor(){super(...arguments);this.date="";this.slot="dinner";this.recipeId=null;this.freeText="";this.query="";this.servings=4}connectedCallback(){super.connectedCallback(),this.recipeId=this.entry?.recipe_id??null,this.freeText=this.entry&&!this.entry.recipe_id?this.entry.title:"",this.servings=this.entry?.servings??this.store.recipe(this.recipeId)?.servings??4}async save(C){C.preventDefault();let H=this.store.recipe(this.recipeId);try{await this.store.setPlanEntry(this.date,this.slot,H?{recipeId:H.id,servings:this.servings}:{title:this.freeText.trim()}),this.close()}catch{}}render(){let C=this.t,H=this.store,e=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(O(this.date)),L=H.recipe(this.recipeId),t=this.query.trim().toLowerCase(),M=Z0(H.recipes.filter(d=>!t||d.title.toLowerCase().includes(t))),a=new Intl.DateTimeFormat(this.language,{day:"numeric",month:"numeric"}),A=H.recipe(this.entry?.recipe_id),n=A&&this.entry?o5(A,this.entry.servings,H.shopping):[],s=!!L||!!this.freeText.trim();return i`<fp-sheet .heading=${C("plan.sheet_title",{day:e,slot:C(`plan.slot.${this.slot}`)})} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${H.recipes.length?i`<fieldset class="field">
              <legend class="field__label">${C("plan.pick_recipe")}</legend>
              ${H.recipes.length>6?i`<input class="input" type="search" .value=${this.query} placeholder=${C("plan.search")} aria-label=${C("plan.search")} @input=${d=>this.query=d.target.value} />`:o}
              <div class="pick-list">
                ${M.map(d=>i`<label class="pick-option">
                    <input
                      type="radio"
                      name="recipe"
                      .checked=${this.recipeId===d.id}
                      @change=${()=>{this.recipeId=d.id,this.freeText="",this.entry?.servings||(this.servings=d.servings)}}
                    />
                    <span>
                      <span class="pick-option__emoji" aria-hidden="true">${d.emoji}</span>
                      <span class="pick-option__text">
                        ${d.title}
                        <small>${d.is_favorite?"❤️ ":""}${d.last_planned_on?C("plan.last_planned",{date:a.format(O(d.last_planned_on))}):C("plan.never_planned")}</small>
                      </span>
                    </span>
                  </label>`)}
              </div>
            </fieldset>`:i`<p class="help-text">${C("plan.no_recipes")}</p>`}
        ${L?i`<div class="field"><span class="field__label">${C("plan.servings")}</span>${this.stepper(this.servings,d=>this.servings=d,C("plan.servings"))}</div>`:o}
        <label class="field">
          <span class="field__label">${C("plan.free_text")}</span>
          <input
            class="input"
            .value=${this.freeText}
            maxlength="100"
            placeholder=${C("plan.free_text_example")}
            @input=${d=>{this.freeText=d.target.value,this.freeText&&(this.recipeId=null)}}
          />
        </label>
        <button class="btn btn--primary" ?disabled=${!s}>${C("plan.save")}</button>
        ${n.length>0&&this.entry&&this.entry.date>=x(new Date)?i`<button type="button" class="btn" @click=${()=>this.open({type:"shopping",ingredients:n})}>${C("plan.add_missing")} (${n.length})</button>`:o}
        <div class="btn-row btn-row--center">
          ${A?i`<button type="button" class="btn btn--small" @click=${()=>this.open({type:"detail",id:A.id,servings:this.entry?.servings})}>${C("plan.show_recipe")}</button>`:o}
          ${this.entry?i`<button
                type="button"
                class="btn btn--small btn--danger"
                @click=${()=>{this.store.removePlanEntry(this.entry.id).catch(()=>{}),this.close()}}
              >
                ${C("plan.remove")}
              </button>`:o}
        </div>
      </form>
    </fp-sheet>`}};l([f({attribute:!1})],M1.prototype,"date",2),l([f({attribute:!1})],M1.prototype,"slot",2),l([f({attribute:!1})],M1.prototype,"entry",2),l([p()],M1.prototype,"recipeId",2),l([p()],M1.prototype,"freeText",2),l([p()],M1.prototype,"query",2),l([p()],M1.prototype,"servings",2);var N1=class extends z1{constructor(){super(...arguments);this.recipeId="";this.initialServings=null;this.servings=4}connectedCallback(){super.connectedCallback(),this.servings=this.initialServings??this.store.recipe(this.recipeId)?.servings??4}render(){let C=this.t,H=this.store.recipe(this.recipeId);if(!H)return o;let e=b2(H.ingredients,H.servings,this.servings),L=(H.instructions??"").split(`
`).map(t=>t.trim()).filter(Boolean);return i`<fp-sheet .heading=${H.title} .closeLabel=${C("common.close")}>
      <div class="stack stack--wide">
        <div class="recipe-hero">
          <span class="recipe-hero__emoji" aria-hidden="true">${H.emoji}</span>
          ${H.prep_minutes?i`<span class="recipe-hero__meta">${c(m2)} ${C("recipes.minutes",{n:H.prep_minutes})}</span>`:o}
          <button
            type="button"
            class="icon-btn heart ${H.is_favorite?"heart--on":""}"
            aria-pressed=${H.is_favorite?"true":"false"}
            aria-label=${C(H.is_favorite?"recipes.favorite_remove":"recipes.favorite_add")}
            @click=${()=>this.store.setFavorite(H.id,!H.is_favorite).catch(()=>{})}
          >
            ${c(H.is_favorite?y5:w5)}
          </button>
        </div>
        <section class="stack">
          <div class="section-head">
            <h3 class="section-title">${C("recipes.ingredients")}</h3>
            ${this.stepper(this.servings,t=>this.servings=t,C("plan.servings"))}
          </div>
          <p class="help-text">${C("recipes.servings_count",{n:this.servings})}</p>
          <ul class="ingredient-list">
            ${e.map(t=>i`<li><span class="ingredient-list__qty">${C2(t.amount,t.unit)}</span><span>${t.name}</span></li>`)}
          </ul>
        </section>
        ${L.length?i`<section class="stack"><h3 class="section-title">${C("recipes.steps")}</h3><ol class="steps">${L.map(t=>i`<li>${t}</li>`)}</ol></section>`:o}
        ${H.source_url?i`<a class="link-btn" href=${H.source_url} target="_blank" rel="noreferrer noopener">${c(_5)} ${C("recipes.source")}</a>`:o}
        <div class="stack">
          <button type="button" class="btn btn--primary" ?disabled=${e.length===0} @click=${()=>this.open({type:"shopping",ingredients:e})}>
            ${c(V1)} ${C("recipes.to_shopping")}
          </button>
          <button type="button" class="btn btn--quiet" @click=${()=>this.open({type:"editor",id:H.id})}>${c(r1)} ${C("recipes.edit")}</button>
        </div>
      </div>
    </fp-sheet>`}};l([f({attribute:!1})],N1.prototype,"recipeId",2),l([f({attribute:!1})],N1.prototype,"initialServings",2),l([p()],N1.prototype,"servings",2);var U=class extends z1{constructor(){super(...arguments);this.recipeId=null;this.summary="";this.emoji=K5[0];this.servings=4;this.minutes="";this.ingredientText="";this.instructions="";this.sourceUrl="";this.busy=!1;this.importUrl="";this.importState=null;this.input=C=>H=>C(H.target.value)}connectedCallback(){super.connectedCallback();let C=this.store.recipe(this.recipeId);C&&(this.summary=C.title,this.emoji=C.emoji,this.servings=C.servings,this.minutes=C.prep_minutes?String(C.prep_minutes):"",this.ingredientText=g0(C.ingredients),this.instructions=C.instructions??"",this.sourceUrl=C.source_url??"")}async importRecipe(){this.importState="busy";try{let C=await this.store.importRecipe(this.importUrl.trim());this.summary=C.title,this.emoji=w0(C.title),C.servings&&(this.servings=C.servings),this.minutes=C.prep_minutes?String(C.prep_minutes):"",this.ingredientText=C.ingredients.join(`
`),this.instructions=C.steps.join(`
`),this.sourceUrl=C.source_url,this.importState="done"}catch(C){let H=C.code??"fetch_failed";this.importState=["no_recipe","bad_url","not_public","too_large"].includes(H)?H:"fetch_failed"}}async save(C){if(C.preventDefault(),!!this.summary.trim()){this.busy=!0;try{let H=Number(this.minutes),e=await this.store.saveRecipe({...this.recipeId?{id:this.recipeId}:{},title:this.summary.trim(),emoji:this.emoji,servings:this.servings,prep_minutes:H>=1&&H<=1440?Math.round(H):null,ingredients:S0(this.ingredientText),instructions:this.instructions.trim()||null,source_url:/^https?:\/\//.test(this.sourceUrl.trim())?this.sourceUrl.trim():null});e&&this.open({type:"detail",id:e.id})}catch{}finally{this.busy=!1}}}async deleteRecipe(){let C=this.store.recipe(this.recipeId);if(!(!C||!confirm(this.t("recipes.delete_confirm",{title:C.title}))))try{await this.store.deleteRecipe(C.id),this.close()}catch{}}render(){let C=this.t,H=this.store.recipe(this.recipeId);return i`<fp-sheet .heading=${C(H?"recipes.edit_title":"recipes.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${H?o:i`<div class="field import-box">
              <label class="field__label" for="recipe-import">${C("recipes.import.label")}</label>
              <div class="shopping-input">
                <input id="recipe-import" class="input" type="url" inputmode="url" .value=${this.importUrl} placeholder=${C("recipes.import.placeholder")} @input=${this.input(e=>this.importUrl=e)} />
                <button type="button" class="btn btn--small" ?disabled=${!this.importUrl.trim()||this.importState==="busy"} @click=${this.importRecipe}>
                  ${c(O5)} ${C(this.importState==="busy"?"recipes.import.busy":"recipes.import.submit")}
                </button>
              </div>
              ${this.importState==="done"?i`<p class="help-text" role="status">${C("recipes.import.done")}</p>`:o}
              ${this.importState&&!["busy","done"].includes(this.importState)?i`<p class="error-text" role="alert">${C(`recipes.import.error.${this.importState}`)}</p>`:o}
            </div>`}
        <label class="field">
          <span class="field__label">${C("recipes.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="100" required @input=${this.input(e=>this.summary=e)} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${C("recipes.field.emoji")}</legend>
          <div class="avatar-grid">
            ${K5.map(e=>i`<label class="avatar-option">
                <input type="radio" name="emoji" .checked=${this.emoji===e} @change=${()=>this.emoji=e} aria-label=${e} />
                <span aria-hidden="true">${e}</span>
              </label>`)}
          </div>
        </fieldset>
        <div class="field-row">
          <div class="field"><span class="field__label">${C("recipes.field.servings")}</span>${this.stepper(this.servings,e=>this.servings=e,C("recipes.field.servings"))}</div>
          <label class="field">
            <span class="field__label">${C("recipes.field.minutes")}</span>
            <input class="input input--short" type="number" inputmode="numeric" min="1" max="1440" .value=${this.minutes} @input=${this.input(e=>this.minutes=e)} />
          </label>
        </div>
        <label class="field">
          <span class="field__label">${C("recipes.field.ingredients")}</span>
          <span class="help-text" id="ingredients-help">${C("recipes.field.ingredients_help")}</span>
          <textarea class="input textarea" rows="7" aria-describedby="ingredients-help" .value=${this.ingredientText} @input=${this.input(e=>this.ingredientText=e)}></textarea>
        </label>
        <label class="field">
          <span class="field__label">${C("recipes.field.steps")}</span>
          <span class="help-text" id="steps-help">${C("recipes.field.steps_help")}</span>
          <textarea class="input textarea" rows="6" maxlength="10000" aria-describedby="steps-help" .value=${this.instructions} @input=${this.input(e=>this.instructions=e)}></textarea>
        </label>
        <label class="field">
          <span class="field__label">${C("recipes.field.source")}</span>
          <input class="input" type="url" inputmode="url" maxlength="500" placeholder="https://" .value=${this.sourceUrl} @input=${this.input(e=>this.sourceUrl=e)} />
        </label>
        ${this.store.error?i`<p class="error-text" role="alert">${C("recipes.error")}</p>`:o}
        <button class="btn btn--primary" ?disabled=${!this.summary.trim()||this.busy}>${C("recipes.save")}</button>
        ${H?i`<button type="button" class="btn btn--danger" @click=${this.deleteRecipe}>${c(z)} ${C("recipes.delete")}</button>`:o}
      </form>
    </fp-sheet>`}};l([f({attribute:!1})],U.prototype,"recipeId",2),l([p()],U.prototype,"summary",2),l([p()],U.prototype,"emoji",2),l([p()],U.prototype,"servings",2),l([p()],U.prototype,"minutes",2),l([p()],U.prototype,"ingredientText",2),l([p()],U.prototype,"instructions",2),l([p()],U.prototype,"sourceUrl",2),l([p()],U.prototype,"busy",2),l([p()],U.prototype,"importUrl",2),l([p()],U.prototype,"importState",2);var W1=class extends z1{constructor(){super(...arguments);this.ingredients=[];this.selected=new Set;this.busy=!1}get openNames(){return new Set(this.store.shopping.filter(C=>!C.checked).map(C=>C.name.toLowerCase()))}connectedCallback(){super.connectedCallback();let C=this.openNames;this.selected=new Set(this.ingredients.flatMap((H,e)=>Y5(H)||C.has(H.name.toLowerCase())?[]:[e]))}toggle(C){let H=new Set(this.selected);H.has(C)?H.delete(C):H.add(C),this.selected=H}async submit(){let C=this.ingredients.filter((H,e)=>this.selected.has(e)).map(J5);this.busy=!0;try{await this.store.addEntries(C,"merge"),this.say(this.t("to_shopping.done",{n:C.length})),this.close()}catch{}finally{this.busy=!1}}render(){let C=this.t,H=this.openNames;return i`<fp-sheet .heading=${C("to_shopping.title")} .closeLabel=${C("common.close")}>
      <div class="stack">
        ${this.ingredients.length===0?i`<p class="help-text">${C("to_shopping.nothing")}</p>`:i`<p class="help-text">${C("to_shopping.text")}</p>
              <ul class="item-list">
                ${this.ingredients.map((e,L)=>{let t=J5(e);return i`<li class="item ${this.selected.has(L)?"":"item--skipped"}">
                    <button type="button" class="check" aria-pressed=${this.selected.has(L)?"true":"false"} aria-label=${q5(e)} @click=${()=>this.toggle(L)}>${c(j)}</button>
                    <span class="item__body item__body--static">
                      <span class="item__name">${t.name}</span>
                      ${t.quantity?i`<span class="item__qty">${t.quantity}</span>`:o}
                      ${H.has(e.name.toLowerCase())?i`<span class="item__note">${C("to_shopping.already")}</span>`:o}
                    </span>
                  </li>`})}
              </ul>
              <button type="button" class="btn btn--primary" ?disabled=${this.selected.size===0||this.busy} @click=${this.submit}>
                ${C("to_shopping.submit",{n:this.selected.size})}
              </button>`}
        <button type="button" class="btn btn--quiet" @click=${()=>this.close()}>${C("common.cancel")}</button>
      </div>
    </fp-sheet>`}};l([f({attribute:!1})],W1.prototype,"ingredients",2),l([p()],W1.prototype,"selected",2),l([p()],W1.prototype,"busy",2);var k0="family_planner.meals_view",E7=()=>{try{let r=localStorage.getItem(k0);return r==="recipes"||r==="boxes"?r:"plan"}catch{return"plan"}},L1=class extends w{constructor(){super(...arguments);this.wide=!1;this.view=E7();this.weekStart=T(new Date);this.query="";this.onlyFavorites=!1}setView(C){this.view=C;try{localStorage.setItem(k0,C)}catch{}}say(C){this.message=C,clearInterval(this.messageTimer),this.messageTimer=window.setTimeout(()=>this.message=void 0,4e3)}get language(){return this.store.hass?.language??"de"}entriesBetween(C,H){let e=x(C),L=x(h(C,H-1));return this.store.plan.filter(t=>t.date>=e&&t.date<=L)}missingCount(C,H,e){return!H||C.date<e||H.ingredients.length===0?null:o5(H,C.servings,this.store.shopping).length}listStatus(C){return C===null?o:C===0?i`<span class="list-status list-status--ok">${c(j)} ${this.t("plan.all_on_list")}</span>`:i`<span class="list-status">${c(V1)} ${this.t("plan.missing",{n:C})}</span>`}weekIngredients(C,H){return X5(C.filter(e=>e.date>=H&&this.store.recipe(e.recipe_id)).map(e=>{let L=this.store.recipe(e.recipe_id);return b2(L.ingredients,L.servings,e.servings??L.servings)}))}async copyLastWeek(){try{let C=await this.store.copyWeek(x(h(this.weekStart,-7)),x(this.weekStart));this.say(C?this.t("plan.copied",{n:C}):this.t("plan.copy_nothing"))}catch{}}lunchAwayLine(C){let H=this.t,e=this.store.canManage,L=()=>this.sheet={type:"lunch-away"};if(!C.weekdays.length)return e?i`<button type="button" class="link-btn kita-line" @click=${L}>🏫 ${H("plan.kita_setup")}</button>`:o;let t=U2(C.weekdays,this.language);return i`<p class="kita-line">
      🏫 ${H("plan.kita_days",{days:t})}
      ${e?i`<button type="button" class="link-btn" @click=${L}>${H("plan.kita_change")}</button>`:o}
    </p>`}planView(){let C=this.t,H=x(new Date),e=T(new Date),L=Array.from({length:7},(u,S)=>h(this.weekStart,S)),t=this.entriesBetween(this.weekStart,7),M=this.entriesBetween(h(this.weekStart,-7),7),a=new Intl.DateTimeFormat(this.language,{weekday:"long"}),A=new Intl.DateTimeFormat(this.language,{day:"numeric",month:"numeric"}),n=C("plan.week_of",{date:new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(this.weekStart)}),s=(u,S)=>t.find(b=>b.date===u&&b.slot===S),d=this.store.data?.family.lunch_away??i1,m=d.weekdays.length?this.store.knownEvents(this.weekStart,h(this.weekStart,7)):[],v=u=>e5(u,m,d),g=(u,S)=>this.sheet={type:"slot",date:u,slot:S,entry:s(u,S)},y=i`<div class="week-grid" role="table" aria-label=${n}>
      <div class="week-grid__corner" role="columnheader"></div>
      ${L.map(u=>{let S=x(u);return i`<div role="columnheader" class="week-grid__day ${S===H?"week-grid__day--today":""} ${S<H?"week-grid__day--past":""}">
          <strong>${a.format(u)}</strong><span>${A.format(u)}</span>
          ${S===H?i`<span class="badge">${C("plan.today")}</span>`:o}
          ${v(u).closed?i`<span class="kita-note">${v(u).closed}</span>`:o}
        </div>`})}
      ${f2.map(u=>{let S=C(`plan.slot.${u}`);return i`<div role="rowheader" class="week-grid__slot">${S}</div>
          ${L.map(b=>{let D=x(b),E=s(D,u),G=this.store.recipe(E?.recipe_id),H1=u==="lunch"?v(b):{away:!1,closed:null},E0=["week-cell",E?"week-cell--filled":"week-cell--empty",!E&&H1.away?"week-cell--away":"",!E&&H1.closed?"week-cell--closed":"",D===H?"week-cell--today":"",D<H?"week-cell--past":""].join(" "),I0=E?`${a.format(b)}, ${S}: ${E.title}`:`${a.format(b)}: ${C("plan.plan_slot",{slot:S})}`;return i`<button type="button" role="cell" class=${E0} aria-label=${I0} @click=${()=>g(D,u)}>
              ${E?i`<span class="week-cell__emoji" aria-hidden="true">${G?.emoji??"🍽️"}</span>
                    <span class="week-cell__title">${E.title}</span>
                    <span class="week-cell__meta">
                      ${G?i`<span>${C("recipes.servings_count",{n:E.servings??G.servings})}</span>`:o}
                      ${this.listStatus(this.missingCount(E,G,H))}
                    </span>`:H1.away?i`<span class="kita-slot">🏫 ${C("plan.kita")}</span>`:H1.closed?i`${c(_)}<span class="kita-slot kita-slot--closed">${C("plan.kita_closed")}</span>`:c(_)}
            </button>`})}`})}
    </div>`,F=i`<ol class="day-list">
      ${L.map(u=>{let S=x(u);return i`<li class="day ${S===H?"day--today":""} ${S<H?"day--past":""}">
          <h3 class="day__head">
            <span>${a.format(u)}</span><span class="day__date">${A.format(u)}</span>
            ${S===H?i`<span class="badge">${C("plan.today")}</span>`:o}
            ${v(u).closed?i`<span class="kita-note">${v(u).closed}</span>`:o}
          </h3>
          ${f2.map(b=>{let D=s(S,b),E=this.store.recipe(D?.recipe_id),G=C(`plan.slot.${b}`),H1=b==="lunch"?v(u):{away:!1,closed:null};return i`<button
              type="button"
              class="slot ${D?"":"slot--empty"} ${!D&&H1.away?"slot--away":""} ${!D&&H1.closed?"slot--closed":""}"
              @click=${()=>g(S,b)}
            >
              <span class="slot__label">${G}</span>
              ${!D&&H1.away?i`<span class="slot__meal slot__meal--empty">🏫 ${C("plan.kita")}</span>`:!D&&H1.closed?i`<span class="slot__meal slot__meal--empty">${c(_)} ${C("plan.kita_closed_plan")}</span>`:D?i`<span class="slot__meal">
                    <span class="slot__emoji" aria-hidden="true">${E?.emoji??"🍽️"}</span>
                    <span class="slot__text"><span class="slot__title">${D.title}</span>${this.listStatus(this.missingCount(D,E,H))}</span>
                  </span>`:i`<span class="slot__meal slot__meal--empty">${c(_)} ${C("plan.plan_slot",{slot:G})}</span>`}
            </button>`})}
        </li>`})}
    </ol>`;return i`<div class="stack">
      <div class="week-nav">
        <button type="button" class="icon-btn" aria-label=${C("plan.prev_week")} @click=${()=>this.weekStart=h(this.weekStart,-7)}>${c(p1)}</button>
        <div class="week-nav__label">
          <strong>${n}</strong>
          ${x(this.weekStart)===x(e)?o:i`<button type="button" class="link-btn" @click=${()=>this.weekStart=e}>${C("plan.this_week")}</button>`}
        </div>
        <button type="button" class="icon-btn" aria-label=${C("plan.next_week")} @click=${()=>this.weekStart=h(this.weekStart,7)}>${c(I)}</button>
      </div>
      ${this.lunchAwayLine(d)}
      ${this.wide?y:F}
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.sheet={type:"shopping",ingredients:this.weekIngredients(t,H)}}>
          ${c(V1)} ${C("plan.week_to_shopping")}
        </button>
        ${M.length>0&&x(L[6])>=H?i`<button type="button" class="btn btn--quiet" @click=${this.copyLastWeek}>${c(g5)} ${C("plan.copy_last_week")}</button>`:o}
      </div>
    </div>`}recipesView(){let C=this.t,H=this.store.recipes;if(H.length===0)return i`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--meals" aria-hidden="true">📖</span>
        <h2>${C("recipes.empty_title")}</h2>
        <p>${C("recipes.empty_text")}</p>
        <button type="button" class="btn btn--primary" @click=${()=>this.sheet={type:"editor",id:null}}>${c(_)} ${C("recipes.new")}</button>
      </div>`;let e=this.query.trim().toLowerCase(),L=H.filter(t=>(!e||t.title.toLowerCase().includes(e))&&(!this.onlyFavorites||t.is_favorite)).sort((t,M)=>Number(M.is_favorite)-Number(t.is_favorite)||t.title.localeCompare(M.title));return i`<div class="stack">
      <div class="shopping-input">
        <input class="input" type="search" .value=${this.query} placeholder=${C("recipes.search")} aria-label=${C("recipes.search")} @input=${t=>this.query=t.target.value} />
        <button type="button" class="icon-btn icon-btn--primary" aria-label=${C("recipes.new")} @click=${()=>this.sheet={type:"editor",id:null}}>${c(_)}</button>
      </div>
      <div class="segments segments--inline" role="radiogroup" aria-label=${C("recipes.filter.all")}>
        ${[!1,!0].map(t=>i`<label class="segment">
            <input type="radio" name="recipe-filter" .checked=${this.onlyFavorites===t} @change=${()=>this.onlyFavorites=t} />
            <span>${t?`❤️ ${C("recipes.filter.favorites")}`:C("recipes.filter.all")}</span>
          </label>`)}
      </div>
      ${L.length===0?i`<p class="help-text">${this.onlyFavorites&&!e?C("recipes.no_favorites"):C("recipes.none_found",{query:this.query})}</p>`:o}
      <ul class="recipe-grid">
        ${X(L,t=>t.id,t=>i`<li>
            <button type="button" class="recipe-card" @click=${()=>this.sheet={type:"detail",id:t.id}}>
              <span class="recipe-card__emoji" aria-hidden="true">${t.emoji}</span>
              ${t.is_favorite?i`<span class="recipe-card__heart" aria-label=${C("recipes.filter.favorites")}>❤️</span>`:o}
              <span class="recipe-card__title">${t.title}</span>
              ${t.prep_minutes?i`<span class="recipe-card__meta">${c(m2)} ${C("recipes.minutes",{n:t.prep_minutes})}</span>`:o}
            </button>
          </li>`)}
      </ul>
    </div>`}render(){let C=this.t,H=this.store;return i`<div class="stack stack--wide">
        <header class="page-head"><h1>${C("meals.title")}</h1></header>
        <div class="segments" role="radiogroup" aria-label=${C("meals.title")}>
          ${["plan","recipes","boxes"].map(e=>i`<label class="segment">
              <input type="radio" name="meals-view" .checked=${this.view===e} @change=${()=>this.setView(e)} />
              <span>${C(`meals.view.${e}`)}</span>
            </label>`)}
        </div>
        ${this.message?i`<div class="notice" role="status"><p>${this.message}</p></div>`:o}
        ${H.error?i`<div class="notice notice--error" role="alert">
              <p>${C("recipes.error")} (${H.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>H.dismissError()}>${C("common.ok")}</button>
            </div>`:o}
        ${this.view==="plan"?this.planView():this.view==="recipes"?this.recipesView():i`<fp-lunchbox-view
                .store=${H}
                .t=${C}
                ?wide=${this.wide}
                @open-sheet=${e=>this.sheet=e.detail}
                @message=${e=>this.say(e.detail)}
              ></fp-lunchbox-view>`}
      </div>
      ${this.sheetElement()}`}sheetElement(){let C=this.sheet;if(!C)return o;let H=this.store,e=this.t,L={open:M=>this.sheet=M.detail,message:M=>this.say(M.detail),closed:()=>this.sheet=void 0},t;return C.type==="slot"?t=i`<fp-plan-slot-sheet .store=${H} .t=${e} .date=${C.date} .slot=${C.slot} .entry=${C.entry} @open-sheet=${L.open} @message=${L.message} @closed=${L.closed}></fp-plan-slot-sheet>`:C.type==="detail"?t=i`<fp-recipe-detail .store=${H} .t=${e} .recipeId=${C.id} .initialServings=${C.servings??null} @open-sheet=${L.open} @message=${L.message} @closed=${L.closed}></fp-recipe-detail>`:C.type==="editor"?t=i`<fp-recipe-editor .store=${H} .t=${e} .recipeId=${C.id} @open-sheet=${L.open} @message=${L.message} @closed=${L.closed}></fp-recipe-editor>`:C.type==="lunch-away"?t=i`<fp-lunch-away-sheet .store=${H} .t=${e} @closed=${L.closed}></fp-lunch-away-sheet>`:t=i`<fp-to-shopping-sheet .store=${H} .t=${e} .ingredients=${C.ingredients} @open-sheet=${L.open} @message=${L.message} @closed=${L.closed}></fp-to-shopping-sheet>`,e1(C,t)}};L1.styles=[k,B,y1,Z`:host { display: block; }`],l([f({type:Boolean})],L1.prototype,"wide",2),l([p()],L1.prototype,"view",2),l([p()],L1.prototype,"weekStart",2),l([p()],L1.prototype,"sheet",2),l([p()],L1.prototype,"message",2),l([p()],L1.prototype,"query",2),l([p()],L1.prototype,"onlyFavorites",2);var U1=[{id:"produce",emoji:"🥕"},{id:"bakery",emoji:"🥖"},{id:"dairy",emoji:"🧀"},{id:"meat_fish",emoji:"🥩"},{id:"pantry",emoji:"🥫"},{id:"frozen",emoji:"🧊"},{id:"sweets",emoji:"🍫"},{id:"drinks",emoji:"🧃"},{id:"toiletries",emoji:"🧴"},{id:"household",emoji:"🧽"},{id:"other",emoji:"🛒"}],H2=r=>(U1.find(V=>V.id===r)??U1[U1.length-1]).emoji,C3=r=>{let V=U1.findIndex(C=>C.id===r);return V===-1?U1.length:V};var I7=10,J=class extends w{constructor(){super(...arguments);this.input="";this.copied=!1;this.syncOpen=!1;this.editChips=!1;this.editName="";this.editQuantity="";this.editCategory="other"}get open(){return this.store.shopping.filter(C=>!C.checked).sort((C,H)=>C.created_at.localeCompare(H.created_at))}get trolley(){return this.store.shopping.filter(C=>C.checked).sort((C,H)=>(H.checked_at??"").localeCompare(C.checked_at??""))}groups(C){let H=new Map;for(let e of C)H.set(e.category,[...H.get(e.category)??[],e]);return[...H.entries()].sort(([e],[L])=>C3(e)-C3(L))}chips(C,H){let e=new Set(C.map(t=>t.name.toLowerCase())),L=t=>H&&t.key.startsWith(H)?1:0;return this.store.suggestions.filter(t=>!e.has(t.key)&&(!H||t.key.includes(H))).sort((t,M)=>L(M)-L(t)||M.use_count-t.use_count).slice(0,I7)}submit(C){C.preventDefault();let H=this.input.trim();H&&(this.input="",this.store.addText(H).catch(()=>{this.input=H}))}pickChip(C){let{quantity:H}=j5(this.input);this.input="",this.store.addEntries([{name:C.name,quantity:H,category:C.category}]).catch(()=>{})}async share(C){let H=[this.t("shopping.title"),...C.flatMap(([e,L])=>["",`${H2(e)} ${this.t(`category.${e}`)}`,...L.map(t=>`– ${t.name}${t.quantity?` (${t.quantity})`:""}`)])].join(`
`);if(navigator.share){navigator.share({text:H}).catch(()=>{});return}try{await navigator.clipboard.writeText(H),this.copied=!0,setTimeout(()=>this.copied=!1,2e3)}catch{}}edit(C){this.editing=C,this.editName=C.name,this.editQuantity=C.quantity??"",this.editCategory=C.category}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}saveEdit(C){C.preventDefault();let H=this.editing;!H||!this.editName.trim()||(this.store.updateItem(H.id,{name:this.editName.trim(),quantity:this.editQuantity.trim()||null,category:this.editCategory}).catch(()=>{}),this.closeSheet())}row(C,H){let e=this.t;return i`
      <li class="item ${C.checked?"item--checked":""}">
        <button
          type="button"
          class="check"
          aria-pressed=${C.checked?"true":"false"}
          aria-label=${e(C.checked?"shopping.uncheck":"shopping.check",{name:C.name})}
          @click=${()=>this.store.toggle(C)}
        >
          ${c(j)}
        </button>
        <button type="button" class="item__body" @click=${()=>this.edit(C)}>
          <span class="item__name">${C.name}</span>
          ${C.quantity?i`<span class="item__qty">${C.quantity}</span>`:o}
        </button>
        ${H?i`<span class="item__who" title=${e("shopping.added_by",{name:H.name})}>
              <fp-avatar .member=${H} size="xs"></fp-avatar>
            </span>`:o}
      </li>
    `}editSheet(){let C=this.t,H=this.editing;if(!H)return o;let e=this.store.suggestions.some(L=>L.key===H.name.toLowerCase());return i`
      <fp-sheet .heading=${C("shopping.edit")} .closeLabel=${C("common.close")} @closed=${()=>this.editing=void 0}>
        <form class="stack" @submit=${this.saveEdit}>
          <label class="field">
            <span class="field__label">${C("shopping.name")}</span>
            <input class="input" .value=${this.editName} maxlength="80" @input=${L=>this.editName=L.target.value} />
          </label>
          <label class="field">
            <span class="field__label">${C("shopping.quantity")}</span>
            <input
              class="input"
              .value=${this.editQuantity}
              maxlength="30"
              placeholder=${C("shopping.quantity_example")}
              @input=${L=>this.editQuantity=L.target.value}
            />
          </label>
          <fieldset class="field">
            <legend class="field__label">${C("shopping.category")}</legend>
            <div class="category-grid">
              ${U1.map(L=>i`
                  <label class="category-option">
                    <input type="radio" name="category" .checked=${this.editCategory===L.id} @change=${()=>this.editCategory=L.id} />
                    <span><span aria-hidden="true">${L.emoji}</span>${C(`category.${L.id}`)}</span>
                  </label>
                `)}
            </div>
          </fieldset>
          <button class="btn btn--primary" ?disabled=${!this.editName.trim()}>${C("shopping.save")}</button>
          <div class="btn-row btn-row--center">
            <button
              type="button"
              class="btn btn--danger btn--small"
              @click=${()=>{this.store.removeItem(H.id).catch(()=>{}),this.closeSheet()}}
            >
              ${c(z)} ${C("shopping.delete")}
            </button>
            ${e?i`<button
                  type="button"
                  class="btn btn--quiet btn--small"
                  @click=${()=>{this.store.forgetSuggestion(H.name.toLowerCase()).catch(()=>{}),this.closeSheet()}}
                >
                  ${c(P5)} ${C("shopping.forget")}
                </button>`:o}
          </div>
        </form>
      </fp-sheet>
    `}render(){let C=this.t,H=this.store,e=this.open,L=this.trolley,t=this.groups(e),M=j5(this.input).name.toLowerCase(),a=this.chips(e,M);return i`
      <div class="stack stack--wide">
        <header class="page-head">
          <div>
            <h1>${C("shopping.title")}</h1>
            ${e.length?i`<p class="page-head__info">${C("shopping.open_count",{n:e.length})}</p>`:o}
            ${this.store.shoppingSyncName?i`<p class="page-head__sync">${c(I2)} ${C("shopping.sync.active",{name:this.store.shoppingSyncName})}</p>`:o}
          </div>
          <span class="page-head__actions">
          ${this.store.canManage?i`<button type="button" class="icon-btn" aria-label=${C("shopping.sync.title")} @click=${()=>this.syncOpen=!0}>${c(I2)}</button>`:o}
          ${e.length?i`<button
                type="button"
                class="icon-btn"
                @click=${()=>this.share(t)}
                aria-label=${this.copied?C("shopping.copied"):C("shopping.share")}
              >
                ${c(this.copied?j:$5)}
              </button>`:o}
          </span>
        </header>
        ${this.syncOpen?i`<fp-shopping-sync .store=${this.store} .t=${this.t} @closed=${()=>this.syncOpen=!1}></fp-shopping-sync>`:o}

        <div class="stack">
          <form class="shopping-input" @submit=${this.submit}>
            <input
              class="input"
              .value=${this.input}
              placeholder=${C("shopping.input")}
              aria-label=${C("shopping.input")}
              aria-describedby="shopping-help"
              enterkeyhint="done"
              autocomplete="off"
              maxlength="500"
              @input=${A=>this.input=A.target.value}
            />
            <button class="icon-btn icon-btn--primary" ?disabled=${!this.input.trim()} aria-label=${C("shopping.add")}>
              ${c(_)}
            </button>
          </form>
          <p id="shopping-help" class="help-text">${C("shopping.input_help")}</p>

          ${a.length?i`<div class="chips" role="group" aria-label=${C(M?"shopping.matching":"shopping.frequent")}>
                  ${X(a,A=>A.key,A=>this.editChips?i`<button
                            type="button"
                            class="chip chip--remove"
                            aria-label=${C("shopping.chips.remove",{name:A.name})}
                            @click=${()=>this.store.forgetSuggestion(A.key).catch(()=>{})}
                          >
                            ${A.name}${c(d2)}
                          </button>`:i`<button type="button" class="chip" @click=${()=>this.pickChip(A)}>
                            <span aria-hidden="true">${H2(A.category)}</span>${A.name}
                          </button>`)}
                </div>
                <button type="button" class="link-btn chips-edit" aria-pressed=${this.editChips?"true":"false"} @click=${()=>this.editChips=!this.editChips}>
                  ${C(this.editChips?"shopping.chips.done":"shopping.chips.edit")}
                </button>`:o}
        </div>

        ${H.error?i`<div class="notice notice--error" role="alert">
              <p>${C("shopping.error")}</p>
              <button type="button" class="btn btn--small" @click=${()=>H.dismissError()}>${C("common.ok")}</button>
            </div>`:o}

        ${e.length===0?i`<div class="placeholder placeholder--compact">
              <span class="placeholder__icon tile--shopping" aria-hidden="true">🛒</span>
              <h2>${C("shopping.empty_title")}</h2>
              <p>${C("shopping.empty_text")}</p>
              <p class="help-text">${C("shopping.assist_hint")}</p>
            </div>`:o}

        ${t.map(([A,n])=>i`
            <section class="group">
              <h2 class="group__title"><span aria-hidden="true">${H2(A)}</span>${C(`category.${A}`)}</h2>
              <ul class="item-list">
                ${X(n,s=>s.id,s=>this.row(s,H.member(s.added_by)))}
              </ul>
            </section>
          `)}

        ${L.length?i`<section class="group group--trolley">
              <h2 class="group__title"><span aria-hidden="true">🛒</span>${C("shopping.in_trolley")} (${L.length})</h2>
              <ul class="item-list">
                ${X(L,A=>A.id,A=>this.row(A,H.member(A.checked_by)))}
              </ul>
              <button type="button" class="btn btn--small" @click=${()=>H.clearChecked().catch(()=>{})}>
                ${c(z)} ${C("shopping.clear_checked")}
              </button>
            </section>`:o}
      </div>
      ${this.editSheet()}
    `}};J.styles=[k,Z`
      :host { display: block; }
    `],l([p()],J.prototype,"input",2),l([p()],J.prototype,"editing",2),l([p()],J.prototype,"copied",2),l([p()],J.prototype,"syncOpen",2),l([p()],J.prototype,"editChips",2),l([p()],J.prototype,"editName",2),l([p()],J.prototype,"editQuantity",2),l([p()],J.prototype,"editCategory",2);var N7=["feiertag","holiday","ferien"],W7=["einkauf","einkäufe","shopping","grocer"],z7=["aufgab","task","chore"],_0=/^(\S+@\S+)\s+/;function Y(r){return r.replace(_0,"").trim()||r}function U7(r){return _0.exec(r)?.[1].toLowerCase()??null}var n5=r=>r.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);function $0(r,V){return V.find(C=>{let H=n5(C.name)[0];return!!H&&r.includes(H)})}function P0(r,V){let C=U7(r);return C?$0(n5(C.split("@")[0]),V):void 0}var B0=r=>r.startsWith("famil");function O0(r,V,C={}){let H=Y(r),e=H.toLowerCase(),L=n5(H);if(C.calendar&&N7.some(M=>e.includes(M)))return"holidays";let t=$0(L,V);return t?t.id:L.some(B0)?"family":P0(r,V)?.id??null}var G7=r=>W7.some(V=>Y(r).toLowerCase().includes(V));function Q7(r){let V=n5(Y(r));return V.some(C=>z7.some(H=>C.includes(H)))&&V.some(B0)}function H3(r,V,C,H){let e=[],L=new Set(C.calendars.map(a=>a.entity_id));for(let a of r){if(L.has(a.entity_id))continue;let A=O0(a.name,H,{calendar:!0});A&&e.push({kind:"calendar",entity_id:a.entity_id,name:a.name,owner:A})}let t=new Set([...C.reminders.map(a=>a.entity_id),...C.chores.map(a=>a.entity_id)]),M=new Set(C.chores.map(a=>a.member_id));for(let a of V){if(t.has(a.entity_id)||G7(a.name))continue;if(Q7(a.name)){let n=P0(a.name,H);n&&!M.has(n.id)&&(M.add(n.id),e.push({kind:"chores",entity_id:a.entity_id,name:a.name,owner:n.id}));continue}let A=O0(a.name,H);A&&e.push({kind:"reminders",entity_id:a.entity_id,name:a.name,owner:A})}return e}function T0(r,V){let C={calendars:[...r.calendars],reminders:[...r.reminders],chores:[...r.chores]};for(let H of V){let e=H.owner==="family"||H.owner==="holidays"?null:H.owner;H.kind==="calendar"?C.calendars.push({entity_id:H.entity_id,member_id:e,holidays:H.owner==="holidays"}):H.kind==="reminders"?C.reminders.push({entity_id:H.entity_id,member_id:e}):e&&(C.chores=[...C.chores.filter(L=>L.member_id!==e),{member_id:e,entity_id:H.entity_id}])}return C}function V2(r){return r.holidays?"holidays":r.member_id??"family"}function F0(r,V,C){let H=V==="family"?null:V,e=(s,d=!1)=>V==="family"?s===null||d:s===V&&!d,L=new Set(C.calendars),t=new Set(C.holidays??[]),M=r.calendars.filter(s=>!L.has(s.entity_id)&&!e(s.member_id,s.holidays));for(let s of C.calendars)M.push({entity_id:s,member_id:H,holidays:V==="family"&&t.has(s)});let a=new Set(C.reminders),A=r.reminders.filter(s=>!a.has(s.entity_id)&&!e(s.member_id));for(let s of C.reminders)A.push({entity_id:s,member_id:H});let n=r.chores;return H&&C.chores!==void 0&&(n=n.filter(s=>s.member_id!==H),C.chores&&n.push({member_id:H,entity_id:C.chores})),{calendars:M,reminders:A,chores:n}}var s5=Z`
.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: var(--sp-4);
  align-items: start;
}
.owner-card {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.owner-card--family { border-top: 4px solid var(--accent); }
.owner-card__head { display: flex; align-items: center; gap: var(--sp-3); }
.owner-card__head h2 { font-size: var(--fs-large); }
.owner-card__who { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.owner-card__who span { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.owner-card__family-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--surface-2);
  font-size: 22px;
}
.assign-list { display: flex; flex-direction: column; margin: 0; }
.assign-row {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  gap: 2px var(--sp-2);
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border);
}
.assign-row dt { grid-row: span 2; font-size: 18px; line-height: 1.4; }
.assign-row dd { margin: 0; }
.assign-row__label { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 700; }
.assign-row__value { display: flex; flex-wrap: wrap; gap: 4px var(--sp-2); align-items: center; }
.assign-row__empty { color: var(--ink-soft); }
.tag {
  display: inline-block;
  max-width: 100%;
  padding: 2px var(--sp-2);
  border-radius: var(--r-pill);
  background: var(--surface-2);
  font-weight: 600;
  font-size: 0.9375rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.assign-row--action { grid-template-columns: 26px minmax(0, 1fr) auto; align-items: center; }
.assign-row--action dt { grid-row: auto; }
.owner-card__edit { align-self: flex-start; }
.unused { display: flex; flex-direction: column; gap: var(--sp-2); }
.unused h2 { font-size: var(--fs-large); }
.pick-group { display: flex; flex-direction: column; }
.pick-group h3 { font-size: var(--fs-body); padding-bottom: var(--sp-1); }
.pick-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 2px var(--sp-3);
  align-items: center;
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border);
}
.pick-row input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--accent); }
.pick-row__name { font-weight: 600; overflow-wrap: anywhere; }
.pick-row__hint { grid-column: 2; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.pick-row__opts { grid-column: 2; }
.pick-row__opts .check-row { min-height: 36px; font-weight: 500; }
.pick-select { min-height: 44px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
`;function e3(r){let V=r.data?.own_calendar;return Object.values(r.hass?.states??{}).filter(C=>C.entity_id.startsWith("calendar.")&&C.entity_id!==V).map(C=>({entity_id:C.entity_id,name:String(C.attributes.friendly_name??C.entity_id)})).sort((C,H)=>Y(C.name).localeCompare(Y(H.name)))}function L3(r,V){let C=r.data?.family.shopping_sync;return(V?.lists??[]).filter(H=>H.integration!=="bring"&&H.entity_id!==C).map(H=>({entity_id:H.entity_id,name:H.name})).sort((H,e)=>Y(H.name).localeCompare(Y(e.name)))}function h1(r){let V=r.data?.family;return{calendars:V?.calendars??[],reminders:V?.reminder_lists??[],chores:V?.chore_lists??[]}}var V3=(r,V)=>JSON.stringify(r)===JSON.stringify(V);async function D0(r,V){let C=h1(r);if(V3(C.calendars,V.calendars)||await r.saveCalendars(V.calendars),V3(C.reminders,V.reminders)||await r.setReminderLists(V.reminders),!V3(C.chores,V.chores)){let H=await r.setChoreLists(V.chores);return Object.values(H?.errors??{})[0]}}var G1=class extends w{constructor(){super(...arguments);this.sheetKey=0;this.closed=()=>{this.sheet=void 0,this.loadTargets()}}connectedCallback(){super.connectedCallback(),this.loadTargets()}loadTargets(){this.store.canManage&&this.store.syncTargets().then(C=>this.targets=C).catch(()=>{})}open(C){this.sheetKey++,this.sheet=C}get language(){return this.store.hass?.language??"de"}tags(C,H){let e=new Map(C.map(L=>[L.entity_id,Y(L.name)]));return H.length?H.map(L=>i`<span class="tag" title=${L}>${e.get(L)??L}</span>`):i`<span class="assign-row__empty">–</span>`}row(C,H,e){return i`<div class="assign-row">
      <dt aria-hidden="true">${C}</dt>
      <dd class="assign-row__label">${H}</dd>
      <dd class="assign-row__value">${e}</dd>
    </div>`}memberCard(C,H,e){let L=this.t,t=h1(this.store),M=d=>t.calendars.filter(m=>V2(m)===d).map(m=>m.entity_id),a=t.reminders.filter(d=>d.member_id===C.id).map(d=>d.entity_id),A=t.chores.filter(d=>d.member_id===C.id).map(d=>d.entity_id),n=this.store.birthdays.find(d=>d.member_id===C.id),s=C.role==="child"?L("role.child"):C.user_id?L("settings.linked"):L("role.adult");return i`<section class="owner-card" aria-labelledby=${`owner-${C.id}`}>
      <header class="owner-card__head">
        <fp-avatar .member=${C} size="s"></fp-avatar>
        <div class="owner-card__who">
          <h2 id=${`owner-${C.id}`}>${C.name}</h2>
          <span>${s}</span>
        </div>
      </header>
      <dl class="assign-list">
        ${this.row("📅",L("settings.calendars"),this.tags(H,M(C.id)))}
        ${this.row("🔔",L("settings.reminders"),this.tags(e,a))}
        ${this.row("✅",L("settings.chores"),this.tags(e,A))}
        ${n?this.row("🎂",L("settings.birthday"),new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(new Date(2e3,n.month-1,n.day))):o}
      </dl>
      <button type="button" class="btn btn--small owner-card__edit" @click=${()=>this.open({type:"owner",owner:C.id})}>
        ${c(r1)} ${L("settings.assign")}
      </button>
    </section>`}familyCard(C,H){let e=this.t,L=this.store.data?.family,t=h1(this.store),M=t.calendars.filter(v=>V2(v)==="family").map(v=>v.entity_id),a=t.calendars.filter(v=>v.holidays).map(v=>v.entity_id),A=t.reminders.filter(v=>v.member_id===null).map(v=>v.entity_id),n=L?.shopping_sync,s=(this.targets?.lists??[]).find(v=>v.entity_id===n)?.name,d=L?.lunch_away?.weekdays??[],m=(v,g,y,F)=>i`<div class="assign-row assign-row--action">
      <dt aria-hidden="true">${v}</dt>
      <dd>
        <div class="assign-row__label">${g}</div>
        <div class="assign-row__value">${y}</div>
      </dd>
      <dd><button type="button" class="link-btn" @click=${()=>this.open(F)}>${e("settings.change")}</button></dd>
    </div>`;return i`<section class="owner-card owner-card--family" aria-labelledby="owner-family">
      <header class="owner-card__head">
        <span class="owner-card__family-icon" aria-hidden="true">🏡</span>
        <div class="owner-card__who">
          <h2 id="owner-family">${e("settings.family")}</h2>
          <span>${e("settings.family_hint")}</span>
        </div>
      </header>
      <dl class="assign-list">
        ${this.row("📅",e("settings.shared_calendars"),this.tags(C,M))}
        ${this.row("🎉",e("settings.holidays"),this.tags(C,a))}
        ${this.row("🔔",e("settings.family_reminders"),this.tags(H,A))}
      </dl>
      <button type="button" class="btn btn--small owner-card__edit" @click=${()=>this.open({type:"owner",owner:"family"})}>
        ${c(r1)} ${e("settings.assign")}
      </button>
      <dl class="assign-list">
        ${m("🛒",e("settings.shopping"),n?i`<span class="tag">${Y(s??n)}</span>`:i`<span class="assign-row__empty">${e("settings.off")}</span>`,{type:"shopping"})}
        ${m("🏫",e("settings.kita"),d.length?U2(d,this.language):i`<span class="assign-row__empty">${e("settings.off")}</span>`,{type:"kita"})}
      </dl>
    </section>`}sheetElement(){let C=this.sheet;if(!C)return o;let{store:H,t:e}=this,L;return C.type==="owner"?L=i`<fp-owner-sheet .store=${H} .t=${e} .owner=${C.owner} .targets=${this.targets} @closed=${this.closed}></fp-owner-sheet>`:C.type==="proposals"?L=i`<fp-proposal-sheet .store=${H} .t=${e} .targets=${this.targets} @closed=${this.closed}></fp-proposal-sheet>`:C.type==="shopping"?L=i`<fp-shopping-sync .store=${H} .t=${e} @closed=${this.closed}></fp-shopping-sync>`:L=i`<fp-lunch-away-sheet .store=${H} .t=${e} @closed=${this.closed}></fp-lunch-away-sheet>`,e1(this.sheetKey,L)}render(){let{store:C,t:H}=this;if(!C.canManage)return i`<p class="notice">${H("settings.adults_only")}</p>`;let e=e3(C),L=L3(C,this.targets),t=h1(C),M=this.targets?H3(e,L,t,C.members):[],a=new Set([...t.calendars,...t.reminders,...t.chores].map(n=>n.entity_id)),A=[...e,...L].filter(n=>!a.has(n.entity_id));return i`<div class="stack stack--wide">
        <header class="page-head">
          <h1>${H("settings.title")}</h1>
        </header>
        <p class="help-text">${H("settings.intro")}</p>
        ${M.length?i`<div class="notice hint">
              <p>${H("settings.proposals_hint",{n:M.length})}</p>
              <button type="button" class="btn btn--small btn--primary" @click=${()=>this.open({type:"proposals"})}>${H("settings.proposals_open")}</button>
            </div>`:o}
        <div class="settings-grid">
          ${this.familyCard(e,L)} ${C.members.map(n=>this.memberCard(n,e,L))}
        </div>
        ${A.length&&this.targets?i`<section class="unused">
              <h2>${H("settings.unused")}</h2>
              <p class="help-text">${H("settings.unused_help")}</p>
              <div class="assign-row__value">${A.map(n=>i`<span class="tag" title=${n.entity_id}>${Y(n.name)}</span>`)}</div>
            </section>`:o}
        ${C.error?i`<p class="error-text" role="alert">${H("family.error",{message:C.error})}</p>`:o}
      </div>
      ${this.sheetElement()}`}};G1.styles=[k,B,s5,Z`:host { display: block; }`],l([p()],G1.prototype,"targets",2),l([p()],G1.prototype,"sheet",2);var C1=class extends w{constructor(){super(...arguments);this.owner="family";this.calendars=new Set;this.holidays=new Set;this.reminders=new Set;this.chores="";this.busy=!1}connectedCallback(){super.connectedCallback();let C=h1(this.store),H=this.owner==="family";this.calendars=new Set(C.calendars.filter(e=>H?V2(e)==="family"||e.holidays:V2(e)===this.owner).map(e=>e.entity_id)),this.holidays=new Set(C.calendars.filter(e=>e.holidays).map(e=>e.entity_id)),this.reminders=new Set(C.reminders.filter(e=>e.member_id===(H?null:this.owner)).map(e=>e.entity_id)),this.chores=C.chores.find(e=>e.member_id===this.owner)?.entity_id??""}toggle(C,H,e){let L=new Set(this[C]);e?L.add(H):L.delete(H),this[C]=L}elsewhere(C){if(C===void 0||C===this.owner||this.owner==="family"&&(C==="family"||C==="holidays"))return;if(C==="family")return this.t("settings.now_family");if(C==="holidays")return this.t("settings.now_holidays");let H=this.store.members.find(e=>e.id===C);return H?this.t("settings.now_with",{name:H.name}):void 0}async save(C){C.preventDefault(),this.busy=!0,this.problem=void 0;try{let H=this.owner==="family",e=F0(h1(this.store),this.owner,{calendars:[...this.calendars],holidays:H?[...this.holidays].filter(t=>this.calendars.has(t)):void 0,reminders:[...this.reminders],chores:H?void 0:this.chores||null}),L=await D0(this.store,e);L?this.problem=this.t("chores.lists.failed",{error:L}):this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}render(){let{store:C,t:H}=this,e=this.owner==="family",L=C.members.find(d=>d.id===this.owner),t=h1(C),M=new Map(t.calendars.map(d=>[d.entity_id,V2(d)])),a=new Map(t.reminders.map(d=>[d.entity_id,d.member_id??"family"])),A=e3(C),n=L3(C,this.targets),s=(d,m,v,g=o)=>i`<div class="pick-row">
      <input
        type="checkbox"
        id=${`${d}-${m.entity_id}`}
        .checked=${this[d].has(m.entity_id)}
        @change=${y=>this.toggle(d,m.entity_id,y.target.checked)}
      />
      <label class="pick-row__name" for=${`${d}-${m.entity_id}`}>${Y(m.name)}</label>
      ${v?i`<span class="pick-row__hint">${v}</span>`:o} ${g}
    </div>`;return i`<fp-sheet .heading=${e?H("settings.sheet_family"):H("settings.sheet_member",{name:L?.name??""})} .closeLabel=${H("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${H(e?"settings.sheet_family_help":"settings.sheet_member_help")}</p>
        <div class="pick-group">
          <h3>📅 ${H(e?"settings.shared_calendars":"settings.calendars")}</h3>
          ${A.length===0?i`<p class="help-text">${H("calendar.calendars_none")}</p>`:o}
          ${A.map(d=>s("calendars",d,this.elsewhere(M.get(d.entity_id)),e&&this.calendars.has(d.entity_id)?i`<div class="pick-row__opts">
                    <label class="check-row">
                      <input
                        type="checkbox"
                        .checked=${this.holidays.has(d.entity_id)}
                        @change=${m=>this.toggle("holidays",d.entity_id,m.target.checked)}
                      />
                      ${H("calendar.calendar_holidays")}
                    </label>
                  </div>`:o))}
        </div>
        <div class="pick-group">
          <h3>🔔 ${H(e?"settings.family_reminders":"settings.reminders")}</h3>
          ${this.targets?n.length===0?i`<p class="help-text">${H("reminders.no_lists")}</p>`:n.map(d=>s("reminders",d,this.elsewhere(a.get(d.entity_id)))):i`<p class="help-text">${H("common.loading")}</p>`}
        </div>
        ${e?o:i`<label class="field">
              <span class="field__label">✅ ${H("settings.chores")}</span>
              <span class="help-text">${H("settings.chores_help")}</span>
              <select class="pick-select" @change=${d=>this.chores=d.target.value}>
                <option value="" ?selected=${!this.chores}>${H("chores.lists.none")}</option>
                ${n.map(d=>i`<option value=${d.entity_id} ?selected=${this.chores===d.entity_id}>${Y(d.name)}</option>`)}
              </select>
            </label>`}
        ${this.problem?i`<p class="error-text" role="alert">${this.problem}</p>`:o}
        ${C.error?i`<p class="error-text" role="alert">${H("family.error",{message:C.error})}</p>`:o}
        <button class="btn btn--primary" ?disabled=${this.busy}>${H(this.busy?"settings.saving":"settings.save")}</button>
      </form>
    </fp-sheet>`}};C1.styles=[k,B,s5,Z`:host { display: contents; }`],l([f({attribute:!1})],C1.prototype,"owner",2),l([f({attribute:!1})],C1.prototype,"targets",2),l([p()],C1.prototype,"calendars",2),l([p()],C1.prototype,"holidays",2),l([p()],C1.prototype,"reminders",2),l([p()],C1.prototype,"chores",2),l([p()],C1.prototype,"busy",2),l([p()],C1.prototype,"problem",2);var u1=class extends w{constructor(){super(...arguments);this.found=[];this.skipped=new Set;this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store;this.found=H3(e3(C),L3(C,this.targets),h1(C),C.members)}ownerName(C){return C==="family"?this.t("settings.family"):C==="holidays"?this.t("settings.holidays"):this.store.members.find(H=>H.id===C)?.name??""}async save(C){C.preventDefault(),this.busy=!0,this.problem=void 0;try{let H=this.found.filter(L=>!this.skipped.has(L.kind+L.entity_id)),e=await D0(this.store,T0(h1(this.store),H));e?this.problem=this.t("chores.lists.failed",{error:e}):this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}render(){let C=this.t,H=[["calendar","📅 "+C("settings.calendars")],["reminders","🔔 "+C("settings.reminders")],["chores","✅ "+C("settings.chores")]],e=this.found.length-this.skipped.size;return i`<fp-sheet .heading=${C("settings.proposals_title")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${C("settings.proposals_help")}</p>
        ${H.map(([L,t])=>{let M=this.found.filter(a=>a.kind===L);return M.length?i`<div class="pick-group">
            <h3>${t}</h3>
            ${M.map(a=>{let A=a.kind+a.entity_id;return i`<div class="pick-row">
                <input
                  type="checkbox"
                  id=${A}
                  .checked=${!this.skipped.has(A)}
                  @change=${n=>{let s=new Set(this.skipped);n.target.checked?s.delete(A):s.add(A),this.skipped=s}}
                />
                <label class="pick-row__name" for=${A}>${Y(a.name)}</label>
                <span class="pick-row__hint">→ ${this.ownerName(a.owner)}</span>
              </div>`})}
          </div>`:o})}
        ${this.problem?i`<p class="error-text" role="alert">${this.problem}</p>`:o}
        <button class="btn btn--primary" ?disabled=${this.busy||e===0}>${C("settings.proposals_apply",{n:e})}</button>
      </form>
    </fp-sheet>`}};u1.styles=[k,B,s5,Z`:host { display: contents; }`],l([p()],u1.prototype,"found",2),l([p()],u1.prototype,"skipped",2),l([p()],u1.prototype,"busy",2),l([p()],u1.prototype,"problem",2);var r3=10,R0=8,j7=6,K7={"clear-night":"🌙",cloudy:"☁️",exceptional:"⚠️",fog:"🌫️",hail:"🧊",lightning:"🌩️","lightning-rainy":"⛈️",partlycloudy:"⛅",pouring:"🌧️",rainy:"🌦️",snowy:"❄️","snowy-rainy":"🌨️",sunny:"☀️",windy:"💨","windy-variant":"💨"};function q7(r){return r<11?"greeting.morning":r<18?"greeting.day":"greeting.evening"}var Q1=class extends w{constructor(){super(...arguments);this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.stopForecast()}get weatherEntity(){let C=this.store.hass?.states??{};return Object.keys(C).filter(H=>H.startsWith("weather.")).sort()[0]}stopForecast(){this.unsubscribeForecast?.then(C=>C()).catch(()=>{}),this.unsubscribeForecast=void 0,this.forecastEntity=void 0}ensureForecast(C){let H=this.store.hass;!H||C===this.forecastEntity||(this.stopForecast(),C&&(this.forecastEntity=C,this.unsubscribeForecast=H.connection.subscribeMessage(e=>this.forecast=e.forecast,{type:"weather/subscribe_forecast",entity_id:C,forecast_type:"daily"}),this.unsubscribeForecast.catch(()=>this.forecast=void 0)))}willUpdate(){let C=P(this.now);this.store.loadCalendar(C,h(C,2)),this.ensureForecast(this.weatherEntity)}go(C){this.dispatchEvent(new CustomEvent("navigate",{detail:C,bubbles:!0,composed:!0}))}weather(){let C=this.weatherEntity,H=C?this.store.hass?.states?.[C]:void 0;if(!H||H.state==="unavailable"||H.state==="unknown")return o;let e=H.attributes.temperature,L=H.attributes.temperature_unit??"°",t=this.forecast?.find(n=>x(new Date(n.datetime))===x(this.now))??this.forecast?.[0],a=this.store.hass?.formatEntityState?.(H)??H.state,A=n=>Math.round(n);return i`
      <p class="weather" title=${a}>
        <span aria-hidden="true">${K7[H.state]??"🌡️"}</span>
        ${e!==void 0?i`<strong>${A(e)}${L.startsWith("°")?"°":` ${L}`}</strong>`:o}
        <span>${a}</span>
      </p>
      ${t?.temperature!==void 0&&t.templow!==void 0?i`<p class="weather__range">${this.t("home.weather_range",{min:A(t.templow),max:A(t.temperature)})}</p>`:o}
    `}agenda(C,H,e){let L=this.t,t=this.store.hass?.language??"de";return C.length?i`<ul class="agenda">
      ${C.map(M=>{let a=this.store.member(M.memberIds[0]),A=q2(M,this.now)&&x(H)===x(this.now);return i`<li
          class="agenda__item ${A?"agenda__item--now":""} ${M.holiday?"agenda__item--holiday":""}"
          style=${a&&!M.holiday?`--event-color:${a1(a.color)}`:""}
        >
          <span class="agenda__when">
            ${M.allDay?L("calendar.all_day"):u2(M,H,L,t).split(" – ")[0]}
            ${A?i`<small>${L("calendar.now")}</small>`:o}
          </span>
          <span class="agenda__what">
            <strong>${M.title}</strong>
            ${M.location?i`<span>${M.location}</span>`:o}
          </span>
          ${a?i`<fp-avatar .member=${a} size="s"></fp-avatar>`:i`<span></span>`}
        </li>`})}
    </ul>`:i`<p class="panel__empty">${e}</p>`}render(){let C=this.t,H=this.store,e=H.hass?.language??"de",L=this.now,t=P(L),M=h(t,1),a=H.calendar?.items??[],A=Y1(a.filter(u=>k1(u,t))),n=L.getHours()>=17,s=Y1(a.filter(u=>k1(u,M))),d=H.shopping.filter(u=>!u.checked).sort((u,S)=>u.created_at.localeCompare(S.created_at)),m=H.active,v=x(L),g=f2.flatMap(u=>{let S=H.plan.find(b=>b.date===v&&b.slot===u);return S?[{slot:u,entry:S,recipe:H.recipe(S.recipe_id)}]:[]}),y=H.data?.family.lunch_away??i1,F=y.weekdays.length>0&&!g.some(u=>u.slot==="lunch")&&e5(L,H.knownEvents(P(L),h(P(L),1)),y).away;return i`<div class="home">
      <header class="home-head">
        <div class="home-head__hello">
          <h1>${m?C(q7(L.getHours()),{name:m.name}):C("greeting.anonymous")}</h1>
          <p>${new Intl.DateTimeFormat(e,{weekday:"long",day:"numeric",month:"long"}).format(L)}</p>
        </div>
        <div class="home-head__now">
          <time class="clock" datetime=${L.toISOString()}>
            ${new Intl.DateTimeFormat(e,{hour:"2-digit",minute:"2-digit"}).format(L)}
          </time>
          ${this.weather()}
        </div>
      </header>

      <div class="family-row family-row--compact" role="group" aria-label=${C("switcher.title")}>
        ${H.members.map(u=>i`<button type="button" class="family-row__btn" aria-pressed=${m?.id===u.id?"true":"false"} @click=${()=>H.setActive(u.id)}>
            <fp-avatar .member=${u} size="m" ?active=${m?.id===u.id}></fp-avatar>
            <span>${u.name}</span>
          </button>`)}
      </div>

      <div class="home-grid">
        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--calendar" aria-hidden="true">${c(s2)}</span>
            <h2>${C("home.today")}</h2>
            ${A.length?i`<span class="count-chip">${C("home.events_count",{n:A.length})}</span>`:o}
          </header>
          ${this.agenda(A,t,C("home.nothing_today"))}
          ${n?i`<h3 class="group__title">${C("home.tomorrow")}</h3>
                ${this.agenda(s,M,C("home.nothing_tomorrow"))}`:o}
          <button type="button" class="panel__more" @click=${()=>this.go("kalender")}>${C("home.to_calendar")} ${c(I)}</button>
        </section>

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--meals" aria-hidden="true">${c(p2)}</span>
            <h2>${C("home.meals")}</h2>
          </header>
          ${g.length===0&&!F?i`<p class="panel__empty">${C("home.no_meals")}</p>`:i`<ul class="agenda">
                ${F?i`<li class="agenda__item agenda__item--meal">
                      <span class="agenda__when">${C("plan.slot.lunch")}</span>
                      <span class="agenda__what"><strong>${C("plan.kita")}</strong></span>
                      <span class="agenda__emoji" aria-hidden="true">🏫</span>
                    </li>`:o}
                ${g.map(({slot:u,entry:S,recipe:b})=>i`<li class="agenda__item agenda__item--meal">
                    <span class="agenda__when">${C(`plan.slot.${u}`)}</span>
                    <span class="agenda__what">
                      <strong>${S.title}</strong>
                      ${b?i`<span>${C("recipes.servings_count",{n:S.servings??b.servings})}</span>`:o}
                    </span>
                    <span class="agenda__emoji" aria-hidden="true">${b?.emoji??"🍽️"}</span>
                  </li>`)}
              </ul>`}
          <button type="button" class="panel__more" @click=${()=>this.go("essen")}>${C("home.to_meals")} ${c(I)}</button>
        </section>

        ${this.remindersPanel(L)} ${this.birthdaysPanel(L)} ${this.choresPanel(x(t))} ${this.boxesPanel(L)}

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--shopping" aria-hidden="true">${c(V1)}</span>
            <h2>${C("home.shopping")}</h2>
            ${d.length?i`<span class="count-chip">${C("shopping.open_count",{n:d.length})}</span>`:o}
          </header>
          ${d.length===0?i`<p class="panel__empty">${C("home.list_empty")}</p>`:i`<ul class="tag-list">
                ${d.slice(0,r3).map(u=>i`<li class="tag"><span aria-hidden="true">${H2(u.category)}</span>${u.name}</li>`)}
                ${d.length>r3?i`<li class="tag tag--more">+${d.length-r3}</li>`:o}
              </ul>`}
          <button type="button" class="panel__more" @click=${()=>this.go("einkauf")}>${C("home.to_list")} ${c(I)}</button>
        </section>
      </div>
    </div>`}choresPanel(C){let H=this.t,e=this.store,L=v2(C,e.chores,e.completions,new Set(e.members.map(M=>M.id)),!0),t=L.filter(M=>M.completion).length;return i`<section class="panel">
      <header class="panel__head">
        <span class="panel__icon tile--chores" aria-hidden="true">${c(n2)}</span>
        <h2>${H("home.chores")}</h2>
        ${L.length?i`<span class="count-chip">${t}/${L.length}</span>`:o}
      </header>
      ${L.length===0?i`<p class="panel__empty">${H("home.no_chores")}</p>`:i`<ul class="checklist">
            ${L.slice(0,R0).map(M=>{let a=e.member(M.completion?.completed_by??M.assigneeId),A=!!M.completion;return i`<li>
                <button
                  type="button"
                  class="checklist__row ${A?"checklist__row--done":""}"
                  aria-pressed=${A?"true":"false"}
                  aria-label=${H(A?"chores.uncheck":"chores.check",{title:M.chore.title})}
                  @click=${()=>e.setDone(M.chore,M.date,!A,M.assigneeId).catch(()=>{})}
                >
                  <span class="checklist__box" aria-hidden="true">${c(j)}</span>
                  <span class="checklist__emoji" aria-hidden="true">${M.chore.emoji}</span>
                  <span class="checklist__title">${M.chore.title}</span>
                  ${a?i`<fp-avatar .member=${a} size="xs"></fp-avatar>`:i`<span class="checklist__anyone">${H("chores.anyone")}</span>`}
                </button>
              </li>`})}
          </ul>`}
      <button type="button" class="panel__more" @click=${()=>this.go("aufgaben")}>
        ${L.length>R0?H("home.chores_more",{n:L.length}):H("home.to_chores")} ${c(I)}
      </button>
    </section>`}boxesPanel(C){let H=this.t,e=this.store,L=t5(C),t=Z2(J1(e.lunchboxPlans,L),e.lunchboxItems,L);if(!t.length)return o;let M=h2(L,e.knownEvents(P(L),h(P(L),1)),e.data?.family.lunch_away??i1),a=P(C),A=x(L)===x(a)?H("boxes.today"):x(L)===x(h(a,1))?H("boxes.tomorrow"):new Intl.DateTimeFormat(e.hass?.language??"de",{weekday:"long"}).format(L);return i`<section class="panel">
      <header class="panel__head">
        <span class="panel__icon tile--meals" aria-hidden="true">${c(b5)}</span>
        <h2>${H("home.boxes")}</h2>
        <span class="count-chip">${H("home.boxes_for",{day:A})}</span>
      </header>
      ${M?i`<p class="panel__empty">${H("home.kita_closed",{name:M})}</p>`:i`<ul class="mini-boxes">
        ${t.map(({box:n,rows:s})=>i`<li>
            <strong>${n}</strong>
            ${i5(s).map(d=>i`<span class="mini-boxes__row">
                <span class="mini-boxes__who">
                  ${d.rows.map(m=>e.member(m.member_id)).filter(m=>!!m).map(m=>i`<fp-avatar .member=${m} size="xs"></fp-avatar>`)}
                </span>
                <span>${d.items.map(m=>S2(m).text).join(", ")}</span>
              </span>`)}
          </li>`)}
      </ul>`}
      <button
        type="button"
        class="panel__more"
        @click=${()=>{try{localStorage.setItem("family_planner.meals_view","boxes")}catch{}this.go("essen")}}
      >
        ${H("home.to_boxes")} ${c(I)}
      </button>
    </section>`}dueLabel(C,H){if(!C)return null;let e=this.t,L=this.store.hass?.language??"de",t=C.length===10,M=t?new Date(`${C}T00:00:00`):new Date(C),a=P(M),A=P(H),n=t?"":` ${new Intl.DateTimeFormat(L,{hour:"2-digit",minute:"2-digit"}).format(M)}`,s=t?a<A:M<H;return s?{text:e("reminders.overdue"),overdue:s}:+a==+A?{text:`${e("reminders.today")}${n}`,overdue:s}:+a==+h(A,1)?{text:`${e("reminders.tomorrow")}${n}`,overdue:s}:{text:`${new Intl.DateTimeFormat(L,{weekday:"short",day:"numeric",month:"numeric"}).format(M)}${n}`,overdue:s}}remindersPanel(C){let H=this.t,e=this.store,L=e.canManage;if(!e.reminderLists.length)return L?i`<section class="panel panel--hint">
              <header class="panel__head">
                <span class="panel__icon tile--calendar" aria-hidden="true">${c(R2)}</span>
                <h2>${H("reminders.title")}</h2>
              </header>
              <p class="panel__empty">${H("reminders.setup_text")}</p>
              <button type="button" class="panel__more" @click=${()=>this.openPage("einstellungen")}>${H("reminders.setup")} ${c(I)}</button>
            </section>`:o;let t=e.active??null,M=e.remindersFor(t?.id??null),a=M.slice(0,j7);return i`<section class="panel">
        <header class="panel__head">
          <span class="panel__icon tile--calendar" aria-hidden="true">${c(R2)}</span>
          <h2>${t?H("reminders.title_for",{name:t.name}):H("reminders.title")}</h2>
          ${M.length?i`<span class="count-chip">${M.length}</span>`:o}
        </header>
        ${a.length===0?i`<p class="panel__empty">${H("reminders.none")}</p>`:i`<ul class="checklist">
              ${a.map(({entityId:A,item:n,memberId:s})=>{let d=this.dueLabel(n.due,C),m=!t&&s?e.member(s):void 0;return i`<li>
                  <button
                    type="button"
                    class="checklist__row"
                    aria-label=${H("reminders.complete",{title:n.summary})}
                    @click=${()=>e.completeReminder(A,n.uid).catch(()=>{})}
                  >
                    <span class="checklist__box" aria-hidden="true">${c(j)}</span>
                    <span class="checklist__title">
                      ${n.summary}
                      ${d?i`<span class="reminder-due ${d.overdue?"reminder-due--overdue":""}">${d.text}</span>`:o}
                    </span>
                    ${m?i`<fp-avatar .member=${m} size="xs"></fp-avatar>`:o}
                  </button>
                </li>`})}
            </ul>`}
        ${M.length>a.length?i`<p class="panel__empty">${H("reminders.more",{n:M.length-a.length})}</p>`:o}
      </section>
`}birthdaysPanel(C){let H=this.t,e=this.store,L=H5(e.birthdays,C).filter(t=>t.days<=14);return L.length?i`<section class="panel">
      <header class="panel__head">
        <span class="panel__icon tile--chores" aria-hidden="true">🎂</span>
        <h2>${H("home.birthdays")}</h2>
      </header>
      <ul class="agenda">
        ${L.slice(0,4).map(t=>{let M=e.member(t.birthday.member_id);return i`<li class="agenda__item">
            <span class="agenda__when">${N5(t,H)}</span>
            <span class="agenda__what"><strong>${t0(t,H)}</strong></span>
            ${M?i`<fp-avatar .member=${M} size="xs"></fp-avatar>`:i`<span class="agenda__emoji" aria-hidden="true">🎂</span>`}
          </li>`})}
      </ul>
      <button type="button" class="panel__more" @click=${()=>this.go("familie")}>${H("birthdays.title")} ${c(I)}</button>
    </section>`:o}};Q1.styles=[k,B,M5,Z`
      :host { display: block; }
    `],l([p()],Q1.prototype,"now",2),l([p()],Q1.prototype,"forecast",2);$("fp-avatar",Z1);$("fp-sheet",g1);$("fp-shopping-view",J);$("fp-family-view",s1);$("fp-calendar-view",N);$("fp-today-view",Q1);$("fp-meals-view",L1);$("fp-plan-slot-sheet",M1);$("fp-recipe-detail",N1);$("fp-recipe-editor",U);$("fp-to-shopping-sheet",W1);$("fp-event-editor",R);$("fp-chores-view",K);$("fp-chore-editor",W);$("fp-reward-editor",t1);$("fp-lunchbox-view",_1);$("fp-lunchbox-cell",I1);$("fp-lunchbox-import",x1);$("fp-shopping-sync",v1);$("fp-lunch-away-sheet",O1);$("fp-birthday-list",E1);$("fp-settings-view",G1);$("fp-owner-sheet",C1);$("fp-proposal-sheet",u1);$("family-planner-panel",q);y3("FAMILIENPLANER");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
