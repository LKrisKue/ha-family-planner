/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var p5=Object.defineProperty;var m5=Object.getOwnPropertyDescriptor;var p=(M,H,C,V)=>{for(var L=V>1?void 0:V?m5(H,C):H,e=M.length-1,r;e>=0;e--)(r=M[e])&&(L=(V?r(H,C,L):r(L))||L);return V&&L&&p5(H,C,L),L};var S1=globalThis,h1=S1.ShadowRoot&&(S1.ShadyCSS===void 0||S1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,q1=Symbol(),S2=new WeakMap,d1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==q1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(h1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=S2.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&S2.set(C,H))}return H}toString(){return this.cssText}},h2=M=>new d1(typeof M=="string"?M:M+"",void 0,q1),c=(M,...H)=>{let C=M.length===1?M[0]:H.reduce((V,L,e)=>V+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[e+1],M[0]);return new d1(C,M,q1)},f2=(M,H)=>{if(h1)M.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=S1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,M.appendChild(V)}},j1=h1?M=>M:M=>M instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return h2(C)})(M):M;var{is:l5,defineProperty:v5,getOwnPropertyDescriptor:x5,getOwnPropertyNames:s5,getOwnPropertySymbols:Z5,getPrototypeOf:c5}=Object,f1=globalThis,g2=f1.trustedTypes,u5=g2?g2.emptyScript:"",S5=f1.reactiveElementPolyfillSupport,n1=(M,H)=>M,p1={toAttribute(M,H){switch(H){case Boolean:M=M?u5:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,H){let C=M;switch(H){case Boolean:C=M!==null;break;case Number:C=M===null?null:Number(M);break;case Object:case Array:try{C=JSON.parse(M)}catch{C=null}}return C}},g1=(M,H)=>!l5(M,H),O2={attribute:!0,type:String,converter:p1,reflect:!1,useDefault:!1,hasChanged:g1};Symbol.metadata??=Symbol("metadata"),f1.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=O2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&v5(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:e}=x5(this.prototype,H)??{get(){return this[C]},set(r){this[C]=r}};return{get:L,set(r){let i=L?.call(this);e?.call(this,r),this.requestUpdate(H,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??O2}static _$Ei(){if(this.hasOwnProperty(n1("elementProperties")))return;let H=c5(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(n1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(n1("properties"))){let C=this.properties,V=[...s5(C),...Z5(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(j1(L))}else H!==void 0&&C.push(j1(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return f2(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:p1).toAttribute(C,V.type);this._$Em=H,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let e=V.getPropertyOptions(L),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:p1;this._$Em=L;let i=r.fromAttribute(C,e.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(H,C,V,L=!1,e){if(H!==void 0){let r=this.constructor;if(L===!1&&(e=this[H]),V??=r.getPropertyOptions(H),!((V.hasChanged??g1)(e,C)||V.useDefault&&V.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:e},r){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??C??this[H]),e!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,e]of V){let{wrapped:r}=e,i=this[L];r!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,e,i)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[n1("elementProperties")]=new Map,_[n1("finalized")]=new Map,S5?.({ReactiveElement:_}),(f1.reactiveElementVersions??=[]).push("2.1.2");var Y1=globalThis,b2=M=>M,O1=Y1.trustedTypes,y2=O1?O1.createPolicy("lit-html",{createHTML:M=>M}):void 0,J1="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,C2="?"+$,h5=`<${C2}>`,K=document,l1=()=>K.createComment(""),v1=M=>M===null||typeof M!="object"&&typeof M!="function",H2=Array.isArray,F2=M=>H2(M)||typeof M?.[Symbol.iterator]=="function",X1=`[ 	
\f\r]`,m1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k2=/-->/g,w2=/>/g,G=RegExp(`>|${X1}(?:([^\\s"'>=/]+)(${X1}*=${X1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),B2=/'/g,P2=/"/g,R2=/^(?:script|style|textarea|title)$/i,V2=M=>(H,...C)=>({_$litType$:M,strings:H,values:C}),t=V2(1),_2=V2(2),H3=V2(3),D=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),T2=new WeakMap,Q=K.createTreeWalker(K,129);function $2(M,H){if(!H2(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return y2!==void 0?y2.createHTML(H):H}var D2=(M,H)=>{let C=M.length-1,V=[],L,e=H===2?"<svg>":H===3?"<math>":"",r=m1;for(let i=0;i<C;i++){let a=M[i],n,o,d=-1,m=0;for(;m<a.length&&(r.lastIndex=m,o=r.exec(a),o!==null);)m=r.lastIndex,r===m1?o[1]==="!--"?r=k2:o[1]!==void 0?r=w2:o[2]!==void 0?(R2.test(o[2])&&(L=RegExp("</"+o[2],"g")),r=G):o[3]!==void 0&&(r=G):r===G?o[0]===">"?(r=L??m1,d=-1):o[1]===void 0?d=-2:(d=r.lastIndex-o[2].length,n=o[1],r=o[3]===void 0?G:o[3]==='"'?P2:B2):r===P2||r===B2?r=G:r===k2||r===w2?r=m1:(r=G,L=void 0);let l=r===G&&M[i+1].startsWith("/>")?" ":"";e+=r===m1?a+h5:d>=0?(V.push(n),a.slice(0,d)+J1+a.slice(d)+$+l):a+$+(d===-2?i:l)}return[$2(M,e+(M[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},x1=class M{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let e=0,r=0,i=H.length-1,a=this.parts,[n,o]=D2(H,C);if(this.el=M.createElement(n,V),Q.currentNode=this.el.content,C===2||C===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(L=Q.nextNode())!==null&&a.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let d of L.getAttributeNames())if(d.endsWith(J1)){let m=o[r++],l=L.getAttribute(d).split($),x=/([.?@])?(.*)/.exec(m);a.push({type:1,index:e,name:x[2],strings:l,ctor:x[1]==="."?y1:x[1]==="?"?k1:x[1]==="@"?w1:j}),L.removeAttribute(d)}else d.startsWith($)&&(a.push({type:6,index:e}),L.removeAttribute(d));if(R2.test(L.tagName)){let d=L.textContent.split($),m=d.length-1;if(m>0){L.textContent=O1?O1.emptyScript:"";for(let l=0;l<m;l++)L.append(d[l],l1()),Q.nextNode(),a.push({type:2,index:++e});L.append(d[m],l1())}}}else if(L.nodeType===8)if(L.data===C2)a.push({type:2,index:e});else{let d=-1;for(;(d=L.data.indexOf($,d+1))!==-1;)a.push({type:7,index:e}),d+=$.length-1}e++}}static createElement(H,C){let V=K.createElement("template");return V.innerHTML=H,V}};function q(M,H,C=M,V){if(H===D)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,e=v1(H)?void 0:H._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(M),L._$AT(M,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=q(M,L._$AS(M,H.values),L,V)),H}var b1=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??K).importNode(C,!0);Q.currentNode=L;let e=Q.nextNode(),r=0,i=0,a=V[0];for(;a!==void 0;){if(r===a.index){let n;a.type===2?n=new V1(e,e.nextSibling,this,H):a.type===1?n=new a.ctor(e,a.name,a.strings,this,H):a.type===6&&(n=new B1(e,this,H)),this._$AV.push(n),a=V[++i]}r!==a?.index&&(e=Q.nextNode(),r++)}return Q.currentNode=K,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},V1=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=q(this,H,C),v1(H)?H===A||H==null||H===""?(this._$AH!==A&&this._$AR(),this._$AH=A):H!==this._$AH&&H!==D&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):F2(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==A&&v1(this._$AH)?this._$AA.nextSibling.data=H:this.T(K.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=x1.createElement($2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let e=new b1(L,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(H){let C=T2.get(H.strings);return C===void 0&&T2.set(H.strings,C=new x1(H)),C}k(H){H2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let e of H)L===C.length?C.push(V=new M(this.O(l1()),this.O(l1()),this,this.options)):V=C[L],V._$AI(e),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=b2(H).nextSibling;b2(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},j=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,e){this.type=1,this._$AH=A,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=A}_$AI(H,C=this,V,L){let e=this.strings,r=!1;if(e===void 0)H=q(this,H,C,0),r=!v1(H)||H!==this._$AH&&H!==D,r&&(this._$AH=H);else{let i=H,a,n;for(H=e[0],a=0;a<e.length-1;a++)n=q(this,i[V+a],C,a),n===D&&(n=this._$AH[a]),r||=!v1(n)||n!==this._$AH[a],n===A?H=A:H!==A&&(H+=(n??"")+e[a+1]),this._$AH[a]=n}r&&!L&&this.j(H)}j(H){H===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},y1=class extends j{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===A?void 0:H}},k1=class extends j{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==A)}},w1=class extends j{constructor(H,C,V,L,e){super(H,C,V,L,e),this.type=5}_$AI(H,C=this){if((H=q(this,H,C,0)??A)===D)return;let V=this._$AH,L=H===A&&V!==A||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,e=H!==A&&(V===A||L);L&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},B1=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){q(this,H)}},E2={M:J1,P:$,A:C2,C:1,L:D2,R:b1,D:F2,V:q,I:V1,H:j,N:k1,U:w1,B:y1,F:B1},f5=Y1.litHtmlPolyfillSupport;f5?.(x1,V1),(Y1.litHtmlVersions??=[]).push("3.3.3");var N2=(M,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let e=C?.renderBefore??null;V._$litPart$=L=new V1(H.insertBefore(l1(),e),e,void 0,C??{})}return L._$AI(M),L};var L2=globalThis,y=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=N2(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};y._$litElement$=!0,y.finalized=!0,L2.litElementHydrateSupport?.({LitElement:y});var g5=L2.litElementPolyfillSupport;g5?.({LitElement:y});(L2.litElementVersions??=[]).push("4.2.2");var O5={attribute:!0,type:String,converter:p1,reflect:!1,hasChanged:g1},b5=(M=O5,H,C)=>{let{kind:V,metadata:L}=C,e=globalThis.litPropertyMetadata.get(L);if(e===void 0&&globalThis.litPropertyMetadata.set(L,e=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),e.set(C.name,M),V==="accessor"){let{name:r}=C;return{set(i){let a=H.get.call(this);H.set.call(this,i),this.requestUpdate(r,a,M,!0,i)},init(i){return i!==void 0&&this.C(r,void 0,M,i),i}}}if(V==="setter"){let{name:r}=C;return function(i){let a=this[r];H.call(this,i),this.requestUpdate(r,a,M,!0,i)}}throw Error("Unsupported decorator location: "+V)};function u(M){return(H,C)=>typeof C=="object"?b5(M,H,C):((V,L,e)=>{let r=L.hasOwnProperty(e);return L.constructor.createProperty(e,V),r?Object.getOwnPropertyDescriptor(L,e):void 0})(M,H,C)}function v(M){return u({...M,state:!0,attribute:!1})}var X=(M,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(M,H,C),C);function I2(M,H){return(C,V,L)=>{let e=r=>r.renderRoot?.querySelector(M)??null;if(H){let{get:r,set:i}=typeof V=="object"?C:L??(()=>{let a=Symbol();return{get(){return this[a]},set(n){this[a]=n}}})();return X(C,V,{get(){let a=r.call(this);return a===void 0&&(a=e(this),(a!==null||this.hasUpdated)&&i.call(this,a)),a}})}return X(C,V,{get(){return e(this)}})}}var P1=[{id:"sun",hex:"#EFCB78"},{id:"tangerine",hex:"#EDA779"},{id:"raspberry",hex:"#E9A0B4"},{id:"lilac",hex:"#BCAEE3"},{id:"sky",hex:"#97C3E6"},{id:"mint",hex:"#8DCDBE"},{id:"kiwi",hex:"#B4D38F"},{id:"sand",hex:"#DCC6A6"}],Y=M=>(P1.find(H=>H.id===M)??P1[0]).hex,W2=["🦊","🐻","🐼","🐸","🦁","🐰","🐧","🦉","🐯","🐨","🦄","🐢","🐙","🦖","🐝","🐳"],z2=["today","calendar","meals","shopping","chores"],M2={today:"heute",calendar:"kalender",meals:"essen",shopping:"einkauf",chores:"aufgaben",family:"familie"};var E=class extends y{constructor(){super(...arguments);this.size="m";this.active=!1}render(){return this.member?(this.style.setProperty("--member",Y(this.member.color)),t`<span aria-hidden="true">${this.member.avatar}</span>`):A}};E.styles=c`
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
  `,p([u({attribute:!1})],E.prototype,"member",2),p([u({reflect:!0})],E.prototype,"size",2),p([u({type:Boolean,reflect:!0})],E.prototype,"active",2);var g=c`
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
`;var e2="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z";var r2="M16 9C22 9 22 13 22 13V15H16V13C16 13 16 11.31 14.85 9.8C14.68 9.57 14.47 9.35 14.25 9.14C14.77 9.06 15.34 9 16 9M2 13C2 13 2 9 8 9S14 13 14 13V15H2V13M9 17V19H15V17L18 20L15 23V21H9V23L6 20L9 17M8 1C6.34 1 5 2.34 5 4S6.34 7 8 7 11 5.66 11 4 9.66 1 8 1M16 1C14.34 1 13 2.34 13 4S14.34 7 16 7 19 5.66 19 4 17.66 1 16 1Z";var t2="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var T1="M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M16.53,11.06L15.47,10L10.59,14.88L8.47,12.76L7.41,13.82L10.59,17L16.53,11.06Z";var s1="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var Z1="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z";var F1="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var i2="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var L1="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var a2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var N="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var o2="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var R1="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var _1="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var I="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var A2="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z";var d2="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var n2="M21.41,11.58L12.41,2.58C12.04,2.21 11.53,2 11,2H4A2,2 0 0,0 2,4V11C2,11.53 2.21,12.04 2.59,12.41L3,12.81C3.9,12.27 4.94,12 6,12A6,6 0 0,1 12,18C12,19.06 11.72,20.09 11.18,21L11.58,21.4C11.95,21.78 12.47,22 13,22C13.53,22 14.04,21.79 14.41,21.41L21.41,14.41C21.79,14.04 22,13.53 22,13C22,12.47 21.79,11.96 21.41,11.58M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M8.12,21.54L6,19.41L3.88,21.54L2.46,20.12L4.59,18L2.46,15.88L3.87,14.47L6,16.59L8.12,14.47L9.53,15.88L7.41,18L9.53,20.12L8.12,21.54Z";var s=M=>_2`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var W=class extends y{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return t`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${s(a2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};W.styles=[g,c`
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
    `],p([u()],W.prototype,"heading",2),p([u({attribute:"close-label"})],W.prototype,"closeLabel",2),p([I2("dialog")],W.prototype,"dialog",2);var F=(M,H)=>{customElements.get(M)||customElements.define(M,H)},U2=M=>console.info(`%c ${M} %c 0.3.0 `,"background:#2A6B60;color:#fff","background:#333;color:#fff");var z=c`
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
`;var O=class extends y{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};p([u({attribute:!1})],O.prototype,"store",2),p([u({attribute:!1})],O.prototype,"t",2);var y5=["feiertag","holiday","ferien"],J=class extends O{constructor(){super(...arguments);this.rows=[];this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store,V=new Map((C.data?.family.calendars??[]).map(i=>[i.entity_id,i])),L=C.data?.own_calendar,e=C.hass?.states??{},r=i=>i.toLowerCase();this.rows=Object.values(e).filter(i=>i.entity_id.startsWith("calendar.")&&i.entity_id!==L).map(i=>{let a=String(i.attributes.friendly_name??i.entity_id),n=V.get(i.entity_id),o=r(a).split(/[\s_.@-]+/).filter(Boolean).pop()??"",d=C.members.find(l=>r(l.name)===o),m=y5.some(l=>r(a).includes(l));return{entity_id:i.entity_id,name:a,shown:!!n,member_id:n?n.member_id:m?null:d?.id??null,holidays:n?n.holidays:m}}).sort((i,a)=>Number(a.shown)-Number(i.shown)||i.name.localeCompare(a.name))}update_(C,V){this.rows=this.rows.map(L=>L.entity_id===C?{...L,...V}:L)}async save(C){C.preventDefault(),this.busy=!0;try{await this.store.saveCalendars(this.rows.filter(V=>V.shown).map(V=>({entity_id:V.entity_id,member_id:V.member_id,holidays:V.holidays}))),this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}render(){let C=this.t;return t`<fp-sheet .heading=${C("calendar.calendars")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${C("calendar.calendars_text")}</p>
        ${this.rows.length===0?t`<p class="notice">${C("calendar.calendars_none")}</p>`:t`<div>
              ${this.rows.map(V=>t`<div class="calendar-row">
                  <input
                    type="checkbox"
                    id=${`show-${V.entity_id}`}
                    .checked=${V.shown}
                    @change=${L=>this.update_(V.entity_id,{shown:L.target.checked})}
                  />
                  <label class="calendar-row__name" for=${`show-${V.entity_id}`}>${V.name}</label>
                  ${V.shown?t`<div class="calendar-row__opts">
                        <label class="check-row">
                          <input
                            type="checkbox"
                            .checked=${V.holidays}
                            @change=${L=>this.update_(V.entity_id,{holidays:L.target.checked})}
                          />
                          ${C("calendar.calendar_holidays")}
                        </label>
                        ${V.holidays?A:t`<select
                              class="input"
                              aria-label=${`${C("calendar.calendar_person")}: ${V.name}`}
                              @change=${L=>this.update_(V.entity_id,{member_id:L.target.value||null})}
                            >
                              <option value="" ?selected=${!V.member_id}>${C("calendar.calendar_family")}</option>
                              ${this.store.members.map(L=>t`<option value=${L.id} ?selected=${V.member_id===L.id}>${L.name}</option>`)}
                            </select>`}
                      </div>`:A}
                </div>`)}
            </div>`}
        ${this.store.error?t`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:A}
        <button class="btn btn--primary" ?disabled=${this.busy}>${C("calendar.save_calendars")}</button>
      </form>
    </fp-sheet>`}};J.styles=[g,z,c`:host { display: contents; }`],p([v()],J.prototype,"rows",2),p([v()],J.prototype,"busy",2);var G2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$1=M=>(...H)=>({_$litDirective$:M,values:H}),M1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var{I:k5}=E2,Q2=M=>M;var K2=()=>document.createComment(""),e1=(M,H,C)=>{let V=M._$AA.parentNode,L=H===void 0?M._$AB:H._$AA;if(C===void 0){let e=V.insertBefore(K2(),L),r=V.insertBefore(K2(),L);C=new k5(e,r,M,M.options)}else{let e=C._$AB.nextSibling,r=C._$AM,i=r!==M;if(i){let a;C._$AQ?.(M),C._$AM=M,C._$AP!==void 0&&(a=M._$AU)!==r._$AU&&C._$AP(a)}if(e!==L||i){let a=C._$AA;for(;a!==e;){let n=Q2(a).nextSibling;Q2(V).insertBefore(a,L),a=n}}}return C},U=(M,H,C=M)=>(M._$AI(H,C),M),w5={},D1=(M,H=w5)=>M._$AH=H,q2=M=>M._$AH,E1=M=>{M._$AR(),M._$AA.remove()};var j2=(M,H,C)=>{let V=new Map;for(let L=H;L<=C;L++)V.set(M[L],L);return V},r1=$1(class extends M1{constructor(M){if(super(M),M.type!==G2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(M,H,C){let V;C===void 0?C=H:H!==void 0&&(V=H);let L=[],e=[],r=0;for(let i of M)L[r]=V?V(i,r):r,e[r]=C(i,r),r++;return{values:e,keys:L}}render(M,H,C){return this.dt(M,H,C).values}update(M,[H,C,V]){let L=q2(M),{values:e,keys:r}=this.dt(H,C,V);if(!Array.isArray(L))return this.ut=r,e;let i=this.ut??=[],a=[],n,o,d=0,m=L.length-1,l=0,x=e.length-1;for(;d<=m&&l<=x;)if(L[d]===null)d++;else if(L[m]===null)m--;else if(i[d]===r[l])a[l]=U(L[d],e[l]),d++,l++;else if(i[m]===r[x])a[x]=U(L[m],e[x]),m--,x--;else if(i[d]===r[x])a[x]=U(L[d],e[x]),e1(M,a[x+1],L[d]),d++,x--;else if(i[m]===r[l])a[l]=U(L[m],e[l]),e1(M,L[d],L[m]),m--,l++;else if(n===void 0&&(n=j2(r,l,x),o=j2(i,d,m)),n.has(i[d]))if(n.has(i[m])){let f=o.get(r[l]),w=f!==void 0?L[f]:null;if(w===null){let u2=e1(M,L[d]);U(u2,e[l]),a[l]=u2}else a[l]=U(w,e[l]),e1(M,L[d],w),L[f]=null;l++}else E1(L[m]),m--;else E1(L[d]),d++;for(;l<=x;){let f=e1(M,a[x+1]);U(f,e[l]),a[l++]=f}for(;d<=m;){let f=L[d++];f!==null&&E1(f)}return this.ut=r,D1(M,a),D}});function Z(M){return`${M.getFullYear()}-${String(M.getMonth()+1).padStart(2,"0")}-${String(M.getDate()).padStart(2,"0")}`}function P(M){let[H,C,V]=M.split("-").map(Number);return new Date(H,C-1,V)}function h(M,H){let C=new Date(M);return C.setDate(C.getDate()+H),C}function B(M){let H=new Date(M);return H.setHours(0,0,0,0),H}function t1(M){return B(h(M,-((M.getDay()+6)%7)))}var N1=M=>new Date(M.getFullYear(),M.getMonth(),1);function c1(M){let H=-M.getTimezoneOffset(),C=H>=0?"+":"-",V=String(Math.floor(Math.abs(H)/60)).padStart(2,"0"),L=String(Math.abs(H)%60).padStart(2,"0"),e=`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}:00`;return`${Z(M)}T${e}${C}${V}:${L}`}var p2=M=>`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}`;function I1(M,H){let[C,V]=(H||"00:00").split(":").map(Number),L=P(M);return L.setHours(C,V,0,0),L}var B5=864e5;function X2(M){let H=typeof M=="string"?M.length===10?{date:M}:{dateTime:M}:M;return H.date?{date:P(H.date),allDay:!0}:{date:new Date(H.dateTime??""),allDay:!1}}function Y2(M,H,C){let V=X2(H.start),L=X2(H.end);return{key:`${M}|${H.uid??H.summary}|${H.recurrence_id??""}|${V.date.getTime()}`,entityId:M,own:C.own,holiday:C.holiday,uid:H.uid??null,recurrenceId:H.recurrence_id??null,rrule:H.rrule??null,title:H.summary,location:H.location||null,description:H.description||null,allDay:V.allDay,start:V.date,end:L.date,memberIds:C.memberIds}}var i1=M=>[...M].sort((H,C)=>Number(C.holiday)-Number(H.holiday)||Number(C.allDay)-Number(H.allDay)||H.start.getTime()-C.start.getTime()||H.title.localeCompare(C.title));function a1(M,H){let C=B(H),V=h(C,1);return M.start.getTime()===M.end.getTime()?M.start>=C&&M.start<V:M.start<V&&M.end>C}function W1(M,H,C){return Array.from({length:C},(V,L)=>{let e=h(B(H),L);return{date:Z(e),day:e,items:i1(M.filter(r=>a1(r,e)))}})}function u1(M,H,C,V){if(M.allDay)return C("calendar.all_day");let L=new Intl.DateTimeFormat(V,{hour:"2-digit",minute:"2-digit"}),e=M.end.getTime()===B(M.end).getTime();return Z(M.start)===Z(M.end)||e&&M.end.getTime()-M.start.getTime()<=B5?M.end>M.start?`${L.format(M.start)} – ${L.format(M.end)}`:L.format(M.start):Z(M.start)===Z(H)?C("calendar.from",{time:L.format(M.start)}):Z(M.end)===Z(H)?C("calendar.until",{time:L.format(M.end)}):C("calendar.all_day")}var z1=(M,H)=>!M.allDay&&M.start<=H&&M.end>H,J2=["none","daily","weekly","monthly","yearly"];var o1="all",C5=30,m2=3,H5="family_planner.calendar_view",P5=()=>{try{let M=localStorage.getItem(H5);return M==="week"||M==="month"?M:"list"}catch{return"list"}},b=class extends O{constructor(){super(...arguments);this.wide=!1;this.view=P5();this.filter=o1;this.listDays=C5;this.weekStart=t1(new Date);this.month=N1(new Date);this.selected=Z(new Date);this.choosing=!1;this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}get range(){let C=B(new Date);if(this.view==="list")return[C,h(C,this.listDays)];if(this.view==="week")return[this.weekStart,h(this.weekStart,7)];let V=t1(this.month);return[V,h(V,42)]}willUpdate(C){super.willUpdate(C);let[V,L]=this.range;this.store.loadCalendar(V,L)}setView(C){this.view=C;try{localStorage.setItem(H5,C)}catch{}}visible(C){return this.filter===o1||C.memberIds.length===0||C.memberIds.includes(this.filter)}get occurrences(){let C=this.store.calendar;return C?C.items.filter(V=>this.visible(V)):[]}dayTitle(C){let V=this.t,L=new Intl.DateTimeFormat(this.store.hass?.language??"de",{weekday:"long",day:"numeric",month:"long"}).format(C),e=B(new Date);return Z(C)===Z(e)?`${V("calendar.today")}, ${L}`:Z(C)===Z(h(e,1))?`${V("calendar.tomorrow")}, ${L}`:L}get language(){return this.store.hass?.language??"de"}row(C,V,L=!1){let e=this.t,r=C.memberIds.map(d=>this.store.member(d)).filter(d=>d!==void 0),i=C.holiday?void 0:r[0]?Y(r[0].color):void 0,a=z1(C,this.now)&&Z(V)===Z(this.now),n=this.store.calendarSources().find(d=>d.entityId===C.entityId),o=["event",C.own?"":"event--feed",C.holiday?"event--holiday":"",a?"event--now":"",L?"event--compact":""].filter(Boolean).join(" ");return t`<li>
      <button
        type="button"
        class=${o}
        style=${i?`--event-color:${i}`:""}
        @click=${()=>C.own?this.editing={occurrence:C}:this.showing=C}
      >
        <span class="event__time">${a?t`<span class="event__now">${e("calendar.now")}</span>`:u1(C,V,e,this.language)}</span>
        <span class="event__main">
          <span class="event__title">${C.title}</span>
          ${!L&&C.location?t`<span class="event__meta">${s(R1)} ${C.location}</span>`:A}
          ${!L&&!C.own&&n&&!n.memberId&&!C.holiday?t`<span class="event__calendar">${n.name}</span>`:A}
        </span>
        ${!L&&r.length?t`<span class="event__people">${r.slice(0,3).map(d=>t`<fp-avatar .member=${d} size="xs"></fp-avatar>`)}</span>`:A}
      </button>
    </li>`}dayList(C,V,L=!1){return V.length?t`<ul class="event-list">${r1(V,e=>e.key,e=>this.row(e,C,L))}</ul>`:t`<p class="help-text">${this.t("calendar.empty_day")}</p>`}nav(C,V,L,e,r){let i=this.t;return t`<div class="week-nav">
      <button type="button" class="icon-btn" aria-label=${i("calendar.prev")} @click=${V}>${s(i2)}</button>
      <div class="week-nav__label">
        <strong>${C}</strong>
        ${e?A:t`<button type="button" class="link-btn" @click=${r}>${i("calendar.back_today")}</button>`}
      </div>
      <button type="button" class="icon-btn" aria-label=${i("calendar.next")} @click=${L}>${s(L1)}</button>
    </div>`}listView(C){let V=this.t,L=B(new Date),e=Z(L),r=W1(C,L,this.listDays).filter(i=>i.date===e||i.items.length>0);return t`<div class="stack stack--wide">
      ${r.map(i=>t`<section class="group"><h2 class="group__title">${this.dayTitle(i.day)}</h2>${this.dayList(i.day,i.items)}</section>`)}
      ${r.length===1&&r[0].items.length===0&&!this.store.calendar?.loading?t`<p class="help-text">${V("calendar.empty_list")}</p>`:A}
      <button type="button" class="btn btn--quiet" @click=${()=>this.listDays+=C5}>${V("calendar.more")}</button>
    </div>`}weekView(C,V){let L=this.t,e=Z(new Date),r=L("calendar.week_of",{date:new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(this.weekStart)});return t`<div class="stack">
      ${this.nav(r,()=>this.weekStart=h(this.weekStart,-7),()=>this.weekStart=h(this.weekStart,7),Z(this.weekStart)===Z(t1(new Date)),()=>this.weekStart=t1(new Date))}
      <div class=${V?"week-columns":"stack stack--wide"}>
        ${W1(C,this.weekStart,7).map(i=>t`<section class="week-col ${i.date===e?"week-col--today":""}">
            <header class="week-col__head">
              <h2 class="group__title">
                ${V?new Intl.DateTimeFormat(this.language,{weekday:"short",day:"numeric"}).format(i.day):this.dayTitle(i.day)}
              </h2>
              ${V?t`<button type="button" class="icon-btn icon-btn--small" aria-label=${L("calendar.new")} @click=${()=>this.editing={date:i.date}}>
                    ${s(I)}
                  </button>`:A}
            </header>
            ${this.dayList(i.day,i.items,V)}
          </section>`)}
      </div>
    </div>`}monthView(C){let V=this.t,L=this.month,e=Z(new Date),r=t1(L),i=Array.from({length:42},(d,m)=>h(r,m)),a=i.slice(0,7).map(d=>new Intl.DateTimeFormat(this.language,{weekday:"short"}).format(d)),n=d=>{let m=this.store.member(d.memberIds[0]);return m&&!d.holiday?`--event-color:${Y(m.color)}`:""},o=P(this.selected);return t`<div class="stack">
      ${this.nav(new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(L),()=>this.month=new Date(L.getFullYear(),L.getMonth()-1,1),()=>this.month=new Date(L.getFullYear(),L.getMonth()+1,1),Z(L)===Z(N1(new Date)),()=>{this.month=N1(new Date),this.selected=e})}
      <div class="month" role="grid" aria-label=${new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(L)}>
        ${a.map(d=>t`<div class="month__weekday" role="columnheader">${d}</div>`)}
        ${i.map(d=>{let m=Z(d),l=i1(C.filter(w=>a1(w,d))),x=["month__day",l.some(w=>w.holiday)?"month__day--holiday":"",d.getMonth()!==L.getMonth()?"month__day--outside":"",m===e?"month__day--today":"",m===this.selected?"month__day--selected":""].filter(Boolean).join(" "),f=`${new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(d)}: ${l.length?l.map(w=>w.title).join(", "):V("calendar.empty_day")}`;return t`<button type="button" role="gridcell" class=${x} aria-pressed=${m===this.selected?"true":"false"} aria-label=${f} @click=${()=>this.selected=m}>
            <span class="month__number">${d.getDate()}</span>
            <span class="month__bars" aria-hidden="true">
              ${l.slice(0,m2).map(w=>t`<span class="month__bar ${w.holiday?"month__bar--holiday":""}" style=${n(w)}>${w.title}</span>`)}
              ${l.length>m2?t`<span class="month__more">+${l.length-m2}</span>`:A}
            </span>
          </button>`})}
      </div>
      <section class="group">
        <h2 class="group__title">${this.dayTitle(o)}</h2>
        ${this.dayList(o,W1(C,o,1)[0].items)}
      </section>
    </div>`}detailSheet(){let C=this.showing;if(!C)return A;let V=this.t,L=this.store.calendarSources().find(i=>i.entityId===C.entityId),e=B(C.start),r=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(C.start);return t`<fp-sheet .heading=${C.title} .closeLabel=${V("common.close")} @closed=${()=>this.showing=void 0}>
      <div class="detail">
        <p class="detail__line">${s(T1)}<span>${r}, ${u1(C,e,V,this.language)}</span></p>
        ${C.location?t`<p class="detail__line">${s(R1)}<span class="detail__text">${C.location}</span></p>`:A}
        ${C.description?t`<p class="detail__text">${C.description}</p>`:A}
        <p class="help-text">${V("calendar.read_only",{name:L?.name??C.entityId})}</p>
      </div>
    </fp-sheet>`}render(){let C=this.t,V=this.store,L=this.occurrences,e=this.wide,r=V.calendar,i=V.data?.family.calendars.length??0,a=(r?.failed??[]).map(n=>V.calendarSources().find(o=>o.entityId===n)?.name??n);return t`
      <div class="stack stack--wide">
        <header class="page-head">
          <h1>${C("calendar.title")}</h1>
          <div class="head-actions">
            ${V.canManage?t`<button type="button" class="icon-btn" aria-label=${C("calendar.calendars")} @click=${()=>this.choosing=!0}>
                  ${s(T1)}
                </button>`:A}
            <button type="button" class="icon-btn icon-btn--primary" aria-label=${C("calendar.new")} @click=${()=>this.editing={date:this.view==="month"?this.selected:void 0}}>
              ${s(I)}
            </button>
          </div>
        </header>

        ${i===0&&V.canManage?t`<div class="notice hint">
              <p>${C("calendar.setup_hint")}</p>
              <button type="button" class="btn btn--small" @click=${()=>this.choosing=!0}>${C("calendar.setup")}</button>
            </div>`:A}

        <div class="family-row family-row--compact" role="group" aria-label=${C("calendar.field.who")}>
          <button type="button" class="family-row__btn" aria-pressed=${this.filter===o1?"true":"false"} @click=${()=>this.filter=o1}>
            <span class="everyone-icon everyone-icon--small ${this.filter===o1?"everyone-icon--active":""}" aria-hidden="true">${s(e2)}</span>
            <span>${C("calendar.filter_all")}</span>
          </button>
          ${V.members.map(n=>t`<button type="button" class="family-row__btn" aria-pressed=${this.filter===n.id?"true":"false"} @click=${()=>this.filter=n.id}>
              <fp-avatar .member=${n} size="m" ?active=${this.filter===n.id}></fp-avatar>
              <span>${n.name}</span>
            </button>`)}
        </div>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.title")}>
          ${["list","week","month"].map(n=>t`<label class="segment">
              <input type="radio" name="calendar-view" .checked=${this.view===n} @change=${()=>this.setView(n)} />
              <span>${C(`calendar.view.${n}`)}</span>
            </label>`)}
        </div>

        ${V.error?t`<div class="notice notice--error" role="alert">
              <p>${C("calendar.error")} (${V.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:A}
        ${a.length?t`<p class="help-text" role="status">${C("calendar.failed",{names:a.join(", ")})}</p>`:A}
        ${r?.loading&&!r.items.length?t`<p class="help-text" role="status">${C("calendar.loading")}</p>`:A}

        ${this.view==="list"?this.listView(L):this.view==="week"?this.weekView(L,e):this.monthView(L)}
      </div>
      ${this.editing?t`<fp-event-editor
            .store=${V}
            .t=${C}
            .occurrence=${this.editing.occurrence}
            .date=${this.editing.date}
            .memberId=${this.filter===o1?null:this.filter}
            @closed=${()=>this.editing=void 0}
          ></fp-event-editor>`:A}
      ${this.choosing?t`<fp-calendar-settings .store=${V} .t=${C} @closed=${()=>this.choosing=!1}></fp-calendar-settings>`:A}
      ${this.detailSheet()}
    `}};b.styles=[g,z,c`
      :host { display: block; }
      .head-actions { display: flex; gap: var(--sp-2); }
      .hint { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
    `],p([u({type:Boolean})],b.prototype,"wide",2),p([v()],b.prototype,"view",2),p([v()],b.prototype,"filter",2),p([v()],b.prototype,"listDays",2),p([v()],b.prototype,"weekStart",2),p([v()],b.prototype,"month",2),p([v()],b.prototype,"selected",2),p([v()],b.prototype,"editing",2),p([v()],b.prototype,"showing",2),p([v()],b.prototype,"choosing",2),p([v()],b.prototype,"now",2);var T5=()=>{let M=new Date;return M.setHours(M.getHours()+1,0,0,0),M},S=class extends O{constructor(){super(...arguments);this.memberId=null;this.summary="";this.allDay=!1;this.day="";this.lastDay="";this.from="";this.to="";this.repeat="none";this.until="";this.who=[];this.location="";this.notes="";this.scope="one";this.busy=!1;this.input=C=>V=>C(V.target.value)}connectedCallback(){super.connectedCallback();let C=this.occurrence,V=C?this.store.event(C.uid):void 0,L,e;if(C)L=C.start,e=C.end;else{if(L=T5(),this.date){let r=P(this.date);r.setHours(L.getHours(),0,0,0),L=r}e=new Date(L.getTime()+36e5)}this.summary=C?.title??"",this.allDay=C?.allDay??!1,this.day=Z(L),this.lastDay=Z(C?.allDay?h(e,-1):L),this.from=p2(L),this.to=p2(e),this.repeat=V?.repeat??"none",this.until=V?.until??"",this.who=V?.member_ids??(this.memberId?[this.memberId]:[]),this.location=V?.location??"",this.notes=V?.notes??"",this.scope=C?.recurrenceId?"one":"all"}get series(){return this.store.event(this.occurrence?.uid??null)}range(){if(this.allDay){let L=this.lastDay&&this.lastDay>=this.day?this.lastDay:this.day,e=Z(h(P(L),1));return{start:this.day,end:e,startDate:P(this.day),endDate:P(e)}}let C=I1(this.day,this.from),V=I1(this.day,this.to);return V<C&&(V=h(V,1)),{start:c1(C),end:c1(V),startDate:C,endDate:V}}close(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!this.summary.trim()||!this.day)return;let{start:V,end:L}=this.range(),e=this.occurrence,r=e?.recurrenceId&&this.scope==="one"?"none":this.repeat,i={title:this.summary.trim(),start:V,end:L,repeat:r,until:r!=="none"&&this.until?this.until:null,member_ids:this.who,location:this.location.trim()||null,notes:this.notes.trim()||null};this.busy=!0;try{if(e?.uid&&e.recurrenceId&&this.scope!=="all")await this.store.saveEvent(i,{id:e.uid,occurrence:e.recurrenceId,scope:this.scope});else if(e?.uid&&e.recurrenceId&&this.scope==="all"){let a=this.series,{startDate:n,endDate:o}=this.range(),d=o.getTime()-n.getTime(),m=V,l=L;if(a){let x=a.start.slice(0,10);if(this.allDay)m=x,l=Z(new Date(P(x).getTime()+d));else{let f=I1(x,this.from);m=c1(f),l=c1(new Date(f.getTime()+d))}}await this.store.saveEvent({...i,start:m,end:l},{id:e.uid})}else await this.store.saveEvent(i,e?.uid?{id:e.uid}:void 0);this.close()}catch{}finally{this.busy=!1}}async deleteEvent(){let C=this.occurrence;if(!C?.uid)return;let V=C.recurrenceId?this.scope:"all",L=this.t(`calendar.scope.${V}`),e=C.recurrenceId?this.t("calendar.delete_confirm_scope",{title:C.title,scope:L}):this.t("calendar.delete_confirm",{title:C.title});if(confirm(e))try{await this.store.deleteEvent(C.uid,C.recurrenceId,V),this.close()}catch{}}render(){let C=this.t,V=this.occurrence,L=!!V?.recurrenceId,{startDate:e,endDate:r}=this.range(),i=this.summary.trim()&&this.day&&r>=e,a=!L||this.scope!=="one",n=o=>this.who=this.who.includes(o)?this.who.filter(d=>d!==o):[...this.who,o];return t`<fp-sheet .heading=${C(V?"calendar.edit":"calendar.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${L?t`<fieldset class="field">
              <legend class="field__label">${C("calendar.scope")}</legend>
              <div class="segments segments--wrap">
                ${["one","future","all"].map(o=>t`<label class="segment">
                    <input type="radio" name="scope" .checked=${this.scope===o} @change=${()=>this.scope=o} />
                    <span>${C(`calendar.scope.${o}`)}</span>
                  </label>`)}
              </div>
            </fieldset>`:A}

        <label class="field">
          <span class="field__label">${C("calendar.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="120" required placeholder=${C("calendar.field.title_example")} @input=${this.input(o=>this.summary=o)} />
        </label>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.field.all_day")}>
          ${[!1,!0].map(o=>t`<label class="segment">
              <input type="radio" name="all-day" .checked=${this.allDay===o} @change=${()=>this.allDay=o} />
              <span>${o?C("calendar.field.all_day"):`${C("calendar.field.from_time")} – ${C("calendar.field.to_time")}`}</span>
            </label>`)}
        </div>

        ${this.allDay?t`<div class="field-row field-row--even">
              <label class="field">
                <span class="field__label">${C("calendar.field.start_date")}</span>
                <input
                  class="input"
                  type="date"
                  required
                  .value=${this.day}
                  @input=${this.input(o=>{this.day=o,this.lastDay<o&&(this.lastDay=o)})}
                />
              </label>
              <label class="field">
                <span class="field__label">${C("calendar.field.end_date")}</span>
                <input class="input" type="date" required min=${this.day} .value=${this.lastDay} @input=${this.input(o=>this.lastDay=o)} />
              </label>
            </div>`:t`<label class="field">
                <span class="field__label">${C("calendar.field.date")}</span>
                <input class="input" type="date" required .value=${this.day} @input=${this.input(o=>this.day=o)} />
              </label>
              <div class="field-row field-row--even">
                <label class="field">
                  <span class="field__label">${C("calendar.field.from_time")}</span>
                  <input class="input" type="time" required step="300" .value=${this.from} @input=${this.input(o=>this.from=o)} />
                </label>
                <label class="field">
                  <span class="field__label">${C("calendar.field.to_time")}</span>
                  <input class="input" type="time" required step="300" .value=${this.to} @input=${this.input(o=>this.to=o)} />
                </label>
              </div>`}

        ${a?t`<fieldset class="field">
                <legend class="field__label">${C("calendar.field.repeat")}</legend>
                <div class="segments segments--wrap">
                  ${J2.map(o=>t`<label class="segment">
                      <input type="radio" name="repeat" .checked=${this.repeat===o} @change=${()=>this.repeat=o} />
                      <span>${C(`calendar.repeat.${o}`)}</span>
                    </label>`)}
                </div>
              </fieldset>
              ${this.repeat!=="none"?t`<label class="field">
                    <span class="field__label">${C("calendar.field.until")}</span>
                    <input class="input input--short" type="date" min=${this.day} .value=${this.until} @input=${this.input(o=>this.until=o)} />
                  </label>`:A}`:A}

        <fieldset class="field">
          <legend class="field__label">${C("calendar.field.who")}</legend>
          <p class="help-text">${C("calendar.field.who_help")}</p>
          <div class="member-picker">
            ${this.store.members.map(o=>t`<button type="button" class="member-pick" aria-pressed=${this.who.includes(o.id)?"true":"false"} @click=${()=>n(o.id)}>
                <fp-avatar .member=${o} size="m" ?active=${this.who.includes(o.id)}></fp-avatar>
                <span>${o.name}</span>
              </button>`)}
          </div>
        </fieldset>

        <label class="field">
          <span class="field__label">${C("calendar.field.location")}</span>
          <input class="input" .value=${this.location} maxlength="200" @input=${this.input(o=>this.location=o)} />
        </label>
        <label class="field">
          <span class="field__label">${C("calendar.field.notes")}</span>
          <textarea class="input textarea" rows="3" maxlength="2000" .value=${this.notes} @input=${this.input(o=>this.notes=o)}></textarea>
        </label>

        ${this.summary.trim()&&r<e?t`<p class="error-text" role="alert">${C("calendar.error_end")}</p>`:A}
        ${this.store.error?t`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:A}
        <button class="btn btn--primary" ?disabled=${!i||this.busy}>${C("calendar.save")}</button>
        ${V?t`<button type="button" class="btn btn--danger" @click=${this.deleteEvent}>${s(N)} ${C("calendar.delete")}</button>`:A}
      </form>
    </fp-sheet>`}};S.styles=[g,z,c`
      :host { display: contents; }
    `],p([u({attribute:!1})],S.prototype,"occurrence",2),p([u({attribute:!1})],S.prototype,"date",2),p([u({attribute:!1})],S.prototype,"memberId",2),p([v()],S.prototype,"summary",2),p([v()],S.prototype,"allDay",2),p([v()],S.prototype,"day",2),p([v()],S.prototype,"lastDay",2),p([v()],S.prototype,"from",2),p([v()],S.prototype,"to",2),p([v()],S.prototype,"repeat",2),p([v()],S.prototype,"until",2),p([v()],S.prototype,"who",2),p([v()],S.prototype,"location",2),p([v()],S.prototype,"notes",2),p([v()],S.prototype,"scope",2),p([v()],S.prototype,"busy",2);var V5=$1(class extends M1{constructor(){super(...arguments),this.key=A}render(M,H){return this.key=M,H}update(M,[H,C]){return H!==this.key&&(D1(M),this.key=H),C}});var l2={"tab.today":"Heute","tab.calendar":"Kalender","tab.meals":"Essen","tab.shopping":"Einkauf","tab.chores":"Aufgaben","profile.name":"Name","profile.avatar":"Tier","profile.color":"Farbe","profile.role":"Rolle","role.child":"Kind","role.adult":"Erwachsen","switcher.title":"Wer bist du?","switcher.you":"Du","family.title":"Familie","family.members":"Mitglieder","family.add_profile":"Profil hinzufügen","family.new_profile":"Neues Profil","family.edit_profile":"Profil bearbeiten","family.save":"Speichern","family.create":"Anlegen","family.delete":"Profil löschen","family.delete_confirm":"{name} wirklich löschen?","family.switch_profile":"Profil wechseln","shopping.title":"Einkauf","shopping.open_count":"{n} offen","shopping.input":"Was fehlt?","shopping.input_help":"Mit Menge: „2 l Milch“ oder „Milch 2 l“","shopping.add":"Hinzufügen","shopping.frequent":"Oft gekauft","shopping.matching":"Vorschläge","shopping.empty_title":"Die Liste ist leer","shopping.empty_text":"Schreib oben, was fehlt, oder tippe auf einen Vorschlag.","shopping.check":"{name} abhaken","shopping.uncheck":"{name} zurück auf die Liste","shopping.in_trolley":"Im Wagen","shopping.clear_checked":"Aus der Liste entfernen","shopping.share":"Liste teilen","shopping.copied":"Liste kopiert","shopping.edit":"Artikel bearbeiten","shopping.name":"Artikel","shopping.quantity":"Menge","shopping.quantity_example":"z. B. 2 l oder 500 g","shopping.category":"Wo im Laden?","shopping.save":"Speichern","shopping.delete":"Artikel löschen","shopping.forget":"Nicht mehr vorschlagen","shopping.error":"Die Änderung wurde nicht gespeichert. Die Liste zeigt wieder den gespeicherten Stand.","shopping.added_by":"von {name}","category.produce":"Obst & Gemüse","category.bakery":"Brot & Backwaren","category.dairy":"Milch, Käse & Eier","category.meat_fish":"Fleisch & Fisch","category.pantry":"Vorrat","category.frozen":"Tiefkühl","category.sweets":"Süßes & Snacks","category.drinks":"Getränke","category.toiletries":"Drogerie","category.household":"Haushalt","category.other":"Sonstiges","common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.ok":"OK","role.adult_linked":"Erwachsen, angemeldet als {user}","role.adult_account":"Erwachsen, mit eigenem Benutzer","family.user":"Home-Assistant-Benutzer","family.user_none":"Kein Benutzer","family.user_help":"Mit verknüpftem Benutzer öffnet sich der Familienplaner direkt mit diesem Profil, und es darf die Familie verwalten. Kinder und das Wandtablet brauchen keinen.","family.name":"Name der Familie","family.rename":"Familie umbenennen","family.manage_hint":"Profile anlegen und ändern dürfen Erwachsene mit eigenem Home-Assistant-Benutzer.","family.error":"Das hat nicht geklappt: {message}","onboarding.title":"Willkommen im Familienplaner","onboarding.text":"Leg zuerst dein eigenes Profil an. Danach fügst du die anderen hinzu, auch Kinder ohne eigenen Benutzer.","onboarding.create":"Mein Profil anlegen","onboarding.wait_title":"Noch kein Erwachsener eingerichtet","onboarding.wait_text":"Ein Erwachsener muss den Familienplaner einmal mit seinem eigenen Benutzer öffnen und sein Profil anlegen.","switcher.pick":"Wer benutzt gerade dieses Gerät?","common.error":"Keine Verbindung zum Familienplaner: {message}","common.retry":"Neu laden","soon.title":"Kommt bald","soon.text":"{area} ziehen gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","soon.text_one":"{area} zieht gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","tab.family":"Familie","nav.label":"Bereiche","nav.menu":"Menü","shopping.assist_hint":"Auch per Sprache: „Setz Milch auf die Einkaufsliste“","calendar.title":"Kalender","calendar.new":"Neuer Termin","calendar.edit":"Termin bearbeiten","calendar.view.list":"Liste","calendar.view.week":"Woche","calendar.view.month":"Monat","calendar.all_day":"Ganztägig","calendar.from":"ab {time}","calendar.until":"bis {time}","calendar.today":"Heute","calendar.tomorrow":"Morgen","calendar.now":"Jetzt","calendar.empty_day":"Keine Termine.","calendar.empty_list":"In den nächsten Tagen steht nichts an.","calendar.more":"Weitere 30 Tage anzeigen","calendar.prev":"Zurück","calendar.next":"Weiter","calendar.back_today":"Zu heute","calendar.week_of":"Woche ab {date}","calendar.whole_family":"Ganze Familie","calendar.field.title":"Was?","calendar.field.title_example":"z. B. Fußballtraining","calendar.field.all_day":"Ganztägig","calendar.field.date":"Datum","calendar.field.start_date":"Erster Tag","calendar.field.end_date":"Letzter Tag","calendar.field.from_time":"Von","calendar.field.to_time":"Bis","calendar.field.repeat":"Wiederholen","calendar.repeat.none":"Nie","calendar.repeat.daily":"Täglich","calendar.repeat.weekly":"Wöchentlich","calendar.repeat.monthly":"Monatlich","calendar.repeat.yearly":"Jährlich","calendar.field.until":"Wiederholen bis (optional)","calendar.field.who":"Wer ist dabei?","calendar.field.who_help":"Niemand ausgewählt heißt: die ganze Familie.","calendar.field.location":"Ort (optional)","calendar.field.notes":"Notiz (optional)","calendar.save":"Termin speichern","calendar.delete":"Termin löschen","calendar.delete_confirm":"„{title}“ wirklich löschen?","calendar.error_end":"Das Ende liegt vor dem Beginn.","calendar.error":"Die Änderung wurde nicht gespeichert. Der Kalender zeigt wieder den gespeicherten Stand.","calendar.filter_all":"Alle","calendar.calendars":"Kalender auswählen","calendar.calendars_text":"Welche Kalender aus Home Assistant der Familienplaner zeigt, und wem sie gehören. Neue Termine landen im eigenen Kalender des Familienplaners.","calendar.calendars_none":"Noch keine Kalender in Home Assistant. Kalender von iCloud, Google oder anderen Diensten bindet ihr unter Einstellungen → Geräte & Dienste ein.","calendar.calendar_person":"Gehört zu","calendar.calendar_family":"Ganze Familie","calendar.calendar_holidays":"Als Feiertage zeigen","calendar.own":"Familienplaner","calendar.save_calendars":"Übernehmen","calendar.setup_hint":"Zeig hier auch eure Kalender aus Home Assistant an, zum Beispiel iCloud oder Feiertage.","calendar.setup":"Kalender auswählen","calendar.failed":"Nicht lesbar: {names}","calendar.loading":"Termine werden geladen …","calendar.read_only":"Aus dem Kalender „{name}“. Ändern geht in der App, zu der dieser Kalender gehört.","calendar.details":"Termin","calendar.scope":"Welche Termine?","calendar.scope.one":"Nur dieser","calendar.scope.future":"Dieser und alle folgenden","calendar.scope.all":"Alle","calendar.delete_confirm_scope":"„{title}“ löschen ({scope})?","calendar.repeats":"Wiederholt sich","greeting.morning":"Guten Morgen, {name}","greeting.day":"Hallo, {name}","greeting.evening":"Guten Abend, {name}","greeting.anonymous":"Hallo!","home.today":"Heute","home.nothing_today":"Heute ist noch nichts geplant.","home.shopping":"Einkaufsliste","home.list_empty":"Nichts offen.","home.to_list":"Zur Liste","home.weather_range":"Heute {min}° bis {max}°","home.events_count":"{n} Termine","home.to_calendar":"Zum Kalender","home.tomorrow":"Morgen","home.nothing_tomorrow":"Morgen ist noch nichts geplant."},F5={"tab.today":"Today","tab.calendar":"Calendar","tab.meals":"Meals","tab.shopping":"Shopping","tab.chores":"Chores","profile.name":"Name","profile.avatar":"Animal","profile.color":"Colour","profile.role":"Role","role.child":"Child","role.adult":"Adult","switcher.title":"Who are you?","switcher.you":"You","family.title":"Family","family.members":"Members","family.add_profile":"Add profile","family.new_profile":"New profile","family.edit_profile":"Edit profile","family.save":"Save","family.create":"Add","family.delete":"Delete profile","family.delete_confirm":"Really delete {name}?","family.switch_profile":"Switch profile","shopping.title":"Shopping","shopping.open_count":"{n} to get","shopping.input":"What do we need?","shopping.input_help":"With amount: “2 l milk” or “milk 2 l”","shopping.add":"Add","shopping.frequent":"Often bought","shopping.matching":"Suggestions","shopping.empty_title":"The list is empty","shopping.empty_text":"Type what you need above or tap a suggestion.","shopping.check":"Tick off {name}","shopping.uncheck":"Put {name} back on the list","shopping.in_trolley":"In the trolley","shopping.clear_checked":"Remove from list","shopping.share":"Share list","shopping.copied":"List copied","shopping.edit":"Edit item","shopping.name":"Item","shopping.quantity":"Amount","shopping.quantity_example":"e.g. 2 l or 500 g","shopping.category":"Where in the shop?","shopping.save":"Save","shopping.delete":"Delete item","shopping.forget":"Stop suggesting this","shopping.error":"The change wasn’t saved. The list shows the saved state again.","shopping.added_by":"by {name}","category.produce":"Fruit & veg","category.bakery":"Bread & bakery","category.dairy":"Dairy & eggs","category.meat_fish":"Meat & fish","category.pantry":"Pantry","category.frozen":"Frozen","category.sweets":"Sweets & snacks","category.drinks":"Drinks","category.toiletries":"Toiletries","category.household":"Household","category.other":"Other","common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.ok":"OK","role.adult_linked":"Adult, signed in as {user}","role.adult_account":"Adult, with own user","family.user":"Home Assistant user","family.user_none":"No user","family.user_help":"With a linked user the family planner opens straight with this profile, and the profile may manage the family. Children and the wall tablet don’t need one.","family.name":"Family name","family.rename":"Rename family","family.manage_hint":"Adults with their own Home Assistant user can add and change profiles.","family.error":"That didn’t work: {message}","onboarding.title":"Welcome to the family planner","onboarding.text":"First create your own profile. Then add the others, children without their own user too.","onboarding.create":"Create my profile","onboarding.wait_title":"No adult set up yet","onboarding.wait_text":"An adult has to open the family planner once with their own user and create their profile.","switcher.pick":"Who is using this device right now?","common.error":"No connection to the family planner: {message}","common.retry":"Reload","soon.title":"Coming soon","soon.text":"{area} are moving into Home Assistant. Until then there’s nothing to see here.","soon.text_one":"{area} is moving into Home Assistant. Until then there’s nothing to see here.","tab.family":"Family","nav.label":"Sections","nav.menu":"Menu","shopping.assist_hint":"Also by voice: “Add milk to the shopping list”","calendar.title":"Calendar","calendar.new":"New event","calendar.edit":"Edit event","calendar.view.list":"List","calendar.view.week":"Week","calendar.view.month":"Month","calendar.all_day":"All day","calendar.from":"from {time}","calendar.until":"until {time}","calendar.today":"Today","calendar.tomorrow":"Tomorrow","calendar.now":"Now","calendar.empty_day":"No events.","calendar.empty_list":"Nothing coming up.","calendar.more":"Show 30 more days","calendar.prev":"Back","calendar.next":"Next","calendar.back_today":"Back to today","calendar.week_of":"Week from {date}","calendar.whole_family":"Whole family","calendar.field.title":"What?","calendar.field.title_example":"e.g. football practice","calendar.field.all_day":"All day","calendar.field.date":"Date","calendar.field.start_date":"First day","calendar.field.end_date":"Last day","calendar.field.from_time":"From","calendar.field.to_time":"To","calendar.field.repeat":"Repeat","calendar.repeat.none":"Never","calendar.repeat.daily":"Daily","calendar.repeat.weekly":"Weekly","calendar.repeat.monthly":"Monthly","calendar.repeat.yearly":"Yearly","calendar.field.until":"Repeat until (optional)","calendar.field.who":"Who’s involved?","calendar.field.who_help":"Nobody selected means: the whole family.","calendar.field.location":"Place (optional)","calendar.field.notes":"Note (optional)","calendar.save":"Save event","calendar.delete":"Delete event","calendar.delete_confirm":"Really delete “{title}”?","calendar.error_end":"The end is before the start.","calendar.error":"The change wasn’t saved. The calendar shows the saved state again.","calendar.filter_all":"Everyone","calendar.calendars":"Choose calendars","calendar.calendars_text":"Which Home Assistant calendars the family planner shows, and whose they are. New events go to the family planner’s own calendar.","calendar.calendars_none":"No calendars in Home Assistant yet. Add iCloud, Google or other calendars under Settings → Devices & services.","calendar.calendar_person":"Belongs to","calendar.calendar_family":"Whole family","calendar.calendar_holidays":"Show as holidays","calendar.own":"Family planner","calendar.save_calendars":"Apply","calendar.setup_hint":"Also show your Home Assistant calendars here, for example iCloud or public holidays.","calendar.setup":"Choose calendars","calendar.failed":"Couldn’t read: {names}","calendar.loading":"Loading events …","calendar.read_only":"From the calendar “{name}”. Change it in the app this calendar belongs to.","calendar.details":"Event","calendar.scope":"Which events?","calendar.scope.one":"Only this one","calendar.scope.future":"This and all following","calendar.scope.all":"All","calendar.delete_confirm_scope":"Delete “{title}” ({scope})?","calendar.repeats":"Repeats","greeting.morning":"Good morning, {name}","greeting.day":"Hi, {name}","greeting.evening":"Good evening, {name}","greeting.anonymous":"Hello!","home.today":"Today","home.nothing_today":"Nothing planned yet today.","home.shopping":"Shopping list","home.list_empty":"Nothing to get.","home.to_list":"Go to list","home.weather_range":"Today {min}° to {max}°","home.events_count":"{n} events","home.to_calendar":"Go to calendar","home.tomorrow":"Tomorrow","home.nothing_tomorrow":"Nothing planned yet for tomorrow."};function v2(M){let H=M.startsWith("de")?l2:F5;return(C,V)=>{let L=H[C]??l2[C]??C;return V?L.replace(/\{(\w+)\}/g,(e,r)=>String(V[r]??"")):L}}var i7=Object.keys(l2);var M5="family_planner.active_member",R5=()=>{try{return localStorage.getItem(M5)}catch{return null}},_5=M=>{try{localStorage.setItem(M5,M)}catch{}},L5=(M,H)=>M&&typeof M=="object"&&"message"in M&&typeof M.message=="string"&&M.message?M.message:H,$5=300*1e3,U1=class{constructor(){this.hosts=new Set;this.calendarRequest=0;this.activeId=R5()}attach(H){this.hosts.add(H)}detach(H){this.hosts.delete(H)}notify(){for(let H of this.hosts)H.requestUpdate()}connect(H){this.hass=H,!this.unsubscribe&&(this.unsubscribe=H.connection.subscribeMessage(C=>this.handle(C),{type:"family_planner/subscribe"}),this.unsubscribe.catch(C=>{this.unsubscribe=void 0,this.fatal=L5(C,"Der Familienplaner ist nicht erreichbar"),this.notify()}))}disconnect(){let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}handle(H){H.type==="snapshot"?(this.data=H.data,this.session=H.session,this.fatal=void 0):H.type==="session"?this.session=H.session:this.data&&(H.collection==="family"?this.data={...this.data,family:H.item}:this.data={...this.data,[H.collection]:this.apply(H.collection,H)},(H.collection==="events"||H.collection==="family")&&this.reloadCalendar()),this.notify()}apply(H,C){let V=this.data[H],L=i=>"key"in i?i.key:i.id;if(C.op==="delete")return V.filter(i=>L(i)!==C.key);let e=V.findIndex(i=>L(i)===C.key);if(e===-1)return[...V,C.item];let r=[...V];return r[e]=C.item,r}async call(H,C={}){if(this.hass)try{return await this.hass.callWS({type:`family_planner/${H}`,...C})}catch(V){throw this.error=L5(V,"Unbekannter Fehler"),this.notify(),V}}dismissError(){this.error=void 0,this.notify()}get members(){return this.data?.members??[]}member(H){return H?this.members.find(C=>C.id===H):void 0}get me(){return this.member(this.session?.member_id)}get active(){return this.member(this.activeId)??this.me}get needsProfile(){return this.members.length>0&&!this.active}setActive(H){this.activeId=H,_5(H),this.notify()}get canManage(){if(!this.session?.can_manage)return!1;let H=this.active;return!H||H.role==="adult"}get hasAdult(){return this.members.some(H=>H.role==="adult")}saveFamily(H){return this.call("family/save",{name:H})}async saveMember(H){let{id:C,...V}=H,L=await this.call("member/save",{...V,...C?{member_id:C}:{}});return L&&!this.activeId&&L.user_id===this.session?.user_id&&this.setActive(L.id),L}deleteMember(H){return this.call("member/delete",{member_id:H})}users(){return this.call("users")}get shopping(){return this.data?.shopping_items??[]}get suggestions(){return this.data?.shopping_suggestions??[]}addText(H){return this.call("shopping/add",{text:H,by:this.active?.id??null})}addEntries(H,C="replace"){return this.call("shopping/add",{entries:H,mode:C,by:this.active?.id??null})}updateItem(H,C){return this.call("shopping/update",{item_id:H,...C})}toggle(H){let C=!H.checked;return this.handle({type:"change",collection:"shopping_items",op:"upsert",key:H.id,item:{...H,checked:C,checked_at:C?new Date().toISOString():null,checked_by:C?this.active?.id??null:null}}),this.call("shopping/check",{item_id:H.id,checked:C,by:this.active?.id??null}).catch(()=>{this.handle({type:"change",collection:"shopping_items",op:"upsert",key:H.id,item:H})})}removeItem(H){return this.call("shopping/delete",{item_ids:[H]})}clearChecked(){return this.call("shopping/clear_checked")}forgetSuggestion(H){return this.call("shopping/forget_suggestion",{key:H})}calendarSources(){let H=this.hass?.states,C=e=>String(H?.[e]?.attributes.friendly_name??e),V=[],L=this.data?.own_calendar;L&&V.push({entityId:L,name:C(L),memberId:null,holiday:!1,own:!0});for(let e of this.data?.family.calendars??[])e.entity_id===L||H&&!H[e.entity_id]||V.push({entityId:e.entity_id,name:C(e.entity_id),memberId:e.member_id,holiday:e.holidays,own:!1});return V}event(H){return H?this.data?.events.find(C=>C.id===H):void 0}loadCalendar(H,C){let V=this.calendar,L=V&&V.from.getTime()===H.getTime()&&V.to.getTime()===C.getTime();if(L&&(V.loading||Date.now()-V.loadedAt<$5))return;let e=this.hass;if(!e||!this.data)return;let r=++this.calendarRequest;this.calendar={from:H,to:C,items:L?V.items:[],loading:!0,failed:[],loadedAt:Date.now()},this.notify();let i=`start=${encodeURIComponent(H.toISOString())}&end=${encodeURIComponent(C.toISOString())}`,a=this.data.events,n=this.calendarSources();Promise.all(n.map(async o=>{try{return(await e.callApi("GET",`calendars/${o.entityId}?${i}`)).map(m=>Y2(o.entityId,m,{own:o.own,holiday:o.holiday,memberIds:o.own?a.find(l=>l.id===m.uid)?.member_ids??[]:o.memberId?[o.memberId]:[]}))}catch{return o.entityId}})).then(o=>{r===this.calendarRequest&&(this.calendar={from:H,to:C,items:o.flatMap(d=>typeof d=="string"?[]:d),loading:!1,failed:o.filter(d=>typeof d=="string"),loadedAt:Date.now()},this.notify())})}reloadCalendar(){let H=this.calendar;H&&(this.calendar={...H,loadedAt:0,loading:!1},this.loadCalendar(H.from,H.to))}saveEvent(H,C){return this.call("event/save",{...H,...C?{event_id:C.id,scope:C.scope??"all"}:{},...C?.occurrence?{occurrence:C.occurrence}:{}})}deleteEvent(H,C,V){return this.call("event/delete",{event_id:H,scope:V,...C?{occurrence:C}:{}})}saveCalendars(H){return this.call("calendar/settings",{calendars:H})}};var e5=c`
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
`;var G1=()=>({name:"",avatar:"🐰",color:"sky",role:"child",user_id:null}),r5=M=>({id:M.id,name:M.name,avatar:M.avatar,color:M.color,role:M.role,user_id:M.user_id});function Q1(M,H,C,V){let L=r=>C({...H,...r}),e=V.users??[];return t`
    <div class="profile-preview"><fp-avatar .member=${H} size="xl"></fp-avatar></div>

    <label class="field">
      <span class="field__label">${M("profile.name")}</span>
      <input
        class="input"
        .value=${H.name}
        maxlength="40"
        autocomplete="given-name"
        @input=${r=>L({name:r.target.value})}
      />
    </label>

    <fieldset class="field">
      <legend class="field__label">${M("profile.avatar")}</legend>
      <div class="avatar-grid">
        ${W2.map(r=>t`<label class="avatar-option">
            <input type="radio" name="avatar" .checked=${H.avatar===r} @change=${()=>L({avatar:r})} aria-label=${r} />
            <span aria-hidden="true">${r}</span>
          </label>`)}
      </div>
    </fieldset>

    <fieldset class="field">
      <legend class="field__label">${M("profile.color")}</legend>
      <div class="color-row">
        ${P1.map(r=>t`<label class="color-option" style="--member:${r.hex}">
            <input type="radio" name="color" .checked=${H.color===r.id} @change=${()=>L({color:r.id})} aria-label=${r.id} />
            <span aria-hidden="true"></span>
          </label>`)}
      </div>
    </fieldset>

    ${V.manage?t`
          <label class="field">
            <span class="field__label">${M("family.user")}</span>
            <select
              class="input"
              @change=${r=>{let i=r.target.value||null;L({user_id:i,role:i?"adult":H.role})}}
            >
              <option value="" ?selected=${!H.user_id}>${M("family.user_none")}</option>
              ${e.map(r=>t`<option
                  value=${r.id}
                  ?selected=${H.user_id===r.id}
                  ?disabled=${V.takenUsers?.has(r.id)&&H.user_id!==r.id}
                >
                  ${r.name}
                </option>`)}
            </select>
            <span class="help-text">${M("family.user_help")}</span>
          </label>
          ${H.user_id?A:t`<fieldset class="field">
                <legend class="field__label">${M("profile.role")}</legend>
                <div class="segments">
                  ${["child","adult"].map(r=>t`<label class="segment">
                      <input type="radio" name="role" .checked=${H.role===r} @change=${()=>L({role:r})} />
                      <span>${M(`role.${r}`)}</span>
                    </label>`)}
                </div>
              </fieldset>`}
        `:A}
  `}var x2={today:o2,calendar:s1,meals:d2,shopping:Z1,chores:t2},D5={meals:!1,chores:!0},E5=900,k=class extends y{constructor(){super(...arguments);this.narrow=!1;this.wide=!1;this.localTab="today";this.switcherOpen=!1;this.switcherKey=0;this.onboarding={...G1(),role:"adult"};this.store=new U1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=E5);this.t=v2("de")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(C.has("hass")&&this.hass){let V=this.hass.locale?.language??this.hass.language??"de";(!C.get("hass")||C.get("hass")?.language!==this.hass.language)&&(this.t=v2(V)),this.store.connect(this.hass)}this.toggleAttribute("wide",this.wide)}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0],V=Object.entries(M2).find(([,L])=>L===C);return V?V[0]:"today"}go(C){this.localTab=C,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${M2[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}tabButtons(C){let V=this.tab;return z2.map(L=>{let e=V===L;return C==="tabs"?t`<button type="button" class="tabs__btn" aria-current=${e?"page":"false"} @click=${()=>this.go(L)}>
          ${s(x2[L])}<span>${this.t(`tab.${L}`)}</span>
        </button>`:t`<button type="button" class="tabbar__btn" aria-current=${e?"page":"false"} @click=${()=>this.go(L)}>
        <span class="tabbar__icon">${s(x2[L])}</span>
        <span>${this.t(`tab.${L}`)}</span>
      </button>`})}view(){let C=this.tab,V={store:this.store,t:this.t};if(C==="today")return t`<fp-today-view
        .store=${V.store}
        .t=${V.t}
        @navigate=${e=>this.go(e.detail==="kalender"?"calendar":"shopping")}
      ></fp-today-view>`;if(C==="shopping")return t`<fp-shopping-view .store=${V.store} .t=${V.t}></fp-shopping-view>`;if(C==="calendar")return t`<fp-calendar-view .store=${V.store} .t=${V.t} ?wide=${this.wide}></fp-calendar-view>`;if(C==="family")return t`<fp-family-view .store=${V.store} .t=${V.t} @switch-profile=${()=>this.switcherOpen=!0}></fp-family-view>`;let L=D5[C]??!1;return t`<div class="placeholder">
      <span class="placeholder__icon tile--${C}" aria-hidden="true">${s(x2[C])}</span>
      <h2>${this.t("soon.title")}</h2>
      <p>${this.t(L?"soon.text":"soon.text_one",{area:this.t(`tab.${C}`)})}</p>
    </div>`}switcher(){if(!this.switcherOpen&&!this.store.needsProfile)return A;let C=this.t,V=this.store,L=V.needsProfile;return V5(this.switcherKey,t`
      <fp-sheet
        .heading=${C("switcher.title")}
        .closeLabel=${C("common.close")}
        @closed=${()=>{this.switcherOpen=!1,this.switcherKey++}}
      >
        ${L?t`<p class="help-text">${C("switcher.pick")}</p>`:A}
        <div class="switcher-grid">
          ${V.members.map(e=>t`<button
              type="button"
              class="switcher-btn"
              aria-pressed=${V.active?.id===e.id?"true":"false"}
              @click=${()=>{V.setActive(e.id),this.renderRoot.querySelector("fp-sheet")?.close()}}
            >
              <fp-avatar .member=${e} size="l" ?active=${V.active?.id===e.id}></fp-avatar>
              <span class="switcher-btn__name">${e.name}</span>
              ${e.id===V.me?.id?t`<span class="switcher-btn__hint">${C("switcher.you")}</span>`:A}
            </button>`)}
        </div>
      </fp-sheet>
    `)}welcome(){let C=this.t;return t`<div class="welcome stack stack--wide">
      <header class="stack">
        <h1>${C("onboarding.title")}</h1>
        <p class="help-text">${C("onboarding.text")}</p>
      </header>
      <form
        class="stack"
        @submit=${async V=>{V.preventDefault(),this.onboarding.name.trim()&&await this.store.saveMember({...this.onboarding,name:this.onboarding.name.trim(),role:"adult"}).catch(()=>{})}}
      >
        ${Q1(C,this.onboarding,V=>this.onboarding=V,{manage:!1})}
        ${this.store.error?t`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:A}
        <button class="btn btn--primary" ?disabled=${!this.onboarding.name.trim()}>${C("onboarding.create")}</button>
      </form>
    </div>`}render(){let C=this.t,V=this.store,L=t`<span class="menu"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button></span>`;if(V.fatal)return t`<div class="topbar">${L}</div>
        <div class="placeholder">
          <h2>${C("common.error",{message:V.fatal})}</h2>
          <button class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button>
        </div>`;if(!V.data)return t`<div class="topbar">${L}</div>
        <div class="loading" role="status"><span aria-hidden="true">🦊</span>${C("common.loading")}</div>`;if(!V.hasAdult)return t`<div class="topbar">${L}<h1 class="topbar__family">${V.data.family.name}</h1></div>
        ${this.welcome()}`;let e=V.active;return t`
      <div class="topbar">
        ${this.narrow?L:A}
        <h1 class="topbar__family">${V.data.family.name}</h1>
        ${this.wide?t`<nav class="tabs" aria-label=${C("nav.label")}>${this.tabButtons("tabs")}</nav>`:A}
        <button
          type="button"
          class="topbar__me"
          @click=${()=>this.go("family")}
          aria-label=${`${C("tab.family")} – ${e?.name??""}`}
          aria-current=${this.tab==="family"?"page":"false"}
        >
          ${e?t`<fp-avatar .member=${e} size="s" ?active=${this.tab==="family"}></fp-avatar>`:A}
        </button>
      </div>
      <main class="content ${this.tab==="calendar"||this.tab==="today"?"content--wide":""}">${this.view()}</main>
      ${this.wide?A:t`<nav class="tabbar" aria-label=${C("nav.label")}>${this.tabButtons("tabbar")}</nav>`}
      ${this.switcher()}
    `}};k.styles=[e5,g,c`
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
    `],p([u({attribute:!1})],k.prototype,"hass",2),p([u({type:Boolean})],k.prototype,"narrow",2),p([u({attribute:!1})],k.prototype,"route",2),p([u({attribute:!1})],k.prototype,"panel",2),p([v()],k.prototype,"wide",2),p([v()],k.prototype,"localTab",2),p([v()],k.prototype,"switcherOpen",2),p([v()],k.prototype,"switcherKey",2),p([v()],k.prototype,"onboarding",2);var R=class extends O{constructor(){super(...arguments);this.busy=!1;this.renaming=!1;this.familyName=""}roleLabel(C){if(C.role==="child")return this.t("role.child");let V=this.users?.find(L=>L.id===C.user_id);return C.user_id?V&&V.name!==C.name?this.t("role.adult_linked",{user:V.name}):this.t("role.adult_account"):this.t("role.adult")}updated(){this.store.canManage&&this.users===void 0&&(this.users=[],this.store.users().then(C=>this.users=C??[],()=>{}))}canEdit(C){return this.store.canManage||C.id===this.store.me?.id}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!!this.draft?.name.trim()){this.busy=!0;try{await this.store.saveMember({...this.draft,name:this.draft.name.trim()}),this.closeSheet()}catch{}finally{this.busy=!1}}}async deleteProfile(){let C=this.draft;if(!(!C?.id||!confirm(this.t("family.delete_confirm",{name:C.name}))))try{await this.store.deleteMember(C.id),this.closeSheet()}catch{}}async rename(C){if(C.preventDefault(),!!this.familyName.trim())try{await this.store.saveFamily(this.familyName.trim()),this.closeSheet()}catch{}}profileSheet(){let C=this.draft;if(!C)return A;let V=this.t,L=!C.id,e=this.store.canManage,r=new Set(this.store.members.map(i=>i.user_id).filter(i=>!!i));return t`
      <fp-sheet
        .heading=${V(L?"family.new_profile":"family.edit_profile")}
        .closeLabel=${V("common.close")}
        @closed=${()=>this.draft=void 0}
      >
        <form class="stack" @submit=${this.save}>
          ${Q1(V,C,i=>this.draft=i,{users:this.users,takenUsers:r,manage:e})}
          ${this.store.error?t`<p class="error-text" role="alert">${V("family.error",{message:this.store.error})}</p>`:A}
          <button class="btn btn--primary" ?disabled=${!C.name.trim()||this.busy}>
            ${V(L?"family.create":"family.save")}
          </button>
          ${!L&&e&&C.id!==this.store.me?.id?t`<button type="button" class="btn btn--danger" @click=${this.deleteProfile}>${s(N)} ${V("family.delete")}</button>`:A}
        </form>
      </fp-sheet>
    `}renameSheet(){if(!this.renaming)return A;let C=this.t;return t`
      <fp-sheet .heading=${C("family.rename")} .closeLabel=${C("common.close")} @closed=${()=>this.renaming=!1}>
        <form class="stack" @submit=${this.rename}>
          <label class="field">
            <span class="field__label">${C("family.name")}</span>
            <input class="input" .value=${this.familyName} maxlength="40" @input=${V=>this.familyName=V.target.value} />
          </label>
          <button class="btn btn--primary" ?disabled=${!this.familyName.trim()}>${C("family.save")}</button>
        </form>
      </fp-sheet>
    `}openSheet(C){this.store.dismissError(),this.draft=C}render(){let C=this.t,V=this.store;return t`
      <div class="stack stack--wide">
        <header class="family-head">
          <h1>${V.data?.family.name}</h1>
          ${V.canManage?t`<button
                type="button"
                class="icon-btn"
                aria-label=${C("family.rename")}
                @click=${()=>{this.familyName=V.data?.family.name??"",this.renaming=!0}}
              >
                ${s(_1)}
              </button>`:A}
        </header>

        <section class="stack">
          <h2 class="section-title">${C("family.members")}</h2>
          <ul class="member-list">
            ${V.members.map(L=>t`<li class="member-row">
                <fp-avatar .member=${L} size="m"></fp-avatar>
                <span class="member-row__text">
                  <strong>${L.name}</strong>
                  <span>${this.roleLabel(L)}</span>
                </span>
                ${this.canEdit(L)?t`<button type="button" class="icon-btn" aria-label=${`${C("family.edit_profile")}: ${L.name}`} @click=${()=>this.openSheet(r5(L))}>
                      ${s(_1)}
                    </button>`:A}
              </li>`)}
          </ul>
          ${V.canManage?t`<button type="button" class="btn" @click=${()=>this.openSheet(G1())}>${s(I)} ${C("family.add_profile")}</button>`:t`<p class="help-text">${C("family.manage_hint")}</p>`}
          <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("switch-profile",{bubbles:!0,composed:!0}))}>
            ${s(r2)} ${C("family.switch_profile")}
          </button>
        </section>
      </div>
      ${this.profileSheet()} ${this.renameSheet()}
    `}};R.styles=[g,c`
      :host { display: block; }
      .family-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-4); }
      .family-head h1 { font-size: var(--fs-hero); font-weight: 600; }
    `],p([v()],R.prototype,"draft",2),p([v()],R.prototype,"users",2),p([v()],R.prototype,"busy",2),p([v()],R.prototype,"renaming",2),p([v()],R.prototype,"familyName",2);var C1=[{id:"produce",emoji:"🥕"},{id:"bakery",emoji:"🥖"},{id:"dairy",emoji:"🧀"},{id:"meat_fish",emoji:"🥩"},{id:"pantry",emoji:"🥫"},{id:"frozen",emoji:"🧊"},{id:"sweets",emoji:"🍫"},{id:"drinks",emoji:"🧃"},{id:"toiletries",emoji:"🧴"},{id:"household",emoji:"🧽"},{id:"other",emoji:"🛒"}],A1=M=>(C1.find(H=>H.id===M)??C1[C1.length-1]).emoji,s2=M=>{let H=C1.findIndex(C=>C.id===M);return H===-1?C1.length:H};var N5={g:["g","gr","gramm"],kg:["kg","kilo"],ml:["ml"],l:["l","liter"],EL:["el","essl","esslöffel","tbsp"],TL:["tl","teel","teelöffel","tsp"],Prise:["prise","prisen","pinch"],Msp:["msp","messerspitze"],Stück:["stück","stk","st"],x:["x"],Dose:["dose","dosen","can"],Bund:["bund","bunch"],Zehe:["zehe","zehen","clove","cloves"],Packung:["packung","packungen","pck","pkg"],Becher:["becher"],Glas:["glas","gläser"],Tasse:["tasse","tassen","cup","cups"],Scheibe:["scheibe","scheiben","slice","slices"],Flasche:["flasche","flaschen"],Beutel:["beutel"],Netz:["netz"],Tüte:["tüte","tüten"]},o5=new Map(Object.entries(N5).flatMap(([M,H])=>H.map(C=>[C,M]))),A5=[...o5.keys()].sort((M,H)=>H.length-M.length).join("|");var K1={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3},d5="(\\d+\\s*[½¼¾⅓⅔]|\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔])",I5=new RegExp(`^${d5}\\s*(?:(${A5})\\.?(?=\\s|$))?\\s*(.+)$`,"i"),W5=new RegExp(`^(.+?)\\s+${d5}\\s*(?:(${A5})\\.?)?$`,"i");function t5(M){let H=M.replace(/\s+/g," ").trim(),C=H.match(/^(\d+) ?([½¼¾⅓⅔])$/);if(C)return Number(C[1])+K1[C[2]];if(K1[H])return K1[H];if(C=H.match(/^(?:(\d+) )?(\d+)\/(\d+)$/),C)return Number(C[3])===0?null:(C[1]?Number(C[1]):0)+Number(C[2])/Number(C[3]);let V=Number(H.replace(",","."));return H!==""&&Number.isFinite(V)?V:null}var i5=M=>M?o5.get(M.toLowerCase().replace(/\.$/,""))??M:null;function z5(M){let H=M.trim().replace(/\s+/g," ").replace(/^[-–•*]\s*/,"");if(!H)return null;let C=H.match(I5);return C&&C[3].trim()?{amount:t5(C[1]),unit:i5(C[2]),name:C[3].trim()}:(C=H.match(W5),C?{amount:t5(C[2]),unit:i5(C[3]),name:C[1].trim()}:{amount:null,unit:null,name:H})}function U5(M){if(M===null)return"";let H=Math.floor(M),C=M-H;if(M<10){let V=Object.entries(K1).find(([,L])=>Math.abs(C-L)<.02);if(V)return H?`${H} ${V[0]}`:V[0]}return new Intl.NumberFormat("de-DE",{maximumFractionDigits:M>=100?0:1}).format(M)}var a5={Zehe:"Zehen",Dose:"Dosen",Packung:"Packungen",Tasse:"Tassen",Scheibe:"Scheiben",Flasche:"Flaschen",Prise:"Prisen",Tüte:"Tüten"};function G5(M,H){let C=U5(M);return C?H?H==="x"?`${C}x`:`${C} ${M!==null&&M>1&&a5[H]?a5[H]:H}`:C:H||null}function Z2(M){let H=z5(M);return H?{name:H.name,quantity:G5(H.amount,H.unit)}:{name:"",quantity:null}}var Q5=10,T=class extends O{constructor(){super(...arguments);this.input="";this.copied=!1;this.editName="";this.editQuantity="";this.editCategory="other"}get open(){return this.store.shopping.filter(C=>!C.checked).sort((C,V)=>C.created_at.localeCompare(V.created_at))}get trolley(){return this.store.shopping.filter(C=>C.checked).sort((C,V)=>(V.checked_at??"").localeCompare(C.checked_at??""))}groups(C){let V=new Map;for(let L of C)V.set(L.category,[...V.get(L.category)??[],L]);return[...V.entries()].sort(([L],[e])=>s2(L)-s2(e))}chips(C,V){let L=new Set(C.map(r=>r.name.toLowerCase())),e=r=>V&&r.key.startsWith(V)?1:0;return this.store.suggestions.filter(r=>!L.has(r.key)&&(!V||r.key.includes(V))).sort((r,i)=>e(i)-e(r)||i.use_count-r.use_count).slice(0,Q5)}submit(C){C.preventDefault();let V=this.input.trim();V&&(this.input="",this.store.addText(V).catch(()=>{this.input=V}))}pickChip(C){let{quantity:V}=Z2(this.input);this.input="",this.store.addEntries([{name:C.name,quantity:V,category:C.category}]).catch(()=>{})}async share(C){let V=[this.t("shopping.title"),...C.flatMap(([L,e])=>["",`${A1(L)} ${this.t(`category.${L}`)}`,...e.map(r=>`– ${r.name}${r.quantity?` (${r.quantity})`:""}`)])].join(`
`);if(navigator.share){navigator.share({text:V}).catch(()=>{});return}try{await navigator.clipboard.writeText(V),this.copied=!0,setTimeout(()=>this.copied=!1,2e3)}catch{}}edit(C){this.editing=C,this.editName=C.name,this.editQuantity=C.quantity??"",this.editCategory=C.category}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}saveEdit(C){C.preventDefault();let V=this.editing;!V||!this.editName.trim()||(this.store.updateItem(V.id,{name:this.editName.trim(),quantity:this.editQuantity.trim()||null,category:this.editCategory}).catch(()=>{}),this.closeSheet())}row(C,V){let L=this.t;return t`
      <li class="item ${C.checked?"item--checked":""}">
        <button
          type="button"
          class="check"
          aria-pressed=${C.checked?"true":"false"}
          aria-label=${L(C.checked?"shopping.uncheck":"shopping.check",{name:C.name})}
          @click=${()=>this.store.toggle(C)}
        >
          ${s(F1)}
        </button>
        <button type="button" class="item__body" @click=${()=>this.edit(C)}>
          <span class="item__name">${C.name}</span>
          ${C.quantity?t`<span class="item__qty">${C.quantity}</span>`:A}
        </button>
        ${V?t`<span class="item__who" title=${L("shopping.added_by",{name:V.name})}>
              <fp-avatar .member=${V} size="xs"></fp-avatar>
            </span>`:A}
      </li>
    `}editSheet(){let C=this.t,V=this.editing;if(!V)return A;let L=this.store.suggestions.some(e=>e.key===V.name.toLowerCase());return t`
      <fp-sheet .heading=${C("shopping.edit")} .closeLabel=${C("common.close")} @closed=${()=>this.editing=void 0}>
        <form class="stack" @submit=${this.saveEdit}>
          <label class="field">
            <span class="field__label">${C("shopping.name")}</span>
            <input class="input" .value=${this.editName} maxlength="80" @input=${e=>this.editName=e.target.value} />
          </label>
          <label class="field">
            <span class="field__label">${C("shopping.quantity")}</span>
            <input
              class="input"
              .value=${this.editQuantity}
              maxlength="30"
              placeholder=${C("shopping.quantity_example")}
              @input=${e=>this.editQuantity=e.target.value}
            />
          </label>
          <fieldset class="field">
            <legend class="field__label">${C("shopping.category")}</legend>
            <div class="category-grid">
              ${C1.map(e=>t`
                  <label class="category-option">
                    <input type="radio" name="category" .checked=${this.editCategory===e.id} @change=${()=>this.editCategory=e.id} />
                    <span><span aria-hidden="true">${e.emoji}</span>${C(`category.${e.id}`)}</span>
                  </label>
                `)}
            </div>
          </fieldset>
          <button class="btn btn--primary" ?disabled=${!this.editName.trim()}>${C("shopping.save")}</button>
          <div class="btn-row btn-row--center">
            <button
              type="button"
              class="btn btn--danger btn--small"
              @click=${()=>{this.store.removeItem(V.id).catch(()=>{}),this.closeSheet()}}
            >
              ${s(N)} ${C("shopping.delete")}
            </button>
            ${L?t`<button
                  type="button"
                  class="btn btn--quiet btn--small"
                  @click=${()=>{this.store.forgetSuggestion(V.name.toLowerCase()).catch(()=>{}),this.closeSheet()}}
                >
                  ${s(n2)} ${C("shopping.forget")}
                </button>`:A}
          </div>
        </form>
      </fp-sheet>
    `}render(){let C=this.t,V=this.store,L=this.open,e=this.trolley,r=this.groups(L),i=Z2(this.input).name.toLowerCase(),a=this.chips(L,i);return t`
      <div class="stack stack--wide">
        <header class="page-head">
          <div>
            <h1>${C("shopping.title")}</h1>
            ${L.length?t`<p class="page-head__info">${C("shopping.open_count",{n:L.length})}</p>`:A}
          </div>
          ${L.length?t`<button
                type="button"
                class="icon-btn"
                @click=${()=>this.share(r)}
                aria-label=${this.copied?C("shopping.copied"):C("shopping.share")}
              >
                ${s(this.copied?F1:A2)}
              </button>`:A}
        </header>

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
              maxlength="100"
              @input=${n=>this.input=n.target.value}
            />
            <button class="icon-btn icon-btn--primary" ?disabled=${!this.input.trim()} aria-label=${C("shopping.add")}>
              ${s(I)}
            </button>
          </form>
          <p id="shopping-help" class="help-text">${C("shopping.input_help")}</p>

          ${a.length?t`<div class="chips" role="group" aria-label=${C(i?"shopping.matching":"shopping.frequent")}>
                ${r1(a,n=>n.key,n=>t`<button type="button" class="chip" @click=${()=>this.pickChip(n)}>
                    <span aria-hidden="true">${A1(n.category)}</span>${n.name}
                  </button>`)}
              </div>`:A}
        </div>

        ${V.error?t`<div class="notice notice--error" role="alert">
              <p>${C("shopping.error")}</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:A}

        ${L.length===0?t`<div class="placeholder placeholder--compact">
              <span class="placeholder__icon tile--shopping" aria-hidden="true">🛒</span>
              <h2>${C("shopping.empty_title")}</h2>
              <p>${C("shopping.empty_text")}</p>
              <p class="help-text">${C("shopping.assist_hint")}</p>
            </div>`:A}

        ${r.map(([n,o])=>t`
            <section class="group">
              <h2 class="group__title"><span aria-hidden="true">${A1(n)}</span>${C(`category.${n}`)}</h2>
              <ul class="item-list">
                ${r1(o,d=>d.id,d=>this.row(d,V.member(d.added_by)))}
              </ul>
            </section>
          `)}

        ${e.length?t`<section class="group group--trolley">
              <h2 class="group__title"><span aria-hidden="true">🛒</span>${C("shopping.in_trolley")} (${e.length})</h2>
              <ul class="item-list">
                ${r1(e,n=>n.id,n=>this.row(n,V.member(n.checked_by)))}
              </ul>
              <button type="button" class="btn btn--small" @click=${()=>V.clearChecked().catch(()=>{})}>
                ${s(N)} ${C("shopping.clear_checked")}
              </button>
            </section>`:A}
      </div>
      ${this.editSheet()}
    `}};T.styles=[g,c`
      :host { display: block; }
    `],p([v()],T.prototype,"input",2),p([v()],T.prototype,"editing",2),p([v()],T.prototype,"copied",2),p([v()],T.prototype,"editName",2),p([v()],T.prototype,"editQuantity",2),p([v()],T.prototype,"editCategory",2);var n5=c`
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
.panel__icon svg { width: 20px; height: 20px; }
.panel__more svg { width: 18px; height: 18px; }
.home-head__hello h1 { font-weight: 600; }
.clock { font-weight: 500; }
.agenda__what strong { font-size: var(--fs-body); }
.agenda fp-avatar { flex: none; }
`;var c2=10,K5={"clear-night":"🌙",cloudy:"☁️",exceptional:"⚠️",fog:"🌫️",hail:"🧊",lightning:"🌩️","lightning-rainy":"⛈️",partlycloudy:"⛅",pouring:"🌧️",rainy:"🌦️",snowy:"❄️","snowy-rainy":"🌨️",sunny:"☀️",windy:"💨","windy-variant":"💨"};function q5(M){return M<11?"greeting.morning":M<18?"greeting.day":"greeting.evening"}var H1=class extends O{constructor(){super(...arguments);this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.stopForecast()}get weatherEntity(){let C=this.store.hass?.states??{};return Object.keys(C).filter(V=>V.startsWith("weather.")).sort()[0]}stopForecast(){this.unsubscribeForecast?.then(C=>C()).catch(()=>{}),this.unsubscribeForecast=void 0,this.forecastEntity=void 0}ensureForecast(C){let V=this.store.hass;!V||C===this.forecastEntity||(this.stopForecast(),C&&(this.forecastEntity=C,this.unsubscribeForecast=V.connection.subscribeMessage(L=>this.forecast=L.forecast,{type:"weather/subscribe_forecast",entity_id:C,forecast_type:"daily"}),this.unsubscribeForecast.catch(()=>this.forecast=void 0)))}willUpdate(){let C=B(this.now);this.store.loadCalendar(C,h(C,2)),this.ensureForecast(this.weatherEntity)}go(C){this.dispatchEvent(new CustomEvent("navigate",{detail:C,bubbles:!0,composed:!0}))}weather(){let C=this.weatherEntity,V=C?this.store.hass?.states?.[C]:void 0;if(!V||V.state==="unavailable"||V.state==="unknown")return A;let L=V.attributes.temperature,e=V.attributes.temperature_unit??"°",r=this.forecast?.find(o=>Z(new Date(o.datetime))===Z(this.now))??this.forecast?.[0],a=this.store.hass?.formatEntityState?.(V)??V.state,n=o=>Math.round(o);return t`
      <p class="weather" title=${a}>
        <span aria-hidden="true">${K5[V.state]??"🌡️"}</span>
        ${L!==void 0?t`<strong>${n(L)}${e.startsWith("°")?"°":` ${e}`}</strong>`:A}
        <span>${a}</span>
      </p>
      ${r?.temperature!==void 0&&r.templow!==void 0?t`<p class="weather__range">${this.t("home.weather_range",{min:n(r.templow),max:n(r.temperature)})}</p>`:A}
    `}agenda(C,V,L){let e=this.t,r=this.store.hass?.language??"de";return C.length?t`<ul class="agenda">
      ${C.map(i=>{let a=this.store.member(i.memberIds[0]),n=z1(i,this.now)&&Z(V)===Z(this.now);return t`<li
          class="agenda__item ${n?"agenda__item--now":""} ${i.holiday?"agenda__item--holiday":""}"
          style=${a&&!i.holiday?`--event-color:${Y(a.color)}`:""}
        >
          <span class="agenda__when">
            ${i.allDay?e("calendar.all_day"):u1(i,V,e,r).split(" – ")[0]}
            ${n?t`<small>${e("calendar.now")}</small>`:A}
          </span>
          <span class="agenda__what">
            <strong>${i.title}</strong>
            ${i.location?t`<span>${i.location}</span>`:A}
          </span>
          ${a?t`<fp-avatar .member=${a} size="s"></fp-avatar>`:t`<span></span>`}
        </li>`})}
    </ul>`:t`<p class="panel__empty">${L}</p>`}render(){let C=this.t,V=this.store,L=V.hass?.language??"de",e=this.now,r=B(e),i=h(r,1),a=V.calendar?.items??[],n=i1(a.filter(x=>a1(x,r))),o=e.getHours()>=17,d=i1(a.filter(x=>a1(x,i))),m=V.shopping.filter(x=>!x.checked).sort((x,f)=>x.created_at.localeCompare(f.created_at)),l=V.active;return t`<div class="home">
      <header class="home-head">
        <div class="home-head__hello">
          <h1>${l?C(q5(e.getHours()),{name:l.name}):C("greeting.anonymous")}</h1>
          <p>${new Intl.DateTimeFormat(L,{weekday:"long",day:"numeric",month:"long"}).format(e)}</p>
        </div>
        <div class="home-head__now">
          <time class="clock" datetime=${e.toISOString()}>
            ${new Intl.DateTimeFormat(L,{hour:"2-digit",minute:"2-digit"}).format(e)}
          </time>
          ${this.weather()}
        </div>
      </header>

      <div class="family-row family-row--compact" role="group" aria-label=${C("switcher.title")}>
        ${V.members.map(x=>t`<button type="button" class="family-row__btn" aria-pressed=${l?.id===x.id?"true":"false"} @click=${()=>V.setActive(x.id)}>
            <fp-avatar .member=${x} size="m" ?active=${l?.id===x.id}></fp-avatar>
            <span>${x.name}</span>
          </button>`)}
      </div>

      <div class="home-grid">
        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--calendar" aria-hidden="true">${s(s1)}</span>
            <h2>${C("home.today")}</h2>
            ${n.length?t`<span class="count-chip">${C("home.events_count",{n:n.length})}</span>`:A}
          </header>
          ${this.agenda(n,r,C("home.nothing_today"))}
          ${o?t`<h3 class="group__title">${C("home.tomorrow")}</h3>
                ${this.agenda(d,i,C("home.nothing_tomorrow"))}`:A}
          <button type="button" class="panel__more" @click=${()=>this.go("kalender")}>${C("home.to_calendar")} ${s(L1)}</button>
        </section>

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--shopping" aria-hidden="true">${s(Z1)}</span>
            <h2>${C("home.shopping")}</h2>
            ${m.length?t`<span class="count-chip">${C("shopping.open_count",{n:m.length})}</span>`:A}
          </header>
          ${m.length===0?t`<p class="panel__empty">${C("home.list_empty")}</p>`:t`<ul class="tag-list">
                ${m.slice(0,c2).map(x=>t`<li class="tag"><span aria-hidden="true">${A1(x.category)}</span>${x.name}</li>`)}
                ${m.length>c2?t`<li class="tag tag--more">+${m.length-c2}</li>`:A}
              </ul>`}
          <button type="button" class="panel__more" @click=${()=>this.go("einkauf")}>${C("home.to_list")} ${s(L1)}</button>
        </section>
      </div>
    </div>`}};H1.styles=[g,z,n5,c`
      :host { display: block; }
    `],p([v()],H1.prototype,"now",2),p([v()],H1.prototype,"forecast",2);F("fp-avatar",E);F("fp-sheet",W);F("fp-shopping-view",T);F("fp-family-view",R);F("fp-calendar-view",b);F("fp-today-view",H1);F("fp-event-editor",S);F("fp-calendar-settings",J);F("family-planner-panel",k);U2("FAMILIENPLANER");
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
