/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var F2=Object.defineProperty;var R2=Object.getOwnPropertyDescriptor;var p=(M,C,H,V)=>{for(var L=V>1?void 0:V?R2(C,H):C,r=M.length-1,e;r>=0;r--)(e=M[r])&&(L=(V?e(C,H,L):e(L))||L);return V&&L&&F2(C,H,L),L};var H1=globalThis,V1=H1.ShadowRoot&&(H1.ShadyCSS===void 0||H1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,h1=Symbol(),q1=new WeakMap,G=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==h1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(V1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=q1.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&q1.set(H,C))}return C}toString(){return this.cssText}},j1=M=>new G(typeof M=="string"?M:M+"",void 0,h1),u=(M,...C)=>{let H=M.length===1?M[0]:C.reduce((V,L,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[r+1],M[0]);return new G(H,M,h1)},X1=(M,C)=>{if(V1)M.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),L=H1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=H.cssText,M.appendChild(V)}},O1=V1?M=>M:M=>M instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return j1(H)})(M):M;var{is:D2,defineProperty:E2,getOwnPropertyDescriptor:$2,getOwnPropertyNames:_2,getOwnPropertySymbols:N2,getPrototypeOf:W2}=Object,L1=globalThis,Y1=L1.trustedTypes,I2=Y1?Y1.emptyScript:"",U2=L1.reactiveElementPolyfillSupport,K=(M,C)=>M,q={toAttribute(M,C){switch(C){case Boolean:M=M?I2:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,C){let H=M;switch(C){case Boolean:H=M!==null;break;case Number:H=M===null?null:Number(M);break;case Object:case Array:try{H=JSON.parse(M)}catch{H=null}}return H}},M1=(M,C)=>!D2(M,C),J1={attribute:!0,type:String,converter:q,reflect:!1,useDefault:!1,hasChanged:M1};Symbol.metadata??=Symbol("metadata"),L1.litPropertyMetadata??=new WeakMap;var f=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=J1){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(C,V,H);L!==void 0&&E2(this.prototype,C,L)}}static getPropertyDescriptor(C,H,V){let{get:L,set:r}=$2(this.prototype,C)??{get(){return this[H]},set(e){this[H]=e}};return{get:L,set(e){let i=L?.call(this);r?.call(this,e),this.requestUpdate(C,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??J1}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let C=W2(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let H=this.properties,V=[..._2(H),...N2(H)];for(let L of V)this.createProperty(L,H[L])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,L]of H)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let L=this._$Eu(H,V);L!==void 0&&this._$Eh.set(L,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let L of V)H.unshift(O1(L))}else C!==void 0&&H.push(O1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return X1(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),L=this.constructor._$Eu(C,V);if(L!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:q).toAttribute(H,V.type);this._$Em=C,r==null?this.removeAttribute(L):this.setAttribute(L,r),this._$Em=null}}_$AK(C,H){let V=this.constructor,L=V._$Eh.get(C);if(L!==void 0&&this._$Em!==L){let r=V.getPropertyOptions(L),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:q;this._$Em=L;let i=e.fromAttribute(H,r.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(C,H,V,L=!1,r){if(C!==void 0){let e=this.constructor;if(L===!1&&(r=this[C]),V??=e.getPropertyOptions(C),!((V.hasChanged??M1)(r,H)||V.useDefault&&V.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:L,wrapped:r},e){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??H??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),L===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,r]of this._$Ep)this[L]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,r]of V){let{wrapped:e}=r,i=this[L];e!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,r,i)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};f.elementStyles=[],f.shadowRootOptions={mode:"open"},f[K("elementProperties")]=new Map,f[K("finalized")]=new Map,U2?.({ReactiveElement:f}),(L1.reactiveElementVersions??=[]).push("2.1.2");var f1=globalThis,C2=M=>M,r1=f1.trustedTypes,H2=r1?r1.createPolicy("lit-html",{createHTML:M=>M}):void 0,k1="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,b1="?"+k,z2=`<${b1}>`,D=document,X=()=>D.createComment(""),Y=M=>M===null||typeof M!="object"&&typeof M!="function",y1=Array.isArray,t2=M=>y1(M)||typeof M?.[Symbol.iterator]=="function",g1=`[ 	
\f\r]`,j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V2=/-->/g,L2=/>/g,F=RegExp(`>|${g1}(?:([^\\s"'>=/]+)(${g1}*=${g1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),M2=/'/g,r2=/"/g,i2=/^(?:script|style|textarea|title)$/i,B1=M=>(C,...H)=>({_$litType$:M,strings:C,values:H}),o=B1(1),o2=B1(2),n5=B1(3),b=Symbol.for("lit-noChange"),a=Symbol.for("lit-nothing"),e2=new WeakMap,R=D.createTreeWalker(D,129);function a2(M,C){if(!y1(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return H2!==void 0?H2.createHTML(C):C}var A2=(M,C)=>{let H=M.length-1,V=[],L,r=C===2?"<svg>":C===3?"<math>":"",e=j;for(let i=0;i<H;i++){let t=M[i],d,l,A=-1,n=0;for(;n<t.length&&(e.lastIndex=n,l=e.exec(t),l!==null);)n=e.lastIndex,e===j?l[1]==="!--"?e=V2:l[1]!==void 0?e=L2:l[2]!==void 0?(i2.test(l[2])&&(L=RegExp("</"+l[2],"g")),e=F):l[3]!==void 0&&(e=F):e===F?l[0]===">"?(e=L??j,A=-1):l[1]===void 0?A=-2:(A=e.lastIndex-l[2].length,d=l[1],e=l[3]===void 0?F:l[3]==='"'?r2:M2):e===r2||e===M2?e=F:e===V2||e===L2?e=j:(e=F,L=void 0);let m=e===F&&M[i+1].startsWith("/>")?" ":"";r+=e===j?t+z2:A>=0?(V.push(d),t.slice(0,A)+k1+t.slice(A)+k+m):t+k+(A===-2?i:m)}return[a2(M,r+(M[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},J=class M{constructor({strings:C,_$litType$:H},V){let L;this.parts=[];let r=0,e=0,i=C.length-1,t=this.parts,[d,l]=A2(C,H);if(this.el=M.createElement(d,V),R.currentNode=this.el.content,H===2||H===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(L=R.nextNode())!==null&&t.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let A of L.getAttributeNames())if(A.endsWith(k1)){let n=l[e++],m=L.getAttribute(A).split(k),Z=/([.?@])?(.*)/.exec(n);t.push({type:1,index:r,name:Z[2],strings:m,ctor:Z[1]==="."?t1:Z[1]==="?"?i1:Z[1]==="@"?o1:$}),L.removeAttribute(A)}else A.startsWith(k)&&(t.push({type:6,index:r}),L.removeAttribute(A));if(i2.test(L.tagName)){let A=L.textContent.split(k),n=A.length-1;if(n>0){L.textContent=r1?r1.emptyScript:"";for(let m=0;m<n;m++)L.append(A[m],X()),R.nextNode(),t.push({type:2,index:++r});L.append(A[n],X())}}}else if(L.nodeType===8)if(L.data===b1)t.push({type:2,index:r});else{let A=-1;for(;(A=L.data.indexOf(k,A+1))!==-1;)t.push({type:7,index:r}),A+=k.length-1}r++}}static createElement(C,H){let V=D.createElement("template");return V.innerHTML=C,V}};function E(M,C,H=M,V){if(C===b)return C;let L=V!==void 0?H._$Co?.[V]:H._$Cl,r=Y(C)?void 0:C._$litDirective$;return L?.constructor!==r&&(L?._$AO?.(!1),r===void 0?L=void 0:(L=new r(M),L._$AT(M,H,V)),V!==void 0?(H._$Co??=[])[V]=L:H._$Cl=L),L!==void 0&&(C=E(M,L._$AS(M,C.values),L,V)),C}var e1=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,L=(C?.creationScope??D).importNode(H,!0);R.currentNode=L;let r=R.nextNode(),e=0,i=0,t=V[0];for(;t!==void 0;){if(e===t.index){let d;t.type===2?d=new W(r,r.nextSibling,this,C):t.type===1?d=new t.ctor(r,t.name,t.strings,this,C):t.type===6&&(d=new a1(r,this,C)),this._$AV.push(d),t=V[++i]}e!==t?.index&&(r=R.nextNode(),e++)}return R.currentNode=D,L}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},W=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,L){this.type=2,this._$AH=a,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=E(this,C,H),Y(C)?C===a||C==null||C===""?(this._$AH!==a&&this._$AR(),this._$AH=a):C!==this._$AH&&C!==b&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):t2(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==a&&Y(this._$AH)?this._$AA.nextSibling.data=C:this.T(D.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,L=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=J.createElement(a2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(H);else{let r=new e1(L,this),e=r.u(this.options);r.p(H),this.T(e),this._$AH=r}}_$AC(C){let H=e2.get(C.strings);return H===void 0&&e2.set(C.strings,H=new J(C)),H}k(C){y1(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,L=0;for(let r of C)L===H.length?H.push(V=new M(this.O(X()),this.O(X()),this,this.options)):V=H[L],V._$AI(r),L++;L<H.length&&(this._$AR(V&&V._$AB.nextSibling,L),H.length=L)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=C2(C).nextSibling;C2(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},$=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,L,r){this.type=1,this._$AH=a,this._$AN=void 0,this.element=C,this.name=H,this._$AM=L,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=a}_$AI(C,H=this,V,L){let r=this.strings,e=!1;if(r===void 0)C=E(this,C,H,0),e=!Y(C)||C!==this._$AH&&C!==b,e&&(this._$AH=C);else{let i=C,t,d;for(C=r[0],t=0;t<r.length-1;t++)d=E(this,i[V+t],H,t),d===b&&(d=this._$AH[t]),e||=!Y(d)||d!==this._$AH[t],d===a?C=a:C!==a&&(C+=(d??"")+r[t+1]),this._$AH[t]=d}e&&!L&&this.j(C)}j(C){C===a?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},t1=class extends ${constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===a?void 0:C}},i1=class extends ${constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==a)}},o1=class extends ${constructor(C,H,V,L,r){super(C,H,V,L,r),this.type=5}_$AI(C,H=this){if((C=E(this,C,H,0)??a)===b)return;let V=this._$AH,L=C===a&&V!==a||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,r=C!==a&&(V===a||L);L&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},a1=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){E(this,C)}},d2={M:k1,P:k,A:b1,C:1,L:A2,R:e1,D:t2,V:E,I:W,H:$,N:i1,U:o1,B:t1,F:a1},Q2=f1.litHtmlPolyfillSupport;Q2?.(J,W),(f1.litHtmlVersions??=[]).push("3.3.3");var p2=(M,C,H)=>{let V=H?.renderBefore??C,L=V._$litPart$;if(L===void 0){let r=H?.renderBefore??null;V._$litPart$=L=new W(C.insertBefore(X(),r),r,void 0,H??{})}return L._$AI(M),L};var w1=globalThis,S=class extends f{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=p2(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return b}};S._$litElement$=!0,S.finalized=!0,w1.litElementHydrateSupport?.({LitElement:S});var G2=w1.litElementPolyfillSupport;G2?.({LitElement:S});(w1.litElementVersions??=[]).push("4.2.2");var K2={attribute:!0,type:String,converter:q,reflect:!1,hasChanged:M1},q2=(M=K2,C,H)=>{let{kind:V,metadata:L}=H,r=globalThis.litPropertyMetadata.get(L);if(r===void 0&&globalThis.litPropertyMetadata.set(L,r=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),r.set(H.name,M),V==="accessor"){let{name:e}=H;return{set(i){let t=C.get.call(this);C.set.call(this,i),this.requestUpdate(e,t,M,!0,i)},init(i){return i!==void 0&&this.C(e,void 0,M,i),i}}}if(V==="setter"){let{name:e}=H;return function(i){let t=this[e];C.call(this,i),this.requestUpdate(e,t,M,!0,i)}}throw Error("Unsupported decorator location: "+V)};function s(M){return(C,H)=>typeof H=="object"?q2(M,C,H):((V,L,r)=>{let e=L.hasOwnProperty(r);return L.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(L,r):void 0})(M,C,H)}function v(M){return s({...M,state:!0,attribute:!1})}var _=(M,C,H)=>(H.configurable=!0,H.enumerable=!0,Reflect.decorate&&typeof C!="object"&&Object.defineProperty(M,C,H),H);function m2(M,C){return(H,V,L)=>{let r=e=>e.renderRoot?.querySelector(M)??null;if(C){let{get:e,set:i}=typeof V=="object"?H:L??(()=>{let t=Symbol();return{get(){return this[t]},set(d){this[t]=d}}})();return _(H,V,{get(){let t=e.call(this);return t===void 0&&(t=r(this),(t!==null||this.hasUpdated)&&i.call(this,t)),t}})}return _(H,V,{get(){return r(this)}})}}var A1=[{id:"sun",hex:"#EFCB78"},{id:"tangerine",hex:"#EDA779"},{id:"raspberry",hex:"#E9A0B4"},{id:"lilac",hex:"#BCAEE3"},{id:"sky",hex:"#97C3E6"},{id:"mint",hex:"#8DCDBE"},{id:"kiwi",hex:"#B4D38F"},{id:"sand",hex:"#DCC6A6"}],n2=M=>(A1.find(C=>C.id===M)??A1[0]).hex,l2=["🦊","🐻","🐼","🐸","🦁","🐰","🐧","🦉","🐯","🐨","🦄","🐢","🐙","🦖","🐝","🐳"],v2=["today","calendar","meals","shopping","chores"],P1={today:"heute",calendar:"kalender",meals:"essen",shopping:"einkauf",chores:"aufgaben",family:"familie"};var y=class extends S{constructor(){super(...arguments);this.size="m";this.active=!1}render(){return this.member?(this.style.setProperty("--member",n2(this.member.color)),o`<span aria-hidden="true">${this.member.avatar}</span>`):a}};y.styles=u`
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
  `,p([s({attribute:!1})],y.prototype,"member",2),p([s({reflect:!0})],y.prototype,"size",2),p([s({type:Boolean,reflect:!0})],y.prototype,"active",2);var B=u`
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
`;var T1="M16 9C22 9 22 13 22 13V15H16V13C16 13 16 11.31 14.85 9.8C14.68 9.57 14.47 9.35 14.25 9.14C14.77 9.06 15.34 9 16 9M2 13C2 13 2 9 8 9S14 13 14 13V15H2V13M9 17V19H15V17L18 20L15 23V21H9V23L6 20L9 17M8 1C6.34 1 5 2.34 5 4S6.34 7 8 7 11 5.66 11 4 9.66 1 8 1M16 1C14.34 1 13 2.34 13 4S14.34 7 16 7 19 5.66 19 4 17.66 1 16 1Z";var F1="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var R1="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var D1="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z";var d1="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var E1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var I="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var $1="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var p1="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var C1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var _1="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z";var N1="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var W1="M21.41,11.58L12.41,2.58C12.04,2.21 11.53,2 11,2H4A2,2 0 0,0 2,4V11C2,11.53 2.21,12.04 2.59,12.41L3,12.81C3.9,12.27 4.94,12 6,12A6,6 0 0,1 12,18C12,19.06 11.72,20.09 11.18,21L11.58,21.4C11.95,21.78 12.47,22 13,22C13.53,22 14.04,21.79 14.41,21.41L21.41,14.41C21.79,14.04 22,13.53 22,13C22,12.47 21.79,11.96 21.41,11.58M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M8.12,21.54L6,19.41L3.88,21.54L2.46,20.12L4.59,18L2.46,15.88L3.87,14.47L6,16.59L8.12,14.47L9.53,15.88L7.41,18L9.53,20.12L8.12,21.54Z";var x=M=>o2`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var w=class extends S{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=H=>{H.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return o`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${x(E1)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};w.styles=[B,u`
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
    `],p([s()],w.prototype,"heading",2),p([s({attribute:"close-label"})],w.prototype,"closeLabel",2),p([m2("dialog")],w.prototype,"dialog",2);var U=(M,C)=>{customElements.get(M)||customElements.define(M,C)},x2=M=>console.info(`%c ${M} %c 0.1.0 `,"background:#2A6B60;color:#fff","background:#333;color:#fff");var Z2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},m1=M=>(...C)=>({_$litDirective$:M,values:C}),z=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,H,V){this._$Ct=C,this._$AM=H,this._$Ci=V}_$AS(C,H){return this.update(C,H)}update(C,H){return this.render(...H)}};var{I:j2}=d2,s2=M=>M;var u2=()=>document.createComment(""),Q=(M,C,H)=>{let V=M._$AA.parentNode,L=C===void 0?M._$AB:C._$AA;if(H===void 0){let r=V.insertBefore(u2(),L),e=V.insertBefore(u2(),L);H=new j2(r,e,M,M.options)}else{let r=H._$AB.nextSibling,e=H._$AM,i=e!==M;if(i){let t;H._$AQ?.(M),H._$AM=M,H._$AP!==void 0&&(t=M._$AU)!==e._$AU&&H._$AP(t)}if(r!==L||i){let t=H._$AA;for(;t!==r;){let d=s2(t).nextSibling;s2(V).insertBefore(t,L),t=d}}}return H},P=(M,C,H=M)=>(M._$AI(C,H),M),X2={},n1=(M,C=X2)=>M._$AH=C,S2=M=>M._$AH,l1=M=>{M._$AR(),M._$AA.remove()};var c2=m1(class extends z{constructor(){super(...arguments),this.key=a}render(M,C){return this.key=M,C}update(M,[C,H]){return C!==this.key&&(n1(M),this.key=C),H}});var I1={"tab.today":"Heute","tab.calendar":"Kalender","tab.meals":"Essen","tab.shopping":"Einkauf","tab.chores":"Aufgaben","profile.name":"Name","profile.avatar":"Tier","profile.color":"Farbe","profile.role":"Rolle","role.child":"Kind","role.adult":"Erwachsen","switcher.title":"Wer bist du?","switcher.you":"Du","family.title":"Familie","family.members":"Mitglieder","family.add_profile":"Profil hinzufügen","family.new_profile":"Neues Profil","family.edit_profile":"Profil bearbeiten","family.save":"Speichern","family.create":"Anlegen","family.delete":"Profil löschen","family.delete_confirm":"{name} wirklich löschen?","family.switch_profile":"Profil wechseln","shopping.title":"Einkauf","shopping.open_count":"{n} offen","shopping.input":"Was fehlt?","shopping.input_help":"Mit Menge: „2 l Milch“ oder „Milch 2 l“","shopping.add":"Hinzufügen","shopping.frequent":"Oft gekauft","shopping.matching":"Vorschläge","shopping.empty_title":"Die Liste ist leer","shopping.empty_text":"Schreib oben, was fehlt, oder tippe auf einen Vorschlag.","shopping.check":"{name} abhaken","shopping.uncheck":"{name} zurück auf die Liste","shopping.in_trolley":"Im Wagen","shopping.clear_checked":"Aus der Liste entfernen","shopping.share":"Liste teilen","shopping.copied":"Liste kopiert","shopping.edit":"Artikel bearbeiten","shopping.name":"Artikel","shopping.quantity":"Menge","shopping.quantity_example":"z. B. 2 l oder 500 g","shopping.category":"Wo im Laden?","shopping.save":"Speichern","shopping.delete":"Artikel löschen","shopping.forget":"Nicht mehr vorschlagen","shopping.error":"Die Änderung wurde nicht gespeichert. Die Liste zeigt wieder den gespeicherten Stand.","shopping.added_by":"von {name}","category.produce":"Obst & Gemüse","category.bakery":"Brot & Backwaren","category.dairy":"Milch, Käse & Eier","category.meat_fish":"Fleisch & Fisch","category.pantry":"Vorrat","category.frozen":"Tiefkühl","category.sweets":"Süßes & Snacks","category.drinks":"Getränke","category.toiletries":"Drogerie","category.household":"Haushalt","category.other":"Sonstiges","common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.ok":"OK","role.adult_linked":"Erwachsen, angemeldet als {user}","role.adult_account":"Erwachsen, mit eigenem Benutzer","family.user":"Home-Assistant-Benutzer","family.user_none":"Kein Benutzer","family.user_help":"Mit verknüpftem Benutzer öffnet sich der Familienplaner direkt mit diesem Profil, und es darf die Familie verwalten. Kinder und das Wandtablet brauchen keinen.","family.name":"Name der Familie","family.rename":"Familie umbenennen","family.manage_hint":"Profile anlegen und ändern dürfen Erwachsene mit eigenem Home-Assistant-Benutzer.","family.error":"Das hat nicht geklappt: {message}","onboarding.title":"Willkommen im Familienplaner","onboarding.text":"Leg zuerst dein eigenes Profil an. Danach fügst du die anderen hinzu, auch Kinder ohne eigenen Benutzer.","onboarding.create":"Mein Profil anlegen","onboarding.wait_title":"Noch kein Erwachsener eingerichtet","onboarding.wait_text":"Ein Erwachsener muss den Familienplaner einmal mit seinem eigenen Benutzer öffnen und sein Profil anlegen.","switcher.pick":"Wer benutzt gerade dieses Gerät?","common.error":"Keine Verbindung zum Familienplaner: {message}","common.retry":"Neu laden","soon.title":"Kommt bald","soon.text":"{area} ziehen gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","soon.text_one":"{area} zieht gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","tab.family":"Familie","nav.label":"Bereiche","nav.menu":"Menü","shopping.assist_hint":"Auch per Sprache: „Setz Milch auf die Einkaufsliste“"},Y2={"tab.today":"Today","tab.calendar":"Calendar","tab.meals":"Meals","tab.shopping":"Shopping","tab.chores":"Chores","profile.name":"Name","profile.avatar":"Animal","profile.color":"Colour","profile.role":"Role","role.child":"Child","role.adult":"Adult","switcher.title":"Who are you?","switcher.you":"You","family.title":"Family","family.members":"Members","family.add_profile":"Add profile","family.new_profile":"New profile","family.edit_profile":"Edit profile","family.save":"Save","family.create":"Add","family.delete":"Delete profile","family.delete_confirm":"Really delete {name}?","family.switch_profile":"Switch profile","shopping.title":"Shopping","shopping.open_count":"{n} to get","shopping.input":"What do we need?","shopping.input_help":"With amount: “2 l milk” or “milk 2 l”","shopping.add":"Add","shopping.frequent":"Often bought","shopping.matching":"Suggestions","shopping.empty_title":"The list is empty","shopping.empty_text":"Type what you need above or tap a suggestion.","shopping.check":"Tick off {name}","shopping.uncheck":"Put {name} back on the list","shopping.in_trolley":"In the trolley","shopping.clear_checked":"Remove from list","shopping.share":"Share list","shopping.copied":"List copied","shopping.edit":"Edit item","shopping.name":"Item","shopping.quantity":"Amount","shopping.quantity_example":"e.g. 2 l or 500 g","shopping.category":"Where in the shop?","shopping.save":"Save","shopping.delete":"Delete item","shopping.forget":"Stop suggesting this","shopping.error":"The change wasn’t saved. The list shows the saved state again.","shopping.added_by":"by {name}","category.produce":"Fruit & veg","category.bakery":"Bread & bakery","category.dairy":"Dairy & eggs","category.meat_fish":"Meat & fish","category.pantry":"Pantry","category.frozen":"Frozen","category.sweets":"Sweets & snacks","category.drinks":"Drinks","category.toiletries":"Toiletries","category.household":"Household","category.other":"Other","common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.ok":"OK","role.adult_linked":"Adult, signed in as {user}","role.adult_account":"Adult, with own user","family.user":"Home Assistant user","family.user_none":"No user","family.user_help":"With a linked user the family planner opens straight with this profile, and the profile may manage the family. Children and the wall tablet don’t need one.","family.name":"Family name","family.rename":"Rename family","family.manage_hint":"Adults with their own Home Assistant user can add and change profiles.","family.error":"That didn’t work: {message}","onboarding.title":"Welcome to the family planner","onboarding.text":"First create your own profile. Then add the others, children without their own user too.","onboarding.create":"Create my profile","onboarding.wait_title":"No adult set up yet","onboarding.wait_text":"An adult has to open the family planner once with their own user and create their profile.","switcher.pick":"Who is using this device right now?","common.error":"No connection to the family planner: {message}","common.retry":"Reload","soon.title":"Coming soon","soon.text":"{area} are moving into Home Assistant. Until then there’s nothing to see here.","soon.text_one":"{area} is moving into Home Assistant. Until then there’s nothing to see here.","tab.family":"Family","nav.label":"Sections","nav.menu":"Menu","shopping.assist_hint":"Also by voice: “Add milk to the shopping list”"};function U1(M){let C=M.startsWith("de")?I1:Y2;return(H,V)=>{let L=C[H]??I1[H]??H;return V?L.replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??"")):L}}var B3=Object.keys(I1);var O2="family_planner.active_member",J2=()=>{try{return localStorage.getItem(O2)}catch{return null}},C5=M=>{try{localStorage.setItem(O2,M)}catch{}},h2=(M,C)=>M&&typeof M=="object"&&"message"in M&&typeof M.message=="string"&&M.message?M.message:C,v1=class{constructor(){this.hosts=new Set;this.activeId=J2()}attach(C){this.hosts.add(C)}detach(C){this.hosts.delete(C)}notify(){for(let C of this.hosts)C.requestUpdate()}connect(C){this.hass=C,!this.unsubscribe&&(this.unsubscribe=C.connection.subscribeMessage(H=>this.handle(H),{type:"family_planner/subscribe"}),this.unsubscribe.catch(H=>{this.unsubscribe=void 0,this.fatal=h2(H,"Der Familienplaner ist nicht erreichbar"),this.notify()}))}disconnect(){let C=this.unsubscribe;this.unsubscribe=void 0,C?.then(H=>H()).catch(()=>{})}handle(C){C.type==="snapshot"?(this.data=C.data,this.session=C.session,this.fatal=void 0):C.type==="session"?this.session=C.session:this.data&&(C.collection==="family"?this.data={...this.data,family:C.item}:this.data={...this.data,[C.collection]:this.apply(C.collection,C)}),this.notify()}apply(C,H){let V=this.data[C],L=i=>"key"in i?i.key:i.id;if(H.op==="delete")return V.filter(i=>L(i)!==H.key);let r=V.findIndex(i=>L(i)===H.key);if(r===-1)return[...V,H.item];let e=[...V];return e[r]=H.item,e}async call(C,H={}){if(this.hass)try{return await this.hass.callWS({type:`family_planner/${C}`,...H})}catch(V){throw this.error=h2(V,"Unbekannter Fehler"),this.notify(),V}}dismissError(){this.error=void 0,this.notify()}get members(){return this.data?.members??[]}member(C){return C?this.members.find(H=>H.id===C):void 0}get me(){return this.member(this.session?.member_id)}get active(){return this.member(this.activeId)??this.me}get needsProfile(){return this.members.length>0&&!this.active}setActive(C){this.activeId=C,C5(C),this.notify()}get canManage(){if(!this.session?.can_manage)return!1;let C=this.active;return!C||C.role==="adult"}get hasAdult(){return this.members.some(C=>C.role==="adult")}saveFamily(C){return this.call("family/save",{name:C})}async saveMember(C){let{id:H,...V}=C,L=await this.call("member/save",{...V,...H?{member_id:H}:{}});return L&&!this.activeId&&L.user_id===this.session?.user_id&&this.setActive(L.id),L}deleteMember(C){return this.call("member/delete",{member_id:C})}users(){return this.call("users")}get shopping(){return this.data?.shopping_items??[]}get suggestions(){return this.data?.shopping_suggestions??[]}addText(C){return this.call("shopping/add",{text:C,by:this.active?.id??null})}addEntries(C,H="replace"){return this.call("shopping/add",{entries:C,mode:H,by:this.active?.id??null})}updateItem(C,H){return this.call("shopping/update",{item_id:C,...H})}toggle(C){let H=!C.checked;return this.handle({type:"change",collection:"shopping_items",op:"upsert",key:C.id,item:{...C,checked:H,checked_at:H?new Date().toISOString():null,checked_by:H?this.active?.id??null:null}}),this.call("shopping/check",{item_id:C.id,checked:H,by:this.active?.id??null}).catch(()=>{this.handle({type:"change",collection:"shopping_items",op:"upsert",key:C.id,item:C})})}removeItem(C){return this.call("shopping/delete",{item_ids:[C]})}clearChecked(){return this.call("shopping/clear_checked")}forgetSuggestion(C){return this.call("shopping/forget_suggestion",{key:C})}};var g2=u`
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
`;var x1=()=>({name:"",avatar:"🐰",color:"sky",role:"child",user_id:null}),f2=M=>({id:M.id,name:M.name,avatar:M.avatar,color:M.color,role:M.role,user_id:M.user_id});function Z1(M,C,H,V){let L=e=>H({...C,...e}),r=V.users??[];return o`
    <div class="profile-preview"><fp-avatar .member=${C} size="xl"></fp-avatar></div>

    <label class="field">
      <span class="field__label">${M("profile.name")}</span>
      <input
        class="input"
        .value=${C.name}
        maxlength="40"
        autocomplete="given-name"
        @input=${e=>L({name:e.target.value})}
      />
    </label>

    <fieldset class="field">
      <legend class="field__label">${M("profile.avatar")}</legend>
      <div class="avatar-grid">
        ${l2.map(e=>o`<label class="avatar-option">
            <input type="radio" name="avatar" .checked=${C.avatar===e} @change=${()=>L({avatar:e})} aria-label=${e} />
            <span aria-hidden="true">${e}</span>
          </label>`)}
      </div>
    </fieldset>

    <fieldset class="field">
      <legend class="field__label">${M("profile.color")}</legend>
      <div class="color-row">
        ${A1.map(e=>o`<label class="color-option" style="--member:${e.hex}">
            <input type="radio" name="color" .checked=${C.color===e.id} @change=${()=>L({color:e.id})} aria-label=${e.id} />
            <span aria-hidden="true"></span>
          </label>`)}
      </div>
    </fieldset>

    ${V.manage?o`
          <label class="field">
            <span class="field__label">${M("family.user")}</span>
            <select
              class="input"
              @change=${e=>{let i=e.target.value||null;L({user_id:i,role:i?"adult":C.role})}}
            >
              <option value="" ?selected=${!C.user_id}>${M("family.user_none")}</option>
              ${r.map(e=>o`<option
                  value=${e.id}
                  ?selected=${C.user_id===e.id}
                  ?disabled=${V.takenUsers?.has(e.id)&&C.user_id!==e.id}
                >
                  ${e.name}
                </option>`)}
            </select>
            <span class="help-text">${M("family.user_help")}</span>
          </label>
          ${C.user_id?a:o`<fieldset class="field">
                <legend class="field__label">${M("profile.role")}</legend>
                <div class="segments">
                  ${["child","adult"].map(e=>o`<label class="segment">
                      <input type="radio" name="role" .checked=${C.role===e} @change=${()=>L({role:e})} />
                      <span>${M(`role.${e}`)}</span>
                    </label>`)}
                </div>
              </fieldset>`}
        `:a}
  `}var z1={today:$1,calendar:R1,meals:N1,shopping:D1,chores:F1},H5={today:!1,calendar:!1,meals:!1,chores:!0},V5=900,c=class extends S{constructor(){super(...arguments);this.narrow=!1;this.wide=!1;this.localTab="shopping";this.switcherOpen=!1;this.switcherKey=0;this.onboarding={...x1(),role:"adult"};this.store=new v1;this.resize=new ResizeObserver(([H])=>this.wide=H.contentRect.width>=V5);this.t=U1("de")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(H){if(H.has("hass")&&this.hass){let V=this.hass.locale?.language??this.hass.language??"de";(!H.get("hass")||H.get("hass")?.language!==this.hass.language)&&(this.t=U1(V)),this.store.connect(this.hass)}this.toggleAttribute("wide",this.wide)}get tab(){if(!this.route)return this.localTab;let H=this.route.path.split("/").filter(Boolean)[0],V=Object.entries(P1).find(([,L])=>L===H);return V?V[0]:"shopping"}go(H){this.localTab=H,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${P1[H]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}tabButtons(H){let V=this.tab;return v2.map(L=>{let r=V===L;return H==="tabs"?o`<button type="button" class="tabs__btn" aria-current=${r?"page":"false"} @click=${()=>this.go(L)}>
          ${x(z1[L])}<span>${this.t(`tab.${L}`)}</span>
        </button>`:o`<button type="button" class="tabbar__btn" aria-current=${r?"page":"false"} @click=${()=>this.go(L)}>
        <span class="tabbar__icon">${x(z1[L])}</span>
        <span>${this.t(`tab.${L}`)}</span>
      </button>`})}view(){let H=this.tab,V={store:this.store,t:this.t};if(H==="shopping")return o`<fp-shopping-view .store=${V.store} .t=${V.t}></fp-shopping-view>`;if(H==="family")return o`<fp-family-view .store=${V.store} .t=${V.t} @switch-profile=${()=>this.switcherOpen=!0}></fp-family-view>`;let L=H5[H]??!1;return o`<div class="placeholder">
      <span class="placeholder__icon tile--${H==="today"?"shopping":H}" aria-hidden="true">${x(z1[H])}</span>
      <h2>${this.t("soon.title")}</h2>
      <p>${this.t(L?"soon.text":"soon.text_one",{area:this.t(`tab.${H}`)})}</p>
    </div>`}switcher(){if(!this.switcherOpen&&!this.store.needsProfile)return a;let H=this.t,V=this.store,L=V.needsProfile;return c2(this.switcherKey,o`
      <fp-sheet
        .heading=${H("switcher.title")}
        .closeLabel=${H("common.close")}
        @closed=${()=>{this.switcherOpen=!1,this.switcherKey++}}
      >
        ${L?o`<p class="help-text">${H("switcher.pick")}</p>`:a}
        <div class="switcher-grid">
          ${V.members.map(r=>o`<button
              type="button"
              class="switcher-btn"
              aria-pressed=${V.active?.id===r.id?"true":"false"}
              @click=${()=>{V.setActive(r.id),this.renderRoot.querySelector("fp-sheet")?.close()}}
            >
              <fp-avatar .member=${r} size="l" ?active=${V.active?.id===r.id}></fp-avatar>
              <span class="switcher-btn__name">${r.name}</span>
              ${r.id===V.me?.id?o`<span class="switcher-btn__hint">${H("switcher.you")}</span>`:a}
            </button>`)}
        </div>
      </fp-sheet>
    `)}welcome(){let H=this.t;return o`<div class="welcome stack stack--wide">
      <header class="stack">
        <h1>${H("onboarding.title")}</h1>
        <p class="help-text">${H("onboarding.text")}</p>
      </header>
      <form
        class="stack"
        @submit=${async V=>{V.preventDefault(),this.onboarding.name.trim()&&await this.store.saveMember({...this.onboarding,name:this.onboarding.name.trim(),role:"adult"}).catch(()=>{})}}
      >
        ${Z1(H,this.onboarding,V=>this.onboarding=V,{manage:!1})}
        ${this.store.error?o`<p class="error-text" role="alert">${H("family.error",{message:this.store.error})}</p>`:a}
        <button class="btn btn--primary" ?disabled=${!this.onboarding.name.trim()}>${H("onboarding.create")}</button>
      </form>
    </div>`}render(){let H=this.t,V=this.store,L=o`<span class="menu"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button></span>`;if(V.fatal)return o`<div class="topbar">${L}</div>
        <div class="placeholder">
          <h2>${H("common.error",{message:V.fatal})}</h2>
          <button class="btn" @click=${()=>location.reload()}>${H("common.retry")}</button>
        </div>`;if(!V.data)return o`<div class="topbar">${L}</div>
        <div class="loading" role="status"><span aria-hidden="true">🦊</span>${H("common.loading")}</div>`;if(!V.hasAdult)return o`<div class="topbar">${L}<h1 class="topbar__family">${V.data.family.name}</h1></div>
        ${this.welcome()}`;let r=V.active;return o`
      <div class="topbar">
        ${this.narrow?L:a}
        <h1 class="topbar__family">${V.data.family.name}</h1>
        ${this.wide?o`<nav class="tabs" aria-label=${H("nav.label")}>${this.tabButtons("tabs")}</nav>`:a}
        <button
          type="button"
          class="topbar__me"
          @click=${()=>this.go("family")}
          aria-label=${`${H("tab.family")} – ${r?.name??""}`}
          aria-current=${this.tab==="family"?"page":"false"}
        >
          ${r?o`<fp-avatar .member=${r} size="s" ?active=${this.tab==="family"}></fp-avatar>`:a}
        </button>
      </div>
      <main class="content">${this.view()}</main>
      ${this.wide?a:o`<nav class="tabbar" aria-label=${H("nav.label")}>${this.tabButtons("tabbar")}</nav>`}
      ${this.switcher()}
    `}};c.styles=[g2,B,u`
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
      }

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
    `],p([s({attribute:!1})],c.prototype,"hass",2),p([s({type:Boolean})],c.prototype,"narrow",2),p([s({attribute:!1})],c.prototype,"route",2),p([s({attribute:!1})],c.prototype,"panel",2),p([v()],c.prototype,"wide",2),p([v()],c.prototype,"localTab",2),p([v()],c.prototype,"switcherOpen",2),p([v()],c.prototype,"switcherKey",2),p([v()],c.prototype,"onboarding",2);var T=class extends S{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};p([s({attribute:!1})],T.prototype,"store",2),p([s({attribute:!1})],T.prototype,"t",2);var O=class extends T{constructor(){super(...arguments);this.busy=!1;this.renaming=!1;this.familyName=""}roleLabel(H){if(H.role==="child")return this.t("role.child");let V=this.users?.find(L=>L.id===H.user_id);return H.user_id?V&&V.name!==H.name?this.t("role.adult_linked",{user:V.name}):this.t("role.adult_account"):this.t("role.adult")}updated(){this.store.canManage&&this.users===void 0&&(this.users=[],this.store.users().then(H=>this.users=H??[],()=>{}))}canEdit(H){return this.store.canManage||H.id===this.store.me?.id}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(H){if(H.preventDefault(),!!this.draft?.name.trim()){this.busy=!0;try{await this.store.saveMember({...this.draft,name:this.draft.name.trim()}),this.closeSheet()}catch{}finally{this.busy=!1}}}async deleteProfile(){let H=this.draft;if(!(!H?.id||!confirm(this.t("family.delete_confirm",{name:H.name}))))try{await this.store.deleteMember(H.id),this.closeSheet()}catch{}}async rename(H){if(H.preventDefault(),!!this.familyName.trim())try{await this.store.saveFamily(this.familyName.trim()),this.closeSheet()}catch{}}profileSheet(){let H=this.draft;if(!H)return a;let V=this.t,L=!H.id,r=this.store.canManage,e=new Set(this.store.members.map(i=>i.user_id).filter(i=>!!i));return o`
      <fp-sheet
        .heading=${V(L?"family.new_profile":"family.edit_profile")}
        .closeLabel=${V("common.close")}
        @closed=${()=>this.draft=void 0}
      >
        <form class="stack" @submit=${this.save}>
          ${Z1(V,H,i=>this.draft=i,{users:this.users,takenUsers:e,manage:r})}
          ${this.store.error?o`<p class="error-text" role="alert">${V("family.error",{message:this.store.error})}</p>`:a}
          <button class="btn btn--primary" ?disabled=${!H.name.trim()||this.busy}>
            ${V(L?"family.create":"family.save")}
          </button>
          ${!L&&r&&H.id!==this.store.me?.id?o`<button type="button" class="btn btn--danger" @click=${this.deleteProfile}>${x(I)} ${V("family.delete")}</button>`:a}
        </form>
      </fp-sheet>
    `}renameSheet(){if(!this.renaming)return a;let H=this.t;return o`
      <fp-sheet .heading=${H("family.rename")} .closeLabel=${H("common.close")} @closed=${()=>this.renaming=!1}>
        <form class="stack" @submit=${this.rename}>
          <label class="field">
            <span class="field__label">${H("family.name")}</span>
            <input class="input" .value=${this.familyName} maxlength="40" @input=${V=>this.familyName=V.target.value} />
          </label>
          <button class="btn btn--primary" ?disabled=${!this.familyName.trim()}>${H("family.save")}</button>
        </form>
      </fp-sheet>
    `}openSheet(H){this.store.dismissError(),this.draft=H}render(){let H=this.t,V=this.store;return o`
      <div class="stack stack--wide">
        <header class="family-head">
          <h1>${V.data?.family.name}</h1>
          ${V.canManage?o`<button
                type="button"
                class="icon-btn"
                aria-label=${H("family.rename")}
                @click=${()=>{this.familyName=V.data?.family.name??"",this.renaming=!0}}
              >
                ${x(p1)}
              </button>`:a}
        </header>

        <section class="stack">
          <h2 class="section-title">${H("family.members")}</h2>
          <ul class="member-list">
            ${V.members.map(L=>o`<li class="member-row">
                <fp-avatar .member=${L} size="m"></fp-avatar>
                <span class="member-row__text">
                  <strong>${L.name}</strong>
                  <span>${this.roleLabel(L)}</span>
                </span>
                ${this.canEdit(L)?o`<button type="button" class="icon-btn" aria-label=${`${H("family.edit_profile")}: ${L.name}`} @click=${()=>this.openSheet(f2(L))}>
                      ${x(p1)}
                    </button>`:a}
              </li>`)}
          </ul>
          ${V.canManage?o`<button type="button" class="btn" @click=${()=>this.openSheet(x1())}>${x(C1)} ${H("family.add_profile")}</button>`:o`<p class="help-text">${H("family.manage_hint")}</p>`}
          <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("switch-profile",{bubbles:!0,composed:!0}))}>
            ${x(T1)} ${H("family.switch_profile")}
          </button>
        </section>
      </div>
      ${this.profileSheet()} ${this.renameSheet()}
    `}};O.styles=[B,u`
      :host { display: block; }
      .family-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-4); }
      .family-head h1 { font-size: var(--fs-hero); font-weight: 600; }
    `],p([v()],O.prototype,"draft",2),p([v()],O.prototype,"users",2),p([v()],O.prototype,"busy",2),p([v()],O.prototype,"renaming",2),p([v()],O.prototype,"familyName",2);var k2=(M,C,H)=>{let V=new Map;for(let L=C;L<=H;L++)V.set(M[L],L);return V},s1=m1(class extends z{constructor(M){if(super(M),M.type!==Z2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(M,C,H){let V;H===void 0?H=C:C!==void 0&&(V=C);let L=[],r=[],e=0;for(let i of M)L[e]=V?V(i,e):e,r[e]=H(i,e),e++;return{values:r,keys:L}}render(M,C,H){return this.dt(M,C,H).values}update(M,[C,H,V]){let L=S2(M),{values:r,keys:e}=this.dt(C,H,V);if(!Array.isArray(L))return this.ut=e,r;let i=this.ut??=[],t=[],d,l,A=0,n=L.length-1,m=0,Z=r.length-1;for(;A<=n&&m<=Z;)if(L[A]===null)A++;else if(L[n]===null)n--;else if(i[A]===e[m])t[m]=P(L[A],r[m]),A++,m++;else if(i[n]===e[Z])t[Z]=P(L[n],r[Z]),n--,Z--;else if(i[A]===e[Z])t[Z]=P(L[A],r[Z]),Q(M,t[Z+1],L[A]),A++,Z--;else if(i[n]===e[m])t[m]=P(L[n],r[m]),Q(M,L[A],L[n]),n--,m++;else if(d===void 0&&(d=k2(e,m,Z),l=k2(i,A,n)),d.has(i[A]))if(d.has(i[n])){let g=l.get(e[m]),c1=g!==void 0?L[g]:null;if(c1===null){let K1=Q(M,L[A]);P(K1,r[m]),t[m]=K1}else t[m]=P(c1,r[m]),Q(M,L[A],c1),L[g]=null;m++}else l1(L[n]),n--;else l1(L[A]),A++;for(;m<=Z;){let g=Q(M,t[Z+1]);P(g,r[m]),t[m++]=g}for(;A<=n;){let g=L[A++];g!==null&&l1(g)}return this.ut=e,n1(M,t),b}});var N=[{id:"produce",emoji:"🥕"},{id:"bakery",emoji:"🥖"},{id:"dairy",emoji:"🧀"},{id:"meat_fish",emoji:"🥩"},{id:"pantry",emoji:"🥫"},{id:"frozen",emoji:"🧊"},{id:"sweets",emoji:"🍫"},{id:"drinks",emoji:"🧃"},{id:"toiletries",emoji:"🧴"},{id:"household",emoji:"🧽"},{id:"other",emoji:"🛒"}],u1=M=>(N.find(C=>C.id===M)??N[N.length-1]).emoji,Q1=M=>{let C=N.findIndex(H=>H.id===M);return C===-1?N.length:C};var L5={g:["g","gr","gramm"],kg:["kg","kilo"],ml:["ml"],l:["l","liter"],EL:["el","essl","esslöffel","tbsp"],TL:["tl","teel","teelöffel","tsp"],Prise:["prise","prisen","pinch"],Msp:["msp","messerspitze"],Stück:["stück","stk","st"],x:["x"],Dose:["dose","dosen","can"],Bund:["bund","bunch"],Zehe:["zehe","zehen","clove","cloves"],Packung:["packung","packungen","pck","pkg"],Becher:["becher"],Glas:["glas","gläser"],Tasse:["tasse","tassen","cup","cups"],Scheibe:["scheibe","scheiben","slice","slices"],Flasche:["flasche","flaschen"],Beutel:["beutel"],Netz:["netz"],Tüte:["tüte","tüten"]},w2=new Map(Object.entries(L5).flatMap(([M,C])=>C.map(H=>[H,M]))),P2=[...w2.keys()].sort((M,C)=>C.length-M.length).join("|");var S1={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3},T2="(\\d+\\s*[½¼¾⅓⅔]|\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔])",M5=new RegExp(`^${T2}\\s*(?:(${P2})\\.?(?=\\s|$))?\\s*(.+)$`,"i"),r5=new RegExp(`^(.+?)\\s+${T2}\\s*(?:(${P2})\\.?)?$`,"i");function b2(M){let C=M.replace(/\s+/g," ").trim(),H=C.match(/^(\d+) ?([½¼¾⅓⅔])$/);if(H)return Number(H[1])+S1[H[2]];if(S1[C])return S1[C];if(H=C.match(/^(?:(\d+) )?(\d+)\/(\d+)$/),H)return Number(H[3])===0?null:(H[1]?Number(H[1]):0)+Number(H[2])/Number(H[3]);let V=Number(C.replace(",","."));return C!==""&&Number.isFinite(V)?V:null}var y2=M=>M?w2.get(M.toLowerCase().replace(/\.$/,""))??M:null;function e5(M){let C=M.trim().replace(/\s+/g," ").replace(/^[-–•*]\s*/,"");if(!C)return null;let H=C.match(M5);return H&&H[3].trim()?{amount:b2(H[1]),unit:y2(H[2]),name:H[3].trim()}:(H=C.match(r5),H?{amount:b2(H[2]),unit:y2(H[3]),name:H[1].trim()}:{amount:null,unit:null,name:C})}function t5(M){if(M===null)return"";let C=Math.floor(M),H=M-C;if(M<10){let V=Object.entries(S1).find(([,L])=>Math.abs(H-L)<.02);if(V)return C?`${C} ${V[0]}`:V[0]}return new Intl.NumberFormat("de-DE",{maximumFractionDigits:M>=100?0:1}).format(M)}var B2={Zehe:"Zehen",Dose:"Dosen",Packung:"Packungen",Tasse:"Tassen",Scheibe:"Scheiben",Flasche:"Flaschen",Prise:"Prisen",Tüte:"Tüten"};function i5(M,C){let H=t5(M);return H?C?C==="x"?`${H}x`:`${H} ${M!==null&&M>1&&B2[C]?B2[C]:C}`:H:C||null}function G1(M){let C=e5(M);return C?{name:C.name,quantity:i5(C.amount,C.unit)}:{name:"",quantity:null}}var o5=10,h=class extends T{constructor(){super(...arguments);this.input="";this.copied=!1;this.editName="";this.editQuantity="";this.editCategory="other"}get open(){return this.store.shopping.filter(H=>!H.checked).sort((H,V)=>H.created_at.localeCompare(V.created_at))}get trolley(){return this.store.shopping.filter(H=>H.checked).sort((H,V)=>(V.checked_at??"").localeCompare(H.checked_at??""))}groups(H){let V=new Map;for(let L of H)V.set(L.category,[...V.get(L.category)??[],L]);return[...V.entries()].sort(([L],[r])=>Q1(L)-Q1(r))}chips(H,V){let L=new Set(H.map(e=>e.name.toLowerCase())),r=e=>V&&e.key.startsWith(V)?1:0;return this.store.suggestions.filter(e=>!L.has(e.key)&&(!V||e.key.includes(V))).sort((e,i)=>r(i)-r(e)||i.use_count-e.use_count).slice(0,o5)}submit(H){H.preventDefault();let V=this.input.trim();V&&(this.input="",this.store.addText(V).catch(()=>{this.input=V}))}pickChip(H){let{quantity:V}=G1(this.input);this.input="",this.store.addEntries([{name:H.name,quantity:V,category:H.category}]).catch(()=>{})}async share(H){let V=[this.t("shopping.title"),...H.flatMap(([L,r])=>["",`${u1(L)} ${this.t(`category.${L}`)}`,...r.map(e=>`– ${e.name}${e.quantity?` (${e.quantity})`:""}`)])].join(`
