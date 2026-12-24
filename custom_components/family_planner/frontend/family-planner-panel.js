/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var A5=Object.defineProperty;var d5=Object.getOwnPropertyDescriptor;var n=(M,H,C,V)=>{for(var L=V>1?void 0:V?d5(H,C):H,e=M.length-1,r;e>=0;e--)(r=M[e])&&(L=(V?r(H,C,L):r(L))||L);return V&&L&&A5(H,C,L),L};var m1=globalThis,l1=m1.ShadowRoot&&(m1.ShadyCSS===void 0||m1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,N1=Symbol(),Z2=new WeakMap,r1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==N1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(l1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=Z2.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&Z2.set(C,H))}return H}toString(){return this.cssText}},c2=M=>new r1(typeof M=="string"?M:M+"",void 0,N1),c=(M,...H)=>{let C=M.length===1?M[0]:H.reduce((V,L,e)=>V+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[e+1],M[0]);return new r1(C,M,N1)},u2=(M,H)=>{if(l1)M.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=m1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,M.appendChild(V)}},I1=l1?M=>M:M=>M instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return c2(C)})(M):M;var{is:p5,defineProperty:n5,getOwnPropertyDescriptor:m5,getOwnPropertyNames:l5,getOwnPropertySymbols:v5,getPrototypeOf:x5}=Object,v1=globalThis,S2=v1.trustedTypes,s5=S2?S2.emptyScript:"",Z5=v1.reactiveElementPolyfillSupport,t1=(M,H)=>M,i1={toAttribute(M,H){switch(H){case Boolean:M=M?s5:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,H){let C=M;switch(H){case Boolean:C=M!==null;break;case Number:C=M===null?null:Number(M);break;case Object:case Array:try{C=JSON.parse(M)}catch{C=null}}return C}},x1=(M,H)=>!p5(M,H),h2={attribute:!0,type:String,converter:i1,reflect:!1,useDefault:!1,hasChanged:x1};Symbol.metadata??=Symbol("metadata"),v1.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=h2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&n5(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:e}=m5(this.prototype,H)??{get(){return this[C]},set(r){this[C]=r}};return{get:L,set(r){let t=L?.call(this);e?.call(this,r),this.requestUpdate(H,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??h2}static _$Ei(){if(this.hasOwnProperty(t1("elementProperties")))return;let H=x5(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(t1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(t1("properties"))){let C=this.properties,V=[...l5(C),...v5(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(I1(L))}else H!==void 0&&C.push(I1(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return u2(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:i1).toAttribute(C,V.type);this._$Em=H,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let e=V.getPropertyOptions(L),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:i1;this._$Em=L;let t=r.fromAttribute(C,e.type);this[L]=t??this._$Ej?.get(L)??t,this._$Em=null}}requestUpdate(H,C,V,L=!1,e){if(H!==void 0){let r=this.constructor;if(L===!1&&(e=this[H]),V??=r.getPropertyOptions(H),!((V.hasChanged??x1)(e,C)||V.useDefault&&V.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:e},r){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??C??this[H]),e!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,e]of V){let{wrapped:r}=e,t=this[L];r!==!0||this._$AL.has(L)||t===void 0||this.C(L,void 0,e,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[t1("elementProperties")]=new Map,R[t1("finalized")]=new Map,Z5?.({ReactiveElement:R}),(v1.reactiveElementVersions??=[]).push("2.1.2");var z1=globalThis,f2=M=>M,s1=z1.trustedTypes,g2=s1?s1.createPolicy("lit-html",{createHTML:M=>M}):void 0,U1="$lit$",D=`lit$${Math.random().toFixed(9).slice(2)}$`,G1="?"+D,c5=`<${G1}>`,Q=document,o1=()=>Q.createComment(""),A1=M=>M===null||typeof M!="object"&&typeof M!="function",Q1=Array.isArray,B2=M=>Q1(M)||typeof M?.[Symbol.iterator]=="function",W1=`[ 	
\f\r]`,a1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O2=/-->/g,b2=/>/g,U=RegExp(`>|${W1}(?:([^\\s"'>=/]+)(${W1}*=${W1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),y2=/'/g,k2=/"/g,P2=/^(?:script|style|textarea|title)$/i,K1=M=>(H,...C)=>({_$litType$:M,strings:H,values:C}),i=K1(1),T2=K1(2),j5=K1(3),_=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),w2=new WeakMap,G=Q.createTreeWalker(Q,129);function F2(M,H){if(!Q1(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return g2!==void 0?g2.createHTML(H):H}var R2=(M,H)=>{let C=M.length-1,V=[],L,e=H===2?"<svg>":H===3?"<math>":"",r=a1;for(let t=0;t<C;t++){let a=M[t],p,o,A=-1,l=0;for(;l<a.length&&(r.lastIndex=l,o=r.exec(a),o!==null);)l=r.lastIndex,r===a1?o[1]==="!--"?r=O2:o[1]!==void 0?r=b2:o[2]!==void 0?(P2.test(o[2])&&(L=RegExp("</"+o[2],"g")),r=U):o[3]!==void 0&&(r=U):r===U?o[0]===">"?(r=L??a1,A=-1):o[1]===void 0?A=-2:(A=r.lastIndex-o[2].length,p=o[1],r=o[3]===void 0?U:o[3]==='"'?k2:y2):r===k2||r===y2?r=U:r===O2||r===b2?r=a1:(r=U,L=void 0);let v=r===U&&M[t+1].startsWith("/>")?" ":"";e+=r===a1?a+c5:A>=0?(V.push(p),a.slice(0,A)+U1+a.slice(A)+D+v):a+D+(A===-2?t:v)}return[F2(M,e+(M[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},d1=class M{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let e=0,r=0,t=H.length-1,a=this.parts,[p,o]=R2(H,C);if(this.el=M.createElement(p,V),G.currentNode=this.el.content,C===2||C===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(L=G.nextNode())!==null&&a.length<t;){if(L.nodeType===1){if(L.hasAttributes())for(let A of L.getAttributeNames())if(A.endsWith(U1)){let l=o[r++],v=L.getAttribute(A).split(D),Z=/([.?@])?(.*)/.exec(l);a.push({type:1,index:e,name:Z[2],strings:v,ctor:Z[1]==="."?c1:Z[1]==="?"?u1:Z[1]==="@"?S1:q}),L.removeAttribute(A)}else A.startsWith(D)&&(a.push({type:6,index:e}),L.removeAttribute(A));if(P2.test(L.tagName)){let A=L.textContent.split(D),l=A.length-1;if(l>0){L.textContent=s1?s1.emptyScript:"";for(let v=0;v<l;v++)L.append(A[v],o1()),G.nextNode(),a.push({type:2,index:++e});L.append(A[l],o1())}}}else if(L.nodeType===8)if(L.data===G1)a.push({type:2,index:e});else{let A=-1;for(;(A=L.data.indexOf(D,A+1))!==-1;)a.push({type:7,index:e}),A+=D.length-1}e++}}static createElement(H,C){let V=Q.createElement("template");return V.innerHTML=H,V}};function K(M,H,C=M,V){if(H===_)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,e=A1(H)?void 0:H._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(M),L._$AT(M,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=K(M,L._$AS(M,H.values),L,V)),H}var Z1=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??Q).importNode(C,!0);G.currentNode=L;let e=G.nextNode(),r=0,t=0,a=V[0];for(;a!==void 0;){if(r===a.index){let p;a.type===2?p=new J(e,e.nextSibling,this,H):a.type===1?p=new a.ctor(e,a.name,a.strings,this,H):a.type===6&&(p=new h1(e,this,H)),this._$AV.push(p),a=V[++t]}r!==a?.index&&(e=G.nextNode(),r++)}return G.currentNode=Q,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},J=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=K(this,H,C),A1(H)?H===d||H==null||H===""?(this._$AH!==d&&this._$AR(),this._$AH=d):H!==this._$AH&&H!==_&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):B2(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==d&&A1(this._$AH)?this._$AA.nextSibling.data=H:this.T(Q.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=d1.createElement(F2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let e=new Z1(L,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(H){let C=w2.get(H.strings);return C===void 0&&w2.set(H.strings,C=new d1(H)),C}k(H){Q1(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let e of H)L===C.length?C.push(V=new M(this.O(o1()),this.O(o1()),this,this.options)):V=C[L],V._$AI(e),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=f2(H).nextSibling;f2(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,e){this.type=1,this._$AH=d,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=d}_$AI(H,C=this,V,L){let e=this.strings,r=!1;if(e===void 0)H=K(this,H,C,0),r=!A1(H)||H!==this._$AH&&H!==_,r&&(this._$AH=H);else{let t=H,a,p;for(H=e[0],a=0;a<e.length-1;a++)p=K(this,t[V+a],C,a),p===_&&(p=this._$AH[a]),r||=!A1(p)||p!==this._$AH[a],p===d?H=d:H!==d&&(H+=(p??"")+e[a+1]),this._$AH[a]=p}r&&!L&&this.j(H)}j(H){H===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},c1=class extends q{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===d?void 0:H}},u1=class extends q{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==d)}},S1=class extends q{constructor(H,C,V,L,e){super(H,C,V,L,e),this.type=5}_$AI(H,C=this){if((H=K(this,H,C,0)??d)===_)return;let V=this._$AH,L=H===d&&V!==d||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,e=H!==d&&(V===d||L);L&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},h1=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){K(this,H)}},D2={M:U1,P:D,A:G1,C:1,L:R2,R:Z1,D:B2,V:K,I:J,H:q,N:u1,U:S1,B:c1,F:h1},u5=z1.litHtmlPolyfillSupport;u5?.(d1,J),(z1.litHtmlVersions??=[]).push("3.3.3");var _2=(M,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let e=C?.renderBefore??null;V._$litPart$=L=new J(H.insertBefore(o1(),e),e,void 0,C??{})}return L._$AI(M),L};var q1=globalThis,O=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=_2(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return _}};O._$litElement$=!0,O.finalized=!0,q1.litElementHydrateSupport?.({LitElement:O});var S5=q1.litElementPolyfillSupport;S5?.({LitElement:O});(q1.litElementVersions??=[]).push("4.2.2");var h5={attribute:!0,type:String,converter:i1,reflect:!1,hasChanged:x1},f5=(M=h5,H,C)=>{let{kind:V,metadata:L}=C,e=globalThis.litPropertyMetadata.get(L);if(e===void 0&&globalThis.litPropertyMetadata.set(L,e=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),e.set(C.name,M),V==="accessor"){let{name:r}=C;return{set(t){let a=H.get.call(this);H.set.call(this,t),this.requestUpdate(r,a,M,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,M,t),t}}}if(V==="setter"){let{name:r}=C;return function(t){let a=this[r];H.call(this,t),this.requestUpdate(r,a,M,!0,t)}}throw Error("Unsupported decorator location: "+V)};function u(M){return(H,C)=>typeof C=="object"?f5(M,H,C):((V,L,e)=>{let r=L.hasOwnProperty(e);return L.constructor.createProperty(e,V),r?Object.getOwnPropertyDescriptor(L,e):void 0})(M,H,C)}function m(M){return u({...M,state:!0,attribute:!1})}var j=(M,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(M,H,C),C);function $2(M,H){return(C,V,L)=>{let e=r=>r.renderRoot?.querySelector(M)??null;if(H){let{get:r,set:t}=typeof V=="object"?C:L??(()=>{let a=Symbol();return{get(){return this[a]},set(p){this[a]=p}}})();return j(C,V,{get(){let a=r.call(this);return a===void 0&&(a=e(this),(a!==null||this.hasUpdated)&&t.call(this,a)),a}})}return j(C,V,{get(){return e(this)}})}}var f1=[{id:"sun",hex:"#EFCB78"},{id:"tangerine",hex:"#EDA779"},{id:"raspberry",hex:"#E9A0B4"},{id:"lilac",hex:"#BCAEE3"},{id:"sky",hex:"#97C3E6"},{id:"mint",hex:"#8DCDBE"},{id:"kiwi",hex:"#B4D38F"},{id:"sand",hex:"#DCC6A6"}],p1=M=>(f1.find(H=>H.id===M)??f1[0]).hex,E2=["🦊","🐻","🐼","🐸","🦁","🐰","🐧","🦉","🐯","🐨","🦄","🐢","🐙","🦖","🐝","🐳"],N2=["today","calendar","meals","shopping","chores"],j1={today:"heute",calendar:"kalender",meals:"essen",shopping:"einkauf",chores:"aufgaben",family:"familie"};var E=class extends O{constructor(){super(...arguments);this.size="m";this.active=!1}render(){return this.member?(this.style.setProperty("--member",p1(this.member.color)),i`<span aria-hidden="true">${this.member.avatar}</span>`):d}};E.styles=c`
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
  `,n([u({attribute:!1})],E.prototype,"member",2),n([u({reflect:!0})],E.prototype,"size",2),n([u({type:Boolean,reflect:!0})],E.prototype,"active",2);var b=c`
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
`;var X1="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z";var Y1="M16 9C22 9 22 13 22 13V15H16V13C16 13 16 11.31 14.85 9.8C14.68 9.57 14.47 9.35 14.25 9.14C14.77 9.06 15.34 9 16 9M2 13C2 13 2 9 8 9S14 13 14 13V15H2V13M9 17V19H15V17L18 20L15 23V21H9V23L6 20L9 17M8 1C6.34 1 5 2.34 5 4S6.34 7 8 7 11 5.66 11 4 9.66 1 8 1M16 1C14.34 1 13 2.34 13 4S14.34 7 16 7 19 5.66 19 4 17.66 1 16 1Z";var J1="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var g1="M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M16.53,11.06L15.47,10L10.59,14.88L8.47,12.76L7.41,13.82L10.59,17L16.53,11.06Z";var C2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var H2="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z";var O1="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var V2="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var L2="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var M2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var N="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var e2="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var b1="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var y1="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var I="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var r2="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z";var t2="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var i2="M21.41,11.58L12.41,2.58C12.04,2.21 11.53,2 11,2H4A2,2 0 0,0 2,4V11C2,11.53 2.21,12.04 2.59,12.41L3,12.81C3.9,12.27 4.94,12 6,12A6,6 0 0,1 12,18C12,19.06 11.72,20.09 11.18,21L11.58,21.4C11.95,21.78 12.47,22 13,22C13.53,22 14.04,21.79 14.41,21.41L21.41,14.41C21.79,14.04 22,13.53 22,13C22,12.47 21.79,11.96 21.41,11.58M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M8.12,21.54L6,19.41L3.88,21.54L2.46,20.12L4.59,18L2.46,15.88L3.87,14.47L6,16.59L8.12,14.47L9.53,15.88L7.41,18L9.53,20.12L8.12,21.54Z";var x=M=>T2`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var W=class extends O{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return i`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${x(M2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};W.styles=[b,c`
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
    `],n([u()],W.prototype,"heading",2),n([u({attribute:"close-label"})],W.prototype,"closeLabel",2),n([$2("dialog")],W.prototype,"dialog",2);var $=(M,H)=>{customElements.get(M)||customElements.define(M,H)},I2=M=>console.info(`%c ${M} %c 0.2.0 `,"background:#2A6B60;color:#fff","background:#333;color:#fff");var C1=c`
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
`;var y=class extends O{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};n([u({attribute:!1})],y.prototype,"store",2),n([u({attribute:!1})],y.prototype,"t",2);var g5=["feiertag","holiday","ferien"],X=class extends y{constructor(){super(...arguments);this.rows=[];this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store,V=new Map((C.data?.family.calendars??[]).map(t=>[t.entity_id,t])),L=C.data?.own_calendar,e=C.hass?.states??{},r=t=>t.toLowerCase();this.rows=Object.values(e).filter(t=>t.entity_id.startsWith("calendar.")&&t.entity_id!==L).map(t=>{let a=String(t.attributes.friendly_name??t.entity_id),p=V.get(t.entity_id),o=r(a).split(/[\s_.@-]+/).filter(Boolean).pop()??"",A=C.members.find(v=>r(v.name)===o),l=g5.some(v=>r(a).includes(v));return{entity_id:t.entity_id,name:a,shown:!!p,member_id:p?p.member_id:l?null:A?.id??null,holidays:p?p.holidays:l}}).sort((t,a)=>Number(a.shown)-Number(t.shown)||t.name.localeCompare(a.name))}update_(C,V){this.rows=this.rows.map(L=>L.entity_id===C?{...L,...V}:L)}async save(C){C.preventDefault(),this.busy=!0;try{await this.store.saveCalendars(this.rows.filter(V=>V.shown).map(V=>({entity_id:V.entity_id,member_id:V.member_id,holidays:V.holidays}))),this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}render(){let C=this.t;return i`<fp-sheet .heading=${C("calendar.calendars")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${C("calendar.calendars_text")}</p>
        ${this.rows.length===0?i`<p class="notice">${C("calendar.calendars_none")}</p>`:i`<div>
              ${this.rows.map(V=>i`<div class="calendar-row">
                  <input
                    type="checkbox"
                    id=${`show-${V.entity_id}`}
                    .checked=${V.shown}
                    @change=${L=>this.update_(V.entity_id,{shown:L.target.checked})}
                  />
                  <label class="calendar-row__name" for=${`show-${V.entity_id}`}>${V.name}</label>
                  ${V.shown?i`<div class="calendar-row__opts">
                        <label class="check-row">
                          <input
                            type="checkbox"
                            .checked=${V.holidays}
                            @change=${L=>this.update_(V.entity_id,{holidays:L.target.checked})}
                          />
                          ${C("calendar.calendar_holidays")}
                        </label>
                        ${V.holidays?d:i`<select
                              class="input"
                              aria-label=${`${C("calendar.calendar_person")}: ${V.name}`}
                              @change=${L=>this.update_(V.entity_id,{member_id:L.target.value||null})}
                            >
                              <option value="" ?selected=${!V.member_id}>${C("calendar.calendar_family")}</option>
                              ${this.store.members.map(L=>i`<option value=${L.id} ?selected=${V.member_id===L.id}>${L.name}</option>`)}
                            </select>`}
                      </div>`:d}
                </div>`)}
            </div>`}
        ${this.store.error?i`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:d}
        <button class="btn btn--primary" ?disabled=${this.busy}>${C("calendar.save_calendars")}</button>
      </form>
    </fp-sheet>`}};X.styles=[b,C1,c`:host { display: contents; }`],n([m()],X.prototype,"rows",2),n([m()],X.prototype,"busy",2);var W2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},k1=M=>(...H)=>({_$litDirective$:M,values:H}),H1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var{I:O5}=D2,z2=M=>M;var U2=()=>document.createComment(""),V1=(M,H,C)=>{let V=M._$AA.parentNode,L=H===void 0?M._$AB:H._$AA;if(C===void 0){let e=V.insertBefore(U2(),L),r=V.insertBefore(U2(),L);C=new O5(e,r,M,M.options)}else{let e=C._$AB.nextSibling,r=C._$AM,t=r!==M;if(t){let a;C._$AQ?.(M),C._$AM=M,C._$AP!==void 0&&(a=M._$AU)!==r._$AU&&C._$AP(a)}if(e!==L||t){let a=C._$AA;for(;a!==e;){let p=z2(a).nextSibling;z2(V).insertBefore(a,L),a=p}}}return C},z=(M,H,C=M)=>(M._$AI(H,C),M),b5={},w1=(M,H=b5)=>M._$AH=H,G2=M=>M._$AH,B1=M=>{M._$AR(),M._$AA.remove()};var Q2=(M,H,C)=>{let V=new Map;for(let L=H;L<=C;L++)V.set(M[L],L);return V},L1=k1(class extends H1{constructor(M){if(super(M),M.type!==W2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(M,H,C){let V;C===void 0?C=H:H!==void 0&&(V=H);let L=[],e=[],r=0;for(let t of M)L[r]=V?V(t,r):r,e[r]=C(t,r),r++;return{values:e,keys:L}}render(M,H,C){return this.dt(M,H,C).values}update(M,[H,C,V]){let L=G2(M),{values:e,keys:r}=this.dt(H,C,V);if(!Array.isArray(L))return this.ut=r,e;let t=this.ut??=[],a=[],p,o,A=0,l=L.length-1,v=0,Z=e.length-1;for(;A<=l&&v<=Z;)if(L[A]===null)A++;else if(L[l]===null)l--;else if(t[A]===r[v])a[v]=z(L[A],e[v]),A++,v++;else if(t[l]===r[Z])a[Z]=z(L[l],e[Z]),l--,Z--;else if(t[A]===r[Z])a[Z]=z(L[A],e[Z]),V1(M,a[Z+1],L[A]),A++,Z--;else if(t[l]===r[v])a[v]=z(L[l],e[v]),V1(M,L[A],L[l]),l--,v++;else if(p===void 0&&(p=Q2(r,v,Z),o=Q2(t,A,l)),p.has(t[A]))if(p.has(t[l])){let g=o.get(r[v]),w=g!==void 0?L[g]:null;if(w===null){let s2=V1(M,L[A]);z(s2,e[v]),a[v]=s2}else a[v]=z(w,e[v]),V1(M,L[A],w),L[g]=null;v++}else B1(L[l]),l--;else B1(L[A]),A++;for(;v<=Z;){let g=V1(M,a[Z+1]);z(g,e[v]),a[v++]=g}for(;A<=l;){let g=L[A++];g!==null&&B1(g)}return this.ut=r,w1(M,a),_}});function s(M){return`${M.getFullYear()}-${String(M.getMonth()+1).padStart(2,"0")}-${String(M.getDate()).padStart(2,"0")}`}function B(M){let[H,C,V]=M.split("-").map(Number);return new Date(H,C-1,V)}function h(M,H){let C=new Date(M);return C.setDate(C.getDate()+H),C}function T(M){let H=new Date(M);return H.setHours(0,0,0,0),H}function M1(M){return T(h(M,-((M.getDay()+6)%7)))}var P1=M=>new Date(M.getFullYear(),M.getMonth(),1);function n1(M){let H=-M.getTimezoneOffset(),C=H>=0?"+":"-",V=String(Math.floor(Math.abs(H)/60)).padStart(2,"0"),L=String(Math.abs(H)%60).padStart(2,"0"),e=`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}:00`;return`${s(M)}T${e}${C}${V}:${L}`}var a2=M=>`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}`;function T1(M,H){let[C,V]=(H||"00:00").split(":").map(Number),L=B(M);return L.setHours(C,V,0,0),L}var y5=864e5;function K2(M){let H=typeof M=="string"?M.length===10?{date:M}:{dateTime:M}:M;return H.date?{date:B(H.date),allDay:!0}:{date:new Date(H.dateTime??""),allDay:!1}}function q2(M,H,C){let V=K2(H.start),L=K2(H.end);return{key:`${M}|${H.uid??H.summary}|${H.recurrence_id??""}|${V.date.getTime()}`,entityId:M,own:C.own,holiday:C.holiday,uid:H.uid??null,recurrenceId:H.recurrence_id??null,rrule:H.rrule??null,title:H.summary,location:H.location||null,description:H.description||null,allDay:V.allDay,start:V.date,end:L.date,memberIds:C.memberIds}}var o2=M=>[...M].sort((H,C)=>Number(C.holiday)-Number(H.holiday)||Number(C.allDay)-Number(H.allDay)||H.start.getTime()-C.start.getTime()||H.title.localeCompare(C.title));function A2(M,H){let C=T(H),V=h(C,1);return M.start.getTime()===M.end.getTime()?M.start>=C&&M.start<V:M.start<V&&M.end>C}function F1(M,H,C){return Array.from({length:C},(V,L)=>{let e=h(T(H),L);return{date:s(e),day:e,items:o2(M.filter(r=>A2(r,e)))}})}function d2(M,H,C,V){if(M.allDay)return C("calendar.all_day");let L=new Intl.DateTimeFormat(V,{hour:"2-digit",minute:"2-digit"}),e=M.end.getTime()===T(M.end).getTime();return s(M.start)===s(M.end)||e&&M.end.getTime()-M.start.getTime()<=y5?M.end>M.start?`${L.format(M.start)} – ${L.format(M.end)}`:L.format(M.start):s(M.start)===s(H)?C("calendar.from",{time:L.format(M.start)}):s(M.end)===s(H)?C("calendar.until",{time:L.format(M.end)}):C("calendar.all_day")}var j2=(M,H)=>!M.allDay&&M.start<=H&&M.end>H,X2=["none","daily","weekly","monthly","yearly"];var e1="all",Y2=30,p2=3,J2="family_planner.calendar_view",k5=()=>{try{let M=localStorage.getItem(J2);return M==="week"||M==="month"?M:"list"}catch{return"list"}},f=class extends y{constructor(){super(...arguments);this.wide=!1;this.view=k5();this.filter=e1;this.listDays=Y2;this.weekStart=M1(new Date);this.month=P1(new Date);this.selected=s(new Date);this.choosing=!1;this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}get range(){let C=T(new Date);if(this.view==="list")return[C,h(C,this.listDays)];if(this.view==="week")return[this.weekStart,h(this.weekStart,7)];let V=M1(this.month);return[V,h(V,42)]}willUpdate(C){super.willUpdate(C);let[V,L]=this.range;this.store.loadCalendar(V,L)}setView(C){this.view=C;try{localStorage.setItem(J2,C)}catch{}}visible(C){return this.filter===e1||C.memberIds.length===0||C.memberIds.includes(this.filter)}get occurrences(){let C=this.store.calendar;return C?C.items.filter(V=>this.visible(V)):[]}dayTitle(C){let V=this.t,L=new Intl.DateTimeFormat(this.store.hass?.language??"de",{weekday:"long",day:"numeric",month:"long"}).format(C),e=T(new Date);return s(C)===s(e)?`${V("calendar.today")}, ${L}`:s(C)===s(h(e,1))?`${V("calendar.tomorrow")}, ${L}`:L}get language(){return this.store.hass?.language??"de"}row(C,V,L=!1){let e=this.t,r=C.memberIds.map(A=>this.store.member(A)).filter(A=>A!==void 0),t=C.holiday?void 0:r[0]?p1(r[0].color):void 0,a=j2(C,this.now)&&s(V)===s(this.now),p=this.store.calendarSources().find(A=>A.entityId===C.entityId),o=["event",C.own?"":"event--feed",C.holiday?"event--holiday":"",a?"event--now":"",L?"event--compact":""].filter(Boolean).join(" ");return i`<li>
      <button
        type="button"
        class=${o}
        style=${t?`--event-color:${t}`:""}
        @click=${()=>C.own?this.editing={occurrence:C}:this.showing=C}
      >
        <span class="event__time">${a?i`<span class="event__now">${e("calendar.now")}</span>`:d2(C,V,e,this.language)}</span>
        <span class="event__main">
          <span class="event__title">${C.title}</span>
          ${!L&&C.location?i`<span class="event__meta">${x(b1)} ${C.location}</span>`:d}
          ${!L&&!C.own&&p&&!p.memberId&&!C.holiday?i`<span class="event__calendar">${p.name}</span>`:d}
        </span>
        ${!L&&r.length?i`<span class="event__people">${r.slice(0,3).map(A=>i`<fp-avatar .member=${A} size="xs"></fp-avatar>`)}</span>`:d}
      </button>
    </li>`}dayList(C,V,L=!1){return V.length?i`<ul class="event-list">${L1(V,e=>e.key,e=>this.row(e,C,L))}</ul>`:i`<p class="help-text">${this.t("calendar.empty_day")}</p>`}nav(C,V,L,e,r){let t=this.t;return i`<div class="week-nav">
      <button type="button" class="icon-btn" aria-label=${t("calendar.prev")} @click=${V}>${x(V2)}</button>
      <div class="week-nav__label">
        <strong>${C}</strong>
        ${e?d:i`<button type="button" class="link-btn" @click=${r}>${t("calendar.back_today")}</button>`}
      </div>
      <button type="button" class="icon-btn" aria-label=${t("calendar.next")} @click=${L}>${x(L2)}</button>
    </div>`}listView(C){let V=this.t,L=T(new Date),e=s(L),r=F1(C,L,this.listDays).filter(t=>t.date===e||t.items.length>0);return i`<div class="stack stack--wide">
      ${r.map(t=>i`<section class="group"><h2 class="group__title">${this.dayTitle(t.day)}</h2>${this.dayList(t.day,t.items)}</section>`)}
      ${r.length===1&&r[0].items.length===0&&!this.store.calendar?.loading?i`<p class="help-text">${V("calendar.empty_list")}</p>`:d}
      <button type="button" class="btn btn--quiet" @click=${()=>this.listDays+=Y2}>${V("calendar.more")}</button>
    </div>`}weekView(C,V){let L=this.t,e=s(new Date),r=L("calendar.week_of",{date:new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(this.weekStart)});return i`<div class="stack">
      ${this.nav(r,()=>this.weekStart=h(this.weekStart,-7),()=>this.weekStart=h(this.weekStart,7),s(this.weekStart)===s(M1(new Date)),()=>this.weekStart=M1(new Date))}
      <div class=${V?"week-columns":"stack stack--wide"}>
        ${F1(C,this.weekStart,7).map(t=>i`<section class="week-col ${t.date===e?"week-col--today":""}">
            <header class="week-col__head">
              <h2 class="group__title">
                ${V?new Intl.DateTimeFormat(this.language,{weekday:"short",day:"numeric"}).format(t.day):this.dayTitle(t.day)}
              </h2>
              ${V?i`<button type="button" class="icon-btn icon-btn--small" aria-label=${L("calendar.new")} @click=${()=>this.editing={date:t.date}}>
                    ${x(I)}
                  </button>`:d}
            </header>
            ${this.dayList(t.day,t.items,V)}
          </section>`)}
      </div>
    </div>`}monthView(C){let V=this.t,L=this.month,e=s(new Date),r=M1(L),t=Array.from({length:42},(A,l)=>h(r,l)),a=t.slice(0,7).map(A=>new Intl.DateTimeFormat(this.language,{weekday:"short"}).format(A)),p=A=>{let l=this.store.member(A.memberIds[0]);return l&&!A.holiday?`--event-color:${p1(l.color)}`:""},o=B(this.selected);return i`<div class="stack">
      ${this.nav(new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(L),()=>this.month=new Date(L.getFullYear(),L.getMonth()-1,1),()=>this.month=new Date(L.getFullYear(),L.getMonth()+1,1),s(L)===s(P1(new Date)),()=>{this.month=P1(new Date),this.selected=e})}
      <div class="month" role="grid" aria-label=${new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(L)}>
        ${a.map(A=>i`<div class="month__weekday" role="columnheader">${A}</div>`)}
        ${t.map(A=>{let l=s(A),v=o2(C.filter(w=>A2(w,A))),Z=["month__day",v.some(w=>w.holiday)?"month__day--holiday":"",A.getMonth()!==L.getMonth()?"month__day--outside":"",l===e?"month__day--today":"",l===this.selected?"month__day--selected":""].filter(Boolean).join(" "),g=`${new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(A)}: ${v.length?v.map(w=>w.title).join(", "):V("calendar.empty_day")}`;return i`<button type="button" role="gridcell" class=${Z} aria-pressed=${l===this.selected?"true":"false"} aria-label=${g} @click=${()=>this.selected=l}>
            <span class="month__number">${A.getDate()}</span>
            <span class="month__bars" aria-hidden="true">
              ${v.slice(0,p2).map(w=>i`<span class="month__bar ${w.holiday?"month__bar--holiday":""}" style=${p(w)}>${w.title}</span>`)}
              ${v.length>p2?i`<span class="month__more">+${v.length-p2}</span>`:d}
            </span>
          </button>`})}
      </div>
      <section class="group">
        <h2 class="group__title">${this.dayTitle(o)}</h2>
        ${this.dayList(o,F1(C,o,1)[0].items)}
      </section>
    </div>`}detailSheet(){let C=this.showing;if(!C)return d;let V=this.t,L=this.store.calendarSources().find(t=>t.entityId===C.entityId),e=T(C.start),r=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(C.start);return i`<fp-sheet .heading=${C.title} .closeLabel=${V("common.close")} @closed=${()=>this.showing=void 0}>
      <div class="detail">
        <p class="detail__line">${x(g1)}<span>${r}, ${d2(C,e,V,this.language)}</span></p>
        ${C.location?i`<p class="detail__line">${x(b1)}<span class="detail__text">${C.location}</span></p>`:d}
        ${C.description?i`<p class="detail__text">${C.description}</p>`:d}
        <p class="help-text">${V("calendar.read_only",{name:L?.name??C.entityId})}</p>
      </div>
    </fp-sheet>`}render(){let C=this.t,V=this.store,L=this.occurrences,e=this.wide,r=V.calendar,t=V.data?.family.calendars.length??0,a=(r?.failed??[]).map(p=>V.calendarSources().find(o=>o.entityId===p)?.name??p);return i`
      <div class="stack stack--wide">
        <header class="page-head">
          <h1>${C("calendar.title")}</h1>
          <div class="head-actions">
            ${V.canManage?i`<button type="button" class="icon-btn" aria-label=${C("calendar.calendars")} @click=${()=>this.choosing=!0}>
                  ${x(g1)}
                </button>`:d}
            <button type="button" class="icon-btn icon-btn--primary" aria-label=${C("calendar.new")} @click=${()=>this.editing={date:this.view==="month"?this.selected:void 0}}>
              ${x(I)}
            </button>
          </div>
        </header>

        ${t===0&&V.canManage?i`<div class="notice hint">
              <p>${C("calendar.setup_hint")}</p>
              <button type="button" class="btn btn--small" @click=${()=>this.choosing=!0}>${C("calendar.setup")}</button>
            </div>`:d}

        <div class="family-row family-row--compact" role="group" aria-label=${C("calendar.field.who")}>
          <button type="button" class="family-row__btn" aria-pressed=${this.filter===e1?"true":"false"} @click=${()=>this.filter=e1}>
            <span class="everyone-icon everyone-icon--small ${this.filter===e1?"everyone-icon--active":""}" aria-hidden="true">${x(X1)}</span>
            <span>${C("calendar.filter_all")}</span>
          </button>
          ${V.members.map(p=>i`<button type="button" class="family-row__btn" aria-pressed=${this.filter===p.id?"true":"false"} @click=${()=>this.filter=p.id}>
              <fp-avatar .member=${p} size="m" ?active=${this.filter===p.id}></fp-avatar>
              <span>${p.name}</span>
            </button>`)}
        </div>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.title")}>
          ${["list","week","month"].map(p=>i`<label class="segment">
              <input type="radio" name="calendar-view" .checked=${this.view===p} @change=${()=>this.setView(p)} />
              <span>${C(`calendar.view.${p}`)}</span>
            </label>`)}
        </div>

        ${V.error?i`<div class="notice notice--error" role="alert">
              <p>${C("calendar.error")} (${V.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:d}
        ${a.length?i`<p class="help-text" role="status">${C("calendar.failed",{names:a.join(", ")})}</p>`:d}
        ${r?.loading&&!r.items.length?i`<p class="help-text" role="status">${C("calendar.loading")}</p>`:d}

        ${this.view==="list"?this.listView(L):this.view==="week"?this.weekView(L,e):this.monthView(L)}
      </div>
      ${this.editing?i`<fp-event-editor
            .store=${V}
            .t=${C}
            .occurrence=${this.editing.occurrence}
            .date=${this.editing.date}
            .memberId=${this.filter===e1?null:this.filter}
            @closed=${()=>this.editing=void 0}
          ></fp-event-editor>`:d}
      ${this.choosing?i`<fp-calendar-settings .store=${V} .t=${C} @closed=${()=>this.choosing=!1}></fp-calendar-settings>`:d}
      ${this.detailSheet()}
    `}};f.styles=[b,C1,c`
      :host { display: block; }
      .head-actions { display: flex; gap: var(--sp-2); }
      .hint { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
    `],n([u({type:Boolean})],f.prototype,"wide",2),n([m()],f.prototype,"view",2),n([m()],f.prototype,"filter",2),n([m()],f.prototype,"listDays",2),n([m()],f.prototype,"weekStart",2),n([m()],f.prototype,"month",2),n([m()],f.prototype,"selected",2),n([m()],f.prototype,"editing",2),n([m()],f.prototype,"showing",2),n([m()],f.prototype,"choosing",2),n([m()],f.prototype,"now",2);var w5=()=>{let M=new Date;return M.setHours(M.getHours()+1,0,0,0),M},S=class extends y{constructor(){super(...arguments);this.memberId=null;this.summary="";this.allDay=!1;this.day="";this.lastDay="";this.from="";this.to="";this.repeat="none";this.until="";this.who=[];this.location="";this.notes="";this.scope="one";this.busy=!1;this.input=C=>V=>C(V.target.value)}connectedCallback(){super.connectedCallback();let C=this.occurrence,V=C?this.store.event(C.uid):void 0,L,e;if(C)L=C.start,e=C.end;else{if(L=w5(),this.date){let r=B(this.date);r.setHours(L.getHours(),0,0,0),L=r}e=new Date(L.getTime()+36e5)}this.summary=C?.title??"",this.allDay=C?.allDay??!1,this.day=s(L),this.lastDay=s(C?.allDay?h(e,-1):L),this.from=a2(L),this.to=a2(e),this.repeat=V?.repeat??"none",this.until=V?.until??"",this.who=V?.member_ids??(this.memberId?[this.memberId]:[]),this.location=V?.location??"",this.notes=V?.notes??"",this.scope=C?.recurrenceId?"one":"all"}get series(){return this.store.event(this.occurrence?.uid??null)}range(){if(this.allDay){let L=this.lastDay&&this.lastDay>=this.day?this.lastDay:this.day,e=s(h(B(L),1));return{start:this.day,end:e,startDate:B(this.day),endDate:B(e)}}let C=T1(this.day,this.from),V=T1(this.day,this.to);return V<C&&(V=h(V,1)),{start:n1(C),end:n1(V),startDate:C,endDate:V}}close(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!this.summary.trim()||!this.day)return;let{start:V,end:L}=this.range(),e=this.occurrence,r=e?.recurrenceId&&this.scope==="one"?"none":this.repeat,t={title:this.summary.trim(),start:V,end:L,repeat:r,until:r!=="none"&&this.until?this.until:null,member_ids:this.who,location:this.location.trim()||null,notes:this.notes.trim()||null};this.busy=!0;try{if(e?.uid&&e.recurrenceId&&this.scope!=="all")await this.store.saveEvent(t,{id:e.uid,occurrence:e.recurrenceId,scope:this.scope});else if(e?.uid&&e.recurrenceId&&this.scope==="all"){let a=this.series,{startDate:p,endDate:o}=this.range(),A=o.getTime()-p.getTime(),l=V,v=L;if(a){let Z=a.start.slice(0,10);if(this.allDay)l=Z,v=s(new Date(B(Z).getTime()+A));else{let g=T1(Z,this.from);l=n1(g),v=n1(new Date(g.getTime()+A))}}await this.store.saveEvent({...t,start:l,end:v},{id:e.uid})}else await this.store.saveEvent(t,e?.uid?{id:e.uid}:void 0);this.close()}catch{}finally{this.busy=!1}}async deleteEvent(){let C=this.occurrence;if(!C?.uid)return;let V=C.recurrenceId?this.scope:"all",L=this.t(`calendar.scope.${V}`),e=C.recurrenceId?this.t("calendar.delete_confirm_scope",{title:C.title,scope:L}):this.t("calendar.delete_confirm",{title:C.title});if(confirm(e))try{await this.store.deleteEvent(C.uid,C.recurrenceId,V),this.close()}catch{}}render(){let C=this.t,V=this.occurrence,L=!!V?.recurrenceId,{startDate:e,endDate:r}=this.range(),t=this.summary.trim()&&this.day&&r>=e,a=!L||this.scope!=="one",p=o=>this.who=this.who.includes(o)?this.who.filter(A=>A!==o):[...this.who,o];return i`<fp-sheet .heading=${C(V?"calendar.edit":"calendar.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${L?i`<fieldset class="field">
              <legend class="field__label">${C("calendar.scope")}</legend>
              <div class="segments segments--wrap">
                ${["one","future","all"].map(o=>i`<label class="segment">
                    <input type="radio" name="scope" .checked=${this.scope===o} @change=${()=>this.scope=o} />
                    <span>${C(`calendar.scope.${o}`)}</span>
                  </label>`)}
              </div>
            </fieldset>`:d}

        <label class="field">
          <span class="field__label">${C("calendar.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="120" required placeholder=${C("calendar.field.title_example")} @input=${this.input(o=>this.summary=o)} />
        </label>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.field.all_day")}>
          ${[!1,!0].map(o=>i`<label class="segment">
              <input type="radio" name="all-day" .checked=${this.allDay===o} @change=${()=>this.allDay=o} />
              <span>${o?C("calendar.field.all_day"):`${C("calendar.field.from_time")} – ${C("calendar.field.to_time")}`}</span>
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
                  @input=${this.input(o=>{this.day=o,this.lastDay<o&&(this.lastDay=o)})}
                />
              </label>
              <label class="field">
                <span class="field__label">${C("calendar.field.end_date")}</span>
                <input class="input" type="date" required min=${this.day} .value=${this.lastDay} @input=${this.input(o=>this.lastDay=o)} />
              </label>
            </div>`:i`<label class="field">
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

        ${a?i`<fieldset class="field">
                <legend class="field__label">${C("calendar.field.repeat")}</legend>
                <div class="segments segments--wrap">
                  ${X2.map(o=>i`<label class="segment">
                      <input type="radio" name="repeat" .checked=${this.repeat===o} @change=${()=>this.repeat=o} />
                      <span>${C(`calendar.repeat.${o}`)}</span>
                    </label>`)}
                </div>
              </fieldset>
              ${this.repeat!=="none"?i`<label class="field">
                    <span class="field__label">${C("calendar.field.until")}</span>
                    <input class="input input--short" type="date" min=${this.day} .value=${this.until} @input=${this.input(o=>this.until=o)} />
                  </label>`:d}`:d}

        <fieldset class="field">
          <legend class="field__label">${C("calendar.field.who")}</legend>
          <p class="help-text">${C("calendar.field.who_help")}</p>
          <div class="member-picker">
            ${this.store.members.map(o=>i`<button type="button" class="member-pick" aria-pressed=${this.who.includes(o.id)?"true":"false"} @click=${()=>p(o.id)}>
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

        ${this.summary.trim()&&r<e?i`<p class="error-text" role="alert">${C("calendar.error_end")}</p>`:d}
        ${this.store.error?i`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:d}
        <button class="btn btn--primary" ?disabled=${!t||this.busy}>${C("calendar.save")}</button>
        ${V?i`<button type="button" class="btn btn--danger" @click=${this.deleteEvent}>${x(N)} ${C("calendar.delete")}</button>`:d}
      </form>
    </fp-sheet>`}};S.styles=[b,C1,c`
      :host { display: contents; }
    `],n([u({attribute:!1})],S.prototype,"occurrence",2),n([u({attribute:!1})],S.prototype,"date",2),n([u({attribute:!1})],S.prototype,"memberId",2),n([m()],S.prototype,"summary",2),n([m()],S.prototype,"allDay",2),n([m()],S.prototype,"day",2),n([m()],S.prototype,"lastDay",2),n([m()],S.prototype,"from",2),n([m()],S.prototype,"to",2),n([m()],S.prototype,"repeat",2),n([m()],S.prototype,"until",2),n([m()],S.prototype,"who",2),n([m()],S.prototype,"location",2),n([m()],S.prototype,"notes",2),n([m()],S.prototype,"scope",2),n([m()],S.prototype,"busy",2);var C5=k1(class extends H1{constructor(){super(...arguments),this.key=d}render(M,H){return this.key=M,H}update(M,[H,C]){return H!==this.key&&(w1(M),this.key=H),C}});var n2={"tab.today":"Heute","tab.calendar":"Kalender","tab.meals":"Essen","tab.shopping":"Einkauf","tab.chores":"Aufgaben","profile.name":"Name","profile.avatar":"Tier","profile.color":"Farbe","profile.role":"Rolle","role.child":"Kind","role.adult":"Erwachsen","switcher.title":"Wer bist du?","switcher.you":"Du","family.title":"Familie","family.members":"Mitglieder","family.add_profile":"Profil hinzufügen","family.new_profile":"Neues Profil","family.edit_profile":"Profil bearbeiten","family.save":"Speichern","family.create":"Anlegen","family.delete":"Profil löschen","family.delete_confirm":"{name} wirklich löschen?","family.switch_profile":"Profil wechseln","shopping.title":"Einkauf","shopping.open_count":"{n} offen","shopping.input":"Was fehlt?","shopping.input_help":"Mit Menge: „2 l Milch“ oder „Milch 2 l“","shopping.add":"Hinzufügen","shopping.frequent":"Oft gekauft","shopping.matching":"Vorschläge","shopping.empty_title":"Die Liste ist leer","shopping.empty_text":"Schreib oben, was fehlt, oder tippe auf einen Vorschlag.","shopping.check":"{name} abhaken","shopping.uncheck":"{name} zurück auf die Liste","shopping.in_trolley":"Im Wagen","shopping.clear_checked":"Aus der Liste entfernen","shopping.share":"Liste teilen","shopping.copied":"Liste kopiert","shopping.edit":"Artikel bearbeiten","shopping.name":"Artikel","shopping.quantity":"Menge","shopping.quantity_example":"z. B. 2 l oder 500 g","shopping.category":"Wo im Laden?","shopping.save":"Speichern","shopping.delete":"Artikel löschen","shopping.forget":"Nicht mehr vorschlagen","shopping.error":"Die Änderung wurde nicht gespeichert. Die Liste zeigt wieder den gespeicherten Stand.","shopping.added_by":"von {name}","category.produce":"Obst & Gemüse","category.bakery":"Brot & Backwaren","category.dairy":"Milch, Käse & Eier","category.meat_fish":"Fleisch & Fisch","category.pantry":"Vorrat","category.frozen":"Tiefkühl","category.sweets":"Süßes & Snacks","category.drinks":"Getränke","category.toiletries":"Drogerie","category.household":"Haushalt","category.other":"Sonstiges","common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.ok":"OK","role.adult_linked":"Erwachsen, angemeldet als {user}","role.adult_account":"Erwachsen, mit eigenem Benutzer","family.user":"Home-Assistant-Benutzer","family.user_none":"Kein Benutzer","family.user_help":"Mit verknüpftem Benutzer öffnet sich der Familienplaner direkt mit diesem Profil, und es darf die Familie verwalten. Kinder und das Wandtablet brauchen keinen.","family.name":"Name der Familie","family.rename":"Familie umbenennen","family.manage_hint":"Profile anlegen und ändern dürfen Erwachsene mit eigenem Home-Assistant-Benutzer.","family.error":"Das hat nicht geklappt: {message}","onboarding.title":"Willkommen im Familienplaner","onboarding.text":"Leg zuerst dein eigenes Profil an. Danach fügst du die anderen hinzu, auch Kinder ohne eigenen Benutzer.","onboarding.create":"Mein Profil anlegen","onboarding.wait_title":"Noch kein Erwachsener eingerichtet","onboarding.wait_text":"Ein Erwachsener muss den Familienplaner einmal mit seinem eigenen Benutzer öffnen und sein Profil anlegen.","switcher.pick":"Wer benutzt gerade dieses Gerät?","common.error":"Keine Verbindung zum Familienplaner: {message}","common.retry":"Neu laden","soon.title":"Kommt bald","soon.text":"{area} ziehen gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","soon.text_one":"{area} zieht gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","tab.family":"Familie","nav.label":"Bereiche","nav.menu":"Menü","shopping.assist_hint":"Auch per Sprache: „Setz Milch auf die Einkaufsliste“","calendar.title":"Kalender","calendar.new":"Neuer Termin","calendar.edit":"Termin bearbeiten","calendar.view.list":"Liste","calendar.view.week":"Woche","calendar.view.month":"Monat","calendar.all_day":"Ganztägig","calendar.from":"ab {time}","calendar.until":"bis {time}","calendar.today":"Heute","calendar.tomorrow":"Morgen","calendar.now":"Jetzt","calendar.empty_day":"Keine Termine.","calendar.empty_list":"In den nächsten Tagen steht nichts an.","calendar.more":"Weitere 30 Tage anzeigen","calendar.prev":"Zurück","calendar.next":"Weiter","calendar.back_today":"Zu heute","calendar.week_of":"Woche ab {date}","calendar.whole_family":"Ganze Familie","calendar.field.title":"Was?","calendar.field.title_example":"z. B. Fußballtraining","calendar.field.all_day":"Ganztägig","calendar.field.date":"Datum","calendar.field.start_date":"Erster Tag","calendar.field.end_date":"Letzter Tag","calendar.field.from_time":"Von","calendar.field.to_time":"Bis","calendar.field.repeat":"Wiederholen","calendar.repeat.none":"Nie","calendar.repeat.daily":"Täglich","calendar.repeat.weekly":"Wöchentlich","calendar.repeat.monthly":"Monatlich","calendar.repeat.yearly":"Jährlich","calendar.field.until":"Wiederholen bis (optional)","calendar.field.who":"Wer ist dabei?","calendar.field.who_help":"Niemand ausgewählt heißt: die ganze Familie.","calendar.field.location":"Ort (optional)","calendar.field.notes":"Notiz (optional)","calendar.save":"Termin speichern","calendar.delete":"Termin löschen","calendar.delete_confirm":"„{title}“ wirklich löschen?","calendar.error_end":"Das Ende liegt vor dem Beginn.","calendar.error":"Die Änderung wurde nicht gespeichert. Der Kalender zeigt wieder den gespeicherten Stand.","calendar.filter_all":"Alle","calendar.calendars":"Kalender auswählen","calendar.calendars_text":"Welche Kalender aus Home Assistant der Familienplaner zeigt, und wem sie gehören. Neue Termine landen im eigenen Kalender des Familienplaners.","calendar.calendars_none":"Noch keine Kalender in Home Assistant. Kalender von iCloud, Google oder anderen Diensten bindet ihr unter Einstellungen → Geräte & Dienste ein.","calendar.calendar_person":"Gehört zu","calendar.calendar_family":"Ganze Familie","calendar.calendar_holidays":"Als Feiertage zeigen","calendar.own":"Familienplaner","calendar.save_calendars":"Übernehmen","calendar.setup_hint":"Zeig hier auch eure Kalender aus Home Assistant an, zum Beispiel iCloud oder Feiertage.","calendar.setup":"Kalender auswählen","calendar.failed":"Nicht lesbar: {names}","calendar.loading":"Termine werden geladen …","calendar.read_only":"Aus dem Kalender „{name}“. Ändern geht in der App, zu der dieser Kalender gehört.","calendar.details":"Termin","calendar.scope":"Welche Termine?","calendar.scope.one":"Nur dieser","calendar.scope.future":"Dieser und alle folgenden","calendar.scope.all":"Alle","calendar.delete_confirm_scope":"„{title}“ löschen ({scope})?","calendar.repeats":"Wiederholt sich"},B5={"tab.today":"Today","tab.calendar":"Calendar","tab.meals":"Meals","tab.shopping":"Shopping","tab.chores":"Chores","profile.name":"Name","profile.avatar":"Animal","profile.color":"Colour","profile.role":"Role","role.child":"Child","role.adult":"Adult","switcher.title":"Who are you?","switcher.you":"You","family.title":"Family","family.members":"Members","family.add_profile":"Add profile","family.new_profile":"New profile","family.edit_profile":"Edit profile","family.save":"Save","family.create":"Add","family.delete":"Delete profile","family.delete_confirm":"Really delete {name}?","family.switch_profile":"Switch profile","shopping.title":"Shopping","shopping.open_count":"{n} to get","shopping.input":"What do we need?","shopping.input_help":"With amount: “2 l milk” or “milk 2 l”","shopping.add":"Add","shopping.frequent":"Often bought","shopping.matching":"Suggestions","shopping.empty_title":"The list is empty","shopping.empty_text":"Type what you need above or tap a suggestion.","shopping.check":"Tick off {name}","shopping.uncheck":"Put {name} back on the list","shopping.in_trolley":"In the trolley","shopping.clear_checked":"Remove from list","shopping.share":"Share list","shopping.copied":"List copied","shopping.edit":"Edit item","shopping.name":"Item","shopping.quantity":"Amount","shopping.quantity_example":"e.g. 2 l or 500 g","shopping.category":"Where in the shop?","shopping.save":"Save","shopping.delete":"Delete item","shopping.forget":"Stop suggesting this","shopping.error":"The change wasn’t saved. The list shows the saved state again.","shopping.added_by":"by {name}","category.produce":"Fruit & veg","category.bakery":"Bread & bakery","category.dairy":"Dairy & eggs","category.meat_fish":"Meat & fish","category.pantry":"Pantry","category.frozen":"Frozen","category.sweets":"Sweets & snacks","category.drinks":"Drinks","category.toiletries":"Toiletries","category.household":"Household","category.other":"Other","common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.ok":"OK","role.adult_linked":"Adult, signed in as {user}","role.adult_account":"Adult, with own user","family.user":"Home Assistant user","family.user_none":"No user","family.user_help":"With a linked user the family planner opens straight with this profile, and the profile may manage the family. Children and the wall tablet don’t need one.","family.name":"Family name","family.rename":"Rename family","family.manage_hint":"Adults with their own Home Assistant user can add and change profiles.","family.error":"That didn’t work: {message}","onboarding.title":"Welcome to the family planner","onboarding.text":"First create your own profile. Then add the others, children without their own user too.","onboarding.create":"Create my profile","onboarding.wait_title":"No adult set up yet","onboarding.wait_text":"An adult has to open the family planner once with their own user and create their profile.","switcher.pick":"Who is using this device right now?","common.error":"No connection to the family planner: {message}","common.retry":"Reload","soon.title":"Coming soon","soon.text":"{area} are moving into Home Assistant. Until then there’s nothing to see here.","soon.text_one":"{area} is moving into Home Assistant. Until then there’s nothing to see here.","tab.family":"Family","nav.label":"Sections","nav.menu":"Menu","shopping.assist_hint":"Also by voice: “Add milk to the shopping list”","calendar.title":"Calendar","calendar.new":"New event","calendar.edit":"Edit event","calendar.view.list":"List","calendar.view.week":"Week","calendar.view.month":"Month","calendar.all_day":"All day","calendar.from":"from {time}","calendar.until":"until {time}","calendar.today":"Today","calendar.tomorrow":"Tomorrow","calendar.now":"Now","calendar.empty_day":"No events.","calendar.empty_list":"Nothing coming up.","calendar.more":"Show 30 more days","calendar.prev":"Back","calendar.next":"Next","calendar.back_today":"Back to today","calendar.week_of":"Week from {date}","calendar.whole_family":"Whole family","calendar.field.title":"What?","calendar.field.title_example":"e.g. football practice","calendar.field.all_day":"All day","calendar.field.date":"Date","calendar.field.start_date":"First day","calendar.field.end_date":"Last day","calendar.field.from_time":"From","calendar.field.to_time":"To","calendar.field.repeat":"Repeat","calendar.repeat.none":"Never","calendar.repeat.daily":"Daily","calendar.repeat.weekly":"Weekly","calendar.repeat.monthly":"Monthly","calendar.repeat.yearly":"Yearly","calendar.field.until":"Repeat until (optional)","calendar.field.who":"Who’s involved?","calendar.field.who_help":"Nobody selected means: the whole family.","calendar.field.location":"Place (optional)","calendar.field.notes":"Note (optional)","calendar.save":"Save event","calendar.delete":"Delete event","calendar.delete_confirm":"Really delete “{title}”?","calendar.error_end":"The end is before the start.","calendar.error":"The change wasn’t saved. The calendar shows the saved state again.","calendar.filter_all":"Everyone","calendar.calendars":"Choose calendars","calendar.calendars_text":"Which Home Assistant calendars the family planner shows, and whose they are. New events go to the family planner’s own calendar.","calendar.calendars_none":"No calendars in Home Assistant yet. Add iCloud, Google or other calendars under Settings → Devices & services.","calendar.calendar_person":"Belongs to","calendar.calendar_family":"Whole family","calendar.calendar_holidays":"Show as holidays","calendar.own":"Family planner","calendar.save_calendars":"Apply","calendar.setup_hint":"Also show your Home Assistant calendars here, for example iCloud or public holidays.","calendar.setup":"Choose calendars","calendar.failed":"Couldn’t read: {names}","calendar.loading":"Loading events …","calendar.read_only":"From the calendar “{name}”. Change it in the app this calendar belongs to.","calendar.details":"Event","calendar.scope":"Which events?","calendar.scope.one":"Only this one","calendar.scope.future":"This and all following","calendar.scope.all":"All","calendar.delete_confirm_scope":"Delete “{title}” ({scope})?","calendar.repeats":"Repeats"};function m2(M){let H=M.startsWith("de")?n2:B5;return(C,V)=>{let L=H[C]??n2[C]??C;return V?L.replace(/\{(\w+)\}/g,(e,r)=>String(V[r]??"")):L}}var L7=Object.keys(n2);var V5="family_planner.active_member",P5=()=>{try{return localStorage.getItem(V5)}catch{return null}},T5=M=>{try{localStorage.setItem(V5,M)}catch{}},H5=(M,H)=>M&&typeof M=="object"&&"message"in M&&typeof M.message=="string"&&M.message?M.message:H,F5=300*1e3,R1=class{constructor(){this.hosts=new Set;this.calendarRequest=0;this.activeId=P5()}attach(H){this.hosts.add(H)}detach(H){this.hosts.delete(H)}notify(){for(let H of this.hosts)H.requestUpdate()}connect(H){this.hass=H,!this.unsubscribe&&(this.unsubscribe=H.connection.subscribeMessage(C=>this.handle(C),{type:"family_planner/subscribe"}),this.unsubscribe.catch(C=>{this.unsubscribe=void 0,this.fatal=H5(C,"Der Familienplaner ist nicht erreichbar"),this.notify()}))}disconnect(){let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}handle(H){H.type==="snapshot"?(this.data=H.data,this.session=H.session,this.fatal=void 0):H.type==="session"?this.session=H.session:this.data&&(H.collection==="family"?this.data={...this.data,family:H.item}:this.data={...this.data,[H.collection]:this.apply(H.collection,H)},(H.collection==="events"||H.collection==="family")&&this.reloadCalendar()),this.notify()}apply(H,C){let V=this.data[H],L=t=>"key"in t?t.key:t.id;if(C.op==="delete")return V.filter(t=>L(t)!==C.key);let e=V.findIndex(t=>L(t)===C.key);if(e===-1)return[...V,C.item];let r=[...V];return r[e]=C.item,r}async call(H,C={}){if(this.hass)try{return await this.hass.callWS({type:`family_planner/${H}`,...C})}catch(V){throw this.error=H5(V,"Unbekannter Fehler"),this.notify(),V}}dismissError(){this.error=void 0,this.notify()}get members(){return this.data?.members??[]}member(H){return H?this.members.find(C=>C.id===H):void 0}get me(){return this.member(this.session?.member_id)}get active(){return this.member(this.activeId)??this.me}get needsProfile(){return this.members.length>0&&!this.active}setActive(H){this.activeId=H,T5(H),this.notify()}get canManage(){if(!this.session?.can_manage)return!1;let H=this.active;return!H||H.role==="adult"}get hasAdult(){return this.members.some(H=>H.role==="adult")}saveFamily(H){return this.call("family/save",{name:H})}async saveMember(H){let{id:C,...V}=H,L=await this.call("member/save",{...V,...C?{member_id:C}:{}});return L&&!this.activeId&&L.user_id===this.session?.user_id&&this.setActive(L.id),L}deleteMember(H){return this.call("member/delete",{member_id:H})}users(){return this.call("users")}get shopping(){return this.data?.shopping_items??[]}get suggestions(){return this.data?.shopping_suggestions??[]}addText(H){return this.call("shopping/add",{text:H,by:this.active?.id??null})}addEntries(H,C="replace"){return this.call("shopping/add",{entries:H,mode:C,by:this.active?.id??null})}updateItem(H,C){return this.call("shopping/update",{item_id:H,...C})}toggle(H){let C=!H.checked;return this.handle({type:"change",collection:"shopping_items",op:"upsert",key:H.id,item:{...H,checked:C,checked_at:C?new Date().toISOString():null,checked_by:C?this.active?.id??null:null}}),this.call("shopping/check",{item_id:H.id,checked:C,by:this.active?.id??null}).catch(()=>{this.handle({type:"change",collection:"shopping_items",op:"upsert",key:H.id,item:H})})}removeItem(H){return this.call("shopping/delete",{item_ids:[H]})}clearChecked(){return this.call("shopping/clear_checked")}forgetSuggestion(H){return this.call("shopping/forget_suggestion",{key:H})}calendarSources(){let H=this.hass?.states,C=e=>String(H?.[e]?.attributes.friendly_name??e),V=[],L=this.data?.own_calendar;L&&V.push({entityId:L,name:C(L),memberId:null,holiday:!1,own:!0});for(let e of this.data?.family.calendars??[])e.entity_id===L||H&&!H[e.entity_id]||V.push({entityId:e.entity_id,name:C(e.entity_id),memberId:e.member_id,holiday:e.holidays,own:!1});return V}event(H){return H?this.data?.events.find(C=>C.id===H):void 0}loadCalendar(H,C){let V=this.calendar,L=V&&V.from.getTime()===H.getTime()&&V.to.getTime()===C.getTime();if(L&&(V.loading||Date.now()-V.loadedAt<F5))return;let e=this.hass;if(!e||!this.data)return;let r=++this.calendarRequest;this.calendar={from:H,to:C,items:L?V.items:[],loading:!0,failed:[],loadedAt:Date.now()},this.notify();let t=`start=${encodeURIComponent(H.toISOString())}&end=${encodeURIComponent(C.toISOString())}`,a=this.data.events,p=this.calendarSources();Promise.all(p.map(async o=>{try{return(await e.callApi("GET",`calendars/${o.entityId}?${t}`)).map(l=>q2(o.entityId,l,{own:o.own,holiday:o.holiday,memberIds:o.own?a.find(v=>v.id===l.uid)?.member_ids??[]:o.memberId?[o.memberId]:[]}))}catch{return o.entityId}})).then(o=>{r===this.calendarRequest&&(this.calendar={from:H,to:C,items:o.flatMap(A=>typeof A=="string"?[]:A),loading:!1,failed:o.filter(A=>typeof A=="string"),loadedAt:Date.now()},this.notify())})}reloadCalendar(){let H=this.calendar;H&&(this.calendar={...H,loadedAt:0,loading:!1},this.loadCalendar(H.from,H.to))}saveEvent(H,C){return this.call("event/save",{...H,...C?{event_id:C.id,scope:C.scope??"all"}:{},...C?.occurrence?{occurrence:C.occurrence}:{}})}deleteEvent(H,C,V){return this.call("event/delete",{event_id:H,scope:V,...C?{occurrence:C}:{}})}saveCalendars(H){return this.call("calendar/settings",{calendars:H})}};var L5=c`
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
`;var D1=()=>({name:"",avatar:"🐰",color:"sky",role:"child",user_id:null}),M5=M=>({id:M.id,name:M.name,avatar:M.avatar,color:M.color,role:M.role,user_id:M.user_id});function _1(M,H,C,V){let L=r=>C({...H,...r}),e=V.users??[];return i`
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
        ${E2.map(r=>i`<label class="avatar-option">
            <input type="radio" name="avatar" .checked=${H.avatar===r} @change=${()=>L({avatar:r})} aria-label=${r} />
            <span aria-hidden="true">${r}</span>
          </label>`)}
      </div>
    </fieldset>

    <fieldset class="field">
      <legend class="field__label">${M("profile.color")}</legend>
      <div class="color-row">
        ${f1.map(r=>i`<label class="color-option" style="--member:${r.hex}">
            <input type="radio" name="color" .checked=${H.color===r.id} @change=${()=>L({color:r.id})} aria-label=${r.id} />
            <span aria-hidden="true"></span>
          </label>`)}
      </div>
    </fieldset>

    ${V.manage?i`
          <label class="field">
            <span class="field__label">${M("family.user")}</span>
            <select
              class="input"
              @change=${r=>{let t=r.target.value||null;L({user_id:t,role:t?"adult":H.role})}}
            >
              <option value="" ?selected=${!H.user_id}>${M("family.user_none")}</option>
              ${e.map(r=>i`<option
                  value=${r.id}
                  ?selected=${H.user_id===r.id}
                  ?disabled=${V.takenUsers?.has(r.id)&&H.user_id!==r.id}
                >
                  ${r.name}
                </option>`)}
            </select>
            <span class="help-text">${M("family.user_help")}</span>
          </label>
          ${H.user_id?d:i`<fieldset class="field">
                <legend class="field__label">${M("profile.role")}</legend>
                <div class="segments">
                  ${["child","adult"].map(r=>i`<label class="segment">
                      <input type="radio" name="role" .checked=${H.role===r} @change=${()=>L({role:r})} />
                      <span>${M(`role.${r}`)}</span>
                    </label>`)}
                </div>
              </fieldset>`}
        `:d}
  `}var l2={today:e2,calendar:C2,meals:t2,shopping:H2,chores:J1},R5={today:!1,meals:!1,chores:!0},D5=900,k=class extends O{constructor(){super(...arguments);this.narrow=!1;this.wide=!1;this.localTab="shopping";this.switcherOpen=!1;this.switcherKey=0;this.onboarding={...D1(),role:"adult"};this.store=new R1;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=D5);this.t=m2("de")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(C.has("hass")&&this.hass){let V=this.hass.locale?.language??this.hass.language??"de";(!C.get("hass")||C.get("hass")?.language!==this.hass.language)&&(this.t=m2(V)),this.store.connect(this.hass)}this.toggleAttribute("wide",this.wide)}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0],V=Object.entries(j1).find(([,L])=>L===C);return V?V[0]:"shopping"}go(C){this.localTab=C,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${j1[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}tabButtons(C){let V=this.tab;return N2.map(L=>{let e=V===L;return C==="tabs"?i`<button type="button" class="tabs__btn" aria-current=${e?"page":"false"} @click=${()=>this.go(L)}>
          ${x(l2[L])}<span>${this.t(`tab.${L}`)}</span>
        </button>`:i`<button type="button" class="tabbar__btn" aria-current=${e?"page":"false"} @click=${()=>this.go(L)}>
        <span class="tabbar__icon">${x(l2[L])}</span>
        <span>${this.t(`tab.${L}`)}</span>
      </button>`})}view(){let C=this.tab,V={store:this.store,t:this.t};if(C==="shopping")return i`<fp-shopping-view .store=${V.store} .t=${V.t}></fp-shopping-view>`;if(C==="calendar")return i`<fp-calendar-view .store=${V.store} .t=${V.t} ?wide=${this.wide}></fp-calendar-view>`;if(C==="family")return i`<fp-family-view .store=${V.store} .t=${V.t} @switch-profile=${()=>this.switcherOpen=!0}></fp-family-view>`;let L=R5[C]??!1;return i`<div class="placeholder">
      <span class="placeholder__icon tile--${C==="today"?"shopping":C}" aria-hidden="true">${x(l2[C])}</span>
      <h2>${this.t("soon.title")}</h2>
      <p>${this.t(L?"soon.text":"soon.text_one",{area:this.t(`tab.${C}`)})}</p>
    </div>`}switcher(){if(!this.switcherOpen&&!this.store.needsProfile)return d;let C=this.t,V=this.store,L=V.needsProfile;return C5(this.switcherKey,i`
      <fp-sheet
        .heading=${C("switcher.title")}
        .closeLabel=${C("common.close")}
        @closed=${()=>{this.switcherOpen=!1,this.switcherKey++}}
      >
        ${L?i`<p class="help-text">${C("switcher.pick")}</p>`:d}
        <div class="switcher-grid">
          ${V.members.map(e=>i`<button
              type="button"
              class="switcher-btn"
              aria-pressed=${V.active?.id===e.id?"true":"false"}
              @click=${()=>{V.setActive(e.id),this.renderRoot.querySelector("fp-sheet")?.close()}}
            >
              <fp-avatar .member=${e} size="l" ?active=${V.active?.id===e.id}></fp-avatar>
              <span class="switcher-btn__name">${e.name}</span>
              ${e.id===V.me?.id?i`<span class="switcher-btn__hint">${C("switcher.you")}</span>`:d}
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
        @submit=${async V=>{V.preventDefault(),this.onboarding.name.trim()&&await this.store.saveMember({...this.onboarding,name:this.onboarding.name.trim(),role:"adult"}).catch(()=>{})}}
      >
        ${_1(C,this.onboarding,V=>this.onboarding=V,{manage:!1})}
        ${this.store.error?i`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:d}
        <button class="btn btn--primary" ?disabled=${!this.onboarding.name.trim()}>${C("onboarding.create")}</button>
      </form>
    </div>`}render(){let C=this.t,V=this.store,L=i`<span class="menu"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button></span>`;if(V.fatal)return i`<div class="topbar">${L}</div>
        <div class="placeholder">
          <h2>${C("common.error",{message:V.fatal})}</h2>
          <button class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button>
        </div>`;if(!V.data)return i`<div class="topbar">${L}</div>
        <div class="loading" role="status"><span aria-hidden="true">🦊</span>${C("common.loading")}</div>`;if(!V.hasAdult)return i`<div class="topbar">${L}<h1 class="topbar__family">${V.data.family.name}</h1></div>
        ${this.welcome()}`;let e=V.active;return i`
      <div class="topbar">
        ${this.narrow?L:d}
        <h1 class="topbar__family">${V.data.family.name}</h1>
        ${this.wide?i`<nav class="tabs" aria-label=${C("nav.label")}>${this.tabButtons("tabs")}</nav>`:d}
        <button
          type="button"
          class="topbar__me"
          @click=${()=>this.go("family")}
          aria-label=${`${C("tab.family")} – ${e?.name??""}`}
          aria-current=${this.tab==="family"?"page":"false"}
        >
          ${e?i`<fp-avatar .member=${e} size="s" ?active=${this.tab==="family"}></fp-avatar>`:d}
        </button>
      </div>
      <main class="content ${this.tab==="calendar"?"content--wide":""}">${this.view()}</main>
      ${this.wide?d:i`<nav class="tabbar" aria-label=${C("nav.label")}>${this.tabButtons("tabbar")}</nav>`}
      ${this.switcher()}
    `}};k.styles=[L5,b,c`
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
    `],n([u({attribute:!1})],k.prototype,"hass",2),n([u({type:Boolean})],k.prototype,"narrow",2),n([u({attribute:!1})],k.prototype,"route",2),n([u({attribute:!1})],k.prototype,"panel",2),n([m()],k.prototype,"wide",2),n([m()],k.prototype,"localTab",2),n([m()],k.prototype,"switcherOpen",2),n([m()],k.prototype,"switcherKey",2),n([m()],k.prototype,"onboarding",2);var F=class extends y{constructor(){super(...arguments);this.busy=!1;this.renaming=!1;this.familyName=""}roleLabel(C){if(C.role==="child")return this.t("role.child");let V=this.users?.find(L=>L.id===C.user_id);return C.user_id?V&&V.name!==C.name?this.t("role.adult_linked",{user:V.name}):this.t("role.adult_account"):this.t("role.adult")}updated(){this.store.canManage&&this.users===void 0&&(this.users=[],this.store.users().then(C=>this.users=C??[],()=>{}))}canEdit(C){return this.store.canManage||C.id===this.store.me?.id}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!!this.draft?.name.trim()){this.busy=!0;try{await this.store.saveMember({...this.draft,name:this.draft.name.trim()}),this.closeSheet()}catch{}finally{this.busy=!1}}}async deleteProfile(){let C=this.draft;if(!(!C?.id||!confirm(this.t("family.delete_confirm",{name:C.name}))))try{await this.store.deleteMember(C.id),this.closeSheet()}catch{}}async rename(C){if(C.preventDefault(),!!this.familyName.trim())try{await this.store.saveFamily(this.familyName.trim()),this.closeSheet()}catch{}}profileSheet(){let C=this.draft;if(!C)return d;let V=this.t,L=!C.id,e=this.store.canManage,r=new Set(this.store.members.map(t=>t.user_id).filter(t=>!!t));return i`
      <fp-sheet
        .heading=${V(L?"family.new_profile":"family.edit_profile")}
        .closeLabel=${V("common.close")}
        @closed=${()=>this.draft=void 0}
      >
        <form class="stack" @submit=${this.save}>
          ${_1(V,C,t=>this.draft=t,{users:this.users,takenUsers:r,manage:e})}
          ${this.store.error?i`<p class="error-text" role="alert">${V("family.error",{message:this.store.error})}</p>`:d}
          <button class="btn btn--primary" ?disabled=${!C.name.trim()||this.busy}>
            ${V(L?"family.create":"family.save")}
          </button>
          ${!L&&e&&C.id!==this.store.me?.id?i`<button type="button" class="btn btn--danger" @click=${this.deleteProfile}>${x(N)} ${V("family.delete")}</button>`:d}
        </form>
      </fp-sheet>
    `}renameSheet(){if(!this.renaming)return d;let C=this.t;return i`
      <fp-sheet .heading=${C("family.rename")} .closeLabel=${C("common.close")} @closed=${()=>this.renaming=!1}>
        <form class="stack" @submit=${this.rename}>
          <label class="field">
            <span class="field__label">${C("family.name")}</span>
            <input class="input" .value=${this.familyName} maxlength="40" @input=${V=>this.familyName=V.target.value} />
          </label>
          <button class="btn btn--primary" ?disabled=${!this.familyName.trim()}>${C("family.save")}</button>
        </form>
      </fp-sheet>
    `}openSheet(C){this.store.dismissError(),this.draft=C}render(){let C=this.t,V=this.store;return i`
      <div class="stack stack--wide">
        <header class="family-head">
          <h1>${V.data?.family.name}</h1>
          ${V.canManage?i`<button
                type="button"
                class="icon-btn"
                aria-label=${C("family.rename")}
                @click=${()=>{this.familyName=V.data?.family.name??"",this.renaming=!0}}
              >
                ${x(y1)}
              </button>`:d}
        </header>

        <section class="stack">
          <h2 class="section-title">${C("family.members")}</h2>
          <ul class="member-list">
            ${V.members.map(L=>i`<li class="member-row">
                <fp-avatar .member=${L} size="m"></fp-avatar>
                <span class="member-row__text">
                  <strong>${L.name}</strong>
                  <span>${this.roleLabel(L)}</span>
                </span>
                ${this.canEdit(L)?i`<button type="button" class="icon-btn" aria-label=${`${C("family.edit_profile")}: ${L.name}`} @click=${()=>this.openSheet(M5(L))}>
                      ${x(y1)}
                    </button>`:d}
              </li>`)}
          </ul>
          ${V.canManage?i`<button type="button" class="btn" @click=${()=>this.openSheet(D1())}>${x(I)} ${C("family.add_profile")}</button>`:i`<p class="help-text">${C("family.manage_hint")}</p>`}
          <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("switch-profile",{bubbles:!0,composed:!0}))}>
            ${x(Y1)} ${C("family.switch_profile")}
          </button>
        </section>
      </div>
      ${this.profileSheet()} ${this.renameSheet()}
    `}};F.styles=[b,c`
      :host { display: block; }
      .family-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-4); }
      .family-head h1 { font-size: var(--fs-hero); font-weight: 600; }
    `],n([m()],F.prototype,"draft",2),n([m()],F.prototype,"users",2),n([m()],F.prototype,"busy",2),n([m()],F.prototype,"renaming",2),n([m()],F.prototype,"familyName",2);var Y=[{id:"produce",emoji:"🥕"},{id:"bakery",emoji:"🥖"},{id:"dairy",emoji:"🧀"},{id:"meat_fish",emoji:"🥩"},{id:"pantry",emoji:"🥫"},{id:"frozen",emoji:"🧊"},{id:"sweets",emoji:"🍫"},{id:"drinks",emoji:"🧃"},{id:"toiletries",emoji:"🧴"},{id:"household",emoji:"🧽"},{id:"other",emoji:"🛒"}],$1=M=>(Y.find(H=>H.id===M)??Y[Y.length-1]).emoji,v2=M=>{let H=Y.findIndex(C=>C.id===M);return H===-1?Y.length:H};var _5={g:["g","gr","gramm"],kg:["kg","kilo"],ml:["ml"],l:["l","liter"],EL:["el","essl","esslöffel","tbsp"],TL:["tl","teel","teelöffel","tsp"],Prise:["prise","prisen","pinch"],Msp:["msp","messerspitze"],Stück:["stück","stk","st"],x:["x"],Dose:["dose","dosen","can"],Bund:["bund","bunch"],Zehe:["zehe","zehen","clove","cloves"],Packung:["packung","packungen","pck","pkg"],Becher:["becher"],Glas:["glas","gläser"],Tasse:["tasse","tassen","cup","cups"],Scheibe:["scheibe","scheiben","slice","slices"],Flasche:["flasche","flaschen"],Beutel:["beutel"],Netz:["netz"],Tüte:["tüte","tüten"]},i5=new Map(Object.entries(_5).flatMap(([M,H])=>H.map(C=>[C,M]))),a5=[...i5.keys()].sort((M,H)=>H.length-M.length).join("|");var E1={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3},o5="(\\d+\\s*[½¼¾⅓⅔]|\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔])",$5=new RegExp(`^${o5}\\s*(?:(${a5})\\.?(?=\\s|$))?\\s*(.+)$`,"i"),E5=new RegExp(`^(.+?)\\s+${o5}\\s*(?:(${a5})\\.?)?$`,"i");function e5(M){let H=M.replace(/\s+/g," ").trim(),C=H.match(/^(\d+) ?([½¼¾⅓⅔])$/);if(C)return Number(C[1])+E1[C[2]];if(E1[H])return E1[H];if(C=H.match(/^(?:(\d+) )?(\d+)\/(\d+)$/),C)return Number(C[3])===0?null:(C[1]?Number(C[1]):0)+Number(C[2])/Number(C[3]);let V=Number(H.replace(",","."));return H!==""&&Number.isFinite(V)?V:null}var r5=M=>M?i5.get(M.toLowerCase().replace(/\.$/,""))??M:null;function N5(M){let H=M.trim().replace(/\s+/g," ").replace(/^[-–•*]\s*/,"");if(!H)return null;let C=H.match($5);return C&&C[3].trim()?{amount:e5(C[1]),unit:r5(C[2]),name:C[3].trim()}:(C=H.match(E5),C?{amount:e5(C[2]),unit:r5(C[3]),name:C[1].trim()}:{amount:null,unit:null,name:H})}function I5(M){if(M===null)return"";let H=Math.floor(M),C=M-H;if(M<10){let V=Object.entries(E1).find(([,L])=>Math.abs(C-L)<.02);if(V)return H?`${H} ${V[0]}`:V[0]}return new Intl.NumberFormat("de-DE",{maximumFractionDigits:M>=100?0:1}).format(M)}var t5={Zehe:"Zehen",Dose:"Dosen",Packung:"Packungen",Tasse:"Tassen",Scheibe:"Scheiben",Flasche:"Flaschen",Prise:"Prisen",Tüte:"Tüten"};function W5(M,H){let C=I5(M);return C?H?H==="x"?`${C}x`:`${C} ${M!==null&&M>1&&t5[H]?t5[H]:H}`:C:H||null}function x2(M){let H=N5(M);return H?{name:H.name,quantity:W5(H.amount,H.unit)}:{name:"",quantity:null}}var z5=10,P=class extends y{constructor(){super(...arguments);this.input="";this.copied=!1;this.editName="";this.editQuantity="";this.editCategory="other"}get open(){return this.store.shopping.filter(C=>!C.checked).sort((C,V)=>C.created_at.localeCompare(V.created_at))}get trolley(){return this.store.shopping.filter(C=>C.checked).sort((C,V)=>(V.checked_at??"").localeCompare(C.checked_at??""))}groups(C){let V=new Map;for(let L of C)V.set(L.category,[...V.get(L.category)??[],L]);return[...V.entries()].sort(([L],[e])=>v2(L)-v2(e))}chips(C,V){let L=new Set(C.map(r=>r.name.toLowerCase())),e=r=>V&&r.key.startsWith(V)?1:0;return this.store.suggestions.filter(r=>!L.has(r.key)&&(!V||r.key.includes(V))).sort((r,t)=>e(t)-e(r)||t.use_count-r.use_count).slice(0,z5)}submit(C){C.preventDefault();let V=this.input.trim();V&&(this.input="",this.store.addText(V).catch(()=>{this.input=V}))}pickChip(C){let{quantity:V}=x2(this.input);this.input="",this.store.addEntries([{name:C.name,quantity:V,category:C.category}]).catch(()=>{})}async share(C){let V=[this.t("shopping.title"),...C.flatMap(([L,e])=>["",`${$1(L)} ${this.t(`category.${L}`)}`,...e.map(r=>`– ${r.name}${r.quantity?` (${r.quantity})`:""}`)])].join(`
`);if(navigator.share){navigator.share({text:V}).catch(()=>{});return}try{await navigator.clipboard.writeText(V),this.copied=!0,setTimeout(()=>this.copied=!1,2e3)}catch{}}edit(C){this.editing=C,this.editName=C.name,this.editQuantity=C.quantity??"",this.editCategory=C.category}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}saveEdit(C){C.preventDefault();let V=this.editing;!V||!this.editName.trim()||(this.store.updateItem(V.id,{name:this.editName.trim(),quantity:this.editQuantity.trim()||null,category:this.editCategory}).catch(()=>{}),this.closeSheet())}row(C,V){let L=this.t;return i`
      <li class="item ${C.checked?"item--checked":""}">
        <button
          type="button"
          class="check"
          aria-pressed=${C.checked?"true":"false"}
          aria-label=${L(C.checked?"shopping.uncheck":"shopping.check",{name:C.name})}
          @click=${()=>this.store.toggle(C)}
        >
          ${x(O1)}
        </button>
        <button type="button" class="item__body" @click=${()=>this.edit(C)}>
          <span class="item__name">${C.name}</span>
          ${C.quantity?i`<span class="item__qty">${C.quantity}</span>`:d}
        </button>
        ${V?i`<span class="item__who" title=${L("shopping.added_by",{name:V.name})}>
              <fp-avatar .member=${V} size="xs"></fp-avatar>
            </span>`:d}
      </li>
    `}editSheet(){let C=this.t,V=this.editing;if(!V)return d;let L=this.store.suggestions.some(e=>e.key===V.name.toLowerCase());return i`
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
              ${Y.map(e=>i`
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
              ${x(N)} ${C("shopping.delete")}
            </button>
            ${L?i`<button
                  type="button"
                  class="btn btn--quiet btn--small"
                  @click=${()=>{this.store.forgetSuggestion(V.name.toLowerCase()).catch(()=>{}),this.closeSheet()}}
                >
                  ${x(i2)} ${C("shopping.forget")}
                </button>`:d}
          </div>
        </form>
      </fp-sheet>
    `}render(){let C=this.t,V=this.store,L=this.open,e=this.trolley,r=this.groups(L),t=x2(this.input).name.toLowerCase(),a=this.chips(L,t);return i`
      <div class="stack stack--wide">
        <header class="page-head">
          <div>
            <h1>${C("shopping.title")}</h1>
            ${L.length?i`<p class="page-head__info">${C("shopping.open_count",{n:L.length})}</p>`:d}
          </div>
          ${L.length?i`<button
                type="button"
                class="icon-btn"
                @click=${()=>this.share(r)}
                aria-label=${this.copied?C("shopping.copied"):C("shopping.share")}
              >
                ${x(this.copied?O1:r2)}
              </button>`:d}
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
              @input=${p=>this.input=p.target.value}
            />
            <button class="icon-btn icon-btn--primary" ?disabled=${!this.input.trim()} aria-label=${C("shopping.add")}>
              ${x(I)}
            </button>
          </form>
          <p id="shopping-help" class="help-text">${C("shopping.input_help")}</p>

          ${a.length?i`<div class="chips" role="group" aria-label=${C(t?"shopping.matching":"shopping.frequent")}>
                ${L1(a,p=>p.key,p=>i`<button type="button" class="chip" @click=${()=>this.pickChip(p)}>
                    <span aria-hidden="true">${$1(p.category)}</span>${p.name}
                  </button>`)}
              </div>`:d}
        </div>

        ${V.error?i`<div class="notice notice--error" role="alert">
              <p>${C("shopping.error")}</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:d}

        ${L.length===0?i`<div class="placeholder placeholder--compact">
              <span class="placeholder__icon tile--shopping" aria-hidden="true">🛒</span>
              <h2>${C("shopping.empty_title")}</h2>
              <p>${C("shopping.empty_text")}</p>
              <p class="help-text">${C("shopping.assist_hint")}</p>
            </div>`:d}

        ${r.map(([p,o])=>i`
            <section class="group">
              <h2 class="group__title"><span aria-hidden="true">${$1(p)}</span>${C(`category.${p}`)}</h2>
              <ul class="item-list">
                ${L1(o,A=>A.id,A=>this.row(A,V.member(A.added_by)))}
              </ul>
            </section>
          `)}

        ${e.length?i`<section class="group group--trolley">
              <h2 class="group__title"><span aria-hidden="true">🛒</span>${C("shopping.in_trolley")} (${e.length})</h2>
              <ul class="item-list">
                ${L1(e,p=>p.id,p=>this.row(p,V.member(p.checked_by)))}
              </ul>
              <button type="button" class="btn btn--small" @click=${()=>V.clearChecked().catch(()=>{})}>
                ${x(N)} ${C("shopping.clear_checked")}
              </button>
            </section>`:d}
      </div>
      ${this.editSheet()}
    `}};P.styles=[b,c`
      :host { display: block; }
    `],n([m()],P.prototype,"input",2),n([m()],P.prototype,"editing",2),n([m()],P.prototype,"copied",2),n([m()],P.prototype,"editName",2),n([m()],P.prototype,"editQuantity",2),n([m()],P.prototype,"editCategory",2);$("fp-avatar",E);$("fp-sheet",W);$("fp-shopping-view",P);$("fp-family-view",F);$("fp-calendar-view",f);$("fp-event-editor",S);$("fp-calendar-settings",X);$("family-planner-panel",k);I2("FAMILIENPLANER");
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
