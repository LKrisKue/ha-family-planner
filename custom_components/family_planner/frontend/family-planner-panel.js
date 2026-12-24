/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var Y5=Object.defineProperty;var J5=Object.getOwnPropertyDescriptor;var A=(e,H,C,V)=>{for(var L=V>1?void 0:V?J5(H,C):H,r=e.length-1,M;r>=0;r--)(M=e[r])&&(L=(V?M(H,C,L):M(L))||L);return V&&L&&Y5(H,C,L),L};var I1=globalThis,N1=I1.ShadowRoot&&(I1.ShadyCSS===void 0||I1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,p2=Symbol(),Y2=new WeakMap,f1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==p2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(N1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=Y2.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&Y2.set(C,H))}return H}toString(){return this.cssText}},J2=e=>new f1(typeof e=="string"?e:e+"",void 0,p2),Z=(e,...H)=>{let C=e.length===1?e[0]:H.reduce((V,L,r)=>V+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+e[r+1],e[0]);return new f1(C,e,p2)},C5=(e,H)=>{if(N1)e.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=I1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,e.appendChild(V)}},l2=N1?e=>e:e=>e instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return J2(C)})(e):e;var{is:C3,defineProperty:H3,getOwnPropertyDescriptor:V3,getOwnPropertyNames:L3,getOwnPropertySymbols:e3,getPrototypeOf:r3}=Object,W1=globalThis,H5=W1.trustedTypes,M3=H5?H5.emptyScript:"",t3=W1.reactiveElementPolyfillSupport,O1=(e,H)=>e,b1={toAttribute(e,H){switch(H){case Boolean:e=e?M3:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,H){let C=e;switch(H){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},z1=(e,H)=>!C3(e,H),V5={attribute:!0,type:String,converter:b1,reflect:!1,useDefault:!1,hasChanged:z1};Symbol.metadata??=Symbol("metadata"),W1.litPropertyMetadata??=new WeakMap;var Q=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=V5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&H3(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:r}=V3(this.prototype,H)??{get(){return this[C]},set(M){this[C]=M}};return{get:L,set(M){let i=L?.call(this);r?.call(this,M),this.requestUpdate(H,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??V5}static _$Ei(){if(this.hasOwnProperty(O1("elementProperties")))return;let H=r3(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(O1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O1("properties"))){let C=this.properties,V=[...L3(C),...e3(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(l2(L))}else H!==void 0&&C.push(l2(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return C5(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:b1).toAttribute(C,V.type);this._$Em=H,r==null?this.removeAttribute(L):this.setAttribute(L,r),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let r=V.getPropertyOptions(L),M=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:b1;this._$Em=L;let i=M.fromAttribute(C,r.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(H,C,V,L=!1,r){if(H!==void 0){let M=this.constructor;if(L===!1&&(r=this[H]),V??=M.getPropertyOptions(H),!((V.hasChanged??z1)(r,C)||V.useDefault&&V.reflect&&r===this._$Ej?.get(H)&&!this.hasAttribute(M._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:r},M){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,M??C??this[H]),r!==!0||M!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,r]of this._$Ep)this[L]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,r]of V){let{wrapped:M}=r,i=this[L];M!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,r,i)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};Q.elementStyles=[],Q.shadowRootOptions={mode:"open"},Q[O1("elementProperties")]=new Map,Q[O1("finalized")]=new Map,t3?.({ReactiveElement:Q}),(W1.reactiveElementVersions??=[]).push("2.1.2");var s2=globalThis,L5=e=>e,U1=s2.trustedTypes,e5=U1?U1.createPolicy("lit-html",{createHTML:e=>e}):void 0,v2="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,x2="?"+q,i3=`<${x2}>`,M1=document,k1=()=>M1.createComment(""),w1=e=>e===null||typeof e!="object"&&typeof e!="function",c2=Array.isArray,o5=e=>c2(e)||typeof e?.[Symbol.iterator]=="function",m2=`[ 	
\f\r]`,y1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,r5=/-->/g,M5=/>/g,e1=RegExp(`>|${m2}(?:([^\\s"'>=/]+)(${m2}*=${m2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),t5=/'/g,i5=/"/g,A5=/^(?:script|style|textarea|title)$/i,u2=e=>(H,...C)=>({_$litType$:e,strings:H,values:C}),t=u2(1),n5=u2(2),N3=u2(3),K=Symbol.for("lit-noChange"),a=Symbol.for("lit-nothing"),a5=new WeakMap,r1=M1.createTreeWalker(M1,129);function d5(e,H){if(!c2(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return e5!==void 0?e5.createHTML(H):H}var p5=(e,H)=>{let C=e.length-1,V=[],L,r=H===2?"<svg>":H===3?"<math>":"",M=y1;for(let i=0;i<C;i++){let o=e[i],d,n,p=-1,m=0;for(;m<o.length&&(M.lastIndex=m,n=M.exec(o),n!==null);)m=M.lastIndex,M===y1?n[1]==="!--"?M=r5:n[1]!==void 0?M=M5:n[2]!==void 0?(A5.test(n[2])&&(L=RegExp("</"+n[2],"g")),M=e1):n[3]!==void 0&&(M=e1):M===e1?n[0]===">"?(M=L??y1,p=-1):n[1]===void 0?p=-2:(p=M.lastIndex-n[2].length,d=n[1],M=n[3]===void 0?e1:n[3]==='"'?i5:t5):M===i5||M===t5?M=e1:M===r5||M===M5?M=y1:(M=e1,L=void 0);let x=M===e1&&e[i+1].startsWith("/>")?" ":"";r+=M===y1?o+i3:p>=0?(V.push(d),o.slice(0,p)+v2+o.slice(p)+q+x):o+q+(p===-2?i:x)}return[d5(e,r+(e[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},B1=class e{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let r=0,M=0,i=H.length-1,o=this.parts,[d,n]=p5(H,C);if(this.el=e.createElement(d,V),r1.currentNode=this.el.content,C===2||C===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(L=r1.nextNode())!==null&&o.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let p of L.getAttributeNames())if(p.endsWith(v2)){let m=n[M++],x=L.getAttribute(p).split(q),h=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:h[2],strings:x,ctor:h[1]==="."?Q1:h[1]==="?"?q1:h[1]==="@"?K1:i1}),L.removeAttribute(p)}else p.startsWith(q)&&(o.push({type:6,index:r}),L.removeAttribute(p));if(A5.test(L.tagName)){let p=L.textContent.split(q),m=p.length-1;if(m>0){L.textContent=U1?U1.emptyScript:"";for(let x=0;x<m;x++)L.append(p[x],k1()),r1.nextNode(),o.push({type:2,index:++r});L.append(p[m],k1())}}}else if(L.nodeType===8)if(L.data===x2)o.push({type:2,index:r});else{let p=-1;for(;(p=L.data.indexOf(q,p+1))!==-1;)o.push({type:7,index:r}),p+=q.length-1}r++}}static createElement(H,C){let V=M1.createElement("template");return V.innerHTML=H,V}};function t1(e,H,C=e,V){if(H===K)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,r=w1(H)?void 0:H._$litDirective$;return L?.constructor!==r&&(L?._$AO?.(!1),r===void 0?L=void 0:(L=new r(e),L._$AT(e,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=t1(e,L._$AS(e,H.values),L,V)),H}var G1=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??M1).importNode(C,!0);r1.currentNode=L;let r=r1.nextNode(),M=0,i=0,o=V[0];for(;o!==void 0;){if(M===o.index){let d;o.type===2?d=new s1(r,r.nextSibling,this,H):o.type===1?d=new o.ctor(r,o.name,o.strings,this,H):o.type===6&&(d=new j1(r,this,H)),this._$AV.push(d),o=V[++i]}M!==o?.index&&(r=r1.nextNode(),M++)}return r1.currentNode=M1,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},s1=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=a,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=t1(this,H,C),w1(H)?H===a||H==null||H===""?(this._$AH!==a&&this._$AR(),this._$AH=a):H!==this._$AH&&H!==K&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):o5(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==a&&w1(this._$AH)?this._$AA.nextSibling.data=H:this.T(M1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=B1.createElement(d5(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let r=new G1(L,this),M=r.u(this.options);r.p(C),this.T(M),this._$AH=r}}_$AC(H){let C=a5.get(H.strings);return C===void 0&&a5.set(H.strings,C=new B1(H)),C}k(H){c2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let r of H)L===C.length?C.push(V=new e(this.O(k1()),this.O(k1()),this,this.options)):V=C[L],V._$AI(r),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=L5(H).nextSibling;L5(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},i1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,r){this.type=1,this._$AH=a,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=a}_$AI(H,C=this,V,L){let r=this.strings,M=!1;if(r===void 0)H=t1(this,H,C,0),M=!w1(H)||H!==this._$AH&&H!==K,M&&(this._$AH=H);else{let i=H,o,d;for(H=r[0],o=0;o<r.length-1;o++)d=t1(this,i[V+o],C,o),d===K&&(d=this._$AH[o]),M||=!w1(d)||d!==this._$AH[o],d===a?H=a:H!==a&&(H+=(d??"")+r[o+1]),this._$AH[o]=d}M&&!L&&this.j(H)}j(H){H===a?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},Q1=class extends i1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===a?void 0:H}},q1=class extends i1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==a)}},K1=class extends i1{constructor(H,C,V,L,r){super(H,C,V,L,r),this.type=5}_$AI(H,C=this){if((H=t1(this,H,C,0)??a)===K)return;let V=this._$AH,L=H===a&&V!==a||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,r=H!==a&&(V===a||L);L&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},j1=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){t1(this,H)}},l5={M:v2,P:q,A:x2,C:1,L:p5,R:G1,D:o5,V:t1,I:s1,H:i1,N:q1,U:K1,B:Q1,F:j1},a3=s2.litHtmlPolyfillSupport;a3?.(B1,s1),(s2.litHtmlVersions??=[]).push("3.3.3");var m5=(e,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let r=C?.renderBefore??null;V._$litPart$=L=new s1(H.insertBefore(k1(),r),r,void 0,C??{})}return L._$AI(e),L};var Z2=globalThis,T=class extends Q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=m5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};T._$litElement$=!0,T.finalized=!0,Z2.litElementHydrateSupport?.({LitElement:T});var o3=Z2.litElementPolyfillSupport;o3?.({LitElement:T});(Z2.litElementVersions??=[]).push("4.2.2");var A3={attribute:!0,type:String,converter:b1,reflect:!1,hasChanged:z1},n3=(e=A3,H,C)=>{let{kind:V,metadata:L}=C,r=globalThis.litPropertyMetadata.get(L);if(r===void 0&&globalThis.litPropertyMetadata.set(L,r=new Map),V==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(C.name,e),V==="accessor"){let{name:M}=C;return{set(i){let o=H.get.call(this);H.set.call(this,i),this.requestUpdate(M,o,e,!0,i)},init(i){return i!==void 0&&this.C(M,void 0,e,i),i}}}if(V==="setter"){let{name:M}=C;return function(i){let o=this[M];H.call(this,i),this.requestUpdate(M,o,e,!0,i)}}throw Error("Unsupported decorator location: "+V)};function S(e){return(H,C)=>typeof C=="object"?n3(e,H,C):((V,L,r)=>{let M=L.hasOwnProperty(r);return L.constructor.createProperty(r,V),M?Object.getOwnPropertyDescriptor(L,r):void 0})(e,H,C)}function l(e){return S({...e,state:!0,attribute:!1})}var a1=(e,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(e,H,C),C);function s5(e,H){return(C,V,L)=>{let r=M=>M.renderRoot?.querySelector(e)??null;if(H){let{get:M,set:i}=typeof V=="object"?C:L??(()=>{let o=Symbol();return{get(){return this[o]},set(d){this[o]=d}}})();return a1(C,V,{get(){let o=M.call(this);return o===void 0&&(o=r(this),(o!==null||this.hasUpdated)&&i.call(this,o)),o}})}return a1(C,V,{get(){return r(this)}})}}var X1=[{id:"sun",hex:"#EFCB78"},{id:"tangerine",hex:"#EDA779"},{id:"raspberry",hex:"#E9A0B4"},{id:"lilac",hex:"#BCAEE3"},{id:"sky",hex:"#97C3E6"},{id:"mint",hex:"#8DCDBE"},{id:"kiwi",hex:"#B4D38F"},{id:"sand",hex:"#DCC6A6"}],o1=e=>(X1.find(H=>H.id===e)??X1[0]).hex,v5=["🦊","🐻","🐼","🐸","🦁","🐰","🐧","🦉","🐯","🐨","🦄","🐢","🐙","🦖","🐝","🐳"],x5=["today","calendar","meals","shopping","chores"],S2={today:"heute",calendar:"kalender",meals:"essen",shopping:"einkauf",chores:"aufgaben",family:"familie"};var Y=class extends T{constructor(){super(...arguments);this.size="m";this.active=!1}render(){return this.member?(this.style.setProperty("--member",o1(this.member.color)),t`<span aria-hidden="true">${this.member.avatar}</span>`):a}};Y.styles=Z`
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
  `,A([S({attribute:!1})],Y.prototype,"member",2),A([S({reflect:!0})],Y.prototype,"size",2),A([S({type:Boolean,reflect:!0})],Y.prototype,"active",2);var b=Z`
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
`;var h2="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z";var g2="M16 9C22 9 22 13 22 13V15H16V13C16 13 16 11.31 14.85 9.8C14.68 9.57 14.47 9.35 14.25 9.14C14.77 9.06 15.34 9 16 9M2 13C2 13 2 9 8 9S14 13 14 13V15H2V13M9 17V19H15V17L18 20L15 23V21H9V23L6 20L9 17M8 1C6.34 1 5 2.34 5 4S6.34 7 8 7 11 5.66 11 4 9.66 1 8 1M16 1C14.34 1 13 2.34 13 4S14.34 7 16 7 19 5.66 19 4 17.66 1 16 1Z";var f2="M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z";var Y1="M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M16.53,11.06L15.47,10L10.59,14.88L8.47,12.76L7.41,13.82L10.59,17L16.53,11.06Z";var _1="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var z="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z";var J="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var P1="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var j="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var O2="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var b2="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z";var U="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var y2="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z";var k2="M12.1,18.55L12,18.65L11.89,18.55C7.14,14.24 4,11.39 4,8.5C4,6.5 5.5,5 7.5,5C9.04,5 10.54,6 11.07,7.36H12.93C13.46,6 14.96,5 16.5,5C18.5,5 20,6.5 20,8.5C20,11.39 16.86,14.24 12.1,18.55M16.5,3C14.76,3 13.09,3.81 12,5.08C10.91,3.81 9.24,3 7.5,3C4.42,3 2,5.41 2,8.5C2,12.27 5.4,15.36 10.55,20.03L12,21.35L13.45,20.03C18.6,15.36 22,12.27 22,8.5C22,5.41 19.58,3 16.5,3Z";var w2="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var B2="M3.9,12C3.9,10.29 5.29,8.9 7,8.9H11V7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12M8,13H16V11H8V13M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.71 18.71,15.1 17,15.1H13V17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7Z";var J1="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z";var _2="M19,13H5V11H19V13Z";var P2="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z";var v1="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var B="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var T2="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z";var T1="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var $2="M21.41,11.58L12.41,2.58C12.04,2.21 11.53,2 11,2H4A2,2 0 0,0 2,4V11C2,11.53 2.21,12.04 2.59,12.41L3,12.81C3.9,12.27 4.94,12 6,12A6,6 0 0,1 12,18C12,19.06 11.72,20.09 11.18,21L11.58,21.4C11.95,21.78 12.47,22 13,22C13.53,22 14.04,21.79 14.41,21.41L21.41,14.41C21.79,14.04 22,13.53 22,13C22,12.47 21.79,11.96 21.41,11.58M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M8.12,21.54L6,19.41L3.88,21.54L2.46,20.12L4.59,18L2.46,15.88L3.87,14.47L6,16.59L8.12,14.47L9.53,15.88L7.41,18L9.53,20.12L8.12,21.54Z";var $1="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var s=e=>n5`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${e}></path></svg>`;var C1=class extends T{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return t`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${s(O2)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};C1.styles=[b,Z`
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
    `],A([S()],C1.prototype,"heading",2),A([S({attribute:"close-label"})],C1.prototype,"closeLabel",2),A([s5("dialog")],C1.prototype,"dialog",2);var _=(e,H)=>{customElements.get(e)||customElements.define(e,H)},c5=e=>console.info(`%c ${e} %c 0.4.0 `,"background:#2A6B60;color:#fff","background:#333;color:#fff");var D=Z`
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
`;var y=class extends T{connectedCallback(){super.connectedCallback(),this.store.attach(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}};A([S({attribute:!1})],y.prototype,"store",2),A([S({attribute:!1})],y.prototype,"t",2);var d3=["feiertag","holiday","ferien"],A1=class extends y{constructor(){super(...arguments);this.rows=[];this.busy=!1}connectedCallback(){super.connectedCallback();let C=this.store,V=new Map((C.data?.family.calendars??[]).map(i=>[i.entity_id,i])),L=C.data?.own_calendar,r=C.hass?.states??{},M=i=>i.toLowerCase();this.rows=Object.values(r).filter(i=>i.entity_id.startsWith("calendar.")&&i.entity_id!==L).map(i=>{let o=String(i.attributes.friendly_name??i.entity_id),d=V.get(i.entity_id),n=M(o).split(/[\s_.@-]+/).filter(Boolean).pop()??"",p=C.members.find(x=>M(x.name)===n),m=d3.some(x=>M(o).includes(x));return{entity_id:i.entity_id,name:o,shown:!!d,member_id:d?d.member_id:m?null:p?.id??null,holidays:d?d.holidays:m}}).sort((i,o)=>Number(o.shown)-Number(i.shown)||i.name.localeCompare(o.name))}update_(C,V){this.rows=this.rows.map(L=>L.entity_id===C?{...L,...V}:L)}async save(C){C.preventDefault(),this.busy=!0;try{await this.store.saveCalendars(this.rows.filter(V=>V.shown).map(V=>({entity_id:V.entity_id,member_id:V.member_id,holidays:V.holidays}))),this.renderRoot.querySelector("fp-sheet")?.close()}catch{}finally{this.busy=!1}}render(){let C=this.t;return t`<fp-sheet .heading=${C("calendar.calendars")} .closeLabel=${C("common.close")}>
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
                        ${V.holidays?a:t`<select
                              class="input"
                              aria-label=${`${C("calendar.calendar_person")}: ${V.name}`}
                              @change=${L=>this.update_(V.entity_id,{member_id:L.target.value||null})}
                            >
                              <option value="" ?selected=${!V.member_id}>${C("calendar.calendar_family")}</option>
                              ${this.store.members.map(L=>t`<option value=${L.id} ?selected=${V.member_id===L.id}>${L.name}</option>`)}
                            </select>`}
                      </div>`:a}
                </div>`)}
            </div>`}
        ${this.store.error?t`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:a}
        <button class="btn btn--primary" ?disabled=${this.busy}>${C("calendar.save_calendars")}</button>
      </form>
    </fp-sheet>`}};A1.styles=[b,D,Z`:host { display: contents; }`],A([l()],A1.prototype,"rows",2),A([l()],A1.prototype,"busy",2);var u5={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},C2=e=>(...H)=>({_$litDirective$:e,values:H}),x1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var{I:p3}=l5,Z5=e=>e;var S5=()=>document.createComment(""),c1=(e,H,C)=>{let V=e._$AA.parentNode,L=H===void 0?e._$AB:H._$AA;if(C===void 0){let r=V.insertBefore(S5(),L),M=V.insertBefore(S5(),L);C=new p3(r,M,e,e.options)}else{let r=C._$AB.nextSibling,M=C._$AM,i=M!==e;if(i){let o;C._$AQ?.(e),C._$AM=e,C._$AP!==void 0&&(o=e._$AU)!==M._$AU&&C._$AP(o)}if(r!==L||i){let o=C._$AA;for(;o!==r;){let d=Z5(o).nextSibling;Z5(V).insertBefore(o,L),o=d}}}return C},H1=(e,H,C=e)=>(e._$AI(H,C),e),l3={},H2=(e,H=l3)=>e._$AH=H,h5=e=>e._$AH,V2=e=>{e._$AR(),e._$AA.remove()};var g5=(e,H,C)=>{let V=new Map;for(let L=H;L<=C;L++)V.set(e[L],L);return V},V1=C2(class extends x1{constructor(e){if(super(e),e.type!==u5.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,H,C){let V;C===void 0?C=H:H!==void 0&&(V=H);let L=[],r=[],M=0;for(let i of e)L[M]=V?V(i,M):M,r[M]=C(i,M),M++;return{values:r,keys:L}}render(e,H,C){return this.dt(e,H,C).values}update(e,[H,C,V]){let L=h5(e),{values:r,keys:M}=this.dt(H,C,V);if(!Array.isArray(L))return this.ut=M,r;let i=this.ut??=[],o=[],d,n,p=0,m=L.length-1,x=0,h=r.length-1;for(;p<=m&&x<=h;)if(L[p]===null)p++;else if(L[m]===null)m--;else if(i[p]===M[x])o[x]=H1(L[p],r[x]),p++,x++;else if(i[m]===M[h])o[h]=H1(L[m],r[h]),m--,h--;else if(i[p]===M[h])o[h]=H1(L[p],r[h]),c1(e,o[h+1],L[p]),p++,h--;else if(i[m]===M[x])o[x]=H1(L[m],r[x]),c1(e,L[p],L[m]),m--,x++;else if(d===void 0&&(d=g5(M,x,h),n=g5(i,p,m)),d.has(i[p]))if(d.has(i[m])){let u=n.get(M[x]),v=u!==void 0?L[u]:null;if(v===null){let f=c1(e,L[p]);H1(f,r[x]),o[x]=f}else o[x]=H1(v,r[x]),c1(e,L[p],v),L[u]=null;x++}else V2(L[m]),m--;else V2(L[p]),p++;for(;x<=h;){let u=c1(e,o[h+1]);H1(u,r[x]),o[x++]=u}for(;p<=m;){let u=L[p++];u!==null&&V2(u)}return this.ut=M,H2(e,o),K}});function c(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function $(e){let[H,C,V]=e.split("-").map(Number);return new Date(H,C-1,V)}function g(e,H){let C=new Date(e);return C.setDate(C.getDate()+H),C}function R(e){let H=new Date(e);return H.setHours(0,0,0,0),H}function X(e){return R(g(e,-((e.getDay()+6)%7)))}var L2=e=>new Date(e.getFullYear(),e.getMonth(),1);function F1(e){let H=-e.getTimezoneOffset(),C=H>=0?"+":"-",V=String(Math.floor(Math.abs(H)/60)).padStart(2,"0"),L=String(Math.abs(H)%60).padStart(2,"0"),r=`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}:00`;return`${c(e)}T${r}${C}${V}:${L}`}var F2=e=>`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`;function e2(e,H){let[C,V]=(H||"00:00").split(":").map(Number),L=$(e);return L.setHours(C,V,0,0),L}var m3=864e5;function f5(e){let H=typeof e=="string"?e.length===10?{date:e}:{dateTime:e}:e;return H.date?{date:$(H.date),allDay:!0}:{date:new Date(H.dateTime??""),allDay:!1}}function O5(e,H,C){let V=f5(H.start),L=f5(H.end);return{key:`${e}|${H.uid??H.summary}|${H.recurrence_id??""}|${V.date.getTime()}`,entityId:e,own:C.own,holiday:C.holiday,uid:H.uid??null,recurrenceId:H.recurrence_id??null,rrule:H.rrule??null,title:H.summary,location:H.location||null,description:H.description||null,allDay:V.allDay,start:V.date,end:L.date,memberIds:C.memberIds}}var u1=e=>[...e].sort((H,C)=>Number(C.holiday)-Number(H.holiday)||Number(C.allDay)-Number(H.allDay)||H.start.getTime()-C.start.getTime()||H.title.localeCompare(C.title));function Z1(e,H){let C=R(H),V=g(C,1);return e.start.getTime()===e.end.getTime()?e.start>=C&&e.start<V:e.start<V&&e.end>C}function r2(e,H,C){return Array.from({length:C},(V,L)=>{let r=g(R(H),L);return{date:c(r),day:r,items:u1(e.filter(M=>Z1(M,r)))}})}function R1(e,H,C,V){if(e.allDay)return C("calendar.all_day");let L=new Intl.DateTimeFormat(V,{hour:"2-digit",minute:"2-digit"}),r=e.end.getTime()===R(e.end).getTime();return c(e.start)===c(e.end)||r&&e.end.getTime()-e.start.getTime()<=m3?e.end>e.start?`${L.format(e.start)} – ${L.format(e.end)}`:L.format(e.start):c(e.start)===c(H)?C("calendar.from",{time:L.format(e.start)}):c(e.end)===c(H)?C("calendar.until",{time:L.format(e.end)}):C("calendar.all_day")}var M2=(e,H)=>!e.allDay&&e.start<=H&&e.end>H,b5=["none","daily","weekly","monthly","yearly"];var S1="all",y5=30,R2=3,k5="family_planner.calendar_view",s3=()=>{try{let e=localStorage.getItem(k5);return e==="week"||e==="month"?e:"list"}catch{return"list"}},w=class extends y{constructor(){super(...arguments);this.wide=!1;this.view=s3();this.filter=S1;this.listDays=y5;this.weekStart=X(new Date);this.month=L2(new Date);this.selected=c(new Date);this.choosing=!1;this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}get range(){let C=R(new Date);if(this.view==="list")return[C,g(C,this.listDays)];if(this.view==="week")return[this.weekStart,g(this.weekStart,7)];let V=X(this.month);return[V,g(V,42)]}willUpdate(C){super.willUpdate(C);let[V,L]=this.range;this.store.loadCalendar(V,L)}setView(C){this.view=C;try{localStorage.setItem(k5,C)}catch{}}visible(C){return this.filter===S1||C.memberIds.length===0||C.memberIds.includes(this.filter)}get occurrences(){let C=this.store.calendar;return C?C.items.filter(V=>this.visible(V)):[]}dayTitle(C){let V=this.t,L=new Intl.DateTimeFormat(this.store.hass?.language??"de",{weekday:"long",day:"numeric",month:"long"}).format(C),r=R(new Date);return c(C)===c(r)?`${V("calendar.today")}, ${L}`:c(C)===c(g(r,1))?`${V("calendar.tomorrow")}, ${L}`:L}get language(){return this.store.hass?.language??"de"}row(C,V,L=!1){let r=this.t,M=C.memberIds.map(p=>this.store.member(p)).filter(p=>p!==void 0),i=C.holiday?void 0:M[0]?o1(M[0].color):void 0,o=M2(C,this.now)&&c(V)===c(this.now),d=this.store.calendarSources().find(p=>p.entityId===C.entityId),n=["event",C.own?"":"event--feed",C.holiday?"event--holiday":"",o?"event--now":"",L?"event--compact":""].filter(Boolean).join(" ");return t`<li>
      <button
        type="button"
        class=${n}
        style=${i?`--event-color:${i}`:""}
        @click=${()=>C.own?this.editing={occurrence:C}:this.showing=C}
      >
        <span class="event__time">${o?t`<span class="event__now">${r("calendar.now")}</span>`:R1(C,V,r,this.language)}</span>
        <span class="event__main">
          <span class="event__title">${C.title}</span>
          ${!L&&C.location?t`<span class="event__meta">${s(J1)} ${C.location}</span>`:a}
          ${!L&&!C.own&&d&&!d.memberId&&!C.holiday?t`<span class="event__calendar">${d.name}</span>`:a}
        </span>
        ${!L&&M.length?t`<span class="event__people">${M.slice(0,3).map(p=>t`<fp-avatar .member=${p} size="xs"></fp-avatar>`)}</span>`:a}
      </button>
    </li>`}dayList(C,V,L=!1){return V.length?t`<ul class="event-list">${V1(V,r=>r.key,r=>this.row(r,C,L))}</ul>`:t`<p class="help-text">${this.t("calendar.empty_day")}</p>`}nav(C,V,L,r,M){let i=this.t;return t`<div class="week-nav">
      <button type="button" class="icon-btn" aria-label=${i("calendar.prev")} @click=${V}>${s(P1)}</button>
      <div class="week-nav__label">
        <strong>${C}</strong>
        ${r?a:t`<button type="button" class="link-btn" @click=${M}>${i("calendar.back_today")}</button>`}
      </div>
      <button type="button" class="icon-btn" aria-label=${i("calendar.next")} @click=${L}>${s(j)}</button>
    </div>`}listView(C){let V=this.t,L=R(new Date),r=c(L),M=r2(C,L,this.listDays).filter(i=>i.date===r||i.items.length>0);return t`<div class="stack stack--wide">
      ${M.map(i=>t`<section class="group"><h2 class="group__title">${this.dayTitle(i.day)}</h2>${this.dayList(i.day,i.items)}</section>`)}
      ${M.length===1&&M[0].items.length===0&&!this.store.calendar?.loading?t`<p class="help-text">${V("calendar.empty_list")}</p>`:a}
      <button type="button" class="btn btn--quiet" @click=${()=>this.listDays+=y5}>${V("calendar.more")}</button>
    </div>`}weekView(C,V){let L=this.t,r=c(new Date),M=L("calendar.week_of",{date:new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(this.weekStart)});return t`<div class="stack">
      ${this.nav(M,()=>this.weekStart=g(this.weekStart,-7),()=>this.weekStart=g(this.weekStart,7),c(this.weekStart)===c(X(new Date)),()=>this.weekStart=X(new Date))}
      <div class=${V?"week-columns":"stack stack--wide"}>
        ${r2(C,this.weekStart,7).map(i=>t`<section class="week-col ${i.date===r?"week-col--today":""}">
            <header class="week-col__head">
              <h2 class="group__title">
                ${V?new Intl.DateTimeFormat(this.language,{weekday:"short",day:"numeric"}).format(i.day):this.dayTitle(i.day)}
              </h2>
              ${V?t`<button type="button" class="icon-btn icon-btn--small" aria-label=${L("calendar.new")} @click=${()=>this.editing={date:i.date}}>
                    ${s(B)}
                  </button>`:a}
            </header>
            ${this.dayList(i.day,i.items,V)}
          </section>`)}
      </div>
    </div>`}monthView(C){let V=this.t,L=this.month,r=c(new Date),M=X(L),i=Array.from({length:42},(p,m)=>g(M,m)),o=i.slice(0,7).map(p=>new Intl.DateTimeFormat(this.language,{weekday:"short"}).format(p)),d=p=>{let m=this.store.member(p.memberIds[0]);return m&&!p.holiday?`--event-color:${o1(m.color)}`:""},n=$(this.selected);return t`<div class="stack">
      ${this.nav(new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(L),()=>this.month=new Date(L.getFullYear(),L.getMonth()-1,1),()=>this.month=new Date(L.getFullYear(),L.getMonth()+1,1),c(L)===c(L2(new Date)),()=>{this.month=L2(new Date),this.selected=r})}
      <div class="month" role="grid" aria-label=${new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(L)}>
        ${o.map(p=>t`<div class="month__weekday" role="columnheader">${p}</div>`)}
        ${i.map(p=>{let m=c(p),x=u1(C.filter(v=>Z1(v,p))),h=["month__day",x.some(v=>v.holiday)?"month__day--holiday":"",p.getMonth()!==L.getMonth()?"month__day--outside":"",m===r?"month__day--today":"",m===this.selected?"month__day--selected":""].filter(Boolean).join(" "),u=`${new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(p)}: ${x.length?x.map(v=>v.title).join(", "):V("calendar.empty_day")}`;return t`<button type="button" role="gridcell" class=${h} aria-pressed=${m===this.selected?"true":"false"} aria-label=${u} @click=${()=>this.selected=m}>
            <span class="month__number">${p.getDate()}</span>
            <span class="month__bars" aria-hidden="true">
              ${x.slice(0,R2).map(v=>t`<span class="month__bar ${v.holiday?"month__bar--holiday":""}" style=${d(v)}>${v.title}</span>`)}
              ${x.length>R2?t`<span class="month__more">+${x.length-R2}</span>`:a}
            </span>
          </button>`})}
      </div>
      <section class="group">
        <h2 class="group__title">${this.dayTitle(n)}</h2>
        ${this.dayList(n,r2(C,n,1)[0].items)}
      </section>
    </div>`}detailSheet(){let C=this.showing;if(!C)return a;let V=this.t,L=this.store.calendarSources().find(i=>i.entityId===C.entityId),r=R(C.start),M=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format(C.start);return t`<fp-sheet .heading=${C.title} .closeLabel=${V("common.close")} @closed=${()=>this.showing=void 0}>
      <div class="detail">
        <p class="detail__line">${s(Y1)}<span>${M}, ${R1(C,r,V,this.language)}</span></p>
        ${C.location?t`<p class="detail__line">${s(J1)}<span class="detail__text">${C.location}</span></p>`:a}
        ${C.description?t`<p class="detail__text">${C.description}</p>`:a}
        <p class="help-text">${V("calendar.read_only",{name:L?.name??C.entityId})}</p>
      </div>
    </fp-sheet>`}render(){let C=this.t,V=this.store,L=this.occurrences,r=this.wide,M=V.calendar,i=V.data?.family.calendars.length??0,o=(M?.failed??[]).map(d=>V.calendarSources().find(n=>n.entityId===d)?.name??d);return t`
      <div class="stack stack--wide">
        <header class="page-head">
          <h1>${C("calendar.title")}</h1>
          <div class="head-actions">
            ${V.canManage?t`<button type="button" class="icon-btn" aria-label=${C("calendar.calendars")} @click=${()=>this.choosing=!0}>
                  ${s(Y1)}
                </button>`:a}
            <button type="button" class="icon-btn icon-btn--primary" aria-label=${C("calendar.new")} @click=${()=>this.editing={date:this.view==="month"?this.selected:void 0}}>
              ${s(B)}
            </button>
          </div>
        </header>

        ${i===0&&V.canManage?t`<div class="notice hint">
              <p>${C("calendar.setup_hint")}</p>
              <button type="button" class="btn btn--small" @click=${()=>this.choosing=!0}>${C("calendar.setup")}</button>
            </div>`:a}

        <div class="family-row family-row--compact" role="group" aria-label=${C("calendar.field.who")}>
          <button type="button" class="family-row__btn" aria-pressed=${this.filter===S1?"true":"false"} @click=${()=>this.filter=S1}>
            <span class="everyone-icon everyone-icon--small ${this.filter===S1?"everyone-icon--active":""}" aria-hidden="true">${s(h2)}</span>
            <span>${C("calendar.filter_all")}</span>
          </button>
          ${V.members.map(d=>t`<button type="button" class="family-row__btn" aria-pressed=${this.filter===d.id?"true":"false"} @click=${()=>this.filter=d.id}>
              <fp-avatar .member=${d} size="m" ?active=${this.filter===d.id}></fp-avatar>
              <span>${d.name}</span>
            </button>`)}
        </div>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.title")}>
          ${["list","week","month"].map(d=>t`<label class="segment">
              <input type="radio" name="calendar-view" .checked=${this.view===d} @change=${()=>this.setView(d)} />
              <span>${C(`calendar.view.${d}`)}</span>
            </label>`)}
        </div>

        ${V.error?t`<div class="notice notice--error" role="alert">
              <p>${C("calendar.error")} (${V.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:a}
        ${o.length?t`<p class="help-text" role="status">${C("calendar.failed",{names:o.join(", ")})}</p>`:a}
        ${M?.loading&&!M.items.length?t`<p class="help-text" role="status">${C("calendar.loading")}</p>`:a}

        ${this.view==="list"?this.listView(L):this.view==="week"?this.weekView(L,r):this.monthView(L)}
      </div>
      ${this.editing?t`<fp-event-editor
            .store=${V}
            .t=${C}
            .occurrence=${this.editing.occurrence}
            .date=${this.editing.date}
            .memberId=${this.filter===S1?null:this.filter}
            @closed=${()=>this.editing=void 0}
          ></fp-event-editor>`:a}
      ${this.choosing?t`<fp-calendar-settings .store=${V} .t=${C} @closed=${()=>this.choosing=!1}></fp-calendar-settings>`:a}
      ${this.detailSheet()}
    `}};w.styles=[b,D,Z`
      :host { display: block; }
      .head-actions { display: flex; gap: var(--sp-2); }
      .hint { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
    `],A([S({type:Boolean})],w.prototype,"wide",2),A([l()],w.prototype,"view",2),A([l()],w.prototype,"filter",2),A([l()],w.prototype,"listDays",2),A([l()],w.prototype,"weekStart",2),A([l()],w.prototype,"month",2),A([l()],w.prototype,"selected",2),A([l()],w.prototype,"editing",2),A([l()],w.prototype,"showing",2),A([l()],w.prototype,"choosing",2),A([l()],w.prototype,"now",2);var v3=()=>{let e=new Date;return e.setHours(e.getHours()+1,0,0,0),e},O=class extends y{constructor(){super(...arguments);this.memberId=null;this.summary="";this.allDay=!1;this.day="";this.lastDay="";this.from="";this.to="";this.repeat="none";this.until="";this.who=[];this.location="";this.notes="";this.scope="one";this.busy=!1;this.input=C=>V=>C(V.target.value)}connectedCallback(){super.connectedCallback();let C=this.occurrence,V=C?this.store.event(C.uid):void 0,L,r;if(C)L=C.start,r=C.end;else{if(L=v3(),this.date){let M=$(this.date);M.setHours(L.getHours(),0,0,0),L=M}r=new Date(L.getTime()+36e5)}this.summary=C?.title??"",this.allDay=C?.allDay??!1,this.day=c(L),this.lastDay=c(C?.allDay?g(r,-1):L),this.from=F2(L),this.to=F2(r),this.repeat=V?.repeat??"none",this.until=V?.until??"",this.who=V?.member_ids??(this.memberId?[this.memberId]:[]),this.location=V?.location??"",this.notes=V?.notes??"",this.scope=C?.recurrenceId?"one":"all"}get series(){return this.store.event(this.occurrence?.uid??null)}range(){if(this.allDay){let L=this.lastDay&&this.lastDay>=this.day?this.lastDay:this.day,r=c(g($(L),1));return{start:this.day,end:r,startDate:$(this.day),endDate:$(r)}}let C=e2(this.day,this.from),V=e2(this.day,this.to);return V<C&&(V=g(V,1)),{start:F1(C),end:F1(V),startDate:C,endDate:V}}close(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!this.summary.trim()||!this.day)return;let{start:V,end:L}=this.range(),r=this.occurrence,M=r?.recurrenceId&&this.scope==="one"?"none":this.repeat,i={title:this.summary.trim(),start:V,end:L,repeat:M,until:M!=="none"&&this.until?this.until:null,member_ids:this.who,location:this.location.trim()||null,notes:this.notes.trim()||null};this.busy=!0;try{if(r?.uid&&r.recurrenceId&&this.scope!=="all")await this.store.saveEvent(i,{id:r.uid,occurrence:r.recurrenceId,scope:this.scope});else if(r?.uid&&r.recurrenceId&&this.scope==="all"){let o=this.series,{startDate:d,endDate:n}=this.range(),p=n.getTime()-d.getTime(),m=V,x=L;if(o){let h=o.start.slice(0,10);if(this.allDay)m=h,x=c(new Date($(h).getTime()+p));else{let u=e2(h,this.from);m=F1(u),x=F1(new Date(u.getTime()+p))}}await this.store.saveEvent({...i,start:m,end:x},{id:r.uid})}else await this.store.saveEvent(i,r?.uid?{id:r.uid}:void 0);this.close()}catch{}finally{this.busy=!1}}async deleteEvent(){let C=this.occurrence;if(!C?.uid)return;let V=C.recurrenceId?this.scope:"all",L=this.t(`calendar.scope.${V}`),r=C.recurrenceId?this.t("calendar.delete_confirm_scope",{title:C.title,scope:L}):this.t("calendar.delete_confirm",{title:C.title});if(confirm(r))try{await this.store.deleteEvent(C.uid,C.recurrenceId,V),this.close()}catch{}}render(){let C=this.t,V=this.occurrence,L=!!V?.recurrenceId,{startDate:r,endDate:M}=this.range(),i=this.summary.trim()&&this.day&&M>=r,o=!L||this.scope!=="one",d=n=>this.who=this.who.includes(n)?this.who.filter(p=>p!==n):[...this.who,n];return t`<fp-sheet .heading=${C(V?"calendar.edit":"calendar.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${L?t`<fieldset class="field">
              <legend class="field__label">${C("calendar.scope")}</legend>
              <div class="segments segments--wrap">
                ${["one","future","all"].map(n=>t`<label class="segment">
                    <input type="radio" name="scope" .checked=${this.scope===n} @change=${()=>this.scope=n} />
                    <span>${C(`calendar.scope.${n}`)}</span>
                  </label>`)}
              </div>
            </fieldset>`:a}

        <label class="field">
          <span class="field__label">${C("calendar.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="120" required placeholder=${C("calendar.field.title_example")} @input=${this.input(n=>this.summary=n)} />
        </label>

        <div class="segments" role="radiogroup" aria-label=${C("calendar.field.all_day")}>
          ${[!1,!0].map(n=>t`<label class="segment">
              <input type="radio" name="all-day" .checked=${this.allDay===n} @change=${()=>this.allDay=n} />
              <span>${n?C("calendar.field.all_day"):`${C("calendar.field.from_time")} – ${C("calendar.field.to_time")}`}</span>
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
                  @input=${this.input(n=>{this.day=n,this.lastDay<n&&(this.lastDay=n)})}
                />
              </label>
              <label class="field">
                <span class="field__label">${C("calendar.field.end_date")}</span>
                <input class="input" type="date" required min=${this.day} .value=${this.lastDay} @input=${this.input(n=>this.lastDay=n)} />
              </label>
            </div>`:t`<label class="field">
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

        ${o?t`<fieldset class="field">
                <legend class="field__label">${C("calendar.field.repeat")}</legend>
                <div class="segments segments--wrap">
                  ${b5.map(n=>t`<label class="segment">
                      <input type="radio" name="repeat" .checked=${this.repeat===n} @change=${()=>this.repeat=n} />
                      <span>${C(`calendar.repeat.${n}`)}</span>
                    </label>`)}
                </div>
              </fieldset>
              ${this.repeat!=="none"?t`<label class="field">
                    <span class="field__label">${C("calendar.field.until")}</span>
                    <input class="input input--short" type="date" min=${this.day} .value=${this.until} @input=${this.input(n=>this.until=n)} />
                  </label>`:a}`:a}

        <fieldset class="field">
          <legend class="field__label">${C("calendar.field.who")}</legend>
          <p class="help-text">${C("calendar.field.who_help")}</p>
          <div class="member-picker">
            ${this.store.members.map(n=>t`<button type="button" class="member-pick" aria-pressed=${this.who.includes(n.id)?"true":"false"} @click=${()=>d(n.id)}>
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

        ${this.summary.trim()&&M<r?t`<p class="error-text" role="alert">${C("calendar.error_end")}</p>`:a}
        ${this.store.error?t`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:a}
        <button class="btn btn--primary" ?disabled=${!i||this.busy}>${C("calendar.save")}</button>
        ${V?t`<button type="button" class="btn btn--danger" @click=${this.deleteEvent}>${s(U)} ${C("calendar.delete")}</button>`:a}
      </form>
    </fp-sheet>`}};O.styles=[b,D,Z`
      :host { display: contents; }
    `],A([S({attribute:!1})],O.prototype,"occurrence",2),A([S({attribute:!1})],O.prototype,"date",2),A([S({attribute:!1})],O.prototype,"memberId",2),A([l()],O.prototype,"summary",2),A([l()],O.prototype,"allDay",2),A([l()],O.prototype,"day",2),A([l()],O.prototype,"lastDay",2),A([l()],O.prototype,"from",2),A([l()],O.prototype,"to",2),A([l()],O.prototype,"repeat",2),A([l()],O.prototype,"until",2),A([l()],O.prototype,"who",2),A([l()],O.prototype,"location",2),A([l()],O.prototype,"notes",2),A([l()],O.prototype,"scope",2),A([l()],O.prototype,"busy",2);var t2=C2(class extends x1{constructor(){super(...arguments),this.key=a}render(e,H){return this.key=e,H}update(e,[H,C]){return H!==this.key&&(H2(e),this.key=H),C}});var D2={"tab.today":"Heute","tab.calendar":"Kalender","tab.meals":"Essen","tab.shopping":"Einkauf","tab.chores":"Aufgaben","profile.name":"Name","profile.avatar":"Tier","profile.color":"Farbe","profile.role":"Rolle","role.child":"Kind","role.adult":"Erwachsen","switcher.title":"Wer bist du?","switcher.you":"Du","family.title":"Familie","family.members":"Mitglieder","family.add_profile":"Profil hinzufügen","family.new_profile":"Neues Profil","family.edit_profile":"Profil bearbeiten","family.save":"Speichern","family.create":"Anlegen","family.delete":"Profil löschen","family.delete_confirm":"{name} wirklich löschen?","family.switch_profile":"Profil wechseln","shopping.title":"Einkauf","shopping.open_count":"{n} offen","shopping.input":"Was fehlt?","shopping.input_help":"Mit Menge: „2 l Milch“ oder „Milch 2 l“","shopping.add":"Hinzufügen","shopping.frequent":"Oft gekauft","shopping.matching":"Vorschläge","shopping.empty_title":"Die Liste ist leer","shopping.empty_text":"Schreib oben, was fehlt, oder tippe auf einen Vorschlag.","shopping.check":"{name} abhaken","shopping.uncheck":"{name} zurück auf die Liste","shopping.in_trolley":"Im Wagen","shopping.clear_checked":"Aus der Liste entfernen","shopping.share":"Liste teilen","shopping.copied":"Liste kopiert","shopping.edit":"Artikel bearbeiten","shopping.name":"Artikel","shopping.quantity":"Menge","shopping.quantity_example":"z. B. 2 l oder 500 g","shopping.category":"Wo im Laden?","shopping.save":"Speichern","shopping.delete":"Artikel löschen","shopping.forget":"Nicht mehr vorschlagen","shopping.error":"Die Änderung wurde nicht gespeichert. Die Liste zeigt wieder den gespeicherten Stand.","shopping.added_by":"von {name}","category.produce":"Obst & Gemüse","category.bakery":"Brot & Backwaren","category.dairy":"Milch, Käse & Eier","category.meat_fish":"Fleisch & Fisch","category.pantry":"Vorrat","category.frozen":"Tiefkühl","category.sweets":"Süßes & Snacks","category.drinks":"Getränke","category.toiletries":"Drogerie","category.household":"Haushalt","category.other":"Sonstiges","common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.ok":"OK","role.adult_linked":"Erwachsen, angemeldet als {user}","role.adult_account":"Erwachsen, mit eigenem Benutzer","family.user":"Home-Assistant-Benutzer","family.user_none":"Kein Benutzer","family.user_help":"Mit verknüpftem Benutzer öffnet sich der Familienplaner direkt mit diesem Profil, und es darf die Familie verwalten. Kinder und das Wandtablet brauchen keinen.","family.name":"Name der Familie","family.rename":"Familie umbenennen","family.manage_hint":"Profile anlegen und ändern dürfen Erwachsene mit eigenem Home-Assistant-Benutzer.","family.error":"Das hat nicht geklappt: {message}","onboarding.title":"Willkommen im Familienplaner","onboarding.text":"Leg zuerst dein eigenes Profil an. Danach fügst du die anderen hinzu, auch Kinder ohne eigenen Benutzer.","onboarding.create":"Mein Profil anlegen","onboarding.wait_title":"Noch kein Erwachsener eingerichtet","onboarding.wait_text":"Ein Erwachsener muss den Familienplaner einmal mit seinem eigenen Benutzer öffnen und sein Profil anlegen.","switcher.pick":"Wer benutzt gerade dieses Gerät?","common.error":"Keine Verbindung zum Familienplaner: {message}","common.retry":"Neu laden","soon.title":"Kommt bald","soon.text":"{area} ziehen gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","soon.text_one":"{area} zieht gerade in Home Assistant um. Bis dahin ist hier noch nichts zu sehen.","tab.family":"Familie","nav.label":"Bereiche","nav.menu":"Menü","shopping.assist_hint":"Auch per Sprache: „Setz Milch auf die Einkaufsliste“","calendar.title":"Kalender","calendar.new":"Neuer Termin","calendar.edit":"Termin bearbeiten","calendar.view.list":"Liste","calendar.view.week":"Woche","calendar.view.month":"Monat","calendar.all_day":"Ganztägig","calendar.from":"ab {time}","calendar.until":"bis {time}","calendar.today":"Heute","calendar.tomorrow":"Morgen","calendar.now":"Jetzt","calendar.empty_day":"Keine Termine.","calendar.empty_list":"In den nächsten Tagen steht nichts an.","calendar.more":"Weitere 30 Tage anzeigen","calendar.prev":"Zurück","calendar.next":"Weiter","calendar.back_today":"Zu heute","calendar.week_of":"Woche ab {date}","calendar.whole_family":"Ganze Familie","calendar.field.title":"Was?","calendar.field.title_example":"z. B. Fußballtraining","calendar.field.all_day":"Ganztägig","calendar.field.date":"Datum","calendar.field.start_date":"Erster Tag","calendar.field.end_date":"Letzter Tag","calendar.field.from_time":"Von","calendar.field.to_time":"Bis","calendar.field.repeat":"Wiederholen","calendar.repeat.none":"Nie","calendar.repeat.daily":"Täglich","calendar.repeat.weekly":"Wöchentlich","calendar.repeat.monthly":"Monatlich","calendar.repeat.yearly":"Jährlich","calendar.field.until":"Wiederholen bis (optional)","calendar.field.who":"Wer ist dabei?","calendar.field.who_help":"Niemand ausgewählt heißt: die ganze Familie.","calendar.field.location":"Ort (optional)","calendar.field.notes":"Notiz (optional)","calendar.save":"Termin speichern","calendar.delete":"Termin löschen","calendar.delete_confirm":"„{title}“ wirklich löschen?","calendar.error_end":"Das Ende liegt vor dem Beginn.","calendar.error":"Die Änderung wurde nicht gespeichert. Der Kalender zeigt wieder den gespeicherten Stand.","calendar.filter_all":"Alle","calendar.calendars":"Kalender auswählen","calendar.calendars_text":"Welche Kalender aus Home Assistant der Familienplaner zeigt, und wem sie gehören. Neue Termine landen im eigenen Kalender des Familienplaners.","calendar.calendars_none":"Noch keine Kalender in Home Assistant. Kalender von iCloud, Google oder anderen Diensten bindet ihr unter Einstellungen → Geräte & Dienste ein.","calendar.calendar_person":"Gehört zu","calendar.calendar_family":"Ganze Familie","calendar.calendar_holidays":"Als Feiertage zeigen","calendar.own":"Familienplaner","calendar.save_calendars":"Übernehmen","calendar.setup_hint":"Zeig hier auch eure Kalender aus Home Assistant an, zum Beispiel iCloud oder Feiertage.","calendar.setup":"Kalender auswählen","calendar.failed":"Nicht lesbar: {names}","calendar.loading":"Termine werden geladen …","calendar.read_only":"Aus dem Kalender „{name}“. Ändern geht in der App, zu der dieser Kalender gehört.","calendar.details":"Termin","calendar.scope":"Welche Termine?","calendar.scope.one":"Nur dieser","calendar.scope.future":"Dieser und alle folgenden","calendar.scope.all":"Alle","calendar.delete_confirm_scope":"„{title}“ löschen ({scope})?","calendar.repeats":"Wiederholt sich","greeting.morning":"Guten Morgen, {name}","greeting.day":"Hallo, {name}","greeting.evening":"Guten Abend, {name}","greeting.anonymous":"Hallo!","home.today":"Heute","home.nothing_today":"Heute ist noch nichts geplant.","home.shopping":"Einkaufsliste","home.list_empty":"Nichts offen.","home.to_list":"Zur Liste","home.weather_range":"Heute {min}° bis {max}°","home.events_count":"{n} Termine","home.to_calendar":"Zum Kalender","home.tomorrow":"Morgen","home.nothing_tomorrow":"Morgen ist noch nichts geplant.","meals.title":"Essen","meals.view.plan":"Wochenplan","meals.view.recipes":"Rezepte","plan.week_of":"Woche ab {date}","plan.prev_week":"Vorherige Woche","plan.next_week":"Nächste Woche","plan.this_week":"Diese Woche","plan.today":"Heute","plan.slot.lunch":"Mittag","plan.slot.dinner":"Abend","plan.plan_slot":"{slot} planen","plan.sheet_title":"{day}, {slot}","plan.pick_recipe":"Rezept wählen","plan.search":"Rezept suchen","plan.free_text":"Oder ohne Rezept","plan.free_text_example":"z. B. Reste oder Pizza","plan.servings":"Portionen","plan.save":"Eintragen","plan.remove":"Aus dem Plan nehmen","plan.show_recipe":"Rezept ansehen","plan.no_recipes":"Noch keine Rezepte – schreib einfach auf, was es gibt.","plan.week_to_shopping":"Zutaten der Woche auf die Einkaufsliste","recipes.search":"Rezept suchen","recipes.new":"Neues Rezept","recipes.empty_title":"Noch keine Rezepte","recipes.empty_text":"Leg euer erstes Lieblingsrezept an.","recipes.none_found":"Kein Rezept passt zu „{query}“.","recipes.minutes":"{n} Min.","recipes.servings_count":"{n} Portionen","recipes.ingredients":"Zutaten","recipes.steps":"Zubereitung","recipes.source":"Originalrezept öffnen","recipes.fewer":"Weniger Portionen","recipes.more":"Mehr Portionen","recipes.to_shopping":"Auf die Einkaufsliste","recipes.edit":"Bearbeiten","recipes.edit_title":"Rezept bearbeiten","recipes.delete":"Rezept löschen","recipes.delete_confirm":"„{title}“ wirklich löschen? Im Wochenplan bleibt nur der Name stehen.","recipes.field.title":"Name","recipes.field.emoji":"Bild","recipes.field.servings":"Portionen","recipes.field.minutes":"Zeit in Minuten","recipes.field.ingredients":"Zutaten","recipes.field.ingredients_help":"Eine Zutat pro Zeile, z. B. „200 g Mehl“ oder „1 Prise Salz“.","recipes.field.steps":"Zubereitung","recipes.field.steps_help":"Ein Schritt pro Zeile.","recipes.field.source":"Link zum Original (optional)","recipes.save":"Rezept speichern","recipes.error":"Das Rezept wurde nicht gespeichert. Versuche es noch einmal.","to_shopping.title":"Auf die Einkaufsliste","to_shopping.text":"Was ihr schon im Haus habt, hakt ihr aus.","to_shopping.already":"steht schon drauf","to_shopping.submit":"{n} Zutaten hinzufügen","to_shopping.nothing":"Ab heute ist diese Woche kein Essen mit Rezept geplant.","to_shopping.done":"{n} Zutaten stehen jetzt auf der Einkaufsliste.","recipes.import.label":"Rezept aus dem Internet übernehmen","recipes.import.placeholder":"Link einfügen, z. B. von Chefkoch","recipes.import.submit":"Übernehmen","recipes.import.busy":"Wird gelesen …","recipes.import.done":"Übernommen. Prüf kurz die Zutaten und speichere dann.","recipes.import.error.no_recipe":"Auf dieser Seite steht kein Rezept, das wir lesen können.","recipes.import.error.bad_url":"Dieser Link funktioniert nicht. Kopiere die Adresse der Rezeptseite.","recipes.import.error.fetch_failed":"Die Seite war nicht erreichbar. Versuche es später noch einmal.","recipes.favorite_add":"Als Lieblingsrezept markieren","recipes.favorite_remove":"Kein Lieblingsrezept mehr","recipes.filter.all":"Alle","recipes.filter.favorites":"Lieblinge","recipes.no_favorites":"Noch keine Lieblingsrezepte. Tippe in einem Rezept auf das Herz.","plan.last_planned":"Zuletzt am {date}","plan.never_planned":"Noch nie geplant","plan.missing":"{n} nicht auf der Liste","plan.all_on_list":"Alles auf der Liste","plan.add_missing":"Fehlende Zutaten auf die Liste","plan.copy_last_week":"Letzte Woche übernehmen","plan.copied":"{n} Essen aus der Vorwoche übernommen.","plan.copy_nothing":"Aus der Vorwoche passt nichts in freie Tage ab heute.","recipes.import.error.not_public":"Dieser Link führt nicht zu einer öffentlichen Seite im Internet.","recipes.import.error.too_large":"Diese Seite ist zu groß zum Lesen.","home.meals":"Essen heute","home.no_meals":"Heute ist noch kein Essen geplant.","home.to_meals":"Zum Wochenplan"},x3={"tab.today":"Today","tab.calendar":"Calendar","tab.meals":"Meals","tab.shopping":"Shopping","tab.chores":"Chores","profile.name":"Name","profile.avatar":"Animal","profile.color":"Colour","profile.role":"Role","role.child":"Child","role.adult":"Adult","switcher.title":"Who are you?","switcher.you":"You","family.title":"Family","family.members":"Members","family.add_profile":"Add profile","family.new_profile":"New profile","family.edit_profile":"Edit profile","family.save":"Save","family.create":"Add","family.delete":"Delete profile","family.delete_confirm":"Really delete {name}?","family.switch_profile":"Switch profile","shopping.title":"Shopping","shopping.open_count":"{n} to get","shopping.input":"What do we need?","shopping.input_help":"With amount: “2 l milk” or “milk 2 l”","shopping.add":"Add","shopping.frequent":"Often bought","shopping.matching":"Suggestions","shopping.empty_title":"The list is empty","shopping.empty_text":"Type what you need above or tap a suggestion.","shopping.check":"Tick off {name}","shopping.uncheck":"Put {name} back on the list","shopping.in_trolley":"In the trolley","shopping.clear_checked":"Remove from list","shopping.share":"Share list","shopping.copied":"List copied","shopping.edit":"Edit item","shopping.name":"Item","shopping.quantity":"Amount","shopping.quantity_example":"e.g. 2 l or 500 g","shopping.category":"Where in the shop?","shopping.save":"Save","shopping.delete":"Delete item","shopping.forget":"Stop suggesting this","shopping.error":"The change wasn’t saved. The list shows the saved state again.","shopping.added_by":"by {name}","category.produce":"Fruit & veg","category.bakery":"Bread & bakery","category.dairy":"Dairy & eggs","category.meat_fish":"Meat & fish","category.pantry":"Pantry","category.frozen":"Frozen","category.sweets":"Sweets & snacks","category.drinks":"Drinks","category.toiletries":"Toiletries","category.household":"Household","category.other":"Other","common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.ok":"OK","role.adult_linked":"Adult, signed in as {user}","role.adult_account":"Adult, with own user","family.user":"Home Assistant user","family.user_none":"No user","family.user_help":"With a linked user the family planner opens straight with this profile, and the profile may manage the family. Children and the wall tablet don’t need one.","family.name":"Family name","family.rename":"Rename family","family.manage_hint":"Adults with their own Home Assistant user can add and change profiles.","family.error":"That didn’t work: {message}","onboarding.title":"Welcome to the family planner","onboarding.text":"First create your own profile. Then add the others, children without their own user too.","onboarding.create":"Create my profile","onboarding.wait_title":"No adult set up yet","onboarding.wait_text":"An adult has to open the family planner once with their own user and create their profile.","switcher.pick":"Who is using this device right now?","common.error":"No connection to the family planner: {message}","common.retry":"Reload","soon.title":"Coming soon","soon.text":"{area} are moving into Home Assistant. Until then there’s nothing to see here.","soon.text_one":"{area} is moving into Home Assistant. Until then there’s nothing to see here.","tab.family":"Family","nav.label":"Sections","nav.menu":"Menu","shopping.assist_hint":"Also by voice: “Add milk to the shopping list”","calendar.title":"Calendar","calendar.new":"New event","calendar.edit":"Edit event","calendar.view.list":"List","calendar.view.week":"Week","calendar.view.month":"Month","calendar.all_day":"All day","calendar.from":"from {time}","calendar.until":"until {time}","calendar.today":"Today","calendar.tomorrow":"Tomorrow","calendar.now":"Now","calendar.empty_day":"No events.","calendar.empty_list":"Nothing coming up.","calendar.more":"Show 30 more days","calendar.prev":"Back","calendar.next":"Next","calendar.back_today":"Back to today","calendar.week_of":"Week from {date}","calendar.whole_family":"Whole family","calendar.field.title":"What?","calendar.field.title_example":"e.g. football practice","calendar.field.all_day":"All day","calendar.field.date":"Date","calendar.field.start_date":"First day","calendar.field.end_date":"Last day","calendar.field.from_time":"From","calendar.field.to_time":"To","calendar.field.repeat":"Repeat","calendar.repeat.none":"Never","calendar.repeat.daily":"Daily","calendar.repeat.weekly":"Weekly","calendar.repeat.monthly":"Monthly","calendar.repeat.yearly":"Yearly","calendar.field.until":"Repeat until (optional)","calendar.field.who":"Who’s involved?","calendar.field.who_help":"Nobody selected means: the whole family.","calendar.field.location":"Place (optional)","calendar.field.notes":"Note (optional)","calendar.save":"Save event","calendar.delete":"Delete event","calendar.delete_confirm":"Really delete “{title}”?","calendar.error_end":"The end is before the start.","calendar.error":"The change wasn’t saved. The calendar shows the saved state again.","calendar.filter_all":"Everyone","calendar.calendars":"Choose calendars","calendar.calendars_text":"Which Home Assistant calendars the family planner shows, and whose they are. New events go to the family planner’s own calendar.","calendar.calendars_none":"No calendars in Home Assistant yet. Add iCloud, Google or other calendars under Settings → Devices & services.","calendar.calendar_person":"Belongs to","calendar.calendar_family":"Whole family","calendar.calendar_holidays":"Show as holidays","calendar.own":"Family planner","calendar.save_calendars":"Apply","calendar.setup_hint":"Also show your Home Assistant calendars here, for example iCloud or public holidays.","calendar.setup":"Choose calendars","calendar.failed":"Couldn’t read: {names}","calendar.loading":"Loading events …","calendar.read_only":"From the calendar “{name}”. Change it in the app this calendar belongs to.","calendar.details":"Event","calendar.scope":"Which events?","calendar.scope.one":"Only this one","calendar.scope.future":"This and all following","calendar.scope.all":"All","calendar.delete_confirm_scope":"Delete “{title}” ({scope})?","calendar.repeats":"Repeats","greeting.morning":"Good morning, {name}","greeting.day":"Hi, {name}","greeting.evening":"Good evening, {name}","greeting.anonymous":"Hello!","home.today":"Today","home.nothing_today":"Nothing planned yet today.","home.shopping":"Shopping list","home.list_empty":"Nothing to get.","home.to_list":"Go to list","home.weather_range":"Today {min}° to {max}°","home.events_count":"{n} events","home.to_calendar":"Go to calendar","home.tomorrow":"Tomorrow","home.nothing_tomorrow":"Nothing planned yet for tomorrow.","meals.title":"Meals","meals.view.plan":"Week plan","meals.view.recipes":"Recipes","plan.week_of":"Week from {date}","plan.prev_week":"Previous week","plan.next_week":"Next week","plan.this_week":"This week","plan.today":"Today","plan.slot.lunch":"Lunch","plan.slot.dinner":"Dinner","plan.plan_slot":"Plan {slot}","plan.sheet_title":"{day}, {slot}","plan.pick_recipe":"Pick a recipe","plan.search":"Search recipes","plan.free_text":"Or without a recipe","plan.free_text_example":"e.g. leftovers or pizza","plan.servings":"Servings","plan.save":"Add to plan","plan.remove":"Remove from plan","plan.show_recipe":"Show recipe","plan.no_recipes":"No recipes yet – just write down what you’re having.","plan.week_to_shopping":"Add this week’s ingredients to the list","recipes.search":"Search recipes","recipes.new":"New recipe","recipes.empty_title":"No recipes yet","recipes.empty_text":"Add your first favourite recipe.","recipes.none_found":"No recipe matches “{query}”.","recipes.minutes":"{n} min","recipes.servings_count":"{n} servings","recipes.ingredients":"Ingredients","recipes.steps":"Method","recipes.source":"Open original recipe","recipes.fewer":"Fewer servings","recipes.more":"More servings","recipes.to_shopping":"Add to shopping list","recipes.edit":"Edit","recipes.edit_title":"Edit recipe","recipes.delete":"Delete recipe","recipes.delete_confirm":"Really delete “{title}”? The meal plan keeps only its name.","recipes.field.title":"Name","recipes.field.emoji":"Picture","recipes.field.servings":"Servings","recipes.field.minutes":"Time in minutes","recipes.field.ingredients":"Ingredients","recipes.field.ingredients_help":"One ingredient per line, e.g. “200 g flour” or “1 pinch salt”.","recipes.field.steps":"Method","recipes.field.steps_help":"One step per line.","recipes.field.source":"Link to the original (optional)","recipes.save":"Save recipe","recipes.error":"The recipe wasn’t saved. Please try again.","to_shopping.title":"Add to shopping list","to_shopping.text":"Untick what you already have at home.","to_shopping.already":"already on the list","to_shopping.submit":"Add {n} ingredients","to_shopping.nothing":"No meals with a recipe are planned for the rest of this week.","to_shopping.done":"{n} ingredients are now on the shopping list.","recipes.import.label":"Import a recipe from the web","recipes.import.placeholder":"Paste a link","recipes.import.submit":"Import","recipes.import.busy":"Reading …","recipes.import.done":"Imported. Check the ingredients, then save.","recipes.import.error.no_recipe":"This page has no recipe we can read.","recipes.import.error.bad_url":"This link doesn’t work. Copy the address of the recipe page.","recipes.import.error.fetch_failed":"The page couldn’t be reached. Please try again later.","recipes.favorite_add":"Mark as favourite","recipes.favorite_remove":"Remove from favourites","recipes.filter.all":"All","recipes.filter.favorites":"Favourites","recipes.no_favorites":"No favourites yet. Tap the heart in a recipe.","plan.last_planned":"Last on {date}","plan.never_planned":"Never planned","plan.missing":"{n} not on the list","plan.all_on_list":"All on the list","plan.add_missing":"Add missing ingredients","plan.copy_last_week":"Copy last week","plan.copied":"Copied {n} meals from last week.","plan.copy_nothing":"Nothing from last week fits into free days from today on.","recipes.import.error.not_public":"This link doesn’t lead to a public page on the internet.","recipes.import.error.too_large":"This page is too large to read.","home.meals":"Meals today","home.no_meals":"No meals planned yet today.","home.to_meals":"Go to meal plan"};function E2(e){let H=e.startsWith("de")?D2:x3;return(C,V)=>{let L=H[C]??D2[C]??C;return V?L.replace(/\{(\w+)\}/g,(r,M)=>String(V[M]??"")):L}}var q7=Object.keys(D2);var B5="family_planner.active_member",c3=()=>{try{return localStorage.getItem(B5)}catch{return null}},u3=e=>{try{localStorage.setItem(B5,e)}catch{}},w5=(e,H)=>e&&typeof e=="object"&&"message"in e&&typeof e.message=="string"&&e.message?e.message:H,Z3=300*1e3,i2=class{constructor(){this.hosts=new Set;this.calendarRequest=0;this.activeId=c3()}attach(H){this.hosts.add(H)}detach(H){this.hosts.delete(H)}notify(){for(let H of this.hosts)H.requestUpdate()}connect(H){this.hass=H,!this.unsubscribe&&(this.unsubscribe=H.connection.subscribeMessage(C=>this.handle(C),{type:"family_planner/subscribe"}),this.unsubscribe.catch(C=>{this.unsubscribe=void 0,this.fatal=w5(C,"Der Familienplaner ist nicht erreichbar"),this.notify()}))}disconnect(){let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}handle(H){H.type==="snapshot"?(this.data=H.data,this.session=H.session,this.fatal=void 0):H.type==="session"?this.session=H.session:this.data&&(H.collection==="family"?this.data={...this.data,family:H.item}:this.data={...this.data,[H.collection]:this.apply(H.collection,H)},(H.collection==="events"||H.collection==="family")&&this.reloadCalendar()),this.notify()}apply(H,C){let V=this.data[H],L=i=>"key"in i?i.key:i.id;if(C.op==="delete")return V.filter(i=>L(i)!==C.key);let r=V.findIndex(i=>L(i)===C.key);if(r===-1)return[...V,C.item];let M=[...V];return M[r]=C.item,M}async call(H,C={}){if(this.hass)try{return await this.hass.callWS({type:`family_planner/${H}`,...C})}catch(V){throw this.error=w5(V,"Unbekannter Fehler"),this.notify(),V}}dismissError(){this.error=void 0,this.notify()}get members(){return this.data?.members??[]}member(H){return H?this.members.find(C=>C.id===H):void 0}get me(){return this.member(this.session?.member_id)}get active(){return this.member(this.activeId)??this.me}get needsProfile(){return this.members.length>0&&!this.active}setActive(H){this.activeId=H,u3(H),this.notify()}get canManage(){if(!this.session?.can_manage)return!1;let H=this.active;return!H||H.role==="adult"}get hasAdult(){return this.members.some(H=>H.role==="adult")}saveFamily(H){return this.call("family/save",{name:H})}async saveMember(H){let{id:C,...V}=H,L=await this.call("member/save",{...V,...C?{member_id:C}:{}});return L&&!this.activeId&&L.user_id===this.session?.user_id&&this.setActive(L.id),L}deleteMember(H){return this.call("member/delete",{member_id:H})}users(){return this.call("users")}get shopping(){return this.data?.shopping_items??[]}get suggestions(){return this.data?.shopping_suggestions??[]}addText(H){return this.call("shopping/add",{text:H,by:this.active?.id??null})}addEntries(H,C="replace"){return this.call("shopping/add",{entries:H,mode:C,by:this.active?.id??null})}updateItem(H,C){return this.call("shopping/update",{item_id:H,...C})}toggle(H){let C=!H.checked;return this.handle({type:"change",collection:"shopping_items",op:"upsert",key:H.id,item:{...H,checked:C,checked_at:C?new Date().toISOString():null,checked_by:C?this.active?.id??null:null}}),this.call("shopping/check",{item_id:H.id,checked:C,by:this.active?.id??null}).catch(()=>{this.handle({type:"change",collection:"shopping_items",op:"upsert",key:H.id,item:H})})}removeItem(H){return this.call("shopping/delete",{item_ids:[H]})}clearChecked(){return this.call("shopping/clear_checked")}forgetSuggestion(H){return this.call("shopping/forget_suggestion",{key:H})}calendarSources(){let H=this.hass?.states,C=r=>String(H?.[r]?.attributes.friendly_name??r),V=[],L=this.data?.own_calendar;L&&V.push({entityId:L,name:C(L),memberId:null,holiday:!1,own:!0});for(let r of this.data?.family.calendars??[])r.entity_id===L||H&&!H[r.entity_id]||V.push({entityId:r.entity_id,name:C(r.entity_id),memberId:r.member_id,holiday:r.holidays,own:!1});return V}event(H){return H?this.data?.events.find(C=>C.id===H):void 0}loadCalendar(H,C){let V=this.calendar,L=V&&V.from.getTime()===H.getTime()&&V.to.getTime()===C.getTime();if(L&&(V.loading||Date.now()-V.loadedAt<Z3))return;let r=this.hass;if(!r||!this.data)return;let M=++this.calendarRequest;this.calendar={from:H,to:C,items:L?V.items:[],loading:!0,failed:[],loadedAt:Date.now()},this.notify();let i=`start=${encodeURIComponent(H.toISOString())}&end=${encodeURIComponent(C.toISOString())}`,o=this.data.events,d=this.calendarSources();Promise.all(d.map(async n=>{try{return(await r.callApi("GET",`calendars/${n.entityId}?${i}`)).map(m=>O5(n.entityId,m,{own:n.own,holiday:n.holiday,memberIds:n.own?o.find(x=>x.id===m.uid)?.member_ids??[]:n.memberId?[n.memberId]:[]}))}catch{return n.entityId}})).then(n=>{M===this.calendarRequest&&(this.calendar={from:H,to:C,items:n.flatMap(p=>typeof p=="string"?[]:p),loading:!1,failed:n.filter(p=>typeof p=="string"),loadedAt:Date.now()},this.notify())})}reloadCalendar(){let H=this.calendar;H&&(this.calendar={...H,loadedAt:0,loading:!1},this.loadCalendar(H.from,H.to))}saveEvent(H,C){return this.call("event/save",{...H,...C?{event_id:C.id,scope:C.scope??"all"}:{},...C?.occurrence?{occurrence:C.occurrence}:{}})}deleteEvent(H,C,V){return this.call("event/delete",{event_id:H,scope:V,...C?{occurrence:C}:{}})}saveCalendars(H){return this.call("calendar/settings",{calendars:H})}get recipes(){return this.data?.recipes??[]}recipe(H){return H?this.recipes.find(C=>C.id===H):void 0}get plan(){return this.data?.meal_plan??[]}saveRecipe(H){let{id:C,...V}=H;return this.call("recipe/save",{...V,...C?{recipe_id:C}:{},by:this.active?.id??null})}deleteRecipe(H){return this.call("recipe/delete",{recipe_id:H})}setFavorite(H,C){return this.call("recipe/favorite",{recipe_id:H,favorite:C})}importRecipe(H){return this.hass?this.hass.callWS({type:"family_planner/recipe/import",url:H}):Promise.reject(new Error("offline"))}setPlanEntry(H,C,V){return this.call("plan/set",{date:H,slot:C,recipe_id:V.recipeId??null,title:V.title??null,servings:V.servings??null,by:this.active?.id??null})}removePlanEntry(H){return this.call("plan/remove",{entry_id:H})}async copyWeek(H,C){return(await this.call("plan/copy_week",{from_monday:H,to_monday:C,by:this.active?.id??null}))?.copied??0}};var _5=Z`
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
`;var a2=()=>({name:"",avatar:"🐰",color:"sky",role:"child",user_id:null}),P5=e=>({id:e.id,name:e.name,avatar:e.avatar,color:e.color,role:e.role,user_id:e.user_id});function o2(e,H,C,V){let L=M=>C({...H,...M}),r=V.users??[];return t`
    <div class="profile-preview"><fp-avatar .member=${H} size="xl"></fp-avatar></div>

    <label class="field">
      <span class="field__label">${e("profile.name")}</span>
      <input
        class="input"
        .value=${H.name}
        maxlength="40"
        autocomplete="given-name"
        @input=${M=>L({name:M.target.value})}
      />
    </label>

    <fieldset class="field">
      <legend class="field__label">${e("profile.avatar")}</legend>
      <div class="avatar-grid">
        ${v5.map(M=>t`<label class="avatar-option">
            <input type="radio" name="avatar" .checked=${H.avatar===M} @change=${()=>L({avatar:M})} aria-label=${M} />
            <span aria-hidden="true">${M}</span>
          </label>`)}
      </div>
    </fieldset>

    <fieldset class="field">
      <legend class="field__label">${e("profile.color")}</legend>
      <div class="color-row">
        ${X1.map(M=>t`<label class="color-option" style="--member:${M.hex}">
            <input type="radio" name="color" .checked=${H.color===M.id} @change=${()=>L({color:M.id})} aria-label=${M.id} />
            <span aria-hidden="true"></span>
          </label>`)}
      </div>
    </fieldset>

    ${V.manage?t`
          <label class="field">
            <span class="field__label">${e("family.user")}</span>
            <select
              class="input"
              @change=${M=>{let i=M.target.value||null;L({user_id:i,role:i?"adult":H.role})}}
            >
              <option value="" ?selected=${!H.user_id}>${e("family.user_none")}</option>
              ${r.map(M=>t`<option
                  value=${M.id}
                  ?selected=${H.user_id===M.id}
                  ?disabled=${V.takenUsers?.has(M.id)&&H.user_id!==M.id}
                >
                  ${M.name}
                </option>`)}
            </select>
            <span class="help-text">${e("family.user_help")}</span>
          </label>
          ${H.user_id?a:t`<fieldset class="field">
                <legend class="field__label">${e("profile.role")}</legend>
                <div class="segments">
                  ${["child","adult"].map(M=>t`<label class="segment">
                      <input type="radio" name="role" .checked=${H.role===M} @change=${()=>L({role:M})} />
                      <span>${e(`role.${M}`)}</span>
                    </label>`)}
                </div>
              </fieldset>`}
        `:a}
  `}var I2={today:w2,calendar:_1,meals:T1,shopping:z,chores:f2},S3={chores:!0},h3=900,F=class extends T{constructor(){super(...arguments);this.narrow=!1;this.wide=!1;this.localTab="today";this.switcherOpen=!1;this.switcherKey=0;this.onboarding={...a2(),role:"adult"};this.store=new i2;this.resize=new ResizeObserver(([C])=>this.wide=C.contentRect.width>=h3);this.t=E2("de")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.resize.observe(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.resize.disconnect(),this.store.disconnect()}willUpdate(C){if(C.has("hass")&&this.hass){let V=this.hass.locale?.language??this.hass.language??"de";(!C.get("hass")||C.get("hass")?.language!==this.hass.language)&&(this.t=E2(V)),this.store.connect(this.hass)}this.toggleAttribute("wide",this.wide)}get tab(){if(!this.route)return this.localTab;let C=this.route.path.split("/").filter(Boolean)[0],V=Object.entries(S2).find(([,L])=>L===C);return V?V[0]:"today"}go(C){this.localTab=C,this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}/${S2[C]}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}tabButtons(C){let V=this.tab;return x5.map(L=>{let r=V===L;return C==="tabs"?t`<button type="button" class="tabs__btn" aria-current=${r?"page":"false"} @click=${()=>this.go(L)}>
          ${s(I2[L])}<span>${this.t(`tab.${L}`)}</span>
        </button>`:t`<button type="button" class="tabbar__btn" aria-current=${r?"page":"false"} @click=${()=>this.go(L)}>
        <span class="tabbar__icon">${s(I2[L])}</span>
        <span>${this.t(`tab.${L}`)}</span>
      </button>`})}view(){let C=this.tab,V={store:this.store,t:this.t};if(C==="today")return t`<fp-today-view
        .store=${V.store}
        .t=${V.t}
        @navigate=${r=>this.go(r.detail==="kalender"?"calendar":r.detail==="essen"?"meals":"shopping")}
      ></fp-today-view>`;if(C==="shopping")return t`<fp-shopping-view .store=${V.store} .t=${V.t}></fp-shopping-view>`;if(C==="meals")return t`<fp-meals-view .store=${V.store} .t=${V.t} ?wide=${this.wide}></fp-meals-view>`;if(C==="calendar")return t`<fp-calendar-view .store=${V.store} .t=${V.t} ?wide=${this.wide}></fp-calendar-view>`;if(C==="family")return t`<fp-family-view .store=${V.store} .t=${V.t} @switch-profile=${()=>this.switcherOpen=!0}></fp-family-view>`;let L=S3[C]??!1;return t`<div class="placeholder">
      <span class="placeholder__icon tile--${C}" aria-hidden="true">${s(I2[C])}</span>
      <h2>${this.t("soon.title")}</h2>
      <p>${this.t(L?"soon.text":"soon.text_one",{area:this.t(`tab.${C}`)})}</p>
    </div>`}switcher(){if(!this.switcherOpen&&!this.store.needsProfile)return a;let C=this.t,V=this.store,L=V.needsProfile;return t2(this.switcherKey,t`
      <fp-sheet
        .heading=${C("switcher.title")}
        .closeLabel=${C("common.close")}
        @closed=${()=>{this.switcherOpen=!1,this.switcherKey++}}
      >
        ${L?t`<p class="help-text">${C("switcher.pick")}</p>`:a}
        <div class="switcher-grid">
          ${V.members.map(r=>t`<button
              type="button"
              class="switcher-btn"
              aria-pressed=${V.active?.id===r.id?"true":"false"}
              @click=${()=>{V.setActive(r.id),this.renderRoot.querySelector("fp-sheet")?.close()}}
            >
              <fp-avatar .member=${r} size="l" ?active=${V.active?.id===r.id}></fp-avatar>
              <span class="switcher-btn__name">${r.name}</span>
              ${r.id===V.me?.id?t`<span class="switcher-btn__hint">${C("switcher.you")}</span>`:a}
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
        ${o2(C,this.onboarding,V=>this.onboarding=V,{manage:!1})}
        ${this.store.error?t`<p class="error-text" role="alert">${C("family.error",{message:this.store.error})}</p>`:a}
        <button class="btn btn--primary" ?disabled=${!this.onboarding.name.trim()}>${C("onboarding.create")}</button>
      </form>
    </div>`}render(){let C=this.t,V=this.store,L=t`<span class="menu"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button></span>`;if(V.fatal)return t`<div class="topbar">${L}</div>
        <div class="placeholder">
          <h2>${C("common.error",{message:V.fatal})}</h2>
          <button class="btn" @click=${()=>location.reload()}>${C("common.retry")}</button>
        </div>`;if(!V.data)return t`<div class="topbar">${L}</div>
        <div class="loading" role="status"><span aria-hidden="true">🦊</span>${C("common.loading")}</div>`;if(!V.hasAdult)return t`<div class="topbar">${L}<h1 class="topbar__family">${V.data.family.name}</h1></div>
        ${this.welcome()}`;let r=V.active;return t`
      <div class="topbar">
        ${this.narrow?L:a}
        <h1 class="topbar__family">${V.data.family.name}</h1>
        ${this.wide?t`<nav class="tabs" aria-label=${C("nav.label")}>${this.tabButtons("tabs")}</nav>`:a}
        <button
          type="button"
          class="topbar__me"
          @click=${()=>this.go("family")}
          aria-label=${`${C("tab.family")} – ${r?.name??""}`}
          aria-current=${this.tab==="family"?"page":"false"}
        >
          ${r?t`<fp-avatar .member=${r} size="s" ?active=${this.tab==="family"}></fp-avatar>`:a}
        </button>
      </div>
      <main class="content ${["calendar","today","meals"].includes(this.tab)?"content--wide":""}">${this.view()}</main>
      ${this.wide?a:t`<nav class="tabbar" aria-label=${C("nav.label")}>${this.tabButtons("tabbar")}</nav>`}
      ${this.switcher()}
    `}};F.styles=[_5,b,Z`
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
    `],A([S({attribute:!1})],F.prototype,"hass",2),A([S({type:Boolean})],F.prototype,"narrow",2),A([S({attribute:!1})],F.prototype,"route",2),A([S({attribute:!1})],F.prototype,"panel",2),A([l()],F.prototype,"wide",2),A([l()],F.prototype,"localTab",2),A([l()],F.prototype,"switcherOpen",2),A([l()],F.prototype,"switcherKey",2),A([l()],F.prototype,"onboarding",2);var G=class extends y{constructor(){super(...arguments);this.busy=!1;this.renaming=!1;this.familyName=""}roleLabel(C){if(C.role==="child")return this.t("role.child");let V=this.users?.find(L=>L.id===C.user_id);return C.user_id?V&&V.name!==C.name?this.t("role.adult_linked",{user:V.name}):this.t("role.adult_account"):this.t("role.adult")}updated(){this.store.canManage&&this.users===void 0&&(this.users=[],this.store.users().then(C=>this.users=C??[],()=>{}))}canEdit(C){return this.store.canManage||C.id===this.store.me?.id}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}async save(C){if(C.preventDefault(),!!this.draft?.name.trim()){this.busy=!0;try{await this.store.saveMember({...this.draft,name:this.draft.name.trim()}),this.closeSheet()}catch{}finally{this.busy=!1}}}async deleteProfile(){let C=this.draft;if(!(!C?.id||!confirm(this.t("family.delete_confirm",{name:C.name}))))try{await this.store.deleteMember(C.id),this.closeSheet()}catch{}}async rename(C){if(C.preventDefault(),!!this.familyName.trim())try{await this.store.saveFamily(this.familyName.trim()),this.closeSheet()}catch{}}profileSheet(){let C=this.draft;if(!C)return a;let V=this.t,L=!C.id,r=this.store.canManage,M=new Set(this.store.members.map(i=>i.user_id).filter(i=>!!i));return t`
      <fp-sheet
        .heading=${V(L?"family.new_profile":"family.edit_profile")}
        .closeLabel=${V("common.close")}
        @closed=${()=>this.draft=void 0}
      >
        <form class="stack" @submit=${this.save}>
          ${o2(V,C,i=>this.draft=i,{users:this.users,takenUsers:M,manage:r})}
          ${this.store.error?t`<p class="error-text" role="alert">${V("family.error",{message:this.store.error})}</p>`:a}
          <button class="btn btn--primary" ?disabled=${!C.name.trim()||this.busy}>
            ${V(L?"family.create":"family.save")}
          </button>
          ${!L&&r&&C.id!==this.store.me?.id?t`<button type="button" class="btn btn--danger" @click=${this.deleteProfile}>${s(U)} ${V("family.delete")}</button>`:a}
        </form>
      </fp-sheet>
    `}renameSheet(){if(!this.renaming)return a;let C=this.t;return t`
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
                ${s(v1)}
              </button>`:a}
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
                ${this.canEdit(L)?t`<button type="button" class="icon-btn" aria-label=${`${C("family.edit_profile")}: ${L.name}`} @click=${()=>this.openSheet(P5(L))}>
                      ${s(v1)}
                    </button>`:a}
              </li>`)}
          </ul>
          ${V.canManage?t`<button type="button" class="btn" @click=${()=>this.openSheet(a2())}>${s(B)} ${C("family.add_profile")}</button>`:t`<p class="help-text">${C("family.manage_hint")}</p>`}
          <button type="button" class="btn btn--quiet" @click=${()=>this.dispatchEvent(new CustomEvent("switch-profile",{bubbles:!0,composed:!0}))}>
            ${s(g2)} ${C("family.switch_profile")}
          </button>
        </section>
      </div>
      ${this.profileSheet()} ${this.renameSheet()}
    `}};G.styles=[b,Z`
      :host { display: block; }
      .family-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-4); }
      .family-head h1 { font-size: var(--fs-hero); font-weight: 600; }
    `],A([l()],G.prototype,"draft",2),A([l()],G.prototype,"users",2),A([l()],G.prototype,"busy",2),A([l()],G.prototype,"renaming",2),A([l()],G.prototype,"familyName",2);var g3={g:["g","gr","gramm"],kg:["kg","kilo"],ml:["ml"],l:["l","liter"],EL:["el","essl","esslöffel","tbsp"],TL:["tl","teel","teelöffel","tsp"],Prise:["prise","prisen","pinch"],Msp:["msp","messerspitze"],Stück:["stück","stk","st"],x:["x"],Dose:["dose","dosen","can"],Bund:["bund","bunch"],Zehe:["zehe","zehen","clove","cloves"],Packung:["packung","packungen","pck","pkg"],Becher:["becher"],Glas:["glas","gläser"],Tasse:["tasse","tassen","cup","cups"],Scheibe:["scheibe","scheiben","slice","slices"],Flasche:["flasche","flaschen"],Beutel:["beutel"],Netz:["netz"],Tüte:["tüte","tüten"]},R5=new Map(Object.entries(g3).flatMap(([e,H])=>H.map(C=>[C,e]))),D5=[...R5.keys()].sort((e,H)=>H.length-e.length).join("|"),N2=new Set(["EL","TL","Prise","Msp"]),A2={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3},E5="(\\d+\\s*[½¼¾⅓⅔]|\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔])",f3=new RegExp(`^${E5}\\s*(?:(${D5})\\.?(?=\\s|$))?\\s*(.+)$`,"i"),O3=new RegExp(`^(.+?)\\s+${E5}\\s*(?:(${D5})\\.?)?$`,"i");function T5(e){let H=e.replace(/\s+/g," ").trim(),C=H.match(/^(\d+) ?([½¼¾⅓⅔])$/);if(C)return Number(C[1])+A2[C[2]];if(A2[H])return A2[H];if(C=H.match(/^(?:(\d+) )?(\d+)\/(\d+)$/),C)return Number(C[3])===0?null:(C[1]?Number(C[1]):0)+Number(C[2])/Number(C[3]);let V=Number(H.replace(",","."));return H!==""&&Number.isFinite(V)?V:null}var $5=e=>e?R5.get(e.toLowerCase().replace(/\.$/,""))??e:null;function W2(e){let H=e.trim().replace(/\s+/g," ").replace(/^[-–•*]\s*/,"");if(!H)return null;let C=H.match(f3);return C&&C[3].trim()?{amount:T5(C[1]),unit:$5(C[2]),name:C[3].trim()}:(C=H.match(O3),C?{amount:T5(C[2]),unit:$5(C[3]),name:C[1].trim()}:{amount:null,unit:null,name:H})}function b3(e){if(e===null)return"";let H=Math.floor(e),C=e-H;if(e<10){let V=Object.entries(A2).find(([,L])=>Math.abs(C-L)<.02);if(V)return H?`${H} ${V[0]}`:V[0]}return new Intl.NumberFormat("de-DE",{maximumFractionDigits:e>=100?0:1}).format(e)}var F5={Zehe:"Zehen",Dose:"Dosen",Packung:"Packungen",Tasse:"Tassen",Scheibe:"Scheiben",Flasche:"Flaschen",Prise:"Prisen",Tüte:"Tüten"};function h1(e,H){let C=b3(e);return C?H?H==="x"?`${C}x`:`${C} ${e!==null&&e>1&&F5[H]?F5[H]:H}`:C:H||null}function z2(e){let H=W2(e);return H?{name:H.name,quantity:h1(H.amount,H.unit)}:{name:"",quantity:null}}var D1=["lunch","dinner"],U2=["🍝","🍲","🍛","🍜","🥘","🍕","🍔","🌮","🥗","🥞","🍳","🥪","🍚","🐟","🍗","🥩","🥦","🥔","🍰","🥣"];function I5(e){return[...e].sort((H,C)=>Number(C.is_favorite)-Number(H.is_favorite)||(H.is_favorite&&C.is_favorite?(H.last_planned_on??"").localeCompare(C.last_planned_on??""):0)||H.title.localeCompare(C.title))}var N5=e=>e.split(`
`).map(W2).filter(H=>H!==null).map(H=>({amount:H.amount,unit:H.unit,name:H.name.slice(0,80)})),G2=e=>[h1(e.amount,e.unit),e.name].filter(Boolean).join(" "),W5=e=>e.map(G2).join(`
`),z5=(e,H)=>H==="kg"?[e*1e3,"g"]:H==="l"?[e*1e3,"ml"]:[e,H],U5=(e,H)=>H==="g"&&e>=1e3?[e/1e3,"kg"]:H==="ml"&&e>=1e3?[e/1e3,"l"]:[e,H];function E1(e,H,C){let V=C/H;return e.map(L=>{if(L.amount===null)return L;let[r,M]=U5(...z5(L.amount*V,L.unit));return{...L,amount:r,unit:M}})}var y3=new Set(["salz","pfeffer","wasser","öl","olivenöl","zucker","salt","pepper","water","oil"]),Q2=e=>N2.has(e.unit??"")||y3.has(e.name.toLowerCase()),G5=e=>e.replace(/\s*[,(].*$/,"").trim()||e;function q2(e){let H=new Map;for(let C of e.flat()){let V=G5(C.name),[L,r]=C.amount===null?[null,C.unit]:z5(C.amount,C.unit),M=`${V.toLowerCase()}|${r??""}`,i=H.get(M);i?i.amount!==null&&L!==null&&(i.amount+=L):H.set(M,{name:V,amount:L,unit:r})}return[...H.values()].map(C=>{if(C.amount===null)return C;let[V,L]=U5(C.amount,C.unit);return{...C,amount:V,unit:L}})}var k3=new Set([null,"Stück","x","Dose","Packung","Becher","Glas","Flasche","Bund","Beutel","Netz","Tüte"]);function K2(e){let H=G5(e.name);if(N2.has(e.unit??""))return{name:H,quantity:null};let C=e.amount!==null&&k3.has(e.unit)?Math.ceil(e.amount-.01):e.amount;return{name:H,quantity:h1(C,e.unit)}}function n2(e,H,C){let V=new Set(C.map(L=>L.name.toLowerCase()));return q2([E1(e.ingredients,e.servings,H??e.servings)]).filter(L=>!Q2(L)&&!V.has(L.name.toLowerCase()))}var w3=[["🍝",/spaghetti|pasta|nudel|lasagne|tortellini|penne|spätzle|maultasche/],["🍕",/pizza|flammkuchen/],["🍲",/suppe|eintopf|chili/],["🥗",/salat|bowl/],["🍛",/curry|dal|risotto/],["🍰",/kuchen|torte|muffin|brownie/],["🥞",/pfannkuchen|pancake|crêpe|waffel/],["🐟",/fisch|lachs|forelle|thunfisch/],["🍗",/hähnchen|huhn|hühnchen|chicken|pute/],["🍔",/burger/],["🌮",/taco|wrap|burrito/],["🍚",/reis/],["🥔",/kartoffel|gratin|pommes/],["🍳",/ei |eier|omelett|rührei/],["🥦",/gemüse|brokkoli|auflauf/]],Q5=e=>w3.find(([,H])=>H.test(` ${e.toLowerCase()} `))?.[0]??"🍲";var d2=Z`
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
`;var B3=[b,D,d2,Z`:host { display: contents; }`],p1=class extends y{close(){this.renderRoot.querySelector("fp-sheet")?.close()}open(H){this.dispatchEvent(new CustomEvent("open-sheet",{detail:H,bubbles:!0,composed:!0}))}say(H){this.dispatchEvent(new CustomEvent("message",{detail:H,bubbles:!0,composed:!0}))}get language(){return this.store.hass?.language??"de"}stepper(H,C,V){let L=this.t;return t`<div class="stepper" role="group" aria-label=${V}>
      <button type="button" class="icon-btn" ?disabled=${H<=1} aria-label=${L("recipes.fewer")} @click=${()=>C(Math.max(1,H-1))}>${s(_2)}</button>
      <output class="stepper__value" aria-live="polite">${H}</output>
      <button type="button" class="icon-btn" ?disabled=${H>=50} aria-label=${L("recipes.more")} @click=${()=>C(Math.min(50,H+1))}>${s(B)}</button>
    </div>`}};p1.styles=B3;var N=class extends p1{constructor(){super(...arguments);this.date="";this.slot="dinner";this.recipeId=null;this.freeText="";this.query="";this.servings=4}connectedCallback(){super.connectedCallback(),this.recipeId=this.entry?.recipe_id??null,this.freeText=this.entry&&!this.entry.recipe_id?this.entry.title:"",this.servings=this.entry?.servings??this.store.recipe(this.recipeId)?.servings??4}async save(C){C.preventDefault();let V=this.store.recipe(this.recipeId);try{await this.store.setPlanEntry(this.date,this.slot,V?{recipeId:V.id,servings:this.servings}:{title:this.freeText.trim()}),this.close()}catch{}}render(){let C=this.t,V=this.store,L=new Intl.DateTimeFormat(this.language,{weekday:"long",day:"numeric",month:"long"}).format($(this.date)),r=V.recipe(this.recipeId),M=this.query.trim().toLowerCase(),i=I5(V.recipes.filter(m=>!M||m.title.toLowerCase().includes(M))),o=new Intl.DateTimeFormat(this.language,{day:"numeric",month:"numeric"}),d=V.recipe(this.entry?.recipe_id),n=d&&this.entry?n2(d,this.entry.servings,V.shopping):[],p=!!r||!!this.freeText.trim();return t`<fp-sheet .heading=${C("plan.sheet_title",{day:L,slot:C(`plan.slot.${this.slot}`)})} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${V.recipes.length?t`<fieldset class="field">
              <legend class="field__label">${C("plan.pick_recipe")}</legend>
              ${V.recipes.length>6?t`<input class="input" type="search" .value=${this.query} placeholder=${C("plan.search")} aria-label=${C("plan.search")} @input=${m=>this.query=m.target.value} />`:a}
              <div class="pick-list">
                ${i.map(m=>t`<label class="pick-option">
                    <input
                      type="radio"
                      name="recipe"
                      .checked=${this.recipeId===m.id}
                      @change=${()=>{this.recipeId=m.id,this.freeText="",this.entry?.servings||(this.servings=m.servings)}}
                    />
                    <span>
                      <span class="pick-option__emoji" aria-hidden="true">${m.emoji}</span>
                      <span class="pick-option__text">
                        ${m.title}
                        <small>${m.is_favorite?"❤️ ":""}${m.last_planned_on?C("plan.last_planned",{date:o.format($(m.last_planned_on))}):C("plan.never_planned")}</small>
                      </span>
                    </span>
                  </label>`)}
              </div>
            </fieldset>`:t`<p class="help-text">${C("plan.no_recipes")}</p>`}
        ${r?t`<div class="field"><span class="field__label">${C("plan.servings")}</span>${this.stepper(this.servings,m=>this.servings=m,C("plan.servings"))}</div>`:a}
        <label class="field">
          <span class="field__label">${C("plan.free_text")}</span>
          <input
            class="input"
            .value=${this.freeText}
            maxlength="100"
            placeholder=${C("plan.free_text_example")}
            @input=${m=>{this.freeText=m.target.value,this.freeText&&(this.recipeId=null)}}
          />
        </label>
        <button class="btn btn--primary" ?disabled=${!p}>${C("plan.save")}</button>
        ${n.length>0&&this.entry&&this.entry.date>=c(new Date)?t`<button type="button" class="btn" @click=${()=>this.open({type:"shopping",ingredients:n})}>${C("plan.add_missing")} (${n.length})</button>`:a}
        <div class="btn-row btn-row--center">
          ${d?t`<button type="button" class="btn btn--small" @click=${()=>this.open({type:"detail",id:d.id,servings:this.entry?.servings})}>${C("plan.show_recipe")}</button>`:a}
          ${this.entry?t`<button
                type="button"
                class="btn btn--small btn--danger"
                @click=${()=>{this.store.removePlanEntry(this.entry.id).catch(()=>{}),this.close()}}
              >
                ${C("plan.remove")}
              </button>`:a}
        </div>
      </form>
    </fp-sheet>`}};A([S({attribute:!1})],N.prototype,"date",2),A([S({attribute:!1})],N.prototype,"slot",2),A([S({attribute:!1})],N.prototype,"entry",2),A([l()],N.prototype,"recipeId",2),A([l()],N.prototype,"freeText",2),A([l()],N.prototype,"query",2),A([l()],N.prototype,"servings",2);var n1=class extends p1{constructor(){super(...arguments);this.recipeId="";this.initialServings=null;this.servings=4}connectedCallback(){super.connectedCallback(),this.servings=this.initialServings??this.store.recipe(this.recipeId)?.servings??4}render(){let C=this.t,V=this.store.recipe(this.recipeId);if(!V)return a;let L=E1(V.ingredients,V.servings,this.servings),r=(V.instructions??"").split(`
`).map(M=>M.trim()).filter(Boolean);return t`<fp-sheet .heading=${V.title} .closeLabel=${C("common.close")}>
      <div class="stack stack--wide">
        <div class="recipe-hero">
          <span class="recipe-hero__emoji" aria-hidden="true">${V.emoji}</span>
          ${V.prep_minutes?t`<span class="recipe-hero__meta">${s($1)} ${C("recipes.minutes",{n:V.prep_minutes})}</span>`:a}
          <button
            type="button"
            class="icon-btn heart ${V.is_favorite?"heart--on":""}"
            aria-pressed=${V.is_favorite?"true":"false"}
            aria-label=${C(V.is_favorite?"recipes.favorite_remove":"recipes.favorite_add")}
            @click=${()=>this.store.setFavorite(V.id,!V.is_favorite).catch(()=>{})}
          >
            ${s(V.is_favorite?y2:k2)}
          </button>
        </div>
        <section class="stack">
          <div class="section-head">
            <h3 class="section-title">${C("recipes.ingredients")}</h3>
            ${this.stepper(this.servings,M=>this.servings=M,C("plan.servings"))}
          </div>
          <p class="help-text">${C("recipes.servings_count",{n:this.servings})}</p>
          <ul class="ingredient-list">
            ${L.map(M=>t`<li><span class="ingredient-list__qty">${h1(M.amount,M.unit)}</span><span>${M.name}</span></li>`)}
          </ul>
        </section>
        ${r.length?t`<section class="stack"><h3 class="section-title">${C("recipes.steps")}</h3><ol class="steps">${r.map(M=>t`<li>${M}</li>`)}</ol></section>`:a}
        ${V.source_url?t`<a class="link-btn" href=${V.source_url} target="_blank" rel="noreferrer noopener">${s(P2)} ${C("recipes.source")}</a>`:a}
        <div class="stack">
          <button type="button" class="btn btn--primary" ?disabled=${L.length===0} @click=${()=>this.open({type:"shopping",ingredients:L})}>
            ${s(z)} ${C("recipes.to_shopping")}
          </button>
          <button type="button" class="btn btn--quiet" @click=${()=>this.open({type:"editor",id:V.id})}>${s(v1)} ${C("recipes.edit")}</button>
        </div>
      </div>
    </fp-sheet>`}};A([S({attribute:!1})],n1.prototype,"recipeId",2),A([S({attribute:!1})],n1.prototype,"initialServings",2),A([l()],n1.prototype,"servings",2);var P=class extends p1{constructor(){super(...arguments);this.recipeId=null;this.summary="";this.emoji=U2[0];this.servings=4;this.minutes="";this.ingredientText="";this.instructions="";this.sourceUrl="";this.busy=!1;this.importUrl="";this.importState=null;this.input=C=>V=>C(V.target.value)}connectedCallback(){super.connectedCallback();let C=this.store.recipe(this.recipeId);C&&(this.summary=C.title,this.emoji=C.emoji,this.servings=C.servings,this.minutes=C.prep_minutes?String(C.prep_minutes):"",this.ingredientText=W5(C.ingredients),this.instructions=C.instructions??"",this.sourceUrl=C.source_url??"")}async importRecipe(){this.importState="busy";try{let C=await this.store.importRecipe(this.importUrl.trim());this.summary=C.title,this.emoji=Q5(C.title),C.servings&&(this.servings=C.servings),this.minutes=C.prep_minutes?String(C.prep_minutes):"",this.ingredientText=C.ingredients.join(`
`),this.instructions=C.steps.join(`
`),this.sourceUrl=C.source_url,this.importState="done"}catch(C){let V=C.code??"fetch_failed";this.importState=["no_recipe","bad_url","not_public","too_large"].includes(V)?V:"fetch_failed"}}async save(C){if(C.preventDefault(),!!this.summary.trim()){this.busy=!0;try{let V=Number(this.minutes),L=await this.store.saveRecipe({...this.recipeId?{id:this.recipeId}:{},title:this.summary.trim(),emoji:this.emoji,servings:this.servings,prep_minutes:V>=1&&V<=1440?Math.round(V):null,ingredients:N5(this.ingredientText),instructions:this.instructions.trim()||null,source_url:/^https?:\/\//.test(this.sourceUrl.trim())?this.sourceUrl.trim():null});L&&this.open({type:"detail",id:L.id})}catch{}finally{this.busy=!1}}}async deleteRecipe(){let C=this.store.recipe(this.recipeId);if(!(!C||!confirm(this.t("recipes.delete_confirm",{title:C.title}))))try{await this.store.deleteRecipe(C.id),this.close()}catch{}}render(){let C=this.t,V=this.store.recipe(this.recipeId);return t`<fp-sheet .heading=${C(V?"recipes.edit_title":"recipes.new")} .closeLabel=${C("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${V?a:t`<div class="field import-box">
              <label class="field__label" for="recipe-import">${C("recipes.import.label")}</label>
              <div class="shopping-input">
                <input id="recipe-import" class="input" type="url" inputmode="url" .value=${this.importUrl} placeholder=${C("recipes.import.placeholder")} @input=${this.input(L=>this.importUrl=L)} />
                <button type="button" class="btn btn--small" ?disabled=${!this.importUrl.trim()||this.importState==="busy"} @click=${this.importRecipe}>
                  ${s(B2)} ${C(this.importState==="busy"?"recipes.import.busy":"recipes.import.submit")}
                </button>
              </div>
              ${this.importState==="done"?t`<p class="help-text" role="status">${C("recipes.import.done")}</p>`:a}
              ${this.importState&&!["busy","done"].includes(this.importState)?t`<p class="error-text" role="alert">${C(`recipes.import.error.${this.importState}`)}</p>`:a}
            </div>`}
        <label class="field">
          <span class="field__label">${C("recipes.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="100" required @input=${this.input(L=>this.summary=L)} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${C("recipes.field.emoji")}</legend>
          <div class="avatar-grid">
            ${U2.map(L=>t`<label class="avatar-option">
                <input type="radio" name="emoji" .checked=${this.emoji===L} @change=${()=>this.emoji=L} aria-label=${L} />
                <span aria-hidden="true">${L}</span>
              </label>`)}
          </div>
        </fieldset>
        <div class="field-row">
          <div class="field"><span class="field__label">${C("recipes.field.servings")}</span>${this.stepper(this.servings,L=>this.servings=L,C("recipes.field.servings"))}</div>
          <label class="field">
            <span class="field__label">${C("recipes.field.minutes")}</span>
            <input class="input input--short" type="number" inputmode="numeric" min="1" max="1440" .value=${this.minutes} @input=${this.input(L=>this.minutes=L)} />
          </label>
        </div>
        <label class="field">
          <span class="field__label">${C("recipes.field.ingredients")}</span>
          <span class="help-text" id="ingredients-help">${C("recipes.field.ingredients_help")}</span>
          <textarea class="input textarea" rows="7" aria-describedby="ingredients-help" .value=${this.ingredientText} @input=${this.input(L=>this.ingredientText=L)}></textarea>
        </label>
        <label class="field">
          <span class="field__label">${C("recipes.field.steps")}</span>
          <span class="help-text" id="steps-help">${C("recipes.field.steps_help")}</span>
          <textarea class="input textarea" rows="6" maxlength="10000" aria-describedby="steps-help" .value=${this.instructions} @input=${this.input(L=>this.instructions=L)}></textarea>
        </label>
        <label class="field">
          <span class="field__label">${C("recipes.field.source")}</span>
          <input class="input" type="url" inputmode="url" maxlength="500" placeholder="https://" .value=${this.sourceUrl} @input=${this.input(L=>this.sourceUrl=L)} />
        </label>
        ${this.store.error?t`<p class="error-text" role="alert">${C("recipes.error")}</p>`:a}
        <button class="btn btn--primary" ?disabled=${!this.summary.trim()||this.busy}>${C("recipes.save")}</button>
        ${V?t`<button type="button" class="btn btn--danger" @click=${this.deleteRecipe}>${s(U)} ${C("recipes.delete")}</button>`:a}
      </form>
    </fp-sheet>`}};A([S({attribute:!1})],P.prototype,"recipeId",2),A([l()],P.prototype,"summary",2),A([l()],P.prototype,"emoji",2),A([l()],P.prototype,"servings",2),A([l()],P.prototype,"minutes",2),A([l()],P.prototype,"ingredientText",2),A([l()],P.prototype,"instructions",2),A([l()],P.prototype,"sourceUrl",2),A([l()],P.prototype,"busy",2),A([l()],P.prototype,"importUrl",2),A([l()],P.prototype,"importState",2);var d1=class extends p1{constructor(){super(...arguments);this.ingredients=[];this.selected=new Set;this.busy=!1}get openNames(){return new Set(this.store.shopping.filter(C=>!C.checked).map(C=>C.name.toLowerCase()))}connectedCallback(){super.connectedCallback();let C=this.openNames;this.selected=new Set(this.ingredients.flatMap((V,L)=>Q2(V)||C.has(V.name.toLowerCase())?[]:[L]))}toggle(C){let V=new Set(this.selected);V.has(C)?V.delete(C):V.add(C),this.selected=V}async submit(){let C=this.ingredients.filter((V,L)=>this.selected.has(L)).map(K2);this.busy=!0;try{await this.store.addEntries(C,"merge"),this.say(this.t("to_shopping.done",{n:C.length})),this.close()}catch{}finally{this.busy=!1}}render(){let C=this.t,V=this.openNames;return t`<fp-sheet .heading=${C("to_shopping.title")} .closeLabel=${C("common.close")}>
      <div class="stack">
        ${this.ingredients.length===0?t`<p class="help-text">${C("to_shopping.nothing")}</p>`:t`<p class="help-text">${C("to_shopping.text")}</p>
              <ul class="item-list">
                ${this.ingredients.map((L,r)=>{let M=K2(L);return t`<li class="item ${this.selected.has(r)?"":"item--skipped"}">
                    <button type="button" class="check" aria-pressed=${this.selected.has(r)?"true":"false"} aria-label=${G2(L)} @click=${()=>this.toggle(r)}>${s(J)}</button>
                    <span class="item__body item__body--static">
                      <span class="item__name">${M.name}</span>
                      ${M.quantity?t`<span class="item__qty">${M.quantity}</span>`:a}
                      ${V.has(L.name.toLowerCase())?t`<span class="item__note">${C("to_shopping.already")}</span>`:a}
                    </span>
                  </li>`})}
              </ul>
              <button type="button" class="btn btn--primary" ?disabled=${this.selected.size===0||this.busy} @click=${this.submit}>
                ${C("to_shopping.submit",{n:this.selected.size})}
              </button>`}
        <button type="button" class="btn btn--quiet" @click=${()=>this.close()}>${C("common.cancel")}</button>
      </div>
    </fp-sheet>`}};A([S({attribute:!1})],d1.prototype,"ingredients",2),A([l()],d1.prototype,"selected",2),A([l()],d1.prototype,"busy",2);var q5="family_planner.meals_view",_3=()=>{try{return localStorage.getItem(q5)==="recipes"?"recipes":"plan"}catch{return"plan"}},E=class extends y{constructor(){super(...arguments);this.wide=!1;this.view=_3();this.weekStart=X(new Date);this.query="";this.onlyFavorites=!1}setView(C){this.view=C;try{localStorage.setItem(q5,C)}catch{}}say(C){this.message=C,clearInterval(this.messageTimer),this.messageTimer=window.setTimeout(()=>this.message=void 0,4e3)}get language(){return this.store.hass?.language??"de"}entriesBetween(C,V){let L=c(C),r=c(g(C,V-1));return this.store.plan.filter(M=>M.date>=L&&M.date<=r)}missingCount(C,V,L){return!V||C.date<L||V.ingredients.length===0?null:n2(V,C.servings,this.store.shopping).length}listStatus(C){return C===null?a:C===0?t`<span class="list-status list-status--ok">${s(J)} ${this.t("plan.all_on_list")}</span>`:t`<span class="list-status">${s(z)} ${this.t("plan.missing",{n:C})}</span>`}weekIngredients(C,V){return q2(C.filter(L=>L.date>=V&&this.store.recipe(L.recipe_id)).map(L=>{let r=this.store.recipe(L.recipe_id);return E1(r.ingredients,r.servings,L.servings??r.servings)}))}async copyLastWeek(){try{let C=await this.store.copyWeek(c(g(this.weekStart,-7)),c(this.weekStart));this.say(C?this.t("plan.copied",{n:C}):this.t("plan.copy_nothing"))}catch{}}planView(){let C=this.t,V=c(new Date),L=X(new Date),r=Array.from({length:7},(u,v)=>g(this.weekStart,v)),M=this.entriesBetween(this.weekStart,7),i=this.entriesBetween(g(this.weekStart,-7),7),o=new Intl.DateTimeFormat(this.language,{weekday:"long"}),d=new Intl.DateTimeFormat(this.language,{day:"numeric",month:"numeric"}),n=C("plan.week_of",{date:new Intl.DateTimeFormat(this.language,{day:"numeric",month:"long"}).format(this.weekStart)}),p=(u,v)=>M.find(f=>f.date===u&&f.slot===v),m=(u,v)=>this.sheet={type:"slot",date:u,slot:v,entry:p(u,v)},x=t`<div class="week-grid" role="table" aria-label=${n}>
      <div class="week-grid__corner" role="columnheader"></div>
      ${r.map(u=>{let v=c(u);return t`<div role="columnheader" class="week-grid__day ${v===V?"week-grid__day--today":""} ${v<V?"week-grid__day--past":""}">
          <strong>${o.format(u)}</strong><span>${d.format(u)}</span>
          ${v===V?t`<span class="badge">${C("plan.today")}</span>`:a}
        </div>`})}
      ${D1.map(u=>{let v=C(`plan.slot.${u}`);return t`<div role="rowheader" class="week-grid__slot">${v}</div>
          ${r.map(f=>{let k=c(f),I=p(k,u),L1=this.store.recipe(I?.recipe_id),j5=["week-cell",I?"week-cell--filled":"week-cell--empty",k===V?"week-cell--today":"",k<V?"week-cell--past":""].join(" "),X5=I?`${o.format(f)}, ${v}: ${I.title}`:`${o.format(f)}: ${C("plan.plan_slot",{slot:v})}`;return t`<button type="button" role="cell" class=${j5} aria-label=${X5} @click=${()=>m(k,u)}>
              ${I?t`<span class="week-cell__emoji" aria-hidden="true">${L1?.emoji??"🍽️"}</span>
                    <span class="week-cell__title">${I.title}</span>
                    <span class="week-cell__meta">
                      ${L1?t`<span>${C("recipes.servings_count",{n:I.servings??L1.servings})}</span>`:a}
                      ${this.listStatus(this.missingCount(I,L1,V))}
                    </span>`:s(B)}
            </button>`})}`})}
    </div>`,h=t`<ol class="day-list">
      ${r.map(u=>{let v=c(u);return t`<li class="day ${v===V?"day--today":""} ${v<V?"day--past":""}">
          <h3 class="day__head">
            <span>${o.format(u)}</span><span class="day__date">${d.format(u)}</span>
            ${v===V?t`<span class="badge">${C("plan.today")}</span>`:a}
          </h3>
          ${D1.map(f=>{let k=p(v,f),I=this.store.recipe(k?.recipe_id),L1=C(`plan.slot.${f}`);return t`<button type="button" class="slot ${k?"":"slot--empty"}" @click=${()=>m(v,f)}>
              <span class="slot__label">${L1}</span>
              ${k?t`<span class="slot__meal">
                    <span class="slot__emoji" aria-hidden="true">${I?.emoji??"🍽️"}</span>
                    <span class="slot__text"><span class="slot__title">${k.title}</span>${this.listStatus(this.missingCount(k,I,V))}</span>
                  </span>`:t`<span class="slot__meal slot__meal--empty">${s(B)} ${C("plan.plan_slot",{slot:L1})}</span>`}
            </button>`})}
        </li>`})}
    </ol>`;return t`<div class="stack">
      <div class="week-nav">
        <button type="button" class="icon-btn" aria-label=${C("plan.prev_week")} @click=${()=>this.weekStart=g(this.weekStart,-7)}>${s(P1)}</button>
        <div class="week-nav__label">
          <strong>${n}</strong>
          ${c(this.weekStart)===c(L)?a:t`<button type="button" class="link-btn" @click=${()=>this.weekStart=L}>${C("plan.this_week")}</button>`}
        </div>
        <button type="button" class="icon-btn" aria-label=${C("plan.next_week")} @click=${()=>this.weekStart=g(this.weekStart,7)}>${s(j)}</button>
      </div>
      ${this.wide?x:h}
      <div class="btn-row">
        <button type="button" class="btn" @click=${()=>this.sheet={type:"shopping",ingredients:this.weekIngredients(M,V)}}>
          ${s(z)} ${C("plan.week_to_shopping")}
        </button>
        ${i.length>0&&c(r[6])>=V?t`<button type="button" class="btn btn--quiet" @click=${this.copyLastWeek}>${s(b2)} ${C("plan.copy_last_week")}</button>`:a}
      </div>
    </div>`}recipesView(){let C=this.t,V=this.store.recipes;if(V.length===0)return t`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--meals" aria-hidden="true">📖</span>
        <h2>${C("recipes.empty_title")}</h2>
        <p>${C("recipes.empty_text")}</p>
        <button type="button" class="btn btn--primary" @click=${()=>this.sheet={type:"editor",id:null}}>${s(B)} ${C("recipes.new")}</button>
      </div>`;let L=this.query.trim().toLowerCase(),r=V.filter(M=>(!L||M.title.toLowerCase().includes(L))&&(!this.onlyFavorites||M.is_favorite)).sort((M,i)=>Number(i.is_favorite)-Number(M.is_favorite)||M.title.localeCompare(i.title));return t`<div class="stack">
      <div class="shopping-input">
        <input class="input" type="search" .value=${this.query} placeholder=${C("recipes.search")} aria-label=${C("recipes.search")} @input=${M=>this.query=M.target.value} />
        <button type="button" class="icon-btn icon-btn--primary" aria-label=${C("recipes.new")} @click=${()=>this.sheet={type:"editor",id:null}}>${s(B)}</button>
      </div>
      <div class="segments segments--inline" role="radiogroup" aria-label=${C("recipes.filter.all")}>
        ${[!1,!0].map(M=>t`<label class="segment">
            <input type="radio" name="recipe-filter" .checked=${this.onlyFavorites===M} @change=${()=>this.onlyFavorites=M} />
            <span>${M?`❤️ ${C("recipes.filter.favorites")}`:C("recipes.filter.all")}</span>
          </label>`)}
      </div>
      ${r.length===0?t`<p class="help-text">${this.onlyFavorites&&!L?C("recipes.no_favorites"):C("recipes.none_found",{query:this.query})}</p>`:a}
      <ul class="recipe-grid">
        ${V1(r,M=>M.id,M=>t`<li>
            <button type="button" class="recipe-card" @click=${()=>this.sheet={type:"detail",id:M.id}}>
              <span class="recipe-card__emoji" aria-hidden="true">${M.emoji}</span>
              ${M.is_favorite?t`<span class="recipe-card__heart" aria-label=${C("recipes.filter.favorites")}>❤️</span>`:a}
              <span class="recipe-card__title">${M.title}</span>
              ${M.prep_minutes?t`<span class="recipe-card__meta">${s($1)} ${C("recipes.minutes",{n:M.prep_minutes})}</span>`:a}
            </button>
          </li>`)}
      </ul>
    </div>`}render(){let C=this.t,V=this.store;return t`<div class="stack stack--wide">
        <header class="page-head"><h1>${C("meals.title")}</h1></header>
        <div class="segments" role="radiogroup" aria-label=${C("meals.title")}>
          ${["plan","recipes"].map(L=>t`<label class="segment">
              <input type="radio" name="meals-view" .checked=${this.view===L} @change=${()=>this.setView(L)} />
              <span>${C(`meals.view.${L}`)}</span>
            </label>`)}
        </div>
        ${this.message?t`<div class="notice" role="status"><p>${this.message}</p></div>`:a}
        ${V.error?t`<div class="notice notice--error" role="alert">
              <p>${C("recipes.error")} (${V.error})</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:a}
        ${this.view==="plan"?this.planView():this.recipesView()}
      </div>
      ${this.sheetElement()}`}sheetElement(){let C=this.sheet;if(!C)return a;let V=this.store,L=this.t,r={open:o=>this.sheet=o.detail,message:o=>this.say(o.detail),closed:()=>this.sheet=void 0},M=JSON.stringify([C.type,"id"in C?C.id:"date"in C?`${C.date}${C.slot}`:Date.now()]),i;return C.type==="slot"?i=t`<fp-plan-slot-sheet .store=${V} .t=${L} .date=${C.date} .slot=${C.slot} .entry=${C.entry} @open-sheet=${r.open} @message=${r.message} @closed=${r.closed}></fp-plan-slot-sheet>`:C.type==="detail"?i=t`<fp-recipe-detail .store=${V} .t=${L} .recipeId=${C.id} .initialServings=${C.servings??null} @open-sheet=${r.open} @message=${r.message} @closed=${r.closed}></fp-recipe-detail>`:C.type==="editor"?i=t`<fp-recipe-editor .store=${V} .t=${L} .recipeId=${C.id} @open-sheet=${r.open} @message=${r.message} @closed=${r.closed}></fp-recipe-editor>`:i=t`<fp-to-shopping-sheet .store=${V} .t=${L} .ingredients=${C.ingredients} @open-sheet=${r.open} @message=${r.message} @closed=${r.closed}></fp-to-shopping-sheet>`,t2(M,i)}};E.styles=[b,D,d2,Z`:host { display: block; }`],A([S({type:Boolean})],E.prototype,"wide",2),A([l()],E.prototype,"view",2),A([l()],E.prototype,"weekStart",2),A([l()],E.prototype,"sheet",2),A([l()],E.prototype,"message",2),A([l()],E.prototype,"query",2),A([l()],E.prototype,"onlyFavorites",2);var l1=[{id:"produce",emoji:"🥕"},{id:"bakery",emoji:"🥖"},{id:"dairy",emoji:"🧀"},{id:"meat_fish",emoji:"🥩"},{id:"pantry",emoji:"🥫"},{id:"frozen",emoji:"🧊"},{id:"sweets",emoji:"🍫"},{id:"drinks",emoji:"🧃"},{id:"toiletries",emoji:"🧴"},{id:"household",emoji:"🧽"},{id:"other",emoji:"🛒"}],g1=e=>(l1.find(H=>H.id===e)??l1[l1.length-1]).emoji,j2=e=>{let H=l1.findIndex(C=>C.id===e);return H===-1?l1.length:H};var P3=10,W=class extends y{constructor(){super(...arguments);this.input="";this.copied=!1;this.editName="";this.editQuantity="";this.editCategory="other"}get open(){return this.store.shopping.filter(C=>!C.checked).sort((C,V)=>C.created_at.localeCompare(V.created_at))}get trolley(){return this.store.shopping.filter(C=>C.checked).sort((C,V)=>(V.checked_at??"").localeCompare(C.checked_at??""))}groups(C){let V=new Map;for(let L of C)V.set(L.category,[...V.get(L.category)??[],L]);return[...V.entries()].sort(([L],[r])=>j2(L)-j2(r))}chips(C,V){let L=new Set(C.map(M=>M.name.toLowerCase())),r=M=>V&&M.key.startsWith(V)?1:0;return this.store.suggestions.filter(M=>!L.has(M.key)&&(!V||M.key.includes(V))).sort((M,i)=>r(i)-r(M)||i.use_count-M.use_count).slice(0,P3)}submit(C){C.preventDefault();let V=this.input.trim();V&&(this.input="",this.store.addText(V).catch(()=>{this.input=V}))}pickChip(C){let{quantity:V}=z2(this.input);this.input="",this.store.addEntries([{name:C.name,quantity:V,category:C.category}]).catch(()=>{})}async share(C){let V=[this.t("shopping.title"),...C.flatMap(([L,r])=>["",`${g1(L)} ${this.t(`category.${L}`)}`,...r.map(M=>`– ${M.name}${M.quantity?` (${M.quantity})`:""}`)])].join(`
`);if(navigator.share){navigator.share({text:V}).catch(()=>{});return}try{await navigator.clipboard.writeText(V),this.copied=!0,setTimeout(()=>this.copied=!1,2e3)}catch{}}edit(C){this.editing=C,this.editName=C.name,this.editQuantity=C.quantity??"",this.editCategory=C.category}closeSheet(){this.renderRoot.querySelector("fp-sheet")?.close()}saveEdit(C){C.preventDefault();let V=this.editing;!V||!this.editName.trim()||(this.store.updateItem(V.id,{name:this.editName.trim(),quantity:this.editQuantity.trim()||null,category:this.editCategory}).catch(()=>{}),this.closeSheet())}row(C,V){let L=this.t;return t`
      <li class="item ${C.checked?"item--checked":""}">
        <button
          type="button"
          class="check"
          aria-pressed=${C.checked?"true":"false"}
          aria-label=${L(C.checked?"shopping.uncheck":"shopping.check",{name:C.name})}
          @click=${()=>this.store.toggle(C)}
        >
          ${s(J)}
        </button>
        <button type="button" class="item__body" @click=${()=>this.edit(C)}>
          <span class="item__name">${C.name}</span>
          ${C.quantity?t`<span class="item__qty">${C.quantity}</span>`:a}
        </button>
        ${V?t`<span class="item__who" title=${L("shopping.added_by",{name:V.name})}>
              <fp-avatar .member=${V} size="xs"></fp-avatar>
            </span>`:a}
      </li>
    `}editSheet(){let C=this.t,V=this.editing;if(!V)return a;let L=this.store.suggestions.some(r=>r.key===V.name.toLowerCase());return t`
      <fp-sheet .heading=${C("shopping.edit")} .closeLabel=${C("common.close")} @closed=${()=>this.editing=void 0}>
        <form class="stack" @submit=${this.saveEdit}>
          <label class="field">
            <span class="field__label">${C("shopping.name")}</span>
            <input class="input" .value=${this.editName} maxlength="80" @input=${r=>this.editName=r.target.value} />
          </label>
          <label class="field">
            <span class="field__label">${C("shopping.quantity")}</span>
            <input
              class="input"
              .value=${this.editQuantity}
              maxlength="30"
              placeholder=${C("shopping.quantity_example")}
              @input=${r=>this.editQuantity=r.target.value}
            />
          </label>
          <fieldset class="field">
            <legend class="field__label">${C("shopping.category")}</legend>
            <div class="category-grid">
              ${l1.map(r=>t`
                  <label class="category-option">
                    <input type="radio" name="category" .checked=${this.editCategory===r.id} @change=${()=>this.editCategory=r.id} />
                    <span><span aria-hidden="true">${r.emoji}</span>${C(`category.${r.id}`)}</span>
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
              ${s(U)} ${C("shopping.delete")}
            </button>
            ${L?t`<button
                  type="button"
                  class="btn btn--quiet btn--small"
                  @click=${()=>{this.store.forgetSuggestion(V.name.toLowerCase()).catch(()=>{}),this.closeSheet()}}
                >
                  ${s($2)} ${C("shopping.forget")}
                </button>`:a}
          </div>
        </form>
      </fp-sheet>
    `}render(){let C=this.t,V=this.store,L=this.open,r=this.trolley,M=this.groups(L),i=z2(this.input).name.toLowerCase(),o=this.chips(L,i);return t`
      <div class="stack stack--wide">
        <header class="page-head">
          <div>
            <h1>${C("shopping.title")}</h1>
            ${L.length?t`<p class="page-head__info">${C("shopping.open_count",{n:L.length})}</p>`:a}
          </div>
          ${L.length?t`<button
                type="button"
                class="icon-btn"
                @click=${()=>this.share(M)}
                aria-label=${this.copied?C("shopping.copied"):C("shopping.share")}
              >
                ${s(this.copied?J:T2)}
              </button>`:a}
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
              @input=${d=>this.input=d.target.value}
            />
            <button class="icon-btn icon-btn--primary" ?disabled=${!this.input.trim()} aria-label=${C("shopping.add")}>
              ${s(B)}
            </button>
          </form>
          <p id="shopping-help" class="help-text">${C("shopping.input_help")}</p>

          ${o.length?t`<div class="chips" role="group" aria-label=${C(i?"shopping.matching":"shopping.frequent")}>
                ${V1(o,d=>d.key,d=>t`<button type="button" class="chip" @click=${()=>this.pickChip(d)}>
                    <span aria-hidden="true">${g1(d.category)}</span>${d.name}
                  </button>`)}
              </div>`:a}
        </div>

        ${V.error?t`<div class="notice notice--error" role="alert">
              <p>${C("shopping.error")}</p>
              <button type="button" class="btn btn--small" @click=${()=>V.dismissError()}>${C("common.ok")}</button>
            </div>`:a}

        ${L.length===0?t`<div class="placeholder placeholder--compact">
              <span class="placeholder__icon tile--shopping" aria-hidden="true">🛒</span>
              <h2>${C("shopping.empty_title")}</h2>
              <p>${C("shopping.empty_text")}</p>
              <p class="help-text">${C("shopping.assist_hint")}</p>
            </div>`:a}

        ${M.map(([d,n])=>t`
            <section class="group">
              <h2 class="group__title"><span aria-hidden="true">${g1(d)}</span>${C(`category.${d}`)}</h2>
              <ul class="item-list">
                ${V1(n,p=>p.id,p=>this.row(p,V.member(p.added_by)))}
              </ul>
            </section>
          `)}

        ${r.length?t`<section class="group group--trolley">
              <h2 class="group__title"><span aria-hidden="true">🛒</span>${C("shopping.in_trolley")} (${r.length})</h2>
              <ul class="item-list">
                ${V1(r,d=>d.id,d=>this.row(d,V.member(d.checked_by)))}
              </ul>
              <button type="button" class="btn btn--small" @click=${()=>V.clearChecked().catch(()=>{})}>
                ${s(U)} ${C("shopping.clear_checked")}
              </button>
            </section>`:a}
      </div>
      ${this.editSheet()}
    `}};W.styles=[b,Z`
      :host { display: block; }
    `],A([l()],W.prototype,"input",2),A([l()],W.prototype,"editing",2),A([l()],W.prototype,"copied",2),A([l()],W.prototype,"editName",2),A([l()],W.prototype,"editQuantity",2),A([l()],W.prototype,"editCategory",2);var K5=Z`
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
`;var X2=10,T3={"clear-night":"🌙",cloudy:"☁️",exceptional:"⚠️",fog:"🌫️",hail:"🧊",lightning:"🌩️","lightning-rainy":"⛈️",partlycloudy:"⛅",pouring:"🌧️",rainy:"🌦️",snowy:"❄️","snowy-rainy":"🌨️",sunny:"☀️",windy:"💨","windy-variant":"💨"};function $3(e){return e<11?"greeting.morning":e<18?"greeting.day":"greeting.evening"}var m1=class extends y{constructor(){super(...arguments);this.now=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.now=new Date,3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.stopForecast()}get weatherEntity(){let C=this.store.hass?.states??{};return Object.keys(C).filter(V=>V.startsWith("weather.")).sort()[0]}stopForecast(){this.unsubscribeForecast?.then(C=>C()).catch(()=>{}),this.unsubscribeForecast=void 0,this.forecastEntity=void 0}ensureForecast(C){let V=this.store.hass;!V||C===this.forecastEntity||(this.stopForecast(),C&&(this.forecastEntity=C,this.unsubscribeForecast=V.connection.subscribeMessage(L=>this.forecast=L.forecast,{type:"weather/subscribe_forecast",entity_id:C,forecast_type:"daily"}),this.unsubscribeForecast.catch(()=>this.forecast=void 0)))}willUpdate(){let C=R(this.now);this.store.loadCalendar(C,g(C,2)),this.ensureForecast(this.weatherEntity)}go(C){this.dispatchEvent(new CustomEvent("navigate",{detail:C,bubbles:!0,composed:!0}))}weather(){let C=this.weatherEntity,V=C?this.store.hass?.states?.[C]:void 0;if(!V||V.state==="unavailable"||V.state==="unknown")return a;let L=V.attributes.temperature,r=V.attributes.temperature_unit??"°",M=this.forecast?.find(n=>c(new Date(n.datetime))===c(this.now))??this.forecast?.[0],o=this.store.hass?.formatEntityState?.(V)??V.state,d=n=>Math.round(n);return t`
      <p class="weather" title=${o}>
        <span aria-hidden="true">${T3[V.state]??"🌡️"}</span>
        ${L!==void 0?t`<strong>${d(L)}${r.startsWith("°")?"°":` ${r}`}</strong>`:a}
        <span>${o}</span>
      </p>
      ${M?.temperature!==void 0&&M.templow!==void 0?t`<p class="weather__range">${this.t("home.weather_range",{min:d(M.templow),max:d(M.temperature)})}</p>`:a}
    `}agenda(C,V,L){let r=this.t,M=this.store.hass?.language??"de";return C.length?t`<ul class="agenda">
      ${C.map(i=>{let o=this.store.member(i.memberIds[0]),d=M2(i,this.now)&&c(V)===c(this.now);return t`<li
          class="agenda__item ${d?"agenda__item--now":""} ${i.holiday?"agenda__item--holiday":""}"
          style=${o&&!i.holiday?`--event-color:${o1(o.color)}`:""}
        >
          <span class="agenda__when">
            ${i.allDay?r("calendar.all_day"):R1(i,V,r,M).split(" – ")[0]}
            ${d?t`<small>${r("calendar.now")}</small>`:a}
          </span>
          <span class="agenda__what">
            <strong>${i.title}</strong>
            ${i.location?t`<span>${i.location}</span>`:a}
          </span>
          ${o?t`<fp-avatar .member=${o} size="s"></fp-avatar>`:t`<span></span>`}
        </li>`})}
    </ul>`:t`<p class="panel__empty">${L}</p>`}render(){let C=this.t,V=this.store,L=V.hass?.language??"de",r=this.now,M=R(r),i=g(M,1),o=V.calendar?.items??[],d=u1(o.filter(v=>Z1(v,M))),n=r.getHours()>=17,p=u1(o.filter(v=>Z1(v,i))),m=V.shopping.filter(v=>!v.checked).sort((v,f)=>v.created_at.localeCompare(f.created_at)),x=V.active,h=c(r),u=D1.flatMap(v=>{let f=V.plan.find(k=>k.date===h&&k.slot===v);return f?[{slot:v,entry:f,recipe:V.recipe(f.recipe_id)}]:[]});return t`<div class="home">
      <header class="home-head">
        <div class="home-head__hello">
          <h1>${x?C($3(r.getHours()),{name:x.name}):C("greeting.anonymous")}</h1>
          <p>${new Intl.DateTimeFormat(L,{weekday:"long",day:"numeric",month:"long"}).format(r)}</p>
        </div>
        <div class="home-head__now">
          <time class="clock" datetime=${r.toISOString()}>
            ${new Intl.DateTimeFormat(L,{hour:"2-digit",minute:"2-digit"}).format(r)}
          </time>
          ${this.weather()}
        </div>
      </header>

      <div class="family-row family-row--compact" role="group" aria-label=${C("switcher.title")}>
        ${V.members.map(v=>t`<button type="button" class="family-row__btn" aria-pressed=${x?.id===v.id?"true":"false"} @click=${()=>V.setActive(v.id)}>
            <fp-avatar .member=${v} size="m" ?active=${x?.id===v.id}></fp-avatar>
            <span>${v.name}</span>
          </button>`)}
      </div>

      <div class="home-grid">
        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--calendar" aria-hidden="true">${s(_1)}</span>
            <h2>${C("home.today")}</h2>
            ${d.length?t`<span class="count-chip">${C("home.events_count",{n:d.length})}</span>`:a}
          </header>
          ${this.agenda(d,M,C("home.nothing_today"))}
          ${n?t`<h3 class="group__title">${C("home.tomorrow")}</h3>
                ${this.agenda(p,i,C("home.nothing_tomorrow"))}`:a}
          <button type="button" class="panel__more" @click=${()=>this.go("kalender")}>${C("home.to_calendar")} ${s(j)}</button>
        </section>

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--meals" aria-hidden="true">${s(T1)}</span>
            <h2>${C("home.meals")}</h2>
          </header>
          ${u.length===0?t`<p class="panel__empty">${C("home.no_meals")}</p>`:t`<ul class="agenda">
                ${u.map(({slot:v,entry:f,recipe:k})=>t`<li class="agenda__item agenda__item--meal">
                    <span class="agenda__when">${C(`plan.slot.${v}`)}</span>
                    <span class="agenda__what">
                      <strong>${f.title}</strong>
                      ${k?t`<span>${C("recipes.servings_count",{n:f.servings??k.servings})}</span>`:a}
                    </span>
                    <span class="agenda__emoji" aria-hidden="true">${k?.emoji??"🍽️"}</span>
                  </li>`)}
              </ul>`}
          <button type="button" class="panel__more" @click=${()=>this.go("essen")}>${C("home.to_meals")} ${s(j)}</button>
        </section>

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--shopping" aria-hidden="true">${s(z)}</span>
            <h2>${C("home.shopping")}</h2>
            ${m.length?t`<span class="count-chip">${C("shopping.open_count",{n:m.length})}</span>`:a}
          </header>
          ${m.length===0?t`<p class="panel__empty">${C("home.list_empty")}</p>`:t`<ul class="tag-list">
                ${m.slice(0,X2).map(v=>t`<li class="tag"><span aria-hidden="true">${g1(v.category)}</span>${v.name}</li>`)}
                ${m.length>X2?t`<li class="tag tag--more">+${m.length-X2}</li>`:a}
              </ul>`}
          <button type="button" class="panel__more" @click=${()=>this.go("einkauf")}>${C("home.to_list")} ${s(j)}</button>
        </section>
      </div>
    </div>`}};m1.styles=[b,D,K5,Z`
      :host { display: block; }
    `],A([l()],m1.prototype,"now",2),A([l()],m1.prototype,"forecast",2);_("fp-avatar",Y);_("fp-sheet",C1);_("fp-shopping-view",W);_("fp-family-view",G);_("fp-calendar-view",w);_("fp-today-view",m1);_("fp-meals-view",E);_("fp-plan-slot-sheet",N);_("fp-recipe-detail",n1);_("fp-recipe-editor",P);_("fp-to-shopping-sheet",d1);_("fp-event-editor",O);_("fp-calendar-settings",A1);_("family-planner-panel",F);c5("FAMILIENPLANER");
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