`);if(navigator.share){navigator.share({text:V}).catch(()=>{});return}try{await navigator.clipboard.writeText(V),this.copied=!0,setTimeout(()=>this.copied=!1,2e3)}catch{}}edit(H){this.editing=H,this.editName=H.name,this.editQuantity=H.quantity??"",this.editCategory=H.category}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}saveEdit(H){H.preventDefault();let V=this.editing;!V||!this.editName.trim()||(this.store.updateItem(V.id,{name:this.editName.trim(),quantity:this.editQuantity.trim()||null,category:this.editCategory}).catch(()=>{}),this.closeSheet())}row(H,V){let L=this.t;return o`
      <li class="item ${H.checked?"item--checked":""}">
        <button
          type="button"
          class="check"
          aria-pressed=${H.checked?"true":"false"}
          aria-label=${L(H.checked?"shopping.uncheck":"shopping.check",{name:H.name})}
          @click=${()=>this.store.toggle(H)}
        >
          ${x(d1)}
        </button>
        <button type="button" class="item__body" @click=${()=>this.edit(H)}>
          <span class="item__name">${H.name}</span>
          ${H.quantity?o`<span class="item__qty">${H.quantity}</span>`:a}
        </button>
        ${V?o`<span class="item__who" title=${L("shopping.added_by",{name:V.name})}>
              <fp-avatar .member=${V} size="xs"></fp-avatar>
            </span>`:a}
      </li>
    `}editSheet(){let H=this.t,V=this.editing;if(!V)return a;let L=this.store.suggestions.some(r=>r.key===V.name.toLowerCase());return o`
      <fp-sheet .heading=${H("shopping.edit")} .closeLabel=${H("common.close")} @closed=${()=>this.editing=void 0}>
        <form class="stack" @submit=${this.saveEdit}>
          <label class="field">
            <span class="field__label">${H("shopping.name")}</span>
            <input class="input" .value=${this.editName} maxlength="80" @input=${r=>this.editName=r.target.value} />
          </label>
          <label class="field">
            <span class="field__label">${H("shopping.quantity")}</span>
            <input
              class="input"
              .value=${this.editQuantity}
              maxlength="30"
              placeholder=${H("shopping.quantity_example")}
              @input=${r=>this.editQuantity=r.target.value}
            />
          </label>
          <fieldset class="field">
            <legend class="field__label">${H("shopping.category")}</legend>
            <div class="category-grid">
              ${N.map(r=>o`
                  <label class="category-option">
                    <input type="radio" name="category" .checked=${this.editCategory===r.id} @change=${()=>this.editCategory=r.id} />
                    <span><span aria-hidden="true">${r.emoji}</span>${H(`category.${r.id}`)}</span>
                  </label>
                `)}
            </div>
          </fieldset>
          <button class="btn btn--primary" ?disabled=${!this.editName.trim()}>${H("shopping.save")}</button>
          <div class="btn-row btn-row--center">
            <button
              type="button"
              class="btn btn--danger btn--small"
              @click=${()=>{this.store.removeItem(V.id).catch(()=>{}),this.closeSheet()}}
            >
              ${x(I)} ${H("shopping.delete")}
            </button>
            ${L?o`<button
                  type="button"
                  class="btn btn--quiet btn--small"
                  @click=${()=>{this.store.forgetSuggestion(V.name.toLowerCase()).catch(()=>{}),this.closeSheet()}}
                >
                  ${x(W1)} ${H("shopping.forget")}
                </button>`:a}
          </div>
        </form>
      </fp-sheet>
    `}render(){let H=this.t,V=this.store,L=this.open,r=this.trolley,e=this.groups(L),i=G1(this.input).name.toLowerCase(),t=this.chips(L,i);return o`
      <div class="stack stack--wide">
        <header class="page-head">
          <div>
            <h1>${H("shopping.title")}</h1>
            ${L.length?o`<p class="page-head__info">${H("shopping.open_count",{n:L.length})}</p>`:a}
          </div>
          ${L.length?o`<button
                type="button"
                class="icon-btn"
                @click=${()=>this.share(e)}
                aria-label=${this.copied?H("shopping.copied"):H("shopping.share")}
              >
                ${x(this.copied?d1:_1)}
              </button>`:a}
        </header>

        <div class="stack">
          <form class="shopping-input" @submit=${this.submit}>
            <input
              class="input"
              .value=${this.input}
              placeholder=${H("shopping.input")}
              aria-label=${H("shopping.input")}
              aria-describedby="shopping-help"
              enterkeyhint="done"
              autocomplete="off"
              maxlength="100"
              @input=${d=>this.input=d.target.value}
            />
            <button class="icon-btn icon-btn--primary" ?disabled=${!this.input.trim()} aria-label=${H("shopping.add")}>
              ${x(C1)}
            </button>
          </form>
          <p id="shopping-help" class="help-text">${H("shopping.input_help")}</p>

          ${t.length?o`<div class="chips" role="group" aria-label=${H(i?"shopping.matching":"shopping.frequent")}>
                ${s1(t,d=>d.key,d=>o`<button type="button" class="chip" @click=${()=>this.pickChip(d)}>
                    <span aria-hidden="true">${u1(d.category)}</span>${d.name}
                  </button>`)}
              </div>`:a}
        </div>

        ${V.error?o`<div class="notice notice--error" role="alert">
              <p>${H("shopping.error")}</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${H("common.ok")}</button>
            </div>`:a}

        ${L.length===0?o`<div class="placeholder placeholder--compact">
              <span class="placeholder__icon tile--shopping" aria-hidden="true">🛒</span>
              <h2>${H("shopping.empty_title")}</h2>
              <p>${H("shopping.empty_text")}</p>
              <p class="help-text">${H("shopping.assist_hint")}</p>
            </div>`:a}

        ${e.map(([d,l])=>o`
            <section class="group">
              <h2 class="group__title"><span aria-hidden="true">${u1(d)}</span>${H(`category.${d}`)}</h2>
              <ul class="item-list">
                ${s1(l,A=>A.id,A=>this.row(A,V.member(A.added_by)))}
              </ul>
            </section>
          `)}

        ${r.length?o`<section class="group group--trolley">
              <h2 class="group__title"><span aria-hidden="true">🛒</span>${H("shopping.in_trolley")} (${r.length})</h2>
              <ul class="item-list">
                ${s1(r,d=>d.id,d=>this.row(d,V.member(d.checked_by)))}
              </ul>
              <button type="button" class="btn btn--small" @click=${()=>V.clearChecked().catch(()=>{})}>
                ${x(I)} ${H("shopping.clear_checked")}
              </button>
            </section>`:a}
      </div>
      ${this.editSheet()}
    `}};h.styles=[B,u`
      :host { display: block; }
    `],p([v()],h.prototype,"input",2),p([v()],h.prototype,"editing",2),p([v()],h.prototype,"copied",2),p([v()],h.prototype,"editName",2),p([v()],h.prototype,"editQuantity",2),p([v()],h.prototype,"editCategory",2);U("fp-avatar",y);U("fp-sheet",w);U("fp-shopping-view",h);U("fp-family-view",O);U("family-planner-panel",c);x2("FAMILIENPLANER");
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
